import {turn,white,metal,iron,shedRoof,brick,courses,panes,entrance,awning,board,
  vent,bollard,lantern,pylon,shift} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'
import {surface} from '../pavement.js'

const sandstone=0xd7c9af,flute=0x96897b,cap=0x706459,shell=0xdad6ca,glassTrim=0x363338
function family(c,w,h){
  const red='#d23328',orange='#f06924',font='900 1em Arial'
  const disk=(x,y,r,tint)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=tint;c.fill()}
  const text=(t,x,color)=>{
    for(const [i,ink] of ['#552f22','#fffaed',color].entries())
      type(c,t,x,h*(i? .514:.579),w*(i===2?.392:.418),h*(i===2?.663:.79),ink,font)
  }
  text('FAMILY',w*.211,red);text('DOLLAR',w*.786,orange)
  disk(.491*w,.538*h,h*.474,'#693932')
  disk(.491*w,h*.492,h*.47,'#f7eac8')
  disk(.491*w,h*.492,h*.426,red)
  for(const [x,y,r,col] of [[-.15,.342,.094,'#fff'],[.084,.304,.105,'#ffa046'],[-.024,.544,.069,'#fff5e7']]){
    disk(w*.491+h*x,y*h,r*h,col)
    c.fillStyle=col;c.fillRect(w*.491+(x-r*.838)*h,(y+r)*h,r*1.685*h,h*(.736-y-r))
  }
}
function fitness(c,w,h){
  c.fillStyle='#1c2225';c.fillRect(0,0,w,h)
  c.beginPath();c.strokeStyle='#a3c4d7';c.lineWidth=h*.052
  c.arc(w*.514,h*.484,h*.375,.45,5.873);c.stroke()
  c.strokeStyle='#727aad';c.lineWidth=h*.039
  c.beginPath();c.ellipse(w*.498,h*.516,w*.441,h*.151,-.85,0,Math.PI*2);c.stroke()
  type(c,'CLUB',w*.49,h*.426,w*.85,h*.222,'#d1def3','italic bold 1em Arial')
  type(c,'FITNESS',w*.524,h*.64,w*.891,h*.183,'#bdd284','italic bold 1em Arial')
}
function papa(c,w,h){
  c.fillStyle='#145536';c.fillRect(0,h*.675,w,h*.215)
  c.fillStyle='#fff8e2'
  c.beginPath();c.moveTo(.03*w,.682*h);c.lineTo(.044*w,.276*h)
  c.quadraticCurveTo(.51*w,-.179*h,.966*w,.278*h)
  c.lineTo(.98*w,.707*h);c.fill()
  type(c,'PAPA JOHNS',w*.501,h*.436,w*.861,h*.386,'#c83326')
  type(c,'P I Z Z A',w*.5,h*.806,w*.809,h*.173,'#fff8e5')
}
const salon={text:'Oak & Willow',sub:'H A I R   S A L O N',ink:'#fff8e9',font:'italic bold 1em Georgia'}
const outfitter={text:'BULLITT COUNTY',sub:'O U T F I T T E R S',paper:'#364541',ink:'#f7edcf',border:'#d9c594',font:'bold 1em Georgia'}
function directory(c,w,h){
  c.fillStyle='#ebe1c8';c.fillRect(0,0,w,h)
  c.fillStyle='#3b3a39';c.fillRect(.012*w,.014*h,.976*w,.241*h)
  type(c,'MOUNT WASHINGTON',.5*w,.099*h,.928*w,.121*h,'#fdf5e1','bold 1em Georgia')
  type(c,'C E N T E R',.5*w,.194*h,.79*w,.064*h,'#ebe3d5')
  for(const [i,text] of ['FAMILY DOLLAR','CLUB FITNESS','PAPA JOHNS','OAK & WILLOW','BULLITT COUNTY OUTFITTERS'].entries()){
    c.fillStyle='#93816f';c.fillRect(0,h*(.263+.147*i),w,.014*h)
    type(c,text,w*.5,h*(.345+.147*i),w*.936,h*.103,['#d13326','#263d62','#b3201a','#544437','#425137'][i])
  }
}
// The flat-looking metal deck falls about 0.6 m from the arcade to the dock.
// A shorter southern return leaves the service road clear behind the pizza shop.
const frame={x:-335.15,z:-285.63,angle:1.89602}
const sections=[[-24.96,46.39,-22.12],[-45.18,-24.96,-6.36]]
const front=12.718,edge=14.827,glass=16.284
const piers=[-44.914,-39.05,-30.03,-23.878,-14.703,-8.477,.592,46.078]
const gym=[15.63,25.26,31.335]
const lightPosts=[[-45.39,27.13],[1.238,26.935],[49.22,26.914],[14.14,67.564],[48.59,66.12]]
const dockPosts=[[15.24,-29.19],[15.365,-30.974],[15.537,-32.782],[15.694,-34.581]]
const directoryX=51.437,directoryZ=89.61
const deck=z=>5.365+(z-front)*.0175
function shellRoof(m,l,r,back){
  const y=deck(back)-.074
  m.box((l+r)/2,-.061,(front+back)/2,r-l,y+.061,front-back,shell,brick)
  for(const side of [-1,1]){
    const x=side>0?r:l,a=side>0?front:back,b=side>0?back:front
    m.face([x,y,a],[x,y,b],[x,deck(b)-.062,b],[x,deck(a)-.062,a],0,shell)
  }
  // Both sheets meet along the flashing on the south side of the main hall.
  const end=r===sections[0][0]?r-.025:r+.025
  shedRoof(m,l-.025,end,front+.17,back-.097,deck(front+.17),deck(back-.097),metal,0xbcbdbb,cap)
}
function fascia(m,l,r,h,z=edge,depth=edge-front){
  const x=(l+r)/2,w=r-l
  m.box(x,3.133,z-depth/2,w,h-3.133,depth,flute,63,0,true)
  m.box(x,h-.073,z-depth/2,w+.024,.119,depth+.059,cap)
  m.box(x,3.119,z-.015,w,.114,.131,cap)
}
function center(m,b,near){
  m.place(b)
  if(!near){
    for(const part of sections)shellRoof(m,...part)
    courses(m,.605,.03,front+.022,91.526,3.294,0xc3af94,brick)
    for(const [l,r,h] of [[-45.18,-39.05,6.217],[-39.05,-30.03,6.084],
      [-30.03,-8.477,5.756],[-8.477,.592,6.43],[.592,13.226,5.792],
      [33.739,46.39,5.773]])fascia(m,l,r,h)
    for(const x of [...piers,...gym]){
      const h=gym.includes(x)||x===-8.477||x===.592?6.611:6.267
      const z=gym.includes(x)?16.558:14.918
      m.box(x,.017,z,.581,h,.522,sandstone,brick)
      m.box(x,h-.034,z,.654,.118,.643,0xe2d4bf)
      m.box(x,.018,z,.619,.23,.568,cap)
    }

    // The three small southern shops line up with three separate pier bays.
    panes(m,-42.802,.437,12.828,3.346,2.37,3,glassTrim,1,83)
    entrance(m,-40.487,.051,12.927,1.229,2.776,glassTrim,false)
    m.sign(-41.934,4.705,edge+.022,4.375,1.798,papa)
    panes(m,-36.711,.625,12.828,3.186,2.202,3,glassTrim,1,82)
    entrance(m,-34.461,.051,12.927,1.229,2.776,glassTrim,false)
    panes(m,-32.176,.625,12.828,1.687,2.202,1,glassTrim,1,82)
    board(m,-36.711,2.39,12.923,2.869,.669,outfitter,iron,.055)

    awning(m,-26.93,3.307,edge-.012,5.425,.562,2.409,0x90938b)
    panes(m,-27.854,.964,12.828,3.412,1.863,2,glassTrim,1,84)
    entrance(m,-25.533,.051,12.927,1.229,2.776,glassTrim,false)
    m.sign(-27.854,2.384,12.909,3.073,.764,salon)

    panes(m,-6.391,.906,12.828,3.145,1.989,3,glassTrim,1,85)
    panes(m,-1.418,.046,12.828,2.19,2.849,2,glassTrim,1,85)
    entrance(m,-3.666,.048,12.927,2.309,2.847,iron)
    for(const x of [-7.418,-6.391])board(m,x,1.35,12.911,.92,.63,
      {text:'$1',sub:'EVERYDAY',paper:'#e86a21',ink:'#fff2ca'},white,.018)
    m.sign(-4.047,4.763,edge+.022,7.441,1.41,family)

    // Fitness projects beyond the arcade. Two canted wings join its high
    // band to the lower shop roofs while the sidewalk passes in front.
    m.box(23.4825,-.042,14.464,15.705,3.25,3.578,sandstone,brick)
    fascia(m,15.63,31.335,6.391,16.628,3.988)
    for(const side of [-1,1]){
      const x=side<0?15.63:31.335,u=x+side*2.404
      m.place(shift(b,(x+u)/2,(edge+16.628)/2,side*Math.atan2(1.801,2.404)))
      fascia(m,-1.518,1.518,5.792,0,.173)
      m.place(b)
      const a=[x,5.77,16.59],c=[u,5.77,edge],d=[u,5.77,12.69],e=[x,5.77,12.69]
      m.face(...(side>0?[a,c,d,e]:[e,d,c,a]),metal,0xbcbdbb)
      m.face(...(side>0?[e,d,c,a]:[a,c,d,e]).map(([i,,k])=>[i,3.153,k]),0,cap)
      m.box(x+side*.082,3.164,14.58,.165,2.61,3.693,flute,63)
    }
    panes(m,19.257,.814,glass,6.602,2.083,6,glassTrim)
    entrance(m,23.784,.054,glass+.109,2.365,2.869,glassTrim)
    panes(m,28.29,.814,glass,5.397,2.083,5,glassTrim)
    m.box(23.48,2.897,glass,15.596,.219,.212,sandstone)
    board(m,23.359,4.802,16.714,3.033,2.955,fitness,iron,.178)
    pylon(m,b,directoryX,directoryZ,-turn,4.338,4.171,2.769,directory,iron,.235,1.309)

    // Open receiving canopy beside two low service rooms at the back.
    m.box(29.011,-.055,-24.809,26.243,3.645,5.438,shell,metal)
    for(const side of [-1,1]){
      const x=29.011+side*13.1215
      const wall=[[x,3.59,-22.05],[x,3.59,-27.523],[x,3.615,-27.523],[x,3.926,-22.05]]
      m.face(...(side>0?wall:wall.reverse()),0,shell)
    }
    for(const [l,r,color] of [[-.036,15.89,0xefeeeb],[15.89,26.733,0x905944],[26.733,42.228,0xefeeeb]])
      shedRoof(m,l,r,-22.038,-27.678,4.009,3.679,metal,color,cap)
    for(const x of [.126,15.678])m.box(x,-.015,-27.34,.156,3.735,.158,iron)
    // The ramp edge tapers down to meet the apron at the back of the lot.
    m.place(shift(b,6.603,-36.147,.075))
    const side=[[.123,.014,8.472],[.123,.014,-8.472],[.123,.138,-8.472],[.123,1.102,8.472]]
    const other=side.map(([,y,z])=>[-.123,y,z])
    m.face(...side,0,0x8e8c83)
    m.face(...other.slice().reverse(),0,0x77766f)
    m.face(other[3],side[3],side[2],other[2],0,0x4b4846)
    m.face(other[0],side[0],side[3],other[3],0,0x8e8c83)
    m.face(side[1],other[1],other[2],side[2],0,0x8e8c83)
    m.place(shift(b,0,-22.123,Math.PI))
    m.box(-10.84,.036,.032,4.051,3.418,.159,0x92887e,58)
    for(const x of [-27.09,-33.17,-35.88,21.35,34.25])
      m.box(-x,.027,x<0?-15.696:5.468,1.372,2.359,.122,0xb7baba,58)
    return
  }
  for(const x of [-42,-34,-27,-17,-5,4,12,37,43])
    m.box(x,3.036,13.736,.603,.104,.301,0xfff4da,0,0,true)
  for(const [x,z,w,d,h] of [[32.065,-11.98,1.657,2.486,1.07],[32.104,-1.278,1.66,2.49,1.07],
    [-37.48,4.1,.68,3.28,.49],[-41.35,2.748,.82,.81,.71],[-41.76,-3.28,.72,.7,.49]])
    vent(m,x,deck(z)-.032,z,w,d,h)
  for(const [x,z] of dockPosts)bollard(m,x,z,0xe9dfbe)
  carts(m,2.765,13.415,7,0xc4422c)
  for(const x of [-43.65,-42.04])board(m,x,1.381,12.925,1.119,.894,{text:'PIZZA',sub:'CARRYOUT',paper:'#176142'},white,.033)
  for(const [x,z] of lightPosts)lantern(m,x,z,8.757,true)
}
const outline=[[46.39,-22.12],[46.39,14.827],[33.739,14.827],[31.335,16.628],[15.63,16.628],
  [13.226,14.827],[-45.18,14.827],[-45.18,-6.36],[-24.96,-6.36],[-24.96,-22.12],
  [0,-22.12],[0,-27.678],[42.228,-27.678],[42.228,-22.12]]
export const washingtonCenter={
  ...frame,open:true,draw:center,
  revision:{name:'Mount Washington Center',type:'shop',height:6.69,p:outline.map(([u,v])=>{
    const {x,z}=shift(frame,u,v)
    return [x,z]
  })},
  collide(solid,post){
    for(const [l,r,back] of sections)solid((l+r)/2,(front+back)/2,r-l,front-back)
    solid(23.4825,14.464,15.705,3.578)
    solid(29.011,-24.809,26.243,5.438)
    solid(6.603,-36.147,.246,16.944,.075)
    for(const [x,z] of dockPosts)post(x,z,.106)
    for(const x of [.126,15.678])post(x,-27.34,.113)
    for(const x of piers)solid(x,14.918,.619,.568)
    for(const x of gym)solid(x,16.558,.619,.568)
    for(const [x,z] of lightPosts)post(x,z,.301)
    for(const i of [-1,1])post(directoryX,directoryZ+i*1.309,.17)
    solid(3.405,13.415,2.911,.592)
  },
  plan({area,patch,walk}){
    const lot=(x,z,w,d,a=0)=>area(x,z,w,d,a,0x918a81,surface.old,-.019)
    const stripe=(x,z,w,d,a=0,color=0xe5dfd0)=>area(x,z,w,d,a,color,surface.paint,.007)
    const grass=(x,z,w,d)=>area(x,z,w,d,0,0x77854a,surface.grass,-.016)
    lot(-.142,33.75,102.841,38.954)
    lot(24.33,65.601,45.854,28.311)
    lot(-4.088,64.43,10.233,43.036,.697)
    lot(30.873,80.044,28.239,11.712)
    lot(35,90.496,12.471,19.925)
    lot(-50.826,11.134,10.886,54.774)
    lot(-34.666,-13.442,21.314,14.862)
    patch([[-47.85,-11.986],[-19.87,-11.986],[-19.87,-48.18],[-32.08,-36.264]],-.019,0x918a81,surface.old)
    lot(14.103,-36.677,70.402,30.345)
    patch([[7.228,-27.6],[14.427,-27.6],[15.949,-44.689],[5.912,-44.689]],.012,0xbbb4a9,surface.stone)

    // Asphalt ends at the grass alongside the windowless north wall.
    grass(53.686,-6.725,14.551,41.164)
    lot(57.924,49.718,23.296,71.496)
    grass(55.419,92.149,28.367,12.704)
    grass(23.129,92.79,11.164,13.445)
    // Stop the first striped row short of the diagonal service lane.
    for(const [x,z,n] of [[62.917,45.304,4],[61.5,50.67,5],[59.7,64.568,7],[59.7,69.93,7],[57.957,82.656,8]]){
      for(let i=0;i<=n;i++)stripe(x+(i-n/2)*2.834,z,.088,5.147)
    }
    stripe(34.31,94.363,8.342,.36)
    stripe(36.844,89.94,.143,8.42,0,0xe1c061)

    walk(.592,14.32,91.712,3.267)
    walk(23.448,16.704,21.059,1.676)
    for(const x of [12.97,35.892]){
      for(const s of [-1,1])stripe(x+s*.807,21.146,.106,7.176,0,0xdac28d)
      for(let i=-2;i<=2;i++)stripe(x,21.146+i*1.301,1.92,.112,.589,0xdac28d)
    }
  }
}
