import {turn,shift,white,iron,panes,entrance,vent,rail,metal,bollard} from '../kit.js'
import {type} from '../lettering.js'
import {finish} from '../village/finishes.js'
import {sculpture} from '../../sissyPatio.js'
import {serviceDoor} from './architecture.js'
import {parcel} from './survey.js'

const terracotta=0xca7645,gray=0x696057,red=0x9d2b31,frame=0x242329,cream=0xe8d6b7
const pole=[-30.48,16.17,-1.19]
const tables=[-5.281,-2.679,-.037,2.004]
export const terraceBench=[4.533,10.892]
const rails=[[-.199,13.696,11.961,.063],[-6.16,11.769,.071,3.827],[5.777,12.906,.069,1.599]]
function emblem(c,w,h){
  const oval=(v,a,b,color)=>{
    c.beginPath();c.ellipse(w*.5,h*v,w*a,h*b,-.112,0,Math.PI*2);c.fillStyle=color;c.fill()
  }
  oval(.544,.471,.408,'#5194bf')
  oval(.432,.466,.388,'#f6a04a')
  oval(.483,.455,.389,'#fff8dd')
  oval(.479,.424,.355,'#c23137')
  type(c,'DQ',w*.498,h*.483,w*.589,h*.489,'#fdf6e4','italic bold 1em Georgia')
}
const grille={text:'Grill & Chill',paper:'#312d2b',ink:'#fff7db',font:'italic bold 1em Arial'}
function sign(m,x,y,z,w,h){
  m.sign(x,y,z,w,h,emblem)
  m.sign(x,y-.768*h,z,w*1.16,h*.407,grille)
}

function umbrella(m,x){
  const {rod,round}=sculpture(m,x,12.068)
  rod([0,.061,0],[0,2.822,0],.039,.033,frame,8)
  rod([0,1.342,0],[0,2.543,0],.256,.081,red,10)
  rod([0,1.401,0],[0,1.438,0],.261,.254,0x66262b,10)
  round(0,2.556,0,.086,.137,.088,red)
  for(const s of [-1,1]){
    for(const z of [-.258,.258])rod([s*.662,0,z],[s*.662,.436,z],.032,.032,iron,6)
    m.box(x+.663*s,.421,12.068,.456,.065,.608,iron)
    m.box(x+.876*s,.47,12.068,.043,.379,.608,iron)
  }
  rod([0,.013,0],[0,.73,0],.09,.069,iron,8)
  rod([0,.732,0],[0,.804,0],.548,.548,frame,12)
}
// The pale roof behind the taller storefront drains toward the service yard.
// Continue it over the dining room, stopping short of the pickup window.
function restaurantRoof(m){
  const roof=z=>4.489+.01*z
  m.box(-.34,-.051,-.62,15.111,4.442,16.471,gray,62)
  m.box(.546,-.041,8.628,13.27,4.573,2.561,gray,62)
  for(const [l,r,a,b] of [[-7.901,7.219,-8.861,7.615],[-6.089,7.181,7.615,9.908]]){
    m.face([l,roof(b),b],[r,roof(b),b],[r,roof(a),a],[l,roof(a),a],3,0xe3e0da)
  }
  // The low parapet encloses the mechanical equipment on the three gray walls.
  m.box(-.34,4.298,-8.816,15.127,.538,.169,gray)
  m.box(-.34,4.805,-8.82,15.214,.072,.223,0xafa799)
  for(const [x,z,d] of [[-7.838,-6.721,4.299],[7.151,-6.05,5.667]]){
    m.box(x,4.32,z,.148,.512,d,gray)
    m.box(x,4.79,z,.205,.077,d,0xafa799)
  }
  for(const [x,z] of [[-5.13,-5.517],[-5.12,6.066],[2.493,.021],[2.472,6.125]])
    vent(m,x,roof(z)-.018,z,1.578,1.818,.847)
  for(const [x,z] of [[-4.841,-1.852],[-4.096,1.428],[-2.898,1.773],[1.238,-1.16]]){
    m.box(x,roof(z)-.016,z,.587,.391,.619,0x746f6d)
    m.box(x,roof(z)+.321,z,.762,.104,.794,0xa7a396)
  }
}
function tower(m){
  // Lay the stacked stone as courses so it keeps its scale up the tower.
  m.box(.093,-.03,9.724,4.194,5.65,1.716,0x977b60,finish.ashlar)
  for(let i=0;i<4;i++){
    const y=i*1.4
    m.box(.093,y,9.736,4.215,1.4,1.737,i%2?0xb49575:0xae906f,finish.ashlar)
  }
  m.box(.093,5.54,9.735,4.312,.205,1.864,0xb5997a)
  m.box(.093,5.714,9.735,4.548,.179,1.976,cream)
  m.box(.093,5.867,9.735,4.651,.093,2.011,0x98846a)
  m.box(.093,3.333,10.71,2.919,.648,.203,cream)
  sign(m,.093,4.75,10.833,2.468,1.424)
}

const walls=[[-.34,-.62,15.111,16.471],[.546,8.628,13.27,2.561],[.093,9.728,4.211,1.732]]
const restaurant=parcel(158,{
  turns:2,type:'shop',name:'Dairy Queen',height:5.96,roofColor:0xe3e0da,open:true,
  outline:[-.169,.566,14.997,18.823],footprints:walls,
  plan({area,row,walk}){
    area(-.652,1.904,28.513,30.909,0,0x555252)
    area(1.248,19.216,24.589,9.678,0,0x555252)
    walk(-.487,11.777,15.04,4.672)
    walk(7.918,6.868,1.587,10.437)
    walk(7.961,16.827,1.501,10.764)
    // The plaza aisle runs behind the angled side spaces.
    row(10.223,-3.138,4,turn-.047,[0,1],2.967)
    row(-.701,16.938,4,0,[2],3.18,1)
    row(-14.725,6.226,6,-turn,[0,2,4],2.984)
  },
  collide(solid,post){
    for(const wall of walls)solid(...wall)
    for(const parts of rails)solid(...parts)
    for(const x of tables)post(x,12.068,.573)
    solid(.221,-11.976,11.703,.165)
    solid(-5.604,-10.282,.176,3.545)
    solid(5.999,-10.282,.176,3.545)
    solid(.29,-14.545,6.9,4.848)
    post(pole[0],pole[1],.54)
    for(const z of [-.427,3.706])post(-8.51,z,.115)
    for(const z of [4.435,8.157])post(8.499,z,.103)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      // The drive-up elevation steps back before the terrace. There is
      // no central door on the tower. Enter from the plaza side.
      restaurantRoof(m)
      m.box(.546,3.513,9.91,13.349,1.541,.224,terracotta)
      m.box(7.191,3.511,3.321,.182,1.548,13.159,terracotta)
      m.box(-6.073,3.51,8.694,.174,1.534,2.633,terracotta)
      m.box(-6.96,3.242,7.63,2.053,1.523,.201,terracotta)
      m.box(-7.89,3.243,1.577,.148,1.522,12.29,terracotta)
      m.box(.542,5.032,9.899,13.454,.081,.294,0xa86144)
      m.box(.529,3.264,10.135,14.219,.267,1.28,frame,0,0,true)
      m.box(.529,3.48,10.779,14.247,.059,.071,red)
      m.box(-6.997,3.115,7.977,2.371,.288,1.001,iron,0,0,true)
      m.box(7.534,3.256,3.527,.984,.259,13.156,frame,0,0,true)
      tower(m)
      for(const x of [-4.018,4.197])panes(m,x,1.048,9.97,1.395,1.841,1,frame,1,71)
      m.place(shift(b,7.216,0,turn))
      entrance(m,-6.313,.044,.066,2.428,2.724,frame)
      panes(m,-8.549,.734,.065,1.697,2.188,1,frame,1,71)
      panes(m,-3.313,.812,.064,2.364,2.178,2,frame,1,71)
      serviceDoor(m,5.74,.036,0x4a453e)
      m.place(shift(b,-7.909,0,-turn))
      panes(m,1.643,1.104,.061,2.648,1.477,2,frame)
      m.box(1.643,.999,.192,2.819,.094,.487,frame)
      m.box(1.643,2.84,.532,4.306,.218,1.201,0x386f91,metal,0,true)
      m.box(1.643,2.986,1.112,4.353,.112,.144,white)
      for(const x of [-.427,3.706])bollard(m,x,.601)
      m.place(b)
      for(const x of [-5.604,5.999])m.box(x,.014,-10.282,.176,2.121,3.545,0xc0ad95)
      m.box(.221,.014,-11.976,11.703,2.124,.165,0xc0ad95)
      m.box(.29,.021,-14.545,6.9,1.904,4.848,0x887963,63,5)
      for(const [x,z,w,d] of rails)m.box(x,.981,z,w,.064,d,frame)
      for(const z of [4.435,8.157])bollard(m,8.499,z,frame)
      m.place(shift(b,...pole))
      for(const x of [-.43,0,.43])m.box(x,-.06,0,.19,3.48,.22,iron)
      m.box(0,3.16,0,2.88,1.11,.54,frame)
      m.box(0,4.25,0,.32,2.62,.34,iron)
      m.box(0,4.978,0,3.691,.84,.49,cream)
      m.box(0,6.32,0,1.86,1.06,.38,iron)
      for(const a of [0,Math.PI]){
        m.place(shift(b,pole[0],pole[1],pole[2]+a))
        sign(m,0,6.851,.263,3.139,1.879)
      }
    }else{
      for(const [x,z,w,d] of rails){
        m.place(shift(b,x,z,d>w?turn:0))
        rail(m,0,.019,0,Math.max(w,d),1.014,frame,.158)
      }
      m.place(b)
      for(const x of tables)umbrella(m,x)
      for(const x of [-4.018,4.197]){
        m.box(x,1.304,10.073,.895,1.323,.027,white)
        m.box(x,2.411,10.091,.887,.192,.025,red)
        m.box(x,1.45,10.102,.632,.687,.014,x>0?0xbf5a3c:0xc69b5a)
      }
      for(const x of [-5.431,5.828]){
        m.box(x,3.033,10.023,.141,.213,.219,iron)
        m.box(x,3.005,10.07,.128,.068,.157,cream)
      }
    }
  }
})
export const dairy=[restaurant]
