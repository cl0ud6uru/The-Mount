// Snapp Street. The high cabinet and porch plaque share the same painted face.
import {shift,turn,white} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'

const pole=[9.6,10.55],seat=[1.62,5.06]
const navy='#1b3264',paper='#f6f5ed',iron=0x262627,oak=0x816245

function shelter(c,w,h){
  c.save()
  c.scale(w/100,h/100)
  c.fillStyle=paper
  c.fillRect(0,0,100,100)
  c.strokeStyle=navy
  c.lineWidth=1.7
  c.beginPath()
  c.moveTo(12,5)
  c.lineTo(88,5)
  c.lineTo(86,9)
  c.lineTo(86,65)
  c.quadraticCurveTo(86,70,81,70)
  c.lineTo(54,70)
  c.quadraticCurveTo(51,70,50,74)
  c.quadraticCurveTo(49,70,46,70)
  c.lineTo(19,70)
  c.quadraticCurveTo(14,70,14,65)
  c.lineTo(14,9)
  c.closePath()
  c.stroke()
  c.fillStyle=navy
  c.beginPath()
  c.moveTo(18,9)
  c.lineTo(82,9)
  c.lineTo(82,49)
  c.bezierCurveTo(72,59,61,44,50,47)
  c.bezierCurveTo(39,48,30,58,18,51)
  c.fill()
  c.fillStyle='#c63742'
  c.beginPath()
  c.moveTo(18,55)
  c.bezierCurveTo(30,62,39,52,50,51)
  c.bezierCurveTo(61,48,72,63,82,53)
  c.lineTo(82,66)
  c.lineTo(55,66)
  c.lineTo(50,68)
  c.lineTo(45,66)
  c.lineTo(18,66)
  c.fill()
  type(c,'SHELTER',50,25,60,11,'#fff','bold 1em Georgia')
  type(c,'INSURANCE',50,36,59,7.6)
  type(c,'AUTO • HOME • LIFE',50,86,91,10.2,navy)
  c.restore()
}

// The coverage line occupies the lower insert in place of a personal name.
const lower={text:'BUSINESS',paper,ink:navy}
function roadside(m,b,near){
  const heading=-turn-.173,base=2.87
  m.place(shift(b,...pole,heading))
  const {rod}=sculpture(m,0,0)
  if(!near){
    rod([0,-.045,0],[0,base+.02,0],.088,.081,0x1b2027,9)
    m.box(0,base,0,1.58,2.29,.205,0xb4b6b5,0,0,true)
  }else{
    rod([0,base-.054,0],[0,base+.008,0],.124,.123,iron,8)
    m.box(0,base+.431,0,1.577,.041,.237,white,0,0,true)
    m.box(0,base+2.268,0,1.595,.035,.224,0xd0ceca,0,0,true)
  }
  if(!near)for(const angle of [heading,heading+Math.PI]){
    m.place(shift(b,...pole,angle))
    m.sign(0,base+1.365,.112,1.52,1.76,shelter)
    m.sign(0,base+.234,.112,1.52,.366,lower)
  }
  m.place(b)
}

// Openwork cast iron between the two back rails. Draw both sides from
// the same tile to keep the small curls visible without dozens of tubes.
function tracery(c,w,h){
  c.save()
  c.scale(w/240,h/68)
  c.translate(120,34)
  c.lineWidth=4
  c.lineCap='round'
  c.strokeStyle='#282524'
  c.fillStyle='#3b342e'
  for(const s of [-1,1]){
    c.save()
    c.scale(s,1)
    c.beginPath()
    c.moveTo(0,34)
    c.bezierCurveTo(22,34,21,-29,50,-29)
    c.bezierCurveTo(78,-29,91,27,119,27)
    c.moveTo(0,-34)
    c.bezierCurveTo(22,-34,21,29,50,29)
    c.bezierCurveTo(78,29,91,-27,119,-27)
    c.moveTo(120,0)
    c.bezierCurveTo(105,-3,104,-24,87,-24)
    c.bezierCurveTo(67,-24,69,-3,84,-9)
    c.moveTo(120,0)
    c.bezierCurveTo(105,3,104,24,87,24)
    c.bezierCurveTo(67,24,69,3,84,9)
    c.stroke()
    c.restore()
  }
  for(const x of [-50,0,50]){
    c.save()
    c.translate(x,0)
    for(let i=0;i<6;i++){
      c.beginPath()
      c.ellipse(0,-11,4.4,8.2,0,0,Math.PI*2)
      c.stroke()
      c.rotate(Math.PI/3)
    }
    c.beginPath()
    c.arc(0,0,6,0,Math.PI*2)
    c.fill()
    c.restore()
  }
  c.restore()
}

function bench(m,b){
  m.place(shift(b,...seat))
  for(let i=0;i<5;i++)
    m.box(0,.539+.003*Math.abs(i-2),-.16+i*.091,1.176,.035,.081,i%2?oak:0x917251,0,0,true)
  for(const x of [-.6,.6]){
    const {rod}=sculpture(m,x,0)
    for(const s of [-1,1])
      rod([0,.135,s*.212],[0,.528,s*.157],.022,.029,iron,5)
    m.box(x,.491,.016,.058,.058,.45,iron,0,0,true)
    rod([0,.515,-.141],[0,1.043,-.225],.029,.022,iron,5)
    rod([0,.504,.163],[0,.719,.156],.023,.018,iron,5)
    const arm=[[-.18,.758],[.119,.764],[.194,.749],[.221,.713],[.194,.686],[.16,.693]]
    for(let j=1;j<arm.length;j++){
      const [u,y]=arm[j-1],[v,t]=arm[j]
      rod([0,y,u],[0,t,v],.022,.022,iron,4)
    }
  }
  m.box(0,.601,-.158,1.186,.041,.039,oak,0,0,true)
  m.box(0,.959,-.215,1.187,.049,.04,oak,0,0,true)
  for(const side of [0,Math.PI]){
    m.place(shift(b,seat[0],seat[1]-.187,side))
    m.sign(0,.8,.004,1.177,.333,tracery,side?.159:-.159)
  }
  m.place(b)
}

export const marker={
  draw(m,b,near){
    roadside(m,b,near)
    if(!near){
      m.box(.94,.885,4.55,.62,1.21,.08,0xbdb9af,0,0,true)
      m.sign(.94,1.603,4.597,.556,.922,shelter)
      m.sign(.94,1.018,4.597,.556,.175,lower)
    }else{
      m.box(.94,1.114,4.592,.589,.022,.025,white)
      bench(m,b)
    }
  },
  collide(solid,post,b){
    post(...pole,.13)
    solid(...seat,1.28,.52)
  }
}
