import {sculpture} from '../sissyPatio.js'
import {turn,white,black,iron,brick,stone,shift,courses,panes,entrance,board,shrub,vent,lantern} from './kit.js'
import {clearance,direction,orderStation,pickup,lampRow} from './driveThrough.js'

const wall=0xe6c491,sand=0xe3cdb1,terra=0xd78443,lintel=0x998570,purple=0x704886,
  ridge=0x776350,umber=0x4b3b32,trim=0x373334

function bell(c,w,h){
  c.translate(w/2,h/2);c.scale(w/132,h/110)
  c.save();c.rotate(-.33)
  c.fillStyle='#5b257b'
  c.beginPath();c.moveTo(-59,4);c.lineTo(-58,-8);c.quadraticCurveTo(33,-58,59,4)
  c.lineTo(58,23);c.bezierCurveTo(49,45,-40,47,-59,17);c.closePath();c.fill()
  c.fillStyle='#f3c148';c.beginPath();c.arc(5,21,15,0,Math.PI*2);c.fill()
  c.fillStyle='#662780';c.beginPath();c.ellipse(0,14,47,10,0,0,Math.PI*2);c.fill()
  c.fillStyle='#efe6ea'
  c.beginPath();c.moveTo(-56,5);c.lineTo(-39,-11);c.quadraticCurveTo(-31,-51,-7,-44)
  c.arc(0,-45,7,Math.PI,0);c.quadraticCurveTo(34,-48,39,-10)
  c.lineTo(56,6);c.quadraticCurveTo(5,-8,-56,5);c.fill()
  c.fillStyle='#d72f68';c.beginPath();c.moveTo(-49,1);c.lineTo(-36,-12)
  c.quadraticCurveTo(-7,-78,31,-23);c.lineTo(46,0);c.quadraticCurveTo(11,-10,-49,1);c.fill()
  c.fillStyle='#b61f57';c.beginPath();c.moveTo(-18,-37);c.lineTo(-12,-7);c.lineTo(32,-3);c.fill()
  c.restore()
}
function portal(m,near,wide=1){
  // The white crest bridges a gap above the stucco. The stepped piers
  // flank a recessed entrance, one facing the lot and one at the short end.
  const w=4.91*wide
  if(!near){
    for(const side of [-1,1]){
      const x=side*(w*.5-.403)
      m.box(x,.067,.817,.814,2.97,1.84,terra)
      m.box(x,.068,.867,.882,1.94,1.997,0xae8a6b,stone)
      m.box(x,1.939,.868,.98,.118,2.097,0x947456)
      for(const t of [0,1])m.box(x,2.451+t*.374,1.771,.225,.22,.119,umber)
    }
    m.box(0,2.986,.824,w,2.44,1.812,terra,0,3,true)
    m.box(0,5.42,.869,w+.109,.116,1.904,ridge)
    m.box(0,2.947,1.787,w-.973,.24,1.22,trim,0,0,true)
    m.box(0,3.186,1.774,w-1.02,.05,1.18,0x97877f)
    m.sign(0,3.61,1.787,3.02,.544,{text:'TACO BELL',ink:'#37215a'})
    m.sign(0,5.033,1.804,1.84,1.562,bell)
    entrance(m,0,.139,.068,1.717,2.688,trim)
    const crest=i=>[w*1.101*(i/20-.5),5.622+.786*Math.sin(Math.PI*i/20)**2]
    for(let i=0;i<20;i++){
      const [u,y]=crest(i),[v,Y]=crest(i+1)
      const a=[u,y,1.83],b=[v,Y,1.83],c=[v,Y+.265,1.83],d=[u,y+.265,1.83]
      const back=p=>[p[0],p[1],1.247]
      m.face(a,b,c,d,0,white);m.face(back(b),back(a),back(d),back(c),0,white)
      m.face(d,c,back(c),back(d),0,cream)
      m.face(b,a,back(a),back(b),0,cream)
      if(!i)m.face(back(a),a,d,back(d),0,cream)
      if(i===19)m.face(b,back(b),back(c),c,0,cream)
    }
    for(const x of [-1.96,0,1.96])m.box(x,5.512,1.589,.127,x? .384:.896,.161,0xb2aca4)
    return
  }
  m.box(0,2.826,.93,.69,.045,.484,0xffecc1,0,0,true)
  for(const x of [-2.074,2.074])m.box(x,1.384,1.898,.113,.115,.109,0x80624a)
}
const cream=0xf2efe3
function shades(m,x,z,w){
  const n=Math.ceil(w/.417)
  m.box(x,2.797,z+.654,w,.116,.142,umber)
  for(let i=0;i<=n;i++)m.box(x+(i/n-.5)*w,2.736,z+.349,.077,.213,.897,umber,0,0,true)
  const {rod}=sculpture(m,0,0)
  for(let i=0;i<=3;i++)rod([x+(.31*w)*(i-1.5),3.351,z],[x+(.31*w)*(i-1.5),2.899,z+.723],.019,.019,black)
  lampRow(m,x,z,3.867,w,3)
}
function dining(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.07,0,24.72,4.394,9.825,wall)
    m.box(0,4.288,0,24.903,1.106,9.972,lintel,0,3)
    m.box(0,4.166,0,24.839,.144,9.973,purple)
    m.box(0,5.377,0,25.122,.17,10.145,ridge,0,3)
    m.box(0,5.519,0,24.49,.08,9.626,0xbfbeb6,0,3)
    m.box(0,-.04,0,24.83,.53,9.94,0xa68265,stone)
    // Three picture windows look toward Oakbrooke.
    for(const x of [-10.771,-7.878,-4.944])panes(m,x,.542,5.012,2.582,2.317,2,trim,1,83)
    shades(m,-7.846,5.064,8.912)
    pickup(m,9.423,4.954,1.243,trim,umber)
    m.box(3.751,1.039,4.954,1.086,2.338,.143,0xd6af7e)
    for(const x of [3.209,4.271])m.box(x,.957,5.048,.124,2.586,.17,0xb6906c)
    shades(m,3.756,4.978,1.591)
    m.box(14.405,0,0,4.127,3.085,9.835,wall)
    m.box(14.405,3.043,0,4.215,.117,9.91,ridge,0,3)
    m.box(21.91,0,1.36,4.401,2.082,5.313,sand,4)
    m.box(21.91,2.062,1.36,4.496,.13,5.393,0x938275)
    m.box(21.91,.099,4.027,4.426,1.973,.141,iron,63)
    m.place(shift(b,-12.38,0,-turn))
    panes(m,3.707,.645,.049,2.107,2.341,1,trim,1,83)
    board(m,3.704,1.684,.122,1.451,1.821,{text:'LIVE MÁS',sub:'T A C O   B E L L',paper:'#835199',font:'italic bold 1em Arial'},cream,.04)
    shades(m,3.658,.103,2.414)
    m.place(shift(b,0,-4.934,Math.PI))
    for(const x of [1.144,8.135])pickup(m,x,.052,1.792,trim,terra)
    m.place(shift(b,16.502,0,turn))
    m.box(-1.017,0,0,1.41,2.26,.18,0x968879)
  }
  m.place(shift(b,-1.109,5.012));portal(m,near)
  m.place(shift(b,-12.445,.033,-turn));portal(m,near,.972)
  m.place(b)
  if(!near)return
  for(const x of [-8,3,9])vent(m,x,5.592,.217,2.705,1.983,.633)
  for(let i=0;i<11;i++)shrub(m,-12.103+i*.797,6.023,.522,.82+(i%3)*.172,.11)
  for(let i=0;i<5;i++)shrub(m,2.47+i*.746,6.081,.511,.824,.097)
  for(const z of [-3.73,-2.889,2.899,3.653])shrub(m,-13.348,z,.647,.926,.115)
  for(const x of [1.798,6.143,10.89])m.box(x,2.122,4.994,.232,.463,.203,black)
  direction(m,b,-13.862,12.583,-turn,'DRIVE THRU  →','#522760','TACO BELL')
  orderStation(m,b,23.712,-5.129,-turn,purple)
  clearance(m,b,29.796,-5.435,turn,0xe4c12d)
  for(const [x,z] of lights)lantern(m,x,z,7.74,true)
  for(let j=0;j<7;j++)m.box(6.838+2.933*j,.013,7.537,1.839,.142,.223,0xbbb1a1)
  m.box(-5.94,.034,6.811,7.192,.128,.14,0xbaa68e)
  m.box(-5.94,.034,5.231,7.192,.128,.14,0xbaa68e)
  for(const [x,z] of [[-1.133,7.891],[-14.507,-.12]]){
    m.place(shift(b,x,z,x< -3?-turn:0))
    m.box(0,.124,0,2.016,.018,.806,0xc2ad86,0,66)
    for(let j=0;j<16;j++)m.box(-.91+j*.118,.139,0,.043,.017,.697,0xe8c66e)
  }
  m.place(b)
  // Slender conduit and the service meter on the back wall.
  for(const x of [11.32,11.67,12.02])m.box(x,.083,-5.004,.063,3.01,.063,0x827c70)
  m.box(11.688,.99,-5.068,1.097,.661,.196,0x9f9a8f)
}

const lights=[[-43.23,14.782],[-8.63,25.086],[25.164,24.885],[35.162,-2.642]]
export const tacoBell={
  x:490.17,z:-193.96,angle:2.48217,draw:dining,
  collide(solid,post){
    solid(14.405,0,4.127,9.835)
    for(const x of [-3.161,.943])solid(x,5.893,.936,1.839)
    for(const z of [-1.902,1.964])solid(-13.31,z,1.84,.936)
    solid(21.91,1.36,4.49,5.38)
    solid(23.712,-5.129,.923,2.45)
    solid(-13.862,12.583,.177,1.591)
    for(const [x,z] of lights)post(x,z,.271)
    post(29.796,-5.435,.084)
  },
  plan({area,walk,lawn,row}){
    area(4.64,6.239,76.65,35.06)
    area(-35.121,1.482,26.25,25.731)
    area(39.664,.16,9.5,13.1)
    walk(.513,5.574,31.585,3.582)
    walk(-13.148,.031,3.296,9.34)
    lawn(-9.2,5.944,8.947,1.346)
    lawn(-9.924,11.669,11.414,6.249)
    lawn(-7.024,27.784,10.1,4.651,.363)
    lawn(-30.34,11.94,13.232,3.036)
    row(15.636,9.775,7,0,[0,3,4,5,6],2.933,1)
    row(6.276,22.036,10,0,[0,6,9],3)
    row(-33.245,7.826,7,0,[2,3],2.908)
    row(-34.232,-3.465,7,0,[1],2.94)
  }
}
