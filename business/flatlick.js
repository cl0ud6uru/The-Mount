import {turn,shift,white,black,iron,steel,concrete,glass,metal,gable,courses,
  panes,entrance,board,vent} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const almond=0xc9bcad,coal=0x29272b,pitch=0x191a1c,smoke=0x454648,
  ivory=0xf2eee5,ash=0xb1ada4,chrome=0xc2c2bd,silver=0xa5a4a2,
  red=0xba2a34,ochre=0xf0b542,slate=0x434348
function nameplate(c,w,h){
  c.fillStyle='#fbfaf6';c.fillRect(0,0,w,h)
  c.strokeStyle='#b64c59';c.lineWidth=h*.037;c.strokeRect(.011*h,.011*h,w-.022*h,h*.978)
  type(c,'PRECISION AUTOBODY',w*.496,h*.403,w*.927,h*.462,'#23468a','italic 900 1em Arial')
  type(c,'I  N  C  O  R  P  O  R  A  T  E  D',w*.493,h*.784,w*.684,h*.147,'#1a325c')
  c.fillStyle='#284784'
  for(const x of [.023,.851])c.fillRect(w*x,h*.743,w*.122,h*.026)
}
function glassService(c,w,h){
  c.fillStyle='#f8f5ec';c.fillRect(0,0,w,h)
  type(c,'PRECISION',w*.5,h*.172,w*.874,h*.179,'#22345a','italic bold 1em Arial')
  type(c,'AUTOGLASS',w*.5,h*.344,w*.811,h*.144,'#22345a')
  type(c,'WINDSHIELDS',w*.5,h*.586,w*.709,h*.098,'#3a3939')
  type(c,'DOOR GLASS',w*.5,h*.742,w*.703,h*.095,'#3a3939')
}

// Two cars facing into the repair bays. Form the waist, sills, boot and
// curved roof from transverse sections so the open hood clears the engine.
function sedan(m,b,x,z,tint,raised){
  m.place(shift(b,x,z))
  const {rod}=sculpture(m,0,0)
  const sections=[[-2.166,.768,.623],[-1.983,.864,.828],[-1.441,.901,.911],
    [-.917,.918,.934],[.931,.934,.933],[1.783,.912,.934],[2.163,.816,.843]]
  const lower=sections.map(([p,r,h])=>[[-r*.917,.239,p],[r*.917,.239,p],[r,.494,p],
    [r*.951,h,p],[-r*.951,h,p],[-r,.494,p]])
  for(let i=1;i<lower.length;i++)for(let j=0;j<6;j++){
    const a=(j+1)%6,A=lower[i-1],B=lower[i]
    m.face(A[j],A[a],B[a],B[j],0,!j?coal:raised&&j===3&&i<=3?pitch:tint)
  }
  for(const k of [0,lower.length-1]){
    const r=k?lower[k]:lower[k].slice().reverse()
    for(let j=1;j<5;j++)m.face(r[0],r[j],r[j+1],null,0,tint)
  }
  const roof=[[-1.075,.91,.858],[-.328,1.429,.719],[.146,1.495,.723],
    [.737,1.438,.712],[1.422,.918,.829]]
  for(let i=1;i<roof.length;i++){
    const [p,h,r]=roof[i-1],[q,H,R]=roof[i]
    const glassPanel=i===1||i===4
    m.face([-r,h,p],[-R,H,q],[R,H,q],[r,h,p],glassPanel?glass:0,glassPanel?0x76808d:tint)
    for(const s of [-1,1]){
      const l=[s*.877,.9,p],u=[s*.877,.9,q],L=[s*r,h,p],U=[s*R,H,q]
      if(s>0)m.face(l,L,U,u,glass,0x737c82)
      else m.face(u,U,L,l,glass,0x737c82)
      rod(L,U,.035,.034,tint,5)
      if(i===2||i===4)rod(l,L,.053,.053,coal,5)
    }
  }
  for(const s of [-1,1]){
    for(const v of [-1.377,1.391]){
      rod([s*.772,.352,v],[s*.954,.352,v],.315,.315,pitch,12)
      rod([s*.956,.352,v],[s*.981,.352,v],.201,.209,chrome,10)
      rod([s*.982,.352,v],[s*.989,.352,v],.091,.091,slate,8)
    }
    m.box(s*.911,.846,-.546,.211,.112,.197,tint)
    m.box(s*.644,.724,2.156,.363,.121,.045,0xe33737)
    m.box(s*.563,.661,-2.151,.378,.093,.073,ivory)
    for(const v of [-.274,.787])m.box(s*.893,.763,v,.031,.039,.221,chrome)
  }
  m.box(0,.356,2.153,1.547,.068,.066,carbonBumper)
  m.box(0,.559,2.174,.371,.181,.034,ash)
  m.box(0,.454,-2.17,.631,.183,.09,pitch)
  if(raised){
    const a=[-.834,.933,-.938],d=[.834,.933,-.938],u=[-.799,1.982,-1.49],v=[.799,1.982,-1.49]
    m.face(a,u,v,d,0,tint)
    m.face(a,d,v,u,0,0x3d3031)
    rod([.714,.944,-1.721],[.714,1.791,-1.417],.021,.021,steel)
    m.box(.017,.939,-1.423,.821,.183,.631,steel,5,6)
    m.box(.406,1.119,-1.412,.179,.043,.149,ochre)
  }
  m.place(b)
}
const carbonBumper=0x37363b

// 373 N Bardstown. The office awning curves out above the paired glass
// doors. Lettering wraps around to the short end facing the side parking.
const face=9.12,west=9.172,east=-9.781,left=-.773,right=4.209
function hood(m,b){
  const l=-9.475,r=-5.437,p=t=>[3.066-.849*(1-Math.cos(t)),9.213+1.429*Math.sin(t)]
  for(let j=0;j<10;j++){
    const [y,z]=p(j*Math.PI/20),[h,u]=p((j+1)*Math.PI/20)
    m.face([l,h,u],[r,h,u],[r,y,z],[l,y,z],0,j<5?0x39393b:coal)
    m.face([l,y,z],[r,y,z],[r,h,u],[l,h,u],0,smoke)
    m.face([l,h,u],[l,y,z],[l,2.207,9.187],null,0,coal)
    m.face([r,y,z],[r,h,u],[r,2.207,9.187],null,0,coal)
  }
  m.box(-7.457,2.127,10.613,4.079,.161,.093,coal)
  m.sign(-7.464,2.214,10.681,3.867,.179,{text:'WE MAKE FRIENDS BY ACCIDENT',ink:'#e7e2d6'})
  m.place(shift(b,l,9.783,-turn))
  m.sign(0,2.475,.016,.515,.193,{text:'373'})
  m.place(b)
}
function office(m,b){
  for(const x of [-8.913,-6.395])entrance(m,x,.043,face+.063,1.023,2.122,carbonBumper,false)
  m.sign(-6.433,1.71,9.274,.715,.275,{text:'OPEN',ink:'#f05a4c'})
  panes(m,-7.683,.936,face+.088,.889,1.133,1,coal,1,84)
  m.box(-5.486,1.14,9.278,.601,.331,.149,coal)
  m.box(-5.483,1.27,9.359,.221,.067,.026,silver)
  panes(m,-3.456,1.035,face+.07,.88,1.522,1,carbonBumper)
  m.sign(-3.455,2.231,9.28,.753,.294,nameplate)
  m.box(-3.456,1.002,9.26,.946,.073,.193,slate)
  hood(m,b)
  board(m,-8.307,4.484,9.243,1.406,1.299,glassService,iron,.141)
  board(m,.018,5.163,9.256,9.436,1.342,nameplate,red,.173)
  const {rod}=sculpture(m,0,face)
  for(const x of [-2.84,.073,2.891]){
    rod([x,5.931,.074],[x,6.126,.639],.033,.033,pitch,5)
    m.box(x,5.987,9.754,.329,.176,.292,coal)
    m.box(x,5.96,9.733,.247,.031,.231,ivory,0,0,true)
  }
  for(const x of [-9.437,8.355]){
    m.box(x,4.007,9.25,.13,.117,.302,ash)
    m.box(x,3.922,9.408,.098,.088,.062,coal)
  }
}
function side(m,b){
  m.place(shift(b,east,0,-turn))
  courses(m,-.303,.032,.02,18.791,4.212,almond,4,2.193)
  m.box(-.323,.026,.049,18.761,.903,.075,coal)
  m.box(-.376,4.233,.047,18.844,.132,.168,coal)
  board(m,3.239,3.353,.133,4.296,1.027,nameplate,red,.222)
  panes(m,7.056,.96,.151,1.583,1.48,2,black,3,82)
  entrance(m,2.834,.027,.152,1.39,2.042,black,false)
  for(const x of [-8.931,-2.033,8.584]){
    m.box(x,.021,.132,.091,4.212,.097,coal)
    m.box(x,.027,.21,.093,.094,.242,smoke)
  }
  m.place(shift(b,west,0,turn))
  courses(m,.303,.032,.018,18.799,4.212,almond,4,2.161)
  m.box(.324,.027,.048,18.777,.903,.074,coal)
  m.box(.367,4.233,.044,18.858,.132,.166,coal)
  panes(m,-6.411,1.017,.146,1.687,1.608,3,black,2,84)
  for(const x of [-8.686,5.352])m.box(x,.017,.088,.086,4.328,.099,iron)
  m.place(b)
}
function doors(m,x){
  for(const s of [-1,1]){
    m.box(x+1.576*s,.017,9.08,.076,3.792,.158,pitch)
    m.box(x+1.578*s,.012,8.812,.088,3.932,.077,steel)
    m.box(x+1.578*s,3.789,6.43,.089,.095,4.842,steel,0,0,true)
  }
  m.box(x,3.724,9.092,3.181,.129,.189,pitch)
  m.box(x,3.805,6.761,3.064,.083,3.953,silver,0,0,true)
  for(const z of [5.221,6.247,7.273,8.299])m.box(x,3.737,z,3.066,.078,.049,steel,0,0,true)
  for(const z of [1.56,4.76]){
    m.box(x,3.635,z,1.676,.136,.509,steel,0,0,true)
    m.box(x,3.597,z,1.573,.047,.428,0xfffadd,0,0,true)
  }
}
function block(m,x,w){
  m.box(x,.016,8.932,w,3.812,.376,almond)
  courses(m,x,.017,9.13,w,3.799,almond,4,2.736)
  m.box(x,.011,9.146,w,.912,.057,coal)
}
function garage(m,b){
  // Retain a real cavity behind each door. The garage slab and the roof
  // are continuous, but the front is split into two piers and an office.
  m.box(-.305,.009,-.348,18.977,.019,18.937,0x77736e,0,concrete)
  m.box(-.303,-.023,-4.957,18.958,4.356,9.761,smoke,62)
  m.box(-6.014,-.023,4.294,7.546,4.379,9.339,almond,4)
  m.box(9.024,-.023,4.216,.298,4.403,9.364,almond,4)
  m.box(-.307,4.243,-.314,19.117,.19,19.326,coal,0,3,true)
  m.box(-.289,4.414,-.361,18.898,.083,19.044,ash,0,metal)
  gable(m,2.495,-.249,10.674,17.539,4.458,2.128,slate,smoke,coal,63,metal)
  vent(m,-6.323,4.489,1.697,1.902,1.551,.914)
  vent(m,-3.773,4.489,-5.397,1.782,1.459,.717)
  m.box(-.302,3.759,8.889,18.967,2.331,.462,almond)
  courses(m,-.302,3.761,9.135,18.951,2.322,almond,4,2.417)
  m.box(-.29,6.088,8.931,19.062,.176,.562,coal)
  block(m,-6.055,7.448)
  block(m,1.712,1.817)
  block(m,7.486,3.392)
  doors(m,left);doors(m,right)
  office(m,b)
  side(m,b)
  m.place(shift(b,0,-9.856,Math.PI))
  courses(m,.285,.035,.017,18.959,4.239,almond,4,2.333)
  m.box(.305,.015,.052,18.99,.923,.091,coal)
  for(const x of [-5.869,-.918,4.213])m.box(x,.029,.132,3.625,3.519,.115,ash,58)
  m.place(b)
}

function trolley(m,x,z){
  for(const u of [-.437,.437])for(const v of [-.31,.31]){
    m.box(x+u,.068,z+v,.031,1.113,.033,steel)
    m.box(x+u,.023,z+v,.082,.134,.094,pitch)
  }
  for(const h of [.181,.523,.974])m.box(x,h,z,.949,.072,.705,smoke)
  m.box(x,1.166,z+.319,.904,.046,.045,steel)
}
function workshop(m,b){
  m.box(1.705,1.246,9.364,.384,.268,.17,coal)
  m.box(1.707,1.282,9.458,.116,.141,.043,red)
  for(const x of [left,right]){
    m.box(x,.078,.449,2.744,.785,.721,red)
    for(let i=0;i<5;i++)m.box(x,.177+i*.139,.818,2.421,.026,.064,steel)
    m.box(x,.864,.449,2.851,.115,.861,slate)
    m.box(x,1.058,.152,2.726,1.029,.159,iron,5)
    for(const s of [-1,1]){
      m.box(x+1.282*s,.035,3.207,.161,3.347,.266,bluePost)
      m.box(x+.864*s,.041,3.772,.902,.127,.187,ochre)
    }
  }
  const {rod}=sculpture(m,7.815,2.439)
  for(let j=0;j<4;j++)rod([0,.032+j*.212,0],[0,.232+j*.212,0],.419,.419,pitch,10)
  m.box(8.726,.014,4.698,.197,2.837,.129,steel)
  m.box(8.494,1.196,4.713,.557,.882,.322,iron,5)
  trolley(m,1.231,10.038)
  m.place(shift(b,east,0,-turn))
  for(const x of [8.109,8.467]){
    m.box(x,.031,.187,.163,3.971,.123,iron)
    m.box(x,1.356,.234,.267,.471,.195,steel)
  }
  for(let j=0;j<4;j++)m.box(6.459+j*.379,.961,.231,.027,1.479,.037,iron)
  m.place(b)
}
// Fence off the service court behind the row of side parking. The two
// surveyed rows extend beyond this fence into the employee parking area.
function fencing(m,b){
  const boards=(x,z,w,a)=>{
    m.place(shift(b,x,z,a))
    m.box(0,.011,0,w,2.126,.119,0x806c58,72)
    const n=Math.round(w/.239)
    for(let i=0;i<n;i++)m.box((i+.5)*w/n-w/2,.047,.064,.031,2.054,.032,0x614e41)
    for(const y of [.371,1.668])m.box(0,y,-.073,w,.114,.082,0x655044)
    m.place(b)
  }
  boards(-15.922,-13.226,21.354,-turn)
  boards(-4.843,-23.941,22.29,0)
  boards(10.862,-23.941,9.171,0)
  boards(15.437,-12.474,22.929,turn)
  for(const [x,w] of [[-12.812,6.123],[12.297,6.285]]){
    m.box(x,.134,-2.541,w,2.336,.084,silver,63)
    for(const s of [-1,1])m.box(x+(w*.5-.06)*s,.025,-2.551,.089,2.682,.111,steel)
    for(const h of [.156,2.433])m.box(x,h,-2.548,w,.112,.111,steel)
  }
}
function markings(m,b){
  // Black and yellow wheel stops and striped walk for the office entrance.
  for(const [x,z,a] of [[1.333,10.986,0],[-8.267,11.819,0],[-13.386,6.917,turn],[-13.386,3.958,turn]]){
    m.place(shift(b,x,z,a))
    m.box(0,.021,0,1.805,.093,.176,iron)
    for(const u of [-.631,0,.631])m.box(u,.036,.013,.178,.087,.171,ochre)
  }
  m.place(b)
}
const bluePost=0x263956
function plan({area,row,walk}){
  // The central district already has an aerial paving mask. Keep its
  // driveway edges and add the concrete pads and missing bay markings.
  area(.042,12.425,24.037,5.848,0,0x6a6665,surface.old,-.012)
  area(-16.114,13.432,10.616,5.067,0,0x747170,surface.old,-.012)
  walk(-11.453,3.584,3.211,11.957)
  walk(12.334,3.315,5.916,11.595)
  area(-6.843,11.978,5.622,.091,0,white,surface.paint,.012)
  for(let i=0;i<8;i++)area(-8.928+i*.591,10.658,.069,2.336,.378,white,surface.paint,.013)
  for(const x of [-4.678,-2.34,.963,2.025,6.213,8.957])
    area(x,10.815,.094,2.975,0,white,surface.paint,.012)
  row(1.554,18.483,5,Math.PI,[0,1,2],2.789)
  row(-16.166,4.561,4,turn,[1,2],2.888)
  // Retain the end stalls from parking.json on either side of this row.
  row(-23.309,-5.009,8,1.687765,[6],2.91)
}
const precision={
  x:-116.07,z:29.26,angle:2.71918,outline:[-.303,-.361,18.953,18.962],open:true,plan,
  draw(m,b,near){
    m.place(b)
    if(near){
      workshop(m,b)
      markings(m,b)
    }else{
      garage(m,b)
      sedan(m,b,left,8.986,0x26282e,false)
      sedan(m,b,right-.173,8.978,red,true)
      fencing(m,b)
    }
  },
  collide(solid){
    solid(-.305,-4.951,18.956,9.835)
    solid(-6.027,4.554,7.514,9.234)
    solid(9.023,4.533,.302,9.218)
    solid(1.705,8.943,1.817,.424)
    solid(7.486,8.939,3.399,.421)
    for(const x of [left,right]){
      solid(x===right?x-.173:x,8.981,1.899,4.363)
      solid(x,.441,2.831,.839)
      for(const s of [-1,1])solid(x+1.282*s,3.207,.182,.303)
    }
    solid(7.815,2.439,.812,.827)
    solid(1.231,10.039,.948,.708)
    solid(-15.922,-13.226,.157,21.354)
    solid(-4.843,-23.941,22.29,.156)
    solid(10.862,-23.941,9.171,.156)
    solid(15.437,-12.474,.156,22.929)
    solid(-12.812,-2.54,6.123,.139)
    solid(12.297,-2.54,6.285,.139)
  }
}
// The second FEMA rectangle lies in the open aisle shown from Bardstown.
// Its edge parking is part of the same shop and is laid out above.
const aisle={x:-93.17,z:44.82,angle:2.80387,cleared:true,open:true,draw(){}}
export const flatlick=[precision,aisle]
