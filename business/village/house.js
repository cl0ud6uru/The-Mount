import {concrete,hip,iron,metal as metalRoof,shift,turn} from '../kit.js'
import {finish} from './finishes.js'
import {structure,gable,tint} from './roofs.js'
import {details} from './openings.js'
import {plantBeds} from './landscape.js'

export function entrancePosts([,,w,,,,,,count]){
  if(count===1)return [0]
  return Array.from({length:count},(_,i)=>(w-.32)*(i/(count-1)-.5))
}

function steps(h,[x,z,w,,,,,,,,side=0]){
  let u=0,best=Infinity
  for(const [a,b,,,,,face=0] of h.doors)if(face===side){
    const d=Math.hypot(x-a,z-b)
    if(d<best){
      best=d
      u=side===0?a-x:side*(z-b)
    }
  }
  const width=Math.min(w-.19,1.57)
  return [Math.max((width-w)/2,Math.min((w-width)/2,u)),width]
}

function railing(m,x,y,z,w,color){
  if(w<.2)return
  m.box(x,y+.83,z,w,.071,.073,color)
  m.box(x,y+.088,z,w,.055,.058,color)
  const n=Math.ceil(w/.176)
  for(let i=0;i<=n;i++){
    const p=x+w*(i/n-.5),t=i===0||i===n?.067:.03
    m.box(p,y,z,t,.875,t,color)
  }
}

function stairRail(m,x,y,z,run,color){
  for(const t of [0,1/3,2/3,1])m.box(x,y*(1-t)-.14,z+t*run,.064,1.03,.064,color)
  const l=x-.04,r=x+.04,a=y+.9,c=.94,b=z+run
  m.face([l,c,b],[r,c,b],[r,a,z],[l,a,z],0,color)
  m.face([l,a-.076,z],[l,c-.076,b],[l,c,b],[l,a,z],0,color)
  m.face([r,c-.076,b],[r,a-.076,z],[r,a,z],[r,c,b],0,color)
}

// The curved edge and both reveals share vertices. Looking through the
// arcade from the side of a porch still leaves a real opening.
function arcade(m,posts,z,top,clear,brick,trim,base,key){
  const face=brick?base:trim,depth=brick?.33:.17
  const front=z+depth/2,back=z-depth/2
  for(let j=1;j<posts.length;j++){
    const left=posts[j-1],right=posts[j],mid=(left+right)/2
    const r=(right-left-(brick?.32:.15))/2
    if(r<.18)continue
    const rise=Math.min(r,clear*.36),spring=top-.28-rise
    const at=(i,t,d)=>[mid-(r+d)*Math.cos(i*Math.PI/12),
      spring+(rise+d)*Math.sin(i*Math.PI/12),t]
    for(let i=0;i<12;i++){
      const a=at(i,front,0),b=at(i+1,front,0),c=at(i+1,back,0),d=at(i,back,0)
      const A=[a[0],top,front],B=[b[0],top,front]
      const C=[c[0],top,back],D=[d[0],top,back]
      m.face(a,b,B,A,0,face,[.78,.78,1,1])
      m.face(c,d,D,C,0,face)
      m.face(d,c,b,a,0,face,[.62,.62,.78,.78])
      const f=front+.009,w=brick?.17:.071
      m.face(at(i,f,0),at(i+1,f,0),at(i+1,f,w),at(i,f,w),
        brick?finish.arch:0,face)
    }
    if(key)m.face([mid-.087,top-.321,front+.024],[mid+.087,top-.321,front+.024],
      [mid+.132,top-.037,front+.024],[mid-.132,top-.037,front+.024],0,trim)
  }
}

function porch(m,b,h,data,near){
  const [x,z,w,d,y,eave,rise,shape,,style,face=0]=data
  const f=shift(b,x,z,face*turn),posts=entrancePosts(data)
  const [u,width]=steps(h,data),trim=h.edge,base=tint(h.wall)
  const metal=style.includes('iron'),pier=style.includes('brick')
  const arched=style.includes('arch'),masonry=pier&&arched
  const continuous=style.includes('continuous')
  const sideways=h.x===-387.48
  const rails=h.railColor?tint(h.railColor):metal?iron:h.x===-352.03?0x895a40:trim
  const cover=h.metal?metalRoof:finish.shingle
  m.place(f)
  if(near){
    const n=continuous?0:Math.ceil(y/.182)
    if(sideways)m.place(shift(f,-w/2,d/2,-turn))
    // Give each tread its own strip. Stacking full-depth steps puts
    // several concrete faces in exactly the same plane on both sides.
    for(let i=1;i<n;i++){
      const z=(sideways?0:d)+.297*(n-i-.5)
      m.box(sideways?0:u,.001,z,sideways?1.18:width,i*y/n,.297,0xc4bbac,concrete,concrete)
    }
    if(sideways){
      stairRail(m,.59,y,0,.297*(n-1),rails)
      m.place(f)
    }
    if(arched)arcade(m,posts,d-.15,eave,eave-y,masonry,trim,base,style.includes('keystone'))
    if(style.includes('balcony')){
      railing(m,0,eave+.051,d-.068,w-.1,iron)
      for(const s of [-1,1]){
        m.place(shift(f,s*(w/2-.05),d/2,turn))
        railing(m,0,eave+.051,0,d-.08,iron)
      }
      m.place(f)
    }
    for(const x of posts){
      if(masonry){
        m.box(x,y,d-.15,.445,.19,.445,trim)
        m.box(x,eave-.324,d-.15,.412,.116,.412,trim)
        continue
      }
      const size=pier?.41:metal?.113:.223
      if(pier)m.box(x,y,d-.15,size,.8,size,base,finish.brick)
      m.box(x,y+(pier?.8:0),d-.15,size+.036,.088,size+.036,trim)
      m.box(x,eave-.315,d-.15,size+.035,.114,size+.035,trim)
    }
    if(style.includes('rail')){
      if(h.x===-378.64)stairRail(m,u-width/2,y,d-.044,.297*(n-1),rails)
      if(sideways||continuous)railing(m,0,y,d-.15,w-.254,rails)
      for(const s of [-1,1]){
        if(sideways&&s<0)continue
        const p=u+s*width/2,q=(w/2-.127)*s
        if(!sideways&&!continuous)railing(m,(p+q)/2,y,d-.15,Math.abs(p-q),rails)
        if(style.includes(s<0?'skipLeft':'skipRight'))continue
        m.place(shift(f,q,d/2,turn))
        railing(m,0,y,0,d-.175,rails)
        m.place(f)
      }
    }
    return
  }
  m.box(0,-.05,d/2,w,y+.05,d,y>.4?base:0xbeb6ac,y>.4?finish.brick:concrete,concrete)
  if(shape==='none')return
  for(const x of posts){
    const size=masonry?.35:metal?.073:pier?.23:.154
    m.box(x,y,d-.15,size,eave-y,size,masonry?base:metal?iron:trim,masonry?finish.pier:0)
  }
  m.box(0,eave-.213,d-.145,w,.221,.24,trim,0,0,true)
  if(shape==='flat'||style.includes('balcony')){
    m.box(0,eave-.123,d/2,w+.197,.184,d+.133,trim,0,3,true)
  }else if(shape==='gable'){
    m.place(shift(f,0,d*.397))
    const brick=style.includes('brickGable')
    gable(m,w,d*1.206,eave,rise,h.cover,brick?'brick':'siding',brick?base:trim,trim,.185,style.includes('openGable'),cover)
  }else if(shape==='hip'){
    hip(m,0,0,w+.39,d*2+.31,eave+.117,rise,h.cover,cover,trim)
  }else{
    const l=-w/2-.14,r=-l,v=d+.215,Y=eave+rise,t=.118
    const a=[l,eave,v],c=[r,eave,v],p=[r,Y,-.063],q=[l,Y,-.063]
    const n=Math.max(1,Math.round(w/3.8))
    for(let i=0;i<n;i++){
      const x=l+(r-l)*i/n,u=l+(r-l)*(i+1)/n
      m.face([x,eave,v],[u,eave,v],[u,Y,-.063],[x,Y,-.063],cover,h.cover)
    }
    // A narrow sloping fascia leaves the ends of an open porch clear.
    const low=([x,y,z])=>[x,y-t,z]
    m.face(low(c),low(a),low(q),low(p),0,trim)
    m.face(low(a),low(c),c,a,0,trim)
    m.face(low(c),low(p),p,c,0,trim)
    m.face(low(q),low(a),a,q,0,trim)
  }
}

function roofRail(m,b,[x,z,y,width]){
  const color=0xb6a176
  for(let j=0;j<4;j++){
    m.place(shift(b,x,z,j*turn))
    const z0=width/2,a=-z0
    m.box(a,y-.59,z0,.098,1.53,.098,color)
    for(const dy of [.02,.82])m.box(0,y+dy,z0,width,.083,.097,color)
    for(let i=0;i<3;i++){
      const u=a+i*width/3,v=u+width/3
      for(const s of [1,-1]){
        const c=y+.46-s*.38,d=y+.46+s*.38
        m.face([u,c-.048,z0],[v,d-.048,z0],[v,d+.048,z0],[u,c+.048,z0],0,color)
      }
    }
  }
}

export function houseModel(data){
  const h={...data,edge:tint(data.trim),cover:tint(data.roof)}
  return (m,b,near)=>{
    if(near){
      details(m,b,h)
      plantBeds(m,b,h)
      if(h.roofRail)roofRail(m,b,h.roofRail)
    }else structure(m,b,h)
    for(const data of h.porches??[])porch(m,b,h,data,near)
    m.place(b)
  }
}
