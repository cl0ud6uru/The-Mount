import {sculpture} from '../sissyPatio.js'
import {turn,white,black,iron,shift,board,bollard,panes,awning} from './kit.js'
import {type} from './lettering.js'

// Light boxes face the approaching car. Only the pedestals and guards are
// solid, so an order canopy may extend into a drive-through lane.
function menu(c,w,h){
  c.fillStyle='#f8f5ee';c.fillRect(0,0,w,h)
  c.fillStyle='#262327';c.fillRect(0,0,w,h*.153)
  type(c,'COMBOS',w*.5,h*.077,w*.9,h*.079)
  for(let i=0;i<6;i++){
    const x=w*(i%2?.747:.254),y=h*(.24+.267*Math.floor(i/2))
    c.fillStyle='#9b322e';c.fillRect(x-w*.197,y+h*.063,w*.394,h*.029)
    for(let j=0;j<3;j++){
      c.fillStyle=['#bcb097','#b1a99d','#d8cdb6'][j]
      c.fillRect(x-w*.197,y+h*(.104+.017*j),w*(.38-.051*j),h*.009)
    }
    for(const j of [0,1,2]){
      c.fillStyle=['#dc9439','#834521','#ffb648'][j]
      c.beginPath();c.ellipse(x,y+h*(.033-.023*j),w*.133,h*.022,0,0,Math.PI*2);c.fill()
    }
  }
}

export function orderStation(m,b,x,z,a,accent){
  m.place(shift(b,x,z,a))
  m.box(0,0,0,2.42,.172,1.03,0xb9b09f,66)
  m.box(-.14,.14,0,.21,1.583,.22,iron)
  for(const u of [-.76,-.121,.518])board(m,u,1.649,0,.632,1.473,menu,black,.096)
  m.box(-.115,2.387,0,2.071,.132,.37,black)
  m.box(.731,.167,.352,.345,1.303,.296,black)
  m.box(.731,1.208,.513,.269,.179,.04,0x5e5c58,5)
  m.box(.73,1.468,.385,.388,.059,.416,accent)
  bollard(m,-1.115,.646,accent)
  m.place(b)
}

export function pickup(m,x,z,w=1.65,trim=black,accent=0x343436){
  panes(m,x,1.013,z,w,1.424,2,trim)
  m.box(x,.917,z+.09,w+.117,.109,.366,0xa59f95)
  awning(m,x,2.692,z,w+.61,.723,.199,accent,.148)
  m.sign(x,2.551,z+.136,1.32,.174,{text:'PICK UP',ink:'#fff',paper:'#27252a'})
  for(const s of [-1,1])bollard(m,x+s*(w*.5+.241),z+.34,accent)
}

// The clearance bar projects above the car. Its two ends hang from chains.
export function clearance(m,b,x,z,a,accent=0xe9bb51){
  m.place(shift(b,x,z,a))
  m.box(0,.01,0,.157,3.438,.157,iron)
  m.box(1.373,3.34,0,2.887,.099,.12,iron)
  for(const cx of [.393,2.665])m.box(cx,2.74,0,.034,.672,.031,black)
  sculpture(m,0,0).rod([.27,2.819,0],[2.838,2.819,0],.092,.092,accent,8)
  m.sign(1.544,2.819,.102,1.95,.15,{text:'C L E A R A N C E',ink:'#332b2b'})
  m.place(b)
}
export function direction(m,b,x,z,a,name,ink,sub='DRIVE THRU'){
  m.place(shift(b,x,z,a))
  for(const u of [-.611,.611])m.box(u,.02,0,.088,.922,.089,iron)
  board(m,0,.963,.035,1.59,.827,{text:name,sub,paper:ink},black,.158)
  m.place(b)
}
export function lampRow(m,x,z,y,w,count){
  const {rod}=sculpture(m,x,z)
  for(let i=0;i<count;i++){
    const u=w*((i+.5)/count-.5)
    rod([u,y,.011],[u,y+.143,.353],.028,.028,iron,5)
    m.box(x+u,y+.074,z+.376,.227,.104,.218,iron)
    m.box(x+u,y+.049,z+.369,.166,.037,.151,white,0,0,true)
  }
}
