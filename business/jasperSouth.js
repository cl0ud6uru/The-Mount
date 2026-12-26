// South side of Jasper Court. A higher central hip spans the recessed porch.
// Both of the lower end roofs shelter open drives.
import {shift,turn,white,iron,concrete,panel,courses,panes} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'
import {winterWreath} from './holidayTrim.js'

const clay=0xb25e43,roof=0x606064,fascia=0x343437,black=0x262329
const drive=9.38,postX=11.1,postZ=3.68,porch=3.77,front=5.02,wing=7.55,small=1.165

// Meet the two smaller hipped roofs at a valley on each side of the main
// slope. The cuts leave a short length of exposed fascia at the four corners.
function hips(m,b){
  const eave=2.76,top=4.59,low=4.1,D=5.53,d=4.49,W=7.87,w=11.5
  const valley=W-D*(low-eave)/(top-eave)
  m.box(0,2.56,0,2*W,.2,2*D,fascia,0,0,true)
  for(const a of [0,Math.PI]){
    m.place(shift(b,0,0,a))
    const A=[W,eave,D],B=[W,eave,-D],C=[W-D,top,0]
    const H=[W,eave,d],J=[W,eave,-d],V=[valley,low,0]
    const L=[w,eave,d],R=[w,eave,-d],P=[w-d,low,0]
    m.face([-W,eave,D],A,C,[D-W,top,0],finish.hip,roof)
    m.face(A,H,V,C,finish.hipEnd,roof)
    m.face(J,B,C,V,finish.hipEnd,roof)
    m.face(H,L,P,V,finish.hipEnd,roof)
    m.face(L,R,P,null,finish.hipEnd,roof)
    m.face(R,J,V,P,finish.hipEnd,roof)
    m.box((W+w)/2,2.56,0,w-W,.2,2*d,fascia,0,0,true)
  }
  m.place(b)
  m.box(-4.85,3.28,-.48,.63,1.42,.65,clay,finish.brick)
  m.box(-4.85,4.68,-.48,.7,.09,.72,0x827770)
}

function brickwork(m,b){
  // Tile the long runs of brick at the same scale as the window bays.
  const width=wing-2.68
  m.box(0,-.04,-.625,2*wing,2.62,8.79,clay,finish.brick)
  courses(m,0,0,porch+.008,5.36,2.56,0x914a36,finish.brick)
  for(const s of [-1,1]){
    const center=s*(wing-width/2)
    m.box(center,-.035,(front+porch)/2,width,2.6,front-porch,clay,finish.brick)
    courses(m,center,0,front+.01,width,2.56,clay,finish.brick)
    m.place(shift(b,s*wing,0,s*turn))
    courses(m,0,0,.01,10.04,2.56,clay,finish.brick)
    m.place(b)
    // Short enclosed section at the back of the carport.
    m.box(s*9.345,-.035,-3.37,3.59,2.61,1.65,0x8e8477,finish.siding)
    m.box(s*10.46,.05,-2.525,.99,2.1,.08,0xc1b8a5,finish.door)
    m.box(s*postX,0,postZ,.079,2.59,.079,black)
    m.box(s*postX,0,-2.45,.083,2.59,.083,black)
    // White triple sashes and dark shutters on the projecting wings.
    const x=s*5.115
    panes(m,x,.814,5.055,2.7,1.591,3,white,2)
    for(const k of [-1,1])m.box(x+k*1.557,.817,5.07,.372,1.586,.084,black,finish.shutter)
    panes(m,s*small,1.47,3.805,.795,.925,1,white,2)
    m.box(s*2.08,.13,3.803,.982,2.267,.121,white)
    panel(m,s*2.08,.173,3.873,.851,2.17,finish.door,s>0?white:0xbbb6aa)
    // Knee walls stop either side of the entrance walk.
    m.box(s*1.715,0,4.912,1.906,.654,.22,clay,finish.brick)
    m.box(s*1.715,.647,4.91,1.937,.062,.263,0x984831)
    m.box(s*.916,.693,4.91,.063,1.897,.063,black)
    m.box(s*2.698,.029,5.118,.083,2.553,.092,black)
  }
  m.box(0,.01,4.462,5.35,.124,1.396,0xb3a99a,concrete,concrete)
  m.place(shift(b,0,-5.02,Math.PI))
  courses(m,0,0,.009,15.1,2.56,clay,finish.brick)
  m.place(b)
}

// The paired flat bars and diagonal links read as ironwork even up close.
function brace(m,x,z,y,dx,n){
  const H=(2.57-y)/n
  m.box(x+dx,y,z,.033,2.57-y,.034,black)
  for(let i=0;i<n;i++){
    const a=x+(i%2?dx:0),b=x+(i%2?0:dx),h=y+i*H
    const A=[a-.016,h,z],B=[a+.016,h,z],C=[b+.016,h+H,z],D=[b-.016,h+H,z]
    m.face(A,B,C,D,0,black)
    m.face(D,C,B,A,0,black)
  }
}

function detail(m,b){
  for(const s of [-1,1]){
    brace(m,s*postX,postZ,.059,-s*.207,7)
    brace(m,s*.916,4.91,.701,s*.173,6)
    m.box(s*postX,.006,postZ,.174,.106,.157,iron)
    m.box(s*10.104,1.018,-2.465,.059,.105,.071,iron)
    m.box(s*1.744,1.116,3.904,.051,.134,.07,0x8a7350)
    m.box(s*2.08,.137,4.183,.804,.016,.488,0x574438)
    for(const k of [-1,0,1]){
      const x=s*5.115+k*.879
      panel(m,x,1.646,5.123,.812,.689,finish.blinds,s>0?0xe3ddcb:0xc9c0a1)
    }
    m.box(s*(small-.55),1.466,3.827,.26,.93,.073,black,finish.shutter)
    m.box(s*7.474,.078,5.105,.078,2.526,.095,fascia)
    m.box(s*7.48,2.513,5.295,.1,.079,.451,fascia,0,0,true)
    m.box(s*9.53,2.483,postZ,3.403,.095,.125,fascia,0,0,true)
    m.place(shift(b,s*wing,0,s*turn))
    panes(m,-s*.07,1.254,.042,1.282,1.109,2,white,2)
    m.place(shift(b,0,-5.02,Math.PI))
    for(const x of [1.743,5.105])panes(m,s*x,1.016,.042,1.493,1.343,2,white,2)
    m.place(b)
  }
  // Small projecting unit high on the brick wall of the east carport.
  m.place(shift(b,-wing,3.571,-turn))
  m.box(0,1.758,.205,.634,.464,.437,0xbeb6a7,0,0,true)
  panel(m,0,1.812,.431,.556,.355,5,0x666764)
  m.place(b)
  m.box(.86,4.137,-1.231,.064,.624,.064,0x817c74)
  // A small dark wreath on the white door.
  const rim=(i,r)=>[2.08+r*Math.cos(i*Math.PI/6),1.37+r*Math.sin(i*Math.PI/6),3.907]
  for(let i=0;i<12;i++)m.face(rim(i,.192),rim(i+1,.192),rim(i+1,.108),rim(i,.108),0,i%2?0x473726:0x533c2b)
  winterWreath(m,2.08,1.37,3.93,.243)
}

export const jasperSouth={
  x:230.36,z:-21.29,angle:2.86897,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)detail(m,b)
    else{brickwork(m,b);hips(m,b)}
  },
  plan({area,patch}){
    // The road crosses the local frame at a slight angle. Flare each
    // concrete apron at the pavement edge without covering the asphalt.
    const edge=x=>18.206+.04796*x,slab=0xb5ad9e
    for(const s of [-1,1]){
      const x=s*drive,l=x-1.6,r=x+1.6,a=l-.52,b=r+.52
      area(s*9.355,1.042,3.65,7.224,0,0x998f80,surface.stone,.009)
      area(x,10.01,3.2,10.712,0,slab,surface.old,.009)
      patch([[a,edge(a)],[b,edge(b)],[r,15.366],[l,15.366]],.009,slab,surface.old)
      for(const z of [4.654,8.037,11.7,15.366])area(x,z,3.194,.029,0,0x857e73,surface.stone,.015)
      area(s*4.141,5.708,6.738,1.28,0,0x503a30,surface.grass,.004)
      area(s*4.141,6.345,6.747,.052,0,0x795340,surface.old,.012)
    }
    area(0,5.746,1.542,1.224,0,slab,surface.stone,.014)
    area(0,6.873,15.61,1.03,0,slab,surface.stone,.018)
    for(const x of [-5.27,-2.68,0,2.68,5.27])area(x,6.873,.022,1.02,0,0x8c8479,surface.stone,.023)
  },
  collide(solid,post){
    solid(0,-.625,15.1,8.79)
    for(const s of [-1,1]){
      solid(s*5.115,4.395,4.87,1.25)
      solid(s*9.345,-3.37,3.59,1.65)
      solid(s*1.715,4.912,1.937,.263)
      solid(s*10.997,postZ,.294,.114)
      post(s*postX,-2.45,.064)
      post(s*2.698,5.118,.064)
    }
  }
}
