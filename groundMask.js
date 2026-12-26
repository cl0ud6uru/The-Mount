import {DataTexture,TextureLoader,RedFormat,RGBAFormat,LinearFilter,LinearMipmapLinearFilter} from 'three'

// The bundled 4096² PNGs pack eight 1-bit pavement pixels or two 4-bit
// survey classes per byte. A vertical pair of bytes always becomes four
// bytes after averaging 2×2 pixels, either four red values or one RGBA.
function averages(palette){
  const bytes=new Uint8Array(65536*4)
  for(let i=0;i<65536;i++){
    if(palette){
      const a=3*(i>>12),b=3*(i>>8&15),c=3*(i>>4&15),d=3*(i&15)
      for(let k=0;k<3;k++)bytes[i*4+k]=(palette[a+k]+palette[b+k]+palette[c+k]+palette[d+k]+2)>>2
      bytes[i*4+3]=255
    }else for(let k=0;k<4;k++){
      const p=i>>(6-2*k),count=(p&1)+(p>>1&1)+(p>>8&1)+(p>>9&1)
      bytes[i*4+k]=(255*count+2)>>2
    }
  }
  return new Uint32Array(bytes.buffer)
}

function unfilter(row,above){
  const filter=row[0]
  row[0]=0
  if(!filter)return
  if(filter===2){
    for(let x=1;x<row.length;x++)row[x]+=above[x]
    return
  }
  if(filter!==1&&filter!==4)throw Error('Unexpected ground mask filter')
  for(let x=1;x<row.length;x++){
    const a=row[x-1],b=above[x],c=above[x-1]
    const da=Math.abs(b-c),db=Math.abs(a-c),dc=Math.abs(a+b-2*c)
    row[x]+=filter===1||da<=db&&da<=dc?a:db<=dc?b:c
  }
}

export async function decodeGroundMask(source,downtown){
  const binary=atob(source.slice(source.indexOf(',')+1)),png=new Uint8Array(binary.length)
  for(let i=0;i<png.length;i++)png[i]=binary.charCodeAt(i)
  const view=new DataView(png.buffer),parts=[]
  if(view.getUint32(16)!==4096||view.getUint32(20)!==4096||
     png[24]!== (downtown?4:1)||png[25]!== (downtown?3:0)||png[28])throw Error('Unexpected ground mask format')
  let palette
  for(let i=8;i<png.length;){
    const size=view.getUint32(i),type=binary.slice(i+4,i+8),data=png.subarray(i+8,i+8+size)
    if(type==='PLTE')palette=data
    if(type==='IDAT')parts.push(data)
    i+=size+12
  }
  if(downtown&&palette?.length!==48)throw Error('Unexpected ground mask palette')
  const reader=new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate')).getReader()
  const stride=downtown?2048:512,table=averages(downtown&&palette)
  const pixels=new Uint32Array(stride*2048)
  let row=new Uint8Array(stride+1),above=new Uint8Array(stride+1),used=0,y=0
  // Keep just two packed rows. DataTexture starts at the bottom of the map.
  for(;;){
    const {value,done}=await reader.read()
    if(done)break
    for(let i=0;i<value.length;){
      const n=Math.min(row.length-used,value.length-i)
      row.set(value.subarray(i,i+n),used)
      used+=n;i+=n
      if(used<row.length)continue
      unfilter(row,above)
      if(y&1){
        const offset=(2047-(y>>1))*stride
        for(let j=1;j<=stride;j++)pixels[offset+j-1]=table[above[j]<<8|row[j]]
      }
      const swap=row
      row=above;above=swap;used=0;y++
    }
  }
  if(y!==4096||used)throw Error('Incomplete ground mask')
  const texture=new DataTexture(new Uint8Array(pixels.buffer),2048,2048,downtown?RGBAFormat:RedFormat)
  texture.generateMipmaps=true
  texture.magFilter=LinearFilter
  texture.minFilter=LinearMipmapLinearFilter
  texture.anisotropy=downtown?8:4
  texture.needsUpdate=true
  return texture
}

// Share the uniform itself across shader recompiles and context restoration,
// even if the asynchronous decode is still pending at the first render.
export function groundMask(source,mobile,downtown=false){
  const uniform={value:null}
  function original(){
    uniform.value=new TextureLoader().load(source)
    uniform.value.anisotropy=downtown?8:4
  }
  if(mobile&&typeof DecompressionStream==='function'){
    decodeGroundMask(source,downtown).then(texture=>{uniform.value=texture},original)
  }else original()
  return uniform
}
