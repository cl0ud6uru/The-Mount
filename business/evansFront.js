// Three Evans Lane frontages. The state orthophoto places the lanes, the
// obliques show the elevations, and the 2023 returns locate each ridge.
import {turn,shift,panel,panes,gable,shedRoof,metal,concrete,white,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const bone=0xf4f2e9,putty=0xc1b8ad,coal=0x393838,stone=0xbab2a5
const sand=0xe1d3bd,cocoa=0x71594c,red=0x783c36,smoke=0xb2b6bb,sage=0x879781
const {siding,shingle,shutter}=finish

function windowBay(m,x,z,w,n=1,paint=0,y=.972,h=1.366){
  panes(m,x,y,z+.024,w,h,n,bone,2,87)
  for(let i=0;i<n;i++)panel(m,x+(i+.5-n/2)*w/n,y+h*.51,z+.084,.024,h*.49-.068,0,bone)
  if(paint)for(const s of [-1,1])m.box(x+s*(w/2+.182),y,z+.023,.306,h,.079,paint,shutter)
}
function entry(m,x,z,y,color){
  m.box(x,y,z,1.148,2.171,.099,bone)
  m.box(x,y+.025,z+.058,.997,2.073,.061,color,finish.door)
  panel(m,x,y+1.075,z+.095,.723,.853,0,bone)
  for(const k of [-1,1])panel(m,x+k*.163,y+1.135,z+.098,.294,.729,87)
  panel(m,x,y+1.481,z+.102,.661,.028,0,bone)
  m.box(x+.406,y+.948,z+.115,.067,.134,.102,0xb3a178)
  m.box(x,y+.005,z+.342,.866,.019,.424,0x554b40)
  m.box(x-.729,y+1.476,z+.044,.16,.333,.159,coal)
  m.box(x-.729,y+1.536,z+.085,.168,.179,.148,0xeee4ce)
}
function landing(m,x,z,w,d,h){
  m.box(x,-.043,z+d/2,w,h+.043,d,stone,concrete,concrete)
  m.box(x,-.037,z+d+.157,w+.126,h*.5+.037,.322,putty,concrete,concrete)
}
function stoop(m,x,z,d){
  landing(m,x,z,1.71,d,.303)
  for(const s of [-1,1]){
    const u=x+s*.742
    m.box(u,.301,z+d-.112,.117,2.192,.117,bone)
    m.box(u,.282,z+d-.112,.183,.23,.183,white)
    m.box(u,2.314,z+d-.112,.19,.142,.19,white)
  }
  gable(m,x,z+(d-.205)*.5,1.956,d+.503,2.433,.36,cocoa,sand,bone,siding,metal)
}
function walls(m,x,z,w,d,h,paint){
  m.box(x,-.047,z,w+.048,.344,d+.048,stone,concrete)
  m.box(x,.292,z,w,h-.203,d,paint,siding)
}
function drain(m,x,z,h){
  m.box(x,.121,z,.081,h-.127,.083,white)
  m.box(x,.052,z+.118,.101,.103,.312,white)
}
function stack(m,x,y,z,r=.144){
  m.box(x,y-.219,z,r,.627,r,0x93918b)
  m.box(x,y+.353,z,r+.061,.071,r+.062,0xc1beb3)
}
function bed(m,left,right,z){
  const w=right-left
  m.box((left+right)*.5,-.012,z,w,.039,.79,0x725846)
  m.box((left+right)*.5,.004,z+.413,w+.088,.084,.081,0xb3a48b)
  for(const x of [left,right])m.box(x,.004,z,.076,.085,.801,putty)
}

// First house. The brown metal roof continues down over the rear return.
// The two small gables face the street and the blacktop respectively.
function brown(m,b,near){
  m.place(b)
  if(!near){
    walls(m,-.267,1.937,9.176,9.388,2.812,sand)
    m.place(shift(b,-.267,1.937,turn))
    gable(m,0,0,10.044,9.698,2.812,1.556,cocoa,sand,bone,siding,metal)
    m.place(b)
    walls(m,-.929,-4.015,5.904,2.54,2.021,sand)
    shedRoof(m,-4.092,2.247,-2.318,-5.576,3.142,2.103,metal,cocoa,bone)
    for(const s of [-1,1]){
      const x=-.929+s*2.952,a=[x,2.081,-2.745],v=[x,2.081,-5.285],c=[x,2.935,-2.745]
      m.face(s>0?a:v,s>0?v:a,c,null,siding,sand)
    }
    stoop(m,-.213,6.623,1.204)
    m.place(shift(b,-4.855,1.443,-turn))
    stoop(m,0,0,1.093)
    m.place(b)
    return
  }
  windowBay(m,-2.742,6.631,2.144,3,red,.884,1.537)
  windowBay(m,2.305,6.631,1.452,2,red)
  entry(m,-.213,6.665,.303,white)
  for(const x of [-4.722,4.187])drain(m,x,6.717,2.815)
  m.box(-.267,2.777,6.958,9.71,.097,.106,white)
  for(const [l,r] of [[-4.684,-1.375],[.932,4.207]])bed(m,l,r,7.074)
  for(const x of [-4.15,-1.697,1.452,3.697])shrub(m,x,7.036,.242,.382)
  m.place(shift(b,4.321,1.937,turn))
  for(const x of [-2.891,2.802])windowBay(m,x,0,.894,1,red)
  m.place(shift(b,-4.855,1.443,-turn))
  entry(m,0,.023,.303,bone)
  for(const x of [-2.722,2.796])windowBay(m,x,0,.746,1,0,1.136,1.151)
  m.place(shift(b,-.929,-5.285,Math.PI))
  windowBay(m,-1.194,.026,1.163,2,0,.802,.978)
  m.place(b)
  stack(m,.167,4.072,.857)
  stack(m,-.297,4.208,1.069,.101)
}

function silver(m,b,near){
  m.place(b)
  if(!near){
    walls(m,-.153,1.022,9.296,9.749,2.603,0xffffff)
    m.place(shift(b,-.153,1.022,turn))
    gable(m,0,0,10.354,9.821,2.603,2.275,smoke,0xffffff,bone,siding,shingle)
    m.place(b)
    landing(m,-.522,5.891,1.782,1.018,.331)
    m.place(shift(b,-.232,-3.852,Math.PI))
    landing(m,0,0,1.617,.841,.312)
    m.place(b)
    return
  }
  windowBay(m,-3.036,5.897,1.256,1,0,1.015,1.233)
  windowBay(m,2.106,5.897,1.933,2,0,.889,1.482)
  entry(m,-.522,5.93,.331,bone)
  for(const x of [-4.708,4.408])drain(m,x,5.988,2.588)
  m.box(-.153,2.577,6.198,9.862,.113,.097,bone)
  for(const [l,r] of [[-4.693,-1.633],[.626,4.323]])bed(m,l,r,6.329)
  for(const x of [-3.992,1.126,3.876])shrub(m,x,6.344,.324,.409)
  for(const s of [-1,1]){
    m.place(shift(b,-.153+s*4.648,1.022,s*turn))
    for(const x of [-3.118,2.776])windowBay(m,x,0,.899,1,0,1.028,1.226)
    m.box(.036,3.03,.129,.458,.294,.075,bone,5)
    if(s>0){
      m.box(.644,.991,.091,.34,.412,.189,0xafaaa4)
      m.box(.644,.027,.119,.044,1.021,.069,0x9b9995)
    }
  }
  m.place(shift(b,-.232,-3.852,Math.PI))
  entry(m,0,.028,.312,bone)
  for(const x of [-2.591,2.695])windowBay(m,x,0,1.108,1,0,1.197,1.068)
  m.place(b)
  stack(m,1.982,4.557,2.037,.19)
  stack(m,-1.606,4.574,.162,.117)
}

// The rear gable intersects the hip. Share both valleys so the dark
// shingles close at the apex instead of exposing either attic.
function wings(m){
  const y=2.617,p=[-1.24,4.064,1.654],q=[.479,4.064,1.654]
  const a=[-6.624,y,6.291],b=[5.624,y,6.291],c=[5.624,y,-3.166],d=[-6.624,y,-3.166]
  const L=[-4.18,y,-3.166],R=[2.722,y,-3.166],t=[-.728,3.767,-2.677]
  const u=[-4.18,y,-7.339],v=[2.722,y,-7.339],T=[-.728,3.767,-7.339]
  for(const [A,B,C,D] of [[a,b,q,p],[b,c,q],[c,R,t,q],[q,t,p],[t,L,d,p],[d,a,p],[L,t,T,u],[R,v,T,t]])
    m.face(A,B,C,D,finish.hip,0x777979)
  m.box(-.5,y-.156,1.562,12.248,.157,9.457,bone,0,0,true)
  m.box(-.729,y-.151,-5.248,6.901,.153,4.185,bone,0,0,true)
  m.face([2.579,y-.036,-7.203],[-4.039,y-.036,-7.203],[-.728,3.694,-7.203],null,siding,sage)
  for(const [A,B] of [[v,T],[T,u]])m.face([A[0],A[1]-.089,A[2]],[B[0],B[1]-.089,B[2]],B,A,0,white)
}
function green(m,b,near){
  m.place(b)
  if(!near){
    walls(m,-.5,1.568,11.644,8.86,2.481,sage)
    walls(m,-.73,-4.951,6.328,4.208,2.48,sage)
    wings(m)
    landing(m,-.796,5.973,2.016,.986,.267)
    m.place(shift(b,-6.322,.691,-turn))
    landing(m,0,0,1.463,.766,.254)
    m.place(b)
    return
  }
  entry(m,-.796,6.021,.267,bone)
  windowBay(m,-4.075,5.998,1.922,2,0,.912,1.302)
  windowBay(m,2.408,5.998,2.361,3,0,.853,1.411)
  for(const x of [-6.219,5.156])drain(m,x,6.078,2.491)
  for(const [l,r] of [[-6.132,-2.156],[.517,5.04]])bed(m,l,r,6.486)
  for(const x of [-5.49,-3.514,1.417,4.495])shrub(m,x,6.609,.428,.686)
  m.place(shift(b,-6.322,.691,-turn))
  entry(m,0,.023,.254,0xfaf6e9)
  for(const x of [-2.123,2.28])windowBay(m,x,0,.978,1,0,1.149,1.119)
  m.place(shift(b,5.322,1.567,turn))
  for(const x of [-2.627,.12,2.893])windowBay(m,x,0,1.129,1,0,1.064,1.165)
  m.place(shift(b,-.73,-7.055,Math.PI))
  windowBay(m,-.22,0,1.621,2,0,.923,1.218)
  m.place(b)
  for(const [x,y,z] of [[-3.91,3.194,1.659],[-2.37,3.607,1.602],[.003,3.746,.916],[1.927,3.442,1.637],[3.263,3.06,1.692]])
    m.box(x,y,z,.33,.21,.299,coal)
  stack(m,1.346,3.681,1.724,.121)
}

// Sections run from the matching garage apron to the Evans Lane gutter.
function drive(patch,sections,tint,skin){
  for(let i=1;i<sections.length;i++){
    const [a,l,r]=sections[i-1],[z,L,R]=sections[i]
    patch([[l,a],[r,a],[R,z],[L,z]],-.009,tint,skin)
  }
}

export const evansFront=[{
  x:115.38,z:-118.3,angle:1.04138,rotation:.97-1.04138,open:true,draw:brown,
  collide(solid,post){
    solid(-.267,1.937,9.176,9.388)
    solid(-.929,-4.015,5.904,2.54)
    for(const s of [-1,1]){
      post(-.213+s*.742,7.715,.076)
      post(-5.836,1.443+s*.742,.076)
    }
  },
  plan({patch,walk,tree}){
    drive(patch,[[-7.96,-9.66,-5.04],[-4.19,-9.29,-4.918],[-1.17,-8.738,-4.871],
      [3.023,-8.965,-4.854],[6.132,-9.113,-4.363],[10.772,-8.307,-4.863],
      [15.582,-8.265,-5.155],[19.39,-7.943,-4.673],[22.649,-8.649,-3.361],
      [24.918,-8.899,-3.071]],0x555354,surface.old)
    walk(-5.632,1.443,1.535,2.056)
    tree(-2.32,16.45,7.05,0)
  }
},{
  x:125.05,z:-131.4,angle:1.08905,rotation:.97-1.08905,open:true,draw:silver,
  collide(solid){solid(-.153,1.022,9.296,9.749)},
  plan({patch,walk,tree}){
    drive(patch,[[-6.26,-9.28,-5.78],[-3.736,-8.863,-5.78],[.34,-8.686,-5.797],
      [5.963,-9.375,-5.876],[9.017,-8.703,-5.978],[14.52,-7.467,-4.587],
      [18.052,-6.902,-3.968],[22.224,-7.112,-2.742],[24.379,-7.47,-2.529]],0x89847e,surface.old)
    walk(-5.307,1.384,1.154,10.629)
    tree(5.74,16.69,15.86,0,.9)
    walk(-3.211,6.998,5.281,.882)
    walk(-3.111,-4.513,5.703,.991)
  }
},{
  x:134.46,z:-144.32,angle:.94383,rotation:.97-.94383,open:true,draw:green,
  collide(solid){
    solid(-.5,1.568,11.644,8.86)
    solid(-.73,-4.951,6.328,4.208)
  },
  plan({patch,area,walk}){
    drive(patch,[[-6.36,-9.48,-5.83],[-3.816,-9.598,-6.616],[.993,-9.682,-6.511],
      [4.423,-9.218,-6.384],[8.567,-8.856,-5.338],[13.18,-8.078,-4.659],
      [18.121,-6.95,-3.841],[20.856,-6.921,-3.003],[23.873,-7.386,-2.24]],0xc2b9a7,surface.stone)
    walk(-6.864,.691,1.22,1.573)
    walk(-3.452,7.219,6.598,.985)
    for(const [x,z,w] of [[-7.947,-2.262,2.869],[-7.873,1.852,2.944],[-7.691,5.853,3.031],
      [-6.875,9.948,3.463],[-6.21,14.206,3.367],[-5.427,18.297,3.07]])
      area(x,z,w,.027,0,0xa69c8f,surface.stone,-.005)
  }
}]
