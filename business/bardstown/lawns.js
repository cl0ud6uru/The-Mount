import {DataTexture,RedFormat,LinearFilter,Vector4} from 'three'

// The land-cover survey mistook tree shadows and some old roofs for
// asphalt. Restore grass in these lots under the modeled walk and drive.
// Use the normal terrain shader so no second lawn texture or seams appear.
export function lawnMask(lots){
  const corners=lots.length?lots.flat():[[0,0]]
  const xs=corners.map(p=>p[0]),zs=corners.map(p=>p[1])
  const x=Math.floor(Math.min(...xs))-2,z=Math.floor(Math.min(...zs))-2
  const w=Math.ceil(Math.max(...xs))-x+2,d=Math.ceil(Math.max(...zs))-z+2
  const width=Math.min(4096,w*2),height=Math.min(4096,d*2)
  const data=new Uint8Array(width*height)
  for(const ring of lots){
    const points=ring.map(([u,v])=>[(u-x)*width/w,(v-z)*height/d])
    const rows=points.map(p=>p[1]),end=Math.ceil(Math.max(...rows))
    for(let row=Math.floor(Math.min(...rows));row<end;row++){
      const scan=row+.5
      let left=width,right=0
      for(let j=0;j<4;j++){
        const [a,b]=points[j],[c,e]=points[(j+1)%4]
        if((b>scan)===(e>scan))continue
        const col=a+(c-a)*(scan-b)/(e-b)
        left=Math.min(left,col)
        right=Math.max(right,col)
      }
      if(left<right)data.fill(255,row*width+Math.round(left),row*width+Math.round(right))
    }
  }
  // A blank border lets samples outside the district clamp to zero.
  const texture=new DataTexture(data,width,height,RedFormat)
  texture.minFilter=texture.magFilter=LinearFilter
  texture.needsUpdate=true
  return {lawnLots:{value:texture},lawnBounds:{value:new Vector4(x,z,w,d)}}
}
