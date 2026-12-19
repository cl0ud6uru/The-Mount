import {sculpture} from '../sissyPatio.js'
import {turn,white,black,iron,steel,stone,shift,panel,panes,entrance,board,shrub,vent,lantern} from './kit.js'
import {clearance,direction,orderStation,pickup} from './driveThrough.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'

const wall=0xd4b689,sand=0xddc4a5,terra=0xd17836,lintel=0x968170,purple=0x856295,
  ridge=0x776350,umber=0x493c37,trim=0x373334,cream=0xf2efe3
const front=-2.02,end=-12.445,door=7.598,accessible=[.989,6.839]

function bell(c,w,h){
  c.translate(w/2,h/2);c.scale(w/132,h/110)
  c.shadowColor='#271d36';c.shadowOffsetY=2;c.shadowBlur=3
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
function letters(c,w,h){
  c.shadowColor='#251333';c.shadowOffsetY=2;c.shadowOffsetX=1;c.shadowBlur=2
  type(c,'TACO BELL',w*.49,h*.472,w*.962,h*.781,'#4a3167','900 1em Arial')
}
function sconce(m,x,z,y=2.408){
  m.box(x,y-.215,z,.267,.456,.183,0x342c29,0,0,true)
  m.box(x,y-.234,z+.012,.202,.043,.158,0xffe4bb,0,0,true)
  for(let i=-1;i<=1;i++)m.box(x+i*.067,y-.196,z+.096,.018,.392,.015,umber)
}
function stackedStone(m,x,z){
  // The orange stucco piers have alternating layers of cut fieldstone.
  const tints=[0x906548,0x9e795d,0xb89371,0x886547,0xb1835e,0x846046]
  for(let i=0;i<16;i++){
    const w=.255+(i*7%11)*.034,y=.104+i*.111
    panel(m,x-.442+w/2,y,z+.021,w,.096,0,tints[i%6])
    panel(m,x+w/2,y,z+.021,.857-w,.096,0,tints[(i*5+2)%6])
  }
}
function portal(m,near,endWall=false){
  // The white crest bridges a gap above the stucco. The stepped piers
  // flank a recessed entrance, one facing the lot and one at the short end.
  // The parking-side coping sits below the long parapet. At the short
  // end the coping clears the roof and the whole portal stands taller.
  const w=endWall?4.773:4.91,cap=endWall?5.715:4.862
  if(!near){
    for(const side of [-1,1]){
      const x=side*(w*.5-.403)
      m.box(x,.067,.817,.814,2.97,1.84,terra)
      m.box(x,.068,.867,.882,1.94,1.997,0xae8a6b,stone)
      m.box(x,1.939,.868,.98,.091,2.097,0x765a44)
      sconce(m,x,1.799,2.671)
    }
    m.box(0,2.986,.824,w,cap-2.986,1.812,terra,0,3,true)
    m.box(0,cap-.006,.869,w+.109,.116,1.904,ridge)
    m.box(0,2.934,1.944,w-1.264,.294,1.562,trim,0,0,true)
    m.box(0,3.212,1.954,w-1.304,.056,1.567,0x625446)
    m.sign(0,3.485,2.752,2.94,.443,letters)
    m.sign(0,cap-.047,1.961,1.889,1.677,bell)
    entrance(m,endWall?.377:0,.045,.068,endWall?1.19:1.85,2.55,trim,!endWall)
    const crest=i=>[w*1.101*(i/20-.5),cap+.49+.786*Math.sin(Math.PI*i/20)**2]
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
    for(const x of [-1.88,1.88])for(const z of [1.349,1.723])
      m.box(x,cap+.095,z,.127,.598,.141,cream)
    for(const x of [-.384,.384])m.box(x,cap-.439,1.829,.098,.644,.205,iron)
    return
  }
  m.box(0,2.826,.93,.69,.045,.484,0xffecc1,0,0,true)
  const {rod}=sculpture(m,0,0)
  for(const side of [-1,1]){
    stackedStone(m,side*(w*.5-.403),1.872)
    rod([side*.976,4.511,1.754],[side*1.45,3.254,2.484],.024,.024,iron,5)
    m.box(side*.976,4.434,1.761,.116,.139,.126,iron)
    m.box(side*1.167,3.23,2.676,.047,.157,.053,iron)
  }
  if(!endWall){
    // Two paper notices on the right leaf of the double doors.
    panel(m,.261,1.633,.132,.206,.314,0,cream)
    panel(m,.633,1.709,.132,.228,.219,0,white)
    panel(m,.633,1.762,.138,.079,.079,0,0x445240)
  }
}
function shades(m,x,z,w){
  const n=Math.ceil(w/.277)
  m.box(x,2.928,z+.248,w,.088,.624,umber)
  for(let i=0;i<=n;i++)m.box(x+(i/n-.5)*w,2.737,z+.348,.072,.329,.897,umber,0,0,true)
  const {rod}=sculpture(m,x,z)
  for(const s of [-1,1]){
    const u=w*.329*s
    rod([u,3.78,0],[u,3.018,.697],.02,.02,black,5)
    m.box(x+u,3.71,z+.029,.135,.133,.099,iron)
  }
}
// Amber pendant shades visible below the transoms, on the same plane as
// the dining-room glazing. No additional lights or transparent materials.
function pendant(m,x,z){
  panel(m,x,1.975,z,.015,.277,0,trim)
  m.face([x-.083,1.847,z],[x+.083,1.847,z],[x+.038,1.975,z],[x-.038,1.975,z],0,0xfba74d)
  panel(m,x,1.825,z,.132,.022,0,0xffdfa3)
}
// Scored crosses along the brown parapet and on the recessed stucco panel.
function scoring(m,x,y,z,w,h,n,tint){
  for(let i=0;i<n;i++){
    const l=x-w/2+i*w/n,r=l+w/n
    for(const [a,b] of [[l,r],[r,l]])m.face([a-.008,y,z],[a+.008,y,z],[b+.008,y+h,z],[b-.008,y+h,z],0,tint)
  }
}
function serviceWall(m){
  // This wall faces the parking lot. The two drive-up windows are behind it.
  const x=3.215
  m.box(x,1.032,4.951,1.31,2.228,.111,0xc6a477)
  for(const s of [-1,1])m.box(x+s*.641,.138,5.037,.103,3.232,.163,0xb08c66)
  m.box(x,.427,5.043,1.108,2.698,.048,0xd3b88e)
  scoring(m,x,.453,5.069,1.089,2.632,1,0xb79670)
  for(const dx of [-1.39,1.444])sconce(m,x+dx,5.002)
  // A shallow, arched metal sunshade with seven exposed rafters.
  const point=(i,h,z)=>[x+.92*(i/3-1),3.455+h+.297*Math.sin(i*Math.PI/6),z]
  for(let i=0;i<=6;i++){
    const [u,v]=point(i,0,0)
    m.box(u,v-.147,5.291,.067,.186,.762,umber,0,0,true)
    if(i===6)continue
    m.face(point(i,-.045,5.73),point(i+1,-.045,5.73),point(i+1,.066,5.73),point(i,.066,5.73),0,umber)
    m.face(point(i,.066,5.73),point(i+1,.066,5.73),point(i+1,.066,4.911),point(i,.066,4.911),0,trim)
    m.face(point(i,-.046,4.911),point(i+1,-.046,4.911),point(i+1,-.046,5.73),point(i,-.046,5.73),0,trim)
  }
  m.box(x,3.221,5.258,.207,.113,.314,black)
  m.box(x,3.193,5.341,.191,.032,.211,cream)
  m.box(door,.051,4.971,1.269,2.275,.137,0x685646)
  m.box(door,.072,5.058,1.136,2.166,.068,0xbb9c82)
  m.box(door,.099,5.098,1.113,1.055,.039,0xb7b6a6)
  m.box(door,1.418,5.106,.068,.066,.034,iron)
  m.box(door-.449,.998,5.166,.167,.049,.132,steel)
  m.box(door,2.318,5.071,1.412,.052,.288,steel)
  sconce(m,door,5.042,2.598)
}
function hiring(c,w,h){
  c.fillStyle='#352e4d';c.fillRect(0,0,w,h)
  c.fillStyle='#12647a';c.fillRect(0,h*.747,w,h*.253)
  type(c,"WE'RE",w*.5,h*.186,w*.74,h*.149)
  type(c,'HIRING',w*.5,h*.34,w*.91,h*.148)
  type(c,'APPLY TODAY',w*.5,h*.871,w*.834,h*.121)
  for(let i=0;i<4;i++){
    const x=w*(.158+i*.227),y=h*(.502+i%2*.044)
    c.fillStyle=['#d9ad84','#885042','#cd8e65','#f3c29a'][i]
    c.beginPath();c.arc(x,y,w*.065,0,Math.PI*2);c.fill()
    c.fillStyle=['#887caf','#807491','#718095','#476481'][i]
    c.beginPath();c.ellipse(x,h*.716,w*.113,h*.144,0,Math.PI,2*Math.PI);c.fill()
  }
}
function diningWindows(m){
  for(const [x,w] of [[-10.926,2.618],[-8.194,2.568],[-5.643,2.237]]){
    panes(m,x,.557,5.012,w,2.322,2,trim,1,83)
    m.box(x,2.247,5.085,w,.059,.053,trim)
    shades(m,x,4.945,w+.073)
  }
  m.sign(-11.483,1.485,5.095,.893,1.161,hiring)
}
function endWindow(m,x){
  panes(m,x,.521,.049,2.063,2.333,1,trim,1,83)
  m.box(x,2.233,.127,2.063,.056,.048,trim)
  shades(m,x,.027,2.117)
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
    diningWindows(m)
    serviceWall(m)
    m.box(16.041,0,0,7.383,2.839,9.835,wall)
    m.box(16.041,2.817,0,7.473,.117,9.91,ridge,0,3)
    m.box(21.91,0,1.36,4.401,2.082,5.313,sand,4)
    m.box(21.91,2.062,1.36,4.496,.13,5.393,0x938275)
    m.box(21.91,.099,4.027,4.426,1.973,.141,iron,63)
    m.place(shift(b,-12.38,0,-turn))
    endWindow(m,-3.637)
    endWindow(m,3.695)
    board(m,3.695,1.615,.145,1.451,1.767,{text:'NOW HIRING',sub:'APPLY TODAY',ink:'#8e3633',paper:'#e6e5df',border:'#31555b'},cream,.04)
    m.place(shift(b,0,-4.934,Math.PI))
    for(const x of [1.144,8.135])pickup(m,x,.052,1.792,trim,terra)
    m.place(shift(b,19.731,0,turn))
    m.box(3.221,0,0,1.41,2.26,.18,0x968879)
  }
  m.place(shift(b,front,5.012));portal(m,near)
  m.place(shift(b,end,.033,-turn));portal(m,near,true)
  m.place(b)
  if(!near)return
  for(const x of [-8,3,9])vent(m,x,5.592,.217,2.705,1.983,.633)
  scoring(m,0,4.317,4.993,24.782,1.021,11,0x816957)
  for(const x of [-10.51,-9.99,-8.86,-7.52,-6.18])pendant(m,x,5.078)
  m.place(shift(b,-12.38,0,-turn))
  pendant(m,-3.294,.115)
  m.place(shift(b,end,0,-turn))
  scoring(m,0,4.317,.017,9.861,1.021,5,0x816957)
  m.place(b)
  for(let i=0;i<10;i++)shrub(m,-12.103+i*.769,6.023,.522,.802+(i%3)*.083,.11)
  for(const x of [1.483,2.323,3.179,4.046,4.824,5.647,6.492,8.833,9.746,10.68,11.591])
    shrub(m,x,5.871,.538,.81+.11*Math.sin(x),.094)
  for(const z of [-3.73,-2.889,2.899,3.653])shrub(m,-13.348,z,.647,.926,.115)
  forecourt(m,b)
  direction(m,b,-13.862,12.583,-turn,'DRIVE THRU  →','#522760','TACO BELL')
  orderStation(m,b,23.712,-5.129,-turn,purple)
  clearance(m,b,29.796,-5.435,turn,0xe4c12d)
  for(const [x,z] of lights)lantern(m,x,z,7.74,true)
  for(let j=0;j<9;j++)if(j!==1)m.box(.989+2.925*j,.013,7.897,1.839,.119,.198,0xbbb1a1)
  for(const z of [5.231,6.811])m.box(-8.476,.034,z,7.916,.128,.14,0xbaa68e)
  for(const [x,z] of [[front,7.891],[-14.507,.406]]){
    m.place(shift(b,x,z,x< -3?-turn:0))
    m.box(0,.018,0,2.016,.014,.806,0xc2ad86,0,66)
    for(let j=0;j<16;j++)m.box(-.91+j*.118,.031,0,.043,.009,.697,0xe8c66e)
  }
  m.place(b)
  // Slender conduit and the service meter on the back wall.
  for(const x of [11.32,11.67,12.02])m.box(x,.083,-5.004,.063,3.01,.063,0x827c70)
  m.box(11.688,.99,-5.068,1.097,.661,.196,0x9f9a8f)
}

function accessibleSign(c,w,h){
  c.fillStyle='#f9f8f4';c.fillRect(0,0,w,h)
  c.fillStyle='#215b94';c.fillRect(.06*w,.053*h,.88*w,.629*h)
  c.save();c.scale(w,h*.68)
  c.fillStyle=c.strokeStyle='#fff'
  c.beginPath();c.arc(.393,.229,.071,0,Math.PI*2);c.fill()
  c.lineWidth=.066
  c.beginPath();c.arc(.392,.633,.21,.32,4.258);c.stroke()
  c.beginPath();c.moveTo(.395,.307);c.lineTo(.446,.555)
  c.lineTo(.674,.555);c.lineTo(.751,.765);c.lineTo(.83,.733);c.stroke()
  c.restore()
  type(c,'RESERVED',w*.5,h*.826,w*.882,h*.149,'#214a80')
}
function forecourt(m,b){
  for(const x of accessible){
    m.box(x,.01,6.633,.053,1.867,.053,steel)
    board(m,x,1.659,6.687,.341,.482,accessibleSign,cream,.057)
  }
  // Waste bin at the entrance, break in the shrub bed for the service door.
  m.box(.592,.021,5.668,.491,.982,.563,0x866346)
  m.box(.592,.917,5.669,.541,.258,.604,0x564435)
  m.box(.592,.955,5.983,.386,.107,.03,black)
  // Hedge between the side parking row and the approaches to the gym.
  for(let i=0;i<16;i++)shrub(m,-43.568+i*1.24,-7.571,.863,1.339+.068*Math.sin(i*7))
  m.box(-22.619,.027,-8.348,2.995,.15,1.515,0xb9b3a7)
  m.box(-22.626,.178,-8.421,2.683,1.439,1.137,0x788465)
  for(const u of [-23.211,-22.043]){
    m.box(u,.204,-7.816,.985,1.247,.089,0x838d70)
    m.box(u+.311,.926,-7.728,.047,.155,.108,iron)
  }
  m.box(-21.031,.189,-8.422,.511,1.151,1.019,0x798562,5)
  m.box(-20.304,.024,-7.552,.248,.942,.234,0xd7d6c2)
  // Tan privacy mesh on the chain-link fence separating the two lanes.
  m.place(shift(b,...screen))
  m.box(0,.106,0,56.191,1.746,.057,0xc7ae94,2)
  m.box(0,1.843,0,56.348,.062,.074,0x777677)
  for(let i=-9;i<=9;i++)m.box(i*3.121,.046,0,.079,1.918,.092,steel)
  m.place(b)
}
function lotPaint(area){
  const stroke=(x,z,w,d,a=0,col=white,h=.014)=>area(x,z,w,d,a,col,surface.paint,h)
  for(const x of accessible){
    // Wheel, head and sloped footrest in the two reserved parking spaces.
    const z=12.393
    stroke(x,z,1.206,1.191,0,0x4c8bb7,.011)
    for(let i=0;i<13;i++){
      const a=.65+i*.375
      stroke(x-.116+.273*Math.sin(a),z+.143+.273*Math.cos(a),.123,.076,a)
    }
    stroke(x-.187,z-.405,.149,.147)
    stroke(x-.125,z-.16,.087,.369,-.19)
    stroke(x+.042,z-.022,.419,.085)
    stroke(x+.259,z+.123,.085,.373,.421)
    stroke(x+.381,z+.28,.176,.068,.197)
  }
  for(const x of [-.474,8.302])stroke(x,10.498,.114,5.263,0,0x619cc1)
  for(const x of [5.891,16.661]){
    stroke(x,16.517,1.949,.184,-.081)
    for(const s of [-1,1])stroke(x+.626,16.569+s*.211,.885,.145,-.081+s*.547)
  }
}
const screen=[3.656,-11.007,.0187]
const lights=[[-43.23,14.782],[-8.63,25.086],[25.164,24.885],[35.162,-2.642]]
export const tacoBell={
  x:490.17,z:-193.96,angle:2.48217,draw:dining,
  collide(solid,post){
    solid(16.041,0,7.383,9.835)
    for(const x of [front-2.052,front+2.052])solid(x,5.893,.936,1.839)
    for(const z of [-1.951,2.017])solid(-13.31,z,1.84,.936)
    solid(21.91,1.36,4.49,5.38)
    solid(23.712,-5.129,.923,2.45)
    solid(-13.862,12.583,.177,1.591)
    for(const [x,z] of lights)post(x,z,.271)
    post(29.796,-5.435,.084)
    for(const x of accessible)post(x,6.633,.079)
    solid(.592,5.668,.541,.604)
    solid(-22.412,-8.405,3.334,1.163)
    post(-20.304,-7.552,.128)
    solid(screen[0],screen[1],56.348,.101,screen[2])
  },
  plan({area,walk,lawn,row}){
    area(4.64,6.239,76.65,35.06)
    area(-35.121,1.482,26.25,25.731)
    area(39.664,.16,9.5,13.1)
    walk(2.44,6.286,35.681,2.947)
    walk(-13.148,.031,3.296,9.34)
    lawn(-8.476,5.944,7.916,1.346)
    lawn(-9.924,11.669,11.414,6.249)
    lawn(-7.024,27.784,10.1,4.651,.363)
    lawn(-30.34,11.94,13.232,3.036)
    lawn(-34.306,-7.578,20.917,1.886)
    lawn(-22.211,-8.363,5.428,3.46)
    area(screen[0],screen[1],56.187,.432,screen[2],0x718448,surface.grass,.011)
    walk(front,8.129,2.662,1.681)
    walk(-15.623,.412,1.888,1.636)
    row(12.689,10.495,9,Math.PI,[0,1,2,3,5,8],2.925,7)
    row(6.276,22.036,10,0,[0,6,9],3)
    row(-33.245,7.826,7,0,[2,3],2.908)
    row(-34.232,-3.465,7,0,[1],2.94)
    lotPaint(area)
  }
}
