// Flatlick Road, Sunnyside Drive and the church grounds at Stringer Lane.
import {shift,turn,white,iron,black,brick,shingle,stone,concrete,panel,
  panes,gable,courses,shrub,entrance,board,rail} from './kit.js'
import {arch} from './banking.js'
import {type} from './lettering.js'
import {steps,handrail,reservedBay} from './sanctuary.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const cream=0xe6ddcd,limestone=0xd8c9b0,brown=0x494041,bronze=0x352e29
const fresh=0x656368,slate=0x646368,redBrick=0xb7755d

// Flatlick Road. The limestone courses change colour every few rows below
// the tall stucco panel. Six long dark windows face the entrance drive.
function flame(c,w,h){
  c.save()
  c.scale(w/100,h/160)
  c.fillStyle='#292522'
  c.fillRect(55,15,4.5,138)
  c.fillRect(24,55,66,5)
  c.fillStyle='#ba3435'
  c.beginPath()
  c.moveTo(51,2)
  c.bezierCurveTo(44,35,7,48,22,80)
  c.bezierCurveTo(30,100,52,100,52,128)
  c.lineTo(52,104)
  c.bezierCurveTo(14,78,54,72,51,33)
  c.closePath()
  c.fill()
  c.beginPath()
  c.moveTo(11,54)
  c.bezierCurveTo(17,91,52,95,52,121)
  c.lineTo(52,155)
  c.bezierCurveTo(48,119,7,152,11,87)
  c.closePath()
  c.fill()
  c.restore()
}

function methodistBoard(c,w,h){
  c.fillStyle='#fffdf4'
  c.fillRect(0,0,w,h)
  type(c,'MT. WASHINGTON',w*.49,h*.19,w*.9,h*.169,'#2b503f')
  type(c,'UNITED METHODIST',w*.572,h*.47,w*.758,h*.147,'#812e37','bold 1em Georgia')
  type(c,'CHURCH',w*.565,h*.702,w*.592,h*.197,'#343a4a','bold 1em Georgia')
  c.save()
  c.translate(w*.038,h*.372)
  flame(c,w*.139,h*.444)
  c.restore()
}
function lintel(m,x,y,z,w,h,paint){
  for(const s of [-1,1]){
    const a=[x+(s<0?-w/2:0),y+(s<0?0:h),z]
    const b=[x+(s<0?0:w/2),y+(s<0?h:0),z]
    m.face(a,b,[b[0],b[1]+.109,z],[a[0],a[1]+.109,z],0,paint)
  }
}
function darkPane(m,x,z,w=1.538,h=2.962,y=.687){
  panes(m,x,y,z,w,h,2,bronze,4)
  m.box(x,y-.086,z+.063,w+.142,.092,.192,0xa8745d,brick)
}
function methodist(m,b,near){
  const cx=.804,front=22.453
  m.place(b)
  if(!near){
    m.box(cx,-.075,3.953,23.748,4.791,32.873,redBrick,brick)
    courses(m,cx,.031,20.397,23.748,4.665,redBrick)
    gable(m,cx,3.983,24.81,33.74,4.687,6.218,slate,cream,white)
    m.box(cx,-.059,19.42,15.766,4.63,3.941,redBrick,brick)
    courses(m,cx,.005,21.397,15.766,4.517,redBrick)
    gable(m,cx,19.915,16.536,3.962,4.534,4.02,slate,redBrick,white,brick)
    for(const s of [-1,1]){
      darkPane(m,cx+s*9.831,20.447)
      darkPane(m,cx+s*6.201,21.463)
    }
    // Banded stone base and four raised edges around the recessed emblem.
    m.box(cx,-.021,21.52,8.973,7.446,1.866,cream)
    for(let i=0;i<19;i++){
      const shades=[0xd7c9ae,0xe0d3bd,0xcbb69e,0x956c56]
      const y=i*.206
      for(let j=0;j<5;j++)panel(m,cx+(j-2)*1.796,y,front+.013,1.796,.206,stone,shades[i%4])
    }
    for(const s of [-1,1])darkPane(m,cx+s*2.139,front+.087)
    m.face([cx-4.487,7.396,front],[cx+4.487,7.396,front],[cx,9.661,front],null,0,cream)
    for(const s of [-1,1]){
      const slope=[[cx+s*4.487,7.396,front],[cx,9.661,front],
        [cx,9.661,20.6],[cx+s*4.487,7.396,20.6]]
      m.face(...(s<0?slope:slope.reverse()),shingle,slate)
    }
    for(let i=0;i<3;i++){
      const w=9.132-.217*i,z=front+.084+.018*i,tint=i===1?0xc2b6a6:0xeaddc9
      for(const s of [-1,1])m.box(cx+s*w/2,3.903,z,.124,3.518,.157,tint)
      lintel(m,cx,7.374,z+.081,w,w*.251,tint)
    }
    m.box(cx,3.862,front+.034,9.291,.104,.263,limestone)
    m.sign(cx,6.762,front+.019,1.976,3.106,flame)
    // The transverse hall finishes short of the front wall. The doors sit
    // below that roof, set back between the brick pier and the sanctuary.
    m.place(shift(b,-6.353,5.042,turn))
    m.box(0,-.042,0,25.618,3.456,19.216,redBrick,brick)
    gable(m,0,0,26.566,20.065,3.391,6.445,slate,redBrick,white,brick)
    m.place(shift(b,-15.966,5.042,-turn))
    courses(m,0,.02,.011,25.536,3.303,redBrick)
    for(const u of [-8.751,-4.337,6.738])darkPane(m,u,.074,1.806,2.428,.182)
    m.place(b)
    m.box(-15.611,0,19.16,.701,3.301,2.854,redBrick,brick)
    m.box(-13.456,3.043,19.24,5.145,.358,3.264,0xc6c7c7,0,3,true)
    panes(m,-13.194,.077,17.931,4.069,2.94,5,bronze,3)
    entrance(m,-13.194,.063,18.028,2.041,2.571,bronze)
    m.box(-2.411,-.047,-16.857,11.017,4.044,11.346,redBrick,brick)
    gable(m,-2.411,-16.926,11.961,12.055,3.97,3.233,slate,redBrick,white,brick)
    m.box(12.936,-.06,2.55,2.802,3.778,27.89,redBrick,brick)
    m.box(14.089,-.031,6.677,3.58,3.563,16.989,redBrick,brick)
    gable(m,12.277,6.669,7.984,17.99,3.478,1.917,slate,redBrick,white,brick)
    m.place(shift(b,15.892,6.676,turn))
    courses(m,0,.01,.014,16.937,3.5,redBrick)
    for(const x of [-6.073,-3.115,3.115,6.073])darkPane(m,x,.081,1.233,2.184,.719)
    entrance(m,0,.036,.064,1.914,2.504,bronze)
    // The thin, two-sided Flatlick board hangs between capped white posts.
    m.place(shift(b,-13.95,57.062,turn-.067))
    for(const x of [-1.407,1.407]){
      m.box(x,0,0,.104,1.916,.119,white)
      m.box(x,1.903,0,.162,.055,.165,white)
      m.box(x,.002,0,.271,.052,.271,limestone)
    }
    board(m,0,1.218,0,2.728,1.316,methodistBoard,white,.084)
    m.place(shift(b,-13.95,57.062,-turn-.067))
    m.sign(0,1.218,.05,2.688,1.276,methodistBoard)
    return
  }
  for(const [x,z,a] of [[-2.421,-22.548,Math.PI],[14.35,-6.67,turn]]){
    m.place(shift(b,x,z,a))
    for(const u of [-3.267,3.267])darkPane(m,u,.067,1.307,2.289,.886)
    entrance(m,0,.02,.074,1.267,2.316,bronze,false)
  }
  m.place(b)
  m.sign(-13.194,3.216,20.889,.564,.184,{text:'253',ink:'#3e3833'})
  m.box(-15.617,.019,20.908,.459,.398,.462,iron)
  shrub(m,-15.617,20.908,.242,.257,.398)
  for(const x of [-10.939,12.588,-7.005,8.61])m.box(x,.011,Math.abs(x)>9?20.47:21.46,.095,4.528,.088,0xdfd8ce)
  for(const s of [-1,1]){
    for(let i=0;i<12;i++){
      const u=.543+i*.902
      shrub(m,cx+s*u,u<4.6?23.179:u<8?22.14:21.187,.377+i%3*.063,i%5?.316:.611)
    }
  }
  for(const x of [-18.537,-11.794]){
    m.box(x,0,26.521,.046,1.903,.046,iron)
    board(m,x,1.737,26.54,.331,.47,{text:'P',sub:'ACCESSIBLE',paper:'#246192'},white,.045)
  }
  for(const x of [-14.873,-11.665])m.box(x,2.992,19.325,.436,.068,.431,0xfff2cc,0,0,true)
}
const flatlickMethodist={
  x:-314.38,z:-14.56,angle:2.76032,open:true,draw:methodist,
  collide(solid,post){
    solid(.804,3.953,23.748,32.873)
    solid(.804,19.42,15.766,3.941)
    solid(.804,21.52,8.973,1.866)
    solid(-6.353,5.042,19.216,25.618)
    solid(-15.611,19.16,.701,2.854)
    solid(-15.617,20.908,.459,.462)
    solid(-2.411,-16.857,11.017,11.346)
    solid(12.936,2.55,2.802,27.89)
    solid(14.089,6.677,3.58,16.989)
    solid(-13.95,57.062,2.918,.119,turn-.067)
    for(const x of [-18.537,-11.794])post(x,26.521,.042)
  },
  plan({area,walk,lawn}){
    // Retain the surveyed stall lines, which are painted at -.015.
    area(-21.454,38.018,91.184,20.729,-.065,fresh,surface.old,-.019)
    area(33.044,11.377,21.061,57.006,-.061,fresh,surface.old,-.019)
    area(17.722,40.61,28.161,8.205,-.065,fresh,surface.old,-.019)
    area(12.533,54.658,8.11,27.942,-.036,fresh)
    walk(-13.266,23.059,4.286,10.664)
    walk(.125,26.411,28.237,1.694,-.063)
    walk(14.542,21.654,1.605,11.554)
    walk(17.328,14.817,1.833,17.991)
    walk(19.717,6.729,8.231,2.801)
    lawn(19.903,17.818,2.824,18.319)
  }
}


// Sunnyside Drive. A three-sided ramp runs in front of the raised porch.
// Each run has a separate deck, longitudinal rails, supports and balusters.
function rampRun(m,b,x,z,a,len,y0,y1,edges=[-1,1]){
  m.place(shift(b,x,z,a))
  const w=.704
  m.face([-w,y1,len],[w,y1,len],[w,y0,0],[-w,y0,0],0,0xaca498)
  m.face([w,y1-.115,len],[-w,y1-.115,len],[-w,y0-.115,0],[w,y0-.115,0],0,0x776d63)
  const {rod}=sculpture(m,0,0)
  for(const s of [-1,1]){
    const u=s*w
    const p=[[u,y0-.115,0],[u,y1-.115,len],[u,y1,len],[u,y0,0]]
    m.face(...(s<0?p:p.reverse()),0,0xa99f94)
    if(!edges.includes(s))continue
    const n=Math.ceil(len/.156)
    for(let i=0;i<=n;i++){
      const y=y0+(y1-y0)*i/n,leg=i===0||i===n||i%15===0
      const d=leg?.061:.018
      m.box(u,leg?0:y,i/n*len,d,.929+(leg?y:0),d,leg?0x847b70:iron)
    }
    for(const h of [.082,.939])rod([u,y0+h,0],[u,y1+h,len],.04,.04,0xc1b5a7,5)
  }
}
function stoneLight(m,x,z){
  const r=.476,y=1.73,t=3.563
  m.box(x,y-.078,z,1.082,t-y+.098,.099,bronze)
  panel(m,x,y,z+.057,r*2,t-y,stone,0xeae3ce)
  const arc=i=>[x+r*Math.cos(i*Math.PI/12),t+r*Math.sin(i*Math.PI/12),z+.058]
  for(let i=0;i<12;i++)m.face([x,t,z+.058],arc(i),arc(i+1),null,0,limestone)
  arch(m,x,t,z+.085,r,.066,.088,bronze,12)
  m.box(x,y-.069,z+.075,1.161,.088,.203,limestone)
}
function christ(m,b,near){
  const red=0xc69575,roof=0x3c3f44,front=7.575,clay=0xe2edf0
  m.place(b)
  if(!near){
    m.box(0,-.059,-1.51,13.275,4.785,18.17,red,67)
    m.box(0,.014,-1.514,13.311,1.033,18.23,limestone,stone)
    courses(m,0,1.06,front+.012,13.275,3.656,clay,67)
    m.box(0,1.021,-1.519,13.367,.103,18.308,limestone)
    gable(m,0,-1.498,14.194,18.932,4.692,2.422,roof,clay,brown,67)
    gableCourses(m,4.652,7.824,3.442,1.231,2,67,clay)
    for(const s of [-1,1]){
      stoneLight(m,s*3.852,front+.05)
      m.place(shift(b,s*6.639,-1.509,s*turn))
      courses(m,0,1.047,.012,18.127,3.658,clay,67)
      for(const x of [-6.479,-2.164,2.164,6.479]){
        panes(m,x,1.793,.072,1.047,1.799,2,bronze,3)
        const y=3.592
        for(let j=0;j<12;j++){
          const p=i=>[x+.481*Math.cos(i*Math.PI/12),y+.481*Math.sin(i*Math.PI/12),.127]
          m.face([x,y,.127],p(j),p(j+1),null,0,0x30302f)
        }
        arch(m,x,y,.146,.48,.076,.123,bronze,12)
      }
      m.place(b)
      m.box(s*6.616,.039,7.45,.087,4.664,.096,iron)
      m.box(s*2.151,1.363,10.204,.052,3.014,.054,black)
      m.box(s*2.151,1.363,7.981,.052,3.014,.054,black)
    }
    m.box(0,.012,9.081,4.603,1.353,3.072,limestone,stone,concrete)
    steps(m,0,1.365,10.619,2.174,7,.292,[-1.018,1.018])
    m.box(0,1.379,7.651,2.326,2.332,.133,bronze)
    for(const s of [-1,1])m.box(s*.51,1.398,7.736,1.002,2.148,.091,0xd5c8b0)
    m.box(.108,2.226,7.834,.035,.386,.082,pewterGray)
    gable(m,0,8.923,5.496,3.395,4.346,.979,roof,0x373638,brown,63)
    m.box(0,4.265,10.415,4.577,.091,.139,iron)
    // Level turning platforms keep the three slopes aligned at each corner.
    rampRun(m,b,-2.292,9.527,-turn,4.112,1.365,.941)
    rampRun(m,b,-7.108,10.231,0,2.91,.941,.587)
    rampRun(m,b,-6.404,13.845,turn,5.213,.587,.09)
    m.place(b)
    for(const [z,y] of [[9.527,.941],[13.845,.587]]){
      m.box(-7.108,y-.119,z,1.408,.119,1.408,0xaca498,0,0,true)
      handrail(m,-7.812,y,z,1.411,.92,iron)
      m.place(shift(b,-7.108,z+(z<12?-.704:.704),turn))
      handrail(m,0,y,0,1.412,.92,iron)
      m.place(b)
    }
    return
  }
  for(const s of [-1,1]){
    rail(m,s*1.659,1.365,10.423,1.091,.964,iron,.134)
    m.box(s*1.294,3.323,7.711,.158,.228,.136,iron)
    m.box(s*1.294,3.361,7.796,.138,.126,.061,white)
    m.place(shift(b,s*2.207,9.122,turn))
    if(s>0)rail(m,0,1.365,0,2.632,.95,iron,.134)
    m.place(b)
    for(const z of [7.993,10.203]){
      m.box(s*2.061,1.365,z,.034,2.983,.029,black)
      for(let j=0;j<12;j++)m.box(s*2.11,1.438+j*.237,z,.133,.019,.032,black)
    }
  }
  m.box(-5.705,2.69,7.615,.352,.479,.04,white)
  for(let i=1;i<=3;i++)m.box(9.164,.023,-4.557+(4-i)*2.886,.221,.115,1.928,limestone,concrete,concrete)
  m.box(4.046,0,9.252,.113,1.02,.112,0x735343)
  shrub(m,4.046,9.252,.833,1.314,.702)
  m.place(shift(b,0,-10.605,Math.PI))
  courses(m,0,1.056,.004,13.279,3.657,clay,67)
  entrance(m,-3.556,.037,.092,1.166,2.326,bronze,false)
}
const pewterGray=0x77767a
const sunnysideChrist={
  x:-147.84,z:769.73,angle:.51582,open:true,draw:christ,
  collide(solid,post){
    solid(0,-1.51,13.275,18.17)
    solid(0,9.081,4.603,3.072)
    solid(0,11.642,2.174,2.047)
    solid(-4.348,9.527,4.124,1.408)
    solid(-7.108,11.686,1.408,5.727)
    solid(-3.797,13.845,5.213,1.408)
    post(4.046,9.252,.125)
  },
  plan({area,walk,row}){
    area(-14.188,-13.625,13.543,49.557,.022,fresh)
    area(16.341,-13.068,19.223,50.393,.075,fresh)
    area(-1.054,-30.234,36.917,38.897,-.022,fresh)
    area(-13.478,14.612,7.497,12.403,-.019,fresh)
    walk(3.589,13.827,9.744,2.117)
    walk(8.066,8.217,2.02,11.563)
    walk(-.833,-11.521,12.402,1.672)
    row(-18.361,-10.928,14,turn+.018,[],2.885)
    row(22.454,-7.717,13,-turn+.072,[5,7,9,10,12],2.911)
    row(10.437,-4.557,9,turn+.007,[],2.886,0)
    row(-2.044,-39.852,7,0,[0,5],2.889)
    row(-1.346,-16.571,7,Math.PI,[4],2.837)
  }
}



// St Francis Xavier. The round window faces Old Mill. The glass passage
// leads to the brick hall along Stringer Lane, east of the transverse nave.
const terra=0xbb6249,ashlar=0xe1d8c8,coping=0x4d4041
const frontBoards=[[-14.246,1.651],[26.738,1.116]]
function parishDirections(c,w,h){
  c.fillStyle='#1e3264'
  c.beginPath()
  c.moveTo(0,h*.23)
  c.quadraticCurveTo(w*.5,-h*.18,w,h*.23)
  c.lineTo(w,h)
  c.lineTo(0,h)
  c.fill()
  type(c,'ST. FRANCIS XAVIER',w*.5,h*.325,w*.825,h*.157)
  type(c,'←     →',w*.5,h*.586,w*.897,h*.313)
  type(c,'CATHOLIC CHURCH',w*.5,h*.844,w*.83,h*.148)
}
function roseWindow(c,w,h){
  c.save()
  c.translate(w/2,h/2)
  c.scale(w*.49,h*.49)
  function ring(r,paint){
    c.beginPath()
    c.arc(0,0,r,0,Math.PI*2)
    c.fillStyle=paint
    c.fill()
  }
  ring(1,'#d5c7ad')
  ring(.878,'#151d27')
  ring(.831,'#778296')
  c.clip()
  const reflection=c.createLinearGradient(0,-1,0,1)
  reflection.addColorStop(0,'#65667a')
  reflection.addColorStop(.54,'#9298a2')
  reflection.addColorStop(1,'#5d6264')
  c.fillStyle=reflection
  c.fillRect(-1,-1,2,2)
  for(const s of [-1,1]){
    c.fillStyle='#181e29'
    c.fillRect(s*.275-.023,-1,.046,2)
    c.fillRect(-1,s*.275-.021,2,.042)
  }
  c.restore()
}
// Stop each course at the rake instead of stretching one masonry panel
// across the whole gable.
function gableCourses(m,base,z,w,h,n,skin,tint){
  for(let i=0;i<n;i++){
    const tiles=n-i-1,inner=tiles*w,y=base+i*h
    for(let j=-tiles;j<tiles;j++)panel(m,(j+.5)*w,y,z,w,h,skin,tint)
    m.face([-inner-w,y,z],[-inner,y,z],[-inner,y+h,z],null,skin,tint)
    m.face([inner,y,z],[inner+w,y,z],[inner,y+h,z],null,skin,tint)
  }
}
// Stringer Lane has one access aisle by the road and two against the
// church. Derive the paint and wheel stops from the same bay centres.
const pitch=3.486,streetRow=-5.591,churchRow=-5.622
function stringerAisle(area,x,z,s){
  for(let i=-2;i<=2;i++)area(x+i*.927,z,3.67,.102,.342-s*turn,white,surface.paint,.009)
  for(const offset of [-pitch,pitch])reservedBay(area,x,z+offset,s)
}
function francis(m,b,near){
  m.place(b)
  if(!near){
    // Transverse nave and the large limestone face behind the brick bay.
    m.place(shift(b,0,11.927,turn))
    m.box(0,-.058,0,24.904,4.309,46.607,terra,brick)
    gable(m,0,0,25.944,47.483,4.21,6.457,slate,terra,coping,brick)
    m.place(b)
    m.box(0,.012,6.251,35.001,4.041,37.695,ashlar,stone)
    gable(m,0,6.309,35.839,38.372,4.018,8.437,slate,ashlar,coping)
    gableCourses(m,4.009,25.352,3.472,1.691,5,stone,ashlar)
    for(const y of [.012,2.012])courses(m,0,y,25.107,34.975,2,ashlar,stone,3.479)
    m.box(0,-.041,24.823,10.391,6.595,4.354,terra,brick)
    courses(m,0,.845,27.009,10.389,5.693,terra)
    gable(m,0,24.496,10.854,5.552,6.534,2.732,slate,terra,coping,brick)
    m.box(0,.021,26.97,10.441,1.037,.152,limestone,stone)
    m.sign(0,6.113,27.158,3.176,3.176,roseWindow)
    for(const s of [-1,1]){
      m.box(s*3.431,3.411,26.981,3.558,.572,.183,ashlar,stone)
      panes(m,s*8.716,1.353,25.159,3.497,1.882,5,black,5)
      m.place(shift(b,s*23.311,11.93,s*turn))
      courses(m,0,.026,.01,24.879,4.194,terra)
      entrance(m,-s*7.662,.148,.102,1.905,2.232,black)
      m.box(-s*7.662,2.748,.846,2.57,.091,1.702,coping,0,3,true)
      const {rod}=sculpture(m,-s*7.662,0)
      for(const u of [-1.06,1.06])rod([u,2.806,1.596],[u,3.478,.035],.021,.021,black)
      m.place(b)
    }
    for(let j=0;j<3;j++){
      lintel(m,0,3.672+.139*j,25.53,35.801,8.449,coping)
      lintel(m,0,6.161+.141*j,27.31,10.853,2.724,coping)
    }
    m.place(shift(b,-23.304,11.927,-turn))
    // Projecting brick piers frame the pointed sanctuary window.
    m.box(0,.01,.446,4.016,9.345,1.004,ashlar,stone)
    courses(m,0,.021,.962,3.713,9.237,ashlar,stone)
    gable(m,0,.607,5.181,1.714,9.082,1.244,slate,ashlar,coping,stone)
    panes(m,0,.922,1.017,2.567,3.621,3,bronze,5)
    m.face([-1.286,4.539,1.047],[1.286,4.539,1.047],[0,5.121,1.047],null,0,0x2c3439)
    lintel(m,0,4.492,1.068,2.574,.597,limestone)
    m.box(0,.784,1.023,2.824,.121,.235,limestone)
    for(const x of [-1.896,1.896])m.box(x,.011,.716,.524,9.117,1.059,terra,brick)
    // A sheltered drop-off runs directly through the rear gable.
    m.place(shift(b,0,-12.598,Math.PI))
    panes(m,0,.124,.054,9.911,4.114,9,bronze,3,83)
    for(const x of [-2.376,0,2.376])entrance(m,x,.105,.173,2.149,2.662,bronze)
    gable(m,0,7.051,11.492,15.183,4.683,2.84,slate,terra,coping,brick)
    for(const s of [-1,1]){
      m.box(s*5.019,4.305,7.014,.462,.479,13.931,coping,0,0,true)
      for(const z of [4.083,13.316]){
        m.box(s*5.019,0,z,.686,4.391,.663,terra,brick)
        m.box(s*5.019,.054,z,.851,1.158,.839,ashlar,stone)
      }
    }
    m.place(b)
    // The enclosed corridor bridges the narrow gap to the adjacent hall.
    m.box(-25.66,.031,-1.241,5.065,3.552,3.183,0x6b5750,brick)
    m.place(shift(b,-25.667,-1.222,-turn))
    gable(m,0,0,3.731,5.609,3.531,1.345,slate,terra,coping,brick)
    panes(m,0,.762,2.582,2.981,2.537,4,white,2)
    m.place(b)
    panes(m,-25.645,.772,.397,4.876,2.468,5,iron,2)
    // The low directional board and the notice by the steps have two
    // posts each. Keep the lettering and supports in the same layer.
    for(const [x,w] of frontBoards){
      for(const s of [-1,1])m.box(x+s*(w/2-.043),0,28.783,.069,1.521,.086,black)
      if(x<0){
        m.box(x,.761,28.783,w,.773,.082,0x1e3264)
        m.sign(x,1.263,28.838,w,1.016,parishDirections)
      }else board(m,x,1.141,28.783,w,1.064,{text:'ST. FRANCIS',sub:'XAVIER',ink:'#213b6f',paper:'#f3f1ea',border:'#213b6f'},black,.096)
    }
    return
  }
  m.place(shift(b,-23.311,11.93,-turn))
  for(const x of [6.378,8.946]){
    m.box(x,2.392,.103,.177,.232,.178,bronze)
    m.box(x,2.413,.202,.138,.142,.061,white)
  }
  m.place(b)
  m.box(0,.009,27.831,10.472,.055,1.545,0x523c32)
  for(let j=-4;j<=4;j++)shrub(m,j*1.118,27.878,.573,2.154+.383*Math.cos(2.64*j))
  for(const s of [-1,1]){
    for(let j=0;j<3;j++)shrub(m,s*(12.416+j*2.129),26.428,.939,3.298+j*.106)
    for(let j=0;j<4;j++)shrub(m,s*(6.43+j*1.477),26.402,.747,.785)
    for(const z of [3.313,9.407,14.832,20.374])m.box(s*23.366,.164,z,.219,3.785,.285,terra,brick)
    m.box(s*20.498,1.28,24.416,.097,2.865,.106,coping)
  }
  m.box(-25.401,0,.861,5.491,.124,1.681,0x5d4633)
  for(let j=0;j<6;j++)shrub(m,-27.897+.885*j,1.242,.667,.951)
  steps(m,24.937,.815,23.51,1.943,5,.316,[-.897,.897])
  m.box(24.94,.018,21.018,1.946,.801,4.997,limestone,concrete,concrete)
  for(let i=-3;i<=5;i++){
    if(i!==3)m.box(-56.08,.022,streetRow+i*pitch,.246,.118,2.183,limestone,concrete,concrete)
  }
}
const stFrancis={
  x:-307.54,z:850.3,angle:-2.61669,open:true,draw:francis,
  collide(solid){
    solid(0,11.927,46.607,24.904)
    solid(0,6.251,35.001,37.695)
    solid(0,24.823,10.391,4.354)
    solid(-23.964,11.927,1.297,4.369)
    solid(-25.66,-1.241,5.065,3.183)
    solid(24.94,21.807,1.946,6.576)
    for(const x of [-5.019,5.019])for(const z of [-16.681,-25.914])solid(x,z,.851,.839)
    for(const [x,w] of frontBoards)solid(x,28.783,w,.096)
  },
  plan({area,walk,row,lawn}){
    // Keep the loop under the covered doors and both Stringer entrances
    // open. The south parking field follows the curved approach lane.
    area(-48.834,-38.046,19.498,113.777,.007,fresh)
    area(-55.182,-31.893,18.327,7.178,.024,fresh)
    area(-57.409,-96.119,21.678,7.845,.048,fresh)
    area(-31.544,26.739,32.725,8.164,-.336,fresh)
    area(-43.708,20.519,8.138,15.364,.575,fresh)
    area(-17.986,44.801,7.065,19.659,-.169,fresh)
    area(19.174,34.59,75.491,7.587,-.023,fresh)
    area(3.754,-82.348,109.334,38.183,.03,fresh)
    area(55.442,-16.816,17.587,110.729,.017,fresh)
    area(-.016,-38.306,29.411,42.467,0,fresh)
    area(0,-58.731,9.353,14.342,0,fresh)
    lawn(.007,-33.921,11.668,14.247)
    walk(-27.561,19.443,8.651,2.945)
    walk(24.974,27.838,2.04,6.272)
    walk(-32.978,-.934,11.124,1.854)
    walk(-37.9,-16.643,2.465,39.337)
    walk(0,-14.207,23.443,3.282)
    row(-54.098,streetRow,13,turn,[1,10],pitch)
    row(-41.627,churchRow,13,-turn,[2,4],pitch)
    stringerAisle(area,-54.098,streetRow+3*pitch,-1)
    for(const i of [2,5])stringerAisle(area,-41.627,churchRow+i*pitch,1)
    row(-54.412,-63.954,16,turn,[0,6,8,13],3.116)
    row(-41.201,-64.295,16,-turn,[6,12],3.111)
    row(48.447,-17.282,27,turn,[2,6,8,15,23])
    row(60.069,-18.059,29,-turn,[4,7,21])
    row(-11.774,-89.718,6,0,[2])
    row(25.167,-89.849,13,0,[0,2,7,9])
    row(25.139,-76.093,13,Math.PI,[5,11])
    row(25.068,-71.102,13,0,[2,8])
    area(38.543,25.733,24.796,10.474,.023,fresh)
    row(37.902,25.461,7,0,[0])
  }
}

function stringerHall(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.052,0,33.911,4.541,14.652,terra,brick)
    m.box(0,.006,0,33.957,.792,14.705,limestone,stone)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,15.362,34.821,4.451,3.933,slate,terra,white,brick)
    for(const s of [-1,1]){
      m.place(shift(b,0,s*7.347,s>0?0:Math.PI))
      courses(m,0,.794,.017,33.847,3.695,terra)
      for(let j=-4;j<=4;j++){
        if(j===-2)entrance(m,j*3.579,.114,.107,1.97,2.637,bronze)
        else panes(m,j*3.579,1.867,.094,1.163,2.476,1,white,2)
      }
    }
    return
  }
  for(let j=-2;j<=2;j++)m.box(j*8.139,.014,7.429,.081,4.391,.103,white)
  for(const x of [-13.464,-11.596,-4.151,-1.962,5.063,7.291,9.351,11.44])shrub(m,x,8.093,1.078,.846)
}
function westHall(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.051,0,20.19,3.76,51.431,terra,brick)
    gable(m,0,0,21.136,52.162,3.683,2.398,slate,terra,white,brick)
    courses(m,0,.032,25.732,20.19,3.683,terra)
    for(let i=-3;i<=3;i++){
      if(i)panes(m,i*2.32,1.174,25.804,1.804,1.59,2,white,2)
      else entrance(m,0,.105,25.812,2.037,2.526,iron)
    }
    m.box(0,2.831,26.416,15.678,.116,1.503,white,0,3,true)
    for(const x of [-7.036,-1.406,1.406,7.036])m.box(x,.034,26.94,.124,2.817,.139,white)
    return
  }
  for(let i=-5;i<=5;i++)if(i)shrub(m,i*1.451,27.687,.821,.747)
  for(const s of [-1,1]){
    m.place(shift(b,10.104*s,0,s*turn))
    courses(m,0,.048,.004,51.311,3.621,terra)
    for(let i=-6;i<=6;i++){
      if(i%6===0)entrance(m,i*3.534,.041,.093,1.391,2.387,iron,false)
      else panes(m,i*3.534,1.178,.092,1.867,1.577,2,white,2)
    }
  }
}
const eastWing={
  x:-272.54,z:852.37,angle:2.10286,open:true,draw:stringerHall,
  collide(solid){solid(0,0,33.941,14.693)}
}
const westWing={
  x:-322.81,z:891.35,angle:-2.615,open:true,draw:westHall,
  collide(solid){
    solid(0,0,20.198,51.433)
    for(const x of [-7.036,-1.406,1.406,7.036])solid(x,26.94,.124,.139)
  }
}

export const oldMillChurches=[flatlickMethodist,sunnysideChrist,stFrancis,eastWing,westWing]
