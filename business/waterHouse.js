// Survey footprint, Water Street roof ridge and stone verge. Facade bays
// and heights are estimates from the existing seeded house in buildings.js.
import {panel,shingle,shift,turn} from './kit.js'
import {winterWreath} from './holidayTrim.js'

const trim=0xe8e5d9,casing=0xede7d3
const bays=[[24,26],[29,25],[25,26],[25,24]]

// Wrap the original residential tiles with relief at the painted frames.
// Offsets below follow the 256-unit atlas used by residential().
function frame(m,x,w,tile){
  const door=tile===29,u=w/256,h=2.78/256
  const head=3.1-h*(door?52:45),base=door?.32:3.1-182*h
  const half=(door?50:51)*u
  for(const s of [-1,1])
    m.box(x+s*(half-4*u),base,.027,8*u,head-base,.058,casing)
  m.box(x,head-.01,.036,2*half+.087,.074,.079,casing)
  m.box(x,base-.024,.057,2*half+.104,.059,.142,door?0x675745:casing)
  if(door){
    m.box(x+33*u,3.1-166*h,.045,.069,.077,.094,0xffc97d)
    m.box(x,.01,.23,1.78,.15,.53,0xb5afa2)
    m.box(x,.16,.106,1.62,.136,.25,0xd5cdba)
    winterWreath(m,x,1.64,.044,.263)
  }else if(tile===25)for(const s of [-1,1])m.box(x+s*68*u,3.1-119*h,.017,30*u,6*h,.042,0x422b25)
}

// The two roof planes meet along a ridge parallel to the road.
// Keep vents and gutter returns out of the distant shell.
function gable(m,b,near){
  const half=b.w/2,d=b.d/2,h=3.1,H=h+2.35
  for(const s of [-1,1]){
    m.place(shift(b,s*half,0,s*turn))
    if(near){
      panel(m,0,h+.69,.049,.84,.58,0,0x544e42)
      for(let i=0;i<5;i++)m.box(0,h+.72+.115*i,.068,.86,.044,.076,trim)
      for(const t of [-1,1])m.box(t*(d-.23),.05,.089,.111,h-.085,.107,trim)
      continue
    }
    m.face([-d,h,0],[d,h,0],[0,H,0],null,24,0xffffff)
    m.place(b)
    const r=(half+.265)*s,z=(d+.22)*s,y=h-.061
    m.face([-r,y,z],[r,y,z],[r,H,0],[-r,H,0],shingle,b.roofColor)
    m.box(0,y-.13,z-s*.132,Math.abs(r)*2,.18,.337,trim,0,0,true)
    for(const t of [-1,1]){
      const x=r*t
      const bar=[[x,y-.12,z],[x,y,z],[x,H,0],[x,H-.12,0]]
      m.face(...(t>0?bar.reverse():bar),0,trim)
    }
  }
  if(!near)m.box(0,H-.043,0,b.w+.56,.087,.128,b.roofColor,shingle,shingle)
}

// Water Street has a narrow strip of pale stone between grass and asphalt.
// Ripple the edge in near detail only. Keep this low surface walkable.
function verge(m,b){
  m.place(b)
  const z=x=>7.64-.11486*x
  const pt=(x,y,v)=>[x,y,z(x)+v]
  m.face(pt(-15,.02,-.33),pt(-15,.02,.34),pt(15,.02,.39),pt(15,.02,-.66),0,0xa9a18e)
  const palette=[0xe1ded3,0xc7c4ba,0xefece1,0xbeb8a8,0xdad4c9]
  for(let i=0;i<73;i++){
    const x=-14.79+i*.41,v=i%2?.128:-.159,c=palette[(i*17)%5]
    const r=.18+.063*(i%4),d=.14+.046*((i*3)%5)
    const a=pt(x-r,.015,v-.042),f=pt(x+.036,.015,v+d)
    const q=pt(x+r,.015,v+.052),k=pt(x-.083,.015,v-d)
    const p=pt(x+.036,.095+(i%3)*.037,v)
    m.face(a,f,p,null,0,c)
    m.face(f,q,p,null,0,c)
    m.face(q,k,p,null,0,c)
    m.face(k,a,p,null,0,c)
  }
}

// Keep all four walls on the actual survey edges, including the slight
// taper at the front. The original polygon remains the collision boundary.
function draw(m,b,near){
  for(let i=0;i<4;i++){
    const [x,z]=b.p[3-i],[u,v]=b.p[(6-i)%4],w=Math.hypot(u-x,v-z)/2
    m.place({x:(x+u)/2,z:(z+v)/2,angle:-Math.atan2(v-z,u-x)})
    if(!near)panel(m,0,-.06,0,2*w,.38,0,0x7b7063)
    for(const [j,tile] of bays[i].entries()){
      const mid=(j-.5)*w
      if(!near)panel(m,mid,.32,0,w,2.78,tile)
      else if(tile!==24)frame(m,mid,w,tile)
    }
  }
  gable(m,b,near)
  if(near)verge(m,b)
}

export const waterHouse={
  x:112.76,z:204.92,angle:-.55646,draw
}
