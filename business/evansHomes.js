import {turn,shift,gable,panel,courses,shrub,white} from './kit.js'
import {surface} from '../pavement.js'

// KyFromAbove Phase 3, north side of Snapp. The two roofs are almost
// parallel despite opposite choices of long axis in the footprint data.
const slate=0x565e60,ash=0xa3a5a2,cream=0xf4efe4,iron=0x354042,base=0xb3a798
const brick=24,clapboard=16,sash=87

function light(m,x,y,z,w,h,n=1,paint=0){
  m.box(x,y,z,w,h,.105,cream)
  const span=(w-.09)/n
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*span
    panel(m,u,y+.074,z+.055,span-.061,h-.148,sash)
    panel(m,u,y+h*.54,z+.059,span-.04,.043,0,cream)
    panel(m,u,y+h*.54,z+.062,.029,h*.46-.06,0,cream)
  }
  m.box(x,y-.053,z+.036,w+.112,.071,.17,white)
  if(paint)for(const side of [-1,1])m.box(x+side*(w/2+.19),y,z,.315,h,.064,paint,5)
}

function entry(m,x,z,y,color){
  m.box(x,y,z,1.21,2.25,.15,cream)
  panel(m,x,y+.031,z+.081,1.012,2.114,0,color)
  panel(m,x,y+1.15,z+.084,.73,.835,0,cream)
  for(let i=-1;i<2;i++)panel(m,x+i*.224,y+1.207,z+.088,.196,.716,sash)
  for(const s of [-1,1]){
    m.box(x+s*.198,y+.21,z+.082,.32,.761,.027,color)
    m.box(x+s*.198,y+.223,z+.097,.272,.713,.012,iron)
    m.box(x+s*.198,y+.248,z+.109,.238,.665,.011,color)
  }
  m.box(x+.412,y+.924,z+.121,.07,.123,.098,0xb8a06a)
  m.box(x-.826,y+1.48,z+.053,.172,.32,.202,iron)
  m.box(x-.826,y+1.535,z+.082,.19,.186,.198,0xffe2ae)
  m.box(x,y+.006,z+.282,.88,.021,.412,0x574439)
}

function casing(m,x,z,y){
  m.box(x,.24,z,.094,y-.24,.094,cream)
  m.box(x,.22,z,.162,.16,.162,white)
  m.box(x,y-.126,z,.177,.114,.177,white)
}

function body(m,b,x,z,w,d,eave,peak,skin,tint){
  m.place(b)
  m.box(x,-.048,z,w+.064,.346,d+.064,base,66)
  m.box(x,.296,z,w,eave-.201,d,0xffffff,skin)
  m.place(shift(b,x,z,turn))
  gable(m,0,0,d+.61,w+.55,eave,peak-eave-.132,tint,0xffffff,cream,clapboard)
  m.place(b)
}

function ends(m,b,x,z,w,d,h,skin){
  for(const s of [-1,1]){
    m.place(shift(b,x,z,s*turn))
    if(skin===brick)courses(m,0,.308,w/2+.009,d,h-.307,0xffffff,skin)
    for(const u of [-d*.29,d*.29]){
      if(skin===brick&&s>0&&u<0)entry(m,u,w/2+.033,.27,0x365355)
      else light(m,u,.996,w/2+.032,1.106,1.286)
    }
    m.box(0,h+.188,w/2+.13,.606,.372,.066,cream,5)
  }
  m.place(shift(b,x,z,Math.PI))
  if(skin===brick)courses(m,0,.308,d/2+.009,w,h-.307,0xffffff,skin)
  for(const u of [-.35,-.095,.17,.35])light(m,u*w,1.071,d/2+.032,1.121,1.18)
  m.place(b)
}

// The lower roof covers only the southeast corner, leaving the back of
// the east gable exposed. Both dormers intersect the front pitch.
function cape(m,b,near){
  m.place(b)
  if(!near){
    body(m,b,-1.4,0,12.1,10.54,2.95,5.47,brick,slate)
    for(const x of [-4.21,.97]){
      m.box(x,3.47,2.58,1.56,1.52,1.69,0xffffff,clapboard)
      gable(m,x,2.16,1.78,2.815,4.91,.426,slate,0xffffff,cream,clapboard)
    }
    m.box(4.85,.006,.763,.708,4.941,.823,0xffffff,brick)
    m.box(4.85,4.925,.763,.831,.153,.94,0x817569)
    m.box(4.85,5.064,.763,.39,.17,.396,0x915c44)
    m.box(6.06,-.041,3.305,2.82,.304,3.96,base,66)
    m.place(shift(b,6.055,3.318,turn))
    gable(m,0,0,4.404,3.217,2.536,.577,slate,0xffffff,cream,clapboard)
    m.place(b)
    for(const z of [1.51,5.093])casing(m,7.245,z,2.59)
    return
  }
  courses(m,-1.4,.305,5.28,12.1,2.65,0xffffff,brick)
  ends(m,b,-1.4,0,12.1,10.54,2.95,brick)
  for(const x of [-4.21,.97])light(m,x,4.024,3.447,1.023,.831)
  light(m,-5.125,.93,5.303,1.72,1.442,2,iron)
  light(m,1.383,.93,5.303,2.352,1.442,3,iron)
  entry(m,-2.07,5.315,.299,0x365355)
  m.box(-2.07,-.047,5.865,1.782,.345,1.236,base,66)
  m.box(-2.07,-.044,6.655,1.965,.187,.369,0xc9bda8,66)
  m.box(6.172,-.032,5.463,1.64,.161,.381,base,66)
  m.box(6.089,1.095,1.516,2.35,.072,.099,white)
  m.box(6.089,.366,1.516,2.35,.056,.075,white)
  for(let i=0;i<13;i++)m.box(5.069+i*.168,.417,1.516,.049,.691,.049,cream)
  for(const x of [-7.34,4.54])m.box(x,.245,5.356,.087,2.681,.093,cream)
  m.box(-1.4,2.903,5.56,12.706,.093,.114,white)
  for(const x of [-6.58,-3.87,.18,2.22,3.79])shrub(m,x,5.88,.437,.628)
}

// The small hipped projection and the shallow return next to it sit lower
// than the long roof. Run the parking strip to the shorter east eave.
function ranch(m,b,near){
  m.place(b)
  if(!near){
    body(m,b,0,-.348,19.14,9.276,2.737,4.09,clapboard,ash)
    m.box(-2.68,-.045,4.874,4.86,.354,1.38,base,66)
    m.box(-2.68,.306,4.874,4.794,2.389,1.352,0xffffff,clapboard)
    const a=[-5.343,2.726,5.867],c=[.013,2.726,5.867],q=[-2.665,3.33,3.28]
    m.face(a,c,q,null,1,ash)
    m.face([-5.343,2.726,2.51],a,q,[-2.665,3.33,2.51],1,ash)
    m.face(c,[.013,2.726,2.51],[-2.665,3.33,2.51],q,1,ash)
    m.box(-2.665,2.603,4.825,5.356,.124,2.084,cream,0,0,true)
    m.box(1.87,-.032,4.981,4.268,.298,1.516,base,66)
    m.face([-.29,2.631,5.892],[4.149,2.631,5.892],[4.149,3.121,3.302],[-.29,3.121,3.302],1,ash)
    m.box(1.93,2.493,4.937,4.44,.142,1.904,white,0,0,true)
    m.face([4.149,2.631,5.892],[4.149,2.631,3.302],[4.149,3.121,3.302],null,0,cream)
    m.face([-.29,2.631,3.302],[-.29,2.631,5.892],[-.29,3.121,3.302],null,0,cream)
    for(const x of [.069,3.854])casing(m,x,5.519,2.571)
    return
  }
  ends(m,b,0,-.348,19.14,9.276,2.737,clapboard)
  light(m,-7.339,.914,4.316,2.13,1.423,2,0x4d5b59)
  light(m,-2.697,.789,5.58,3.028,1.568,3,0x4d5b59)
  entry(m,1.203,4.324,.268,0x634736)
  light(m,2.981,1.055,4.318,.977,1.164)
  m.box(1.203,-.036,5.927,1.904,.168,.389,base,66)
  m.box(6.708,.019,4.322,3.646,2.445,.118,white)
  m.box(6.708,.022,4.39,3.396,2.298,.041,0xd6d4c8)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const x=6.708+(i-1.5)*.828,y=.097+j*.552
    panel(m,x,y,4.415,.763,.459,0,0x9f9e95)
    panel(m,x,y+.028,4.42,.696,.388,j===3?sash:0,j===3?white:cream)
  }
  m.box(6.708,2.468,4.392,3.758,.094,.172,cream)
  m.box(6.708,.016,4.416,3.393,.056,.065,iron)
  m.box(6.708,.888,4.437,.292,.045,.068,iron)
  for(const x of [-7.544,6.916])m.box(x,2.701,4.596,x<0?4.54:5.65,.089,.114,white)
  for(const x of [-9.469,4.414,9.469])m.box(x,.157,4.366,.104,2.493,.103,white)
  for(const x of [-8.018,-5.949,-4.519,-3.328,-1.84,-.804])shrub(m,x,x< -5?4.94:6.034,.404,.493)
  for(const x of [-8,-3.421,2.97,6.98,8.59])m.box(x,3.893,-.852,.27,.277,.279,iron)
  m.box(2.99,3.608,1.734,.132,.499,.133,white)
}

export const evansHomes=[{
  x:47.06,z:-44.19,angle:-.40568,open:true,draw:cape,
  collide(solid,post){
    solid(-1.4,0,12.1,10.54)
    solid(4.85,.763,.708,.823)
    solid(6.179,1.516,2.18,.092)
    for(const z of [1.51,5.093])post(7.245,z,.101)
  },
  plan({walk,patch,area}){
    walk(-2.07,6.704,1.04,.512)
    walk(4.226,7.43,13.632,.94)
    walk(6.17,6.118,1.15,1.684)
    for(let i=0;i<6;i++)area(-.63+i*2.063,7.43,.022,.933,0,0xa69b88,surface.stone,.021)
    patch([[7.68,-.175],[11.44,-.175],[11.055,3.764],[7.68,3.764]],-.01,0x90897f,surface.gravel)
    patch([[11.315,-.18],[13.684,-.18],[12.561,16.74],[10.014,16.74]],-.009,0x85807b,surface.old)
    patch([[10.014,16.74],[12.561,16.74],[12.842,22.21],[7.893,22.06]],-.008,0xc4bcb0,surface.stone)
  }
},{
  x:70.21,z:-32.27,angle:1.15851,rotation:-turn,open:true,draw:ranch,
  collide(solid,post){
    solid(0,-.348,19.14,9.276)
    solid(-2.68,4.874,4.794,1.352)
    for(const x of [.069,3.854])post(x,5.519,.101)
  },
  plan({walk,patch,area}){
    walk(2.728,6.489,4.628,.962)
    for(const x of [1.963,3.506])area(x,6.489,.025,.951,0,0x9e9688,surface.stone,.021)
    area(5.626,16.845,3.02,.033,0,0x968f84,surface.stone,-.003)
    patch([[5.013,4.235],[8.453,4.235],[7.917,7.89],[4.961,7.89]],-.006,0xb9b1a3,surface.stone)
    patch([[4.961,7.89],[7.917,7.89],[7.042,13.02],[4.602,13.02]],-.008,0x837f79,surface.old)
    patch([[4.602,13.02],[7.042,13.02],[7.193,16.845],[4.124,16.845]],-.006,0xc1b7a8,surface.stone)
    patch([[4.124,16.845],[7.193,16.845],[8.048,21.885],[3.078,21.533]],-.006,0xc8bcac,surface.stone)
  }
}]
