// Evans Lane at the bend. The smallest footprint is the detached garage
// at the end of the loop drive. All dimensions are in the site's local frame.
import {turn,shift,white,brick,glass,concrete,shingle,courses,hip,gable,shedRoof,rail,shrub} from './kit.js'
import {surface} from '../pavement.js'
import {shell,windowBay,stoop,door,chimney,grille,bay,gutter} from './lloydKit.js'

const slate=0x44484f,clay=0xa86351,wood=0x99795e,cream=0xe4dfd3,drive=0xc6bcaa
const left=-5.71,right=6.64,front=4.83,rear=-4.21

// A steep front pitch with a much shallower rear pitch above the upper floor.
function capeRoof(m,b){
  m.place(b)
  m.box(.465,-.049,.31,12.394,.36,9.07,0x9d9383,concrete)
  courses(m,.465,.3,front,12.35,2.91,clay)
  m.place(shift(b,.465,rear,Math.PI))
  courses(m,0,.3,0,12.35,2.74,clay)
  m.box(0,3.04,-.061,12.346,2.772,.121,cream,16)
  for(const s of [-1,1]){
    m.place(shift(b,s<0?left:right,0,s*turn))
    courses(m,-s*.31,.3,0,9.04,2.91,clay)
    const a=[-s*front,3.21,0],c=[-s*rear,3.21,0],p=[-s*.26,7.72,0],q=[-s*rear,5.81,0]
    if(s>0)m.face(a,c,q,p,brick,clay)
    else m.face(c,a,p,q,brick,clay)
  }
  m.place(b)
  shedRoof(m,-5.96,6.89,5.2,.26,2.91,7.78,shingle,slate,white)
  shedRoof(m,-5.96,6.89,.26,-4.57,7.78,5.71,shingle,0x51545a,white)
  m.box(.465,2.785,5.018,12.84,.128,.37,white,0,0,true)
  m.box(.465,5.586,-4.39,12.84,.128,.367,white,0,0,true)
  m.place(shift(b,-5.882,.203,-turn))
  m.box(0,-.04,0,1.374,4.745,.626,clay,brick)
  chimney(m,0,0,4.695,7.915,0x955241)
  m.place(b)
  for(const [x,z,w] of [[1.43,-.97,1.14],[-2.3,-2.84,.732]]){
    const pane=(u,v,y)=>[x+u,7.78+(z+v-.26)*3/7+y,z+v]
    for(const [r,d,h,t,c] of [[w/2,.413,.037,0,0xbabcb8],[w/2-.064,.346,.056,glass,0x7c858a]])
      m.face(pane(-r,d,h),pane(r,d,h),pane(r,-d,h),pane(-r,-d,h),t,c)
  }
}

function cape(m,b,near){
  m.place(b)
  if(!near){
    capeRoof(m,b)
    stoop(m,-.61,front,2.475,1.844,.294)
    m.box(-2.616,-.044,-6.428,4.856,.452,4.453,wood,72,72)
    for(let i=0;i<2;i++)m.box(-.024+i*.316,-.045,-7.47,.325,.319-i*.129,1.498,wood,72)
  }else{
    for(const x of [-5.55,6.482])gutter(m,x,front,2.884)
    for(const x of [-5.18,-3.882,-2.59,1.306,2.578,3.906,5.26])shrub(m,x,5.623,.612,.852+.152*Math.sin(x))
    rail(m,-2.616,.408,-8.553,4.723,.922,wood,.318)
    m.place(shift(b,-4.949,-6.425,turn))
    rail(m,0,.408,0,4.188,.922,wood,.321)
    m.place(shift(b,-.272,-5.422,turn))
    rail(m,0,.408,0,2.257,.922,wood,.312)
    m.place(b)
  }
  for(const x of [-3.941,-.275,3.595]){
    if(!near){
      m.box(x,3.654,3.051,1.625,2.185,2.058,cream,16)
      gable(m,x,2.709,1.978,3.08,5.826,.732,slate,white,white,16)
    }
    windowBay(m,near,x,4.08,.954,0,4.313,1.343)
  }
  door(m,near,-.61,front,0x354344,.294)
  for(const x of [-3.936,2.187,4.977])windowBay(m,near,x,front,1.067,0x303d3c,.903,1.526)
  m.place(shift(b,right,0,turn))
  if(!near)stoop(m,.824,0,1.561,.796,.217)
  door(m,near,.824,0,0xe8e6dd,.217)
  for(const x of [-2.492,2.907])windowBay(m,near,x,0,.956,0,1.016,1.3)
  for(const x of [-.847,1.297])windowBay(m,near,x,0,.934,0,4.04,1.417)
  m.place(shift(b,left,0,-turn))
  for(const x of [-2.26,2.343])windowBay(m,near,x,0,.911,0,1.05,1.303)
  m.place(shift(b,0,rear,Math.PI))
  door(m,near,1.935,0,0xe8e2d8,.408)
  for(const x of [-4.736,-2.304,4.069])windowBay(m,near,x,0,1.2)
  for(const x of [-4.768,-1.447,1.825,4.005])windowBay(m,near,x,0,1.018,0,3.788,1.427)
}

function garage(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.107,-.314,7.205,7.972,2.432,4.18,cream,16,0x4c4f56)
    m.box(.107,2.266,3.729,7.365,.124,.141,white)
  }else for(const x of [-3.346,3.533])gutter(m,x,3.672,2.4)
  bay(m,near,.107,3.672,5.765,2.021,0xe4e2db)
  m.place(shift(b,-3.4955,0,-turn))
  door(m,near,2.195,0,0x615d51,.066,false)
  windowBay(m,near,-1.613,0,1.285,0,1.125,.847)
  if(near)grille(m,-.314,3.012,.082,1.017)
}

// A band of paired surveyed edges keeps both turns and the straight throat
// continuous, with the inside of the sweep clear of the roadside lamp.
function ribbon(patch,points,tint,finish){
  for(let i=1;i<points.length;i++){
    const [x,z,u,v]=points[i-1],[a,b,c,d]=points[i]
    patch([[x,z],[u,v],[c,d],[a,b]],-.013,tint,finish)
  }
}
function loop({area,patch}){
  const tar=0x616368
  ribbon(patch,[
    [-8.55,24.631,-4.61,24.67],[-8.89,22.82,-5.03,22.769],[-8.87,21.489,-5.135,21.11],
    [-8.543,19.843,-4.935,19.62],[-8.107,18.79,-4.52,18.347],[-7.497,17.52,-3.787,17.48],
    [-6.778,16.214,-2.796,16.762],[-5.83,15.08,-1.921,16.29],[-4.908,14.138,-.813,15.971],
    [-3.259,13.286,.201,15.874],[-.583,12.793,1.317,15.954],[1.042,12.764,2.492,16.187],
    [2.503,12.892,3.726,16.62],[5.302,14.261,6.054,17.731],[8.983,16.479,8.656,19.236],
    [11.676,18.116,11.021,21.101],[13.873,19.318,13.051,22.906],[14.9,19.1,14.9,24.814]
  ],tar,surface.old)
  ribbon(patch,[
    [14.9,24.814,19.26,24.857],[14.9,19.1,19.146,19.1],[14.395,15.159,18.996,15.16],
    [14.166,7.529,18.514,7.527],[13.332,1.974,18.143,1.752],[12.1,-1.066,17.35,-2.76],
    [9.7,-7.803,16.657,-7.803]
  ],tar,surface.old)
  area(-.61,9.764,1.334,6.34,0,drive,surface.stone,-.004)
  area(9.77,-.824,5.69,1.257,0,drive,surface.stone,-.004)
  area(2.807,-6.046,5.993,3.772,0,0xb9b09d,surface.stone,-.013)
}

// The low garage wing steps back twice from the taller front hip. Its
// vehicle opening faces across the lot, perpendicular to the front walk.
function ranch(m,b,near){
  const red=0xb67960,gray=0x73747a,paint=0x454744
  m.place(b)
  if(!near){
    shell(m,b,-8.795,-.58,11.09,7.46,2.708,4.125,red,brick,gray,'hip')
    shell(m,b,5.335,.585,17.93,8.43,2.758,4.546,red,brick,gray,'hip')
    shell(m,b,-2.122,-5.86,5.228,5.917,2.643,3.824,red,brick,0x7b7c7f,'hip')
    m.box(3.916,-.042,5.23,13.285,.361,1.201,0x978c7d,concrete)
    courses(m,3.916,.312,5.81,13.237,2.53,red)
    for(const s of [-1,1]){
      m.place(shift(b,3.916+s*6.6185,5.295,s*turn))
      courses(m,0,.312,0,1.03,2.53,red)
    }
    m.place(b)
    hip(m,3.916,2.051,13.895,8.195,2.93,2.132,gray,shingle)
    chimney(m,5.041,-1.016,3.063,5.635,0x99614e)
    stoop(m,-5.291,3.15,3.329,1.336,.257)
    shedRoof(m,-7.159,-3.446,4.637,2.331,2.577,3.085,shingle,gray,white)
    for(const x of [-6.794,-3.792]){
      m.box(x,.232,4.281,.176,2.364,.176,cream)
      m.box(x,.237,4.281,.294,.678,.294,red,brick)
    }
  }else{
    for(const [x,z,y] of [[-14.156,3.15,2.669],[-2.541,5.81,2.824],[10.392,5.81,2.824],[14.13,4.8,2.681]])gutter(m,x,z,y)
    for(const x of [-13.775,-12.283,-10.707,-9.224,-7.626])shrub(m,x,3.982,.663,.96+.111*Math.sin(x))
    for(const x of [-2.054,.295,2.279,4.488,6.479,8.383,10.06])shrub(m,x,6.47,.541,.782+.179*Math.cos(x))
    for(const x of [-6.794,-3.792])m.box(x,.891,4.281,.362,.075,.362,white)
  }
  door(m,near,-5.291,3.15,0x413929,.257,false)
  for(const x of [-6.225,-4.357])windowBay(m,near,x,3.15,.364,0,.758,1.52)
  for(const x of [-12.292,-9.285])windowBay(m,near,x,3.15,1.189,paint,.92,1.376)
  for(const x of [-.858,7.064,9.169])windowBay(m,near,x,5.81,1.03,paint,.916,1.435)
  windowBay(m,near,3.101,5.81,3.04,paint,.792,1.56)
  windowBay(m,near,12.454,4.8,1.634,paint,.916,1.435)
  m.place(shift(b,-14.34,0,-turn))
  bay(m,near,-.573,0,5.717,2.224,0xe0dbd2,true)
  m.place(shift(b,14.3,0,turn))
  for(const x of [-2.892,1.821])windowBay(m,near,x,0,1.301,0,1.014)
  m.place(shift(b,0,-3.63,Math.PI))
  for(const x of [-12.414,-9.364,-4.901,-1.985])windowBay(m,near,x,0,1.551)
  m.place(shift(b,0,-4.31,Math.PI))
  door(m,near,6.103,0,cream,.206)
  if(!near)stoop(m,6.103,0,1.768,1.117,.206)
  windowBay(m,near,10.622,0,1.876,0,1.129,1.016)
  m.place(shift(b,0,-8.8185,Math.PI))
  for(const x of [.942,3.303])windowBay(m,near,x,0,1.556)
}

export const evansArc=[
  {x:337.66,z:-338.83,angle:-2.17718,outline:[.465,.31,12.35,9.04],open:true,draw:cape,plan:loop,
    collide(solid){
      solid(.465,.31,12.35,9.04)
      solid(-5.882,.203,.626,1.374)
      solid(-2.616,-8.553,4.737,.067)
      solid(-4.949,-6.425,.067,4.194)
      solid(-.272,-5.422,.067,2.27)
    }},
  {x:339.7,z:-321.7,angle:-1.94929,rotation:-.22789,outline:[.107,-.314,7.205,7.972],open:true,draw:garage,
    collide(solid){solid(.107,-.314,7.205,7.972)},
    plan({area}){
      area(-4.139,2.765,1.294,3.148,0,drive,surface.stone,-.002)
      area(.107,3.867,7.212,.44,0,0x989183,surface.stone,-.005)
    }},
  {x:357.63,z:-365.53,angle:-2.14977,open:true,draw:ranch,
    collide(solid,post){
      solid(-8.795,-.58,11.09,7.46)
      solid(5.335,.585,17.93,8.43)
      solid(-2.122,-5.86,5.228,5.917)
      solid(3.916,5.295,13.237,1.03)
      for(const x of [-6.794,-3.792])post(x,4.281,.16)
    },
    plan({area,patch}){
      ribbon(patch,[
        [-24.131,24.816,-18.262,25.075],[-23.477,22.415,-18.697,22.59],
        [-23.11,16.135,-18.761,16.121],[-23.41,8.368,-18.978,8.368],
        [-23.6,6.378,-19.106,6.648],[-23.795,3.729,-17.88,3.552],
        [-23.961,2.729,-14.325,2.518],[-24.129,.721,-14.325,.921],
        [-24.075,-3.744,-14.325,-4.361],[-22.585,-7.156,-15.064,-5.351]
      ],drive,surface.stone)
      patch([[-19.401,6.747],[7.244,7.773],[7.231,9.215],[-19.481,8.205]],-.004,0xcebfac,surface.stone)
      area(-5.291,5.937,1.318,2.885,0,0xcebfac,surface.stone,-.001)
      for(const z of [7.961,12.102,16.243,20.384])area(-21.093,z,4.147,.028,0,0x9b978b,surface.paint,-.007)
    }}
]
