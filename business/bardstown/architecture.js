// Use the same joinery, paving, brick courses and glazing as Village Lane.
import {turn,shift,white,black,iron,metal,glass,concrete,rail,panel,flat,hip,gable,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {houseSite} from '../village/site.js'
import {parcel,size} from './survey.js'

export function home(id,{turns=0,name,type='house',extra,outline,...data}){
  const h={skin:'siding',wall:'#f4f1e7',roof:'#696665',trim:'#f5f2e9',
    shutter:'#323b40',door:'#484847',doors:[],windows:[],...data}
  const height=Math.max(...h.blocks.map(r=>r[4]+r[5]))
  const footprints=h.blocks.map(block=>block.slice(0,4))
  if(extra?.footprints)footprints.push(...extra.footprints)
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

// A straight flight runs along the wall toward the back yard. The
// origin is on the wall at the center of the upper landing.
export function timberStair(m,b,x,z,side,height,run,near,deck=2.774,d=1.37,wood=0x916746){
  const half=deck/2
  const f=shift(b,x,z,side*turn)
  m.place(f)
  if(!near){
    m.box(0,height-.16,d/2,deck,.16,d,wood,72,72,true)
    for(const u of [.088-half,half-.088])m.box(u,.022,d-.082,.143,height+.867,.13,wood)
    m.box(0,height+.798,d-.082,deck,.11,.107,wood)
    const n=Math.ceil(height/.186)
    for(let j=0;j<n;j++){
      m.box(half*side+side*(j+.5)*run/n,height*(1-(j+1)/n),d/2,run/n,height/n,d-.07,wood,72,72,true)
    }
    for(const v of [.095,d-.072]){
      for(let j=0;j<=3;j++){
        const y=height*(1-j/3)
        m.box(side*(half-.013+run*j/3),y,v,.095,.933,.096,wood)
      }
      const a=(half-.034)*side,r=a+run*side
      for(const y of [-.078,.791]){
        const p=[a,height+y,v],q=[r,y,v],u=[r,y+.132,v],t=[a,height+y+.132,v]
        m.face(p,q,u,t,0,wood)
        m.face(t,u,q,p,0,wood)
        const cap=[t,u,[r,y+.132,v-.092],[a,height+y+.132,v-.092]]
        if(side<0)cap.reverse()
        m.face(...cap,0,wood)
      }
    }
  }else{
    rail(m,0,height,d-.072,deck-.123,.843,wood,.162)
    m.place(shift(f,-side*(half-.076),d/2,turn))
    rail(m,0,height,0,d,.839,wood,.157)
  }
}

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

// Project the siding onto the whole end wall. Using the default triangle
// texture would turn vertical ribs into a fan above the door.
function mapGambrelSiding(uv,profile,i,l,r,double){
  if(!uv)return
  const n=uv.length-6,u=uv[n],v=uv[n+1],du=uv[n+2]-u,dv=uv[n+5]-v
  const offset=double?(i<2?1:0):.5
  const step=double?2:1
  uv[n]=u+du*(offset+profile[r][0]*step)
  uv[n+1]=v+dv*profile[r][1]
  uv[n+2]=u+du*(offset+profile[l][0]*step)
  uv[n+3]=v+dv*profile[l][1]
  uv[n+4]=u+du*offset
  uv[n+5]=v
}

// Horizontal boards keep their course height as the wall narrows.
function clapboardEnd(m,pt,z,rows,color){
  const a=pt(4,z),b=pt(3,z),peak=pt(2,z)
  const at=(i,s)=>[s*(a[0]+(b[0]-a[0])*i/rows),a[1]+(b[1]-a[1])*i/rows,z]
  for(let i=0;i<rows;i++)
    m.face(at(i,1),at(i,-1),at(i+1,-1),at(i+1,1),finish.siding,color)
  m.face(b,pt(1,z),peak,null,finish.siding,color)
  if(m.uv){
    const uv=m.uv,n=uv.length-1,v=uv[n-4]
    uv[n]=v+(uv[n]-v)*Math.min(1,(peak[1]-b[1])*rows/(b[1]-a[1]))
  }
}

export function gambrel(m,w,d,y,rise,roof,paint,trim=white,skin=metal,
  {shoulder=.322,knee=.68,overhang=.18,rear=paint,rearSkin=skin}={}){
  const profile=[[-.5,0],[-shoulder,knee],[0,1],[shoulder,knee],[.5,0]]
  const pt=(i,z,t=0)=>[profile[i][0]*w,y+profile[i][1]*rise+t,z]
  const a=d/2+overhang,sheets=Math.max(1,Math.round(2*a/4.1))
  for(let i=0;i<4;i++){
    // The standing seams run down the slope, perpendicular to the ridge.
    for(let k=0;k<sheets;k++){
      const l=2*a*k/sheets-a,r=2*a*(k+1)/sheets-a
      m.face(pt(i,l,.098),pt(i,r,.098),pt(i+1,r,.098),pt(i+1,l,.098),metal,roof)
    }
    m.face(pt(i,-a),pt(i+1,-a),pt(i+1,a),pt(i,a),0,trim)
    for(const s of [-1,1]){
      const l=s>0?i:i+1,r=s>0?i+1:i,z=s*d/2
      m.face(pt(l,s*a),pt(r,s*a),pt(r,s*a,.098),pt(l,s*a,.098),0,trim)
      if(s<0&&rearSkin===finish.siding)continue
      m.face(pt(r,z),pt(l,z),[0,y,z],null,s>0?skin:rearSkin,s>0?paint:rear)
      mapGambrelSiding(m.uv,profile,i,l,r,w>6.15)
    }
  }
  if(rearSkin===finish.siding)
    clapboardEnd(m,pt,-d/2,Math.max(1,Math.round(rise*knee/2.5)),rear)
  for(const s of [-1,1])m.box(s*w/2,y-.046,0,.094,.153,2*a+.008,trim)
}

// A shallow addition under a steeper gable. The two end heights give the
// roof surface at the back and front walls. Keep each course level between them.
export function shedWing(m,[x,z,w,d],back,front,wall,roof,
  {base=0,skin=finish.siding,cover=finish.shingle,trim=white}={}){
  const a=z-d/2,b=z+d/2,slope=(front-back)/d
  const y=v=>back+(v-a)*slope
  const n=Math.max(1,Math.round(w/3.6)),rows=Math.max(1,Math.round(d/3.6))
  for(const s of [-1,1]){
    const v=s>0?b:a,u=x+w*s/2
    for(let i=0;i<n;i++){
      const l=x+w*s*(i/n-.5),r=l+s*w/n
      m.face([l,base-.042,v],[r,base-.042,v],[r,y(v)-.043,v],[l,y(v)-.043,v],skin,wall)
    }
    for(let i=0;i<rows;i++){
      const l=v-d*s*i/rows,r=l-d*s/rows
      m.face([u,base-.042,l],[u,base-.042,r],[u,y(r)-.043,r],[u,y(l)-.043,l],skin,wall)
      if(m.uv){
        const uv=m.uv,k=uv.length-1,step=(uv[k]-uv[k-6])/(Math.max(back,front)-base)
        uv[k]=uv[k-6]+step*(y(l)-base)
        uv[k-2]=uv[k-6]+step*(y(r)-base)
      }
    }
    const edge=Math.min(y(v),y(v+s*.166))
    m.box(x,edge-.163,v+s*.068,w+.341,.142,.186,trim)
  }
  const l=x-w/2-.181,r=x+w/2+.181
  shedRoof(m,l,r,b+.166,a-.166,y(b+.166),y(a-.166),cover,roof,trim)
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
    // On continuous metal walls the ribs run from the slab to the rake.
    // Ending the sheet at the eave doubles the rib spacing above it.
    const full=skin===metal&&endSkin===metal&&end===wall&&(shape==='side'||shape==='gable')
    for(const a of [0,1,2,3]){
      const side=a%2,span=side?d:w,front=(side?w:d)/2
      const gabled=full&&Boolean(side)===(shape==='side')
      const n=Math.max(1,Math.round(span/(skin===finish.brick?2.67:4.1)))
      const rows=skin===finish.brick||skin===finish.siding?Math.max(1,Math.round(y/2.9)):1
      m.place(shift(f,0,0,a*turn))
      for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
        const l=span*(i/n-.5),r=span*((i+1)/n-.5),u=(y+.06)*j/rows-.06,v=(y+.06)*(j+1)/rows-.06
        if(gabled){
          const eave=t=>[t,y+.009+rise*(1-Math.abs(t)/(span/2+.18)),front]
          m.face([l,u,front],[r,u,front],eave(r),eave(l),metal,wall,[.86,.86,.82,.82])
          if(l<0&&r>0)m.face(eave(l),eave(r),eave(0),null,metal,wall,[.82,.82,.82])
        }else m.face([l,u,front],[r,u,front],[r,v,front],[l,v,front],skin,wall,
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
      const width=(side?d:w)+.36,depth=(side?w:d)+.344
      gable(m,0,0,width,depth,y,rise,roof,end,trim,full?null:endSkin,cover)
      const u=width/2,v=depth/2-.172
      m.face([-u,y,-v],[u,y,-v],[u,y,v],[-u,y,v],0,trim)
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
