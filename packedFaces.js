import {Vector3} from 'three'

// The street and building writers give each face private vertices. A quad
// shares only its diagonal (ABC, ACD), even in the separate winter range.
// Pack the same area-weighted normals as computeVertexNormals without a
// temporary Float32 buffer for every vertex. Keep both Float32 roundings.
export function packFaceNormals(g,out,stride){
  const p=g.attributes.position.array,index=g.index.array
  const u=new Vector3(),v=new Vector3(),first=new Vector3(),second=new Vector3()
  const f=Math.fround
  function cross(n,a,b,c){
    v.fromArray(p,b*3)
    n.fromArray(p,c*3).sub(v)
    return n.cross(u.fromArray(p,a*3).sub(v))
  }
  function rounded(n){
    return n.set(f(n.x),f(n.y),f(n.z))
  }
  function write(i,n){
    const k=i*stride
    rounded(n).normalize()
    out[k]=Math.round(f(n.x)*127)
    out[k+1]=Math.round(f(n.y)*127)
    out[k+2]=Math.round(f(n.z)*127)
  }
  for(let i=0;i<index.length;){
    const a=index[i++],b=index[i++],c=index[i++]
    cross(first,a,b,c)
    write(b,u.copy(first))
    if(index[i]===a&&index[i+1]===c){
      const d=index[i+2]
      i+=3
      cross(second,a,c,d)
      rounded(first).add(second)
      write(d,second)
    }
    write(a,first)
    const k=a*stride,l=c*stride
    out[l]=out[k];out[l+1]=out[k+1];out[l+2]=out[k+2]
  }
}
