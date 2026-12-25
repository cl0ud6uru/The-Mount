// The stone entrances stand on the straight after the bend. In the gate
// frame +Z looks back toward the bypass, +X is on the inbound driver's right.
import {shift,shrub,stone,brick} from '../kit.js'
import {type} from '../lettering.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

const gate=shift({x:891.48,z:-93.69,angle:Math.atan2(-30.72,-22.42)},0,-22.38)
const approach={x:804.99,z:-89.36,angle:Math.atan2(16.65,37.65)}
const lights=[[19.3,-7.5],[20.25,7.56],[32.6,-8.55],[34.12,6.53]]
const fence=[[7.7,-29.6],[7.7,-10.2],[12.1,-8.48],[28.3,-8.48],[32.2,-9.14],[34.53,-13.02],[34.53,-24.3]]
const lampBlack=0x292926,cap=0xe3dac7,field=0xbfae97,mulch=0x624b39
const ashlar=[0xc9b9a1,0xd4c5af,0xd8c9b5,0xbca991,0xcab8a3,0xbfaf9c]
const flag=[31.3,17.6]
const marker=[-6.7,-5.66]
const ends=[-1,1]
const pos=(f,x,z)=>{
  const p=shift(f,x,z)
  return [p.x,p.z]
}

// Coordinates relative to the opening of each arch. The short inner return
// faces traffic. Outboard, the sign panel steps down to two shorter bays.
const piers=[[-2.17,-2.69,3.33],[-1.5,0,3.55],[1.5,0,3.55],[9.22,0,3.42],[12.62,0,3.18]]
const walls=[[-1.835,-1.345,.49,2.76,2.73,Math.atan2(.67,2.69)],[5.36,0,7.68,.49,2.68],
  [10.92,0,3.33,.49,2.42],[13.85,0,2.49,.49,2.12]]
const wing=s=>s<0?shift(gate,-11.15,.12,.186):shift(gate,10.78,.22,-.202)

function inscription(c,w,h){
  for(const [word,y,width] of [['TWELVE',.259,.99],['OAKS',.748,.635]]){
    type(c,word,w*.509,h*(y+.038),w*width,h*.433,'#857664','1em Georgia')
    type(c,word,w*.5,h*y,w*width,h*.433,'#211e1a','1em Georgia')
  }
}

// Lobed metal oak leaves flanking the raised lettering. A fold along the
// midrib catches the light on the upper half of each side.
function oak(m,s){
  const at=(a,b,z)=>[s*(7.34+a*.94+b*.34),1.77+b*.94-a*.34,z]
  const edge=[[0,-.52],[.18,-.44],[.31,-.29],[.265,-.2],[.155,-.18],
    [.438,.011],[.439,.142],[.348,.186],[.213,.157],[.328,.36],
    [.298,.458],[.135,.399],[.113,.606],[0,.697]]
  for(const r of ends){
    const points=edge.map(([x,y])=>at(x*r,y,.318))
    if(r*s<0)points.reverse()
    for(let j=1;j<points.length;j++)
      m.face(at(0,.04,.364),points[j-1],points[j],null,0,r>0?0x221f1b:0x332f28)
  }
  const {rod}=sculpture(m,0,0)
  rod(at(0,-.766,.319),at(0,.591,.353),.025,.008,0x302b26,4)
}

function arch(m){
  const base=1.82,r=.925,top=2.994,d=.287,n=16
  const point=(i,z,radius=r)=>[radius*Math.cos(i*Math.PI/n),base+radius*Math.sin(i*Math.PI/n),z]
  for(let i=0;i<n;i++){
    const a=point(i,d),b=point(i+1,d),c=point(i+1,-d),e=point(i,-d)
    m.face(b,a,[a[0],top,d],[b[0],top,d],brick,field)
    m.face(e,c,[c[0],top,-d],[e[0],top,-d],brick,field)
    m.face(a,b,c,e,stone,0xaa967e)
    for(const s of ends){
      const j=s>0?i:i+1,k=j+s,z=.303*s
      m.face(point(k,z),point(j,z),point(j,z,1.103),point(k,z,1.103),0,ashlar[i%6])
    }
  }
  m.box(0,top,0,1.955,.085,.704,cap)
}

function lantern(m,x,y,z){
  const {rod}=sculpture(m,x,z)
  rod([0,y,0],[0,y+.133,0],.092,.043,lampBlack,5)
  rod([0,y+.114,0],[0,y+.176,0],.069,.151,lampBlack,5)
  rod([0,y+.176,0],[0,y+.401,0],.106,.146,0xffedc5,5)
  rod([0,y+.401,0],[0,y+.522,0],.196,.035,lampBlack,5)
  for(const s of ends)for(const t of ends)
    rod([.074*s,y+.166,.074*t],[.107*s,y+.402,.107*t],.014,.016,lampBlack,3)
}

// Slightly irregular courses, with mortar showing through the joints.
function courses(m,s){
  for(let row=0;row<12;row++){
    const y=.046+row*.218
    for(let i=0;i<=12;i++){
      const l=2.081+i*.548-.277*(row%2),a=Math.max(2.081,l),b=Math.min(8.637,l+.53)
      if(b<=a)continue
      const z=.254+.003*((i+row)%3),x=s*(a+b)*.5
      m.face([x-(b-a)*.5,y,z],[x+(b-a)*.5,y,z],[x+(b-a)*.5,y+.203,z],
        [x-(b-a)*.5,y+.203,z],0,ashlar[(row*5+i*7+i*row)%6])
    }
  }
}

function masonry(m,s,near){
  if(!near){
    for(const [x,z,w,d,h,yaw=0] of walls){
      m.place(shift(wing(s),x*s,z,yaw*s))
      m.box(0,-.044,0,w,h+.044,d,field,stone)
      m.box(0,h,0,w+.071,.077,d+.081,cap)
    }
    m.place(wing(s))
    for(const [u,z,h] of piers){
      const x=u*s
      m.box(x,-.04,z,1.16,h+.04,1.16,0xc4b095,brick)
      m.box(x,h-.66,z,1.218,.095,1.218,0xc9baa4,brick)
      m.box(x,h,z,1.312,.091,1.312,cap)
      const ring=[[-1,1],[1,1],[1,-1],[-1,-1],[-1,1]]
      for(let i=0;i<4;i++){
        const edge=([u,v])=>[x+u*.656,h+.091,z+v*.656]
        m.face(edge(ring[i]),edge(ring[i+1]),[x,h+.212,z],null,0,cap)
      }
    }
    arch(m)
    m.sign(4.79*s,1.635,.298,4.22,1.471,inscription)
    oak(m,s)
    return
  }
  courses(m,s)
  for(const [x,z,h] of piers)lantern(m,x*s,h+.209,z)
  for(let i=0;i<15;i++){
    const x=(2.47+i*.836)*s
    shrub(m,x,.917,.28+.04*(i%3),.42+.041*(i%4))
    for(let j=0;j<7;j++){
      const u=x+(j-3)*.107,z=1.327+.026*(i%3)
      m.face([u-.071,.025,z],[u+.074,.025,z],[u+.06,.182+.039*(j%3),z+.063],null,0,
        j%2?0xbaba70:0x939154)
    }
  }
  for(const [x,z,r,h] of [[-1.46,.94,.34,.89],[1.47,.99,.311,.98],[14.94,.1,.755,2.41],
    [-2.47,.345,.32,.51],[-2.46,-.55,.36,.49],[-2.67,-1.46,.31,.48],[-3.11,-2.41,.36,.61],
    [-2.99,-3.35,.38,.48]])shrub(m,x*s,z,r,h)
}

function globe(m,x,z){
  const {rod,round}=sculpture(m,x,z)
  rod([0,-.02,0],[0,.118,0],.239,.218,lampBlack,8)
  rod([0,.118,0],[0,.5,0],.195,.071,lampBlack,8)
  rod([0,.48,0],[0,4.43,0],.075,.051,lampBlack)
  rod([0,4.34,0],[0,4.64,0],.068,.139,lampBlack)
  round(0,4.788,0,.173,.221,.173,0xf9e7b8,8,5)
  rod([0,4.96,0],[0,5.088,0],.076,.037,0xdac699)
}

function flagpole(m){
  const [x,z]=flag,{rod,round}=sculpture(m,x,z)
  rod([0,-.018,0],[0,8.74,0],.087,.042,0xb1aaa0,8)
  round(0,8.785,0,.073,.073,.073,0xdbc690,6,3)
  const p=(u,v)=>[x+1.407*u-.216*u*v,8.637-v*.979-.541*u-.158*Math.sin(u*Math.PI),
    z+.101*Math.sin(u*11)+u*v*.113]
  for(let i=0;i<6;i++)for(let j=0;j<13;j++){
    const a=p(i/6,j/13),b=p((i+1)/6,j/13),c=p((i+1)/6,(j+1)/13),d=p(i/6,(j+1)/13)
    const tint=i<3&&j<7?0x383e59:j%2?0xe6decb:0x9e393e
    m.face(a,b,c,d,0,tint)
    m.face(d,c,b,a,0,tint)
  }
  for(const t of ends)shrub(m,x+t*.92,z+.37,.72,.92)
}

function fenceRuns(fn){
  for(let i=1;i<fence.length;i++){
    const [x,z]=fence[i-1],[u,v]=fence[i]
    fn(shift(approach,(x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)),Math.hypot(u-x,v-z))
  }
}

// One surveyed lot owns the batch. Keep the entrance aligned to the two
// road tangents even if that house's facade is independently reoriented.
export function twelveOaksEntry(home){
  const local=({x,z,angle})=>shift({x:0,z:0,angle:-home.angle},x-home.x,z-home.z,angle)
  const point=(f,...args)=>pos(local(f),...args)
  return {
    draw(m,b,near){
      for(const s of ends){
        m.place(wing(s))
        masonry(m,s,near)
      }
      m.place(gate)
      if(!near){
        flagpole(m)
        // Low dark board beyond the left arch. No lettering was legible.
        const [mx,mz]=marker
        m.box(mx,.366,mz,1.34,.71,.095,0x332f28)
        for(const s of ends)m.box(mx+s*.51,-.035,mz-.069,.113,1.124,.117,lampBlack)
        m.box(0,.013,0,.86,.097,18.6,0xb8ae99)
        m.box(0,.11,0,.694,.014,18.436,mulch)
        for(const s of ends)m.box(s*4.839,-.021,0,.237,.128,20.47,0xc4b9a4)
        m.place(approach)
        for(const p of lights)globe(m,...p)
        fenceRuns((frame,l)=>{
          m.place(frame)
          const n=Math.ceil(l/2.68)
          for(let i=0;i<n;i++)m.box((i/n-.5)*l,-.045,0,.128,1.168,.128,lampBlack)
          for(let i=0;i<4;i++)m.box(0,.133+i*.276,0,l,.11,.084,0x332f28)
        })
        m.place(approach)
        const [x,z]=fence.at(-1)
        m.box(x,-.045,z,.128,1.168,.128,lampBlack)
      }else{
        for(const t of [-8.59,-5.03,-3.54,-2.07,1.64,3.27,4.98,8.44])
          shrub(m,0,t,.236,.31,.124)
      }
      m.place(b)
    },
    plan({area,walk,patch,tree}){
      const g=local(gate)
      for(const s of ends){
        const w=local(wing(s))
        area(...pos(w,8.396*s,.37),13.91,2.138,w.angle,mulch,surface.grass,.012)
        area(...pos(w,-2.27*s,-1.12),2.39,5.55,w.angle,mulch,surface.grass,.013)
        walk(...pos(w,0,-1.79),1.68,7.48,w.angle)
        const taper=s>0?20:15.5
        patch([[-4.72,s*10.235],[4.72,s*10.235],[3.3,s*taper],[-3.3,s*taper]].map(p=>pos(g,...p)),
          .008,0x89857c,surface.old)
      }
      area(g.x,g.z,9.44,20.47,g.angle,0xb97860,surface.brick,.017)
      // Narrow crowns and a slim median leave both travel lanes open.
      for(const [z,h] of [[-6.55,5.03],[0,5.53],[4.2,5.14]])tree(...pos(g,0,z),h,0,.403)
      for(const [x,z,h] of [[841.94,-97.61,8.07],[851.04,-100.4,6.09],[854.27,-115.32,6.52],
        [865.94,-115.83,7.32],[872.64,-97.84,7.64],[881.44,-92.15,7.95],[888.54,-84.37,8.07],
        [820.54,-108.75,4.83],[813.73,-111.75,5.37]])tree(...point({x,z,angle:0},0,0),h,0,.835)
    },
    collide(solid,post){
      for(const s of ends){
        const w=local(wing(s))
        for(const [x,z] of piers)solid(...pos(w,s*x,z),1.16,1.16,w.angle)
        for(const [x,z,width,depth,,yaw=0] of walls)solid(...pos(w,s*x,z),width,depth,w.angle+s*yaw)
      }
      solid(...point(gate,...marker),1.34,.211,local(gate).angle)
      for(const p of lights)post(...point(approach,...p),.239)
      post(...point(gate,...flag),.089)
      fenceRuns((frame,length)=>{
        const p=local(frame)
        solid(p.x,p.z,length,.145,p.angle)
      })
    }
  }
}
