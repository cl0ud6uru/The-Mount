// Shared details for the surveyed sanctuaries. The outside of a wall is +Z.
import {arch} from './banking.js'
import {white,iron,panes,panel,shift,turn} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The white wheelchair stencils face drivers entering from the side aisles.
export function reservedBay(area,x,z,side){
  const paint=(u,v,w,d,a=0)=>area(x+side*v,z+side*u,w,d,a-side*turn,white,surface.paint,.009)
  for(let i=0;i<10;i++){
    const a=1.99+i*.446
    paint(-.158+.379*Math.cos(a),-.27+.379*Math.sin(a),.194,.102,a+turn)
  }
  paint(-.202,.587,.236,.236)
  paint(-.137,.207,.12,.528,.132)
  paint(.041,.263,.45,.093)
  paint(.119,-.022,.531,.113)
  paint(.423,-.259,.118,.578,.375)
  paint(.605,-.494,.226,.11)
}

export function fanlight(m,x,y,z,r,trim=white,n=4){
  const p=(i,d,t=.013)=>[x+d*Math.cos(Math.PI*i/n),y+d*Math.sin(Math.PI*i/n),z+t]
  for(let i=0;i<12;i++)m.face([x,y,z],p(i*n/12,r,0),p((i+1)*n/12,r,0),null,0,0x2b343c)
  arch(m,x,y,z+.019,r,.027,.036,trim,12)
  arch(m,x,y,z+.019,r*.29,.016,.011,trim,10)
  for(let i=1;i<n;i++)m.face(p(i-.05,r*.3),p(i-.05,r),p(i+.05,r),p(i+.05,r*.3),0,trim)
  m.box(x,y-.032,z+.01,r*2+.072,.039,.044,trim)
}

export function sash(m,x,y,z,w,h,trim=white,blind=false){
  panes(m,x,y,z,w,h,1,trim,2)
  m.box(x,y+h-.038,z+.034,w+.068,.084,.136,trim)
  const n=blind?14:6
  for(let i=0;i<n;i++)panel(m,x,y+h-.134-i*(h-.143)/15,z+.059,w-.133,.048,0,0xa8aea7)
}

export function handrail(m,x,y,z,d,h=.86,trim=white){
  const n=Math.ceil(d/.135)
  for(let i=0;i<=n;i++){
    const post=i===0||i===n
    const w=post?.09:.026
    m.box(x,y,z+d*(i/n-.5),w,h+(post?.073:0),w,trim)
  }
  for(const t of [.061,h-.044])m.box(x,y+t,z,.068,.064,d,trim)
}

export function ramp(m,x,y,z,w,d){
  const l=x-w/2,r=x+w/2,L=[l,.012,z+d],R=[r,.012,z+d]
  m.face(L,R,[r,y,z],[l,y,z],66,0xe3d5c3)
  m.face(R,[r,.012,z],[r,y,z],null,66,0xdfd9cf)
  m.face([l,.012,z],L,[l,y,z],null,66,0xdfd9cf)
}

export function steps(m,x,y,z,w,n,d=.305,rails=[],color=iron,tread=0xd9cfc2){
  const {rod}=sculpture(m,x,z)
  for(let i=0;i<n;i++)m.box(x,0,z+d*(i+.5),w,(1-i/n)*y,d,tread,66,66)
  for(const u of rails){
    for(const i of [0,n-1])m.box(x+u,(1-i/n)*y,z+d*(i+.5),.044,.94,.044,color)
    for(const h of [.47,.92])rod([u,y+h,d*.5],[u,y/n+h,d*(n-.5)],.025,.025,color)
  }
}


// Timber cross and polygonal spire. The belfry base hides the cut into the
// ridge so the cap and sill can keep a constant thickness on all four sides.
export function cross(m,x,y,z,h,tint=white,w=.072){
  m.box(x,y,z,w,h,w,tint)
  m.box(x,y+h*.681,z,h*.524,w,w*1.014,tint)
}
export function steeple(m,b,x,z,y,width,height,roof=white){
  m.place(b)
  m.box(x,y-1.562,z,width,1.59,width,0xeaeaea,16)
  for(const h of [0,width*1.08]){
    m.box(x,y+h-.147,z,width+.158,.136,width+.158,0xc3c1c0)
    m.box(x,y+h-.029,z,width+.257,.095,width+.257,white)
  }
  m.box(x,y,z,width*.849,width*1.019,width*.849,0xd4d4d1)
  for(let j=0;j<4;j++){
    m.place(shift(b,x,z,j*turn))
    const w=width*.173,a=width*.427,Y=y+width*.809
    for(const s of [-1,1]){
      m.box(s*width*.384,y,a,.105,width,.077,white)
      m.box(s*w,y+width*.174,a,.052,width*.645,.063,white)
    }
    panel(m,0,y+width*.181,a,width*.343,width*.628,0,0x2c2d32)
    m.face([-w,Y,a],[w,Y,a],[0,Y+w*.69,a],null,0,0x2c2d32)
    m.box(0,y+width*.143,a,w*2.42,.077,.096,white)
  }
  m.place(b)
  const base=y+width*1.137
  const rim=i=>[x+Math.sin(i*Math.PI/4)*width*.33,base,z+Math.cos(i*Math.PI/4)*width*.33]
  for(let i=0;i<8;i++)m.face(rim(i),rim(i+1),[x,base+height,z],null,0,roof)
  m.box(x,base+height-.115,z,.093,.118,.093,0x7c7664)
  cross(m,x,base+height-.013,z,.984,0xb2b2b3,.054)
}
