import {white,shift,turn,metal,black,iron,panel,panes,courses,entrance,vent,pylon,concrete,pot,flat,fence} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {mansard,serviceDoor} from './architecture.js'

function barberLettering(c,w,h){
  const gold='#eda475',face='bold 1em Arial'
  type(c,'BULLITT',w*.219,h*.525,w*.421,h*.697,gold,face)
  type(c,'BARBER',w*.643,h*.525,w*.41,h*.697,'#fffcf2',face)
  type(c,'CO',w*.924,h*.525,w*.143,h*.697,gold,face)
}
function barberPole(c,w,h){
  c.save()
  c.fillStyle='#fffcf8'
  c.fillRect(.23*w,.058*h,.54*w,.884*h)
  c.beginPath()
  c.rect(.25*w,.08*h,.5*w,.84*h)
  c.clip()
  for(let j=0;j<7;j++){
    c.fillStyle=j%2?'#b34a34':'#355893'
    c.beginPath()
    c.moveTo(.25*w,j*.162*h)
    c.lineTo(.75*w,(j*.162-.137)*h)
    c.lineTo(.75*w,(j*.162-.061)*h)
    c.lineTo(.25*w,(j*.162+.076)*h)
    c.fill()
  }
  c.restore()
}
const barber=parcel(54,{
  turns:1,type:'shop',name:'Bullitt Barber Co.',height:4.145,roofColor:0x727766,
  plan({area,row,walk}){
    area(-.69,4.699,20.13,32.5,-.021,0x77746f)
    row(-.71,10.006,6,0,[0,5],2.76)
    walk(0,6.732,12.95,.88)
  },
  draw(m,b,near){
    m.place(b)
    const gray=0x393a3e,copper=0xb36636
    if(!near){
      flat(m,0,0,12.58,12.55,3.72,0x7f7b6d,finish.siding,0x54634e)
      courses(m,0,.006,6.302,12.59,2.965,0x45464b,finish.brick)
      m.box(0,2.61,6.496,12.92,.211,.753,0x262628,0,0,true)
      m.box(0,2.665,6.896,13.06,.198,.157,copper)
      m.face([-6.46,2.849,6.924],[6.46,2.849,6.924],[6.46,4.173,6.506],[-6.46,4.173,6.506],metal,gray)
      for(const s of [-1,1]){
        m.place(shift(b,s*6.46,6.418,s*turn))
        const end=[[s*.414,2.849,0],[-s*.506,2.849,0],[-s*.088,4.173,0],[s*.414,4.173,0]]
        if(s>0)end.reverse()
        m.face(...end,0,gray)
      }
      m.place(b)
      m.box(0,4.121,6.247,12.945,.111,.642,gray)
      m.sign(0,3.54,6.78,10.453,.921,barberLettering,-.3157)
      entrance(m,-4.962,.045,6.396,1.063,2.342,white,false)
      for(const [x,w] of [[-2.118,3.957],[2.075,3.5]])panes(m,x,.851,6.394,w,1.478,w>3.6?3:2,black,2)
      m.box(4.413,.031,6.378,1.099,2.464,.129,black)
      m.sign(.096,1.824,6.539,.273,.678,barberPole)
      m.place(shift(b,0,0,Math.PI))
      serviceDoor(m,-4.75,6.276,0x594e46)
    }else{
      for(let i=0;i<6;i++)m.box(-7.61+i*2.76,.021,7.469,2.035,.134,.172,0xc8bbaa,concrete)
      pot(m,5.672,.064,6.987,.439)
      panel(m,-4.962,.186,6.478,.84,.264,0,0x6a5e55)
      m.sign(-4.962,1.76,6.491,.786,.241,{text:'BULLITT BARBER'})
    }
  }
})

const sign={text:'WATCH ME GROW',sub:'CHILDCARE',ink:'#503742',paper:'#f0ebd9',font:'bold 1em Georgia',border:'#6f6253'}
// Outer edge of the mansard and the inset edge above it in winding order.
const roof=[[-21.35,16.736,-19.738,15.117],[-3.874,16.736,-5.493,15.117],
  [-3.874,1.176,-5.493,-.45],[21.34,1.176,19.72,-.45],
  [21.34,-15.142,19.72,-13.521],[-21.35,-15.142,-19.738,-13.521]]
function upperRow(m,frame,n,step){
  m.place(frame)
  for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*step
    m.box(x,4.229,-.731,1.001,1.339,1.044,0x434349,finish.shingle)
    panes(m,x,4.333,-.19,.853,1.058,1,iron,2,87)
    m.box(x,5.531,-.671,1.123,.117,1.174,0x39373c)
  }
}
function arcade(m,b,n,pitch,near){
  m.place(b)
  for(let i=0;i<=n;i++){
    const x=(i-n/2)*pitch
    if(!near){
      m.box(x,0,-.169,.236,3.154,.242,white)
      if(i===n)continue
      panes(m,x+pitch*.353,.784,-1.139,1.565,1.588,2,white)
      entrance(m,x+pitch*.792,.046,-1.105,1.119,2.386,white,false)
    }else{
      m.box(x,.03,-.169,.319,.213,.329,0xd2c8b7,concrete)
      m.box(x,2.763,-.169,.51,.176,.347,white)
      if(i<n)m.box(x+pitch*.792,2.538,-1.067,.516,.143,.294,iron)
    }
  }
  if(!near)m.box(0,2.942,-.665,n*pitch+.497,.212,1.342,0xd4cabb,0,0,true)
}
const dayCare=parcel(56,{
  type:'school',turns:2,name:'Watch Me Grow Childcare',height:7.33,roofColor:0x616161,open:true,
  plan({area,walk,row,tree}){
    area(10.758,12.131,31.624,23.573,.012,0x84817d,surface.old,-.026)
    walk(8.311,1.378,25.479,2.742)
    walk(-3.952,8.369,2.971,15.919)
    row(8.911,5.448,7,0,[0,1,3,4,6],2.862,5)
    row(8.95,13.395,7,Math.PI,[0,1,2,4,5,6],2.88)
    area(10.017,28.047,21.748,16.113,-.083,0x827c77,surface.old,-.019)
    row(10.482,29.275,4,-turn-.079,[0,1,2,3],2.72)
    area(21.85,22.034,5.114,37.314,-.133,0x817a75)
    area(23.927,-.157,5.793,33.653,-.015,0x817a75)
    tree(-8.44,24.61,12.48,0,1.01)
    tree(-17.128,23.981,10.34,0,.92)
  },
  collide(solid,post){
    solid(0,-7.43,42.38,15.089)
    solid(-13.123,7.91,16.091,17.36)
    solid(-6.6,-15.804,8.923,1.701)
    for(let i=0;i<7;i++)post(-3.76+i*4.102,1.006,.134)
    for(let i=0;i<5;i++)post(-4.036,15.998-i*3.695,.134)
    for(const u of [-.91,.91])post(7.196+u,36.938,.08)
    solid(-12.37,26.256,15.912,15.365)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      const wall=0xddd3be
      m.box(0,-.043,-7.43,42.38,3.213,15.089,wall,finish.siding)
      m.box(-13.123,-.04,7.91,16.091,3.198,17.36,wall,finish.siding)
      m.box(-6.6,0,-15.804,8.923,3.944,1.701,0xc8b9a4,finish.siding)
      mansard(m,roof,3.183,7.221,0x55545a)
      // The mansard carries the vertical rim. Join the flat roof inside it.
      const top=([,,x,z])=>[x,7.265,z]
      const corner=[roof[0][2],7.265,roof[2][3]]
      m.face(corner,top(roof[3]),top(roof[4]),top(roof[5]),3,0xb6b3af)
      m.face(top(roof[0]),top(roof[1]),top(roof[2]),corner,3,0xaba8a4)
      upperRow(m,shift(b,9.322,1.176),5,4.415)
      upperRow(m,shift(b,-3.874,8.871,turn),3,4.32)
      m.place(b)
      for(const [x,z] of [[-12.5,8.51],[-12.61,-.342],[2.12,-5.31],[13.62,-5.86]])vent(m,x,7.266,z,.615,.55,.13)
      for(const u of [-17.623,-13.44,-8.93])panes(m,u,.942,16.613,1.631,1.337,2,white)
      pylon(m,b,7.196,36.938,.814,2.216,1.734,1.016,sign,0x625144,.114,.91)
      for(const [x,z,w,a] of [[-12.376,33.925,15.97,0],[-4.442,26.249,15.404,turn],[-20.28,26.26,15.428,turn]]){
        m.place(shift(b,x,z,a))
        fence(m,0,0,w,1.818,white,2)
        m.box(0,.084,0,w,1.533,.112,white,metal)
      }
    }
    arcade(m,shift(b,8.546,1.176),6,4.102,near)
    arcade(m,shift(b,-3.874,8.608,turn),4,3.695,near)
  }
})

export const courtyard=[barber,dayCare]
