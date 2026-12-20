// West wing frame. The taller piers face Bardstown and the lettering
// faces the two turning lanes. Keep the short piers behind the curb flare.
import {brick,shift,shrub,iron,steel} from '../kit.js'
import {type} from '../lettering.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'

const walls=[
  {x:-7.89,z:23.69,angle:-.382,high:-1},
  {x:-4.48,z:35.41,angle:-Math.PI+.384,high:1}
]
const stone=[0xc2b69f,0xa99c87,0xb1a592,0xd3c6b0,0xbdb09a,0xc8c1b1]
const position=(f,x,z)=>{
  const p=shift(f,x,z)
  return [p.x,p.z]
}
function name(c,w,h){
  type(c,'THE VILLAGE',w*.503,h*.55,w*.98,h*.88,'#70645a','900 1em Georgia')
  type(c,'THE VILLAGE',w*.5,h*.49,w*.98,h*.88,'#211e1b','900 1em Georgia')
}

function masonry(m,s,near){
  const top=x=>1.281+s*.112*x
  if(!near){
    // A thin stone coping follows the slope between the square piers.
    for(const t of [-1,1]){
      const x=2.45*t,z=.174*t
      m.face([-x,-.025,z],[x,-.025,z],[x,top(x),z],[-x,top(-x),z],brick,0xb1a48f)
      m.face([-x,top(-x),.21*t],[x,top(x),.21*t],[x,top(x)+.074,.21*t],
        [-x,top(-x)+.074,.21*t],0,0x988878)
      const h=t===s?1.902:1.269,u=t*2.72
      m.box(u,-.02,0,.66,h,.659,0xbeb39e,brick)
      m.box(u,h-.044,0,.704,.061,.704,0x766d61)
      m.box(u,h+.017,0,.752,.078,.752,0xc2b8a5)
    }
    m.face([-2.45,top(-2.45)+.074,.21],[2.45,top(2.45)+.074,.21],
      [2.45,top(2.45)+.074,-.21],[-2.45,top(-2.45)+.074,-.21],brick,0xcbbb9e)
    m.sign(0,.776,.208,3.51,.409,name)
    return
  }
  // A staggered limestone-colored brick bond, clipped to the raked cap.
  m.face([-2.4,.02,.177],[2.4,.02,.177],[2.4,top(2.4),.177],[-2.4,top(-2.4),.177],0,0x635a51)
  for(let j=0;j<18;j++)for(let i=0;i<21;i++){
    const x=-2.4+i*.24-(j%2)*.12,l=Math.max(x+.007,-2.4),r=Math.min(x+.233,2.4)
    const y=.025+j*.091
    if(r<=l||y>=Math.min(top(l),top(r)))continue
    m.face([l,y,.185],[r,y,.185],[r,Math.min(y+.079,top(r)),.185],
      [l,Math.min(y+.079,top(l)),.185],0,stone[(i*11+j*7+i*j)%stone.length])
  }
}

function globe(m,x){
  const {rod,round}=sculpture(m,x,.77)
  rod([0,.013,0],[0,.53,0],.114,.078,iron)
  rod([0,.51,0],[0,3.864,0],.062,.044,0x292922)
  rod([0,3.82,0],[0,3.98,0],.063,.144,iron,8)
  round(0,4.152,0,.204,.233,.204,0xfff2cf,9,6)
  rod([0,4.356,0],[0,4.459,0],.092,.021,iron,8)
}

function bed(m,s){
  shrub(m,3.5*s,-.19,.614,1.69)
  for(const [x,z,r,h] of [[-2.92,.47,.34,.77],[-1.98,.64,.35,.46],[-.97,.52,.349,.57],
    [.26,.61,.32,.45],[1.42,.53,.39,.6],[2.78,.6,.409,.68]])shrub(m,x*s,z,r,h)
  for(const x of [-2.42,-1.47,-.35,.92,2.93]){
    for(let i=0;i<9;i++){
      const a=i*2.4+x,u=x*s,v=.98,dx=.037*Math.cos(a),dz=.037*Math.sin(a)
      m.face([u-dx,.03,v-dz],[u+dx,.03,v+dz],
        [u-dz*5.6,.233+.094*Math.sin(a*3),v+dx*5.6],null,0,i%2?0xb9b463:0x92934d)
    }
  }
  for(const x of [-1.28,1.15]){
    m.box(x,.023,.981,.029,.117,.029,iron)
    m.box(x,.129,.967,.137,.091,.111,0x343432)
    m.box(x,.164,.907,.115,.046,.019,0xffefcb)
  }
}

function blades(m,b){
  // The existing stop and its collider are retained below the white plates.
  const base=shift(b,-11.31713,25.43191,.06085)
  m.place(base)
  m.box(0,2.31,0,.066,.856,.051,steel)
  for(const [label,y,w,a] of [['Village Ln',3.024,1.08,0],['N Bardstown Rd',2.754,1.42,Math.PI/2]]){
    m.place(shift(base,0,0,a))
    m.box(0,y-.123,0,w,.246,.055,0xdddcd2,0,0,true)
    for(const side of [0,Math.PI]){
      m.place(shift(base,0,0,a+side))
      m.sign(0,y,.034,w,.242,{text:label,paper:'#f7f6ed',ink:'#2c302d',font:'bold 1em Arial'})
    }
  }
}

export const gateway={
  draw(m,b,near){
    for(const {x,z,angle,high} of walls){
      m.place(shift(b,x,z,angle))
      masonry(m,high,near)
      if(near)bed(m,high)
      else globe(m,high*2.28)
    }
    if(!near)blades(m,b)
    m.place(b)
  },
  collide(solid,post){
    for(const f of walls){
      solid(f.x,f.z,4.9,.373,f.angle)
      for(const x of [-2.72,2.72])solid(...position(f,x,0),.666,.666,f.angle)
      post(...position(f,2.28*f.high,.77),.117)
    }
  },
  plan({area,tree}){
    for(const f of walls){
      area(...position(f,.19*f.high,.31),6.78,1.79,f.angle,0x735540,surface.grass,.013)
      tree(...position(f,2.42*f.high,-1.29),5.73)
      if(f.high>0)tree(...position(f,-.64,-1.21),4.74)
    }
  }
}
