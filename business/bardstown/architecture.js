// Use the same joinery, paving, brick courses and glazing as Village Lane.
import {turn,shift,white,black,iron,metal,glass,concrete,panel,flat,hip,gable} from '../kit.js'
import {finish} from '../village/finishes.js'
import {houseSite} from '../village/site.js'
import {parcel,size} from './survey.js'

export function home(id,{turns=0,name,type='house',extra,outline,...data}){
  const h={skin:'siding',wall:'#f4f1e7',roof:'#696665',trim:'#f5f2e9',
    shutter:'#323b40',door:'#484847',doors:[],windows:[],...data}
  const height=Math.max(...h.blocks.map(r=>r[4]+r[5]))
  const footprints=h.blocks.map(block=>block.slice(0,4))
  const site=parcel(id,{turns,name,type,height,roofColor:parseInt(h.roof.slice(1),16),outline,footprints})
  const {draw,plan,open,collide}=houseSite({...h,x:site.x,z:site.z,angle:site.angle+site.rotation},{garden:extra})
  function grounds(layout){
    plan(layout)
    extra?.plan?.(layout)
  }
  return {...site,draw,plan:grounds,open,collide}
}

// Common profiles for cottages. The positions and sizes on each elevation
// are explicit. Coordinates are in metres at the face of the wall.
export const sash=(x,z,w=1,h=1.37,y=.94,n=1,style='blind',side=0)=>[x,z,w,h,y,n,style,side]
export const door=(x,z,y=.25,style='storm',w=1.08,h=2.12,side=0)=>[x,z,w,h,style,y,side]
export const stoop=(x,z,w,d,y=.25,eave=2.74,rise=.46,shape='shed',posts=2,style='open',side=0)=>
  [x,z,w,d,y,eave,rise,shape,posts,style,side]

export function windowBay(m,x,z,w=1.13,y=1,h=1.28,n=1,frame=white){
  panel(m,x,y,z+.03,w+.125,h+.13,0,frame)
  for(let j=0;j<n;j++)panel(m,x+w*((j+.5)/n-.5),y+.065,z+.042,w/n-.057,h,87)
  m.box(x,y-.025,z+.048,w+.194,.07,.152,frame)
}
export function serviceDoor(m,x,z,tint=white,glazed=false,y=.04,h=2.22){
  m.box(x,y,z+.02,1.117,h,.105,iron)
  panel(m,x,y+.023,z+.085,.997,h-.09,glazed?0:finish.door,tint)
  if(glazed)panel(m,x,y+h*.48,z+.091,.754,h*.406,glass)
  m.box(x+.369,y+h*.43,z+.124,.101,.055,.096,0xb6aa98)
}

// A roll-up can be colored, partially glazed or raised. A raised door
// uses a dark recess with an inner reveal along the jambs.
export function bay(m,x,z,w,h,color=white,lights=0,frame=iron){
  m.box(x,.016,z+.037,w+.207,h+.121,.135,frame)
  panel(m,x,.022,z+.113,w,h,color?58:0,color||0x201f1c)
  if(!color){
    panel(m,x,.023,z+.12,w,.158,0,0x645f58)
    panel(m,x,.202,z+.121,w*.94,h*.72,0,0x171717)
    panel(m,x,h-.235,z+.12,w,.222,58,white)
  }
  for(let j=0;j<lights;j++)
    panel(m,x+w*((j+.5)/lights-.5),h*.67,z+.13,w/lights*.76,h*.136,71)
}

export function gambrel(m,w,d,y,rise,roof,paint,trim=white,skin=metal){
  const profile=[[-.5,0],[-.322,.68],[0,1],[.322,.68],[.5,0]]
  const pt=(i,z,t=0)=>[profile[i][0]*w,y+profile[i][1]*rise+t,z]
  for(let i=0;i<4;i++){
    const a=d/2+.18
    m.face(pt(i,a,.098),pt(i+1,a,.098),pt(i+1,-a,.098),pt(i,-a,.098),metal,roof)
    m.face(pt(i,-a),pt(i+1,-a),pt(i+1,a),pt(i,a),0,trim)
    for(const s of [-1,1]){
      const l=s>0?i:i+1,r=s>0?i+1:i,z=s*d/2
      m.face(pt(l,s*a),pt(r,s*a),pt(r,s*a,.098),pt(l,s*a,.098),0,trim)
      m.face(pt(r,z),pt(l,z),[0,y-.024,z],null,skin,paint)
    }
  }
  for(const s of [-1,1])m.box(s*w/2,y-.046,0,.094,.153,d+.368,trim)
}

// The roof frame follows the actual ridge, independent of door orientation.
// Long corrugated walls are divided at panel joints to keep the rib spacing.
export function hall(m,b,x,z,w,d,y,rise,{shape='gable',wall=0xc5c3bc,
  roof=0x989997,trim=white,skin=metal,cover=metal,end=wall,endSkin=skin}={}){
  const f=shift(b,x,z)
  m.place(f)
  if(shape==='flat'){
    flat(m,0,0,w,d,y,wall,skin,roof)
  }else{
    for(const a of [0,1,2,3]){
      const side=a%2,span=side?d:w,front=(side?w:d)/2
      const n=Math.max(1,Math.round(span/(skin===finish.brick?2.67:4.1)))
      const rows=skin===finish.brick||skin===finish.siding?Math.max(1,Math.round(y/2.9)):1
      m.place(shift(f,0,0,a*turn))
      for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
        const l=span*(i/n-.5),r=span*((i+1)/n-.5),u=(y+.06)*j/rows-.06,v=(y+.06)*(j+1)/rows-.06
        m.face([l,u,front],[r,u,front],[r,v,front],[l,v,front],skin,wall,
          [j?.96:.86,j?.96:.86,j+1===rows?.82:.96,j+1===rows?.82:.96])
      }
    }
    m.place(f)
    if(shape==='hip'){
      if(w<d)m.place(shift(f,0,0,turn))
      hip(m,0,0,Math.max(w,d)+.5,Math.min(w,d)+.5,y+.12,rise,roof,cover,trim)
    }else if(shape==='gambrel')gambrel(m,w,d,y,rise,roof,end,trim,endSkin)
    else{
      const side=shape==='side'
      if(side)m.place(shift(f,0,0,turn))
      gable(m,0,0,(side?d:w)+.36,(side?w:d)+.344,y,rise,roof,end,trim,endSkin,cover)
      m.box(0,y+rise+.098,0,.185,.075,(side?w:d)+.365,roof)
    }
  }
  m.place(f)
  m.box(0,-.046,0,w+.035,.197,d+.035,0xb3afa4,concrete)
  for(const s of [-1,1])for(const t of [-1,1])m.box(s*w/2,.035,t*d/2,.105,y,.107,trim)
  m.place(b)
}

// Selected detached garages, garden buildings and rear workshops. The door
// rows use the geometry of the front wall, including rotated end walls.
export function garage(id,{turns=0,type='shed',name,eave=2.59,rise=1.31,
  bays=[],entry,windows=[],extra,plan,collide,outline,section,...finish}={}){
  const [w,d]=size(id,turns)
  const [x,z,width,depth]=section||outline||[0,0,w,d]
  return parcel(id,{turns,type,name,height:eave+rise,roofColor:finish.roof,outline,plan,collide,
    draw(m,b,near){
      m.place(b)
      const v=z+depth/2
      if(!near){
        hall(m,b,x,z,width,depth,eave,rise,finish)
        for(const [u,span,h,col,n] of bays)bay(m,u,v,span,h,col,n)
        for(const [u,...params] of windows)windowBay(m,u,v,...params)
        if(entry)serviceDoor(m,entry[0],v,...entry.slice(1))
      }else if(bays.length){
        for(const [u,span,h] of bays){
          m.box(u,h+.201,v+.117,.341,.123,.256,black)
          m.box(u,h+.176,v+.133,.301,.036,.217,white,0,0,true)
          m.box(u,.012,v+.284,span+.085,.048,.542,0xb5afa0,concrete,concrete)
        }
      }
      extra?.(m,b,near)
    }
  })
}

// Each corner pairs an eave with the corresponding corner of the cap.
// Matching vertices keep the inside and outside hips joined on L-shaped roofs.
export function mansard(m,ring,y,top,paint,skin=finish.shingle,trim=white){
  for(let i=0;i<ring.length;i++){
    const [x,z,u,v]=ring[i],[X,Z,U,V]=ring[(i+1)%ring.length]
    const n=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/4.45))
    const bottom=t=>[x+(X-x)*t,y,z+(Z-z)*t],upper=t=>[u+(U-u)*t,top,v+(V-v)*t]
    for(let j=0;j<n;j++){
      const a=j/n,b=(j+1)/n
      m.face(bottom(a),bottom(b),upper(b),upper(a),skin,paint)
    }
    m.face([x,y-.147,z],[X,y-.147,Z],bottom(1),bottom(0),0,trim)
    m.face(upper(0),upper(1),[U,top+.103,V],[u,top+.103,v],0,paint)
  }
}
