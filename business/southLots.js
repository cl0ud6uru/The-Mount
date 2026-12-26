// North Bardstown. The survey frame points towards the road. Its negative
// X side has the narrow drive leading to the detached rear garage.
import {concrete,glass,hip,iron,panel,shift,shrub,turn,white} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'
import {southTan} from './southTan.js'
import {southGarage} from './southGarage.js'

const stone=0xb7ae9e,board=0xe2ddd2,edge=0xf5f3e9,slate=0x535b61,doors=0x475b57
const columns=[-4.129,-1.158,2.16,4.605]
const bushes=[[-4.019,10.047,.55,.665],[4.325,10.078,.564,.633],[-5.79,6.51,.442,.68],
  [-5.83,-5.883,.485,.62],[-3.492,-10.322,.516,.793],[4.086,-9.427,.645,.824]]

function windowBay(m,near,x,y,w,h,n=1,shutters=false){
  const span=(w-.083)/n
  if(!near){
    panel(m,x,y,.011,w,h,0,edge)
    for(let i=0;i<n;i++)panel(m,x+(i+.5-n*.5)*span,y+.07,.018,span-.071,h-.133,glass)
    if(shutters)for(const s of [-1,1])panel(m,x+s*(w/2+.201),y,.019,.334,h,finish.shutter,slate)
    return
  }
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n*.5)*span
    panel(m,u,y+h*.542,.021,span-.074,h*.393,finish.blinds,0xc1c0b7)
    panel(m,u,y+.071,.028,.027,h*.491,0,white)
  }
  m.box(x,y-.048,.054,w+.136,.084,.183,stone,concrete)
  m.box(x,y+h-.044,.047,w+.111,.102,.146,white)
  m.box(x,y+h*.498,.032,w-.061,.046,.053,edge)
  for(const s of [-1,1])m.box(x+s*(w/2-.022),y,.042,.066,h,.077,edge)
}

function entry(m,near,x,y,width,paint){
  if(!near){
    m.box(x,y,.043,width,2.209,.118,edge)
    panel(m,x,y+.03,.113,width-.178,2.081,finish.door,paint)
    panel(m,x,y+1.096,.12,width-.342,.834,glass)
    return
  }
  for(const s of [-1,1])panel(m,x+s*.105,y+1.096,.13,.027,.834,0,paint)
  panel(m,x,y+1.479,.132,width-.342,.04,0,paint)
  m.box(x+.339,y+.865,.161,.062,.177,.069,0xbe9564)
  m.box(x,y,.195,width+.05,.027,.181,stone)
  m.box(x-width*.723,y+1.53,.116,.164,.303,.178,iron)
  panel(m,x-width*.723,y+1.577,.212,.138,.189,0,0xf6e9bb)
}

function shell(m){
  // The two large roofs have different slopes. The small central hip sits
  // above the entrance and the dark rear projection covers the back step.
  m.box(.143,-.055,.147,9.981,.537,15.377,stone,concrete)
  m.box(.143,.482,.147,9.941,2.559,15.337,board,finish.siding)
  hip(m,.256,5.596,10.347,8.046,3.165,1.987,0x72777e,finish.hip,edge,finish.hipEnd)
  m.box(.395,3.593,5.508,5.319,1.134,4.513,board,finish.siding)
  hip(m,.395,4.972,5.906,5.65,4.758,.821,0x80858b,finish.hip,edge,finish.hipEnd)
  const a=-5.257,b=5.364,c=-7.978,d=1.794
  m.face([a,3.254,d],[b,3.254,d],[b,3.254,c],[a,3.254,c],finish.hip,0x93969b)
  m.box(.0535,2.996,-3.092,10.621,.254,9.772,white,0,0,true)
  m.box(-.87,-.046,-8.868,3.776,2.636,2.743,board,finish.siding)
  m.face([-3.019,2.932,-7.722],[1.279,2.932,-7.722],[1.279,2.6,-10.964],[-3.019,2.6,-10.964],finish.shingle,slate)
  m.box(-.87,2.471,-9.311,4.298,.118,3.306,white,0,0,true)
  for(const s of [-1,1]){
    const x=-.87+s*2.149,a=s>0?-7.722:-10.964,b=s>0?-10.964:-7.722
    m.face([x,2.582,a],[x,2.582,b],[x,s>0?2.6:2.932,b],[x,s>0?2.932:2.6,a],0,edge)
  }
  m.box(.239,-.041,8.54,9.357,.466,1.832,0xa99e91,concrete)
  m.box(.239,.425,8.575,9.429,.083,1.89,stone,concrete,concrete)
  for(const u of columns){
    m.box(u,.509,9.149,.419,.684,.419,0x9b6953,finish.pier)
    m.box(u,1.193,9.149,.472,.099,.472,stone)
    m.box(u,1.292,9.149,.196,1.716,.196,edge)
  }
  m.box(.496,-.018,9.701,1.796,.355,.371,stone,concrete,concrete)
  m.box(.496,-.019,10.079,1.821,.186,.385,stone,concrete,concrete)
  m.box(-5.102,-.045,1.44,.758,.203,1.494,stone,concrete)
  m.box(-5.574,-.032,1.44,.203,.112,1.515,stone,concrete)
  for(const [x,z,r,h] of bushes)shrub(m,x,z,r,h)
}

function details(m,b){
  for(const u of columns){
    m.box(u,2.879,9.149,.285,.112,.285,edge)
    m.box(u,1.293,9.149,.264,.076,.264,white)
  }
  for(const [x,width] of [[-2.643,2.58],[3.378,2.054]]){
    for(const y of [.635,1.272])m.box(x,y,9.149,width,.054,.079,white)
    for(let i=0;i<11;i++)m.box(x+(i-5)*width/11,.689,9.149,.031,.583,.033,edge)
  }
  for(const x of [-.231,1.223]){
    m.box(x,.112,10.119,.051,.934,.051,slate)
    m.box(x,.511,9.246,.053,.831,.053,slate)
    m.place(shift(b,x,9.684,turn))
    m.face([-.473,.997,.022],[.473,1.318,.022],[.473,1.384,.022],[-.473,1.063,.022],0,slate)
    m.face([.473,1.318,-.022],[-.473,.997,-.022],[-.473,1.063,-.022],[.473,1.384,-.022],0,slate)
    m.face([-.473,1.063,.022],[.473,1.384,.022],[.473,1.384,-.022],[-.473,1.063,-.022],0,slate)
    m.place(b)
  }
  // Scattered low vents on the pale rear roof.
  for(const [x,z] of [[3.81,.79],[-.77,1.33],[-3.39,1.12],[-4.29,-2.3]]){
    m.box(x,3.247,z,.162,.228,.165,slate)
    m.box(x,3.475,z,.223,.042,.226,0xa09f9d)
  }
  m.box(-.04,3.248,-1.82,.655,.071,.664,slate)
  m.box(-.04,3.319,-1.82,.579,.086,.588,0xb9c1bc)
  for(const x of [-4.89,5.169]){
    m.box(x,.02,-7.606,.091,3.047,.086,edge)
    m.box(x,.05,-7.714,.099,.079,.212,white)
  }
  // Low panels at the back of the planted yard end before the garage.
  for(let i=0;i<9;i++){
    const x=-2.057+i*1.569
    m.box(x,-.032,-30.394,.108,1.558,.113,0x74604b)
    if(i<8)m.box(x+.785,.044,-30.394,1.473,1.353,.074,0x978371,finish.panel)
  }
}

const gray={
  x:492.44,z:330.89,angle:2.60359,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else shell(m)
    m.place(shift(b,0,7.8155))
    entry(m,near,.496,.509,1.16,doors)
    for(const x of [-2.432,3.314])windowBay(m,near,x,1.062,1.924,1.498,2)
    m.place(shift(b,0,7.7645))
    for(const x of [-.878,.393,1.664])windowBay(m,near,x,4.066,.99,.536)
    m.place(shift(b,-4.8275,0,-turn))
    for(const x of [-5.334,-2.665,5.517])windowBay(m,near,x,1.046,1.224,1.481)
    entry(m,near,1.44,.158,1.088,slate)
    m.place(shift(b,5.1135,0,turn))
    for(const x of [-5.18,-1.846,1.646,5.274])windowBay(m,near,x,1.057,1.393,1.487,1,true)
    m.place(shift(b,0,-7.5215,Math.PI))
    for(const x of [3.753,-3.151])windowBay(m,near,x,1.196,1.12,1.326)
    m.place(shift(b,0,-10.2395,Math.PI))
    entry(m,near,.894,.069,1.036,doors)
    windowBay(m,near,-.491,1.036,.88,1.04)
    m.place(b)
  },
  collide(solid,post){
    solid(.143,.147,9.981,15.377)
    solid(-.87,-8.868,3.776,2.743)
    for(const u of columns)solid(u,9.149,.419,.419)
    for(const x of [-.231,1.223])solid(x,9.684,.054,.926)
    solid(-2.643,9.149,2.58,.079)
    solid(3.378,9.149,2.054,.079)
    for(const [x,z,r] of bushes)post(x,z,r*.69)
    solid(4.219,-30.394,12.659,.102)
  },
  plan({patch,area}){
    const drive=(pts,color=0x474749,h=-.007)=>patch(pts,h,color,surface.road)
    drive([[-13.71,18.43],[-9.91,18.15],[-9.56,2.59],[-13.087,2.59]])
    drive([[-13.087,2.59],[-9.56,2.59],[-9.17,-2.62],[-12.813,-2.62]])
    drive([[-12.813,-2.62],[-9.17,-2.62],[-7.03,-7.76],[-12.53,-7.76]])
    drive([[-12.53,-7.76],[-7.03,-7.76],[-4.04,-11.376],[-12.401,-11.376]])
    drive([[-12.401,-11.376],[-4.04,-11.376],[-4.349,-17.791],[-12.84,-18.19]])
    drive([[-13.71,18.43],[-14.261,23.29],[-9.352,22.789],[-9.91,18.15]],0x535256,.006)
    area(.512,14.207,1.102,8.035,0,0xb5afa3,surface.stone,.012)
    area(-7.776,1.456,4.237,1.025,0,0xbdb8af,surface.stone,.009)
    area(-2.624,-11.526,3.857,2.931,0,0xb2a690,surface.gravel,.003)
    for(let i=0;i<5;i++)area(.512,11.043+i*1.48,1.098,.023,0,0x89867b,surface.stone,.014)
    for(let i=0;i<3;i++)area(-6.655-i*1.051,1.457,.027,1.018,0,0x908b81,surface.stone,.013)
  }
}

// The adjoining open bay is reached from the eastern drive.
const garage={...southGarage,plan({area,patch}){
  area(-7.22,.91,6.62,7.82,0,0xa99b86,surface.gravel,.007)
  patch([[-10.33,4.813],[-3.91,4.813],[-4.2,6.389],[-6.9,6.928]],.006,0x575558,surface.old)
}}
export const southLots=[gray,garage,southTan]
