// 321 Eastbrooke Pkwy. Both storefronts share a brick shell and one address.
// The sign corners seen from the parkway and Eastwood Ct give the wall line
// and orientation of this building, which postdates the footprint survey.
import {shift,turn,brick,iron,white,steel,black,flat,courses,panes,entrance,
  lantern,shrub,vent,bollard,board} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const biscuit=0xdcc6ab,putty=0xaa8b72,brown=0x907764,flax=0xe7d9be,gutter=0x736b61,
  aluminum=0xc0bfba,matte=0x5e5d57,blue=0x255999,roof=0xb1aea6
// The common datum for projections from the street is offset slightly
// from the footprint center fixed by the two views down the rear lane.
const left=-14.67,right=18.34,front=10.788,back=-5.18
const cx=(left+right)*.5,cz=(front+back)*.5
const relative=fn=>(x,z,...args)=>fn(x-cx,z-cz,...args)

function cafe(c,w,h){
  c.save();c.scale(w/550,h/140)
  c.fillStyle='#302827';c.strokeStyle='#ece3d7';c.lineWidth=2
  c.beginPath();c.arc(49,60,46,0,2*Math.PI);c.fill();c.stroke()
  c.strokeStyle='#ad8b68'
  c.beginPath();c.arc(49,60,42,0,2*Math.PI);c.stroke()
  type(c,'PARIS',49,42,54,11,'#ffe9c4','bold 1em Georgia')
  type(c,'BÁNH MÌ',49,62,82,19,'#e47146')
  type(c,'Café Bakery',49,81,58,8,'#ffdec5')
  c.fillStyle='#111729';c.fillRect(103,6,439,71)
  type(c,'PARIS BÁNH MÌ',322,42,429,47,'#fafafa','bold 1em Arial')
  c.translate(535,101)
  c.textAlign='right';c.textBaseline='middle'
  c.font='bold italic 55px "Brush Script MT", cursive'
  c.scale(268/c.measureText('Cafe Bakery').width,1.03)
  c.lineJoin='round';c.strokeStyle='#161a2c';c.lineWidth=12
  c.strokeText('Cafe Bakery',0,0)
  c.fillStyle='#fffbee';c.fillText('Cafe Bakery',0,0)
  c.restore()
}
function salon(c,w,h){
  for(const [offset,top,bottom] of [[.038,'#565355','#514d44'],[0,'#2464aa','#fffcf3']]){
    type(c,'SERENITY',w*(.49+offset*.47),h*(.263+offset),w*.957,h*.388,top)
    type(c,'NAILS & SPA',w*(.49+offset*.47),h*(.741+offset),w*.82,h*.326,bottom,'bold 1em Arial')
  }
}
function openNeon(c,w,h){
  c.save();c.scale(w/130,h/62)
  c.beginPath();c.ellipse(65,31,61,25,0,0,2*Math.PI)
  c.fillStyle='#24233c';c.fill()
  c.strokeStyle='#756ce5';c.lineWidth=6;c.stroke()
  c.strokeStyle='#ffd097';c.lineWidth=1.6;c.stroke()
  type(c,'OPEN',65,31,94,23,'#d5cdff','italic bold 1em Arial')
  c.restore()
}

function glazing(m,x,z,w,n,skin,door){
  panes(m,x,.087,z,w,3.207,n,aluminum,1,skin)
  for(const y of [.705,2.613])m.box(x,y,z+.068,w,.045,.046,aluminum)
  if(door===undefined)return
  entrance(m,door,.076,z+.124,skin===84?1.947:1.049,2.532,aluminum,skin===84)
  m.sign(door-.291,1.453,z+.209,.299,.22,{text:'HOURS',ink:'#eeeae4'})
}
function storefronts(m){
  // Corner glazing and a thin gray canopy return along the south wall.
  glazing(m,-11.317,front+.072,6.697,5,83,-11.317)
  m.box(-6.558,-.018,11.092,2.931,6.639,.818,putty)
  m.box(-9.953,3.285,11.081,9.721,3.336,.83,putty,0,0,true)
  m.box(-9.943,6.581,11.052,9.818,.107,1.011,gutter)
  m.box(-11.621,3.342,11.789,8.331,.274,1.942,matte,0,3,true)
  m.box(-11.621,3.473,12.741,8.399,.154,.146,steel)
  m.sign(-11.272,4.626,11.554,6.508,1.638,cafe)
  // Frosted center bay and the narrow pane immediately left of Serenity.
  panes(m,-1.428,.739,front+.079,3.012,2.562,3,aluminum)
  m.box(-1.428,.793,front+.14,2.886,2.439,.024,0x94a49e)
  for(const x of [-1.932,-.924])m.box(x,.774,front+.159,.051,2.502,.019,aluminum)
  panes(m,4.79,.736,front+.073,.882,2.568,1,aluminum)
  for(const [x,w]of [[-1.428,3.012],[4.79,.88]]){
    m.box(x,2.614,front+.164,w,.041,.029,aluminum)
    m.box(x,.648,front+.131,w+.145,.089,.23,flax)
  }
  // The taller salon sign box projects out on two square stone piers.
  glazing(m,10.919,front+.073,7.565,5,84,8.813)
  glazing(m,16.633,front+.073,3.377,2,84)
  for(const x of [6.451,14.542]){
    m.box(x,.023,11.637,.945,3.536,1.497,biscuit,brick)
    courses(m,x,.051,12.396,.948,3.398,biscuit,4,1.446)
  }
  m.box(10.496,3.39,11.608,9.041,4.119,2.156,flax,0,3,true)
  for(const y of [3.396,3.843,6.915,7.395])
    m.box(10.496,y,11.615,9.163,.139,2.293,gutter)
  for(const x of [6.061,14.931])m.box(x,3.398,12.644,.169,4.095,.182,gutter)
  m.sign(10.496,5.445,12.789,4.887,1.965,salon)
}
function northWall(m,b){
  m.place(shift(b,right,0,turn))
  courses(m,-cz,.011,.012,front-back,6.038,biscuit)
  glazing(m,-8.369,.079,4.746,3,84)
  // The same cream panels frame the two tall windows on Eastwood Ct.
  m.box(-.422,.611,.109,9.387,3.663,.225,flax)
  for(const x of [-5.041,4.183])m.box(x,.581,.227,.197,3.782,.136,gutter)
  for(const y of [.55,4.181])m.box(-.435,y,.197,9.472,.188,.241,gutter)
  for(const x of [-2.655,2.878]){
    m.box(x,.643,.221,1.126,2.565,.133,gutter)
    panes(m,x,.711,.294,.976,2.427,1,aluminum)
  }
  for(let i=1;i<24;i++){
    const x=-5.044+i*.383
    m.box(x,.621,.226,.021,3.564,.019,0xc6ba9f)
  }
}
function backWall(m,b){
  m.place(shift(b,0,back,Math.PI))
  courses(m,-cx,.008,.014,right-left,6.041,biscuit)
  for(const x of [-4.872,6.388]){
    m.box(x,.033,.057,1.211,2.326,.128,gutter)
    m.box(x,.068,.122,1.076,2.224,.054,0xb8ae9a,68)
    m.box(x+.396,.997,.19,.138,.054,.071,iron)
    m.box(x,2.659,.121,.355,.153,.251,matte)
    m.box(x,2.633,.164,.282,.037,.212,white)
  }
  for(const x of [-11.312,2.518,9.29])
    m.box(x,.062,.097,.152,6.118,.186,gutter)
  for(const x of [-3.281,-1.942,.121,1.361]){
    m.box(x,1.021,.242,.848,1.329,.441,steel,5)
    m.box(x,.053,.179,.091,2.657,.116,gutter)
  }
  m.box(-1.168,2.648,.171,5.528,.108,.119,gutter)
  // Screen around the service bins at the drive-through end.
  m.box(10.225,.028,1.474,2.66,2.453,2.928,0xa39984,2)
  for(const x of [8.889,10.218,11.578])m.box(x,.037,2.954,.058,2.477,.079,iron)
  for(const y of [.137,1.188,2.401])m.box(10.23,y,2.956,2.657,.054,.079,matte)
  m.box(13.104,.098,.899,.644,2.485,.529,iron)
  m.box(13.423,2.559,1.306,2.553,.103,2.692,matte,0,3,true)
}
function accessLadder(m,b){
  m.place(shift(b,6.643,back,Math.PI))
  for(const s of [-1,1]){
    m.box(s*.284,.226,.467,.046,6.579,.057,iron)
    m.box(s*.284,6.747,-.074,.044,.058,1.077,iron)
    m.box(s*.284,6.164,-.603,.045,.584,.045,iron)
  }
  for(let i=0;i<20;i++)m.box(0,.396+i*.297,.475,.549,.037,.041,iron)
  for(const h of [.768,3.407,5.64]){
    for(const s of [-1,1])m.box(s*.284,h,.246,.052,.051,.48,iron)
  }
}
function panelLines(m,x,z,w,y,h,count){
  for(let i=1;i<count;i++)m.box(x,y+i*h/count,z,w,.023,.021,brown)
}
function facadeDetail(m){
  panelLines(m,-9.953,11.496,9.681,3.287,3.314,16)
  panelLines(m,-6.558,11.501,2.869,.029,3.273,16)
  for(let i=1;i<24;i++)
    m.box(6.061+i*.371,3.502,12.691,.023,3.873,.025,0xc2b9a5)
  m.sign(-12.605,2.267,front+.16,1.136,.527,openNeon)
  m.sign(11.818,2.26,front+.17,.916,.457,
    {text:'OPEN',ink:'#ff7c7d',paper:'#662628'})
  for(const x of [-13.634,-9.073,7.583,12.906]){
    m.box(x,3.29,11.996,.218,.1,.218,iron)
    m.box(x,3.267,11.996,.171,.028,.171,white,0,0,true)
  }
}

function southWall(m,b){
  m.place(shift(b,left,0,-turn))
  courses(m,cz,.011,.01,front-back,6.043,biscuit)
  glazing(m,7.018,.067,7.474,5,83)
  m.box(1.464,.012,.094,3.631,6.612,.222,putty)
  m.box(5.567,3.283,.087,11.759,3.334,.216,putty,0,0,true)
  m.box(5.569,6.587,.11,11.927,.104,.301,gutter)
  m.box(6.914,3.342,.504,8.362,.274,1.099,matte,0,3,true)
  m.box(6.904,3.473,1.031,8.479,.154,.146,steel)
  board(m,6.873,4.582,.272,7.258,.743,
    {text:'TEA & SANDWICHES',ink:'#f7f5ea',paper:'#1b1c29'},iron)
  // Pickup on the driver's side, reached from behind the shops.
  panes(m,.931,1.072,.266,1.338,1.093,2,aluminum)
  m.box(.931,1.032,.345,1.445,.062,.483,steel)
}
const lights=[[-20.642,8.311],[18.235,31.54],[16.041,-20.992]]
function plaza(m,b,near){
  b=shift(b,-cx,-cz)
  m.place(b)
  if(!near){
    flat(m,cx,cz,right-left,front-back,6.074,biscuit,brick,gutter)
    courses(m,cx,.013,front+.013,right-left,6.049,biscuit)
    storefronts(m)
    northWall(m,b)
    southWall(m,b)
    backWall(m,b)
    m.place(b)
    for(const [x,z]of lights)lantern(m,x,z,7.104)
    for(const [x,z]of [[-8.135,-1.321],[2.567,-4.272],[9.114,2.981]])
      vent(m,x,6.214,z,2.323,1.701,.804)
    return
  }
  facadeDetail(m)
  for(const x of [-3.261,5.013]){
    m.box(x,.022,13.357,.054,1.583,.063,steel)
    board(m,x,1.618,13.383,.312,.418,{text:'P',paper:'#316a9c',border:'#edf6fd'},blue,.042)
  }
  for(const x of [-13.778,-12.686]){
    m.box(x,.016,12.26,.42,.045,.496,black)
    for(const side of [-1,1])
      m.box(x+side*.183,.042,12.29,.039,.718,.042,iron)
    m.box(x,.367,12.279,.418,.058,.391,iron)
    m.box(x,.534,12.476,.422,.19,.031,iron)
  }
  for(const i of [-1,1]){
    const {rod}=sculpture(m,-13.248+i*.71,11.809)
    rod([0,.028,0],[0,.689,0],.051,.051,iron)
    rod([0,.681,0],[0,.742,0],.358,.358,black,10)
  }
  accessLadder(m,b)
  m.place(shift(b,left,0,-turn))
  panelLines(m,5.567,.195,11.747,3.286,3.317,16)
  panelLines(m,1.464,.206,3.631,.031,3.246,16)
  m.place(b)
  for(const x of [-12.627,-13.921])bollard(m,x,-7.051,matte)
  for(const [x,z]of [[-15.921,32.431],[-16.879,32.477],[-17.809,32.434],
    [-13.716,17.553],[-8.896,17.543],[-20.713,18.825],[-22.172,18.57],
    [-23.442,18.648],[-25.271,18.744],[-23.427,31.712],[-20.006,32.387],
    [24.154,-21.1],[25.436,-21.086],[26.968,-20.985]])
    shrub(m,x,z,.457,.496,.048)
  for(const [x,z] of [[39.54,-18.155],[37.336,-17.811],[17.057,-21.022]]){
    m.box(x,.058,z,1.179,.998,.897,0x657752,5)
    m.box(x,1.01,z,1.272,.139,.975,0x74845b)
  }
}

const parkway={
  x:613.27,z:-891.37,angle:1.163,draw:plaza,
  newFootprint:{name:'Paris Banh Mi',type:'shop',w:right-left,d:front-back,height:6.074,roofColor:roof},
  collide(wall,circle){
    const solid=relative(wall),post=relative(circle)
    for(const [x,z]of lights)post(x,z,.278)
    for(const x of [6.451,14.542])solid(x,11.637,.949,1.504)
    solid(-6.558,11.092,2.931,.824)
    solid(-13.198,12.08,2.087,.834)
    for(const x of [-3.261,5.013])post(x,13.357,.057)
    solid(-14.977,.931,.622,1.443)
    solid(-10.225,-6.654,2.664,2.935)
    solid(-13.104,-6.079,.671,.548)
    solid(6.643,-5.422,.637,.532)
    for(const x of [-12.627,-13.921])post(x,-7.051,.097)
    for(const [x,z]of [[39.54,-18.155],[37.336,-17.811],[17.057,-21.022]])solid(x,z,1.196,.941)
  },
  plan(layout){
    const [area,walk,lawn,row,tree]=[layout.area,layout.walk,layout.lawn,layout.row,layout.tree].map(relative)
    // Eastwood Court provides access at the rear. The parking aisle along
    // the north wall connects both rows of front spaces to the pickup loop.
    area(8.734,6.193,57.442,51.389,0,0x777370)
    area(40.338,-23.969,19.675,8.111,0,0x777370)
    area(32.598,-15.919,7.697,16.225,0,0x777370)
    area(-25.929,8.471,15.995,32.904,0,0x777370)
    walk(1.925,12.023,34.475,2.837)
    walk(19.619,2.851,2.747,15.891)
    walk(-15.077,5.316,.895,13.673)
    walk(8.747,-6.599,35.316,2.932)
    area(-17.614,3.716,4.69,26.484,0,0xb4aaa0,surface.stone,.006)
    row(-3.261,16.326,3,Math.PI,[0,2],2.83,1)
    row(9.258,16.326,6,Math.PI,[0,1,2,5],2.83,4)
    row(6.016,29.067,16,0,[0,1,2,4,5,6,8,10,13,15],2.84)
    row(23.535,3.27,5,-turn,[0,2,3],2.855)
    row(34.631,3.27,6,turn,[1,4,5],2.855)
    row(7.486,-17.181,12,Math.PI,[2,3,5,6,7],2.865)
    lawn(-13.492,16.296,2.517,5.561)
    lawn(-9.061,16.296,2.413,5.561)
    lawn(-23.162,8.196,6.293,22.312)
    lawn(-16.52,32.468,3.895,1.118)
    lawn(11.348,-21.273,33.723,2.403)
    lawn(40.067,-16.804,7.135,5.483)
    tree(-22.306,31.139,2.614)
    tree(-23.748,9.591,2.915)
    tree(-4.393,33.452,2.884)
    tree(36.973,33.856,4.489)
    walk(8.234,40.732,70.113,1.65,-.02)
    walk(43.104,13.095,1.706,53.924)
  }
}
export const eastwood=[parkway]
