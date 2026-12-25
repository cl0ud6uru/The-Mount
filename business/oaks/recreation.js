// Cedar Point Drive. Local origin (1293,246) with no rotation.
// Work in the road frame, with +Z toward the street and +X up the hill.
import {shift,iron,white,turn} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

const angle=1.9858268764,origin={x:0,z:0,angle}
const courtX=-4.78,ends=[1.16,15.8],left=-23,right=13.47,back=-8.18,front=24.78
const fences=[
  [left,front,right,front],[right,front,right,17.87],[right,15.97,right,back],
  [right,back,left,back],[left,back,left,front]
]
const lights=[
  [-13.17,front,Math.PI],[6.08,front,Math.PI],[-13.17,back,0],[6.08,back,0],
  [left,1.17,turn],[left,15.85,turn],[right,1.17,-turn],[right,15.85,-turn]
]
const ball=[44.23,-23,.112],play=[21.17,4.85,-.042]
const binX=15.6,binZ=18.97
const seats=[[courtX,22.92,turn],[11.94,18.37,-turn],[27.98,6.18,-turn],[35.26,-21.75,-turn+.112]]
const playParts=[[0,-2.34,1.52,4.17],[0,-4.93,.91,1.07],[-1.61,-3.65,1.92,.88],
  [1.61,-1.03,1.92,.88],[0,2.19,.35,3.82],[0,5.06,2.77,.2]]
function fenceRuns(run){
  for(const [x,z,u,v] of fences)run((x+u)/2,(z+v)/2,Math.hypot(x-u,z-v),.069,Math.atan2(z-v,u-x))
}
function plan({area,patch,tree}){
  const pad=(x,z,w,d,c,m,h,a=0)=>{
    const p=shift(origin,x,z,a)
    area(p.x,p.z,w,d,p.angle,c,m,h)
  }
  const quad=(q,h,c,m)=>patch(q.map(([x,z])=>{
    const p=shift(origin,x,z)
    return [p.x,p.z]
  }),h,c,m)
  // Faded roadside parking strip. Its flared corners meet the asphalt
  // at both ends, leaving the rest of the verge and the footway open.
  quad([[-27.06,28.22],[-3.98,28.22],[-2.57,36.86],[-29.44,36.86]],.009,0x69645f,surface.old)
  for(let k=0;k<=8;k++)pad(-26.79+2.81*k,30.81,.082,4.98,0xada69b,surface.paint,.014)
  pad(-4.75,27.59,36.44,1.28,0xbcb5a9,surface.stone,.012)
  pad(-4.75,25.85,36.44,2.15,0x57473a,surface.old,.006)
  pad(14.37,21.9,1.72,12.61,0xbcb5a9,surface.stone,.011)
  pad(13.52,16.92,1.7,1.6,0xbcb5a9,surface.stone,.01)

  // Twin blue court surfaces and doubles alleys. Light lines share
  // endpoints at every junction to avoid overlapping paint.
  pad(-4.765,8.3,36.47,32.96,0x718673,surface.old,.002)
  const line=(x,z,w,d)=>pad(x,z,w,d,0xe4e4de,surface.paint,.014)
  for(const z of ends){
    pad(courtX,z,23.77,10.97,0x577494,surface.old,.007)
    for(const s of [-1,1]){
      line(courtX+s*11.85,z,.07,10.97)
      line(courtX,z+s*5.45,23.63,.07)
      line(courtX,z+s*4.115,23.63,.055)
      line(courtX+s*6.4,z,.055,8.175)
    }
    line(courtX,z,12.745,.055)
  }
  pad(play[0],play[1],7.14,12.24,0x764a35,surface.old,.003,play[2])
  pad(ball[0],ball[1],12.62,19.73,0xb6ac9c,surface.stone,.003,ball[2])
  // A few broadleaf crowns along the woodland edge south of the courts.
  for(const [x,z,h] of [[-31.7,10.86,7.5],[-52.86,8.8,8.5],[-66.9,1.1,8.8],[63.8,16.4,12.3]]){
    const p=shift(origin,x,z)
    tree(p.x,p.z,h)
  }
}
function collide(solid,post){
  const block=(x,z,w,d,a=0)=>{
    const p=shift(origin,x,z,a)
    solid(p.x,p.z,w,d,p.angle)
  }
  const pole=(x,z,r)=>{
    const p=shift(origin,x,z)
    post(p.x,p.z,r)
  }
  fenceRuns(block)
  for(const z of ends)block(courtX,z,.104,12.78)
  for(const [x,z,a] of seats)block(x,z,1.88,.56,a)
  const t={x:play[0],z:play[1],angle:play[2]}
  for(const [x,z,w,d] of playParts){
    const p=shift(t,x,z)
    block(p.x,p.z,w,d,t.angle)
  }
  for(const s of [-1,1]){
    const p=shift({x:ball[0],z:ball[1],angle:ball[2]},0,s*10.9)
    pole(p.x,p.z,.098)
  }
  block(21.49,-8.15,1.68,2.23)
  pole(binX,binZ,.28)
}
const poleGreen=0x3d5f46,wire=0x858c84,slat=0x334938
function fence(m,b,near,x,z,w,d,a){
  m.place(shift(b,x,z,a))
  const n=Math.ceil(w/3.1)
  if(!near){
    m.box(0,3.07,0,w,.048,.048,wire)
    for(let i=0;i<=n;i++)
      m.box((i/n-.5)*w,-.018,0,.056,3.132,.056,wire)
    return
  }
  // Thin, two-sided wires preserve views through the chain link.
  const count=Math.ceil(w/.66),step=w/count
  for(let i=0;i<count;i++)for(const sign of [-1,1]){
    const x=-w/2+(i+.5)*step,u=x-sign*.84,v=x+sign*.84
    if(Math.abs(u)>=w/2||Math.abs(v)>=w/2)continue
    const A=[u,.085,0],B=[u+.012,.085,0],C=[v+.012,3.09,0],D=[v,3.09,0]
    m.face(A,B,C,D,0,wire)
    m.face(D,C,B,A,0,wire)
  }
}
function bench(m){
  for(const s of [-1,1]){
    m.box(.72*s,.003,0,.068,.46,.45,iron)
    m.box(.72*s,.44,-.22,.05,.45,.053,iron)
  }
  for(const z of [-.16,0,.16])m.box(0,.46,z,1.88,.05,.143,slat)
  for(const y of [.63,.77])m.box(0,y,-.175,1.88,.11,.036,slat)
}
function draw(m,b,near){
  const frame=shift(b,0,0,angle)
  m.place(b)
  fenceRuns((...data)=>fence(m,frame,near,...data))
  for(const [x,z,a] of lights){
    m.place(shift(frame,x,z,a))
    if(!near){
      m.box(0,-.03,0,.116,9.66,.116,poleGreen)
      m.box(0,9.38,.41,.084,.088,.85,poleGreen)
      m.box(0,9.29,1.01,.45,.132,.73,poleGreen,0,0,true)
    }else m.box(0,9.27,1.01,.389,.025,.625,0xddd9bf,0,0,true)
  }
  if(!near){
    m.place(frame)
    for(const z of ends){
      for(const s of [-1,1]){
        m.box(courtX,.01,z+s*6.39,.087,1.098,.087,iron)
        const edge=[courtX,1.079,z+s*6.39],center=[courtX,.915,z]
        const a=[courtX,.059,z],b=[courtX,.059,edge[2]]
        m.face(a,b,edge,center,0,0x374340)
        m.face(center,edge,b,a,0,0x374340)
        const hat=[courtX,1.117,edge[2]],tie=[courtX,.953,z]
        m.face(center,edge,hat,tie,0,white)
        m.face(tie,hat,edge,center,0,white)
      }
    }
    m.box(binX,.002,binZ,.51,.91,.51,slat)
    m.box(binX,.912,binZ,.56,.046,.56,iron)
  }else{
    m.place(frame)
    const {round}=sculpture(m,0,0)
    for(let i=0;i<15;i++)round(-14.21+i*1.906,.292,25.85,.839,.41,.731,
      (j,k)=>k<2?0x374826:(i+j)%2?0x586636:0x607239,7,4)
    for(const p of seats){
      m.place(shift(frame,...p))
      bench(m)
    }
    // Picnic table behind the swings.
    m.place(shift(frame,21.49,-8.15,turn))
    for(const s of [-1,1]){
      m.box(s*.72,.01,0,.087,.727,.742,slat)
      m.box(s*.72,.379,0,.087,.064,1.57,slat)
      m.box(0,.441,s*.7,2.23,.057,.25,slat)
    }
    m.box(0,.735,0,2.23,.078,.83,slat)
  }
  basketball(m,shift(frame,...ball),near)
  playset(m,shift(frame,...play),near)
  m.place(b)
}



// The Cedar Point goals face each other from the short ends of the slab.
// Each fan-shaped board is solid white on the court side and gray behind.
const fan=[[-.56,2.89],[.56,2.89],[.75,3.08],[.75,3.36],[.61,3.62],[.34,3.79],
  [0,3.84],[-.34,3.79],[-.61,3.62],[-.75,3.36],[-.75,3.08]]
function basketball(m,b,near){
  const rim=0x99543d
  for(const z of [-10.9,10.9]){
    m.place(shift(b,0,z,z<0?0:Math.PI))
    if(near){
      const {rod}=sculpture(m,0,0)
      for(const s of [-1,1])rod([0,2.64,.024],[s*.39,3.42,.93],.028,.022,iron,4)
      m.box(0,2.95,.887,.23,.36,.074,iron,0,0,true)
      continue
    }
    m.box(0,-.035,0,.135,3.19,.135,iron)
    m.box(0,3.023,.46,.124,.132,.94,iron,0,0,true)
    const face=fan.map(([x,y])=>[x,y,.986]),back=fan.map(([x,y])=>[x,y,.922])
    for(let i=0;i<fan.length;i++){
      const j=(i+1)%fan.length
      m.face(face[i],back[i],back[j],face[j],0,0xacaea8)
      if(i>0&&j>0){
        m.face(face[0],face[i],face[j],null,0,white)
        m.face(back[0],back[j],back[i],null,0,0xb7c0bd)
      }
    }
    // A shallow open ring, including the underside visible to a walker.
    m.box(0,2.986,1.072,.146,.064,.187,rim,0,0,true)
    const ring=i=>{
      const a=i*Math.PI/6,x=Math.cos(a),v=Math.sin(a)
      return [[.25*x,3.05,1.359+.25*v],[.25*x,3.023,1.359+.25*v],
        [.225*x,3.023,1.359+.225*v],[.225*x,3.05,1.359+.225*v]]
    }
    for(let i=0;i<12;i++){
      const a=ring(i),c=ring(i+1)
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        m.face(a[j],c[j],c[k],a[k],0,rim)
      }
    }
  }
  m.place(b)
}

// Cedar Point Drive. The swings face across the long axis of the mulch bed.
function playset(m,b,near){
  m.place(b)
  const timber=0xb65e33,cedar=0xd07a42,beam=0x8f4629,metal=0x545952
  const forest=0x255547,green=0x427d65,orange=0xe9853f

  // Horizontal sections through a raked upright. Ends land inside a beam
  // or below the bed. The same four faces make each hanging strap.
  function strut(x,y,z,X,Y,Z,w,color){
    const r=w/2
    const end=(a,b,c)=>[[a-r,b,c+r],[a+r,b,c+r],[a+r,b,c-r],[a-r,b,c-r]]
    const base=end(x,y,z),top=end(X,Y,Z)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      m.face(base[i],base[j],top[j],top[i],0,color)
    }
  }
  function sheet(a,b,c,d,front,back){
    m.face(a,b,c,d,0,front)
    m.face(d,c,b,a,0,back)
  }
  function tower(z,y,exit){
    if(!near){
      m.box(0,y-.135,z,1.52,.135,1.55,beam,0,0,true)
      const eave=y+(exit<0?1.62:1.31)
      for(const s of [-1,1]){
        for(const t of [-1,1])m.box(s*.68,-.035,z+t*.69,.133,eave+.09,.133,timber)
        m.box(s*.68,eave-.105,z,.147,.139,1.72,cedar)
        m.box(0,eave-.113,z+s*.69,1.36,.125,.115,beam)
        const lo=z-s*.93,hi=z+s*.93
        sheet([s*.86,eave-.08,hi],[s*.86,eave-.08,lo],[0,eave+.65,lo],
          [0,eave+.65,hi],green,forest)
      }
      m.box(0,eave+.59,z,.076,.081,1.92,forest)
    }else{
      // Leave the rear ladder and both ends of the bridge open.
      const x=-exit*.68
      for(const h of [.12,.8]){
        m.box(x,y+h,z,.088,.099,1.38,cedar)
        if(exit>0)m.box(0,y+h,z+.69,1.38,.099,.091,cedar)
      }
      for(const t of [-.42,-.14,.14,.42]){
        m.box(x,y+.19,z+t,.072,.63,.098,timber)
        if(exit>0)m.box(t,y+.19,z+.69,.093,.63,.073,timber)
      }
    }
  }
  function slide(z,y,s){
    // A flared runout and two raised lips follow the same curved profile.
    let prev
    for(const [d,h,w] of [[.65,y,.31],[.95,y-.09,.31],[1.4,y*.63,.32],
      [1.89,.42,.32],[2.18,.24,.33],[2.57,.18,.39]]){
      const x=d*s
      const row=[[x,h+.137,z-s*(w+.04)],[x,h,z-s*w],[x,h,z+s*w],[x,h+.137,z+s*(w+.04)]]
      if(prev)for(let i=0;i<3;i++)sheet(prev[i],prev[i+1],row[i+1],row[i],i===1?orange:0xcf6135,0xb0542a)
      prev=row
    }
    m.box(s*2.26,.005,z,.21,.205,.54,beam)
  }

  tower(-3.65,1.66,-1)
  tower(-1.03,1.43,1)
  if(!near){
    slide(-3.65,1.66,-1)
    slide(-1.03,1.43,1)
    m.box(0,1.38,-2.34,1.12,.13,1.16,timber,0,0,true)
    // A-frame at the open end, with a cross tie below the beam.
    m.box(0,2.48,2.43,.18,.195,5.79,cedar,0,0,true)
    m.box(0,2.45,-.34,1.37,.187,.136,beam)
    for(const s of [-1,1])strut(s*1.34,-.02,5.05,s*.038,2.61,5.05,.148,timber)
    m.box(0,1.07,5.14,1.62,.148,.088,beam)
    return
  }
  for(const s of [-1,1]){
    m.box(s*.63,2.22,-2.34,.074,.083,1.35,cedar)
    m.box(s*.63,1.86,-2.34,.054,.056,1.35,timber)
    strut(s*.39,.015,-5.43,s*.39,1.65,-4.38,.096,cedar)
  }
  for(let i=1;i<=5;i++)m.box(0,i*.277,-5.43+i*.177,.83,.078,.101,beam)
  // Three flexible seats, each slung by its ends from the overhead beam.
  for(const z of [.66,2.22,3.75]){
    for(const s of [-1,1]){
      strut(0,.56,z+s*.247,0,2.55,z+s*.335,.02,metal)
      const a=z+s*.25
      sheet([-.116,.56,a],[.116,.56,a],[.116,.445,z],[-.116,.445,z],forest,forest)
    }
  }
}

export const recreation={draw,plan,collide}
