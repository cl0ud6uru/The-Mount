// East Street. The drop toward College exposes the back of the house.
// The town terrain is level, so the rear landing sits on a low foundation.
import {shift,turn,concrete,panel,courses,gable,shrub,iron} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const trim=0xeee8db,brick=0xd0b59b,roof=0x584641,siding=0xb8b6b1
const shutter=0xa97467,wood=0x685041,porch=0xaf9e85,door=-1.37
const front=4.8,garage=3.45,back=-4.84
const house=[-3.51,-.02,10.58,9.64],wing=[5.27,-.695,6.98,8.29]
const rearBay=[5.91,-5.4,4.86,1.12]

function shell(m,b){
  for(const [block,h] of [[house,2.79],[wing,2.74]]){
    const [x,z,w,d]=block
    m.box(x,-.063,z,w-.024,.272,d-.024,0x9d8d79,concrete)
    m.box(x,.209,z,w,h-.209,d,siding,finish.siding)
    courses(m,x,.113,z+d/2+.009,w,h-.113,brick,finish.blend,2.42)
    m.box(x,h-.088,z,w+.356,.116,d+.485,trim,0,0,true)
    m.place(shift(b,x,z,turn))
    gable(m,0,0,d+.586,w+.4,h,block===house?2.32:1.59,roof,
      siding,trim,finish.siding,finish.hip)
    m.place(b)
  }
  // The tiny street-facing gable sits just above the first shutter pair.
  gable(m,-6.74,4.12,3.27,2.50,2.796,.713,roof,brick,trim,finish.blend,finish.shingle)
  m.box(-6.74,2.722,5.028,3.124,.085,.414,trim,0,0,true)
  for(const [x,z,w,h] of [[-8.63,5.111,.71,2.715],[-1.57,5.111,7.14,2.715],[5.34,3.759,7.23,2.665]])
    m.box(x,h,z,w,.101,.116,0xd7d0be)

  m.box(door,.423,front+.042,1.03,2.133,.11,trim)
  panel(m,door,.472,front+.104,.895,2.008,finish.door,0x8d2d38)
  m.box(door-.20,-.039,5.375,2.11,.463,1.166,porch,concrete,concrete)
  for(let i=0;i<2;i++)m.box(door,-.028,6.11+i*.305,1.355,.316-.142*i,.306,porch,concrete,concrete)
  // Recessed double garage and a light above the rolling door.
  m.box(5.19,.012,garage+.043,4.94,2.216,.111,trim)
  panel(m,5.19,.027,garage+.106,4.764,2.102,0,0xbab5ad)
  m.box(5.19,2.36,garage+.093,.25,.121,.11,0xffe3b0)
  for(let i=0;i<4;i++)for(let j=0;j<8;j++)
    panel(m,5.19+(j-3.5)*.592,.046+i*.521,garage+.114,.584,.513,finish.panel,0xf4f1e7)
}

function sash(m,x,z,near,blades=true){
  if(!near){
    m.box(x,1.022,z+.039,.918,1.546,.087,trim)
    panel(m,x,1.09,z+.09,.79,1.409,finish.blinds,0x85908d)
    m.box(x,1.768,z+.098,.799,.044,.038,trim)
    if(blades)for(const s of [-1,1])m.box(x+s*.662,1.019,z+.038,.357,1.559,.069,shutter,finish.shutter)
    return
  }
  for(const s of [-1,1]){
    panel(m,x+s*.132,1.09,z+.103,.017,1.409,0,0xc8c9bf)
    if(blades)m.box(x+s*.662,1.77,z+.083,.344,.047,.031,shutter)
  }
  for(const y of [1.428,2.144])panel(m,x,y,z+.107,.792,.017,0,0xc8c9bf)
  m.box(x,.974,z+.075,1.032,.073,.183,trim)
}

function landing(m,b,near){
  m.place(shift(b,0,back,Math.PI))
  for(const x of [-.38,6.25])sash(m,x,0,near,false)
  if(!near){
    // Plain clapboard return projecting toward College, beside the deck.
    const [x,z,w,d]=rearBay
    m.box(-x,-.038,back-z,w,2.533,d,siding,finish.siding)
    gable(m,-x,-.655,w+.42,4.02,2.464,1.036,roof,siding,trim,finish.siding,finish.shingle)
    m.box(-x,2.393,.628,w+.329,.081,1.386,trim,0,0,true)
    m.box(1.426,.617,.023,1.025,2.008,.11,trim)
    panel(m,1.426,.729,.085,.829,1.824,finish.door,0xd3cec6)
    m.box(1.36,.448,.927,3.243,.184,1.911,wood,72,72,true)
    for(const x of [-.166,2.886]){
      for(const z of [.156,1.799])m.box(x,-.039,z,.123,1.549,.123,wood)
      m.box(x,1.506,.977,.117,.085,1.8,wood)
    }
    m.box(1.36,1.507,1.837,3.254,.085,.136,wood)
  }else{
    for(let i=1;i<18;i++)m.box(-.166+i*3.052/18,.614,1.828,.044,.909,.049,wood)
    for(const x of [-.166,2.886])for(let i=1;i<10;i++)
      m.box(x,.614,.153+i*.165,.047,.903,.045,wood)
    const dish=sculpture(m,2.73,1.659)
    dish.rod([0,1.394,0],[0,2.066,0],.028,.028,iron,5)
    dish.round(0,2.164,0,.298,.259,.085,0xdedbd5,8,4)
    dish.rod([0,2.001,.048],[.013,2.14,.342],.019,.023,iron,5)
  }
  m.place(b)
}

function doorstep(m){
  m.box(door+.344,1.355,4.921,.066,.117,.077,0xb79a65)
  m.box(door+.827,2.092,4.916,.151,.256,.18,iron)
  m.box(door+.827,2.13,5.014,.109,.149,.04,0xffe6a2)
  const ring=(i,r)=>{
    const a=i*Math.PI/6
    return [door+r*Math.cos(a),1.986+r*Math.sin(a),4.954]
  }
  for(let i=0;i<12;i++)m.face(ring(i,.224),ring(i+1,.224),ring(i+1,.112),ring(i,.112),0,
    i%2?0x34553b:0x466345)
  for(const s of [-1,1])m.box(door+s*.059,1.771,4.965,.088,.094,.036,0xb28055)
  // Folding porch chair and wheeled bin at the far jamb.
  m.box(-2.23,.829,5.31,.542,.046,.477,0x3b72a8,0,0,true)
  m.box(-2.23,.864,5.09,.543,.44,.053,0x3469a0)
  for(const x of [-2.444,-2.016])for(const z of [5.132,5.49])
    m.box(x,.424,z,.037,.408,.037,iron)
  m.box(8.991,.074,4.118,.589,.908,.658,0x373d34)
  m.box(8.991,.969,4.118,.665,.072,.713,0x30312a)
  for(const s of [-1,1])m.box(8.991+s*.237,.003,3.878,.127,.182,.172,iron)
  for(const [x,z,r,h] of [[-2.67,5.84,.59,.728],[.235,5.577,.737,.767],[1.238,5.35,.342,.406]])
    shrub(m,x,z,r,h)
  for(const [x,z,h] of [[-8.731,4.884,2.796],[8.69,3.539,2.657]]){
    m.box(x,.092,z,.085,h-.09,.089,trim)
    m.box(x,.076,z+.129,.106,.109,.321,trim)
  }
}

// Low garden fence, small wheeled toy and red plastic slide beside the walk.
function play(m){
  const fence=0x322e2b,ruby=0xdb493a,blue=0x2667ad,cream=0xe2c895
  for(const z of [5.48,7.757]){
    m.box(-5.42,.561,z,3.62,.021,.023,fence)
    for(let i=0;i<=5;i++)m.box(-7.23+i*.724,-.009,z,.023,.579,.024,fence)
  }
  for(const x of [-7.23,-3.61]){
    m.box(x,.557,6.618,.023,.024,2.277,fence)
    for(const z of [6.232,7.003])m.box(x,-.009,z,.023,.574,.025,fence)
  }
  m.box(-7.94,.484,6.372,.599,.113,.507,ruby,0,0,true)
  for(const s of [-1,1]){
    const x=-7.94+s*.269
    m.box(x,-.014,6.285,.078,.923,.393,cream)
    m.box(x,.564,6.525,.065,.244,.157,cream)
  }
  const chute=(s,t)=>[-7.94+s*.285,.595-.549*t,6.62+1.232*t]
  const lip=(s,t)=>{const p=chute(s,t);p[1]+=.086;return p}
  m.face(chute(-1,1),chute(1,1),chute(1,0),chute(-1,0),0,ruby)
  m.face(chute(-1,0),chute(1,0),chute(1,1),chute(-1,1),0,0xb53323)
  for(const s of [-1,1]){
    const a=chute(s,1),b=chute(s,0),c=lip(s,0),d=lip(s,1)
    m.face(a,b,c,d,0,ruby)
    m.face(d,c,b,a,0,ruby)
  }
  m.box(-5.496,.148,6.968,.729,.208,.344,blue)
  m.box(-5.214,.343,6.968,.191,.261,.315,0x5a913d)
  m.box(-5.672,.371,6.968,.035,.347,.038,iron)
  m.box(-5.672,.685,6.968,.178,.046,.223,cream)
  const toy=sculpture(m,-5.496,6.968)
  for(const s of [-1,1])for(const t of [-1,1])
    toy.round(.231*s,.128,.193*t,.137,.137,.073,0x202124,6,3)
}

function grounds({patch,area}){
  // Parallel to the long surveyed East Street segment. The verge stops
  // at the garage entrance and the footway crosses it at the same level.
  const edge=x=>10.818614+.006114*x
  // End the last slab on the angled return of the utility walk.
  const end=35.27
  const corner=(x,d)=>{
    const z=edge(x)-d
    return [x>35?x-end+35.115+(z-6.375)*.038189:x,z]
  }
  const strip=(a,b,offset,depth,h,c,t=surface.stone)=>{
    patch([corner(a,offset),corner(b,offset),corner(b,offset+depth),corner(a,offset+depth)],h,c,t)
  }
  const a=2.197,b=9.035
  // Extend the curb and footway past the hedge to the narrow concrete
  // return by the brick building. The road stays at its surveyed width.
  patch([corner(-11.5,2.09),corner(end,2.09),[35.02,4.12],[-11.5,4.12]],-.009,0x788849,surface.grass)
  area(-.5,-.415,22,9.07,0,0x788849,surface.grass,-.009)
  for(const [l,r] of [[-11.5,a],[b,end]]){
    strip(l,r,0,.32,.012,0xb5aa99)
    strip(l,r,.32,.57,-.009,0x788849,surface.grass)
    strip(l,r,.89,1.2,.012,0xc5bba9)
    const n=Math.round((r-l)/1.452)
    for(let i=1;i<=n;i++){
      const x=l+(r-l)*i/n
      strip(x-.023,x,.89,1.2,.018,0x8d806e)
    }
  }
  patch([[a,edge(a)],[b,edge(b)],[b,3.442],[a,3.442]],.012,0xc3b59e,surface.stone)
  for(const z of [.32,.89,2.09,4.59])strip(a,b,z,.02,.018,0x978b7a)
  area(5.616,7.135,.022,7.386,0,0x918573,surface.stone,.019)
  area(.109,7.143,4.176,1.215,0,0xb9ab98,surface.stone,.012)
  area(door,6.217,1.218,.637,0,0xb9ab98,surface.stone,.012)
  area(-.157,7.143,.018,1.215,0,0x908270,surface.stone,.018)
  area(.499,5.594,2.572,1.284,0,0x785d47,surface.grass,.002)

  // Two tapered slabs pass behind the hydrant in the gap to the
  // five-unit row. The last edge matches its oblique curb and lawn.
  const ends=[
    [0,.32,.89,2.09,edge(-11.5)-4.12].map(d=>[-11.5,edge(-11.5)-d]),
    [edge(-12.85),10.367,9.121,7.917,4.12].map(z=>[-12.85,z]),
    [[-14.044,10.723],[-14.053,10.28],[-14.063,9.778],[-14.085,8.622],[-14.194,3.007]]
  ]
  for(let i=1;i<ends.length;i++){
    const l=ends[i-1],r=ends[i]
    for(const [j,h,color,t] of [[0,.007,0xb9af9f],[1,-.009,0x788849,surface.grass],
      [2,.01,0xbfb5a2],[3,-.009,0x788849,surface.grass]])
      patch([l[j],r[j],r[j+1],l[j+1]],h,color,t??surface.stone)
    const [[x,z],[u,v]]=l.slice(2)
    patch([[x,z],[x-.019,z],[u-.019,v],[u,v]],.016,0x928979,surface.stone)
  }
}

export const bend30={
  x:391.21,z:366.81,angle:2.69278,open:true,plan:grounds,
  draw(m,b,near){
    m.place(b)
    if(!near)shell(m,b)
    for(const x of [-6.74,-3.15,.307])sash(m,x,front,near)
    landing(m,b,near)
    if(near){doorstep(m);play(m)}
  },
  collide(solid){
    solid(...house)
    solid(...wing)
    solid(...rearBay)
    solid(-1.36,-5.767,3.243,1.911)
    solid(-5.42,6.618,3.62,2.277)
    solid(-7.94,6.975,.612,1.758)
    solid(8.991,4.118,.655,.704)
    solid(-2.23,5.31,.542,.477)
  }
}
