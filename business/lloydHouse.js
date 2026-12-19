import {shift,turn,white,black,iron,steel,concrete,stone,shingle,metal,panel,gable,hip,shrub,board} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The James M. Lloyd House faces Bardstown, with the low kitchen ell
// running back along Dooley. The upper door opens just above the porch roof.
const milk=0xf3f0e7,cream=0xe3ddcd,weatherboard=16,green=0x888953
const posts=[-4.38,-1.46,1.46,4.38]
const marker=[-8.97,7.39,-1.12]

function museumName(c,w,h){
  const ink='#282728',face='900 1em Georgia'
  c.fillStyle='#f0ede1';c.fillRect(0,0,w,h)
  c.strokeStyle='#635b51';c.lineWidth=h*.012;c.strokeRect(.02*w,.04*h,.96*w,.92*h)
  type(c,'1880',w/2,h*.178,.246*w,.17*h,ink,face)
  type(c,'LLOYD HOUSE',w/2,h*.467,.903*w,.277*h,ink,face)
  type(c,'M U S E U M',w/2,h*.776,.677*w,.215*h,ink,face)
}

// The six pairs of opposed piercings are cut through the porch frieze.
// The same openwork motif continues down the corner brackets.
function fretwork(c,w,h){
  c.scale(w/292,h/69)
  c.fillStyle='#e6e3d5';c.beginPath();c.rect(0,0,292,30)
  for(const x of [36.5,109.5,182.5,255.5]){
    c.save();c.translate(x,15);c.scale(x%146<73?1:-1,1)
    c.moveTo(-22,-8);c.lineTo(28,0);c.lineTo(-22,8)
    c.bezierCurveTo(-30,11,-30,1,-25,0)
    c.bezierCurveTo(-30,-1,-30,-11,-22,-8)
    c.closePath();c.restore()
  }
  c.fill('evenodd')
  for(const side of [1,-1]){
    c.save();c.translate(side===1?0:292,30);c.scale(side,1)
    c.beginPath()
    c.moveTo(0,0);c.lineTo(44,0);c.lineTo(26,12)
    c.bezierCurveTo(24,20,16,20,14,25);c.lineTo(3,39);c.lineTo(0,39);c.closePath()
    for(const [x,y,r] of [[10,6,3],[19,6,3],[10,16,3],[16,12,1.8]]){
      c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)
    }
    c.moveTo(28,4);c.lineTo(33,4);c.lineTo(25,10);c.closePath()
    c.moveTo(8,23);c.lineTo(12,22);c.lineTo(8,28);c.closePath()
    c.fill('evenodd');c.restore()
  }
}

function bunting(c,w,h){
  c.translate(w/2,0);c.scale(w/2,h)
  for(const [r,color] of [[1,'#ac3a44'],[.875,'#eee5d7'],[.683,'#283256'],[.505,'#f5e9d9'],[.272,'#a62d40']]){
    c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,Math.PI);c.fill()
  }
  c.fillStyle='#f4eee2'
  for(let j=0;j<13;j++){
    const a=(j+.5)*Math.PI/13,x=.594*Math.cos(a),y=.594*Math.sin(a)
    c.beginPath()
    for(let n=0;n<10;n++){
      const t=a+n*Math.PI/5,r=n%2?.027:.066
      c.lineTo(x+r*Math.cos(t),y+r*Math.sin(t))
    }
    c.fill()
  }
  for(let i=0;i<37;i++){
    const a=i*Math.PI/37
    c.fillStyle=i%2?'#25183135':'#ffffff24'
    c.beginPath();c.moveTo(0,0);c.arc(0,0,1,a,a+.069);c.fill()
  }
}

function lace(c,w,h){
  for(let i=0;i<24;i++){
    c.fillStyle=['#ebdfc49a','#c3b9a56a','#f3ead678','#fffae9af'][i%4]
    c.fillRect(i*w/24,0,w/24+.2,h*(.947+.046*Math.sin(i*2.81)))
  }
  c.fillStyle='#ebe2cf';c.fillRect(0,.877*h,w,.031*h)
  for(let i=0;i<15;i++){
    c.beginPath();c.arc((i+.5)*w/15,h*.91,.032*w,0,Math.PI);c.fill()
  }
}

function sash(m,x,y,z,w=1.026,h=2.17,traditional=true){
  const glass=w-.18
  m.box(x,y,z+.021,w,h,.097,milk)
  panel(m,x,y+.086,z+.072,glass,h-.162,81,0xd6d4c4)
  m.box(x,y-.055,z+.069,w+.099,.081,.184,cream)
  m.box(x,y+h-.05,z+.045,w+.072,.071,.112,milk)
  m.box(x,y+h*.501,z+.079,w-.13,.052,.052,white)
  if(traditional){
    m.sign(x,y+h*.744,z+.079,glass-.029,h*.433,lace)
    m.box(x,y+.06,z+.087,.027,h-.121,.039,cream)
  }
}

function entry(m,y,upper){
  const z=5.485,H=upper?2.543:2.62
  m.box(0,y,z,1.174,H,.151,milk)
  m.box(0,y+H-.367,z+.083,.925,.275,.022,0x3c4140)
  m.box(0,y+H-.372,z+.098,.033,.293,.033,white)
  m.box(0,y+H-.455,z+.062,1.165,.071,.147,cream)
  m.box(0,y-.037,z+.074,1.28,.07,.211,cream)
  if(upper){
    panel(m,0,y+1.021,z+.086,.795,1.015,81)
    m.sign(0,y+1.833,z+.094,.787,.356,lace)
    m.box(0,y+1.013,z+.106,.033,1.027,.028,white)
    for(const x of [-.188,.188]){
      m.box(x,y+.163,z+.083,.316,.657,.021,0xc9c3b5)
      m.box(x,y+.191,z+.095,.273,.599,.02,milk)
    }
    return
  }
  panel(m,0,y+.091,z+.084,.825,2.025,81,0x8d7f75)
  m.sign(0,y+.493,z+.092,.805,.762,lace)
  m.box(0,y+.746,z+.118,.874,.06,.047,white)
  for(let i=-4;i<=4;i++)m.box(i*.084,y+.778,z+.113,.021,.161,.023,cream)
  m.box(0,y+.935,z+.116,.876,.047,.049,white)
  const {rod,round}=sculpture(m,0,z+.125)
  for(const s of [-1,1])for(const l of [1,-1]){
    const Y=l>0?1:2.087
    rod([.23*s,y+Y,0],[.409*s,y+Y+.18*l,0],.014,.014,milk)
    round(.352*s,y+Y+.055*l,.006,.036,.036,.025,cream,7,3)
  }
  round(.426,y+1,.031,.041,.041,.049,0xb38d51)
  board(m,-.797,2.143,z+.053,.329,.24,{text:'LLOYD HOUSE',sub:'1880',ink:'#e8c997',paper:'#514131'},0x80673e,.029)
}

function clapboards(m,x,z,w,d,bottom,top,rows,tint=0xffffff){
  const pitch=(top-bottom)/rows
  for(let i=0;i<rows;i++)m.box(x,bottom+i*pitch,z,w,pitch,d,tint,weatherboard)
  for(const side of [-1,1])for(const u of [-1,1])
    m.box(x+(w/2-.051)*u,bottom,z+(d/2-.051)*side,.152,top-bottom,.152,white)
}

function houseShell(m,b){
  // Limestone base, two-storey front range and lower ell.
  m.box(0,-.066,2.341,11.89,.421,6.278,0xc2b6a0,stone)
  clapboards(m,0,2.341,11.89,6.278,.355,6.994,3)
  m.box(-.624,-.068,-3.792,10.583,.408,6.028,0xb9ab92,stone)
  clapboards(m,-.624,-3.792,10.583,6.028,.34,3.322,1)
  gable(m,-.624,-3.564,11.19,7.023,3.32,1.803,0x425743,0xffffff,cream,weatherboard,metal)
  m.place(shift(b,0,2.341,turn))
  gable(m,0,0,7.053,12.413,6.995,1.881,green,0xffffff,white,weatherboard,0)
  m.place(b)
  for(const s of [-1,1]){
    m.box(0,6.746,2.341+s*3.174,12.018,.247,.153,cream)
    m.box(0,6.955,2.341+s*3.279,12.334,.092,.439,milk,0,0,true)
    m.box(0,7.062,2.341+s*3.526,12.45,.111,.121,0xe0ddcf)
    m.box(s*1.009,8.44,2.355,.59,1.268,.596,0xd8c5a7,67)
    m.box(s*1.009,9.667,2.355,.701,.165,.682,0xe0ccb3,67)
    m.box(s*1.009,9.823,2.355,.637,.081,.647,0x714937,0,3)
  }
  m.box(0,8.963,2.341,12.482,.082,.169,0x686e47)
  // Porch deck and shed roof. Keep the upper threshold clear of the roof.
  m.box(0,.112,6.458,9.071,.462,2.064,0x807059,5)
  m.box(0,.559,6.467,9.185,.103,2.142,0xab9c83,0,72,true)
  for(const x of posts)m.box(x,.646,7.331,.128,2.906,.128,white)
  m.face([-4.733,3.701,7.654],[4.733,3.701,7.654],[4.733,3.85,5.452],[-4.733,3.85,5.452],metal,0xc1bdae)
  m.box(0,3.602,6.533,9.36,.091,2.195,cream,0,0,true)
  m.box(0,3.598,7.613,9.552,.137,.109,milk)
  for(const s of [-1,1]){
    const u=s*4.669
    m.box(u,3.566,6.526,.141,.132,2.196,white)
    const a=[u,3.683,7.622],v=[u,3.683,5.448],r=[u,3.841,5.448]
    m.face(a,v,r,null,0,cream);m.face(r,v,a,null,0,cream)
  }
}

function porch(m,b){
  for(let i=0;i<4;i++){
    m.box(0,.015,7.694+.321*i,1.663,.515-.124*i,.339,0xa58a6e,concrete,66)
    m.box(0,.499-.124*i,7.708+.321*i,1.691,.042,.349,0xb4a48a,0,66)
  }
  for(const x of posts)for(const y of [.646,.736,3.232,3.311])
    m.box(x,y,7.331,.174,.066,.179,milk)
  for(const x of [-2.92,0,2.92]){
    m.box(x,3.291,7.331,2.811,.044,.156,cream)
    for(const a of [0,Math.PI]){
      m.place(shift(b,x,7.331,a))
      m.sign(0,3.261,.052,2.921,.69,fretwork)
      if(x)m.sign(0,2.943,.016,1.637,.754,bunting)
    }
    m.place(b)
  }
  // Suspended slatted swing, tucked into the right porch bay.
  const {rod}=sculpture(m,2.775,6.075)
  for(const s of [-1,1]){
    const u=.753*s
    rod([u,3.604,0],[u,1.11,.267],.011,.011,iron)
    rod([u,3.604,0],[u,1.11,-.267],.011,.011,iron)
    m.box(2.775+u,1.08,6.075,.067,.066,.641,black)
    m.box(2.775+u,1.08,5.833,.066,.552,.054,black)
  }
  for(let i=0;i<5;i++){
    m.box(2.775,1.114,5.85+.11*i,1.62,.044,.087,iron)
    m.box(2.775,1.178+i*.098,5.833,1.62,.071,.054,iron)
  }
}

// The paint on the lowest courses has worn through at the Dooley end.
function wornPaint(c,w,h){
  for(let i=1;i<=135;i++){
    const a=Math.sin(i*161.271),v=.5+.43*Math.sin(i*72.273),top=(i%11+.21*a)/11
    c.fillStyle=['#978e7d','#bfb9a8','#aba79c','#7c786a'][i%4]
    c.fillRect(w*v,top*h,w*a*.073,h*(.006+.008*v))
  }
}

function trim(m,b){
  for(const s of [-1,1]){
    for(const y of [.995,4.296])sash(m,s*3.493,y,5.48)
    m.box(s*5.824,.116,5.555,.089,6.818,.087,cream)
    m.place(shift(b,s*5.945,2.341,s*turn))
    for(const y of [.995,4.296])sash(m,0,y,0)
    m.place(shift(b,s*5.2915-.624,-3.792,s*turn))
    sash(m,s*.997,.826,0,.843,1.946)
    if(s<0){
      m.box(2.364,.225,.046,1.095,2.496,.098,0xa88a66,72)
      m.sign(2.04,1.138,.061,1.83,1.449,wornPaint)
    }
    m.place(b)
    // Standing seams run down both planes, with a narrow folded return.
    for(let i=-12;i<=12;i++){
      const x=.49*i
      const A=[x,7.126,2.341+s*3.524],B=[x,9.011,2.341]
      const C=[x+.026,9.041,2.341],D=[x+.026,7.157,2.341+s*3.524]
      m.face(A,B,C,D,0,0x586043);m.face(D,C,B,A,0,0xb6b481)
    }
  }
  m.sign(-5.031,2.968,5.497,1.423,1.361,wornPaint)
  m.place(shift(b,-5.945,2.341,-turn))
  m.sign(-1.879,1.614,.016,2.306,1.651,wornPaint)
  m.place(shift(b,0,-.798,Math.PI))
  for(const x of [-3.493,3.493])sash(m,x,4.296,0)
  m.place(shift(b,-.624,-6.806,Math.PI))
  for(const x of [-2.78,2.78])sash(m,x,.826,0,.843,1.946)
  m.place(b)
  entry(m,.662,false);entry(m,3.861,true)
  porch(m,b)
}

function cornerSign(m,b){
  const f=shift(b,...marker)
  m.place(f)
  for(const x of [-1.035,1.035]){
    m.box(x,.01,0,.122,2.164,.122,milk)
    m.box(x,2.123,0,.169,.082,.17,cream)
    const {round}=sculpture(m,x,0)
    round(0,2.26,0,.076,.094,.076,milk,8,4)
  }
  m.box(0,1.022,0,2.012,1.023,.108,white)
  m.box(0,2.013,0,2.095,.065,.156,cream)
  for(const a of [0,Math.PI]){
    m.place(shift(f,0,0,a))
    m.sign(0,1.526,.066,1.946,.974,museumName)
  }
  m.place(shift(b,-7.77,9.42,.281))
  const {round,rod}=sculpture(m,0,0)
  rod([0,.031,0],[0,6.024,0],.063,.035,0x9aa4ae,8)
  round(0,6.079,0,.076,.071,.076,0xc6ae72)
  // Light wind, so most of the length hangs beside the halyard.
  const l=[-.066,5.989,.033],r=[-.662,4.18,.172]
  const A=[-.066,4.865,.022],B=[-.204,3.853,-.016]
  m.face(A,B,r,l,75,white);m.face(B,A,l,r,75,cream)
  m.place(b)
}

function verge(m,b){
  const {rod,round}=sculpture(m,-9.975,13.167)
  rod([0,.02,0],[0,4.502,0],.074,.041,iron,8)
  rod([0,.02,0],[0,.469,0],.117,.086,black,8)
  rod([0,4.384,0],[0,4.547,0],.058,.17,black,8)
  round(0,4.764,0,.191,.25,.191,0xfff9ec,9,5)
  round(0,5.012,0,.062,.053,.062,cream)
  for(const x of [-8.494,-7.532])m.box(x,0,13.69,.064,.961,.066,0xa39d94)
  m.box(-8.013,.949,13.69,1.667,.084,.463,0xaaa59b)
  for(let i=0;i<7;i++){
    const x=i*.229-8.7,tint=i%2||i===6?steel:iron
    m.box(x,1.02,13.69,.208,.231,.497,tint)
    m.box(x,1.244,13.69,.17,.037,.498,tint)
    m.box(x,1.057,13.943,.118,.036,.018,white)
  }
  // Strap bench on the short concrete apron facing Dooley.
  m.place(shift(b,-11.237,5.844,-turn-.189))
  for(const x of [-.794,.794]){
    const {rod}=sculpture(m,x,0)
    for(const z of [-.204,.204])m.box(x,.011,z,.053,.402,.063,black)
    rod([0,.383,-.189],[0,.941,-.339],.031,.031,black)
    rod([0,.415,.192],[0,.588,.229],.022,.022,black)
    rod([0,.588,.229],[0,.671,.149],.022,.022,black)
    rod([0,.671,.149],[0,.671,-.267],.023,.023,black)
  }
  for(let i=0;i<6;i++){
    m.box(0,.415,.241-i*.089,1.884,.038,.068,iron)
    m.box(0,.487+i*.081,-.217-i*.022,1.871,.056,.036,iron)
  }
  m.place(b)
}

function retainingWall(m,x,z,w,n,corner){
  const blocks=[0xb6a68a,0x95816a,0xb3a28d,0xac8f71,0x87735d]
  for(let j=0;j<(corner?4:2);j++){
    const pitch=w/(n+j%2)
    for(let i=0;i<n+j%2;i++){
      const u=x+(i+.5)*pitch-w/2,h=.153+.027*Math.sin(16*i+4*j)
      m.box(u,j*.136,z+.024*Math.cos(i+29*j),pitch-.013,h,.332,blocks[(i*11+j*3)%5],66,66)
      if(!corner&&j===1&&i%7===1)
        m.box(u,h+.131,z,pitch-.043,.078,.358,0xd5c6a7,66,66)
    }
  }
}

function garden(m,b){
  retainingWall(m,-5.61,11.321,9.797,17,false)
  retainingWall(m,4.856,11.321,8.275,14,false)
  m.place(shift(b,-10.61,9.244,-turn+.007))
  retainingWall(m,0,0,3.971,7,true)
  m.place(b)
  for(const side of [-1,1]){
    for(let i=0;i<6;i++)shrub(m,side*(1.508+.718*i),8.219+.109*Math.cos(i*7),
      .726+i*.031,1.509+.243*Math.sin(i*2.73)+.066*i)
    shrub(m,side*2.588,9.26,.207,.749)
  }
  shrub(m,6.757,4.674,.91,3.096)
  shrub(m,7.883,2.344,1.121,3.98)
  for(const [x,z,r,h] of [[-9.276,8.248,.69,.749],[-10.133,8.079,.479,.76],[-9.855,9.428,.58,.53],[-9.215,10.472,.48,.416],[-8.934,11.141,.321,.443]])
    shrub(m,x,z,r,h)
  // The central gap in the low stone edging is also the bottom step.
  m.box(0,.016,11.267,1.42,.144,.428,0xb6a28a,66,66)
}

const museum={
  x:422.22,z:245.86,angle:-.40702,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){houseShell(m,b);return}
    trim(m,b)
    cornerSign(m,b)
    verge(m,b)
    garden(m,b)
  },
  plan({area,walk}){
    area(0,9.827,1.231,2.966,0,0xb2a591,surface.stone,.039)
    area(-.517,12.232,24.331,1.397,0,0xb9ad98,surface.stone,.022)
    walk(-11.621,5.831,1.972,2.958,-.189)
    area(-11.89,9.707,1.395,5.438,-.125,0xb7a68c,surface.stone,.024)
    area(-9.639,9.794,1.763,2.926,0,0x745441,surface.grass,.015)
    for(const s of [-1,1])area(3.353*s,8.181,4.766,1.481,0,0x70563b,surface.grass,.012)
  },
  collide(solid,post){
    solid(0,2.341,11.89,6.278)
    solid(-.624,-3.792,10.583,6.028)
    for(const x of posts)post(x,7.331,.085)
    solid(2.775,6.085,1.621,.587)
    for(const s of [-1,1])solid(s*3.396,8.218,4.936,1.267)
    solid(marker[0],marker[1],2.159,.136,marker[2])
    post(-7.77,9.42,.078);post(-9.975,13.167,.084)
    solid(-8.013,13.69,1.667,.476)
    solid(-11.237,5.844,1.884,.562,-turn-.189)
    solid(-5.61,11.321,9.797,.32);solid(4.856,11.321,8.275,.32)
    solid(-10.61,9.244,.341,3.971)
  }
}

// Unlabelled dwelling on the opposite corner of East Street. The porch
// sits under the main roof and the dormer looks out over Bardstown.
const sand=0xf6dcba,brown=0xa96e4d
const corner={
  x:373.68,z:266.41,angle:1.14611,rotation:turn,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.05,0,10.29,.882,14.49,0xa69780,concrete)
      clapboards(m,0,-1.081,10.29,12.328,.832,3.616,1,sand)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,15.11,10.893,3.594,4.401,brown,sand,milk,weatherboard)
      m.place(b)
      m.box(0,4.994,3.618,4.614,1.987,3.17,sand,weatherboard)
      gable(m,0,3.671,5.114,3.377,6.97,1.324,brown,sand,milk,weatherboard)
      m.box(0,.804,6.192,10.414,.089,2.299,0xaba18c)
      m.box(0,3.337,7.273,10.537,.288,.204,milk)
      for(const x of [-4.964,0,4.964]){
        m.box(x,.866,7.106,.428,.78,.441,0xc5b596,stone)
        for(const y of [.891,1.616,3.229])m.box(x,y,7.106,.487,.128,.491,milk)
        sculpture(m,x,7.106).rod([0,1.72,0],[0,3.519,0],.178,.145,cream,9)
      }
      m.box(-5.488,.868,-2.901,.692,2.368,2.931,sand,weatherboard)
      hip(m,-5.385,-2.901,1.364,3.25,3.387,.429,brown,shingle)
      return
    }
    for(const x of [-.923,0,.923])sash(m,x,5.207,5.203,.952,1.613,false)
    for(const s of [-1,1]){
      m.box(1.622*s,5.181,5.23,.379,1.732,.086,0x716a60,5)
      sash(m,2.66+.598*s,1.451,5.083,1.174,1.609,false)
      m.box(2.66+s*1.382,1.419,5.147,.414,1.716,.104,0x41413e,5)
      m.box(-2.406+.72*s,.887,5.156,.375,2.264,.105,white)
      panel(m,-2.406+.72*s,1.892,5.218,.22,1.133,81)
    }
    m.box(-2.406,.89,5.163,1.08,2.245,.145,cream)
    panel(m,-2.406,1.512,5.243,.812,1.481,81)
    m.box(-2.406,2.222,5.25,.842,.047,.033,milk)
    for(let i=0;i<5;i++)m.box(-2.406,.032,7.492+.31*i,2.467,.723-.145*i,.332,0xad9d88,66,66)
    const {rod}=sculpture(m,-1.215,7.382)
    for(const [z,y] of [[0,.733],[1.308,.162]])rod([0,y,z],[0,y+.864,z],.021,.021,iron,6)
    rod([0,1.633,-.076],[0,.996,1.394],.026,.026,iron,6)
    for(const x of [.714,1.811,2.949,4.06])shrub(m,x,7.881,.412,.434)
    m.place(shift(b,-5.145,0,-turn))
    for(const x of [-3.397,-2.405])sash(m,x,1.428,.689,.97,1.659,false)
    for(const x of [.646,3.573])sash(m,x,1.423,0,.887,1.748,false)
    for(const x of [-3.175,3.175])sash(m,x,4.063,.142,.712,1.131,false)
    for(const x of [-.567,.567])sash(m,x,4.069,.142,1.091,1.673,false)
    m.place(shift(b,0,-7.245,Math.PI))
    m.box(-.516,.817,.043,1.309,2.281,.109,milk)
    panel(m,-.516,.834,.106,.954,2.161,0,0x343f36)
    sash(m,1.142,1.558,0,.983,1.542,false)
    for(let i=0;i<4;i++)m.box(-.516,.01,.194+.328*i,1.867,.665-.16*i,.332,0x837e68,66,66)
    m.place(b)
  },
  plan({walk,area}){
    walk(-2.406,11.831,1.468,6.349)
    for(const x of [-9.077,-7.377])area(x,6.558,.55,16.52,0,0xb3a894,surface.old,.007)
  },
  collide(solid,post){
    solid(0,-1.081,10.29,12.328)
    solid(-5.488,-2.901,.692,2.931)
    solid(-1.215,8.041,.052,1.47)
    for(const x of [-4.964,0,4.964])post(x,7.106,.226)
  }
}
export const lloydHouse=[museum,corner]
