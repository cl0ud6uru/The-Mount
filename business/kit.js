// All site dimensions are in metres. The public face looks toward local +Z.
import {sculpture} from '../sissyPatio.js'
export const turn=Math.PI/2,white=0xeee9e0,black=0x28282a,iron=0x373638,steel=0x77787a,
  glass=81,brick=80,stone=4,shingle=1,metal=2,concrete=66,slate=0x474547
export function shift(b,x,z,rotation=0){
  const s=Math.sin(b.angle),c=Math.cos(b.angle)
  return {x:b.x+c*x+s*z,z:b.z-s*x+c*z,angle:b.angle+rotation}
}
export function rectangle(b,x,z,w,d,rotation=0){
  const f=shift(b,x,z,rotation)
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
    const p=shift(f,u*w/2,v*d/2)
    return [p.x,p.z]
  })
}
export function panel(m,x,y,z,w,h,skin,color=0xffffff){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,color)
}
// Tile masonry on architectural bays to keep brick scale consistent on long runs.
export function courses(m,x,y,z,w,h,tint,skin=brick,span=3){
  const n=Math.max(1,Math.round(w/span)),rows=Math.max(1,Math.round(h/span))
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++)
    panel(m,x+(i+.5-n/2)*w/n,y+h*j/rows,z,w/n,h/rows,skin,tint)
}
export function panes(m,x,y,z,w,h,cols=1,trim=black,rows=1,skin=glass){
  m.box(x,y,z,w,h,.106,trim)
  const W=(w-.064)/cols
  for(let i=0;i<cols;i++)panel(m,x+(i+.5-cols/2)*W,y+.066,z+.055,W-.062,h-.132,skin)
  for(let i=1;i<rows;i++)m.box(x,y+h*i/rows-.018,z+.062,w,.042,.042,trim)
  m.box(x,y-.04,z+.014,w+.048,.076,.18,trim)
}
export function entrance(m,x,y,z,w=1.95,h=2.46,trim=black,double=true){
  const n=double?2:1
  panes(m,x,y,z,w,h,n,trim,1,glass)
  m.box(x,y,z+.06,w,.155,.07,trim)
  m.box(x,y+h*.82,z+.06,w,.055,.055,trim)
  for(let i=0;i<n;i++){
    const u=x+(double?(i?1:-1)*.106:w*.315)
    m.box(u,y+h*.354,z+.12,.032,.52,.05,0xb6b5a9)
    for(const l of [.36,.54])m.box(u,y+h*l,z+.075,.032,.024,.101,0xd5d4ca)
  }
  m.box(x,y+.012,z+.442,w+.1,.018,.77,0x363637)
}
export function awning(m,x,y,z,w,d,rise,color,lip=.17){
  const l=x-w/2,r=x+w/2
  m.face([l,y,z+d],[r,y,z+d],[r,y+rise,z],[l,y+rise,z],metal,color)
  m.face([l,y+rise,z],[r,y+rise,z],[r,y,z+d],[l,y,z+d],0,color)
  m.face([r,y,z+d],[r,y,z],[r,y+rise,z],null,0,color)
  m.face([l,y,z],[l,y,z+d],[l,y+rise,z],null,0,color)
  m.box(x,y-lip,z+d,w,lip+.025,.078,color,0,0,true)
}
// The long edges of a single-pitch roof run along X. Give the eaves
// a closed underside so the roof also reads correctly from the yard.
export function shedRoof(m,l,r,front,back,frontY,backY,skin,color,trim){
  const top=[[l,frontY,front],[r,frontY,front],[r,backY,back],[l,backY,back]]
  const base=top.map(([x,y,z])=>[x,y-.08,z])
  m.face(...top,skin,color)
  m.face(base[3],base[2],base[1],base[0],0,trim)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    m.face(base[i],base[j],top[j],top[i],0,trim)
  }
}
// Gable with painted rakes and closed ends. Rotate the frame for a side ridge.
export function gable(m,x,z,w,d,y,rise,roof=slate,face=white,trim=white,skin=0,cover=shingle){
  const l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2,Y=y+rise,t=.132
  for(const s of [-1,1]){
    const u=s<0?l:r,A=s<0?a:b,B=s<0?b:a
    m.face([u,y+t,A],[u,y+t,B],[x,Y+t,B],[x,Y+t,A],cover,roof)
    m.face([u,y,B],[u,y,A],[x,Y,A],[x,Y,B],0,trim)
    m.face([u,y,A],[u,y,B],[u,y+t,B],[u,y+t,A],0,trim)
    const v=A-.16*s
    // A hall with full-height sheet walls supplies its own gable ends.
    if(skin!==null)m.face([x-s*w*.485,y-.04,v],[x+s*w*.485,y-.04,v],[x,Y,v],null,skin,face)
    m.face([x,Y,A],[u,y,A],[u,y+t,A],[x,Y+t,A],0,trim)
    m.face([u,y,B],[x,Y,B],[x,Y+t,B],[u,y+t,B],0,trim)
  }
}
export function flat(m,x,z,w,d,h,color,skin=0,cap=0xc5c0b7,y=-.05){
  m.box(x,y,z,w,h-y,d,color,skin)
  m.box(x,h-.04,z,w+.21,.155,d+.21,cap,0,3)
  m.box(x,h+.114,z,w-.32,.022,d-.32,0xabaaa4,0,3)
}
export function vent(m,x,y,z,w=1.54,d=1.15,h=.74){
  m.box(x,y,z,w+.13,.125,d+.13,0x595757)
  m.box(x,y+.125,z,w,h,d,0xb8b9b4,5,6)
}
export function rail(m,x,y,z,w,h=1.04,tint=black,spacing=.174){
  const n=Math.ceil(w/spacing)
  for(let i=0;i<=n;i++){
    const a=!(i%10)||i===n?.06:.027
    m.box(x+(i/n-.5)*w,y,z,a,h,a,tint)
  }
  for(const a of [.09,h-.046])m.box(x,y+a,z,w+.05,.054,.065,tint)
}
export function pot(m,x,y,z,r=.26,flowers=false,tint=iron){
  const {round,rod}=sculpture(m,x,z)
  rod([0,y,0],[0,y+r*1.5,0],r*.7,r,tint,8)
  rod([0,y+r*1.35,0],[0,y+r*1.56,0],r*1.07,r*1.07,tint,8)
  round(0,y+1.95*r,0,r*1.39,r*(flowers?.93:1.8),r*1.26,
    (i,j)=>j===0?0x3f5529:(i+j*3)%4?0x597536:0x7c9542,7,4)
  if(flowers)for(let i=0;i<7;i++)
    round(r*Math.cos(i*1.8),y+(2.6+.4*Math.sin(i))*r,r*Math.sin(i*1.8),r*.42,r*.44,r*.4,[0xfff3e6,0xd93047,0xe2af45][i%3],5,3)
}
export function shrub(m,x,z,r=.7,h=.85,y=0){
  // Vary both the silhouette and the leaf tint. Use the foliage tile on
  // the windward faces so even a short hedge has branch-scale highlights.
  const a=Math.sin(4.7*x+z)*.12,phase=Math.round(x*17+z*9)
  const point=(i,j)=>{
    const theta=(i%9)*Math.PI*2/9+a+.043*j
    const n=1+.062*Math.sin(phase+17*(i%9)+j*13)
    const d=[.59,.94,1,.851,.369][j]*n
    return [x+Math.sin(theta)*r*d,y+h*([.025,.181,.58,.871,1][j]+(n-1)*.35),z+Math.cos(theta)*r*d*.963]
  }
  const tints=[0xb3ae87,0xc0c392,0xd9e7b5,0xf8efc6,0xffffdf]
  for(let i=0;i<9;i++){
    for(let j=0;j<4;j++)m.face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),78,tints[j+((phase+i)%3===0?1:0)])
    m.face(point(i,4),point(i+1,4),[x,y+h*1.063,z],null,78,tints[4])
  }
}
export function flowerBox(m,x,y,z,w){
  m.box(x,y,z,w,.27,.34,0x523c32,72)
  m.box(x,y+.22,z,w+.05,.06,.4,iron)
  const n=Math.ceil(w/.38)
  for(let i=0;i<n;i++){
    const cx=x+(i+.5-n/2)*w/n,{round}=sculpture(m,cx,z)
    round(0,y+.343,0,w/n*.81,.154,.252,i%2?0x405328:0x697c36,7,3)
    for(let j=0;j<4;j++)round((j-1.5)*.091,y+.37+.11*Math.sin(3*i+j),.171,.071,.078,.092,[0xf9eee5,0xc13c51,0xdd567a][(j+i)%3],5,3)
  }
}
export function board(m,x,y,z,w,h,style,rim=iron,d=.145){
  m.box(x,y-h/2,z,w,h,d,rim,0,0,true)
  m.sign(x,y,z+d*.5+.008,w-.04,h-.04,style)
}
export function pylon(m,b,x,z,a,w,h,base,style,color=iron,post=.39,spread=0){
  m.place(shift(b,x,z,a))
  for(const u of spread?[-spread,spread]:[0]){
    m.box(u,-.05,0,post,base+.08,post,color)
    m.box(u,-.02,0,post+.26,.23,post+.26,0xb8b5a9,concrete)
  }
  m.box(0,base,0,w,h,.41,color,0,0,true)
  for(const s of [-1,1]){
    m.place(shift(b,x,z,a+(s<0?Math.PI:0)))
    m.sign(0,base+h/2,.215,w-.057,h-.057,style)
  }
  m.place(b)
}

// Hipped metal or shingle cap. Ridge is parallel to the X axis.
export function hip(m,x,z,w,d,y,rise,tint,cover=metal,trim=white,end=cover){
  const l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2
  const t=Math.min(w*.499,d*.5),p=[l+t,y+rise,z],q=[r-t,y+rise,z]
  const A=[l,y,b],B=[r,y,b],C=[r,y,a],D=[l,y,a]
  m.face(A,B,q,p,cover,tint);m.face(B,C,q,null,end,tint)
  m.face(C,D,p,q,cover,tint);m.face(D,A,p,null,end,tint)
  m.box(x,y-.178,z,w,.178,d,trim,0,0,true)
}
export function lantern(m,x,z,height=6.8,both=false){
  m.box(x,-.04,z,.522,.66,.522,0xc2bab1,concrete)
  m.box(x,.581,z,.134,height-.55,.134,iron)
  for(const s of both?[-1,1]:[1]){
    m.box(x+.355*s,height-.112,z,.74,.112,.119,black)
    m.box(x+.618*s,height-.15,z,.683,.172,.447,iron)
    m.box(x+.618*s,height-.199,z,.595,.052,.391,0xfff3d7,0,0,true)
  }
}
export function bollard(m,x,z,paint=0xe6b239,y=.04){
  const {rod,round}=sculpture(m,x,z)
  rod([0,y,0],[0,y+.936,0],.093,.093,paint,8)
  round(0,y+.934,0,.093,.067,.093,paint,8,3)
  rod([0,y+.765,0],[0,y+.843,0],.098,.098,white,8)
}
export function fence(m,x,z,w,height=1.22,color=black,bars=3){
  const n=Math.ceil(w/2.788)
  for(let i=0;i<=n;i++)m.box(x+(i/n-.5)*w,.01,z,.153,height,.154,color)
  for(let j=0;j<bars;j++)m.box(x,height*(j+.45)/bars,z,w,.136,.087,color)
}
export function flagpole(m,b,x,z,h=9,a=0){
  m.place(shift(b,x,z,a))
  const {rod,round}=sculpture(m,0,0)
  rod([0,.016,0],[0,h,0],.075,.035,0xaaa9a3,7)
  round(0,h+.062,0,.075,.075,.075,0xd7ae54)
  for(const i of [0,Math.PI]){
    m.place(shift(b,x,z,a+i))
    panel(m,i?-1.226:1.226,h-1.468,.018,2.455,1.323,75)
  }
  m.place(b)
}

// Transparent diamond mesh for the temporary corner fence and Flatlick Road.
export function chainLink(c,w,h){
  c.strokeStyle='#989c9a';c.lineWidth=1.55;c.beginPath()
  const d=w/21
  for(let i=-21;i<42;i++){
    c.moveTo(i*d,0);c.lineTo(i*d+h,h)
    c.moveTo(i*d,0);c.lineTo(i*d-h,h)
  }
  c.stroke()
}
