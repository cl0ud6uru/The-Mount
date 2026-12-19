import {turn,shift,white,black,iron,steel,brick,glass,concrete,flat,stone,vent,
  courses,panes,entrance,lantern,shrub,awning} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const limestone=0xeadeca,cocoa=0x563931,pearl=0xf4efe7,red=0xc63742,
  earth=0x925d48,ink=0x302d2c,stucco=0xc5ad8c,asphalt=0x7d7872,walkway=0xbfac94
function staffDoor(m,x,z,tint){
  m.box(x,.004,z,1.171,2.345,.113,0x594d43)
  m.box(x,.037,z+.069,1.049,2.242,.056,tint)
  m.box(x+.323,.922,z+.114,.169,.069,.105,steel)
  m.box(x,2.706,z+.131,.297,.154,.294,ink)
  m.box(x,2.658,z+.183,.233,.047,.216,0xffefcb,0,0,true)
}
function fastPace(c,w,h){
  c.save()
  c.translate(w*.087,h*.427)
  c.transform(1,0,-.261,1,0,0)
  for(const [r,tint] of [[1,'#8e2a34'],[.887,'#fff']]){
    c.fillStyle=tint
    c.fillRect(-h*.368*r,-h*.117*r,h*.736*r,h*.234*r)
    c.fillRect(-h*.117*r,-h*.368*r,h*.234*r,h*.736*r)
  }
  c.fillStyle='#c02f42';c.fillRect(-.327*h,-.018*h,.652*h,.036*h)
  c.restore()
  for(const [dx,dy,col] of [[.009,.043,'#442a2b'],[0,0,'#fff6eb']])
    type(c,'FAST PACE',(.584+dx)*w,(.393+dy)*h,.801*w,.496*h,col,'italic 900 1em Arial')
  type(c,'FAST PACE',.584*w,.393*h,.789*w,.453*h,'#c33041','italic 900 1em Arial')
  c.fillStyle='#be3142';c.fillRect(.269*w,.708*h,.633*w,.255*h)
  type(c,'URGENT CARE CLINIC',.585*w,.841*h,.572*w,.173*h,'#fff','italic 900 1em Arial')
}
function signpost(m,b){
  m.place(shift(b,-8.317,30.808,turn))
  m.box(0,.015,0,.726,3.677,.342,ink)
  m.box(0,3.661,0,3.451,1.298,.462,black,0,0,true)
  m.box(0,4.931,0,3.763,1.944,.579,black,0,0,true)
  for(const a of [-turn,turn]){
    m.place(shift(b,-8.317,30.808,a))
    m.box(0,4.977,.293,3.663,1.831,.042,pearl)
    m.sign(0,5.944,.329,3.421,1.103,fastPace)
    m.sign(0,4.303,.244,3.329,1.182,{text:'WALK IN',sub:'OPEN DAILY',paper:'#121827',ink:'#4da5fa',second:'#fffbec'})
  }
  m.place(b)
}
function canopy(m,x,z,w,count,near){
  if(!near){
    m.box(x,2.919,z+.76,w,.169,1.54,ink,0,0,true)
    return
  }
  const {rod}=sculpture(m,x,z)
  for(let i=0;i<count;i++){
    const u=(i/(count-1)-.5)*(w-.727)
    m.box(x+u,3.619,z,.083,.163,.093,iron)
    rod([u,3.734,0],[u,3.057,1.445],.023,.023,iron,5)
  }
  for(const s of [-1,1]){
    const u=s*(w*.259)
    rod([u,4.038,0],[u,4.315,.288],.025,.024,cocoa)
    rod([u,4.315,.288],[u,4.144,.541],.025,.025,cocoa)
    rod([u,4.042,.541],[u,4.171,.541],.174,.053,cocoa,8)
  }
}
function parkingStop(m,x,z){
  m.box(x,.024,z,1.726,.116,.18,ink)
  for(const u of [-.671,0,.671])m.box(x+u,.141,z,.269,.007,.17,limestone)
}
// Three bays of buff brick face KY 44. The dark lintel continues over the
// returns at both corners. The long side walls are exposed red brick.
function urgentCare(m,b,near){
  m.place(b)
  if(!near){
    flat(m,0,-1.018,13.498,22.697,4.677,earth,brick,cocoa)
    m.box(0,-.032,11.15,13.555,4.706,2.394,limestone,brick)
    m.box(0,4.574,11.295,5.627,.714,2.166,limestone,brick)
    for(const [x,w,h] of [[0,5.642,5.281],[-4.789,3.927,4.697],[4.789,3.927,4.697]]){
      courses(m,x,.029,12.413,w,h-.016,limestone)
      m.box(x,h-.291,12.414,w,.281,.168,cocoa,brick)
      m.box(x,h-.024,11.339,w+.083,.087,2.33,ink)
    }
    for(const x of [-6.379,-2.523,2.523,6.379]){
      m.box(x,.009,12.433,.791,3.123,.419,limestone,brick)
      m.box(x,3.142,12.442,.837,.236,.444,cocoa,63)
      m.box(x,1.875,12.704,.124,.175,.138,ink)
    }
    for(const x of [-4.448,0,4.448]){
      const w=x?3.075:4.294,n=x?3:4
      panes(m,x,.607,12.498,w,2.216,n,ink)
      m.box(x,2.357,12.577,w,.296,.026,0x912c31)
      m.box(x,.531,12.527,w,.126,.232,cocoa,63)
      for(let i=1;i<n;i++)m.box(x+w*(i/n-.5),2.304,12.607,.04,.378,.023,ink)
      if(x)for(const s of [-1,1])m.sign(x+s*1.018,2.498,12.602,.836,.189,{text:'urgent care'})
    }
    entrance(m,0,.038,12.628,1.876,2.299,ink)
    m.sign(0,2.504,12.621,.639,.21,{text:'145'})
    m.sign(.023,4.187,12.607,4.695,1.103,fastPace)
    signpost(m,b)
  }else{
    // Side-facing wall lights and accessible route signs.
    for(const s of [-1,1]){
      m.box(s*2.513,1.338,12.712,.262,.409,.052,frame)
      m.sign(s*2.513,1.592,12.747,.237,.287,{text:'♿',ink:'#fff',paper:'#295c9e'})
      m.sign(s*.429,1.542,12.802,.426,.271,{text:'✚',sub:'Fast Pace'})
      for(const x of [3.237,5.846])parkingStop(m,x*s,13.584)
      for(const z of [-8.711,5.632]){
        m.box(6.768*s,3.512,z,.233,.191,.289,ink)
        m.box(6.821*s,3.481,z,.217,.044,.264,pearl)
      }
    }
    for(const [j,t] of ['just','walk','in.'].entries())
      m.sign(3.513,1.499-.232*j,12.561,.636,.227,{text:t})
    for(const x of [-3.706,2.433])vent(m,x,4.818,-2.292,2.39,1.853,1.131)
    m.place(shift(b,0,-12.389,Math.PI))
    staffDoor(m,2.806,.061,0xb78f74)
    m.place(b)
    for(const x of [-5.252,-.531,4.013])parkingStop(m,x,30.513)
    for(const z of [13.919,15.504,16.472])shrub(m,8.678,z,.527,.527)
    for(const z of [17.129,23.624,27.027])shrub(m,-8.202,z,.453,.571)
  }
  for(const x of [-4.344,0,4.344])canopy(m,x,12.478,x?3.855:4.768,x?2:3,near)
  for(const s of [-1,1]){
    m.place(shift(b,s*6.759,0,s*turn))
    if(!near){
      courses(m,.908*s,.017,-.004,22.028,4.644,earth)
      courses(m,-11.068*s,0,.065,2.559,4.621,limestone)
      panes(m,-11.074*s,.612,.129,1.849,2.202,2,ink)
    }
    canopy(m,-11.055*s,.167,2.886,2,near)
  }
}
const frame=0xd6d3cc
const fastPaceHealth={
  x:848.98,z:-348.19,angle:.44588,draw:urgentCare,
  plan({area,row,walk,lawn}){
    area(.287,22.819,17.302,20.881,0,0xbfb39d,surface.old)
    area(17.111,1.934,20.423,36.882,0,0xa69d8b,surface.old)
    area(22.793,16.462,29.045,8.874,-.296,0xb0a593,surface.old)
    area(.394,22.383,19.773,6.656,0,0xbfb39d,surface.old)
    walk(0,12.775,13.783,1.347)
    walk(7.433,2.793,1.392,20.021)
    row(0,16.244,5,0,[],2.872,2)
    row(.021,28.533,5,Math.PI,[0,4],2.899)
    lawn(8.818,15.223,1.736,4.531)
    lawn(-8.321,14.891,1.564,5.058)
    lawn(-8.948,28.927,2.703,9.465)
  },
  collide(solid){
    solid(-8.317,30.808,.349,.749)
  }
}


// The south wall of 138 East Brooke faces the clinic. Visitors enter
// through the inner parking lot on the opposite side of the block.
const sandstone=0xb8a287,umber=0x5b483d,mink=0x6e594c,band=0x9b8471,
  roof=0x928b7e,graphite=0x413931
function officeBlock(m,b,near){
  if(!near){
    m.box(0,-.057,-4.023,94.323,6.015,19.367,stucco,62,3)
    m.box(-35.616,-.043,9.636,23.054,6.012,8.094,stucco,62,3)
    const a=[-24.09,5.946,13.684],c=[-17.29,5.946,5.662]
    m.face(a,c,[-24.09,5.946,5.655],null,3,roof)
    m.face([a[0],-.02,a[2]],[c[0],-.02,c[2]],c,a,62,stucco)
    m.box(0,5.91,-13.672,94.596,.164,.302,sandstone)
    for(const s of [-1,1]){
      const d=s<0?27.388:19.362,z=s<0?0:-4.021
      m.box(s*47.173,5.904,z,.278,.182,d+.229,sandstone)
      m.box(s*47.19,.014,z,.137,.495,d,band,stone)
    }
  }
  m.place(shift(b,0,-13.719,Math.PI))
  if(!near){
    m.box(0,.036,.011,94.343,.445,.106,band)
    m.box(0,5.469,.023,94.338,.126,.101,umber)
    for(const x of [-38.886,-25.547,-11.216,3.947,13.942,23.321,32.19,43.16]){
      staffDoor(m,x,.056,Math.round(x)%2?0xb39c83:limestone)
      m.box(x+1.33,.035,.081,.094,5.511,.104,sandstone)
    }
    m.place(b)
    return
  }
  // A mechanical enclosure and gray outdoor units are visible from KY 44.
  for(const x of [-.516,1.374,28.17,29.954]){
    m.box(x,.015,.598,1.614,.847,1.112,0x968f85,5,6)
    m.box(x,.023,.602,1.746,.143,1.243,walkway,concrete)
  }
  for(const x of [8.663,9.134,9.626]){
    m.box(x,.076,.109,.044,1.946,.046,steel)
    m.box(x,1.019,.154,.334,.506,.168,0x817f79)
  }
  m.place(b)
  for(const [x,z] of [[-38.867,4.61],[-30.186,-5.461],[-20.014,-6.933],[-11.844,-2.23],[-4.179,-4.32],[4.693,-6.451],[19.07,-6.748],[31.116,-3.761],[39.109,-2.848]])
    vent(m,x,5.972,z,1.882,1.345,.876)
  m.place(shift(b,-44.178,-20.214,Math.PI))
  m.box(0,.053,-1.171,5.667,1.787,.16,umber,63)
  for(const s of [-1,1]){
    m.box(s*2.813,.034,0,.166,1.786,2.517,umber,63)
    m.box(s*2.169,.049,1.188,1.276,1.746,.191,umber,63)
    m.box(s*1.528,.047,1.184,.102,1.791,.241,black)
  }
  m.box(0,.132,.118,2.455,1.439,1.742,iron,5)
  m.box(0,1.533,.122,2.612,.156,1.878,black)
  for(const s of [-1,1])m.box(s*.494,.971,.994,.637,.326,.043,white)
  m.place(b)
}
function innerLot({area,row,tree,walk}){
  area(1.376,13.166,98.166,15.106,0,asphalt)
  area(-27.837,25.264,55.773,13.554,0,asphalt)
  area(-49.731,6.863,12.688,45.038,0,asphalt)
  area(49.638,2.588,10.893,33.522,0,asphalt)
  area(-3.148,-20.301,101.893,13.433,0,asphalt)
  area(-34.762,-30.334,36.941,10.706,0,asphalt)
  area(22.888,-30.624,26.559,10.124,0,asphalt)
  area(5.711,33.987,60.891,15.496,.616,asphalt)
  area(-11.043,40.377,19.419,19.029,.634,asphalt)
  area(30.787,27.892,36.973,14.351,.144,asphalt)
  walk(15.084,6.572,64.995,2.118)
  walk(-35.998,14.514,24.378,2.042)
  walk(-20.023,10.128,11.922,2.122,.866)
  row(-35.621,18.941,8,0,[1,2,6],2.846,4)
  row(1.909,10.401,12,0,[0,1,5,9],2.848,7)
  row(32.912,10.408,9,0,[2,4,7],2.813,1)
  row(-8.375,29.631,7,-2.542,[1,3,5],2.862)
  row(-41.344,36.914,6,Math.PI,[1,4],2.861)
  for(const [x,z,h] of [[-41.35,-16.62,6.542],[-7.266,-32.948,8.657],[3.487,-30.931,9.137],
    [8.652,-23.106,7.795],[13.874,-20.856,7.311]])tree(x,z,h,1)
}


function oralSurgery(c,w,h){
  for(const [i,name] of ['KENTUCKIANA','ORAL &','MAXILLOFACIAL','SURGERY'].entries()){
    const y=h*(.128+.244*i),width=w*[.888,.574,.984,.619][i]
    type(c,name,w*.507,y+h*.021,width,h*.206,'#3b3431')
    type(c,name,w*.495,y,width,h*.206,'#f5f2e9')
    type(c,name,w*.495,y,width*.981,h*.193,'#235397')
  }
}
function pediatrics(c,w,h){
  c.fillStyle='#582f65';c.fillRect(.044*w,.72*h,.913*w,.231*h)
  type(c,'P E D I A T R I C S',.5*w,.841*h,.844*w,.171*h,'#fff')
  for(const [u,v,color] of [[.509,.455,'#301b2e'],[.498,.432,'#e1ebdf'],[.497,.409,'#1a6665']])
    type(c,'Mt. Washington',u*w,v*h,w*(u===.497?.921:.963),h*.487,color,'italic bold 1em Georgia')
}
function chiropractic(c,w,h){
  type(c,'FOREVER YOUNG',w*.511,h*.374,w*.969,h*.498,'#342822','bold 1em Georgia')
  type(c,'FOREVER YOUNG',w*.496,h*.327,w*.969,h*.498,'#1b5046','bold 1em Georgia')
  c.fillStyle='#f5ede7';c.fillRect(w*.048,h*.662,w*.908,h*.281)
  type(c,'C H I R O P R A C T I C',w*.497,h*.812,w*.813,h*.154,'#22486c','bold 1em Georgia')
}
function jiuJitsu(c,w,h){
  type(c,'JIU JITSU',.427*w,.56*h,.797*w,.553*h,'#272327','italic 900 1em Arial')
  type(c,'JIU JITSU',.417*w,.503*h,.797*w,.553*h,'#f7f7fc','italic 900 1em Arial')
  type(c,'♞',.905*w,.497*h,.192*w,.942*h,'#26365c','bold 1em Georgia')
}
function feather(c,w,h){
  c.fillStyle='#ececf6'
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,.035*h,w,.312*h)
  c.lineTo(w,h);c.lineTo(0,h*.946);c.fill()
  type(c,'♞',.42*w,.173*h,w*.665,h*.14,'#26365c')
  c.save()
  c.translate(.51*w,.593*h);c.rotate(-turn)
  type(c,'PINNACLE',0,-w*.159,h*.641,w*.298,'#283455','italic 900 1em Arial')
  type(c,'JIU JITSU',0,w*.169,h*.58,w*.247,'#283455')
  c.restore()
}
function pier(m,x,z,h){
  m.box(x,.025,z,1.483,3.426,.366,umber,stone)
  m.box(x,.591,z+.204,.743,2.836,.068,stucco,stone)
  m.box(x,2.831,z+.289,.104,.472,.096,pearl,0,0,true)
  m.box(x,3.412,z,1.478,h-3.427,.347,graphite)
  for(let i=0;i<3;i++)m.box(x,3.934+i*.912,z+.176,1.475,.016,.018,ink)
}
function suite(m,x,z,w,h,double=false,door=true){
  const face=w-1.445
  m.box(x,3.254,z-.216,w,h-3.26,.609,sandstone)
  for(const y of [4.707,h-.988])m.box(x,y,z+.093,face,.017,.03,band)
  m.box(x,h-.108,z-.028,w+.014,.217,1.553,graphite,0,0,true)
  m.box(x,h+.087,z-.033,w+.023,.064,1.578,0xc3bdb0)
  panes(m,x,.037,z+.146,face,3.133,Math.round(face/1.397),black)
  for(const y of [.648,2.294])m.box(x,y,z+.212,face,.061,.042,ink)
  if(door)entrance(m,x,.051,z+.259,double?1.939:1.022,2.278,black,double)
  awning(m,x,3.446,z+.078,face+.049,1.274,.971,mink,.151)
}
function officeDoors(m,b){
  m.place(shift(b,0,13.691))
  // The east wing has three broad openings around the central double
  // doors. The parapet rises at the center and falls at the outer piers.
  for(const [x,w] of [[-42.788,7.364],[-28.459,7.365]]){
    suite(m,x,.031,w,6.919,false,false)
    const end=x<-36?-1:1
    // The metal coping curls down from the entry crown to the end piers.
    const top=(t,z,h=0)=>[x+w*(t-.5),7.804-.605*(.5+end*(t-.5))**2+h,z]
    for(let i=0;i<10;i++){
      const a=i*.1,b=(i+1)*.1
      m.face([top(a,0)[0],7.025,.131],[top(b,0)[0],7.025,.131],top(b,.131),top(a,.131),0,sandstone)
      m.face(top(a,.371),top(b,.371),top(b,.371,.176),top(a,.371,.176),0,graphite)
      m.face(top(a,.371,.176),top(b,.371,.176),top(b,-.491,.176),top(a,-.491,.176),0,steel)
      m.face(top(a,-.44),top(b,-.44),[top(b,0)[0],7,-.44],[top(a,0)[0],7,-.44],0,band)
    }
  }
  suite(m,-35.622,.026,6.963,8.217,true)
  for(const x of [-46.468,-39.098,-32.139,-24.777])pier(m,x,.079,Math.abs(x+35.622)<4?8.199:6.906)
  m.box(-35.622,8.063,.151,8.903,.237,1.873,graphite,0,0,true)
  m.sign(-35.612,6.148,.175,4.611,2.107,oralSurgery)
  m.sign(-35.612,2.624,.261,1.843,.364,{text:'138',sub:'EAST BROOKE COURT  SUITE 100'})
  // The oblique entry fits the clipped corner of the mapped footprint.
  m.place(shift(b,-20.687,9.673,.866))
  suite(m,0,.046,10.529,6.676,true)
  for(const x of [-4.957,4.944])pier(m,x,-.063,6.697)
  m.box(0,5.834,.169,9.105,1.745,.217,stucco)
  m.sign(.001,5.879,.332,6.428,1.436,jiuJitsu)
  m.sign(0,2.503,.319,1.179,.173,{text:'138  STE 105'})
  m.place(b)
  const edges=[-17.283,-7.871,.83,9.018,17.379,24.488,31.833,39.145,47.168]
  const heights=[6.649,6.596,6.596,6.596,8.171,8.171,8.171,6.693]
  for(let i=0;i<8;i++){
    const u=(edges[i]+edges[i+1])*.5
    suite(m,u,5.693,edges[i+1]-edges[i],heights[i],i===5)
    pier(m,edges[i],5.723,Math.max(heights[i],heights[i-1]||0))
    if(i===1){
      m.sign(u,5.452,5.908,5.894,1.522,pediatrics)
      m.sign(u,2.586,5.957,.955,.173,{text:'138  STE 115'})
    }else if(i===3){
      m.sign(u,5.434,5.887,5.989,1.318,chiropractic)
      m.sign(u,2.534,5.946,.897,.175,{text:'138  STE 130'})
    }
  }
  pier(m,46.481,5.724,6.706)
}
function officeDetails(m,b){
  m.place(shift(b,-20.687,9.673,.866))
  for(let i=-3;i<=3;i++)shrub(m,i*1.105,2.934,.609,.757)
  for(let i=0;i<3;i++){
    const x=-.995+i*1.019
    shrub(m,x,3.762,.658,.681)
    const {round}=sculpture(m,x,3.768)
    for(let j=0;j<8;j++)round(Math.sin(j*2.3)*.552,.544+.128*Math.cos(j*3.12),Math.cos(j*2.3)*.544,.079,.077,.074,j%2?0xc94a4f:0xe3797c,5,3)
  }
  m.box(-2.318,.052,3.812,.048,3.978,.054,ink)
  m.sign(-1.873,2.551,3.829,.916,3.052,feather)
  m.place(b)
  for(const x of [-16.669,24.559]){
    m.box(x,.137,6.396,.571,.799,.508,iron,63)
    m.box(x,.741,6.432,.608,.127,.556,ink)
    m.box(x,.227,6.673,.436,.347,.017,limestone)
  }
  for(const x of [20.933,27.727,35.664,43.267]){
    m.box(x,.906,6.075,.446,.511,.041,white)
    m.box(x,1.286,6.097,.269,.061,.014,0x3e4f74)
  }
  for(const [x,z] of courtLights)lantern(m,x,z,7.825,true)
}
const courtLights=[[-49.773,24.079],[-14.634,34.579],[38.067,28.247]]
const eastBrooke={
  x:806.25,z:-373.62,angle:.49808,rotation:Math.PI,
  draw(m,b,near){
    m.place(b)
    officeBlock(m,b,near)
    if(!near)officeDoors(m,b)
    else officeDetails(m,b)
  },
  plan(layout){
    innerLot(layout)
    layout.area(-18.212,11.888,8.11,2.352,.866,0x855c4a,surface.old,.021)
  },
  collide(solid,post){
    solid(-44.178,-20.214,5.734,2.598)
    for(const x of [-16.669,24.559])solid(x,6.396,.57,.52)
    for(const [x,z] of courtLights)post(x,z,.324)
    post(-19.281,13.909,.082)
  }
}

export const eastMill=[fastPaceHealth,eastBrooke]
