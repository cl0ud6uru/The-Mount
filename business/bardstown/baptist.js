import {turn,white,iron,shift,rectangle,concrete,panel,panes,courses,gable,hip,vent,metal,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {gable as pitchedRoof} from '../village/roofs.js'
import {sculpture} from '../../sissyPatio.js'

// First Baptist. Place the origin at the centre pair of sanctuary doors.
// All of the wings, the map and the walkable gaps use the same plan.
export const isFirstBaptist=b=>b.x===24.6&&b.z===19.9
export const churchFront=b=>shift(b,-30.829,26.828,.01401)
export const schoolFront=front=>shift(front,32.78,3.36)
export const annexEntry=front=>shift(front,51.86,-7.16)
const awning=front=>shift(front,-10.67,-3.74,-turn)
const dropOff=front=>shift(front,.13,-52.29,.82)
const returns=[-8.18,8.18],stone=0xb9ad97,slate=0x8c8f90
export const schoolBrick=0x86473f
const buff=0xae795f,annex=0xbb795d
// Centre X, centre Z, width, depth and eave. The rear drop-off roof
// spans a drive, so only the pairs of columns there are solid.
const nave=[0,-20.33,21.34,40.66,10.59]
const school=[32.78,-5.17,12.94,17.06,8.3]
const crossWing=[32.91,-18.26,19.16,9.99,7.23]
const gym=[67.18,-44.53,19.76,31.49,7.64]
const gymSide=[51.56,-44.49,11.59,31.58,7.52]
const offices=[59.73,-18.08,29.67,21.84,8.19]
const tower=[45.77,-7.35,5.79,6.22,10.54]
const membrane=[
  [28.16,-52.24,30.75,16.98,7.19], // Upper white roof beside the gym
  [31.46,-35.35,24.12,16.42,6.88],
  [14.9,-35.89,9.18,10.81,7.31],
  [17.59,-29.12,3.49,5.74,6.64],
  [33.73,-25.09,3.26,4.86,6.53],
  [10.87,-50.58,4.22,20.61,3.81],
  [-.6,-42.54,19.74,4.01,3.85],
  [5.96,-49.05,6.36,10.22,3.78],
  [44.74,-56.11,3.26,8.08,7.54],
  [44.87,-44.09,3.15,4.66,7.42],
  [43.18,-9.42,4.42,2.29,7.43]
]
const wings=[nave,school,crossWing,gym,gymSide,offices,tower,...membrane]
const stair=(front,x)=>shift(schoolFront(front),x,-.58)
const sign=[20.405,9.342]
export const churchSign={x:sign[0],y:.71,z:sign[1],w:3.76,h:1.76,stand:true}
export function churchOutlines(b){
  const front=churchFront(b)
  return [
    ...wings.map(([x,z,w,d])=>rectangle(front,x,z,w,d)),
    ...returns.map(x=>rectangle(stair(front,x),0,-4.33,3.78,8.69))
  ]
}
const dropPosts=[[-2.84,2.81],[2.84,2.81],[-2.84,-6.94],[2.84,-6.94]]
export function churchColliders(b,circle,polygon){
  const front=churchFront(b)
  for(const p of b.outlines)polygon(p)
  polygon(rectangle(front,0,2,16.12,4.06))
  polygon(rectangle(front,0,5.76,15.86,3.55))
  polygon(rectangle(front,sign[0],sign[1]-.22,4.98,.81))
  for(const x of returns)polygon(rectangle(stair(front,x),0,2.02,3.37,4.08))
  polygon(rectangle(annexEntry(front),0,2.79,6.44,5.69))
  for(const x of [-1.47,1.47])for(const z of [.2,5.26]){
    const post=shift(awning(front),x,z)
    circle(post.x,post.z,.085)
  }
  for(const [x,z] of dropPosts)polygon(rectangle(dropOff(front),x,z,.54,.54))
}

function block(m,front,[x,z,w,d,h],tint,roof=null){
  const f=shift(front,x,z)
  // Tile only the vertical surfaces. The shallow, continuous roof falls
  // are separate from the brickwork and the projecting cap stones.
  m.place(f)
  m.box(0,-.055,0,w,.214,d,stone)
  for(let i=0;i<4;i++){
    m.place(shift(f,0,0,i*turn))
    courses(m,0,.157,i%2?w/2:d/2,i%2?d:w,h-.157,tint,finish.brick,2.76)
  }
  m.place(f)
  if(roof)m.box(0,h-.154,0,w+.102,.154,d+.102,roof,0,3)
}

// The arched sash has a white reveal and a half-round fan above the sill.
// Use the wall itself around the head, so the surrounding brick stays continuous.
function arch(m,x,y,z,w,h){
  const r=w/2,Y=y+h-r
  panes(m,x,y,z,w,h-r,2,white,Math.round(h/1.13),86)
  for(let i=0;i<10;i++){
    const arc=(j,r,d)=>[x+Math.cos(j*Math.PI/10)*r,Y+Math.sin(j*Math.PI/10)*r,z+d]
    m.face([x,Y,z+.06],arc(i,r,.06),arc(i+1,r,.06),null,0,i%2?0x647173:0x767a79)
    m.face(arc(i,r+.035,.084),arc(i+1,r+.035,.084),arc(i+1,r-.075,.084),arc(i,r-.075,.084),0,white)
  }
  m.box(x,y-.07,z+.054,w+.19,.1,.23,white)
}

function sanctuary(m,front){
  block(m,front,nave,buff)
  m.place(shift(front,0,nave[1]))
  pitchedRoof(m,nave[2],nave[3],nave[4],6.32,slate,'brick',buff,white,.245)
  for(const side of [-1,1]){
    const n=side<0?7:5
    m.place(shift(front,side*10.67,-20.33,side*turn))
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*4.68+side*2.28
      arch(m,u,3.39,.065,1.43,4.86)
      panes(m,u,.21,.054,.98,1.33,1,white,2,87)
    }
    for(const u of [-18.79,-8.6,6.88,18.79])m.box(u,.06,.065,.116,10.26,.127,0x584d47)
    m.box(0,10.24,.054,40.748,.35,.3,white)
  }
  m.place(front)
  m.box(0,.001,9.235,15.86,.061,3.55,0xb1a796,0,concrete)
  // Barrel canopy over the lower west door.
  m.place(awning(front))
  panel(m,0,.034,.145,1.8,2.4,68)
  for(const x of [-1.47,1.47])for(const z of [.2,5.26])m.box(x,0,z,.099,2.66,.099,0xb9b4ae)
  for(let i=0;i<10;i++){
    const p=(j,z,d=0)=>[1.65*Math.cos(j*Math.PI/10),2.61+.846*Math.sin(j*Math.PI/10)+d,z]
    m.face(p(i,5.54),p(i,-.23),p(i+1,-.23),p(i+1,5.54),0,0x615e60)
    m.face(p(i+1,5.54,-.072),p(i+1,-.23,-.072),p(i,-.23,-.072),p(i,5.54,-.072),0,0x545454)
    m.face(p(i,5.54),p(i+1,5.54),p(i+1,5.54,-.072),p(i,5.54,-.072),0,0x403f42)
  }
}

function schoolStair(m,f){
  const landing=1.26
  m.place(f)
  m.box(0,-.013,-4.33,3.78,landing,8.69,stone,4)
  m.box(0,landing-.04,-4.331,3.79,6.84,8.69,schoolBrick,finish.gable)
  courses(m,0,landing,.027,3.81,6.79,schoolBrick,finish.brick,2.52)
  m.box(0,7.91,-4.3,3.98,.23,9.03,white)
  m.place(shift(f,0,-4.32,turn))
  hip(m,0,0,9.22,4.11,8.15,1.24,slate,finish.hip)
  m.place(f)
  arch(m,0,5.77,.095,1.13,1.73)
  m.box(0,landing,.066,1.57,2.52,.145,white)
  panel(m,0,landing+.04,.151,1.32,2.21,finish.door)
  panes(m,0,2.55,.178,.87,.79,2,white,3,87)
  panes(m,0,3.54,.116,1.29,.26,3,white,1,87)
  m.box(.53,2.12,.239,.082,.14,.081,iron)
  m.box(0,0,.902,3.37,landing,1.82,stone,concrete,concrete)
  for(let i=0;i<7;i++)m.box(0,0,1.965+.312*i,3.36,(7-i)*.18,.315,stone,concrete,concrete)
  const {rod}=sculpture(m,0,0)
  for(const s of [-1,1]){
    for(const z of [.31,1.67]){
      const x=s*1.41
      rod([x,landing,z],[x,3.96,z],.145,.107,white,8)
      for(const y of [landing,3.83])m.box(x,y,z,.352,.17,.352,white)
    }
    const x=s*1.60
    for(const i of [0,3,6])m.box(x,1.249-i*.18,1.965+.312*i,.058,1.035,.058,iron)
    for(const y of [.22,.97])rod([x,1.26+y,1.965],[x,.18+y,3.837],.035,.035,iron,5)
  }
  m.box(0,3.953,.98,3.73,.171,2.02,white,0,0,true)
  gable(m,0,.98,3.88,2.36,4.12,.698,0x434348,white)
  m.face([-1.47,4.23,2.046],[1.47,4.23,2.046],[0,4.726,2.046],null,0,0x6d6664)
}

function education(m,front){
  block(m,front,school,schoolBrick)
  block(m,front,crossWing,schoolBrick)
  m.place(front)
  // Complete the gable with the sloping back and its wider side eaves.
  const peak=[32.78,11.4,-13.34],A=[23.02,7.24,-23.47],B=[42.54,7.24,-23.47]
  const C=[42.54,7.24,-12.99],D=[23.02,7.24,-12.99]
  const ridge=[32.78,11.4,-12.99]
  m.face(A,peak,B,null,finish.hip,slate)
  m.face(A,D,ridge,peak,finish.hip,slate)
  m.face(B,peak,ridge,C,finish.hip,slate)
  m.face(D,C,ridge,null,finish.gable,schoolBrick)
  m.box(32.78,7.091,-18.23,19.55,.152,10.53,white)
  for(const x of returns){
    const f=stair(front,x)
    schoolStair(m,f)
    m.place(f)
    m.box(0,.006,6.11,1.77,.059,4.24,0xb1a796,0,concrete)
  }
  for(const s of [-1,1]){
    m.place(shift(front,school[0]+s*school[2]/2,-9.65,s*turn))
    for(const x of [-2.18,0,2.18])for(const y of [1.59,5.11])
      panes(m,x,y,.066,1.08,1.91,2,white,3,87)
  }
}

function annexRooms(m,front){
  // The long classroom facade steps down in three bays. The standing
  // seam roof behind it rises to a separate ridge over the gym.
  block(m,front,offices,annex)
  m.place(shift(front,offices[0],offices[1],turn))
  shedRoof(m,-10.94,10.94,14.85,-14.85,8.29,8.93,metal,0xbbb9b4,0xa59a8e)
  m.place(shift(front,offices[0],offices[1]))
  for(const side of [-1,1])m.box(side*14.779,8.178,0,.115,side>0?.245:.865,21.85,annex)
  for(let j=0;j<3;j++){
    const x=-5.64+j*8.22,y=9.21-j*.33
    m.box(x,8.159,10.791,8.22,y-8.159,.28,annex,finish.gable)
    m.box(x,y-.039,10.798,8.22,.106,.356,0xc9ad96)
  }
  m.box(-12.31,8.16,10.783,5.06,.91,.29,annex,finish.gable)
  for(const x of [-2.22,3.14,8.38,13.13]){
    for(const y of [1.03,5.08])panes(m,x,y,10.989,2.32,y>4?1.43:1.97,3,0xbbb4a6,3,87)
  }
  m.box(0,8.18,-10.896,29.51,.777,.108,annex,finish.gable)
  m.place(front)
  for(const x of [60.19,69.75])vent(m,x,9.78-.021*x,-21.47,2.36,2.15,1.26)
  block(m,front,tower,annex)
  pitchedRoof(m,tower[2],tower[3],tower[4],1.49,0x8c9395,'board',white,white,.162)
  m.box(0,10.36,0,6.06,.209,6.46,white)
  m.place(annexEntry(front))
  // The smaller entrance has brick plinths and a pair of white columns.
  m.box(0,0,2.79,6.44,.26,5.69,stone,0,concrete)
  for(const x of [-2.83,2.83]){
    m.box(x,.26,5.24,.794,.82,.794,annex,finish.pier)
    m.box(x,1.06,5.24,.854,.12,.854,stone)
    m.box(x,1.16,5.24,.49,2.62,.49,white)
    m.box(x,3.65,5.24,.642,.19,.642,white)
  }
  m.box(0,3.814,2.77,6.59,.21,5.83,white,0,0,true)
  gable(m,0,2.75,6.91,6.15,4.01,1.59,slate,white,white,0,finish.hip)
  m.face([-2.5,4.18,5.687],[2.5,4.18,5.687],[0,5.27,5.687],null,0,0xb8afa0)
  block(m,front,gym,annex)
  pitchedRoof(m,gym[2],gym[3],gym[4],2.64,0x8f999f,'brick',annex,0xcdcec7,.205,false,metal)
  m.place(shift(front,gym[0]+gym[2]/2,gym[1],turn))
  for(const x of [-11,-4.2,3,11]){
    panes(m,x,4.36,.065,1.98,1.41,3,0xaaa59b,2,87)
    panel(m,x,.044,.05,1.25,2.25,68)
  }
  block(m,front,gymSide,annex)
  for(const side of [-1,1])m.box(0,7.485,side*15.731,11.59,.399,.124,annex,finish.gable)
  m.place(shift(front,gymSide[0],gymSide[1],turn))
  shedRoof(m,-15.91,15.91,5.94,-5.94,7.92,7.63,metal,0xaeaead,0xb6b6ac)
  m.place(front)
  for(const x of [49.91,54.04])vent(m,x,7.57,-50.23,2.02,2.48,.94)
}

function rear(m,front){
  for(const section of membrane)block(m,front,section,schoolBrick,section[4]>6?0xf2f1e9:0xdeddd8)
  m.place(front)
  for(const [x,z,w,d,y] of [[23.69,-52.47,2.94,2.01,7.19],[37.84,-52.47,2.36,2.12,7.19],
    [32.06,-34.09,2.45,2.33,6.88],[37.23,-34.22,2.16,2.04,6.88],[20.81,-41.12,1.57,1.67,6.88]])
    vent(m,x,y,z,w,d,1.27)
  m.place(shift(front,28.16,-60.73,Math.PI))
  for(const x of [-12,-7.5,-3,1.5,6,10.5])for(const y of [.97,4.17])
    panes(m,x,y,.055,2.36,1.62,3,0xaba79d,2,87)
  m.place(shift(front,31.46,-27.14))
  for(const x of [-9.46,-5.67,-1.88,5.7,9.47])for(const y of [1.08,4.25])
    panes(m,x,y,.055,1.52,1.66,2,white,2,87)
  m.place(shift(front,2.78,-49.76,-turn))
  m.box(0,.012,.052,3.827,2.87,.137,white)
  panel(m,0,.1,.132,3.54,2.62,57)
  m.box(0,2.843,.19,4.03,.187,.472,stone,0,0,true)
  m.place(shift(front,-.6,-44.545,Math.PI))
  for(const x of [-6,-1.65,2.7,7.05])panes(m,x,1.04,.079,1.84,1.64,2,white,2,87)
  m.place(dropOff(front))
  m.box(0,-.04,-2.38,7.866,.064,17.356,0xbdb7a9,0,concrete)
  for(const [x,z] of dropPosts){
    m.box(x,0,z,.54,4.52,.54,schoolBrick,finish.pier)
    m.box(x,.03,z,.66,.32,.66,stone)
  }
  m.box(0,4.27,0,6.5,.28,14.98,white,0,0,true)
  for(const z of [-4.77,1.73])m.box(0,4.197,z,1.139,.08,.413,0xe9e2c9,0,0,true)
  m.box(0,4.55,0,6.26,.097,14.78,0x6b6861,0,3)
}

export function churchWings(m,front){
  sanctuary(m,front)
  education(m,front)
  annexRooms(m,front)
  rear(m,front)
}
