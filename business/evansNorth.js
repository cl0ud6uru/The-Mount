import {turn,shift,gable,panel,panes,white,shrub,courses} from './kit.js'
import {surface} from '../pavement.js'

// Evans Lane. The long roof is stepped on its uphill end and the lower
// porch hip faces the road. Farther north the drive runs behind the house.
const clay=0x857a73,pewter=0x7c7971,putty=0xddd4bf,trim=0xf1e9d8,iron=0x373c39
const porchPosts=[-1.72,.94,3.19,5.72]

function sash(m,x,z,w,cols=1,shutters=false){
  panes(m,x,.882,z,w,1.411,cols,trim,2,87)
  if(shutters)for(const s of [-1,1])m.box(x+s*(w/2+.167),.89,z,.296,1.394,.076,iron,5)
  for(let i=0;i<cols;i++)panel(m,x+(i+.5-cols/2)*w/cols,1.598,z+.058,.029,.629,0,trim)
}
function door(m,x,z,color){
  m.box(x,.238,z,1.162,2.22,.115,trim)
  m.box(x,.257,z+.062,.998,2.098,.068,color)
  panel(m,x,1.24,z+.098,.744,.87,0,trim)
  for(let i=0;i<3;i++)panel(m,x+(i-1)*.225,1.308,z+.103,.198,.728,87)
  for(const s of [-1,1]){
    panel(m,x+s*.195,.418,z+.098,.33,.656,0,iron)
    panel(m,x+s*.195,.447,z+.104,.264,.597,0,color)
  }
  m.box(x+.394,1.166,z+.132,.073,.117,.114,0xc4a667)
  m.box(x,.246,z+.313,.917,.024,.467,0x605244)
  m.box(x+.763,1.676,z+.053,.165,.354,.187,iron)
  m.box(x+.763,1.731,z+.098,.177,.211,.157,0xffe3af)
}
function post(m,x,z,h){
  m.box(x,.226,z,.145,h-.21,.145,white)
  m.box(x,.208,z,.231,.39,.231,putty)
  m.box(x,.545,z,.254,.074,.254,white)
  m.box(x,h-.146,z,.256,.13,.25,white)
}
function mass(m,b,x,z,w,d,y,peak,tint,skin){
  m.place(b)
  m.box(x,-.045,z,w+.046,.335,d+.05,0xab9f91,66)
  m.box(x,.274,z,w,y-.182,d,0xffffff,skin)
  m.place(shift(b,x,z,turn))
  gable(m,0,0,d+.536,w+.463,y,peak-y-.132,tint,0xffffff,trim,16)
  m.place(b)
}

function longHouse(m,b,near){
  m.place(b)
  if(!near){
    mass(m,b,2.9,-.684,18.036,9.128,2.703,4.07,clay,8)
    mass(m,b,-8.975,-.069,5.872,7.89,2.693,3.81,clay,8)
    m.box(2.02,-.05,4.902,8.108,.292,2.119,0xb3a393,66)
    const l=[-2.214,2.726,6.162],r=[6.269,2.726,6.162],p=[2.025,4.027,-.66],q=[2.025,4.027,2.194]
    m.face(l,r,q,null,1,clay)
    m.face(r,[6.269,2.726,-.66],p,q,1,clay)
    m.face([-2.214,2.726,-.66],l,q,p,1,clay)
    m.box(2.028,2.588,4.929,8.483,.139,2.468,trim,0,0,true)
    for(const x of porchPosts)post(m,x,5.69,2.611)
    m.box(.353,-.044,-5.752,1.878,.288,1.239,0xc4bcae,66)
    return
  }
  courses(m,2.9,.296,3.889,18.036,2.399,0xffffff,8)
  courses(m,-8.975,.296,3.885,5.872,2.394,0xffffff,8)
  sash(m,-4.084,3.924,1.739,2,true)
  sash(m,-.399,3.924,1.519,2)
  sash(m,4.475,3.924,1.519,2)
  sash(m,9.178,3.924,2.432,3,true)
  door(m,2.054,3.925,0x534733)
  m.box(2.06,-.027,6.114,1.937,.167,.367,putty,66)
  // The concrete strip reaches the small north end bay.
  m.box(-9.184,.032,3.923,3.602,2.42,.121,trim)
  m.box(-9.184,.035,3.996,3.399,2.277,.043,putty)
  for(let r=0;r<4;r++)for(let i=0;i<4;i++){
    const x=-9.184+(i-1.5)*.822,y=.113+r*.541
    panel(m,x,y,4.023,.757,.428,0,0x95897c)
    panel(m,x,y+.034,4.028,.684,.356,r===3?87:0,trim)
  }
  m.box(-9.184,.031,4.055,3.395,.052,.067,iron)
  m.box(-9.184,.936,4.067,.239,.044,.053,iron)
  for(const x of [-11.692,-6.272,11.739])m.box(x,.114,3.948,.083,2.585,.115,trim)
  for(const x of [-5.18,-3.315,7.365,9.788,11.07])shrub(m,x,4.552,.435,.574)
  for(const s of [-1,1]){
    m.place(shift(b,s<0?-11.911:11.918,0,s*turn))
    for(const x of [-2.24,2.004])sash(m,x,.029,1.067)
    m.box(s<0?-.063:.684,2.96,.113,.684,.277,.066,white,5)
  }
  m.place(shift(b,2.9,-5.248,Math.PI))
  courses(m,0,.296,.008,18.036,2.389,0xffffff,8)
  for(const x of [-6.252,-2.098,5.832])sash(m,x,.033,1.637,2)
  door(m,2.547,.033,0x605341)
  m.place(shift(b,-8.975,-4.014,Math.PI))
  sash(m,0,.033,1.65,2)
  m.place(b)
  for(const [x,z] of [[-3.49,-1.221],[.677,-1.169],[3.94,-.341],[6.61,-1.207]]){
    m.box(x,3.822,z,.163,.323,.169,0xb0a697)
    m.box(x,4.131,z,.205,.069,.212,putty)
  }
}

function steppedHouse(m,b,near){
  m.place(b)
  if(!near){
    // Independent pitches meet a long, lower roof along the garden side.
    mass(m,b,-5.624,-2.946,4.417,5.336,2.937,4.159,pewter,16)
    mass(m,b,1.049,-1.817,9.022,5.515,3.19,4.85,pewter,16)
    mass(m,b,-3.586,1.989,11.695,5.244,2.727,3.61,0x8d8980,16)
    m.box(-8.626,-.04,-3.128,1.704,.286,2.591,0xbcb1a1,66)
    m.box(-4.537,-.04,-5.918,1.944,.286,1.086,0xb4a598,66)
    m.box(6.112,-.044,-2.15,1.359,.293,1.857,0xb4a598,66)
    return
  }
  for(const x of [-7.392,-4.018,-.231])sash(m,x,4.638,1.524,2,true)
  for(const x of [-9.321,2.137])m.box(x,.095,4.675,.108,2.61,.087,white)
  m.place(shift(b,-7.833,-2.946,-turn))
  door(m,-.181,.025,0x4b624f)
  m.box(0,3.127,.123,.612,.382,.088,trim,5)
  m.place(shift(b,-9.434,1.989,-turn))
  sash(m,.234,.026,1.827,2)
  m.box(0,2.863,.127,.603,.242,.081,white,5)
  m.place(shift(b,-5.624,-5.614,Math.PI))
  sash(m,.942,.027,1.164)
  door(m,-1.073,.027,0x685342)
  m.place(shift(b,1.049,-4.575,Math.PI))
  for(const x of [-2.96,.067,2.934])sash(m,x,.026,1.413,2)
  m.place(shift(b,5.56,-1.817,turn))
  door(m,.335,.026,0x4b624f)
  m.box(0,3.623,.124,.592,.432,.076,trim,5)
  m.place(shift(b,2.262,2.443,turn))
  sash(m,0,.027,1.27)
  m.place(shift(b,3.975,.941))
  sash(m,0,.027,1.234)
  m.place(b)
  m.box(-8.946,-.044,-4.594,1.127,.162,.375,putty,66)
  m.box(-4.537,-.035,-6.611,1.413,.172,.334,putty,66)
  m.box(6.946,-.042,-2.141,.361,.181,1.417,putty,66)
  for(const x of [-7.79,-3.806,5.404])m.box(x,.071,x<0?-5.68:-4.628,.113,2.843,.122,trim)
  for(const x of [-8.082,-6.38,-3.532,-1.62,.416])shrub(m,x,5.207,.46,.58)
  for(const x of [-1.249,2.218])m.box(x,4.516,-1.449,.153,.493,.169,0x948979)
}

export const evansNorth=[{
  x:144.81,z:-77.92,angle:-2.15265,open:true,draw:longHouse,
  collide(solid,post){
    solid(2.9,-.684,18.036,9.128)
    solid(-8.975,-.069,5.872,7.89)
    for(const x of porchPosts)post(x,5.69,.102)
  },
  plan({patch,walk,area}){
    patch([[-11.014,3.857],[-7.293,3.857],[-7.223,15.521],[-11.086,15.439]],-.009,0xc1b7a6,surface.stone)
    patch([[-7.288,5.86],[-4.393,5.86],[-4.336,8.635],[-7.272,8.74]],-.009,0xc6bdaa,surface.stone)
    for(const z of [7.942,11.664])area(-9.17,z,3.747,.027,0,0x998c7d,surface.stone,-.005)
    walk(-1.151,6.916,6.623,1.009)
    walk(2.052,6.396,1.33,.773)
    // Taper to the shared concrete apron without resurfacing the other lot.
    patch([[2.156,6.412],[7.177,6.412],[7.763,7.422],[2.156,7.422]],.018,0xc8bfae,surface.stone)
    patch([[7.177,6.412],[11.329,5.406],[11.78,6.304],[7.763,7.422]],.018,0xc8bfae,surface.stone)
    patch([[11.329,5.406],[16.341,5.406],[16.855,6.304],[11.78,6.304]],.018,0xc8bfae,surface.stone)
    walk(.458,-8.765,1.311,5.257)
    area(.41,-11.289,3.621,3.005,0,0xbdb29f,surface.stone,.011)
  }
},{
  x:167.22,z:-106.26,angle:-1.76221,rotation:turn,open:true,draw:steppedHouse,
  collide(solid){
    solid(-5.624,-2.946,4.417,5.336)
    solid(1.049,-1.817,9.022,5.515)
    solid(-3.586,1.989,11.695,5.244)
  },
  plan({patch,walk,area}){
    patch([[-15.636,-9.868],[-11.041,-8.912],[-10.963,-5.602],[-17.33,-5.929]],-.012,0xb7ad9d,surface.stone)
    patch([[-11.041,-8.912],[-5.229,-10.447],[-5.291,-5.763],[-10.963,-5.602]],-.012,0xbfb6a7,surface.stone)
    patch([[-5.229,-10.447],[4.74,-11.209],[5.418,-4.643],[-5.291,-5.763]],-.012,0xb3aa9a,surface.old)
    patch([[4.74,-11.209],[11.932,-12.798],[11.776,-5.178],[5.418,-4.643]],-.012,0x958d7f,surface.gravel)
    area(9.694,-2.927,5.488,5.037,0,0x948879,surface.gravel,-.011)
    walk(-8.944,-5.517,1.363,1.719)
    walk(7.521,-2.133,1.549,1.263)
  }
}]
