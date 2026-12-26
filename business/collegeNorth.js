// College service yard and nearby spur. Project footprints and KyFromAbove
// Phase 3 give the roof geometry and hardstanding. Elevations are estimates.
import {concrete,gable,glass,hip,metal,panel,panes,shedRoof,shift,shingle,turn} from './kit.js'
import {surface} from '../pavement.js'

const trim=0xeeeae1,steel=0x535b60,zinc=0xcfd1cf,stone=0xc4bbae
const bays=[3.49,-4.07,-11.61]

function pedestrianDoor(m,x,z,y,paint){
  m.box(x,y,z+.047,1.109,2.147,.135,trim)
  panel(m,x,y+.027,z+.118,.945,2.048,0,paint)
  panel(m,x,y+1.223,z+.128,.628,.714,glass)
  m.box(x+.345,y+.958,z+.15,.092,.067,.069,0xb3a887)
  m.box(x,y-.008,z+.148,1.116,.048,.264,stone,concrete)
}
function roller(m,x,z,near){
  if(!near){
    m.box(x,.006,z+.046,4.62,4.002,.124,steel)
    panel(m,x,.043,z+.113,4.39,3.838,0,0xb9bdbb)
    return
  }
  for(let i=1;i<=6;i++)panel(m,x,.03+i*.542,z+.124,4.38,.036,0,0x8f9491)
  for(const side of [-1.54,-.513,.513,1.54]){
    panel(m,x+side,2.286,z+.14,.847,.348,0,steel)
    panel(m,x+side,2.315,z+.147,.772,.289,glass)
  }
  m.box(x,3.985,z+.096,4.837,.114,.278,trim)
  m.box(x,4.185,z+.161,.476,.16,.298,steel)
  panel(m,x,4.208,z+.314,.362,.093,0,trim)
}
function workshopDraw(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.05,0,29.99,.446,23.42,0xaaa7a0,concrete)
    m.box(0,.396,0,29.94,4.179,23.38,0xc3c7c6,metal)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,23.91,30.94,4.554,1.211,zinc,zinc,trim,metal,metal)
    m.box(0,5.837,0,.244,.086,30.975,trim)
    m.place(b)
  }
  for(const x of bays)roller(m,x,11.714,near)
  m.place(shift(b,0,0,-turn))
  roller(m,-1.24,15,near)
  if(!near)return
  pedestrianDoor(m,-5.75,15,.037,steel)
  for(const x of [-10.94,10.94])m.box(x,.089,15.056,.14,4.429,.14,trim)
  m.place(b)
  pedestrianDoor(m,9.26,11.723,.039,steel)
  for(const s of [-1,1]){
    m.box(0,4.412,s*11.953,30.878,.177,.147,trim)
    for(const x of [-14.58,14.58])m.box(x,.063,11.775*s,.121,4.475,.156,trim)
  }
  for(const x of [6.91,-.17,-7.78])m.box(x,.418,11.752,.098,4.019,.118,0xb0b6b5)
}

function shopGround({patch,area}){
  // The light loading pads end together against the dirt yard.
  for(const x of bays)area(x,14.648,5.031,6.069,0,0xd8cebb,surface.stone,.001)
  area(-16.68,-2.742,3.579,11.461,0,0xddd5c5,surface.stone,.002)
  area(9.26,12.246,1.518,1.291,0,stone,surface.stone,.002)
  const gravel=p=>patch(p,-.014,0xb0aba3,surface.gravel)
  gravel([[-15.12,11.52],[15.75,11.52],[17.65,27.36],[-15.51,30.1]])
  gravel([[-15.51,30.1],[17.65,27.36],[17.44,38.2],[-6.03,40.51]])
  gravel([[-6.03,40.51],[17.44,38.2],[12.83,50.74],[2.47,56.62]])
  gravel([[-15.12,11.52],[-15.51,30.1],[-24.21,19.14],[-26.32,6.99]])
  gravel([[-15.12,11.52],[-26.32,6.99],[-24.68,-5.26],[-15.12,-10.12]])
  gravel([[15.75,11.52],[34.23,3.96],[37.28,11.04],[17.65,27.36]])
}
const workshop={x:299.34,z:421.24,angle:2.53527,draw:workshopDraw,plan:shopGround}

// One hipped roof above two lower wings. A shallow red roof extends
// across the back and the long western eave shelters the side drive.
const brown=0x725c53,light=0xddd2bf
function homeDraw(m,b,near){
  m.place(b)
  if(!near){
    m.box(2.93,-.05,0,12.42,.43,11.83,stone,concrete)
    m.box(2.93,.38,0,12.42,2.629,11.83,light)
    m.box(-6.218,-.048,-1.49,5.885,2.859,8.772,0xd2c4af)
    hip(m,2.93,2.648,12.968,7.059,3.16,1.837,brown,shingle,trim)
    hip(m,-6.275,-1.546,6.351,9.451,2.945,1.228,0x715f57,shingle,trim)
    hip(m,11.02,-1.582,4.201,8.817,2.88,.728,brown,shingle,trim)
    const y=z=>3.31+z*.045
    const roof=(l,r,a,d,h,col,skin=0)=>m.face([l,y(a)+h,a],[r,y(a)+h,a],[r,y(d)+h,d],[l,y(d)+h,d],skin,col)
    shedRoof(m,-3.51,9.446,.76,-6.184,y(.76),y(-6.184),shingle,0x987a6c,trim)
    roof(3.742,7.547,-1.675,-4.219,.023,steel)
    for(let i=0;i<4;i++)roof(3.788,7.506,-1.71-i*.62,-2.269-i*.62,.04,0xa9a9a4,metal)
    for(const s of [-1,1]){
      const x=s>0?9.149:-3.278,a=s>0?.74:-6.047,d=s>0?-6.047:.74
      m.face([x,2.93,a],[x,2.93,d],[x,y(d),d],[x,y(a),a],0,light)
    }
    m.box(2.978,2.919,-3.08,12.924,.094,6.182,trim,0,0,true)
    m.box(2.97,2.918,-6.068,12.929,.142,.286,trim)
    m.box(3.412,2.593,-6.914,12.027,.194,2.239,0xb35c46,0,metal,true)
    for(const x of [-2.34,8.99])m.box(x,0,-7.781,.153,2.6,.153,trim)
    for(const z of [2.512,-1.568,-5.621])m.box(12.82,0,z,.156,2.734,.156,trim)
    return
  }
  pedestrianDoor(m,3.228,5.924,.274,0x4c6062)
  m.box(3.228,.003,6.331,1.883,.268,.863,stone,concrete,concrete)
  m.box(3.228,.003,6.92,2.026,.139,.338,stone,concrete,concrete)
  for(const x of [-.839,7.153])panes(m,x,.873,5.935,1.873,1.384,2,trim,2)
  panes(m,-6.219,.816,2.918,2.299,1.349,2,trim,2)
  for(const s of [-1,1]){
    m.place(shift(b,0,0,s*turn))
    for(const x of s>0?[-1.44,3.54]:[-3.517,1.141])panes(m,x,.858,9.172,1.454,1.291,2,trim,2)
  }
  m.place(shift(b,0,0,Math.PI))
  pedestrianDoor(m,-4.17,5.926,.219,0x775b4c)
  m.box(-4.17,0,6.375,1.431,.215,.996,stone,concrete,concrete)
  for(const x of [-7.462,-.335,6.443])panes(m,x,.866,5.927,1.812,1.209,2,trim,2)
  m.place(b)
}
function spur({patch,area,walk}){
  const drive=points=>patch(points,-.008,0x99958f,surface.old)
  // The end of the mapped drive forks around the lawn.
  drive([[-3.47,20.21],[-.46,22.18],[5.45,22.41],[4.14,18.45]])
  drive([[4.14,18.45],[5.45,22.41],[10.32,17.5],[7.096,15.91]])
  drive([[7.096,15.91],[10.32,17.5],[11.18,9.91],[7.876,9.22]])
  drive([[7.876,9.22],[11.18,9.91],[12.847,4.58],[9.276,4.58]])
  area(10.978,-2.285,3.827,13.797,0,0x98958c,surface.old,-.008)
  drive([[9.065,-8.998],[12.89,-8.998],[11.472,-14.271],[4.26,-14.172]])
  drive([[-.46,22.18],[-3.47,20.21],[-12.206,7.148],[-8.913,6.621]])
  drive([[-8.913,6.621],[-12.206,7.148],[-13.39,.108],[-10.09,-.123]])
  drive([[-10.09,-.123],[-13.39,.108],[-15.967,-8.22],[-12.62,-9.44]])
  drive([[-12.62,-9.44],[-15.967,-8.22],[-16.768,-12.48],[-12.863,-12.863]])
  drive([[-16.768,-12.48],[-16.816,-9.801],[-6.263,-9.867],[-6.491,-13.607]])
  drive([[-6.491,-13.607],[-6.263,-9.867],[5.08,-10.983],[5.324,-14.149]])
  walk(4.17,-9.12,1.076,5.159)
  walk(5.826,7.701,6.26,1.062)
  walk(3.228,7.173,1.074,1.076)
}
const house={x:244.05,z:414,angle:-1.98221,rotation:-turn,draw:homeDraw,plan:spur,
  collide(solid,post){
    for(const x of [-2.34,8.99])post(x,-7.781,.11)
    for(const z of [2.512,-1.568,-5.621])post(12.82,z,.11)
  }}

const detached={x:233.7,z:436.67,angle:-1.97598,rotation:-turn,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.042,0,8.86,2.529,7.929,0xd6c6b1)
      gable(m,0,0,9.371,8.465,2.441,1.147,0x765e54,light,trim,0,shingle)
      return
    }
    pedestrianDoor(m,-1.67,3.99,.096,0x76594c)
    panes(m,1.635,.866,3.984,1.443,1.012,2,trim)
    m.box(-1.67,.003,4.385,1.56,.092,.871,stone,concrete,concrete)
    for(const x of [-4.404,4.404])m.box(x,.079,3.973,.138,2.336,.122,trim)
  }}

export const collegeNorth=[workshop,house,detached]
