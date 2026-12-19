import {shift,turn,white,iron,steel,brick,black,glass,stone,concrete,flat,
  courses,panel,panes,entrance,awning,board,vent,lantern,bollard,shrub} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'
import {carts} from './generalStores.js'

// 337 Oakbrooke Drive. The shop row and two parking rows share one
// coordinate frame. The donation lane runs through the south canopy.
const putty=0xd0b997,sand=0xe7d5b4,biscuit=0xc4a17d,charcoal=0x404043,
  creamEdge=0xdec8a5,sidewalk=0xbdb09b,asphalt=0x797573,blue=0x1e61b7,red=0xc52f35,brickTint=0xb77053,frame=0xd1cfc8
function rearDoor(m,x,z){
  m.box(x,.003,z,1.182,2.426,.11,iron)
  m.box(x,.044,z+.081,1.091,2.324,.069,0x9c9991)
  m.box(x+.41,1.028,z+.147,.136,.046,.09,steel)
  m.box(x,2.733,z+.057,.262,.169,.268,charcoal)
  m.box(x,2.718,z+.091,.204,.033,.146,0xfff1d3)
}
function goodwill(c,w,h){
  c.fillStyle='#1a2028';c.fillRect(0,0,w,h)
  c.fillStyle='#0c52aa';c.fillRect(.041*w,.032*h,.918*w,.718*h)
  c.fillStyle='#fff';c.beginPath();c.moveTo(w*.041,h*.032);c.lineTo(.609*w,h*.032)
  c.lineTo(.609*w,h*.294);c.arcTo(w*.609,h*.573,w*.195,h*.573,w*.404)
  c.lineTo(.041*w,.573*h);c.fill()
  c.fillStyle='#0c52aa';c.beginPath();c.arc(.323*w,.216*h,.074*w,0,Math.PI*2);c.fill()
  c.strokeStyle='#0c52aa';c.lineWidth=w*.042;c.beginPath()
  c.moveTo(w*.055,h*.427);c.quadraticCurveTo(.283*w,.451*h,.321*w,.333*h);c.stroke()
  type(c,'goodwill',.50*w,.857*h,.92*w,.145*h)
}
function remax(c,w,h){
  c.fillStyle='#c23237';c.fillRect(0,0,w,h)
  c.save();c.translate(w*.037,.112*h);balloon(c,w*.234,h*.728);c.restore()
  type(c,'RE/MAX',w*.623,h*.317,w*.637,h*.388)
  type(c,'EMPIRE',w*.623,h*.759,w*.572,h*.269)
}
function balloon(c,w,h){
  c.fillStyle='#f3eee8';c.fillRect(0,0,w,h)
  for(const [i,color] of ['#cd2736','#fcf6ea','#15488d'].entries()){
    c.fillStyle=color;c.beginPath();c.ellipse(w*.5,h*(.266+i*.134),w*(.332-i*.023),h*(.161-i*.011),0,0,2*Math.PI);c.fill()
  }
  c.fillRect(.444*w,.687*h,.112*w,.041*h)
  type(c,'RE/MAX',w*.5,h*.4,w*.575,h*.106,'#194080')
  type(c,'EMPIRE',w*.5,h*.865,w*.754,h*.128,'#1f4056')
}
function motto(c,w,h){
  c.fillStyle='#172d47';c.fillRect(0,0,w,h)
  type(c,'MOTTO',w*.5,h*.358,w*.861,h*.469,'#f6f8fc','900 1em Georgia')
  type(c,'M O R T G A G E',w*.5,h*.783,w*.832,h*.212,'#e8d4b7')
}
function wall(m,x,z,w,h=5.901){
  courses(m,x,.017,z,w,h-.021,brickTint)
  m.box(x,.016,z+.042,w,.489,.083,biscuit,stone)
  for(const y of [3.842,5.248])m.box(x,y,z+.039,w,.347,.078,putty,63)
}
function pavilion(m,b,s){
  // Start in the shop frame even when the previous wall faced the side lot.
  m.place(b)
  const w0=s<0?7.892:10.263,x=(30.912-w0*.5)*s,z=11.947
  m.box(x,.006,z,w0,6.057,8.363,brickTint,brick)
  m.box(x,6.006,z,w0+.104,1.135,8.483,putty)
  m.box(x,7.099,z,w0+.355,.146,8.723,creamEdge)
  m.box(x,7.239,z,w0+.665,.713,9.021,putty)
  m.box(x,7.913,z,w0+.873,.078,9.211,sand,0,3)
  for(const a of [0,s*turn]){
    m.place(shift(b,x,z,a))
    const w=a?8.366:w0,d=a?w0*.5:4.19
    wall(m,0,d+.014,w,6.008)
    for(let j=-1.5;j<=1.5;j++){
      const u=j*w*.298
      m.box(u,6.014,d+.109,.189,1.098,.176,sand)
      m.box(u,6.897,d+.123,.273,.197,.216,sand)
    }
    if(s<0){
      // The low stone course turns the corner just under the blue awnings.
      m.box(0,2.986,d+.059,a?w+.014:w+.236,.148,.118,creamEdge,0,0,true)
      if(a)board(m,3.113,6.121,d+.285,1.148,1.861,goodwill,iron,.221)
      else board(m,-3.171,5.522,d+.238,.781,1.061,goodwill,iron,.243)
    }else if(a)board(m,-3.274,5.156,d+.173,1.294,1.427,balloon,putty,.205)
  }
  m.place(b)
}
// Pale diamond panels above the Goodwill entrance and behind H&R Block.
function frieze(m,x,w){
  m.box(x,4.011,15.901,w,1.183,.091,putty)
  const count=Math.round(w/.48),pitch=w/count
  for(let i=0;i<count;i++){
    const u=x+(i+.5-count/2)*pitch,r=pitch*.48
    m.face([u-r,4.60,15.966],[u,4.02,15.966],[u+r,4.60,15.966],[u,5.18,15.966],0,sand)
  }
}
function storefront(m,x,z,w,door=0,skin=glass,double=false){
  panes(m,x,.163,z,w,2.924,Math.round(w/1.156),frame,1,skin)
  m.box(x,.827,z+.079,w,.06,.047,frame)
  if(door!==null)entrance(m,x+door,.127,z+.135,double?1.969:1.06,2.247,frame,double)
  awning(m,x,3.124,z+.018,w+.184,1.172,.733,blue,.094)
}
function powerBox(m,x,z){
  m.box(x,.037,z,2.239,.139,1.782,sidewalk,concrete)
  m.box(x,.167,z,1.882,1.441,1.415,0x536154)
  m.box(x,1.62,z,1.915,.073,1.465,0x667466)
  m.box(x,.197,z+.724,.03,1.421,.03,charcoal)
  m.box(x+.127,.579,z+.748,.031,.267,.066,black)
  m.box(x-.274,1.089,z+.724,.177,.139,.025,0xd59338)
}


function monument(m,b){
  for(const a of [turn,turn+Math.PI]){
    m.place(shift(b,-29.856,38.802,a))
    if(a===turn){
      m.box(0,.014,0,3.452,.798,.716,brickTint,brick)
      m.box(0,.741,0,3.631,.114,.882,putty)
      m.box(0,.855,0,3.439,2.743,.603,creamEdge)
      m.box(0,3.558,0,3.621,.12,.737,putty)
      m.box(0,3.654,0,3.891,.133,.937,sand)
    }
    m.sign(0,.417,.369,.728,.291,{text:'337',paper:'#dccbad',ink:'#655238'})
    m.sign(0,3.366,.319,3.193,.359,{text:'OAKBROOKE',ink:'#2e2925',font:'bold 1em Georgia'})
    m.sign(0,2.585,.319,.932,1.129,goodwill)
    m.sign(0,1.684,.319,2.976,.499,{text:'Goodwill',ink:'#174696'})
    m.sign(-.868,1.126,.319,1.609,.334,{text:'H&R BLOCK',paper:'#171820'})
    m.sign(.858,1.126,.319,1.609,.334,{text:'RE/MAX',paper:'#f9f4ed',ink:'#ba2831'})
  }
  m.place(b)
}
const pillars=[[-39.327,6.611],[-39.327,-5.577]]
function dropoff(m,b,near){
  m.place(b)
  if(!near){
    // Covered pickup lane between the south wall and the raised brick piers.
    m.box(-35.06,3.73,.505,9.533,1.236,13.322,putty,0,3,true)
    m.box(-35.036,4.871,.512,9.786,.314,13.483,creamEdge)
    m.box(-35.016,5.187,.52,9.273,.035,13.036,0x817d78,0,3)
    for(const [x,z] of pillars){
      m.box(x,.035,z,.826,3.754,.819,brickTint,brick)
      m.box(x,.014,z,.881,.52,.862,biscuit)
      m.box(x,3.251,z,.873,.467,.855,putty,63)
    }
    m.place(shift(b,-30.822,0,-turn))
    m.box(-.376,.025,.059,12.168,3.649,.141,putty)
    m.box(.406,.033,.155,3.488,3.306,.187,iron)
    m.box(.406,.062,.278,3.285,3.169,.117,0x9c968b,5)
    rearDoor(m,-3.03,.161)
    // The end window wraps the tower and looks over the donation drive.
    storefront(m,11.982,.231,4.809,null)
    return
  }
  for(const z of [-3.587,3.596]){
    m.box(-35.284,3.627,z,.812,.11,.647,white,0,0,true)
    m.box(-35.284,3.605,z,.699,.045,.554,0xfff2d9,0,0,true)
  }
  for(const z of [-4.996,6.616])bollard(m,-32.273,z,0xd29b29)
  m.place(shift(b,-31.798,1.72,-turn))
  for(const x of [-3.997,-2.194,2.109,3.918]){
    m.box(x,.181,0,1.359,.807,.755,0x9a9994,5)
    m.box(x,.907,0,1.425,.094,.811,iron)
    for(const s of [-1,1])m.box(x+s*.501,.043,.251,.146,.158,.134,black)
    m.box(x-.138,.998,.053,.834,.377,.607,0xb38b59)
    m.box(x-.129,1.019,.361,.144,.343,.037,0xdac196)
  }
  m.place(b)
}
const shopLamps=[[-33.858,37.435],[-1.714,38.019],[31.662,33.948]]
function shops(m,b,near){
  m.place(b)
  if(!near){
    // The back wall steps in behind the narrow suites, keeping the service
    // drive open behind all three of the smaller central bays.
    flat(m,0,6.398,61.586,18.081,5.289,brickTint,brick,putty)
    flat(m,-20.702,-9.063,18.673,13.317,5.222,brickTint,brick,putty)
    for(const [x,w] of [[-17.718,10.642],[3.956,18.487]]){
      m.box(x,-.048,15.383,w,5.978,1.037,brickTint,brick)
      wall(m,x,15.921,w)
      m.box(x,5.914,15.551,w+.102,.096,.944,creamEdge)
    }
    for(const [x,w] of [[-8.825,7.034],[16.938,7.487]]){
      m.box(x,.007,15.326,w,5.392,1.143,putty)
      m.box(x,5.323,15.426,w,.197,1.123,creamEdge)
      frieze(m,x,w)
    }
    for(const s of [-1,1]){
      m.place(shift(b,s*30.799,2.604,s*turn))
      wall(m,0,.012,10.458,5.203)
      pavilion(m,b,s)
    }
    // Three plate-glass displays, double doors, three empty bays and
    // neighboring storefronts with the same dark blue canvas awnings.
    m.box(-17.718,2.986,15.974,10.642,.148,.118,creamEdge,0,0,true)
    storefront(m,-26.954,16.241,4.742,null)
    storefront(m,-20.731,16.015,4.733,null)
    storefront(m,-15.196,16.015,4.366,null)
    storefront(m,-8.816,16.002,6.417,0,glass,true)
    for(const [x,w,entry] of [[-2.387,4.388,.497],[3.352,5.459,1.101],[9.422,4.987,-.561]]){
      storefront(m,x,16.019,w,entry)
    }
    storefront(m,16.934,16.009,6.984)
    m.box(14.424,4.186,16.059,1.032,1.031,.18,0x57c644)
    m.sign(17.438,4.667,16.139,4.537,.881,{text:'H&R BLOCK',ink:'#fff9ec'})
    storefront(m,25.894,16.238,5.889,.482,glass)
    board(m,24.039,4.682,16.249,3.014,.931,motto,iron,.139)
    board(m,27.489,4.682,16.249,3.014,.931,remax,red,.139)
    m.sign(23.81,1.889,16.327,1.095,.448,{text:'MOTTO',sub:'MORTGAGE A2Z'})
    for(const [x,z] of shopLamps)lantern(m,x,z,7.583,true)
    monument(m,b)
    dropoff(m,b,false)
    return
  }
  dropoff(m,b,true)
  m.place(b)
  // Notices on the two outer displays and the glass facing the donation lane.
  for(const [x,z] of [[-26.36,16.31],[-20.15,16.084]])panel(m,x,1.43,z,.56,.36,0,0xa9b5b4)
  m.place(shift(b,-30.822,0,-turn))
  panel(m,11.39,1.43,.30,.56,.36,0,0xa9b5b4)
  m.place(b)
  // The trash cans and wire carts sit behind the curb beside the double doors.
  carts(m,-7.158,16.872,4,blue)
  for(const x of [-30.214,-4.964,20.935]){
    m.box(x,.015,16.776,.533,.914,.488,0x423a35,63)
    m.box(x,.934,16.776,.61,.077,.553,charcoal)
    m.box(x,1.006,16.776,.381,.027,.343,black)
  }
  for(const x of [-2.002,4.481,8.826]){
    m.box(x,1.443,16.241,.354,.441,.025,0xe2ddd0)
    m.box(x,1.732,16.264,.213,.019,.023,steel)
  }
  for(const x of [-9.31,-8.328]){
    m.box(x,1.074,16.242,.914,.058,.043,iron)
    m.sign(x,1.549,16.266,.294,.359,goodwill)
  }
  for(const x of [-21.333,-10.328,.412,12.718,25.107])
    vent(m,x,5.423,4.029,1.996,1.503,.864)
  m.place(shift(b,0,-2.686,Math.PI))
  for(const x of [-25.885,-16.864,-9.351,-3.265,2.624,8.867])rearDoor(m,x,0)
  m.place(shift(b,-20.742,-15.773,Math.PI))
  rearDoor(m,6.315,.059)
  m.box(-2.679,.047,.076,3.899,3.541,.135,0x67615b)
  m.box(-2.677,.094,.181,3.687,3.372,.132,0xaeaaa0,5)
  m.place(b)
  powerBox(m,29.783,39.758)
  for(const x of [-5.421,2.877]){
    m.box(x,.042,37.764,.064,1.347,.068,steel)
    m.place(shift(b,x,37.764,Math.PI))
    board(m,0,1.408,.08,.319,.49,{text:'P',sub:'ACCESS',paper:'#20488c'},steel,.071)
    m.place(b)
  }
  for(const z of [-5.734,6.872])shrub(m,-40.291,z,.959,1.494)
}
const oakbrookeRow={
  x:487.58,z:-455.2,angle:2.19851,draw:shops,open:true,
  plan({area,walk,lawn,tree,row}){
    area(.113,26.465,71.823,22.759,0,asphalt)
    area(35.121,22.722,11.31,42.957,-.034,asphalt)
    area(-36.883,32.615,7.733,25.042,-.091,asphalt)
    area(-38.426,5.477,16.706,25.853,0,asphalt)
    area(-36.059,-11.987,13.067,22.728,-.297,asphalt)
    area(-20.172,-19.623,36.181,10.001,.007,asphalt)
    area(-5.413,-14.178,10.923,19.74,-.527,asphalt)
    area(14.888,-6.524,49.329,9.129,.015,asphalt)
    area(34.931,-.993,10.434,8.711,0,asphalt)
    walk(.027,16.854,62.822,2.718)
    walk(-31.559,4.799,1.489,23.981)
    walk(31.527,7.611,1.233,17.282)
    area(-35.38,.516,8.757,13.208,0,sidewalk,surface.stone,-.002)
    row(-19.623,21.394,8,0,[1,3,4,6],2.966)
    row(9.79,21.394,9,0,[0,1,3,6,8],2.927,4)
    row(-.094,34.802,21,Math.PI,[0,2,7,12,15,18],2.967,10)
    for(const [x,z] of [[-32.912,20.381],[-5.428,20.782],[25.731,22.17],[-30.595,39.468],[30.451,38.74]]){
      const curb=Math.abs(z)>35
      area(x,z,curb?7.156:2.901,curb?5.186:5.102,0,sidewalk,surface.stone,.018)
      area(x,z,curb?6.868:2.627,curb?4.864:4.827,0,0x8c563c,surface.brick,.024)
    }
    lawn(-.338,40.836,50.548,4.793)
    tree(-5.426,20.786,5.396)
    tree(-32.58,20.365,4.944)
    tree(31.308,38.844,6.053)
  },
  collide(solid,post){
    solid(0,6.772,61.912,18.843)
    solid(-20.702,-9.063,18.673,13.317)
    solid(-29.856,38.802,3.493,.721,turn)
    solid(29.783,39.758,1.911,1.472)
    solid(-6.993,16.87,1.706,.588)
    for(const [x,z] of shopLamps)post(x,z,.287)
    for(const [x,z] of pillars)solid(x,z,.878,.88)
    for(const z of [-4.996,6.616])post(-32.273,z,.112)
    for(const z of [-3.997,-2.194,2.109,3.918])solid(-31.798,z+1.72,.764,1.39)
    for(const x of [-5.421,2.877])post(x,37.764,.051)
    for(const x of [-30.214,-4.964,20.935])solid(x,16.776,.551,.511)
  }
}

export const oakbrookeRetail=[oakbrookeRow]
