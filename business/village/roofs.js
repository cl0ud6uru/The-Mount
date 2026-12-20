import {hip,shift,turn} from '../kit.js'
import {finish} from './finishes.js'

const {brick,siding,shingle}=finish
const walls={brick,siding,board:63,stucco:62,stone:4}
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
    m.face([l,bottom,wall],[r,bottom,wall],[r,top,wall],[l,top,wall],walls[skin],color,
      [light(l,bottom),light(r,bottom),light(r,top),light(l,top)])
  }
}

// Each gable end lands on the actual wall plane, behind the rake. The
// projecting soffits have their own underside so they read from the sidewalk.
export function gable(m,w,d,y,rise,roof,skin,paint,trim,overhang=.235){
  const r=w/2+overhang,end=d/2+overhang,top=y+rise,t=.137
  const n=Math.max(1,Math.round(end*2/3.8)),rows=Math.max(1,Math.round(Math.hypot(r,rise)/3.6))
  for(const side of [-1,1]){
    const a=side*end,b=-a,x=side*r,z=side*(d/2+.002)
    const point=(i,j)=>[x*(1-j/rows),y+t+rise*j/rows,a+(b-a)*i/n]
    for(let i=0;i<n;i++)for(let j=0;j<rows;j++)
      m.face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),shingle,roof)
    m.face([x,y,b],[x,y,a],[0,top,a],[0,top,b],0,trim)
    m.face([x,y,a],[x,y,b],[x,y+t,b],[x,y+t,a],0,trim)
    m.face([x,y,b],[0,top,b],[0,top+t,b],[x,y+t,b],0,trim)
    m.face([0,top,a],[x,y,a],[x,y+t,a],[0,top+t,a],0,trim)
    // Keep a small overlap at the joint between siding and wall.
    const id=skin==='brick'&&w>5?finish.gable:walls[skin]
    m.face([-side*w/2,y-.025,z],[side*w/2,y-.025,z],[0,top+.015,z],null,id,paint,[.96,.96,.64])
  }
}

function block(m,b,h,[x,z,w,d,y,rise,shape,skin=h.skin,color=h.wall,gSkin,gColor],index){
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
  m.place(base)
  if(shape==='flat'){
    m.box(0,y-.092,0,w+.18,.127,d+.18,h.edge,0,3,true)
  }else if(shape==='hip'){
    const swap=d>w
    if(swap)m.place(shift(base,0,0,turn))
    hip(m,0,0,(swap?d:w)+.56,(swap?w:d)+.56,y+.13,rise,h.cover,shingle,h.edge)
  }else{
    const side=shape==='side'
    if(side)m.place(shift(base,0,0,turn))
    const material=gSkin??(side?sides[0]:skin)
    gable(m,side?d:w,side?w:d,y,rise,h.cover,material,
      wallColor(material,gColor??(side?sides[1]:color)),h.edge)
  }
}

export function structure(m,b,h){
  h.blocks.forEach((data,i)=>block(m,b,h,data,i))
  for(const [x,z,w,d,y,rise,skin,color,face=0] of h.gables??[]){
    const f=shift(b,x,z,face*turn)
    m.place(shift(f,0,-d/2))
    gable(m,w,d,y,rise,h.cover,skin,wallColor(skin,color),h.edge,.17)
  }
  for(const [x,z,w,d,base,height,rise] of h.dormers??[]){
    m.place(shift(b,x,z-d/2))
    m.box(0,base-.12,0,w,height+.12,d,h.edge,siding)
    gable(m,w,d,base+height,rise,h.cover,'siding',h.edge,h.edge,.126)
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
