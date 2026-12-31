import {parcel} from './survey.js'
import {serviceDoor,windowBay} from './architecture.js'
import {shift,turn,white,iron,concrete,hip,vent,panel} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

// These longer blocks have a broad recessed gallery. A straight flight
// comes down to a half landing and the two lower runs turn toward the walks.
const recess=3.46,edge=5.37,span=7.98,level=2.764,mid=1.403
const landing=8.31,half=.79,run=2.15
const rail=0x444545,cement=0xbeb9b0
function flight(m,f,base,top,near){
  m.place(f)
  const {rod}=sculpture(m,0,0),rise=(top-base)/8
  if(!near)for(let i=0;i<8;i++)
    m.box(0,base+rise*i,run*(7.5-i)/8,1.53,rise,run/8,cement,0,concrete,true)
  for(const x of [-.75,.75]){
    if(!near){
      for(const h of [.03,1]){
        const r=h===1?.045:.103
        rod([x,base+h,run],[x,top+h,0],r,r,rail,4)
      }
      for(const i of [0,4,8])m.box(x,base+rise*i,run*(8-i)/8,.048,1.018,.048,rail)
    }else{
      for(const i of [1,2,3,5,6,7]){
        const z=run*(8-i)/8,y=base+rise*i
        const a=[x,y,z-.014],b=[x,y,z+.014],c=[x,y+1,z+.014],d=[x,y+1,z-.014]
        m.face(a,b,c,d,0,rail)
        m.face(d,c,b,a,0,rail)
      }
    }
  }
}
function gallery(m,f,near){
  flight(m,shift(f,0,edge),mid,level,near)
  for(const s of [-1,1])flight(m,shift(f,s*half,landing,s*turn),.012,mid,near)
  m.place(f)
  if(!near){
    m.box(0,level-.17,(edge+recess)/2,span*2,.17,edge-recess,cement,0,concrete,true)
    m.box(0,mid-.157,landing,half*2,.157,half*2,cement,0,concrete,true)
    for(const x of [-.683,.683])m.box(x,-.03,landing,.113,mid-.123,.113,iron)
    for(const s of [-1,1]){
      m.box(4.18*s,.012,edge-.083,.143,5.26,.143,white)
      for(const h of [.122,.967])m.box(s*(span+.744)/2,level+h,edge,span-.744,.054,.059,rail)
    }
    m.box(0,mid+.967,landing+.75,1.58,.054,.06,rail)
  }else{
    for(const s of [-1,1]){
      for(let i=1;i<39;i++){
        const x=s*(.75+(span-.75)*i/39)
        if(Math.abs(x-4.18*s)<.1)continue
        panel(m,x,level+.14,edge+.01,.027,.853,0,rail)
      }
    }
    for(let x=-.59;x<.68;x+=.17)m.box(x,mid,landing+.75,.023,.995,.023,rail)
  }
}

// Both existing rows are occupied. Follow each row's own bearing under
// the stripes, stopping beneath the edges of the current service lane.
function court({patch}){
  const a=(x,v)=>[x,v+.00936*x],b=(x,v)=>[x,v+.01588*x]
  const l=-16.02,r=60.94
  patch([[l,17.49],[r,17.13],a(r,10.872),a(l,10.872)],-.027,0x797775,surface.old)
  patch([a(-15.83,10.872),a(r,10.872),a(r,9.41),a(-15.83,9.41)],.021,0xc7c0b4,surface.stone)
  patch([b(-30.48,29.22),b(55.82,29.22),[55.82,21.26],[-30.48,21.18]],-.027,0x797775,surface.old)
}

const endFence={x:19.97,z:-11.929,angle:.044}
// Keep the original routing anchors. The four fitted roof planes locate
// each actual center about a metre toward the east end of its survey box.
function block(id,dx,dz,yaw,w,d,eave,high,tint,fans,zFan){
  const front=d/2-.298,side=w/2-.303
  const model={x:dx,z:dz,angle:yaw}
  const map=(x,z)=>shift(model,x,z)
  return parcel(id,{
    turns:2,type:'house',height:high,roofColor:tint,open:true,
    footprints:[[dx,dz,w,d,yaw]],
    plan(layout){
      if(id===270)court(layout)
      const P=(u,v)=>{const p=map(u,v);return [p.x,p.z]}
      const walk=(l,r,back,front,L=l,R=r)=>layout.patch(
        [P(l,front),P(r,front),P(R,back),P(L,back)],.012,0xc4bdb1,surface.stone)
      walk(-span,span,recess,edge)
      walk(-half,half,edge,landing-half)
      const toe=half+run
      walk(-toe,toe,landing-half,landing+half)
      walk(toe,4.72,edge,10.38,toe,5.24)
      walk(-4.72,-toe,edge,10.38,-5.24,-toe)
    },
    collide(solid,post){
      const box=(x,z,width,depth)=>{
        const p=map(x,z)
        solid(p.x,p.z,width,depth,yaw)
      }
      box(0,(recess-front)/2,2*side,front+recess)
      for(const s of [-1,1]){
        box(s*(side+span)/2,(recess+front)/2,side-span,front-recess)
        const p=map(4.18*s,edge-.083)
        post(p.x,p.z,.091)
      }
      box(0,edge+run/2,1.58,run)
      box(0,landing,2*(half+run),2*half)
      if(id===273)solid(endFence.x,endFence.z,15.74,.194,endFence.angle)
    },
    draw(m,b,near){
      const f=shift(b,dx,dz,yaw)
      gallery(m,f,near)
      if(!near){
        hip(m,0,0,w,d,eave,high-eave,tint,finish.hip,white,finish.hipEnd)
        for(const x of fans)for(const s of [-1,1]){
          const y=high+(high-eave)*zFan/(d/2)
          vent(m,x+s*.448,y-.226,zFan,.648,.66,.726)
        }
        for(const [y,h] of [[-.051,level+.051],[level,eave-.168-level]]){
          const wall=0xefece1,doorY=y<0?.046:level+.012
          m.box(0,y,(recess-front)/2,side*2,h,front+recess,wall,finish.siding)
          for(const s of [-1,1]){
            m.box(s*(side+span)/2,y,(recess+front)/2,side-span,h,front-recess,wall,finish.siding)
            for(const x of [10.23,14.44])windowBay(m,s*x,front,1.824,y+.657,1.316,2)
            for(const x of [2.19,6.87])serviceDoor(m,s*x,recess,0xc4bbac,false,doorY,2.116)
            windowBay(m,s*4.62,recess,1.409,y+.745,1.153)
          }
        }
        m.place(shift(f,0,0,Math.PI))
        for(const y of [.703,level+.642])for(const s of [-1,1]){
          for(const u of [2.02,6.22,10.42,14.69])windowBay(m,u*s,front,1.026,y,1.243)
        }
      }else{
        for(const s of [-1,1]){
          for(const x of [span+.07,side-.067])m.box(s*x,.01,front+.047,.116,eave-.187,.098,white)
          for(const y of [1.76,level+1.76])for(const x of [2.94,6.13])m.box(s*x,y,recess+.085,.163,.251,.128,0xe9dcc1)
          for(const x of [3.4,13.11])m.box(s*x,high-.984,-.94,.111,.918,.118,0xa69e95)
        }
        if(id===270){
          m.place(shift(f,0,0,turn))
          m.box(3.02,.478,side+.093,2.58,.832,.202,0x888985)
          for(let i=0;i<8;i++)m.box(1.898+.32*i,.657,side+.202,.228,.44,.083,0xb0afa9)
        }
      }
      if(id===273&&!near){
        m.place(shift(b,endFence.x,endFence.z,endFence.angle))
        for(let i=-3;i<=3;i++)m.box(2.6*i,-.04,0,.128,1.269,.123,0x3a3630)
        for(const y of [.265,.657,1.043])m.box(0,y,.063,15.71,.13,.068,0x393632)
      }
    }
  })
}

export const flatlickCourt=[
  block(270,-1.271,-.301,-.0098,33.82,11.55,5.43,8.317,0x716f6b,[-11.39,-3.79,2.67,11.13],-1.91),
  block(273,-1.082,.084,.0048,33.62,11.52,5.36,8.243,0x76736f,[-10.97,-3.41,2.84,11.38],-2.36)
]
