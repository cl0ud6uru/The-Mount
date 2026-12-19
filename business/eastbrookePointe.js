import {sculpture} from '../sissyPatio.js'
import {turn,white,iron,steel,black,stone,shift,courses,panes,entrance,
  board,lantern,shrub,vent,flat,fence,pylon} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'

const sand=0xe8dfd1,trim=0xe8d8bc,ashlar=0x9b8169,lime=0xb8cf88,green=0x38894a,alloy=0xc6c6c2

function dollar(c,w,h){
  for(const [i,t] of ['DOLLAR','TREE'].entries()){
    const x=i?.342:.49
    type(c,t,w*.507,h*(.31+i*.456),w*x*1.96,h*.42,'#153622')
    type(c,t,w*.492,h*(.264+i*.456),w*x*1.96,h*.42,'#56ba59')
  }
}
function dollarPanel(c,w,h){
  c.fillStyle='#3f9049';c.fillRect(0,0,w,h)
  type(c,'DOLLAR',w*.5,h*.365,w*.873,h*.224)
  type(c,'TREE',w*.5,h*.664,w*.606,h*.224)
}
function treeDecal(c,w,h){
  c.save()
  c.scale(w/100,h/100)
  c.fillStyle='#fff';c.beginPath();c.arc(50,50,49,0,Math.PI*2);c.fill()
  c.fillStyle='#204f34';c.fillRect(46,42,8,43)
  c.fillStyle='#56ad47';c.beginPath();c.arc(50,41,30,0,Math.PI*2);c.fill()
  c.clip()
  for(let i=0;i<5;i++) {
    c.strokeStyle='#fff';c.lineWidth=3.5;c.beginPath()
    c.moveTo(15,26+13*i);c.lineTo(86,13*i-2);c.stroke()
  }
  c.restore()
}
function pharmacy(c,w,h){
  c.save();c.scale(w/400,h/105)
  c.fillStyle='#184499';c.beginPath()
  c.moveTo(6,29);c.lineTo(100,29);c.quadraticCurveTo(94,82,55,84)
  c.quadraticCurveTo(14,82,6,29);c.fill()
  c.lineWidth=14;c.lineCap='round';c.strokeStyle='#184499'
  c.beginPath();c.moveTo(71,33);c.lineTo(98,9);c.stroke()
  c.fillRect(29,82,50,8)
  type(c,'B&B',53,52,77,32,'#ffffff','bold 1em Georgia')
  type(c,'PHARMACY',253,67,293,50,'#245098','bold 1em Georgia')
  c.restore()
}

// The recessed curved parapet is silhouetted above the two projecting piers.
function dollarGable(m){
  const point=(i,z,t=0)=>[2.07+(i/14-.5)*9.91,6.61+t+1.13*Math.sin(i*Math.PI/14),z]
  for(let i=0;i<14;i++) {
    const p=point(i,12.71),q=point(i+1,12.71)
    m.face([p[0],6,p[2]],[q[0],6,q[2]],q,p,0,sand)
    m.face(point(i,11.79),point(i+1,11.79),point(i+1,11.79,-1.51),point(i,11.79,-1.51),0,sand)
    m.face(point(i,12.84),point(i+1,12.84),point(i+1,12.84,.18),point(i,12.84,.18),0,trim)
    m.face(point(i,12.84,.18),point(i+1,12.84,.18),point(i+1,11.71,.18),point(i,11.71,.18),0,trim)
  }
}
function dollarWindows(m,x,w,cols,door){
  // Only the entrance bays run to the sidewalk. The smaller windows sit on stone.
  const sill=door?.107:1.411
  panes(m,x,sill,12.619,w,3.081-sill,cols,alloy,1,85)
  if(door){
    m.box(x,2.221,12.677,w,.061,.052,alloy)
    entrance(m,x,.059,12.725,2.067,2.99,alloy)
  }
  if(x< -12)return
  m.box(x,2.855,12.716,w,.216,.054,green)
  for(const i of door?[0,2,5,7]:[1]){
    const u=x+(i+.5-cols/2)*(w-.064)/cols
    m.sign(u,1.814,12.711,.788,.788,treeDecal)
  }
}
const monument=[-33.95,33.44],shopLights=[[-32.9,-8.28],[-32.86,19.527],[31.72,18.63]]
function dollarTree(m,b,near){
  m.place(b)
  if(!near){
    flat(m,0,-.052,41.86,24.936,6.07,sand,62,trim)
    // Stone wainscot, narrow bands and pistachio panels stop at the center arch.
    for(const [x,w] of [[-11.738,15.607],[13.821,11.437]]){
      courses(m,x,.014,12.48,w,1.373,ashlar,stone,1.66)
      m.box(x,1.344,12.478,w,.061,.133,trim)
      m.box(x,3.919,12.471,w,.112,.129,trim)
      m.box(x,4.751,12.467,w,.125,.133,trim)
      m.box(x,4.876,12.443,w,1.016,.069,lime)
    }
    for(const s of [-1,1]){
      const x=20.188*s
      m.box(x,0,11.95,1.555,6.083,1.479,ashlar,stone)
      courses(m,x,.011,12.702,1.562,5.976,ashlar,stone,1.8)
      const u=2.07+s*5.411
      m.box(u,0,12.467,1.106,6.708,.579,sand,62)
      m.box(u,6.378,12.491,1.309,.187,.77,trim)
      m.box(u,6.572,12.483,1.516,.187,.927,white)
      // The arch is off center, so each cornice spans a different distance to its corner.
      const edge=s*21.07
      m.box((edge+u)/2,5.869,12.457,Math.abs(edge-u),.164,.562,trim,0,0,true)
    }
    dollarGable(m)
    m.box(2.07,3.074,12.46,9.975,3.078,.443,sand)
    m.sign(2.07,6.654,12.735,.988,.988,treeDecal)
    m.sign(2.07,4.917,12.809,7.599,2.137,dollar)
    dollarWindows(m,-16.312,2.808,4,true)
    dollarWindows(m,2.07,9.336,8,true)
    for(const x of [-6.279,10.424])dollarWindows(m,x,3.826,3,false)
    m.box(2.084,3.071,13.457,10.176,.221,2.036,green,0,0,true)
    m.sign(-16.325,4.482,12.631,3.884,.952,pharmacy)
    for(const x of [-19.707,-9.52,1.711,15.801])vent(m,x,6.216,-3.446,1.968,1.47)
    // Pharmacy drive-up faces the bypass. Its service window is just left of center.
    m.place(shift(b,-20.936,0,-turn))
    m.box(-.456,1.056,.045,1.054,1.319,.157,iron)
    panes(m,-.456,1.138,.138,.973,1.117,1,iron)
    m.box(-.461,1.018,.199,1.112,.074,.399,alloy)
    m.box(-.456,2.864,.601,1.831,.154,1.226,black,0,0,true)
    m.sign(8.417,5.044,.071,3.959,.94,pharmacy)
    m.sign(8.53,4.292,.07,2.126,.426,{text:'DRIVE THRU',ink:'#214da8'})
    m.place(shift(b,0,-12.54,Math.PI))
    for(const x of [-9.579,16.159])m.box(x,.057,.039,1.372,2.286,.114,0xb3a797,68)
    pylon(m,b,...monument,-turn,2.595,1.847,4.834,dollarPanel,iron,.188)
    m.place(shift(b,-54,-6.2,turn-.031))
    fence(m,0,0,94,1.263,0x221f20,4)
    return
  }
  const {rod}=sculpture(m,0,0)
  for(let i=0;i<6;i++){
    const x=-2.501+i*1.834
    rod([x,3.233,14.369],[x,3.831,12.649],.021,.021,steel,4)
  }
  for(const x of [-20.25,-3.356,7.489,20.23]){
    m.box(x,4.727,12.852,.258,.143,.351,iron)
    m.box(x,4.703,12.929,.211,.028,.194,white)
  }
  for(const x of [-18.071,-14.552,-3.356,7.489]){
    const z=x< -12?12.464:12.805
    m.box(x,2.486,z,.112,.225,.135,iron)
    m.box(x,2.51,z+.069,.076,.169,.019,white)
  }
  carts(m,-2.445,13.315,6,green)
  for(const x of [-17.019,-15.602])m.sign(x,1.48,12.804,.395,.306,{text:'Rx',ink:'#fff',paper:'#224d9a'})
  for(const [x,z] of shopLights)lantern(m,x,z,7.62,true)
  for(const z of [-.99,.077])rod([-20.966,3.422,z],[-22.021,2.966,z],.023,.023,iron,4)
  for(const z of [-23,-19.8,17.62])shrub(m,-34.896,z,1.02,.695)
}
const shadowmeade={
  x:234.68,z:-1012.34,angle:-.87906,rotation:turn,draw:dollarTree,
  collide(solid,post){
    solid(...monument,.438,2.595)
    solid(-54,-6.2,94,.155,turn-.031)
    solid(-1.929,13.315,2.282,.539)
    for(const [x,z] of shopLights)post(x,z,.264)
  },
  plan({area,lawn,row,walk,tree}){
    area(-1.923,4.769,73.996,45.674)
    area(-10.04,30.413,48.28,11.445)
    area(-27.885,-7.281,15.417,23.5)
    walk(0,13.946,42.885,3.483)
    walk(-22.783,.17,3.623,23.793)
    row(-13.562,18.584,5,0,[0,3,4],2.896,1)
    row(8.158,18.584,10,0,[0,2,5,6,8,9],2.896,3)
    row(-10.644,30.088,13,0,[0,1,4,7,8,12],2.89)
    row(27.335,1.466,9,turn,[1,3,8],2.89)
    // Rounded ends on the island around the green roadside sign.
    lawn(-33.424,32.59,4.667,2.38)
    for(const z of [31.4,33.78])for(let i=0;i<6;i++)
      lawn(-33.424,z,4.667,1.25,i*Math.PI/6)
    lawn(-33.754,-1.589,4.084,23.31)
    for(const z of [-10.8,-4.863,8.136,21.122])tree(-49.636,z,6.98)
  }
}
export const eastbrookePointe=[shadowmeade]
