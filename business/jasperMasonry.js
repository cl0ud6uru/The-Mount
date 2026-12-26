// Local +Z faces Jasper. Tile the long runs so the bond and shingle pitch
// stay close to the scale of the individual bays.
import {concrete,panel,shift,turn,white} from './kit.js'
import {finish} from './village/finishes.js'

export function masonry(m,b,x,z,w,d,y,h,clay,base){
  for(const [u,v,a,width] of [[0,d/2,0,w],[w/2,0,turn,d],[0,-d/2,2*turn,w],[-w/2,0,-turn,d]]){
    m.place(shift(b,x+u,z+v,a))
    panel(m,0,-.055,0,width,y+.055,concrete,base)
    const count=Math.ceil(width/2.71)
    for(let i=0;i<count;i++){
      const l=-width/2+i*width/count,r=l+width/count
      m.face([l,y,0],[r,y,0],[r,h,0],[l,h,0],finish.blend,clay,[.86,.86,1,1])
    }
  }
  m.place(b)
}

export function ridge(m,x,z,w,d,y,rise,roof,clay,trim=white){
  const top=y+rise,t=.126,half=w/2+.32,eave=d/2+.38,count=Math.ceil(w/4.8)
  for(const s of [-1,1]){
    const v=z+s*eave
    for(let i=0;i<count;i++){
      const a=x+s*half*(i*2/count-1),b=a+s*half*2/count
      m.face([a,y+t,v],[b,y+t,v],[b,top+t,z],[a,top+t,z],finish.hip,roof)
    }
    const a=x-s*half,b=x+s*half
    m.face([a,y,z],[b,y,z],[b,y,v],[a,y,v],0,0xc7c1b3)
    m.box(x,y-.028,v,half*2-.026,.152,.079,trim)

    const u=x+s*w/2,left=z+s*eave,right=z-s*eave
    m.face([u,y,left],[u,y,right],[u,top,z],null,finish.gable,clay)
    const H=[b,top+t,z],L=[b,y+t,left],R=[b,y+t,right]
    const A=[b,y,left],B=[b,y,right],C=[b,top,z]
    m.face(A,C,H,L,0,trim)
    m.face(C,B,R,H,0,trim)
    m.face([u,y,left],[u,top,z],C,A,0,0xb7b2a6)
    m.face([u,top,z],[u,y,right],B,C,0,0xb7b2a6)
  }
}
