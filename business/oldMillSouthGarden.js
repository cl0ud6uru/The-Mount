import {shift,shrub} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The last two sidewalk corners meet the shop terrace at its local x=-6.5.
const swing=[10.53,-6.95,.18],crossing=[12.98,14.58,1.42]
const ornamental=[9.95,-3.11]

function grounds({patch,area}){
  area(2.93,1.84,27.86,26.88,0,0x7a864b,surface.grass,.003)
  for(const s of [-1,1])area(3.39*s,5.57,3.74,1.78,0,0x66503c,surface.grass,.012)
  // A narrow concrete path widens at the public walk.
  area(0,11.19,1.43,8.18,0,0xb3a792,surface.stone,.018)
  patch([[-.715,15.28],[.715,15.28],[.812,15.96],[-.812,15.96]],.018,0xb3a792,surface.stone)

  // The gray asphalt flares out by the curb. Carry the footpath across it.
  const lane=(a,b,c,d)=>patch([a,b,c,d],.009,0x8e8780,surface.old)
  const left=[17.12,11.29],right=[21.8295,11.27]
  lane([16.95,-12.47],[21.6933,-12.47],right,left)
  lane(left,right,[21.854,15.527],[16.55,15.558])
  lane([16.55,15.558],[21.854,15.527],[21.866,17.65],[16.06,17.639])

  // Follow the bend in the public road and return to the town sidewalk
  // on the southern edge of the property.
  const stations=[[-15.2,16.09,1.92],[-10.8,15.89,1.22],[-4.96,15.90,1.22],
    [9.49,15.506,1.22],[16.55,15.558,1.22],[21.854,15.52652,1.22]]
  for(let i=1;i<stations.length;i++){
    const [x,z,w]=stations[i-1],[u,v,d]=stations[i],n=Math.round((u-x)/1.43)
    const at=(t,a=0)=>[x+(u-x)*t+(i===stations.length-1?.00574*t*a:0),z+(v-z)*t+a]
    patch([at(0,-.29),at(1,-.29),at(1,d+.58),at(0,i===1?w:w+.58)],-.004,0x7d814e,surface.grass)
    patch([at(0),at(1),at(1,d),at(0,w)],.022,0xb9ae9f,surface.stone)
    for(let j=1;j<=n;j++){
      const t=j/n,k=.021/(u-x),span=w+(d-w)*t
      patch([at(t-k),at(t),at(t,span),at(t-k,span)],.026,0x8d8275,surface.stone)
    }
  }
}

// White tubular A-frame with a flat seat and a red two-person glider.
function playset(m,b,near){
  m.place(shift(b,...swing))
  const {rod}=sculpture(m,0,0)
  const ivory=0xdeddd0,red=0x983e32
  if(!near){
    rod([-1.54,2.12,0],[1.54,2.12,0],.039,.039,ivory,6)
    for(const s of [-1,1])for(const l of [-1,1])
      rod([1.68*s,-.02,.89*l],[1.46*s,2.12,0],.033,.029,ivory,5)
  }else{
    for(const s of [-1,1]){
      rod([1.602*s,.72,-.59],[1.602*s,.72,.59],.022,.022,ivory,5)
      rod([-.73+s*.251,2.11,0],[-.73+s*.215,.476,0],.009,.009,0x666155,4)
      rod([.68,2.1,.194*s],[.68,.48,.402*s],.021,.021,red,5)
      m.box(.68,.465,.385*s,.366,.065,.24,red,0,0,true)
      m.box(.68,.389,.395*s,.239,.08,.13,ivory)
      m.box(.68,.89,.344*s,.336,.038,.038,ivory)
    }
    m.box(-.73,.442,0,.46,.054,.183,0x557c68,0,0,true)
    m.box(.68,.392,0,.115,.094,.87,red,0,0,true)
  }
  m.place(b)
}

function pedestrian(c,w,h){
  c.scale(w/100,h/100)
  c.strokeStyle=c.fillStyle='#222422'
  c.lineJoin='round'
  c.lineWidth=2.1
  c.beginPath();c.moveTo(50,4);c.lineTo(96,50);c.lineTo(50,96);c.lineTo(4,50);c.closePath();c.stroke()
  c.beginPath();c.arc(48,30,5,0,Math.PI*2);c.fill()
  c.lineWidth=5.3;c.lineCap='round'
  for(const [x,y,u,v] of [[48,39,36,48],[36,48,34,55],[49,40,59,50],[59,50,67,49],
    [49,39,52,55],[52,55,40,70],[52,55,61,71]]){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  }
}

// Fluorescent warning diamond facing vehicles heading away from downtown.
function crossingSign(m,b,near){
  m.place(shift(b,...crossing))
  if(!near){
    m.box(0,-.025,0,.079,3.18,.079,0x494237)
    m.box(0,.006,0,.153,.52,.153,0x3e352c)
    m.box(0,2.114,.057,.662,.251,.035,0xd8ea49,0,0,true)
    for(const s of [-1,1]){
      const z=.06+s*.013
      m.face([0,2.395,z],[s*.561,2.956,z],[0,3.517,z],[-s*.561,2.956,z],0,s>0?0xd8ea49:0x93928b)
    }
  }else{
    m.sign(0,2.956,.079,1.12,1.12,pedestrian)
    m.sign(0,2.238,.081,.612,.21,{text:'AHEAD',ink:'#252825'})
    m.box(0,.52,.041,.036,1.58,.012,0xd2d953)
  }
  m.place(b)
}

export const garden={
  draw(m,b,near){
    m.place(b)
    playset(m,b,near)
    crossingSign(m,b,near)
    if(near){
      for(const s of [-1,1])for(const [x,z,r,h] of [[2.18,6.01,.82,1.18],
        [3.08,5.76,.91,1.29],[4.05,5.51,.887,1.19],[4.81,5.03,.655,1.06]])
        shrub(m,s*x,z,r,h+.28,-.025)
      const [x,z]=ornamental,{rod}=sculpture(m,x,z)
      for(const s of [-1,1])rod([0,-.01,0],[s*.27,1.71,s*.131],.066,.028,0x594833,5)
      shrub(m,x,z,.714,1.193,1.21)
      // Low weathered stump between the condenser and the ornamental.
      const stump=sculpture(m,10.61,1.12)
      stump.rod([0,-.006,0],[0,.262,0],.525,.445,0x67503c,9)
      stump.rod([0,.263,0],[0,.273,0],.36,.36,0x877053,9)
    }
    m.place(b)
  },
  plan:grounds,
  collide(solid,post){
    for(const s of [-1,1])solid(s*3.4,5.58,3.66,1.47)
    solid(swing[0],swing[1],3.42,1.78,swing[2])
    post(crossing[0],crossing[1],.108)
    post(...ornamental,.122)
    post(10.61,1.12,.474)
  }
}
