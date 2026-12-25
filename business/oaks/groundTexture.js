import * as THREE from 'three'
import mask from './ground.json' with {type:'json'}

// Each pair of unsigned base-128 integers skips empty cells, then fills a
// horizontal run of yard cells. Rows start at the north edge and run east.
function decodeMask(width,height,runs){
  const bytes=atob(runs),data=new Uint8Array(width*height)
  let i=0,k=0
  function read(){
    let n=0,b,shift=0
    do{
      if(i>=bytes.length||shift>21)throw Error('Invalid Twelve Oaks ground mask')
      b=bytes.charCodeAt(i++)
      n|=(b&127)<<shift
      shift+=7
    }while(b&128)
    return n
  }
  while(i<bytes.length){
    k+=read()
    const end=k+read()
    if(end>data.length)throw Error('Twelve Oaks ground mask exceeds bounds')
    data.fill(255,k,end)
    k=end
  }
  return data
}

// One red texel per metre. The empty perimeter clamps every sample outside
// the neighborhood to zero. Keep the edges of roads and parking clear at
// every distance by disabling mipmaps.
export function oaksGround(){
  const [x,z,w,h]=mask.bounds
  const texture=new THREE.DataTexture(decodeMask(w,h,mask.runs),w,h,THREE.RedFormat)
  texture.minFilter=texture.magFilter=THREE.LinearFilter
  texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping
  texture.flipY=texture.generateMipmaps=false
  texture.needsUpdate=true
  return {oaksYards:{value:texture},oaksBounds:{value:new THREE.Vector4(x,z,w,h)}}
}
