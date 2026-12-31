import {rectangle,shift,turn,vent,panes,panel,concrete} from '../kit.js'

// Main branch at 201 North Bardstown Road. Survey axes are centred
// between the two precast panels flanking the bowed glass entrance.
export const isPeoplesBank=b=>b.x===129.56&&b.z===155.84
export const bankFront=b=>shift(b,-.893,14.903,-.0591377)
export const peoplesEntry={
  glass:[[-5.52,0],[-4.19,1.016],[-2.74,1.637],[-.97,1.936],
         [.97,1.936],[2.74,1.637],[4.19,1.016],[5.52,0]],
  urns:[[-1.78,2.178],[1.78,2.178]],jockey:[-4.35,1.91],
  sign:[-15.916,1.61,-1.29]
}
const back=[1.578,-22.97,29.516,18.05]
const end=[-17.771,-25.314,9.308,9.578]
const side=[-16.54,-17.126,7.21,6.814]
const wing=[-.19,-9.063,33.13,9.864]
const front=[0,-2.16,26.178,4.32]
const chamfer=[[16.193,-19.97],[17.83,-19.97],[19.144,-17.26],[17.894,-14.168],[16.193,-14.168]]
const posts=[[-11.6,-41.659],[-4.88,-41.659],[-11.6,-37.348],[-4.88,-37.348]]
const teller=[-8.215,-37.342,2.458,.722]
const trim=0xd4cdc4,rim=0x252b35,stone=0xe2dfd6
export function bankOutlines(b){
  const f=bankFront(b)
  return [
    ...[front,wing,back,end,side].map(part=>rectangle(f,...part)),
    ...[peoplesEntry.glass,chamfer].map(section=>section.map(([u,v])=>{
      const {x,z}=shift(f,u,v)
      return [x,z]
    }))
  ]
}
export function bankColliders(b,circle,polygon){
  const f=bankFront(b)
  for(const part of b.outlines)polygon(part)
  for(const point of [...peoplesEntry.urns,peoplesEntry.jockey]){
    const p=shift(f,...point)
    circle(p.x,p.z,.24)
  }
  polygon(rectangle(shift(f,...peoplesEntry.sign),0,0,2.76,.36))
  for(const [x,z] of posts)polygon(rectangle(f,x,z,.312,.312))
  polygon(rectangle(f,...teller))
}

function serviceCanopy(m,f){
  m.place(f)
  // Leave both lanes open between the posts and the rear wall.
  m.box(-8.24,-.031,-37.377,15.771,.047,10.88,0xc1bcb4,0,concrete)
  m.box(-8.24,2.924,-36.966,8.057,.227,9.989,0x7a7c7c,0,3,true)
  m.box(-8.24,3.141,-36.966,8.126,.087,10.07,trim,0,3)
  for(const [x,z] of posts){
    m.box(x,.006,z,.312,2.94,.312,rim)
    m.box(x,0,z,.426,.312,.426,trim,concrete)
  }
  // Put the window and pass-through on the wall at the inside lane.
  m.place(shift(f,-8.22,-32,Math.PI))
  m.box(0,.841,.051,3.793,1.851,.171,rim)
  for(const u of [-1.18,0,1.18])panel(m,u,1.047,.145,1.122,1.455,64)
  m.box(0,.918,.187,3.83,.118,.402,trim)
  m.box(0,.556,.197,1.072,.286,.317,0x787879)
  m.place(f)
  const [x,z,w,d]=teller
  m.box(x,-.015,z,w,.18,d,trim,concrete)
  for(const offset of [-.979,.979]){
    m.box(x+offset,.143,z,.153,.929,.155,0x9f8658)
    m.box(x+offset,.982,z,.156,.043,.16,0xffdb75)
  }
  m.box(x,.16,z,.924,2.777,.585,0x555859)
  for(const s of [-1,1]){
    m.place(shift(f,x,z,s>0?0:Math.PI))
    m.box(0,.94,.31,.762,1.18,.09,0xb5b6b7)
    panel(m,0,1.44,.363,.53,.364,71)
    m.box(0,1.186,.373,.632,.114,.127,rim)
    m.box(0,2.87,2.31,1.29,.076,.284,0xe6e0ce,0,0,true)
  }
}

function membrane(m,[x,z,w,d],y,col){
  m.box(x,-.034,z,w,y+.012,d,stone,concrete)
  m.box(x,y-.054,z,w+.024,.054,d+.024,col,0,3)
}

function office(m,f){
  m.place(f)
  // The broad rear parapet steps out at the stair tower and returns
  // beside the two teller lanes. Narrow vertical glazing faces the lot.
  membrane(m,back,9.227,0xe4e2db)
  membrane(m,end,9.146,0xc3c0ba)
  membrane(m,side,9.118,0xc3c0ba)
  m.box(-10.26,9.189,-22.685,5.738,.054,16.94,0xc2c2bf,0,3)
  m.box(-8.21,9.198,-31.944,9.95,.615,.146,trim)
  m.box(6.431,9.194,-31.96,19.762,.682,.171,trim)
  m.box(-17.75,9.143,-30.04,9.37,.667,.205,trim)
  m.box(-22.377,9.099,-25.37,.171,.741,9.52,trim)
  m.box(16.305,9.181,-22.94,.155,.609,18.17,trim)
  for(const [x,z] of [[-7.264,-22.761],[-7.264,-19.766],[-6.3,-16.12],[5.11,-26.45],[9.87,-19.98]])
    vent(m,x,9.178,z,1.926,1.636,1.25)
  for(let i=0;i<5;i++)m.box(-16.392,9.137,-23.732+i*1.197,2.398,.182,1.122,0x95a1ab,0,81)
  // Smoked glass on two levels behind the entrance block.
  m.place(shift(f,back[0],-13.945))
  const pane=back[2]/28
  for(let i=0;i<28;i++){
    const x=(i-13.5)*pane
    panel(m,x,4.01,.022,pane,4.942,64,0xc9ddf0)
    m.box(x+pane/2,4.034,.026,.043,4.889,.062,rim)
  }
  m.box(0,8.93,.081,29.563,.378,.286,rim)
  m.box(0,6.243,.04,29.565,.081,.101,rim)
  m.box(12.829,4.03,.149,.72,5.29,.4,stone,concrete)
  m.box(12.829,9.30,.145,.81,.18,.47,trim)
  m.place(shift(f,side[0],-13.719))
  for(let j=-2;j<=2;j++)panel(m,j*1.329,.123,.027,1.304,8.82,64,0xc5d3d7)
  m.box(0,4.471,.061,6.725,.162,.197,rim)
  m.box(0,8.891,.054,6.781,.325,.163,rim)
  m.place(shift(f,0,-31.995,Math.PI))
  for(const x of [-13.265,-8.261,1.737]){
    panel(m,x,.097,.067,.719,9.141,64)
    m.box(x,4.494,.074,.731,.094,.084,rim)
  }
  m.place(shift(f,end[0],-30.103,Math.PI))
  for(const x of [-2.19,2.33])panel(m,x,.088,.072,.698,9.067,64)
  m.place(shift(f,-22.425,-25.314,-turn))
  panes(m,0,6.884,.055,3.938,1.462,4,trim,2,64)

  // Glazed entrance facing West Avenue.
  m.place(shift(f,-20.146,-17.105,-turn))
  m.box(0,-.042,.403,6.704,.089,.813,0xb4aaa0,0,concrete)
  for(let j=-2;j<=2;j++){
    const x=j*1.326
    panel(m,x,.083,.042,1.311,4.17,j===0?65:64)
    panel(m,x,4.29,.042,1.311,4.538,64,0xf3f1e7)
    m.box(x-.662,.073,.065,.046,8.681,.06,rim)
  }
  for(const y of [2.42,4.29,6.25,8.77])m.box(0,y,.081,6.689,.079,.067,rim)
  m.box(0,8.818,.036,6.789,.317,.22,rim)
  m.box(0,2.976,.542,4.425,.118,1.098,rim,0,0,true)
  // The other side has a clipped bay with glass across its three faces.
  m.place(f)
  for(let i=0;i<chamfer.length-1;i++){
    const [x,z]=chamfer[i],[u,v]=chamfer[i+1]
    for(const [base,height,id,tint] of [[0,.28,concrete,trim],[.28,4.35,64,stone],[4.35,4.52,0,rim],
      [4.52,8.941,64,0xe6ecf0],[8.941,9.238,0,rim]]){
      m.face([u,base,v],[x,base,z],[x,height,z],[u,height,v],id,tint)
    }
    m.face([u,9.238,v],[x,9.238,z],[17.175,9.238,-17.121],null,3,0xe6e6e2)
    m.box(x,0,z,.102,9.256,.103,rim)
  }
  m.face([16.193,9.238,-19.97],[16.193,9.238,-14.168],[17.175,9.238,-17.121],null,3,0xe6e6e2)
}

// Keep the low membrane exposed behind the higher precast street wall.
export function bankWings(m,f){
  office(m,f)
  serviceCanopy(m,f)
  m.place(f)
  membrane(m,front,3.659,0xeeeae3)
  membrane(m,wing,3.623,0xebe9e2)
  vent(m,6.198,3.643,-4.927,2.136,1.632,.81)
  for(const s of [-1,1]){
    m.box(s*9.295,3.639,-.149,7.61,1.092,.32,stone,concrete)
    m.box(s*9.295,4.728,-.142,7.652,.083,.418,trim)
    m.box(s*13.039,3.632,-2.152,.148,1.09,4.298,stone,concrete)
    m.box(s*14.765-.189,3.581,-4.201,3.627,1.161,.154,stone,concrete)
    m.box(s*16.489-.19,3.57,-9.077,.155,1.181,9.891,stone,concrete)
    m.place(shift(f,s*13.089,0,s*turn))
    for(const x of [1.436,2.872])m.box(x*s,.065,.013,.026,4.615,.03,0xaca498)
    m.place(shift(f,s*16.565-.19,0,s*turn))
    for(let j=1;j<5;j++)m.box(s*(4.138+j*1.92),.076,.024,.037,4.596,.051,0x989184)
    m.place(f)
  }
  m.place(shift(f,-16.755,0,-turn))
  m.box(-6.291,3.389,.094,2.49,.96,.19,0x85807c)
  m.place(shift(f,16.375,0,turn))
  m.box(6.515,2.818,.121,3.35,1.76,.18,0x80807d)
  panel(m,10.881,.11,.05,4.289,3.44,64)
  m.box(11.612,1.122,.46,.971,1.413,.882,0xb6b7b3)
  panel(m,11.612,1.214,.915,.747,1.221,71)
}
