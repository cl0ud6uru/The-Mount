import {hip,shift,turn,metal} from '../kit.js'
import {finish} from './finishes.js'
import {bow} from './bow.js'

const {brick,siding,shingle}=finish
const walls={brick,siding,board:63,stucco:62,stone:finish.ashlar}
export const tint=hex=>Number.parseInt(hex.slice(1),16)

// Allow for pale mortar and weathering on the colored brick, particularly
// the shaded side of a house. The gable uses the same base as its wall.
function wallColor(material,color){
  const rgb=tint(color)
  if(material!=='brick'||(rgb>>16)>204)return rgb
  const r=(rgb>>16),g=rgb>>8&255,b=rgb&255
  return Math.round(r*.94+13)<<16|Math.round(g*.86+32)<<8|Math.round(b*.87+31)
}

function elevation(m,h,face,x,z,w,y,wall,skin,paint,eave){
  // Shade the recessed wall under each porch and the narrow band below
  // the gutter. Vertex colors work with the sun and in Performance mode.
  const porches=(h.porches??[]).filter(p=>(p[10]??0)===face&&p[7]!=='none'&&
    Math.abs((face?face*(p[0]-x):p[1]-z)-wall)<.12)
  const light=(u,v)=>{
    let k=v<.1?.86:eave&&v===y?.73:1
    for(const [a,b,width,,,height] of porches){
      const offset=Math.abs(u-(face?face*(z-b):a-x))
      if(v<=height+.27&&offset<width/2+.47)k*=.54+Math.min(1,offset*2/width)*.26
    }
    return k
  }
  const n=Math.max(1,Math.round(w/2.56)),rows=Math.max(1,Math.round(y/2.83))
  const color=wallColor(skin,paint)
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    const l=w*(i/n-.5),r=w*((i+1)/n-.5),bottom=(y+.07)*j/rows-.07
    const top=j===rows-1?y:(y+.07)*(j+1)/rows-.07
    const tile=skin==='brick'&&h.blend?finish.blend:walls[skin]
    m.face([l,bottom,wall],[r,bottom,wall],[r,top,wall],[l,top,wall],tile,color,
      [light(l,bottom),light(r,bottom),light(r,top),light(l,top)])
  }
}

// Each gable end lands on the actual wall plane, behind the rake. The
// projecting soffits have their own underside so they read from the sidewalk.
export function gable(m,w,d,y,rise,roof,skin,paint,trim,overhang=.235,open=false,cover=shingle){
  const r=w/2+overhang,end=d/2+overhang,top=y+rise,t=.137
  const n=Math.max(1,Math.round(end*2/3.8)),rows=Math.max(1,Math.round(Math.hypot(r,rise)/3.6))
  for(const side of [-1,1]){
    const a=side*end,b=-a,x=side*r,z=side*(d/2+.002)
    const point=(i,j)=>[x*(1-j/rows),y+t+rise*j/rows,a+(b-a)*i/n]
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++)
      m.face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),cover,roof)
    m.face([x,y,b],[x,y,a],[0,top,a],[0,top,b],0,trim)
    m.face([x,y,a],[x,y,b],[x,y+t,b],[x,y+t,a],0,trim)
    m.face([x,y,b],[0,top,b],[0,top+t,b],[x,y+t,b],0,trim)
    m.face([0,top,a],[x,y,a],[x,y+t,a],[0,top+t,a],0,trim)
    if(!open){
      // The roof slopes start out at the gutter. Carry the siding all the
      // way to the rake, then close the horizontal return above the wall.
      const id=skin==='brick'&&w>5?finish.gable:walls[skin]
      m.face([-x,y-.012,z],[x,y-.012,z],[0,top+.015,z],null,id,paint,[.96,.96,.64])
    }
  }
  if(!open){
    const z=d/2+.002
    m.face([-r,y,-z],[r,y,-z],[r,y,z],[-r,y,z],0,trim)
  }
}

function roundBay(m,b,h,block){
  const {x,r,y,rise,base,back,arc}=bow(block)
  const skin=block[7]??h.skin,edge=.24,Y=y+.133,color=wallColor(skin,block[8]??h.wall)
  const ridge=[x,Y+rise,base],rear=[x,Y+rise,Math.min(base-.085,back+r)]
  const at=([a,v],height)=>[a,height,v]
  m.place(b)
  const section=(a,c,A,C,p,q)=>{
    const u=at(A,Y),v=at(C,Y)
    m.face(at(a,-.056),at(c,-.056),at(c,y),at(a,y),walls[skin],color,[.84,.84,.77,.77])
    m.face(at(A,y-.046),at(C,y-.046),v,u,0,h.edge)
    m.face(at(a,y-.046),at(c,y-.046),at(C,y-.046),at(A,y-.046),0,h.edge)
    m.face(u,v,p,q,shingle,h.cover)
  }
  for(let i=0;i<7;i++)section(arc(i),arc(i+1),arc(i,edge),arc(i+1,edge),ridge,null)
  const l=[x-r,back],u=[x+r,back],L=[x-r-edge,back-edge],U=[x+r+edge,back-edge]
  section(l,arc(0),L,arc(0,edge),ridge,rear)
  section(arc(7),u,arc(7,edge),U,rear,ridge)
  section(u,l,U,L,rear,null)
}

function block(m,b,h,data,index){
  const [x,z,w,d,y,rise,shape,skin=h.skin,color=h.wall,gSkin,gColor]=data
  if(shape==='bow')return roundBay(m,b,h,data)
  const base=shift(b,x,z),sides=h.sides??[skin,color]
  for(const face of [0,1,2,-1]){
    const side=Math.abs(face)===1,span=side?d:w
    const [material,paint]=face===0?[skin,color]:sides
    m.place(shift(base,0,0,face*turn))
    const wall=(side?w:d)/2+index*.003
    elevation(m,h,face,x,z,span,y,wall,material,paint,shape==='hip'||shape===(side?'gable':'side'))
    // Slightly projecting foundation, exposed on the high side of the lot.
    if(material!=='brick')m.face([-span/2,-.06,wall+.008],[span/2,-.06,wall+.008],
      [span/2,.19,wall+.008],[-span/2,.19,wall+.008],66,0xaea79b)
  }
  roof(m,base,h,w,d,y,rise,shape,skin,color,sides,gSkin,gColor)
}

// A covered breezeway or a pool shelter has the same fascia and ridge as
// its adjoining house. Leave the span between the supports unobstructed.
function roof(m,base,h,w,d,y,rise,shape,skin,color,sides,gSkin,gColor){
  m.place(base)
  if(shape==='flat'){
    m.box(0,y-.092,0,w+.18,.127,d+.18,h.edge,0,3,true)
  }else if(shape==='hip'){
    const swap=d>w
    if(swap)m.place(shift(base,0,0,turn))
    const span=Math.max(d,w),end=Math.min(d,w)
    hip(m,0,0,span+.56,end+.56,y+.13,rise,h.cover,
      h.metal?metal:span>8?finish.hip:shingle,h.edge,h.metal?metal:end>7?finish.hipEnd:shingle)
  }else{
    const side=shape==='side'
    if(side)m.place(shift(base,0,0,turn))
    const material=gSkin??(side?sides[0]:skin)
    gable(m,side?d:w,side?w:d,y,rise,h.cover,material,
      wallColor(material,gColor??(side?sides[1]:color)),h.edge,.235,false,h.metal?metal:shingle)
  }
}

export function structure(m,b,h){
  h.blocks.forEach((data,i)=>block(m,b,h,data,i))
  for(const [x,z,w,d,y,rise,shape,posts] of h.covers??[]){
    roof(m,shift(b,x,z),h,w,d,y,rise,shape,'siding',h.trim,['siding',h.trim])
    m.place(b)
    for(const [u,v,size=.2] of posts){
      m.box(u,0,v,size,y,size,h.edge)
      m.box(u,.015,v,size+.081,.19,size+.081,0xbcb2a0)
    }
  }
  for(const [x,z,w,d,y,rise,skin,color,face=0] of h.gables??[]){
    const f=shift(b,x,z,face*turn)
    m.place(shift(f,0,-d/2))
    gable(m,w,d,y,rise,h.cover,skin,wallColor(skin,color),h.edge,.17,false,h.metal?metal:shingle)
  }
  for(const [x,z,w,d,base,height,rise,,,side=0] of h.dormers??[]){
    m.place(shift(shift(b,x,z,side*turn),0,-d/2))
    m.box(0,base-.12,0,w,height+.12,d,h.edge,siding)
    gable(m,w,d,base+height,rise,h.cover,'siding',h.edge,h.edge,.126,false,h.metal?metal:shingle)
  }
  m.place(b)
  for(const [x,z,w,d,y,skin='brick'] of h.chimneys??[]){
    const rows=Math.max(1,Math.round(y/2.83)),height=(y+.06)/rows
    for(let i=0;i<rows;i++)
      m.box(x,i*height-.06,z,w,height,d,skin==='brick'?tint(h.wall):h.edge,walls[skin])
    m.box(x,y,z,w+.13,.115,d+.13,0xb5b1a8,66)
    m.box(x,y+.115,z,w*.57,.162,d*.51,0x514643)
  }
}
