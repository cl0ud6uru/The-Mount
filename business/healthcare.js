// High Point Court. The two pitched-roof suites face the same parking court,
// so their back doors and utility bays are the elevations seen from the road.
import {turn,shift,white,black,iron,steel,brick,shingle,panel,courses,panes,
  entrance,awning,gable,vent,shrub,lantern,board} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'

const trim=0xe7e3d9,putty=0xc5bdac,honey=0xe2c7a9,clay=0xfff9fa,coal=0x4a4746
const dental=[
  [-17.17,'100'],
  [-5.83,'200','JENNINGS','ORTHODONTICS','#14566b'],
  [5.67,'300'],
  [17.12,'400','FAMILY DENTAL CARE','OF MT. WASHINGTON','#324a62']
]
const medical=[
  [-16.29,'500','Kentuckiana','PEDIATRIC DENTISTRY','#247885'],
  [-2.39,'600','Mt. Washington','DERMATOLOGY','#33556f'],
  [13.97,'700','Baptist Health','PRIMARY CARE','#305687']
]

function roof(m,w,depth,z){
  const edge=3.48,rise=4.68,h=edge+rise,a=depth/2+.41,len=w+.46
  m.box(0,3.171,z,w+.206,.194,depth+.418,trim,0,0,true)
  m.box(0,3.349,z,len,.142,2*a,0xd1cec4,0,0,true)
  m.box(0,3.457,z,len+.016,.041,2*a+.023,white)
  // Preserve the narrow shingle courses across each long slope, including
  // the vents, flues and the run of ridge flashing above the staff parking.
  for(const s of [-1,1]){
    for(let i=0;i<9;i++)for(let j=0;j<4;j++){
      const x=s*len*(i/9-.5),u=x+s*len/9,y=edge+.023+rise*j/4,v=z+s*a*(1-j/4)
      m.face([x,y,v],[u,y,v],[u,y+rise/4,v-s*a/4],[x,y+rise/4,v-s*a/4],shingle,0x8c837b)
    }
    const X=s*w/2
    m.face([X,edge-.018,z+s*a],[X,edge-.018,z-s*a],[X,h,z],null,67,clay)
    for(const v of [-1,1]){
      const x=X+s*.177
      m.face([x,edge-.113,z+v*a],[x,edge+.04,z+v*a],[x,h+.04,z],[x,h-.114,z],0,trim)
      m.face([x,edge+.04,z+v*a],[x,edge-.113,z+v*a],[x,h-.114,z],[x,h+.04,z],0,trim)
    }
  }
  m.box(0,h+.002,z,len,.079,.235,coal)
  for(const [x,r,d] of [[-19,.61,.286],[-17.84,.53,.16],[-16.83,.48,.07],[-12,.62,.228],
    [-8.42,.67,.411],[-5.16,.56,.113],[-3.58,.59,.119],[1,.56,.204],[6,.47,.316],[12,.72,.589],[18,.63,.072]]){
    const v=z-a*(1-r),y=edge+rise*r
    m.box(x,y-.086,v,.327,.242,.367,coal)
    if(d>.1){
      m.box(x,y+.093,v,.138,d,.137,iron)
      m.box(x,y+.094+d,v,.192,.036,.191,black)
    }
  }
}

// Tall six-over-six sash with off-white blinds, stone sill and jack arch.
function sash(m,x,back){
  m.box(x,.351,.05,.916,1.864,.092,trim)
  panel(m,x,.413,.099,.821,1.749,back?84:81)
  m.box(x,1.281,.107,.88,.047,.033,white)
  m.box(x,.307,.081,1.002,.084,.197,putty)
  m.box(x,2.23,.057,1.126,.218,.116,trim)
}
function officeEntry(m,x,unit,title,sub,ink,n){
  // Small brick cross gables over the public entries. Unconfirmed suites
  // only have a number and walking mat.
  const span=n===3?5.487:4.923,portico=span-.392
  gable(m,x,-.413,span,4.167,3.246,1.42,0x898079,clay,trim,67)
  m.box(x,3.029,.672,span-.18,.239,1.887,white,0,0,true)
  m.box(x,3.245,1.604,span-.09,.077,.183,putty)
  for(const s of [-1,1]){
    const u=x+s*(portico-.27)/2
    m.box(u,.037,1.246,.388,.768,.392,clay,67)
    m.box(u,.748,1.246,.438,.121,.436,trim)
    m.box(u,.845,1.246,.203,2.291,.204,trim)
    m.box(u,2.846,1.246,.333,.186,.337,trim)
    panes(m,x+.959*s,.245,.067,.728,2.09,1,trim)
  }
  entrance(m,x,.045,.09,1.172,2.342,trim,false)
  m.sign(x,1.748,.163,.586,.226,{text:unit})
  m.box(x,2.385,.099,2.734,.047,.2,putty)
  if(title)board(m,x,2.677,1.512,portico-.92,.683,
    {text:title,sub,paper:'#f9f5ed',ink,border:ink,font:'bold 1em Georgia'},trim,.131)
}

function offices(m,b,dentist){
  const bays=dentist?dental:medical
  const w=dentist?45.85:46.36,d=dentist?16.68:15.88,z=dentist?.41:.94
  const front=z+d/2,back=z-d/2
  m.box(0,-.06,z,w,3.313,d,clay,67)
  for(const [x,v,a,width] of [[0,front,0,w],[0,back,Math.PI,w],[-w/2,z,-turn,d],[w/2,z,turn,d]]){
    m.place(shift(b,x,v,a))
    courses(m,0,.013,.007,width,3.175,clay,67,2.71)
    m.box(0,3.065,.017,width,.127,.053,0xae6b53,brick)
    m.box(0,3.022,.024,width,.034,.04,0x6e4537)
    if(a===0){
      for(const bay of bays)officeEntry(m,...bay,bays.length)
      const pos=dentist?[-21.394,-20.033,-14.312,-12.14,-10.133,-8.685,-2.794,-.898,1.018,
        2.79,8.645,10.784,12.91,14.271,20.02,21.524]:
        [-21.519,-19.342,-12.731,-10.14,-7.965,-5.807,1.14,3.663,6.02,8.281,10.392,17.585,19.846,21.778]
      for(const u of pos)sash(m,u,false)
    }else if(a===Math.PI){
      const count=dentist?20:18
      for(let i=0;i<count;i++){
        const u=(i+.5-count/2)*(dentist?2.252:2.436)
        const door=dentist?[0,2,4,12].includes(i):[5,7,10,13,15,17].includes(i)
        if(!door)sash(m,u,true)
        else{
          if(i%3===1||i===5){
            m.box(u,.042,.065,1.078,2.164,.119,white)
            m.box(u-.326,1.023,.183,.188,.047,.107,steel)
          }else entrance(m,u,.036,.077,1.044,2.176,trim,false)
          m.box(u,2.24,.061,1.235,.216,.116,trim)
          if(i===5&&!dentist)awning(m,u,2.261,.123,2.231,1.319,.437,black)
        }
      }
      if(dentist)m.sign(-14.348,2.777,.052,12.512,.554,family)
    }else if(dentist?x<0:x>0){
      for(const u of [-5.756,-3.456,3.456,5.756])sash(m,u,true)
    }
  }
  m.place(b)
  roof(m,w,d,z)
}

function family(c,w,h){
  c.shadowColor='#17110f';c.shadowBlur=3;c.shadowOffsetY=h*.067
  type(c,'FAMILY DENTAL CARE   538-4382',w*.503,h*.494,w*.985,h*.777,'#fff','900 1em Georgia')
}


function officeDetails(m,b,dentist){
  const z=dentist?-7.93:-7.0
  for(const v of [z,dentist?8.75:8.88])for(const x of [-22.439,-8.174,5.246,22.435]){
    const side=Math.sign(v)
    m.box(x,.12,v+side*.102,.109,3.166,.143,trim)
    m.box(x,.115,v+side*.241,.132,.093,.379,trim)
  }
  for(const x of [-16.759,-12.112,-6.427,1.294,6.476,17.153]){
    m.box(x,2.738,z-.123,.181,.152,.219,iron)
    m.box(x,2.711,z-.174,.151,.038,.164,putty)
  }
  const x=dentist?22.925:-23.18,r=dentist?turn:-turn
  m.place(shift(b,x,0,r))
  const side=dentist?1:-1
  for(const u of [2.69,4.664,5.477,6.362]){
    m.box(u*side,.073,.12,.063,2.978,.071,steel)
    m.box(u*side,.598,.208,.536,1.297,.357,0x929795)
    for(const h of [.81,1.317,1.638]){
      m.box(u*side,h,.445,.146,.142,.127,iron)
      m.box(u*side,h+.016,.523,.101,.104,.031,0xb5c4cc)
    }
  }
  for(const u of [-1.526,-.287,.931]){
    m.box(u,.042,.948,1.044,.117,1.083,trim)
    m.box(u,.162,.938,.876,.789,.856,0x646562,5,6)
  }
  m.place(b)
}

const dentalLights=[[-26.612,-16.91],[28.851,-17.617]]
const medicalLights=[[-12,-20.371],[11.584,-20.143],[-6.826,27.242],[-6.673,44.122]]
function dentalLot({area,walk,row,lawn,tree}){
  area(-5.275,.526,59.943,36.168)
  area(28.479,-8.437,11.706,24.084)
  area(10.381,-18.753,26.285,5.71,.067)
  area(-32.49,-20.337,6.125,7.922,.098)
  area(-30.112,3.813,10.496,27.024)
  area(-4.128,-16.312,32.376,6.513,.182)
  walk(0,9.823,46.652,2.246)
  walk(12.66,-8.494,21.076,1.136)
  walk(23.751,.71,1.597,18.641)
  row(11.676,-11.904,6,0,[0,2,4],2.902)
  row(14.183,13.721,6,Math.PI,[0,2,5],2.897,1)
  lawn(-10.793,-9.611,24.245,3.02)
  lawn(-6.873,-11.861,16.225,1.105,.147)
  lawn(-9.245,-21.06,34.328,3.431,.153)
  for(const x of [-20.994,-2.166,17.116])tree(x,-22.618-.175*x,7.66)
  for(const s of [-1,1]){
    const x=-3.535+s*1.685,z=-16.998+s*1.053
    area(x,z,2.49,.189,.15,white,surface.paint,.018)
    for(const j of [-1,1])area(x+s*.97,z+j*.213-s*.14,.952,.152,.149+s*j*.514,white,surface.paint,.02)
  }
}
function medicalLot({area,walk,row,lawn,tree}){
  area(-3.877,1.381,66.27,41.428)
  area(-10.892,29.174,43.275,18.367)
  area(17.67,25.746,16.845,18.072,-.423)
  area(-12.228,44.641,46.986,21.338)
  area(11.699,41.98,9.333,20.518,-.425)
  area(26.512,4.526,10.142,34.714,-.423)
  area(33.948,-6.551,11.52,7.132,-.615)
  area(-33.883,-8.715,12.04,14.749,-.352)
  area(-36.787,-5.602,20.786,17.783)
  walk(.015,-7.625,46.792,1.343)
  walk(.015,10.029,46.931,2.341)
  walk(-24.216,.749,2.282,17.962)
  walk(24.059,.764,1.834,18.129)
  row(-.28,-10.959,15,0,[0,1,3,4,6,7,10,12,13],2.897)
  row(-28.193,-5.018,2,turn,[],2.984,1)
  row(-1.431,13.501,14,Math.PI,[0,2,3,5,9,10,13],2.965,7)
  row(-3.338,24.309,14,0,[2,4,7,9,12],2.919)
  row(-3.338,29.636,14,Math.PI,[1,4,8,11,13],2.919)
  row(-7.216,41.72,12,0,[0,3,9],2.923)
  row(-7.216,47.035,12,Math.PI,[2,6,7],2.923)
  lawn(-.631,-20.567,55.312,1.534,.009)
  lawn(26.676,-12.347,1.562,6.491)
  lawn(-29.92,9.756,6.453,5.29)
  tree(-29.92,9.754,6.28)
  tree(24.941,-12.283,4.977)
}
function practice(dentist){
  const lights=dentist?dentalLights:medicalLights
  const address=dentist?
    {x:644.01,z:-575.21,angle:2.62998,rotation:Math.PI,outline:[0,.41,45.85,16.68],plan:dentalLot}:
    {x:636.55,z:-524.54,angle:2.58178,rotation:turn,outline:[0,.94,46.36,15.88],plan:medicalLot}
  return {...address,
    draw(m,b,near){
      m.place(b)
      if(!near){offices(m,b,dentist);return}
      officeDetails(m,b,dentist)
      for(const [x,z] of lights)lantern(m,x,z,6.896)
      if(dentist){
        m.box(-11.742,.031,-9.148,22.104,.045,2.047,0x584136,0,73)
        for(const [x,z,r,h] of [[-18.473,-9.625,.931,.929],[-16.856,-9.528,.773,.865],
          [-14.802,-9.756,1.144,1.696],[-12.424,-9.491,1.278,1.76],[-10.075,-9.651,.942,1.032],
          [-6.215,-11.092,.738,.974],[-4.23,-11.397,.686,.739],[.592,-11.909,1.082,1.349]])
          shrub(m,x,z,r,h,.058)
      }else{
        for(const v of [-5.232,5.072,7.062])shrub(m,24.729,v,.72,1.027)
      }
    },
    collide(solid,post){
      for(const [x,z] of lights)post(x,z,.29)
      solid(dentist?23.774:-24.023,-.279,1.388,3.647)
      for(const [x] of dentist?dental:medical){
        for(const s of [-1,1])post(x+s*(dentist?2.13:2.412),dentist?9.996:10.126,.225)
      }
    }
  }
}


// The two 300 High Point entrances are on opposite end walls. The striped
// brick face between them is mostly windows with a single staff exit.
function nortonLabel(primary){
  return function label(c,w,h){
    c.shadowColor='#100f10';c.shadowBlur=3;c.shadowOffsetY=2
    const k=primary?.7:.96,x=k*h*.049,y=(h-k*h)/2,d=h*k
    c.fillStyle='#132e83'
    c.fillRect(x,y,d,d)
    c.save()
    c.beginPath();c.rect(x,y,d,d);c.clip()
    c.shadowBlur=0;c.shadowOffsetY=0
    for(let j=0;j<4;j++){
      c.strokeStyle=['#3868b7','#335db5','#3767ba','#204b9b'][j]
      c.lineWidth=.092*d
      c.beginPath()
      c.moveTo(x+d*(.077+j*.117),y+d*.007)
      c.lineTo(x+d*(.684+j*.117),y+d)
      c.stroke()
    }
    c.restore()
    const left=x+d+h*.163,width=w-left-h*.081
    const word=(str,y,f,size)=>type(c,str,left+width*f/2,h*y,width*f,h*size,'#fcf7ee','bold 1em Georgia')
    if(primary){
      word('NORTON',.283,.71,.364)
      word('COMMUNITY MEDICAL',.565,1,.21)
      word('ASSOCIATES',.806,.728,.211)
    }else{
      word('NORTON',.282,.47,.51)
      word('IMMEDIATE CARE CENTER',.736,1,.395)
    }
  }
}
const immediate=nortonLabel(false),associates=nortonLabel(true)
const faceX=19.58,faceZ=15,wall=0xbe7556,blue=0x254c99,buff=0xe4d2ba,cream=0xddd8cd

function bands(m,w){
  courses(m,0,.014,.008,w,5.054,wall,brick,2.337)
  for(const y of [.816,1.29,1.735,2.171,2.703,3.214,3.831,4.411]){
    m.box(0,y,.016,w+.043,y===2.703?.167:.074,.031,honey,brick)
  }
}
function clinicWindows(m,positions){
  for(const x of positions){
    panes(m,x,.563,.089,1.307,2.106,2,cream)
    m.box(x,2.109,.161,1.319,.053,.043,trim)
    m.box(x,.501,.106,1.412,.109,.231,buff)
  }
}
function staff(m,x){
  m.box(x,.033,.069,1.117,2.36,.136,0xba9578)
  panel(m,x-.249,1.024,.146,.158,1.111,81)
  m.box(x-.353,.966,.19,.211,.041,.083,iron)
  m.box(x,2.396,.16,.338,.123,.179,iron)
}
function clinic(m,b){
  m.box(0,-.046,0,faceX*2,5.11,faceZ*2,wall,brick)
  m.box(0,4.717,0,faceX*2+.066,.363,faceZ*2+.054,0x884935,brick)
  m.box(0,5.062,0,faceX*2+.185,.125,faceZ*2+.173,0xbcbab3)
  m.box(0,5.167,0,faceX*2-.369,.025,faceZ*2-.292,0xb7b5ae,0,3)
  // Light grey mechanical plant set back from the coping.
  for(const [x,z,w,d] of [[-12,5.3,2.235,1.36],[-8,-7.48,3.112,1.814],[2.471,-4,2.041,1.375],
    [10.211,5.357,2.771,1.576],[13.626,-7.337,2.872,1.757]])vent(m,x,5.176,z,w,d,.766)
  m.place(shift(b,0,faceZ))
  bands(m,2*faceX)
  clinicWindows(m,[-3.44,-.784,1.99,4.72,7.421,10.066,12.66])
  staff(m,-8.21)
  m.sign(-14.806,4.083,.066,8.175,1.295,immediate)
  m.sign(16.074,3.89,.068,6.125,1.62,associates)

  m.place(shift(b,-faceX,0,-turn))
  bands(m,2*faceZ)
  for(const x of [-4.547,-2.442])staff(m,x)
  clinicWindows(m,[3.919,6.013,8.028,9.876,11.652])
  m.sign(6.962,4.075,.067,8.037,1.284,immediate)
  entrance(m,13.539,.072,.108,2.122,2.73,cream)
  awning(m,13.442,3.184,.135,3.236,2.011,.764,blue,.22)
  m.sign(13.427,3.091,2.2,1.753,.181,{text:'IMMEDIATE CARE'})
  m.sign(13.541,2.5,.194,.73,.218,{text:'300'})
  m.box(13.191,.046,1.041,3.841,.06,1.844,0xd7cbb8)
  // Twin rails follow the end walk. Leave the head of the ramp open.
  for(const z of [2.003,3.405]){
    for(const i of [-1,0,1])m.box(12.748+i*1.615,.039,z,.053,.999,.051,0xa79483)
    for(const h of [.519,1.014])m.box(12.748,h,z,3.299,.051,.051,0xbaa58e)
  }

  m.place(shift(b,faceX,0,turn))
  bands(m,2*faceZ)
  clinicWindows(m,[-13.667,-11.781,-7.403,-5.127,-2.925,-.666,1.612,6.069,8.276,10.476])
  entrance(m,-9.561,.073,.11,2.029,2.77,cream)
  m.sign(-9.561,2.466,.19,.718,.215,{text:'300'})
  m.box(-9.346,3.267,1.728,7.589,.368,3.738,cream,0,3,true)
  m.box(-9.346,3.593,1.708,7.73,.104,3.831,putty)
  for(const u of [-12.445,-6.244]){
    m.box(u,.019,3.117,.697,3.247,.716,wall,brick)
    m.box(u,2.944,3.117,.822,.29,.842,buff)
  }
  m.sign(-9.113,4.35,.07,6.24,1.294,associates)

  m.place(shift(b,0,-faceZ,Math.PI))
  bands(m,faceX*2)
  clinicWindows(m,[-16.31,-13.76,-11.24,-8.73,5.86,8.435,11.053])
  staff(m,-1.253)
  staff(m,16.22)
  m.place(b)
}
const clinicLights=[[-35.763,1.1],[-16.644,34.853],[16.921,34.764],[43.083,34.897]]
function clinicDetails(m,b){
  for(const [x,z] of clinicLights)lantern(m,x,z,6.945)
  for(const [a,x,z,lit] of [[0,0,15,[-10.448,14.007]],[-turn,-faceX,0,[-12.708,-.737,11.617]],[turn,faceX,0,[-12.481,-6.718,3.961,12.044]]]){
    m.place(shift(b,x,z,a))
    for(const u of lit){
      m.box(u,3.387,.155,.277,.148,.249,iron)
      m.box(u,3.334,.233,.233,.076,.241,white)
    }
  }
  m.place(shift(b,-faceX,0,-turn))
  for(const x of [-12.161,-11.427,-9.289]){
    m.box(x,.035,.176,.066,2.008,.071,steel)
    m.box(x,.841,.251,.574,1.001,.399,0x998f79)
    m.box(x,1.497,.464,.143,.146,.145,iron)
  }
  for(const u of [-5.833,2.336]){
    m.box(u,.021,1.522,.047,1.734,.041,steel)
    board(m,u,1.645,1.527,.336,.485,{text:'P',sub:'RESERVED',paper:'#204478',border:'#f9faf2'},trim,.051)
  }
  m.place(b)
  for(const z of [-9.423,-6.71,-3.953,-1.287,1.644,4.328]){
    m.box(24.65,.058,z,.051,1.861,.051,steel)
    m.place(shift(b,24.65,z,turn))
    board(m,0,1.772,0,.341,.493,{text:'P',sub:'RESERVED',paper:'#214f84',border:'#fff'},trim,.055)
    m.place(b)
  }
  for(const x of [20.94,22.473,23.72])shrub(m,x,13.938,.714,1.202)
}


function clinicLot({area,row,walk,lawn,tree}){
  const concreteLot=(x,z,w,d)=>area(x,z,w,d,0,0xa7a39a,surface.old,-.008)
  concreteLot(7.965,28.023,86.38,25.32)
  concreteLot(-27.017,1.619,16.435,29.15)
  concreteLot(-3.219,-16.938,62.754,5.131)
  concreteLot(37.968,1.944,25.702,27.363)
  concreteLot(54.154,22.532,6.097,18.96)
  walk(-20.14,.061,1.217,30.743)
  walk(-21.271,13.114,3.696,4.334)
  walk(-4.327,16.062,37.807,2.142)
  walk(22.326,.128,5.516,29.923)
  walk(.414,-15.92,42.327,1.864)
  row(-23.126,.271,7,turn,[0,3,4],2.872,2)
  row(-6.014,20.334,10,Math.PI,[0,2,6,9],2.899,5)
  row(-1.877,38.394,14,0,[0,1,4,7,11,13],2.936)
  row(-1.877,33.109,14,Math.PI,[],2.936)
  row(27.819,-.128,9,-turn,[0,2,3,7],2.927,6)
  row(40.444,-.128,9,turn,[1,7,8],2.927)
  row(15.11,20.366,4,Math.PI,[1],2.912)
  row(44.756,20.276,5,Math.PI,[0,3],2.914)
  lawn(23.053,-1.523,2.663,22.569)
  lawn(22.862,14.227,5.091,2.14)
  for(const z of [-10.227,-4.221,1.37,6.639])tree(22.781,z,6.135)
  for(const x of [-23.812,5.42,21.677,39.745])tree(x,40.975+x*.014,5.763)
  for(let i=0;i<13;i++)area(-23.128+1.119*i,24.698,.115,2.414,.538,0xdfc176,surface.paint,.012)
  area(-16.428,25.759,13.563,.108,0,0xdfc176,surface.paint,.012)
}
const norton={
  x:694.89,z:-488.62,angle:-2.10594,outline:[0,0,39.16,30],plan:clinicLot,
  draw(m,b,near){
    m.place(b)
    if(near)clinicDetails(m,b)
    else clinic(m,b)
  },
  collide(solid,post){
    for(const [x,z] of clinicLights)post(x,z,.291)
    for(const x of [-21.583,-22.985])solid(x,12.748,.063,3.302)
    for(const z of [12.445,6.244])solid(22.697,z,.705,.733)
    for(const z of [-5.833,2.336])post(-21.102,z,.09)
    for(const z of [-9.423,-6.71,-3.953,-1.287,1.644,4.328])post(24.65,z,.09)
  }
}

export const healthcare=[norton,practice(true),practice(false)]
