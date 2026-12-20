// The leaf atlas already supplies the small-scale greens. These tints darken
// the lower branches and distinguish the clipped hedges from the taller yews.
const leafy=[
  [0x9ca587,0xcad8b0,0xe1edc0,0xfcf5d8],
  [0xa9a273,0xd7ca87,0xeee2a9,0xfffac3],
  [0x899c8a,0xadc5ae,0xc6dcc5,0xe2edcd]
]
const wine=[0x9b4c71,0xc56c85,0xdf768b,0xff97ae]

// Distance to a supporting edge of each strip, including tapered driveway ends.
// A disc of this radius is clear of every walk and drive in the house frame.
function clearance(h,x,z){
  let limit=Infinity
  for(const path of [h.drive,h.drive2,h.walk]){
    if(!path)continue
    for(let i=1;i<path.length;i++){
      const [a,b,w=1.1]=path[i-1],[u,v,W=1.1]=path[i]
      const dx=u-a,dz=v-b,len=Math.hypot(dx,dz)
      if(!len)continue
      const along=((x-a)*dx+(z-b)*dz)/len
      const across=Math.abs((x-a)*dz-(z-b)*dx)/len
      const k=(W-w)/(2*len),side=(across-w/2-k*along)/Math.hypot(1,k)
      limit=Math.min(limit,Math.max(-along,along-len,side))
    }
  }
  return limit-.018
}

// Trim adjoining mulch patches at a shared bisector. Close rows form a
// continuous scalloped bed without overlapping coplanar faces.
function bed(m,plants,x,z,r,limit,phase,stone,wide){
  const radius=Math.min(limit,r+(wide?.82:.39))
  let edge=[]
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7+phase,d=radius*(.94+.06*Math.sin(phase+11*i))
    edge.push([x+Math.sin(a)*d,.031,z+Math.cos(a)*d])
  }
  for(const [u,v,s] of plants){
    const dx=u-x,dz=v-z,d=Math.hypot(dx,dz)
    if(!d||d>radius+s+(wide?.82:.39))continue
    const mid=d*d*(r+.39)/(r+s+.78)
    const side=p=>(p[0]-x)*dx+(p[2]-z)*dz-mid
    const clipped=[]
    let a=edge.at(-1),f=side(a)
    for(const b of edge){
      const g=side(b)
      if((f<0)!==(g<0)){
        const t=f/(f-g)
        clipped.push([a[0]+(b[0]-a[0])*t,.031,a[2]+(b[2]-a[2])*t])
      }
      if(g<0)clipped.push(b)
      a=b;f=g
    }
    edge=clipped
  }
  const mulch=stone?0xd5bea7:wide?0x564740:0x76503c
  for(let i=1;i<edge.length-1;i++)m.face(edge[0],edge[i],edge[i+1],null,73,mulch)

  // A darker, slightly crowned core beneath each plant gives contact shade
  // without an alpha pass or extra materials.
  const center=[x,.046,z]
  const inside=edge.map(([a,,b])=>{
    const k=Math.min(.96,r*.96/Math.hypot(a-x,b-z))
    return [x+(a-x)*k,.033,z+(b-z)*k]
  })
  for(let i=0;i<inside.length;i++)
    m.face(center,inside[i],inside[(i+1)%inside.length],null,73,stone?0x948271:0x503d30)
}

export function plantBeds(m,b,h){
  m.place(b)
  const plants=h.shrubs
  if(!plants?.length)return
  const stone=h.x===-253.48,wide=h.x===-331.22
  for(const [x,z,r,height] of plants){
    const limit=clearance(h,x,z),size=Math.min(r,limit)
    if(size<=.02)continue
    const phase=Math.sin(x*4.71+z*9.17+h.x)*8
    bed(m,plants,x,z,r,limit,phase,stone,wide)

    // The drive-side beds on Shawnee and Cherokee have low pink blooms
    // and burgundy foliage among the evergreens.
    const burgundy=h.x===-292.89&&x===-4.49||h.x===-270.23&&z===8.82
    const flowers=h.x===-238.45&&x>0&&x<2||h.x===-292.89&&x>0
    const tall=height>2.65*r
    const colors=burgundy?wine:leafy[tall?2:Math.floor(Math.abs(phase))%3]
    const n=r>.72||tall?6:5
    const ring=(width,y,offset)=>Array.from({length:n},(_,i)=>{
      const a=phase+i*Math.PI*2/n+offset,t=Math.sin(i*17+phase+offset*8)
      const d=width*size*(.953+.047*t)
      return [x+d*Math.sin(a),height*(y+.029*t),z+d*Math.cos(a)]
    })
    const base=ring(tall?.71:.55,.065,0)
    const belly=ring(1,tall?.29:.42,.096)
    const crown=ring(tall?.49:.76,tall?.76:.845,-.053)
    const top=[x+size*.097*Math.sin(phase),height,z]
    for(let i=0;i<n;i++){
      const j=(i+1)%n,k=(i+Math.floor(phase))%3===0?1:0
      m.face(base[i],base[j],belly[j],belly[i],78,colors[k])
      m.face(belly[i],belly[j],crown[j],crown[i],78,colors[k+1])
      m.face(crown[i],crown[j],top,null,78,colors[k+2])
      if(flowers){
        const [u,y,v]=crown[i],d=.105*size
        m.face([u-d,y,v+d],[u+d,y,v+d],[u,y+d*1.8,v-d],null,0,i%2?0xe487a2:0xfac4cd)
      }
    }
  }
}
