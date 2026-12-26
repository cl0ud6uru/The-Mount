import {shift,turn,concrete,stone,steel,iron} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'

const officeStop=[-10.77,8.81,1.746],museumStop=[-4.77,-49.96,-.205]
const divider=[3.19,9.76],bluePost=[-6.12,5.22]
const cart=[-4.35,3.55],hedge=[2.08,-21.38]
const asphalt=0x706d69,verge=0x808b4d

function octagon(c,w,h){
  c.beginPath()
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/4
    c.lineTo(w*(.5+.533*Math.cos(a)),h*(.5+.533*Math.sin(a)))
  }
  c.closePath()
  c.fillStyle='#b3302b';c.fill()
  c.lineWidth=w*.03;c.strokeStyle='#fff9ee';c.stroke()
  type(c,'STOP',w*.5,h*.5,w*.83,h*.311,'#fff8ed','bold 1em Arial')
}

// The lower street blade runs across the mouth of the side lane.
function stop(m,b,[x,z,yaw],road,cross){
  const frame=shift(b,x,z,yaw),pin=i=>[.413*Math.cos((i+.5)*Math.PI/4),
    2.193+.413*Math.sin((i+.5)*Math.PI/4),.041]
  m.place(frame)
  m.box(0,-.054,0,.054,3.073,.043,steel)
  for(let i=1;i<7;i+=2)m.face(pin(0),pin(i+2),pin(i+1),pin(i),0,0x939386)
  m.sign(0,2.193,.053,.775,.775,octagon)
  for(const [title,angle,y] of [[road,0,2.717],[cross,turn,2.954]]){
    const w=title.length>10?1.082:.854
    m.place(shift(frame,0,0,angle))
    m.box(0,y-.1,0,w,.2,.055,0x939282,0,0,true)
    for(const a of [angle,angle+Math.PI]){
      m.place(shift(frame,0,0,a))
      m.sign(0,y,.035,w-.012,.188,{text:title,ink:'#212529',paper:'#e6e4da',font:'bold 1em Arial'})
    }
  }
  m.place(b)
}

function accessible(c,w,h){
  c.fillStyle='#f2f1e7';c.fillRect(0,0,w,h)
  c.scale(w/100,h/145)
  c.fillStyle='#295793';c.fillRect(5,5,90,95)
  c.fillStyle='#f6f3eb';c.strokeStyle=c.fillStyle
  c.lineWidth=7;c.lineJoin='round';c.lineCap='round'
  c.beginPath();c.arc(42,24,8,0,Math.PI*2);c.fill()
  c.beginPath();c.arc(42,64,21,.33,4.05);c.stroke()
  c.beginPath();c.moveTo(42,36);c.lineTo(46,56);c.lineTo(66,56)
  c.lineTo(76,75);c.lineTo(82,72);c.moveTo(44,43);c.lineTo(61,43);c.stroke()
  type(c,'PARKING',50,119,85,16,'#274678')
}

// A narrow block planter separates the two pieces of broken asphalt.
// The two cap courses leave a strip of pale gravel visible between them.
function planter(m,b){
  m.place(shift(b,...divider))
  m.box(0,-.042,0,.556,.857,1.664,0x817c73,stone)
  const colors=[0xa39e8b,0x9c978b,0x8c887b,0xa29a8c,0x989388]
  for(let k=0;k<4;k++){
    const y=.012+k*.201
    for(const side of [-1,1]){
      m.box(0,y,side*.838,.557,.193,.043,colors[(k+3+side)%5],stone)
      for(let i=0;i<3;i++)m.box(side*.28,y,(i-1)*.546,.038,.193,.537,
        colors[(i+2*k+side+2)%5],stone)
    }
  }
  m.box(0,.811,0,.603,.069,1.752,0x857f70,stone,stone)
  m.box(0,.871,0,.446,.028,1.543,0xe1d6bd,stone,stone)
  for(const s of [-1,1]){
    m.box(.264*s,.87,0,.095,.069,1.759,0xb1a995,stone)
    m.box(0,.87,.823*s,.431,.069,.093,0xb1a995,stone)
  }
  m.place(b)
}

function officeDetails(m,b){
  stop(m,b,officeStop,'Dooley Dr','Snapp St')
  planter(m,b)
  m.place(shift(b,...bluePost,-.13))
  m.box(0,-.045,0,.036,1.075,.035,steel)
  m.box(0,.658,0,.261,.394,.043,0x99968e)
  m.sign(0,.855,.03,.247,.375,accessible)
  m.place(b)
  for(const [x,z,angle] of [[-2.16,7.23,-.04],[1.79,7.41,-.064],[6.48,7.66,-.092]]){
    m.place(shift(b,x,z,angle))
    m.box(0,-.012,0,1.782,.097,.201,0xaca28c,concrete)
    m.box(0,.081,0,1.757,.041,.145,0xc4baa0,concrete)
    for(const u of [-.635,.635])m.box(u,.122,0,.053,.009,.049,0x746f62)
  }
  m.place(b)
}

export const officeLot={
  draw(m,b,near){if(near)officeDetails(m,b)},
  plan({patch,area}){
    // Flare toward Dooley at the east end, taper to the lawn below the pylon.
    patch([[-9.02,5.07],[-3.12,6.78],[-3.12,10.675],[-9.981,9.719]],-.006,asphalt,surface.old)
    patch([[-3.12,6.78],[8.52,7.364],[8.161,12.011],[-3.12,10.675]],-.006,asphalt,surface.old)
    patch([[-8.091,6.341],[-5.13,6.527],[-4.787,7.484],[-8.643,7.647]],.001,0x605f5c,surface.old)
    patch([[-5.568,8.691],[-2.217,8.846],[-1.862,10.071],[-5.738,9.704]],.001,0x817d75,surface.old)
    patch([[3.98,7.85],[7.92,8.09],[7.78,10.39],[4.37,9.89]],.001,0x62605e,surface.old)
    area(-.185,6.797,5.852,.647,0,0xa99983,surface.stone,.012)
    area(-3.64,5.326,1.011,2.765,0,0x6d593f,surface.grass,-.015)
    area(3.338,5.748,1.187,2.659,0,0x695939,surface.grass,-.015)
    area(-6.741,4.753,4.395,.289,-.135,0x675644,surface.stone,.002)
    patch([[8.52,7.364],[10.9,6.89],[10.761,12.154],[8.161,12.011]],-.009,verge,surface.grass)
  },
  collide(solid,post){
    post(officeStop[0],officeStop[1],.056)
    post(...bluePost,.041)
    solid(...divider,.615,1.754)
  }
}

// Riprap at the toe of the bank driveway. The broad end slopes up to the
// bank pavement, the narrow end meets the grass beside the garage apron.
function swale(m){
  const at=(u,t,dy=0)=>[4.02+t*(4.44+3.02*u),.014+.338*t+dy,-6.593+t*(-1.742+6.107*u)]
  const a=at(0,0),b=at(0,1),c=at(1,1)
  m.face(a,c,b,null,stone,0x958b77)
  for(const [p,q] of [[a,b],[b,c],[c,a]])
    m.face(p,q,[q[0],-.03,q[2]],[p[0],-.03,p[2]],78,0x949a6c)
  const shades=[0xc1b59e,0xa6937c,0x958777,0xddd0b8,0xc4b8a2]
  for(let j=1;j<=9;j++)for(let i=0;i<j+2;i++){
    const n=17*j+13*i,t=(j-.39+.16*Math.sin(n))/9
    const u=(i+.53+.12*Math.cos(n))/(j+2)
    const tip=at(u,t,.115+.046*Math.cos(2*n)),ring=[]
    for(let k=0;k<5;k++){
      const a=n+Math.PI*.4*k,r=.34+.04*Math.sin(n+k)
      ring.push([tip[0]+r*Math.sin(a),tip[1]-.166,tip[2]+r*Math.cos(a)])
    }
    for(let k=0;k<5;k++)m.face(ring[k],ring[(k+1)%5],tip,null,0,shades[n%5])
  }
}

function garageDetails(m,b){
  stop(m,b,museumStop,'S Bardstown Rd','Dooley Dr')
  swale(m)
  m.place(shift(b,...cart,.18))
  m.box(0,.094,0,.595,.899,.691,0x292a2b)
  m.box(0,.982,0,.653,.097,.736,iron)
  m.box(0,1.071,.297,.468,.042,.058,0x171a1d)
  for(const s of [-1,1])m.box(.292*s,.003,-.271,.067,.222,.237,0x1d1e20)
  m.place(b)
}

// The clipped hedge stops short of the first marked bank space.
function hedgeRow(m){
  const [x,z]=hedge
  for(let i=0;i<6;i++){
    const mid=z+(i-2.5)*.86,height=2.32+.086*Math.sin(i*1.7)
    const ring=(k,h,r)=>{
      const a=k*Math.PI/4
      return [x+Math.sin(a)*r,h,mid+Math.cos(a)*r*.812]
    }
    for(let k=0;k<8;k++){
      const a=ring(k,-.051,.86),b=ring(k+1,-.051,.86),
        c=ring(k+1,height-.44,1.008),d=ring(k,height-.44,1.008),
        e=ring(k+1,height,.754),f=ring(k,height,.754)
      m.face(a,b,c,d,78,0xc7c694)
      m.face(d,c,e,f,78,0xddd7af)
      m.face(f,e,[x,height+.036,mid],null,78,0xf2e7b3)
    }
  }
}

// Both corners have a red warning panel on the walk. The short eastern
// return meets the walk already modeled at the museum's stone planter.
function crossing(patch){
  const apron=(x,z,w,d,h,color,skin=surface.stone)=>{
    patch([[x,z],[x+w,z+.06*w],[x+w,z+.06*w+d],[x,z+d]],h,color,skin)
  }
  patch([[-5.943,-49.246],[13.769,-48.064],[13.769,-46.526],[-6.288,-47.729]],.019,0xb4ac9a,surface.stone)
  for(let i=1;i<13;i++)apron(-6.071+i*1.531,-49.254+i*.09186,.021,1.538,.023,0x8b8377)
  patch([[-5.903,-49.152],[-5.318,-49.117],[-5.6,-47.785],[-6.184,-47.82]],.026,0x9f6153,surface.brick)
  patch([[-12.954,-49.834],[-10.971,-49.715],[-11.281,-48.245],[-12.954,-48.345]],.028,0xb6ae9d,surface.stone)
  apron(-12.283,-49.714,.609,1.355,.033,0x9b5f51,surface.brick)
}

export const garageLot={
  draw(m,b,near){
    m.place(b)
    if(near)garageDetails(m,b)
    else hedgeRow(m)
  },
  plan({patch}){
    const old=(points,h=-.009,color=asphalt)=>patch(points,h,color,surface.old)
    // The white roll-up opens on Dooley. A concrete strip protects the sill.
    old([[-14.951,-6.76],[-3.757,-4.471],[-4.695,2.673],[-16.656,2.551]])
    old([[-16.656,2.551],[-4.695,2.673],[-4.816,4.467],[-17.902,5.92]])
    old([[-4.695,2.673],[-3.693,2.804],[-3.802,4.289],[-4.816,4.467]])
    patch([[-3.757,-4.471],[-2.755,-4.339],[-3.693,2.804],[-4.695,2.673]],.011,0xb2a695,surface.stone)
    old([[-13.89,-5.816],[-8.04,-4.312],[-7.31,-2.14],[-12.943,-2.97]],.003,0x686662)
    old([[-7.53,-1.04],[-5.445,-1.216],[-5.66,.071],[-7.912,-.467]],.003,0x605e59)
    old([[-14.15,3.916],[-9.84,3.176],[-9.28,4.549],[-14.753,5.24]],.003,0x827c72)
    // Carry the narrow unmarked service lane down to the Bardstown edge.
    old([[-20.546,-4.071],[-15.646,-3.056],[-4.775,-54.971],[-9.646,-56.093]],-.013,0x88837e)
    crossing(patch)
  },
  collide(solid,post){
    solid(...cart,.653,.736,.18)
    solid(...hedge,1.917,5.626)
    post(museumStop[0],museumStop[1],.057)
  }
}
