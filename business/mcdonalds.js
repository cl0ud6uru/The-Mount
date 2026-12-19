import {turn,shift,white,iron,black,courses,panes,entrance,vent,bollard,fence,shrub,lantern,flagpole} from './kit.js'
import {clearance,direction,orderStation,pickup} from './driveThrough.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'

const gold=0xffbc22,brown=0x473933,slab=0x9a9b94,stone=0xe2c9a3,ivory=0xf4eee4
const store={text:'McDonald’s',ink:'#fff9ef',font:'bold 1em Arial'}
function arches(c,w,h){
  c.scale(w/100,h/100)
  c.fillStyle='#ffbf20'
  c.beginPath()
  c.moveTo(0,94);c.bezierCurveTo(1,-9,38,-20,50,45)
  c.bezierCurveTo(62,-20,99,-9,100,94);c.lineTo(87,94)
  c.bezierCurveTo(86,1,58,-14,56,90);c.lineTo(44,90)
  c.bezierCurveTo(42,-14,14,1,13,94);c.closePath();c.fill()
}
function appBanner(c,w,h){
  c.save();c.translate(0,h*.06);arches(c,w*.303,h*.93);c.restore()
  c.fillStyle='#efac32';c.fillRect(w*.345,h*.03,w*.655,h*.94)
  type(c,'Download',w*.56,h*.34,w*.357,h*.238,'#402e23')
  type(c,'the App',w*.56,h*.658,w*.314,h*.238,'#402e23')
  c.fillStyle='#493729';c.fillRect(w*.795,h*.119,w*.153,h*.762)
  c.fillStyle='#fff4db';c.fillRect(w*.807,h*.186,w*.129,h*.608)
  c.translate(w*.828,h*.348);arches(c,w*.086,h*.271)
}
function burgerPoster(c,w,h){
  c.fillStyle='#f2dbb6';c.fillRect(0,0,w,h)
  c.fillStyle='#24443c';c.fillRect(.036*w,.026*h,.928*w,.948*h)
  c.save();c.translate(.35*w,.12*h);arches(c,.3*w,.234*h);c.restore()
  for(const [y,r,color] of [[.74,.102,'#dd8835'],[.67,.087,'#743421'],[.599,.061,'#f3b425'],[.55,.052,'#9fbc50'],[.498,.107,'#efa444']]){
    c.fillStyle=color;c.beginPath();c.ellipse(.5*w,y*h,.382*w,r*h,0,0,Math.PI*2);c.fill()
  }
}
function bow(m,w,z,y,top){
  // A shallow bent yellow beam stands free above the shorter elevation.
  const point=(i,a,b)=>[w*(i/24-.5),y+Math.sin(i*Math.PI/24)*.704+a,z+b]
  for(let i=0;i<24;i++){
    const p=(a,b)=>point(i,a,b),q=(a,b)=>point(i+1,a,b)
    m.face(p(0,0),q(0,0),q(top,0),p(top,0),0,gold)
    m.face(q(0,-.37),p(0,-.37),p(top,-.37),q(top,-.37),0,gold)
    m.face(p(top,0),q(top,0),q(top,-.37),p(top,-.37),0,gold)
    m.face(q(0,0),p(0,0),p(0,-.37),q(0,-.37),0,0xdb9526)
  }
  for(const x of [-w*.375,w*.375])m.box(x,y-.811,z-.227,.148,1.188,.143,iron)
}
function eyebrow(m,x,z,w,tint=gold){
  m.box(x,3.176,z+.538,w,.217,1.224,tint,0,0,true)
  m.box(x,3.108,z+.612,w-.162,.079,1.016,0xb2a99e,0,0,true)
  m.box(x,3.18,z+1.132,w,.067,.064,0xecdda1)
}
const lights=[[-38.95,10.49],[11.747,26.437],[36.51,17.69],[16.262,-26.047]]
function restaurant(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.055,0,36.15,5.439,15.856,brown,63)
    m.box(0,-.022,0,36.193,1.112,15.993,0x786861,4)
    m.box(-1.116,5.29,0,34.355,.982,16.191,slab,0,3)
    m.box(-1.116,6.257,0,34.569,.107,16.333,0xc7c8be)
    m.box(-1.116,6.339,0,34.093,.044,15.869,0xaba8a5,0,3)
    for(const x of [-12.18,-3.578,5.76,11.866])vent(m,x,6.397,x>3?-2.58:1,2.88,2.081,.77)
    // Long wall onto KY 44, with the offset limestone entrance.
    m.box(-11.395,0,8.045,4.991,6.924,1.034,stone,4)
    courses(m,-11.395,.079,8.579,4.978,6.824,stone,4,2.47)
    m.box(-11.395,6.889,8.112,5.235,.193,1.245,0x93918a)
    m.sign(-11.395,5.181,8.622,1.554,1.56,arches)
    m.sign(-2.729,5.736,8.135,7.826,.98,store)
    m.sign(8.096,2.255,7.978,4.65,1.48,appBanner)
    entrance(m,-11.389,.149,8.64,2.32,2.956,ivory)
    eyebrow(m,-11.395,8.622,3.461)
    for(const [u,w] of [[-15.965,3.792],[-7.027,3.114],[-3.67,3.302],[-.146,3.411],[3.025,2.866]])
      panes(m,u,.612,8.089,w,2.606,3,0x878686,1,83)
    eyebrow(m,-15.965,7.961,3.884,slab)
    eyebrow(m,-2.063,7.961,13.134,slab)
    m.box(11.271,3.176,7.958,13.534,.217,.195,slab)
    m.place(shift(b,-18.095,0,-turn))
    m.box(0,.054,.08,15.943,5.298,.434,stone,4)
    courses(m,0,.077,.316,15.88,5.242,stone,4,2.65)
    m.box(0,5.247,.138,16.237,1.112,.676,0x71716e)
    bow(m,18.204,.647,6.212,.278)
    m.sign(0,5.719,.503,7.091,1.074,store)
    m.sign(5.954,4.058,.431,1.538,1.508,arches)
    entrance(m,-4.192,.125,.382,2.298,2.896,white)
    panes(m,.421,.603,.388,6.66,2.441,5,0x868582,1,83)
    eyebrow(m,-.821,.289,10.08)
    m.place(shift(b,0,-7.983,Math.PI))
    // Two pick-up windows under a separate band of gray metal.
    m.box(0,1.047,.032,36.181,1.959,.082,stone,4)
    for(const x of [-8.28,10.021])pickup(m,x,.107,2.435,white,slab)
    m.box(0,3.074,.244,36.426,.168,.751,slab)
    for(const x of [-15.16,3.173])m.box(x,.083,.121,1.727,2.822,.131,iron)
    m.place(shift(b,18.132,0,turn))
    m.box(0,5.304,0,16,.388,.307,slab)
    m.box(.936,0,.051,1.55,2.75,.156,0x706c65)
    m.sign(-3.33,3.274,.086,2.317,2.185,arches)
    m.place(b)
    fence(m,3.3,34.321,72.08,1.218,0x272428,3)
    // Twin order hoods sit outside the restaurant footprint.
    for(const z of [4.79,-3.213]){
      m.box(23.04,0,z-.22,.312,3.617,.299,black)
      m.place(shift(b,23.042,z,turn))
      bow(m,4.664,1.333,3.091,.198)
      m.box(0,3.213,.721,4.481,.127,1.245,iron,0,0,true)
      m.place(b)
    }
    return
  }
  // The two KY 44 shades hang from the wall on diagonal stays.
  const {rod}=sculpture(m,0,0)
  for(const x of [-17.77,-15.965,-14.16,-8.36,-5.26,-2.16,.94,4.04])
    rod([x,4.443,7.91],[x,3.366,9.022],.021,.021,0x9b9994,5)
  for(const x of [-15.965,-6.01,3.025])m.sign(x,1.958,8.168,.812,1.333,burgerPoster)
  m.place(shift(b,-18.095,0,-turn))
  m.sign(.421,1.976,.466,1.067,1.542,burgerPoster)
  m.place(b)
  for(const x of [-16,-14.411,-7.841,-5.526,-3.183,-1.23,2.017])shrub(m,x,8.871,.689,.808,.094)
  for(const z of [-7.032,-6.034,-1.41,.351,1.651,3.394,4.554,6.081,7.14])shrub(m,-19.216,z,.619,.684,.107)
  for(const [x,z] of lights)lantern(m,x,z,7.686,true)
  for(const x of [-30,-20,-13,-6,3,12,19.35,25.78,34])shrub(m,x,35.087,.915,1.36)
  for(const z of [4.79,-3.213])orderStation(m,b,23.232,z,0,gold)
  for(const x of [-14.611,-8.014])bollard(m,x,9.873,slab)
  clearance(m,b,26.813,9.822,0,gold)
  direction(m,b,-36.144,-23.965,-turn,'McDonald’s','#9e3026','← DRIVE THRU')
  flagpole(m,b,-30.833,8.026,11.024,-1.995)
  for(let j=0;j<6;j++)m.box(-35.263,.037,-4.873+j*2.958,.219,.176,1.82,0xbdb9b0)
  for(let i=0;i<7;i++)m.box(-12.772+i*.47,.028,11.524,.258,.013,2.533,0xe8b547)
  for(const z of [-6.976,-3.928,-.88])m.box(34.824,.058,z,.225,.172,1.858,0xede5d8)
}
export const mcdonalds={
  x:577.12,z:-206.48,angle:.55668,draw:restaurant,
  collide(solid,post){
    solid(-11.391,8.087,4.953,1.104)
    solid(3.3,34.321,72.08,.135)
    for(const z of [4.79,-3.213])solid(23.2,z,2.704,1.246)
    for(const [x,z] of lights)post(x,z,.261)
    post(-30.833,8.026,.113);post(-36.144,-23.965,.366)
    post(26.813,9.822,.095)
  },
  plan({area,walk,row,lawn}){
    area(-.53,-.483,74.719,54.26)
    area(2.041,-29.592,85.502,6.817)
    walk(0,0,40.92,20.91)
    lawn(-33.692,-23.58,10.283,4.282)
    lawn(2.43,30.879,73.56,8.021)
    lawn(-40.387,1.092,2.498,46.046)
    lawn(-14.207,9.369,1.663,.822)
    walk(-40.06,1.799,1.535,48.364)
    walk(-33.363,-9.751,14.331,1.13)
    row(-32.738,2.32,7,turn,[0,3,6],2.957,4)
    row(-9.449,22.884,10,0,[0,1,2,5,7,9])
    row(15.812,22.884,6,0,[1,4])
    row(-1.719,-22.612,14,0,[0,3,6,7,10,13])
    row(34.817,-.763,8,turn,[0,2,6])
  }
}

// Outside the limestone entrance facing KY 44, clear of the doorway collider.
export const mcdonaldsManagerEncounter=shift(mcdonalds,-11.389,10.75)
