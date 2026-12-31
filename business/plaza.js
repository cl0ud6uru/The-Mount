import {sculpture} from '../sissyPatio.js'
import {turn,white,black,iron,shift,panes,courses,entrance,board,rail,flowerBox,pot,vent} from './kit.js'
import {type} from './lettering.js'
const base={x:-185.91,z:-87.01,angle:1.97232}
const roof=0x979fb0,cream=0xf6f2e9,green=0x1d4541,wood=0x52362b
const timber=[-17.133,-13.071,-8.93,-4.769,-.589,3.711]
const columns=[-21.871,...timber,7.64,11.461,15.222,19.456]
const galan={paper:'#29232e',text:'GALAN’S',sub:'MEAT MARKET  &  DELI',font:'bold 1em Georgia',second:'#ffb097'}
const press={paper:'#f6f4e9',ink:'#244433',text:'the local press',sub:'C  O  F  F  E  E',font:'italic bold 1em Georgia'}
const mercantile={paper:'#f8f4ed',ink:'#333331',text:'Main Street',sub:'M E R C A N T I L E',font:'italic 1em Georgia'}
function milano(c,w,h){
  c.fillStyle='#ebe6d7';c.fillRect(0,0,w,h)
  for(const s of [-1,1]){
    c.save()
    c.translate(w*.5,0);c.scale(s*w,h)
    c.fillStyle=s<0?'#375a39':'#a9483e'
    for(const y of [.1,.56])c.fillRect(.15,y,.3,.026)
    c.fillStyle='#46553d'
    c.translate(.318,.835);c.rotate(-.46)
    c.fillRect(-.052,0,.19,.012)
    for(const x of [0,.052,.104])for(const k of [-1,1]){
      c.beginPath();c.ellipse(x,.044*k,.019,.054,-.35*k,0,Math.PI*2);c.fill()
    }
    c.restore()
  }
  type(c,'M I L A N O',w/2,h*.35,w*.92,h*.337,'#292832','bold 1em Georgia')
  type(c,'I T A L I A N   R E S T A U R A N T',w/2,h*.704,w*.61,h*.094,'#343128','bold 1em Georgia')
}
function milanoRound(c,w,h){
  c.beginPath();c.arc(w/2,h/2,w*.48,0,Math.PI*2)
  c.fillStyle='#faf7ef';c.fill();c.strokeStyle='#394838';c.lineWidth=w*.028;c.stroke()
  type(c,'MILANO',w/2,h*.495,w*.86,h*.193,'#262727','bold 1em Georgia')
  type(c,'ITALIAN RESTAURANT',w/2,h*.64,w*.69,h*.062,'#343128')
}
function beef(c,w,h){
  for(const [i,word] of ['HERE’S','THE','BEEF'].entries())
    type(c,word,w/2,h*(.17+i*.333),w*.96,h*.29,'#f8f4ef','bold 1em Georgia')
}
function mural(c,w,h){
  // Recessed café arches. A shaded portrait fills the panel by the door.
  c.fillStyle='#826650';c.fillRect(0,0,w,h)
  for(let i=0;i<6;i++){
    const x=(i+.5)*w/6,r=w/14
    c.beginPath();c.arc(x,h*.405,r,Math.PI,2*Math.PI)
    c.lineTo(x+r,h);c.lineTo(x-r,h);c.fillStyle='#4c382a';c.fill()
    c.fillStyle='#9d7b5f';c.fillRect(x-r*.88,h*.45,r*1.76,h*.55)
    c.fillStyle='#aa8767';c.fillRect(x-r*.96,h*.32,r*1.92,h*.07)
    for(let j=0;j<3;j++){
      c.fillStyle=j%2?'#68503d':'#4a372b'
      c.fillRect(x+(j*.47-.66)*r,h*.51,r*.38,h*.40)
    }
  }
  c.translate(w*.607,h*.465);c.scale(h*.01,h*.01)
  function ellipse(x,y,a,b,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()
  }
  const charcoal='#2d2927',paper='#ada79c',shadow='#777268'
  ellipse(0,38,29,31,charcoal)
  ellipse(-2,43,27,32,paper)
  ellipse(0,8,9,9,shadow)
  ellipse(0,-10,13,18,charcoal)
  ellipse(-1,-11,11,14,paper)
  ellipse(-.4,-21,11,5,charcoal)
  ellipse(7,-9,3.2,10,shadow)
  for(const x of [-5,4]){
    ellipse(x,-13,3.5,1.45,charcoal)
    ellipse(x,-11,1.4,1.5,charcoal)
    ellipse(x,-4,5,2.1,charcoal)
    ellipse(x*2.67,24,1.5,16,shadow)
    ellipse(x*2.67,41,1.3,18,charcoal)
  }
  ellipse(-1,-7,1.96,4.6,shadow)
  ellipse(0,0,4.6,1,paper)
  ellipse(0,16,1.82,1.82,charcoal)
  ellipse(0,24,1.82,1.82,charcoal)
}
function lunch(c,w,h){
  c.fillStyle='#c94038';c.beginPath();c.moveTo(0,h);c.lineTo(0,0);c.quadraticCurveTo(w,0,w,h*.24);c.lineTo(w,h*.98);c.fill()
  for(const [i,l] of [...'LUNCH'].entries())type(c,l,w*.5,h*(.174+.159*i),w*.84,h*.132,'#ffe058')
}
function post(m,x,z,stoneOnly=false){
  const h=stoneOnly?1.39:1.53
  m.box(x,.073,z,.574,h,.574,0x918073,4)
  for(let j=0;j<5;j++)m.box(x,.147+j*.281,z,.61,.072,.61,j%2?0x655849:0xafa296)
  m.box(x,h+.03,z,.68,.129,.68,cream)
  if(stoneOnly)return
  m.box(x,h+.152,z,.36,1.965,.36,white)
  m.box(x,3.427,z,.484,.173,.484,cream)
}
function cafeSet(m,x,z,open){
  const {rod}=sculpture(m,x,z)
  rod([0,.196,0],[0,2.95,0],.034,.027,iron)
  rod([0,.891,0],[0,.931,0],.48,.48,0x3d3833,10)
  const point=(i,r,y)=>[x+Math.sin(i*Math.PI/5)*r,y,z+Math.cos(i*Math.PI/5)*r]
  for(let j=0;j<10;j++){
    const foot=i=>point(i,open?1.22:i%2?.239:.354,open?2.345:1.465)
    const tip=i=>point(i,.065,2.927)
    m.face(foot(j),foot(j+1),tip(j+1),tip(j),0,j%2?green:0x2a544d)
    m.face(foot(j+1),foot(j),tip(j),tip(j+1),0,green)
  }
  for(const s of [-1,1]){
    const u=x+s*.796
    m.box(u,.63,z,.46,.044,.465,black)
    for(const a of [-1,1]){
      m.box(u+.192*s,.172,z+.203*a,.028,.945,.028,iron)
      m.box(u-.182*s,.172,z+.203*a,.028,.488,.028,iron)
      m.box(u+.193*s,.913+.117*a,z,.039,.046,.439,iron)
    }
  }
}
function mansard(m,x,z,length,corner=true){
  const L=x-length/2,d=2.29,n=Math.ceil(length/2.07)
  const p=(i,t)=>[L+(corner?d*t:0)+(length-(corner?2:1)*d*t)*i/n,3.687+t*2.174,z-d*t]
  for(let i=0;i<n;i++)m.face(p(i,0),p(i+1,0),p(i+1,1),p(i,1),1,roof)
  m.box(x,3.56,z-.045,length,.134,.197,cream,0,0,true)
  m.box(x,3.55,z-1.722,length,.078,3.34,cream,0,0,true)
  m.box(x-(corner?0:d/2),5.841,z-2.317,length-(corner?2:1)*d,.12,.165,cream)
  if(!corner)m.face([L,3.61,z],[L,5.86,z-d],[L,3.61,z-d],null,0,cream)
}
// Back of the market, front shops and two low service rooms. The arcade
// is open, so the wall line stops well short of the eaves and columns.
const walls=[
  [-6.96,-13.205,25.27,31.23,4.61], // -19.595..5.675
  [12.3275,13.85,13.305,23.28,3.6],
  [-6.96,13.95,25.27,23.08,3.59],
  [9.71,-26.55,8.07,3.71,2.64],
  [7.395,-1.115,3.44,6.65,2.76]
]
function shopRoofs(m){
  for(const [x,z,w,d,h] of walls)m.box(x,-.05,z,w,h+.05,d,0xfaf8f2,80,3)
  // The black roof falls across the block. Both adjacent white roofs
  // drain toward the service yard at different pitches.
  function sheet(left,right,z,back,front,finish,tint){
    const A=[left,back[0],z],B=[right,back[1],z]
    const C=[right,front[1],26.55],D=[left,front[0],26.55]
    m.face(D,C,B,A,finish,tint)
    const side=(a,b)=>m.face([a[0],3.565,a[2]],[b[0],3.565,b[2]],b,a,62,cream)
    side(B,A)
    side(A,D)
    side(C,B)
    side(D,C)
    m.face([left,3.565,z],[right,3.565,z],[right,3.565,26.55],[left,3.565,26.55],0,cream)
  }
  sheet(-20.27,-4.48,2.47,[7.075,6.58],[7.075,6.58],2,0x4b4b52)
  sheet(-4.48,12.55,2.19,[3.82,3.78],[4.94,4.9],3,0xedece6)
  sheet(12.55,18.97,2.19,[3.68,3.68],[4.12,4.12],3,0xe4e3e2)
  m.box(18.875,3.56,14.35,.246,.768,24.37,cream,62)
  m.box(18.876,4.322,14.35,.291,.086,24.449,0xcfcbbf)
  m.box(-6.96,4.576,-13.26,25.389,.103,31.48,0xe7e4df,0,3)
  // White parapets facing the street and along the full parking aisle.
  m.box(-12.36,5.78,26.577,15.955,1.246,.213,0xe5e1d6,62)
  m.box(-20.207,4.32,-1.076,.233,2.71,55.382,0xe5e1d6,62)
  m.box(-12.36,7.016,26.577,16.01,.101,.26,cream)
  m.box(-20.207,7.008,-1.076,.297,.101,55.458,cream)
  for(let i=0;i<5;i++)m.box(-19.53+i*3.593,5.899,26.696,.039,1.095,.044,0xbebbb4)
  for(let i=0;i<16;i++)m.box(-20.338,5.89,25.35-i*3.509,.046,1.099,.046,0xbebbb4)
  m.box(-19.923,4.38,-13.285,.79,.25,31.092,cream)
  m.box(-19.653,3.618,-28.755,1.317,1.094,.168,cream)
  m.box(7.219,3.63,26.389,23.437,2.236,.189,0xe5e1d6)
  for(const [x,y,z,w,d,h] of [
    [-10.09,6.68,19.26,1.87,2.66,1.541],[-9.47,6.645,8.72,1.37,1.12,.982],
    [-6.63,6.576,13.24,1.46,1.49,.963],[-.91,4.154,11.96,1.83,1.96,1.293],
    [2.79,4.06,10.13,1.432,1.73,1.043],[-6.62,4.638,.46,1.68,1.37,1.021],
    [4.12,4.619,-24.52,1.43,1.83,1.2]
  ])vent(m,x,y,z,w,d,h)
}
function arcade(m,b,near){
  m.place(b)
  if(!near){
    shopRoofs(m)
    mansard(m,-.722,28.841,43.684)
    // The hip returns to the white side wall above the steps.
    m.face([21.12,3.687,28.841],[21.12,3.687,25.48],[18.83,5.861,25.48],[18.83,5.861,26.551],1,roof)
    m.face([21.12,3.606,25.48],[18.83,3.606,25.48],[18.83,5.861,25.48],null,0,cream)
    m.box(21.022,3.56,27.092,.197,.134,3.16,cream)
    m.place(shift(b,0,0,turn))
    panes(m,-12.23,1.305,19.004,1.539,1.419,1,cream)
    entrance(m,-4.281,.125,19.007,1.037,2.315,cream,false)
    for(const x of [-25.26,-21.57,-16.58,-6.08,-2.51])
      m.box(x,.023,19.034,.231,4.262,.199,0xe7e4da)
    m.box(-13.83,3.566,19.043,23.29,.138,.149,0xeae8de)
    // Exposed return running down the south parking aisle.
    m.place(shift(b,0,0,-turn))
    mansard(m,.016,22.564,57.65,false)
    courses(m,-1.583,.082,19.612,54.09,3.595,0xffffff)
    for(const x of [-27.9,-24.04,-20.19,-16.29,-12.44,-8.57,-4.73,-.81,3.075,6.973,10.852,14.717,18.576,22.481,26.35])post(m,x,22.013)
    for(const x of [-21.75,-13.9,-6.47,1.27,8.917,16.711]) {
      entrance(m,x,.113,19.673,1.468,2.625,white,false)
      panes(m,x+2.756,.567,19.675,3.342,2.17,2,iron,1,83)
    }
    for(const x of [21.16,23.73])panes(m,x,.635,19.7,1.88,2.191,1,iron,1,83)
    board(m,22.341,5.146,22.72,2.6,1.811,galan)
    const {rod}=sculpture(m,0,0)
    for(const x of [21.225,23.457])rod([x,5.785,22.66],[x,4.88,21.25],.027,.027,iron,4)
    m.sign(23.73,1.548,19.768,1.654,1.534,beef)
    m.sign(23.99,2.493,19.768,.796,.252,{text:'OPEN',ink:'#ff6655',paper:'#211c25',border:'#585bac'})
    m.box(-.242,.003,20.716,57,.097,3.239,0xcec1a7,0,66)
    m.place(b)
    // The public walkway is under the overhang, with a separate raised
    // dining terrace, low stone piers and a stair on the north end.
    m.box(-1.129,.01,27.228,41.953,.131,3.848,0xd3c7af,0,66)
    m.box(-5.856,.004,29.16,22.724,.199,2.923,0xa8957d,4,66)
    m.box(14.207,.002,29.427,10.786,.193,2.26,0xb5a68d,4,66)
    courses(m,-.291,.115,25.503,38.452,3.594,0xfffefa)
    for(const x of columns){
      if(timber.includes(x))m.box(x,.124,28.277,.365,3.475,.365,0xa88775,72)
      else post(m,x,28.277)
    }
    panes(m,-18.13,.768,25.553,2.298,2.091,2,iron,1,83)
    for(const x of [-15.22,-11.28,-7.314,-3.462,.605,4.79])m.box(x,.125,25.686,.204,3.464,.243,wood,72)
    m.sign(-13.253,1.824,25.69,3.765,3.065,{text:'Welcome',sub:'W I N E     &     D I N E',font:'italic bold 1em Georgia',paper:'#40382d'})
    m.sign(-2.873,1.719,25.686,15.091,3.115,mural)
    entrance(m,-6.984,.152,25.721,1.418,2.82,wood,false)
    for(const [x,w] of [[5.953,2.066],[9.937,2.11],[12.349,2.273],[16.973,3.125]]){
      panes(m,x,.74,25.657,w,2.415,1,black,1,x<13?82:83)
      flowerBox(m,x,.717,25.936,w-.066)
    }
    for(const x of [7.941,14.451])entrance(m,x,.139,25.66,1.61,2.893,white,false)
    board(m,-5.935,4.951,28.988,3.389,1.412,milano)
    for(const x of [-7.344,-5.932,-4.528])m.box(x,3.657,28.9,.062,.878,.083,0xc3c5c0)
    // Three projecting signs, legible from both ends of the arcade.
    for(const [x,art] of [[3.711,milanoRound],[7.64,mercantile],[15.222,press]]){
      const bracket=shift(b,x,28.37,-1.1),round=art===milanoRound,w=round?.84:1.079
      m.place(bracket)
      m.box(.7,3.416,0,1.41,.051,.051,iron)
      m.box(.827,3.27,0,.035,.15,.035,iron)
      if(!round)m.box(.827,2.435,0,w+.032,.872,.063,white)
      for(const a of [0,Math.PI]){
        m.place(shift(bracket,.827,0,a))
        m.sign(0,2.869,round?.003:.04,w,.84,art)
      }
    }
    return
  }
  const {rod}=sculpture(m,0,0)
  for(const x of timber){
    m.box(x,2.832,28.529,.179,.334,.174,black)
    m.box(x,2.88,28.621,.107,.225,.019,0xffda99)
    m.box(x,3.155,28.529,.219,.05,.216,iron)
  }
  for(const x of [-7.344,-5.935,-4.528])rod([x,3.689,28.938],[x,5.573,27.078],.028,.028,cream,4)
  for(const x of [-17.11,-13.071,-8.93,-4.769,-.589,3.711]){
    const length=x===3.711?1.19:3.59
    post(m,x,30.579,true)
    rail(m,x+.277+length/2,.22,30.575,length,1.076,wood,.148)
    cafeSet(m,x+1.815,29.05,false)
  }
  rail(m,14.227,.196,30.502,10.383,1.206,black,.137)
  for(const x of [-20.085,11.412,16.881])cafeSet(m,x,29.342,x<0)
  for(const x of [-17.14,5.384,9.035,19.419]){
    m.place(shift(b,x,29.477,turn))
    rail(m,0,.115,0,2.141,1.225,black)
  }
  m.place(b)
  board(m,-10.94,.919,30.67,3.39,.834,{paper:'#efeee6',ink:'#313733',text:'Daily Lunch Menu',sub:'Starting at $7.99',font:'italic 1em Georgia'},cream,.038)
  for(let j=0;j<4;j++)m.box(19.819+j*.33,.008,27.326,.357,.202-j*.046,2.231,0xc9b9a5,0,66)
  rod([19.634,1.37,28.371],[21.01,1.106,28.371],.031,.031,iron)
  m.box(21.004,.024,28.373,.057,1.085,.057,iron)
  for(const x of [-15.847,-12.128,-8.092,-4.233,.39,4.623,8.65]){
    m.box(x,2.913,28.199,.022,.692,.022,iron)
    pot(m,x,2.515,28.199,.245,x===4.623||x===8.65,wood)
  }
  m.box(8.5,3.671,32.219,.055,.059,1.079,iron)
  m.box(8.5,3.169,31.764,.03,.538,.03,iron)
  pot(m,8.5,2.589,31.764,.354,true)
  for(const s of [0,Math.PI]){
    m.place(shift(b,-20.2,33.233,-1.059+s))
    m.sign(0,1.583,.012,.739,3.044,lunch)
  }
  m.place(b)
  m.box(-20.351,0,33.007,.038,3.051,.038,iron)
  for(const z of [-25,-21,-17,-13,-9,-5,-1,3,7,11,15,19,23]){
    m.box(-22.805,.015,z,.245,.158,1.988,0xc0b5a1)
    m.box(-25.27,.007,z-1.986,5.33,.012,.093,z>14?0x75b7cc:cream)
  }
  for(let i=0;i<6;i++){
    m.place(shift(b,-27.12+i*.718,24.889,.421))
    m.box(0,.009,0,.076,.009,3.34,0x74a8bb)
  }
}

export const plaza=[{
  ...base,draw:arcade,open:true,
  revision:{height:7.117,roofColor:0x545458,p:[
    [-19.595,-28.82],[5.675,-28.82],[5.675,-28.405],[13.745,-28.405],
    [13.745,-24.695],[5.675,-24.695],[5.675,-4.44],[9.115,-4.44],
    [9.115,2.21],[18.98,2.21],[18.98,25.49],[-19.595,25.49]
  ].map(([u,v])=>{const {x,z}=shift(base,u,v);return [x,z]})},
  plan({walk,lawn,row}){
    walk(0,31.58,47.82,1.875)
    lawn(0,33.726,45.67,1.829)
    row(22.364,13.836,7,turn,[1,3,5],3.062)
  },
  collide(solid,post){
    for(const [x,z,w,d] of walls)solid(x,z,w,d)
    solid(-5.86,30.577,22.72,.148);solid(14.227,30.502,10.383,.132)
    for(const x of [-17.14,5.384,9.035,19.419])solid(x,29.477,.127,2.141)
    for(const x of columns)post(x,28.277,.263)
    for(const x of [-20.085,-15.295,-11.256,-7.115,-2.954,1.226,5.526,11.412,16.881])solid(x,29.063,1.987,.823)
    post(-20.351,33.007,.063)
    for(let i=0;i<15;i++)post(-22.013,-27.9+i*3.875,.279)
  }
}]
export const marketParking=[-21,-13,-9,-1,3,11,15,19].map(z=>{
  const p=shift(base,-25.448,z,-turn)
  return [p.x,p.z,p.angle,4]
})
