import {turn,shift,white,iron,black,steel,concrete,brick,flat,courses,panes,entrance,
  board,vent,bollard,lantern,shrub,fence,rail,awning} from './kit.js'
import {type} from './lettering.js'
import {direction} from './driveThrough.js'
import {surface} from '../pavement.js'

// 149 High Point Court. Approximate the replacement stand with the
// 510-square-foot module. The cooler stands apart at the back, with
// both drive-through lanes passing under the blue wing on the street side.
const blue=0x134593,sky=0x2b74bc,navy=0x122e5b,red=0xcc2737,
  porcelain=0xf7f5eb,ash=0xccc4b9,smoke=0x484949
function seven(c,w,h){
  c.save();c.scale(w/400,h/150)
  for(const [r,tint] of [[67,'#fafbf8'],[64,'#14355d'],[59,'#fff'],[55,'#16375f']]){
    c.fillStyle=tint;c.beginPath();c.arc(200,75,r,0,Math.PI*2);c.fill()
  }
  c.fillStyle='#fff';c.fillRect(1,46,398,54)
  for(const [t,x] of [['SEVEN',80],['BREW',320]]){
    type(c,t,x,73,143,42,'#182f56','italic 900 1em Arial')
    type(c,x<100?'DRIVE THRU':'COFFEE',x,116,115,18,'#172f55')
  }
  c.lineWidth=7;c.strokeStyle='#fff';c.fillStyle='#ce303b'
  c.beginPath();c.moveTo(164,32);c.lineTo(244,32);c.lineTo(239,51)
  c.quadraticCurveTo(206,80,198,122);c.lineTo(172,122)
  c.quadraticCurveTo(180,82,210,54);c.lineTo(159,54)
  c.closePath();c.stroke();c.fill();c.restore()
}
function arrows(c,w,h){
  c.fillStyle='#cc303a'
  for(let i=0;i<3;i++){
    const x=w*i*.225
    c.beginPath();c.moveTo(x,0);c.lineTo(x+w*.146,0)
    c.lineTo(x+w*.328,h*.5);c.lineTo(x+w*.146,h)
    c.lineTo(x,h);c.lineTo(x+w*.183,h*.5);c.fill()
  }
}
function roofWing(m){
  // Curved fascia, soffit and upper skin share a quadratic profile.
  // The projecting high end is above the glazed tip of the stand.
  const y=t=>5.441+.084*t+1.122*t*t
  for(let i=0;i<12;i++){
    const x=.052+i*.608,u=x+.608,a=y(i/12),b=y((i+1)/12),r=2.457
    m.face([x,a,r],[u,b,r],[u,b,-r],[x,a,-r],2,sky)
    m.face([x,a-.31,-r],[u,b-.31,-r],[u,b-.31,r],[x,a-.31,r],0,porcelain)
    for(const s of [-1,1]){
      const [l,h,p,q]=s<0?[u,x,b,a]:[x,u,a,b]
      m.face([l,p-.312,s*r],[h,q-.312,s*r],[h,q,s*r],[l,p,s*r],0,blue)
      m.face([l,p-.276,s*2.469],[h,q-.276,s*2.469],[h,q-.23,s*2.469],[l,p-.23,s*2.469],0,sky)
      m.face([l,5.023,s*1.948],[h,5.023,s*1.948],[h,q-.304,s*1.948],[l,p-.304,s*1.948],0,ash)
    }
  }
  for(const [u,t] of [[.052,0],[7.348,1]])m.box(u,y(t)-.313,0,.082,.316,4.934,blue)
  m.box(6.052,5.023,0,.085,y(10/12)-5.345,3.9,ash)
}
const wingPosts=[-4.862,.088,5.821]
function canopy(m,b){
  m.box(.469,2.885,4.167,13.112,.222,13.166,porcelain,0,3,true)
  m.box(.469,2.947,4.167,13.196,.291,13.236,blue,0,3)
  m.box(.469,3.173,4.167,13.244,.04,13.279,sky)
  for(const x of wingPosts){
    m.box(x,.017,10.372,.178,2.964,.208,navy)
    m.box(x,.017,10.372,.295,1.184,.326,blue)
    m.box(x,2.804,6.099,.173,.159,8.721,navy,0,0,true)
  }
  for(const s of [-1,1]){
    m.place(shift(b,0,0,s>0?0:Math.PI))
    m.sign(3.203*s,4.276,1.974,4.156,1.756,seven)
    panes(m,3.406*s,.141,2.036,5.312,2.653,5,blue,2,83)
    entrance(m,1.407*s,.055,2.179,1.179,2.405,blue,false)
    m.box(3.493*s,.863,2.122,5.126,.087,.081,blue)
    if(s>0){
      panes(m,4.435,1.014,2.162,2.224,1.526,2,navy)
      m.box(4.435,.953,2.263,2.278,.113,.363,steel)
      m.sign(-2.784,2.027,2.013,3.431,.663,arrows)
    }else{
      panes(m,3.064,.976,2.076,1.868,1.482,2,blue)
      m.sign(-4.344,1.037,2.128,1.653,.691,seven)
    }
  }
  m.place(shift(b,6.096,0,turn))
  m.sign(0,4.36,.036,3.576,1.484,seven)
  panes(m,0,.164,.061,3.864,2.64,4,blue,2)
  m.box(0,.871,.127,3.911,.076,.073,blue)
  m.place(b)
}
function stand(m,b){
  flat(m,0,0,12.192,3.886,3.43,ash,62,smoke)
  m.box(0,.025,0,12.212,1.169,3.936,smoke,brick)
  m.box(0,1.186,0,12.244,.099,3.978,iron)
  m.box(3.33,3.021,0,5.531,2.154,3.89,ash,62)
  roofWing(m)
  canopy(m,b)
  // Insulated cooler and fenced employee service space.
  flat(m,-10.879,0,5.743,3.863,3.368,ash,62,iron)
  m.box(-10.879,.016,0,5.763,1.143,3.906,smoke,brick)
  m.box(-10.879,1.149,0,5.78,.083,3.956,iron)
  m.sign(-10.876,2.238,1.967,4.212,.868,{text:'DRIVE THRU',sub:'C O F F E E',ink:'#b6222c'})
  vent(m,-10.783,3.51,-.178,1.902,1.375,.921)
  vent(m,-3.486,3.578,-.427,1.872,1.413,.781)
  for(const [x,a] of [[-8.014,turn],[-6.087,-turn]]){
    m.place(shift(b,x,0,a))
    m.box(0,.07,.066,1.407,2.325,.139,steel,68)
    m.box(.492,1.114,.167,.12,.064,.049,iron)
    m.box(0,2.713,.169,.578,.124,.394,iron)
  }
  m.place(b)
  for(const x of [-14.082,-7.139,6.288])bollard(m,x,2.404,blue)
  for(const x of [-5.714,6.571])bollard(m,x,10.363,blue)
  direction(m,b,-15.237,.748,-turn,'7 BREW','#193e74')
  // Continue the four-board fence along the bypass from the fuel lot.
  fence(m,1.36,-40.405,66.217,1.212,0x312d29,4)
}

function laneArrow(m,b,x,z,a){
  m.place(shift(b,x,z,a))
  m.face([-.148,.028,.213],[.148,.028,.213],[.148,.028,-1.264],[-.148,.028,-1.264],0,white)
  m.face([-.679,.028,.191],[0,.028,1.166],[.679,.028,.191],null,0,white)
  m.place(b)
}
const coffeeLights=[[-25.994,-10.597],[10.112,-16.191],[14.871,14.681]]
function standDetails(m,b){
  // Raised curb, canopy lights, payment terminals and takeaway cups.
  m.box(.345,.025,10.367,13.631,.149,.599,ash,concrete)
  m.box(-3.722,.027,2.242,20.381,.092,.342,ash,concrete)
  for(const x of [-2.338,3.089])for(const z of [4.551,8.194]){
    m.box(x,2.82,z,.864,.072,.426,smoke,0,0,true)
    m.box(x,2.776,z,.772,.059,.337,0xfff4d9,0,0,true)
  }
  for(const x of [-2.129,5.684]){
    m.box(x,1.077,2.344,.392,.056,.213,black)
    m.box(x,1.119,2.307,.079,.353,.096,iron)
    m.box(x,1.461,2.319,.341,.244,.062,black)
    m.box(x,1.482,2.356,.313,.192,.017,0x6595b2)
  }
  for(const x of [3.911,4.067,4.429]){
    m.box(x,1.067,2.331,.107,.179,.111,porcelain)
    m.box(x,1.204,2.331,.121,.051,.123,blue)
    m.box(x,1.24,2.331,.018,.114,.018,red)
  }
  for(const [u,z] of [[-21,-5],[-9,-7],[10,-7]])laneArrow(m,b,u,z,-turn)
  for(const z of [4.575,8.261]){
    for(const x of [-13.73,9.916])laneArrow(m,b,x,z,turn)
  }
  for(const x of [-13.544,-7.442,6.717,12.138])shrub(m,x,14.742,.699,.697)
  for(const [x,z] of coffeeLights)lantern(m,x,z,6.941,true)
  m.place(shift(b,0,0,Math.PI))
  board(m,3.592,1.989,2.17,1.278,.476,{text:'149',paper:'#303840'},iron,.072)
  for(let i=0;i<5;i++){
    const x=9.463+.507*i
    m.box(x,.131,2.102,.115,2.042,.12,steel)
    m.box(x,.819,2.142,.388,.634,.239,steel,5)
  }
  m.place(b)
}
function coffeePlan({area,row,walk,lawn,tree}){
  area(-1.189,-.31,49.08,25.192,0,0x646362)
  area(23.472,16.098,10.211,12.328,0,0x646362)
  area(21.517,.36,13.553,19.465,0,0x646362)
  area(-3.928,-14.01,25.364,6.899,0,0x646362)
  // Concrete apron and the parallel painted lanes.
  area(-3.539,6.39,25.705,7.902,0,0xb8b5ae,surface.stone,.003)
  for(let i=0;i<12;i++)area(-16.338+i*2.754,6.415,1.519,.115,0,white,surface.paint,.012)
  walk(-3.744,0,20.989,4.963)
  row(-3.998,-14.226,8,0,[0,3,6],2.833,5)
  lawn(-4.566,14.876,43.726,5.034)
  lawn(-5.641,-19.774,34.223,4.432)
  lawn(-27.483,-.723,4.086,29.041)
  for(const [x,z] of [[-28.523,8.995],[-28.45,-7.238],[-17.608,14.933],[4.454,-19.514],[-6.257,-19.52]])tree(x,z,5.841)
}
const coffee={
  x:570.61,z:-620.89,angle:2.29413,outline:[0,0,12.192,3.886],plan:coffeePlan,
  draw(m,b,near){
    m.place(b)
    if(near)standDetails(m,b)
    else stand(m,b)
  },
  collide(solid,post){
    solid(-10.879,0,5.743,3.911)
    solid(.344,10.371,13.631,.585)
    solid(-15.237,.748,.223,1.594)
    solid(-10.484,-2.084,2.598,.319)
    solid(1.36,-40.405,66.217,.153)
    for(const x of [-14.082,-7.139,6.288])post(x,2.404,.115)
    for(const [x,z] of coffeeLights)post(x,z,.292)
  }
}

// The 2024 view through this FEMA rectangle shows the end of a parking
// row, with no shop between High Point Court and the grocery's garden roof.
const parking={
  x:680.81,z:-627.85,angle:-.88123,cleared:true,open:true,
  plan({area,row,lawn}){
    const a=.08117
    area(-.353,-3.419,20.371,25.776,a)
    for(const s of [-1,1])row(-.321+2.89*s,-3.478-.236*s,7,turn+a,s>0?[0,1,4]:[2,5],2.911)
    lawn(.576,8.441,6.546,2.442,a)
  },
  draw(m,b,near){
    m.place(b)
    if(!near)lantern(m,.577,8.44,9.651,true)
    else for(const x of [-1.838,-.856,1.764,2.634])shrub(m,x,8.432,.679,.487)
  },
  collide(solid,post){post(.577,8.44,.297)}
}
// 240 High Point Court. Use the former Half-Time's shell from the 2024
// survey and the name of the restaurant now in the brick corner bay.
const stucco=0xdaba96,sienna=0xb87555,cornice=0xaf6147,umber=0x925139,
  wood=0x8d7963,clay=0xb46b50,sand=0xc1a583,canvas=0x201f24
function burgers(c,w,h){
  // The older storefront has a round-headed sign over the doors.
  // Keep its silhouette with the current name and an original color scheme.
  for(const [inset,ink] of [[0,'#392829'],[.034,'#f9eccb'],[.061,'#8d352c']]){
    c.fillStyle=ink
    c.beginPath()
    c.ellipse(w*.5,h*.642,w*(.5-inset),h*(.642-inset),0,Math.PI,2*Math.PI)
    c.lineTo(w*(1-inset),h*(1-inset))
    c.lineTo(w*inset,h*(1-inset))
    c.fill()
  }
  c.fillStyle='#392829';c.fillRect(w*.061,h*.679,w*.878,h*.26)
  type(c,'FLIPDADDY’S',w*.5,h*.478,w*.806,h*.313,'#fffcf0','900 1em Georgia')
  type(c,'BRILLIANT BURGERS & CRAFT BEER',w*.5,h*.809,w*.825,h*.138,'#f7e7c1')
}
function burgerShade(c,w,h){
  c.fillStyle='#be5738'
  c.beginPath();c.ellipse(.5*w,.527*h,.235*w,.461*h,0,0,Math.PI*2);c.fill()
  type(c,'FLIPDADDY’S',.5*w,.499*h,.968*w,.507*h,'#fff8df','bold 1em Georgia')
}
function sconce(m,x,z){
  m.box(x,1.707,z,.157,.505,.179,0x3f2b24)
  m.box(x,1.785,z+.084,.104,.325,.046,0xf3d8ae)
  for(const y of [1.681,2.154])m.box(x,y,z+.029,.179,.078,.235,iron)
}
function columns(m,x,w,h,light){
  m.box(x,.022,.149,w,.96,.328,sand,brick)
  m.box(x,.958,.157,w+.022,.078,.349,0xe2c4a1)
  m.box(x,1.033,.151,w,1.874,.322,clay,brick)
  courses(m,x,1.028,.318,w,1.87,clay)
  m.box(x,2.895,.162,w,h-2.896,.34,sienna)
  if(light)sconce(m,x,.416)
}
function dinerBays(m,bays){
  for(const [x,w,glass] of bays){
    m.box(x,.034,.063,w+.038,.954,.172,sand,brick)
    m.box(x,.929,.118,w+.041,.087,.203,0xe1c3a0)
    if(glass){
      panes(m,x,1.035,.083,w,1.859,3,0xb7b4a9,1,83)
      m.box(x,2.185,.153,w,.044,.042,0xc8c2b7)
    }
    awning(m,x,2.934,.018,w+.028,.864,.573,canvas,.059)
    m.sign(x,3.208,.509,Math.min(w*.661,1.972),.488,burgerShade,-1.507)
  }
}
function streetFront(m,b){
  m.place(shift(b,0,11.497))
  dinerBays(m,[[-4.72,3.61,true],[0,3.61,true],[4.259,2.759,false],[9.021,4.766,false]])
  for(const [x,w] of [[-7.021,.982],[-2.353,1.135],[2.351,1.091],[6.14,1.03],[11.939,1.108]])
    columns(m,x,w,4.961,x>5)
  // Raised portal, two narrow sidelights and a full-width transom.
  m.box(-10.021,.024,.147,4.919,5.083,.322,stucco)
  for(const x of [-11.976,-8.061]){
    columns(m,x,1.028,5.048,true)
  }
  m.box(-10.024,4.93,.206,5.082,.235,.551,cornice)
  m.box(-10.023,5.154,.225,5.171,.092,.584,sienna)
  panes(m,-10.017,.055,.38,2.936,2.801,1,0xc5c1b9)
  entrance(m,-10.029,.05,.471,1.839,2.227,0xc5c1b9)
  for(const x of [-10.949,-9.109])m.box(x,.077,.457,.052,2.763,.062,0xc5c1b9)
  for(const x of [-11.211,-8.823])for(const y of [.724,1.489])
    m.box(x,y,.458,.512,.049,.055,0xc5c1b9)
  m.box(-10.009,2.229,.521,2.963,.073,.07,white)
  m.sign(-10.013,3.913,.327,2.883,1.856,burgers)
  board(m,-8.061,1.345,.351,.539,.255,{text:'240',paper:'#f7e7c1',ink:'#40291f'},umber,.065)
  board(m,-10.017,2.562,.467,.688,.304,{text:'OPEN',paper:'#301a20',ink:'#ff6445'},iron,.064)
  m.box(10.565,.029,.163,1.179,2.328,.165,cornice)
  m.box(10.117,1.077,.271,.166,.074,.139,iron)
  m.box(10.569,2.532,.174,.251,.134,.313,steel)
  m.place(b)
}
function northFront(m,b){
  m.place(shift(b,-12.498,0,-turn))
  dinerBays(m,[[-8.239,4.419,false],[-3.558,2.897,true],[.947,4.106,true],
    [5.751,3.444,true],[9.471,1.974,true]])
  for(const x of [-10.976,-5.521,-1.608,3.521,7.981,10.969])columns(m,x,1.026,4.966,x===-5.521||x===3.521)
  // The arbor is visible beyond the last bay in the view from the north.
  m.box(-13.079,2.809,-3.161,3.347,.423,6.937,ash,0,3,true)
  for(const x of [-14.476,-11.693]){
    m.box(x,.036,.092,.158,2.814,.156,ash)
    m.box(x,.062,.039,.229,.326,.211,steel)
  }
  rail(m,-13.112,.075,.085,2.855,.954,iron)
  m.place(b)
}
function restaurant(m,b){
  // The actual kitchen has a step in the southeast corner. Continue the
  // parapet around the notch instead of roofing the service area.
  flat(m,-3.054,0,18.888,22.99,4.618,stucco,62,cornice)
  flat(m,9.445,2.848,6.108,17.292,4.603,stucco,62,cornice)
  m.box(.039,4.715,11.501,25.086,.209,.602,sienna)
  m.box(-12.477,4.718,.003,.538,.196,23.174,sienna)
  m.box(0,4.904,11.536,25.155,.107,.621,cornice)
  m.box(-12.506,4.902,.042,.585,.117,23.091,cornice)
  m.box(0,4.641,11.558,25.009,.106,.431,umber)
  for(const x of [-5.249,6.755])vent(m,x,4.762,3.59,2.126,1.552,.923)
  for(const z of [-7.425,-3.031])vent(m,1.532,4.773,z,2.732,1.922,.869)
  streetFront(m,b)
  northFront(m,b)
  m.place(shift(b,0,-11.496,Math.PI))
  m.box(3.056,.016,.069,18.895,1.007,.165,sand,brick)
  m.box(3.056,1.015,.062,18.899,1.883,.156,clay,brick)
  for(const x of [-3.812,3.793,8.092]){
    m.box(x,.024,.167,1.157,2.298,.109,umber)
    m.box(x,1.024,.266,.334,.067,.104,steel)
    m.box(x,2.519,.214,.376,.133,.429,iron)
  }
  m.place(shift(b,12.496,0,turn))
  m.box(-2.848,.015,.075,17.281,.949,.167,sand,brick)
  m.box(-2.852,.961,.076,17.277,1.938,.159,clay,brick)
  for(const x of [-10.962,-5.503,-.172,5.146])columns(m,x,1.033,4.681,x===-.172)
  m.place(b)
}

const restaurantLights=[[-16.834,-11.916],[-46.788,18.62],[-32.108,-12.464]]
const reservedPost=[-12.24,13.81]
function restaurantLot({area,row,lawn,tree,walk}){
  area(-32.007,4.842,39.415,34.208)
  area(-24.213,26.867,59.848,15.976)
  area(.152,20.744,26.391,16.791)
  area(-1.55,-13.443,28.483,7.306)
  walk(-.256,12.693,25.801,2.636)
  walk(-13.661,-.59,2.196,29.588)
  walk(-9.309,-13.476,6.604,3.848)
  // Preserve the four aerial parking spaces between the entry and the
  // refuse enclosure, as well as the surveyed service road at z=24.
  row(-8.885,17.495,3,0,[1],2.936,2)
  row(-17.574,3.745,10,-turn,[2,5,7],2.879)
  row(-29.152,3.644,10,-turn,[0,4,6,8],2.88)
  row(-35.041,3.644,10,turn,[0,2,5],2.88)
  row(-46.636,3.513,9,turn,[0,3,6],2.907)
  row(-21.347,31.735,18,Math.PI,[1,2,6,8,12,15],2.908)
  lawn(-21.436,36.634,54.899,3.672)
  lawn(-45.023,-13.276,14.106,4.867)
  lawn(-1.776,13.193,10.532,1.549)
  lawn(-16.753,-12.428,3.768,2.362)
  for(const x of [-48.074,-43.171,-37.657,-32.331,-21.021,-16.643,1.552])tree(x,-18.312,9.575)
  for(const x of [-45.293,-37.164,-28.413])tree(x,36.568,6.24)
}
function restaurantDetails(m,b){
  for(const [x,z] of restaurantLights)lantern(m,x,z,7.271)
  for(const x of [-5.99,-4.954,-3.996,-2.068,-1.071,1.328,2.357,4.08,5.78,6.969])
    shrub(m,x,13.132,.621,1.038+.147*Math.sin(x))
  for(const z of [-8.416,-5.327,2.439,6.214])shrub(m,-13.279,z,.589,.962)
  for(const x of [-3.003,-.065,2.878,5.831])
    m.box(x,.024,14.759,1.786,.094,.189,ash,concrete)
  // Wooden board fence around the wheeled dumpsters by the kitchen door.
  for(const s of [-1,1]){
    m.box(10.796+s*2.123,.057,15.853,.126,1.974,3.793,wood,72)
    m.box(10.789+s*1.038,.076,17.762,2.089,1.894,.149,wood,72)
    m.box(10.791+s*1.018,.083,15.812,1.861,1.446,1.638,0x32524c,5)
    m.box(10.791+s*1.018,1.526,15.81,1.927,.178,1.691,black)
    for(const z of [14.041,17.747])m.box(10.791+s*2.113,.017,z,.153,2.086,.153,steel)
  }
  m.box(10.791,.05,13.994,4.216,1.961,.124,wood,72)
  for(const x of [-26.553,-25.947]){
    m.box(x,.037,37.211,.562,.944,.734,0xaaa88e)
    m.box(x,.966,37.209,.589,.083,.783,0xc8bea4)
  }
  m.place(shift(b,0,-5.803,Math.PI))
  m.box(-9.245,.022,.072,1.399,2.387,.136,umber)
  for(const x of [-11.114,-7.387]){
    m.box(x,.085,.206,.657,1.428,.325,steel,5)
    m.box(x,1.491,.137,.08,2.983,.111,steel)
  }
  m.place(b)
}
const dining={
  x:727.74,z:-529.76,angle:-1.73926,plan:restaurantLot,
  draw(m,b,near){
    m.place(b)
    if(near)restaurantDetails(m,b)
    else{
      restaurant(m,b)
      // The blue parking marker stands left of the doors at the curb.
      const [x,z]=reservedPost
      m.box(x,.022,z,.055,1.766,.055,steel)
      board(m,x,1.632,z+.048,.379,.509,{text:'♿',ink:'#fff',paper:'#254b86',border:'#fff'},steel,.049)
    }
  },
  collide(solid,post){
    post(...reservedPost,.065)
    solid(10.797,15.855,4.319,3.919)
    solid(-12.586,-13.101,.233,2.982)
    solid(-26.251,37.21,1.191,.763)
    for(const [x,z] of restaurantLights)post(x,z,.295)
  }
}

export const highPoint=[coffee,parking,dining]
