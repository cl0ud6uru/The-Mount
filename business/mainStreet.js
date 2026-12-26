import {sculpture} from '../sissyPatio.js'
import {shift,turn,board,black,iron,white,metal,brick,glass,panes,panel,courses,entrance,gable,awning,rail,flowerBox,pot,flat,vent} from './kit.js'

const red=0xa7604b,cream=0xeee7dc,pewter=0x53565d,roof=0xb6b6c8
const floristGold={text:'MW Florist',ink:'#ffd778',font:'bold 1em Georgia'}
const navy={paper:'#18325a',ink:'#e8c471',text:'MW',sub:'FLORIST  &  COFFEE',font:'italic bold 1em Georgia'}

function cafeTable(m,x,z){
  const {rod}=sculpture(m,x,z)
  rod([0,.11,0],[0,.81,0],.054,.039,black)
  rod([0,.8,0],[0,.84,0],.49,.49,black,10)
  for(const s of [-1,1]){
    const cx=x+.77*s
    m.box(cx,.48,z,.43,.044,.49,black)
    for(const sign of [-1,1]){
      m.box(cx-.18*s,.1,z+sign*.19,.029,.41,.029,black)
      m.box(cx+.18*s,.1,z+sign*.19,.029,.86,.029,black)
      m.box(cx+.18*s,.71+sign*.111,z,.04,.051,.41,black)
    }
  }
  m.box(x,.84,z,.04,1.58,.04,black)
  const p=(j,r,y)=>[x+Math.sin(j*Math.PI/6)*r,y,z+Math.cos(j*Math.PI/6)*r]
  for(let j=0;j<12;j++){
    const q=k=>p(k,k%2?.182:.245,1.36)
    m.face(q(j),q(j+1),p(j+1,.04,2.37),p(j,.04,2.37),0,j%2?black:0x4f4b50)
  }
}

function driveFlag(c,w,h){
  c.fillStyle='#c84936'
  c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.16);c.quadraticCurveTo(0,0,w,0);c.lineTo(w,h*.962);c.fill()
  c.textBaseline='middle';c.textAlign='center';c.font='900 '+h*.069+'px Arial';c.fillStyle='#fffbef'
  for(const [i,l] of [...'DRIVE THRU'].entries())c.fillText(l,w*.52,h*(.121+i*.085),w*.85)
}

function florist(m,b,near){
  // The public face looks down the long axis. The west wall carries a
  // separate coffee window and the blacktop drive-through lane.
  const front=shift(b,0,0,turn)
  m.place(front)
  if(!near){
    m.box(0,-.05,-1.4,13.7,3.44,36.4,0xffffff,16)
    courses(m,0,.12,16.81,13.7,3.29,red)
    gable(m,0,-1.33,14.24,37.34,3.36,2.64,roof,red,white,brick)
    m.box(0,.018,16.9,13.67,.28,.2,cream)
    // Red brick end, dark industrial glazing and open-air forecourt.
    for(const x of [-5.05,-2.18,2.62,5.37]){
      const w=x===2.62?3.05:2.31
      panes(m,x,.67,16.88,w,2.15,3,iron,3,83)
      for(const s of [-1,1])m.box(x+s*(w*.5+.105),.64,16.89,.185,2.23,.157,iron)
    }
    entrance(m,0,.12,16.87,1.64,2.68)
    m.sign(0,4.867,17.19,4.886,.737,floristGold)
    m.sign(0,4.24,17.19,.64,.57,{...floristGold,text:'&'})
    m.sign(0,3.59,17.19,5.19,.76,{...floristGold,text:'Coffee Bar'})
    // Hip roof on a freestanding steel gazebo, with space to walk under it.
    const a=[-7.02,2.94,23.84],c=[.24,2.94,23.84],d=[.24,2.94,16.84],e=[-7.02,2.94,16.84]
    for(const [u,v] of [[a,c],[c,d],[d,e],[e,a]]){
      m.face(u,v,[-3.39,4.23,20.34],null,1,0xb7b4bb)
      m.face(v,u,[-3.39,4.23,20.34],null,0,0x3b322d)
    }
    for(const x of [-6.62,-.16]){
      m.box(x,2.76,20.34,.166,.18,7.09,black,0,0,true)
      for(const z of [17.22,23.4])m.box(x,.103,z,.127,2.72,.127,black)
    }
    for(const z of [17.22,23.4])m.box(-3.39,2.76,z,7.26,.18,.17,iron,0,0,true)
    m.box(-.28,.023,18.94,14.02,.075,10.86,0xe9dfcc,0,66)
    m.place(b)
    m.box(-4.9,-.04,7.7,31,.062,2.54,0x555454,0,3)
    courses(m,12.9,.095,6.868,7.76,3.315,red)
    panes(m,14.21,.78,6.96,3.64,2.05,8,black,5,83)
    entrance(m,10.83,.06,6.954,1.17,2.12,black,false)
    awning(m,10.8,2.88,6.96,2.21,.83,.31,black,.08)
    m.box(10.83,2.18,6.939,1.17,.71,.148,black)
    for(const [i,text] of ['DRIVE','THRU','OPEN'].entries())
      m.sign(10.83,2.723-i*.211,7.023,.67,.224,{text,ink:'#ff79d2'})
    for(const x of [-16,-6.11,4.62])m.box(x,.029,6.92,1.34,2.44,.13,black)
    panes(m,-11,.98,6.91,1.55,1.08,2)
    board(m,-1,2.09,6.962,2.19,1.07,{text:'COFFEE',sub:'DRIVE THRU',paper:'#322e2e'})
    m.box(-1.04,1.11,7.044,.91,.36,.28,0xb58c54)
    for(const x of [-18,-8,5.6,16.75])m.box(x,.06,6.993,.096,3.35,.09,cream)
    return
  }
  const {rod}=sculpture(m,0,0)
  for(const x of [-6.62,-.16]){
    for(const z of [17.22,23.4]){
      rod([x,2.16,z],[x+(x< -3?.7:-.7),2.79,z],.05,.05,iron)
      rod([x,2.16,z],[x,2.79,z+(z<19?.7:-.7)],.05,.05,iron)
    }
    for(let i=0;i<16;i++)m.box(x,2.67,17.27+i*.4,.055,.097,.055,0xffdb8d)
  }
  for(let i=0;i<17;i++)m.box(-6.5+.39*i,2.669,23.43,.064,.088,.064,0xffdd9e)
  for(const x of [-5.06,-1.96])for(const z of [18.83,21.94])cafeTable(m,x,z)
  for(const [x,z] of [[-6.55,23.65],[.2,23.47],[-5.92,17.48],[-1.21,17.52],[3.96,17.57],[6.24,17.59]])
    pot(m,x,.1,z,.306,true)
  for(const x of [1.2,4.19]){
    m.box(x,.12,20.21,.92,.37,2.42,0x533b31,72)
    m.box(x,.49,20.21,.93,.18,2.4,0xb1a698)
    m.box(x+(x>3?.39:-.39),.59,20.21,.17,.54,2.42,0x665044)
    for(const z of [19.04,21.36])m.box(x,.46,z,.9,.35,.14,0x604638)
  }
  m.box(2.71,.12,20.23,.78,.48,1.35,0x624738,72)
  pot(m,2.72,.6,20.21,.135,true)
  m.box(-.94,.065,24.91,.094,4.01,.094,black)
  m.box(-.392,4.02,24.91,1.34,.053,.07,black)
  board(m,-.265,3.53,24.91,.955,.86,navy)
  // Feather flag on the grass island and hanging ferns under the canopy.
  for(const x of [-6.35,-.53]){
    m.box(x,2.24,23.21,.022,.58,.022,black)
    pot(m,x,1.83,23.21,.212,true)
  }
  for(const face of [0,Math.PI]){
    m.place(shift(front,1.2,24.58,.94+face))
    m.sign(0,1.79,.01,.626,2.975,driveFlag)
  }
  m.place(front)
  m.box(.995,.022,24.82,.027,3.19,.027,black)
  m.sign(-4.94,1.84,17.01,1.19,.48,{text:'OPEN',ink:'#aae4ff'})
  m.box(0,5.355,17.206,.73,.423,.066,cream)
  for(let i=0;i<5;i++)m.box(0,5.396+.069*i,17.249,.652,.04,.029,pewter)
  m.place(b)
  // West Avenue has shuttered doors and a separate gold coffee light.
  for(const side of [-1,1]){
    m.box(10.83+side*.796,.21,6.915,.393,1.967,.112,iron,16)
    rod([10.83+side*.773,2.176,6.983],[10.83+side*.773,2.97,7.625],.048,.048,black,4)
  }
  m.sign(14.21,2.619,7.05,1.297,.372,{text:'Coffee',ink:'#ffcf86',font:'italic 1em Georgia'})
  flowerBox(m,14.14,.16,7.22,3.67)
  for(const x of [12.13,16.34])pot(m,x,.05,7.3,.32,true)
  for(const x of [-18.33,-13.28,-7.4,-2.43,2.8,7.8]){
    m.box(x,.023,8.14,.81,.008,.11,white)
    m.face([x-.34,.034,8.46],[x-.34,.034,7.82],[x-.93,.034,8.14],null,0,white)
  }
  for(const x of [6.32,6.8,7.28]){
    m.box(x,1.45,7.03,.33,.43,.24,0x827e73)
    m.box(x,1.81,6.966,.05,1.64,.05,0x8d8b84)
  }
}

function grace(m,b,near){
  m.place(b)
  const paint=0xadafb7
  if(!near){
    // Gray two-story commercial house with a lower gabled shop extension.
    flat(m,0,-1.94,9.99,13.58,8.12,paint,16,white)
    for(const y of [7.69,7.91,8.09])m.box(0,y,0,10.22,.105,10.14,white)
    for(const x of [-4.87,4.87])m.box(x,0,4.814,.22,7.86,.24,white)
    for(const x of [-2.14,2.14])panes(m,x,5.54,4.9,2.12,1.81,1,white)
    m.box(0,-.06,6.7,9.92,3.26,4.02,0xaa6950,brick)
    courses(m,0,.086,8.73,9.9,3.13,0xa25b44)
    gable(m,0,6.73,10.63,4.94,3.12,2.88,0xacabb7,0x87878d,cream,63)
    for(const x of [-2.8,2.8])panes(m,x,.46,8.79,3.46,2.49,2,white,1,x>0?82:81)
    entrance(m,0,.1,8.8,1.31,2.69,black,false)
    awning(m,0,3.059,8.82,2.88,1.17,1.12,black,.3)
    // Gold script follows the slope of the awning.
    m.sign(0,2.912,10.043,2.52,.245,{text:'156',font:'bold 1em Georgia'})
    m.sign(0,3.65,9.558,2.83,.887,{text:'Grace',sub:'O N   M A I N',ink:'#efd390',font:'italic bold 1em Georgia'},-1.045)
    m.sign(3.114,2.56,8.907,.98,.34,{text:'OPEN'})
    m.box(0,.04,10.17,10.26,.056,3.21,0xb07c64,0,brick)
    m.place(shift(b,4.96,6.78,turn))
    panes(m,0,.53,.048,2.78,2.344,2,white,1,82)
    m.place(shift(b,-5,1.82,-turn))
    panes(m,-3.89,5.12,.04,2.24,1.26,1,cream)
    entrance(m,.16,3.49,.04,1.24,2.39,black,false)
    return
  }
  for(const x of [-3.71,-2.04,2.04,3.71]){
    flowerBox(m,x,.322,9.053,1.54)
    for(const dx of [-.66,.66])m.box(x+dx,.095,9.053,.048,.233,.088,black)
  }
  for(const x of [-1.18,1.16,4.85])pot(m,x,.103,9.19,.22,true)
  const {rod}=sculpture(m,0,0)
  // Two short runs of lights sag from the eaves to the awning cheeks.
  for(const side of [-1,1]){
    const cord=t=>[side*(4.91-t*3.48),3.112-1.02*t*(1-t),9.04+t*.31]
    for(let i=0;i<5;i++){
      rod(cord(i/5),cord((i+1)/5),.011,.011,black,4)
      const [x,y,z]=cord((i+.5)/5)
      m.box(x,y-.087,z,.047,.096,.055,0xffd78c)
    }
  }
  // Exterior stairs on the narrow side between the coffee bar and boutique.
  for(let j=0;j<19;j++)m.box(-5.67,.103+j*.179,8.53-j*.28,1.29,.178,.281,iron)
  m.box(-5.67,3.265,1.98,1.4,.24,3.03,iron,0,0,true)
  for(const x of [-6.25,-5.08]){
    rod([x,1.13,8.58],[x,4.46,3.39],.044,.044,iron)
    for(let i=0;i<19;i+=2)m.box(x,.154+i*.18,8.53-i*.28,.05,1.08,.05,black)
    m.box(x,0,.69,.095,5.89,.095,iron)
  }
  rail(m,-5.665,3.497,.69,1.17,.965,black)
  m.place(shift(b,-6.25,2.04,-turn))
  rail(m,0,3.497,0,2.7,.965,black)
  m.place(b)
  m.box(-5.65,5.934,1.8,1.82,.128,2.95,black,0,0,true)
  for(let i=0;i<5;i++)m.box(0,.051+i*.021,10.14-i*.275,1.73,.034,.277,0xb9977b)
}

// The wall separates the raised brick walk from the delivery yard. Only
// the wall and its two piers are solid. The three steps stay traversable.
const mingusWall=[[-20.04,12.275,3.82,.318],[-21.95,12.225,.586,.552],[-18.2,12.225,.36,.426]]
function mingusSteps(m){
  const back=12.42,cx=-20.69,left=-22.29,end=-6.34,stone=0xb3a391
  // Follow the slight angle of the Bardstown curb. The outer strip stays
  // below the first tread and stops short of the service drive to the left.
  const edge=x=>14.44+.04*(x+22)
  for(let i=0;i<8;i++){
    const l=left+(end-left)*i/8,r=left+(end-left)*(i+1)/8
    const a=[l,.118,edge(l)],b=[r,.118,edge(r)]
    m.face(a,b,[r,.118,back],[l,.118,back],brick,0xbf9079)
    m.face([l,.007,edge(l)],[r,.007,edge(r)],b,a,0,stone)
  }
  m.face([left,.007,back],[left,.007,edge(left)],[left,.118,edge(left)],[left,.118,back],0,stone)
  m.face([end,.007,edge(end)],[end,.007,back],[end,.118,back],[end,.118,edge(end)],0,stone)
  m.face([end,.007,back],[left,.007,back],[left,.118,back],[end,.118,back],0,stone)
  // Concentric quarter circles keep the nosing and riser of each tread
  // together. The top landing has brick paving inside a narrow stone border.
  const arc=(i,r,y)=>[cx-r*Math.sin(i*Math.PI/16),y,back+r*Math.cos(i*Math.PI/16)]
  for(let j=0;j<3;j++){
    const y=.19+j*.073,low=j?y-.073:.118,r=1.577-.263*j,inner=r-(j===2?.087:.263)
    for(let i=0;i<8;i++){
      const a=arc(i+1,r,y),b=arc(i,r,y),c=arc(i,inner,y),d=arc(i+1,inner,y)
      m.face(arc(i+1,r,low),arc(i,r,low),b,a,0,0x897864)
      m.face(a,b,c,d,0,stone)
      if(j===2)m.face(d,c,[cx,y,back],null,brick,0xb88e74)
    }
    m.face([cx,low,back],[cx-r,low,back],[cx-r,y,back],[cx,y,back],0,stone)
    m.face([end,low,back+r],[end,low,back],[end,y,back],[end,y,back+r],0,stone)
    for(let i=0;i<7;i++){
      const l=cx+(end-cx)*i/7,u=cx+(end-cx)*(i+1)/7
      const a=[l,y,back+r],b=[u,y,back+r],c=[u,y,back+inner],d=[l,y,back+inner]
      m.face([l,low,back+r],[u,low,back+r],b,a,0,i%2?0x92816e:0x8d7c69)
      m.face(a,b,c,d,0,i%2?stone:0xb6a695)
      if(j===2)m.face(d,c,[u,y,back],[l,y,back],brick,0xb88e74)
    }
  }
}

function mingusTerrace(m,near){
  const [wall,pier]=mingusWall,[x,z]=pier
  if(!near){
    mingusSteps(m)
    for(const [i,[u,v,w,d]] of mingusWall.entries()){
      const top=i?1.388:.472
      m.box(u,-.015,v,w,top+.015,d,0x989798,brick)
      m.box(u,top,v,w+.085,.081,d+.074,0xece5d7,0,66)
    }
    // Two iron panels and a heavier center post between the masonry piers.
    m.box(-19.99,.553,z,.066,.865,.066,black)
    for(const y of [.593,1.344])m.box(wall[0],y,z,3.47,.036,.052,black)
    return
  }
  for(const side of [-1,1]){
    for(let i=1;i<14;i++)m.box(-19.99+side*i*.116,.629,z,.019,.715,.019,black)
    m.box(-19.99+side*1.598,.553,z,.052,.833,.052,black)
    // Small open diamonds in the ironwork, visible from both approaches.
    for(const offset of [.58,1.16]){
      const point=(j,r)=>[-19.99+side*offset+r*Math.cos(j*turn),.974+1.72*r*Math.sin(j*turn),z+.013]
      for(let j=0;j<4;j++){
        const a=point(j,.1),b=point(j+1,.1),c=point(j+1,.08),d=point(j,.08)
        m.face(a,b,c,d,0,black)
        m.face(d,c,b,a,0,black)
      }
    }
  }
  m.box(-19.99,1.409,z,.096,.038,.096,black)
  // Tapered lantern with four glazed sides, a peaked cap and a small finial.
  m.box(x,1.469,z,.166,.05,.166,black)
  m.box(x,1.519,z,.087,.084,.087,black)
  m.box(x,1.603,z,.26,.036,.26,black)
  const corner=(i,r,y)=>[x+(i===1||i===2?r:-r),y,z+(i<2?r:-r)]
  const {rod}=sculpture(m,0,0)
  for(let i=0;i<4;i++){
    const k=(i+1)%4,a=corner(i,.111,1.639),b=corner(i,.173,1.947)
    m.face(a,corner(k,.111,1.639),corner(k,.173,1.947),b,0,0xe4dbc1)
    rod(a,b,.018,.018,black,4)
    m.face(corner(i,.209,1.978),corner(k,.209,1.978),[x,2.083,z],null,0,black)
  }
  m.box(x,1.947,z,.418,.031,.418,black,0,0,true)
  m.box(x,2.054,z,.047,.093,.047,black)
}

// Three different roof lines share one cadastral footprint. Preserve the rear
// notch and the alley to the pub, including the white wings on the dark wall.
function row(m,b,near){
  m.place(b)
  mingusTerrace(m,near)
  if(!near){
    // Mingus Electric and the adjoining realty office.
    m.box(-15.22,-.03,0,5.6,6.53,24.91,0xc8c6c1,16)
    m.box(-9.31,-.03,5.504,6.27,6.53,13.9,0xc8c6c1,16)
    gable(m,-12.1,4.97,12.23,15.58,6.45,1.39,roof,0xc9c7c4,cream,16)
    m.box(-15.18,6.46,-7.67,5.82,.168,9.77,pewter,0,3)
    courses(m,-12.12,.32,12.468,11.71,3.31,0xad694f)
    courses(m,-12.12,3.57,12.48,11.71,2.96,0xc6c8c7,16)
    for(const x of [-15.37,-8.62])panes(m,x,4.33,12.545,1.988,1.58,2,white,2)
    for(const x of [-16.19,-11.18])panes(m,x,.992,12.55,1.99,2.015,4,cream,4)
    for(const s of [-1,1]){
      m.box(-13.73+s*.45,.337,12.569,.89,2.23,.167,0x2256ac)
      panes(m,-13.73+s*.45,1.424,12.66,.828,1.11,3,0x1f4a91,3)
    }
    panes(m,-13.73,2.61,12.567,1.84,.374,4,cream)
    m.box(-7.032,.331,12.57,1.01,2.47,.175,0xf16c50)
    panes(m,-7.032,1.474,12.657,.886,1.17,1,0xdb604a)
    board(m,-8.77,1.99,12.583,1.91,1.95,{paper:'#faf9f4',text:'TC REALTY',ink:'#292f36',sub:'MOUNT WASHINGTON',second:'#c54927'},white)
    m.sign(-7.038,2.94,12.593,.94,.287,{text:'135',paper:'#252326'})
    awning(m,-12.088,3.476,12.464,11.92,.437,.16,pewter,.112)
    m.box(-12.08,3.318,12.91,11.93,.16,.193,white)
    // Entourage, deep gray board and batten above an exposed timber header.
    m.box(.035,-.02,1.34,11.11,6.14,22.12,0x5c6268,63)
    m.box(-5.822,-.02,5.46,.78,6.14,13.86,pewter,63)
    gable(m,-.265,1.3,12.21,22.94,6.065,1.655,0xa7a7b2,0x5c6268,iron,63)
    m.box(-.266,4.45,12.456,11.73,1.642,.081,0x5c6268,63)
    for(const x of [-3.68,-.288,3.1])panes(m,x,4.135,12.556,x===-.288?.993:1.991,1.641,x===-.288?1:2,black,2)
    m.box(-.27,3.112,12.668,11.88,.334,.53,0xc38d68,72,0,true)
    board(m,-2.32,3.748,12.81,2.818,.774,{text:'ENTOURAGE',sub:'H A I R   L O U N G E',font:'1em Georgia'},0x232325)
    m.box(-.246,.102,12.5,11.67,2.993,.138,0x28282a)
    for(const x of [-5.975,-4.23,5.45])m.box(x,.092,12.657,.253,3.033,.323,0x474b4e)
    for(const x of [-3.52,-2.439,-.013,1.136,2.273,4.773])panes(m,x,.253,12.625,1.171,2.754,1,black,1,x===-.013||x===-3.52?84:81)
    for(const x of [-1.213,3.516])entrance(m,x,.149,12.653,1.277,2.814,black,false)
    // Modern Market occupies the taller part of the old brick building.
    m.box(11.844,-.02,1.34,12.25,3.345,22.149,0xb87956,brick)
    m.box(9.747,3.2,1.34,7.81,2.66,22.16,0xe6dace,16)
    const a=[5.58,5.85,12.64],c=[13.94,5.85,12.64],d=[13.94,5.85,-10],e=[5.58,5.85,-10]
    const p=[9.76,7.74,8.46],q=[9.76,7.74,-5.82]
    m.face(a,c,p,null,metal,0xb6896a);m.face(c,d,q,p,metal,0xb48364)
    m.face(d,e,q,null,metal,0xaf8369);m.face(e,a,p,q,metal,0xab7c58)
    m.box(9.78,5.721,1.28,8.45,.136,22.77,cream)
    m.box(15.89,3.234,1.29,4.175,.152,22.39,0x605d5d,0,3)
    courses(m,11.89,.064,12.485,12.15,3.21,0x9f6245)
    courses(m,9.74,3.26,12.479,7.74,2.46,0xe7d9ca,16)
    for(const x of [7.433,11.861]){
      panes(m,x,.47,12.556,2.646,2.364,2,cream,2,82)
      flowerBox(m,x,.165,12.864,2.47)
    }
    entrance(m,9.631,.118,12.601,1.33,2.672,cream,false)
    awning(m,11.8,3.14,12.39,12.699,1.274,.83,pewter,.112)
    board(m,9.71,2.842,13.565,5.862,.45,{text:'THE  MODERN  MARKET',font:'bold 1em Georgia',ink:'#f4e7d6'},0x373936)
    entrance(m,13.965,.142,12.601,1.079,2.49,0xb63732,false)
    panes(m,16.177,.676,12.614,2.73,1.889,2,cream,1,84)
    m.box(15.741,2.588,12.813,4.55,.43,.19,0x273445)
    // The September 2024 view shows white lettering beside the red door.
    for(const [i,text] of ['TATTOO','&','PIERCING'].entries())
      m.sign(16.177,2.135-.366*i,12.711,2.428,.434,{text,font:'1em Georgia'})
    // The end panel with painted wings turns the corner toward the pub.
    m.place(shift(b,17.985,9.94,turn))
    m.box(0,.061,.053,4.82,2.761,.135,0x36232a)
    m.place(b)
    return
  }
  for(let j=0;j<14;j++){
    const x=-16.75+j*2.571,edge=14.84+x*.005
    m.box(x,-.045,(12.408+edge)/2,2.571,.136,edge-12.408,0xe4dacf,0,66)
    m.box(x+1.227,.092,(12.408+edge)/2,.022,.009,edge-12.408,0x887768)
  }
  const {rod}=sculpture(m,0,0)
  m.box(-11.39,3.837,13.396,.063,.064,1.847,iron)
  for(const z of [13.093,14.091])m.box(-11.39,3.71,z,.042,.138,.042,iron)
  for(const side of [-1,1]){
    rod([-11.39+side*.96,4.478,12.465],[-11.39,3.869,14.277],.018,.018,iron,4)
    m.place(shift(b,-11.39,13.592,side*turn))
    board(m,0,3.191,.073,1.434,1.059,{paper:'#f5f4eb',text:'ME',sub:'MINGUS ELECTRIC',ink:'#314589',second:'#2c5446'},white)
    m.place(b)
  }
  for(const x of [-5.36,-3.11,1.49,4.893,14.789])pot(m,x,.109,13.12,.246,false)
  for(let i=0;i<7;i++)m.box(-5.135,.152+i*.181,12.775-i*.072,1.237,.127,.195,0x754b37)
  m.box(15.718,2.97,13.65,4.39,.022,.022,black)
  for(const x of [13.555,17.881])m.box(x,2.97,13.65,.022,.068,.022,black)
  for(let i=0;i<20;i++)m.box(13.619+i*.221,2.882,13.65,.053,.092,.059,0xffdc8d)
  for(const x of [13.3,17.954]){
    m.box(x,2.589,12.973,.124,.071,.291,iron)
    m.box(x,2.412,13.086,.124,.177,.124,0xffda9c)
    m.box(x,2.389,13.086,.153,.032,.153,black)
  }
  for(const x of [5.797,13.3,17.954])m.box(x,.103,12.824,.096,3.161,.105,cream)
  for(const x of [-15.7,14.72])vent(m,x,x<0?6.621:3.396,-5.19)
  for(const x of [-15.58,-10.31,4.182,13.769]) {
    m.place(shift(b,x,x< -12?-12.467:x< -6?-1.52:-9.775,Math.PI))
    entrance(m,0,.04,.06,1.033,2.114,cream,false)
  }
}

function blueHouse(m,b,near){
  m.place(b)
  const blue=0xb3d5f0
  if(!near){
    m.box(0,-.04,0,16.82,6.242,11.49,blue,16)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,12.08,17.61,6.17,2.43,0xab6147,blue,white,16,metal)
    m.place(b)
    for(const side of [-1,1]){
      m.place(shift(b,0,side*5.75,side===1?0:Math.PI))
      courses(m,0,.18,.023,16.78,6.05,blue,16,3.1)
      for(const x of [-8.27,8.27])m.box(x,0,.027,.152,6.14,.177,white)
      for(const x of [-6.22,-2.62,1.79,6.029]){
        panes(m,x,3.778,.083,1.12,1.729,1,white,2)
        if(x!==-2.62)panes(m,x,.752,.08,1.12,1.739,1,white,2)
      }
      panel(m,-2.62,.229,.109,1.27,2.295,68)
      awning(m,-2.44,2.746,.07,5.26,1.755,.58,0xb46e51,.147)
      for(const x of [-4.733,-.244])m.box(x,.2,1.703,.11,2.563,.11,white)
      m.box(-2.474,0,.971,5.22,.24,1.947,0xb3aaa2)
    }
    m.place(shift(b,-8.458,0,-turn))
    awning(m,0,2.61,0,10.23,1.565,.522,0xa04c40)
    for(const x of [-3.58,-.21,3.35])panes(m,x,3.704,.057,1.16,1.89,1,white,2)
    return
  }
  for(const x of [-4.18,-.782])rail(m,x,.251,7.571,1.16,.871,white)
  for(const x of [-4.9,-.55,3.83])pot(m,x,.061,8.211,.301,true)
  m.place(shift(b,-8.449,0,-turn))
  m.box(0,0,.782,10.02,.255,1.736,0xcfc5b1)
  for(let i=0;i<5;i++)m.box(-4.857+2.423*i,.23,1.412,.11,2.377,.11,white)
  for(const x of [-3.587,1.005])rail(m,x,.29,1.432,2.242,.93,cream)
}

const sides=[[-47,15.98,24.7,15.98],[24.7,15.98,26.24,13.83],[26.24,13.83,30.1,-13.18],[-47,15.98,-47,-3.6]]
function chain(c,w,h){
  c.strokeStyle='#989c9a';c.lineWidth=1.55;c.beginPath()
  const d=w/21
  for(let i=-21;i<42;i++){
    c.moveTo(i*d,0);c.lineTo(i*d+h,h)
    c.moveTo(i*d,0);c.lineTo(i*d-h,h)
  }
  c.stroke()
}
function lot(m,b,near){
  // Temporary fence around the cleared northwest corner of Old Mill.
  for(const [x,z,u,v] of sides){
    const n=Math.ceil(Math.hypot(u-x,v-z)/3.36),w=Math.hypot(u-x,v-z)/n
    const a=-Math.atan2(v-z,u-x)
    for(let i=0;i<n;i++){
      const px=x+(u-x)*(i+.5)/n,pz=z+(v-z)*(i+.5)/n
      if(!near){
        m.place(shift(b,px,pz,a))
      m.box(-w/2,.025,0,.049,1.911,.05,0x9c9d99)
      m.box(-w/2,0,0,.34,.136,.53,0xb1aca2)
      for(const y of [.153,1.924])m.box(0,y,0,w,.041,.045,0x9b9c9a)
        continue
      }
      for(const side of [0,Math.PI]){
        m.place(shift(b,px,pz,a+side))
        m.sign(0,1.027,.003,w,1.79,chain)
        if(!side&&i%5===2)board(m,0,1.28,.03,.7,.209,{paper:'#197868',text:'F E N C E'},white,.034)
      }
    }
  }
}
function lotFence(solid){
  for(const [x,z,u,v] of sides)
    solid((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z),.086,-Math.atan2(v-z,u-x))
}

export const mainStreet=[
  {x:215.42,z:131.44,draw:florist,open:true,collide(solid,post){
    solid(-1.4,0,36.4,13.7)
    for(const x of [17.22,23.4])for(const z of [.16,6.62])post(x,z,.107)
    for(const x of [18.83,21.94])for(const z of [5.06,1.96])solid(x,z,.92,1.98)
    for(const z of [-1.2,-4.19])solid(20.21,z,2.42,.91)
    solid(20.23,-2.71,1.35,.78)
    post(24.91,.94,.082)
  }},
  {x:222.85,z:146.88,draw:grace,collide(solid){solid(-5.67,4.61,1.21,8.1)}},
  {x:222.1,z:194.13,draw:row,collide(solid){
    for(const wall of mingusWall)solid(...wall)
  }},
  {x:184.37,z:123.72,draw:blueHouse},
  {x:274.57,z:166.36,cleared:true,draw:lot,open:true,collide:lotFence},
]
