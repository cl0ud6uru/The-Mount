import {shift,turn,white,black,metal,concrete,panel,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,garage,door,sash,stoop} from './architecture.js'
import {vacant} from './survey.js'
import {finish} from '../village/finishes.js'

const behindLot=home(58,{
  turns:-1,skin:'brick',wall:'#a4664e',roof:'#885d4f',trim:'#d6ccb9',shutter:'#56453b',
  blocks:[[0,0,13.93,10.07,3.026,2.431,'side','brick','#a8664d','siding','#ede5d5']],
  chimneys:[[-1.229,.027,.797,.66,5.749]],
  windows:[sash(-4.34,5.035,1.75,1.385,.812,2,'shutters'),sash(2.693,5.035,1.807,1.364,.813,2,'shutters'),
    sash(5.457,5.035,.918,1.217,.971),sash(-4.26,-5.035,1.473,1.29,.896,2,'blind',2),sash(4.62,-5.035,.98,1.181,1.006,1,'plain',2)],
  doors:[door(-.61,5.035,.365)],
  porches:[stoop(-.61,5.035,3.21,1.231,.364,2.614,0,'none',0)],
  walk:[[-.61,6.25],[-.61,8.414],[-6.253,8.414]],
  trees:[[-9.164,-2.42,10.914,0],[-9.752,3.441,7.215,0],[-9.517,9.41,6.736,0]],
  shrubs:[[-6.42,6.117,.791,1.025],[2.051,6.062,.914,1.079],[4.979,6.24,.831,.991],
    [-8.68,2.15,1.636,2.484],[-8.754,5.206,2.04,3.057],[-8.82,8.842,1.91,3.316],[-8.942,11.806,2.014,2.973]]
})
// No roof or standing walls show at either location in the March survey.
// The west site still has two separate raised slabs and a ragged apron.
const pad=vacant(61,({area,patch})=>{
  area(-1.384,7.578,34.314,28.56,.007,0x938b7e,surface.old,-.009)
  patch([[-19,3.17],[11,6.55],[20.491,37.163],[-14.781,32.551]],-.008,0x938c80,surface.old)
  area(.047,.021,18.853,12.453,.003,0xbcb5a7,surface.stone,.024)
  for(let i=0;i<3;i++)area(-4.602+i*4.604,.021,.071,12.448,0,0x7b7363,surface.old,.025)
  area(3.954,21.351,10.728,16.754,.007,0xc9bfab,surface.stone,.023)
  for(const z of [17.612,23.271])area(3.963,z,3.911,.684,0,0x968776,surface.old,.024)
  for(const [x,z,w,d] of [[-.136,.362,4.781,.126],[1.281,5.772,7.916,.227],[3.776,-4.359,.467,.851],[-5.021,1.846,.257,5.836]])
    area(x,z,w,d,.019,0x747c4b,surface.grass,.027)
})

const gravel=home(60,{
  turns:1,wall:'#f1ebe1',door:'#a0764b',roof:'#586256',
  blocks:[[2.73,1.435,9.156,13.45,3.09,2.891,'side'],[-.003,-4.36,14.597,7.601,2.821,1.693,'hip']],
  doors:[door(2.457,8.16,.389,'panel',1.081),door(7.308,-6.327,.21,'glass',1.057,2.09,1)],
  windows:[sash(.184,8.16,1.065,1.884,.643,1,'plain'),sash(5.247,8.16,1.061,1.884,.643,1,'plain'),
    sash(7.308,5.712,1.679,1.44,.942,2,'grid',1),sash(7.308,.238,1.607,1.435,.941,2,'grid',1),
    sash(7.302,-3.897,.901,1.229,1.04,1,'plain',1),sash(-3.82,-8.16,1.514,1.32,.89,2,'blind',2)],
  porches:[stoop(2.615,8.16,7.041,2.42,.386,2.944,1.392,'gable',2,'iron')],
  vents:[[7.311,.982,4.157,.465,'rect',.825,1]],
  drive:[[12.326,-16.718,4.189],[12.127,6.491,3.946],[11.926,24.871,4.051],[12.074,29.727,5.383]],paving:'gravel',
  walk:[[2.575,10.552],[2.568,11.487],[11.725,11.461]],
  trees:[[-5.575,4.968,11.485,0],[-4.214,12.332,9.706,0]],
  shrubs:[[-.569,10.04,.634,.716],[5.789,10.939,.717,.676]],
  extra:{
    collide(solid){solid(2.815,2.553,.81,.774)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(2.815,.04,2.553,.81,6.208,.774,0xb75939,finish.brick)
        m.box(2.815,6.213,2.553,.923,.118,.889,0x974a39)
        m.place(shift(b,-7.291,0,-turn))
        shedRoof(m,-6.727,-.802,3.158,-.104,2.14,2.654,metal,0xdbd3c5,white)
        for(const x of [-6.61,-1.006])m.box(x,0,2.99,.134,2.174,.133,white)
      }
    }
  }
})
const redShed=garage(62,{
  turns:1,wall:0xebe4d4,roof:0xbc3a27,trim:white,eave:2.554,rise:1.046,
  bays:[[.05,2.671,2.145,white]]
})

// Straight plank ramp from a raised entrance to the parking court.
function ramp(m,b,x,z,run,h,near,left=false){
  const w=1.456,wood=0x805d49
  m.place(shift(b,x,z,left?Math.PI:0))
  if(!near){
    m.face([0,h,w/2],[run,.078,w/2],[run,.078,-w/2],[0,h,-w/2],72,0xc49a75)
    const n=Math.ceil(run/1.941)
    for(const v of [-w/2,w/2]){
      for(let i=0;i<=n;i++)m.box(i*run/n,0,v,.117,h*(1-i/n)+.989,.114,wood)
      for(const y of [-.071,.429,.864]){
        const a=[0,h+y,v],d=[run,.078+y,v]
        const u=[0,h+y+.114,v],q=[run,.192+y,v]
        m.face(a,d,q,u,0,wood)
        m.face(d,a,u,q,0,wood)
        m.face(u,q,[run,q[1],v-.08],[0,u[1],v-.08],0,wood)
      }
    }
  }else{
    for(let i=1;i<run/.224;i++){
      const x=i*.224
      m.box(x,h*(1-x/run)+.078*x/run-.01,0,.013,.019,w-.059,0x71513d)
    }
  }
}

const tallChimney=home(63,{
  wall:'#eee9df',trim:'#f9f6ed',roof:'#333539',door:'#726f61',
  blocks:[[0,.048,9.51,8.328,3.456,3.975,'side'],[.288,-4.41,4.282,1.99,2.799,1.131,'side']],
  gables:[[.989,4.265,5.29,4.279,3.467,3.076,'siding','#f4f1e6']],
  windows:[sash(-3.292,4.211,.923,1.451,1.129,1,'plain'),sash(3.16,4.211,1.782,1.526,1.169,2,'plain'),
    sash(-4.755,1.838,1.672,1.46,1.079,2,'plain',-1),sash(-4.755,.067,1.271,1.529,4.025,2,'plain',-1)],
  doors:[door(-.969,4.212,.701,'storm',1.155,2.128)],
  porches:[stoop(-.969,4.212,2.251,2.061,.7,3.181,1.207,'gable',2,'iron')],
  drive:[[.451,6.341,13.686],[.371,23.825,18.01],[-1.431,28.256,15.047]],paving:'asphalt',
  shrubs:[[2.939,5.19,.73,.748],[4.1,5.267,.666,.741]],
  extra:{
    collide(solid){solid(.965,4.435,1.167,.6);solid(4.359,5.927,8.51,1.491)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const [y,w,h] of [[.01,1.225,3.31],[3.31,1.006,2.899]])m.box(1.016,y,4.524,w,h,.609,0xa9533c,finish.brick)
        m.box(1.016,6.164,4.524,1.085,.123,.704,0xb45e46)
        m.box(-.943,.498,6.391,2.334,.202,1.241,0x926448,72)
      }
      ramp(m,b,.143,5.889,8.42,.701,near)
    }
  }
})
const workshop=garage(64,{
  turns:1,type:'industrial',eave:3.032,rise:1.125,wall:0xd4d3cc,roof:0x645b53,trim:0x54463d,
  bays:[[.846,3.988,2.636,0xc8c3b7]],entry:[-2.591,white],
  plan({area,tree}){
    area(-2.181,4.716,14.157,21.91,-.037,0x988f80,surface.gravel)
    tree(-4.645,13.666,8.765,0)
  },
  collide(solid){solid(.421,-10.869,9.416,.087);solid(-6.07,-2.66,.115,15.84)},
  extra(m,b,near){
    for(const [x,z,w,a] of [[.421,-10.869,9.416,0],[-6.07,-2.66,15.84,turn]]){
      m.place(shift(b,x,z,a))
      if(!near){
        const n=Math.ceil(w/2.411)
        for(let j=0;j<=n;j++)m.box(w*(j/n-.5),.02,0,.054,1.233,.061,0x886748)
        m.box(0,1.187,0,w,.051,.057,0xa2998d)
      }else for(let j=1;j<7;j++)m.box(0,j*.172,0,w,.019,.017,0x918b81)
    }
  }
})

const awningHouse=home(65,{
  wall:'#f7f3ea',roof:'#3b3b3d',shutter:'#313333',door:'#9a9388',
  blocks:[[-1.127,0,11.622,9.756,3.453,4.374,'side']],
  gables:[[-1.11,4.899,4.099,4.624,3.461,3.712,'siding','#fdf9ed']],
  windows:[sash(-4.796,4.878,2.562,1.767,.993,3,'shutters grid'),sash(2.707,4.878,2.631,1.763,.99,3,'shutters grid'),
    sash(-1.104,4.929,.889,1.277,4.498,1,'grid arch'),sash(-6.938,.03,1.731,1.539,4.046,2,'plain',-1),
    ...[-3.087,.182,2.681].map(z=>sash(-6.938,z,.907,1.128,1.076,1,'plain',-1))],
  doors:[door(-1.104,4.878,.343,'storm',1.196,2.284)],
  porches:[stoop(-1.105,4.878,1.892,1.046,.343,2.531,0,'none',0)],
  covers:[[6.191,1.872,3.216,5.924,3.099,.286,'flat',[[7.706,-.992,.114],[7.706,4.746,.114]]]],
  drive:[[9.225,-16.121,3.437],[9.002,.553,3.091],[7.436,13.376,3.239],[6.436,27.378,3.721]],paving:'gravel',
  walk:[[-1.11,5.883,.899],[-1.242,24.231,.836],[-1.092,27.642,.88]],
  trees:[[12.796,2.793,10.788,0],[-11.936,-6.708,7.242,0]],
  extra:{
    collide(solid){solid(3.56,2.036,.758,.78)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(3.56,2.63,2.036,.758,5.685,.78,0x8d4a36,finish.brick)
        m.box(3.56,8.312,2.036,.83,.114,.866,0x9e604a)
        m.box(6.182,0,1.941,3.212,.262,5.879,0xd5ccc0,concrete,concrete)
        for(let i=0;i<17;i++){
          const x=-2.355+i*.149,color=i%2?black:white
          shedRoof(m,x,x+.149,6.035,4.873,2.833,3.253,0,color,color)
          m.box(x+.074,2.624,6.049,.148,.164,.054,color)
        }
      }else for(const s of [-1,1])m.box(-1.09+1.129*s,2.728,5.479,.064,.068,1.196,white)
    }
  }
})
const rearGarage=garage(66,{
  eave:3.131,rise:1.119,wall:0xefe9db,skin:finish.siding,trim:white,roof:0x92504a,
  bays:[[-.471,3.995,2.417,white]],entry:[2.217,white]
})
// The door facing the gravel spur rolls up. A narrow braced door on the
// north wall opens onto the rear walk from the farmhouse.
const gardenShed=garage('067a',{
  shape:'gambrel',wall:0xece9e1,roof:0x343944,trim:0x393e41,eave:2.164,rise:.967,
  bays:[[.021,2.317,1.951,0xe3dfd8]],
  extra(m,b,near){
    m.place(shift(b,1.715,2.298,turn))
    if(!near){
      panel(m,0,.082,.021,1.134,1.974,0,0x494b48)
      panel(m,0,.133,.037,1.024,1.867,metal,white)
      return
    }
    for(const s of [-1,1]){
      const u=.47*s
      m.face([-u-.033,.159,.056],[-u+.033,.159,.056],
        [u+.033,1.956,.056],[u-.033,1.956,.056],0,0x565553)
    }
    m.box(.403,.961,.079,.08,.148,.056,black)
  }
})
const rearSlope=[-.901,.975,12.34,1.446]
const kitchen=[-1.014,-3.692,2.876,7.994]
function farmhouseAdditions(m,b){
  // The short rear pitch starts below the main ridge. A lower shed
  // extends the kitchen past the small transverse gable.
  m.box(-.901,-.038,.975,12.34,4.086,1.446,0xeeeae2,finish.siding)
  for(const x of [-7.071,5.269]){
    const wall=[[x,4.048,1.698],[x,4.048,.252],[x,4.126,.252],[x,5.221,1.698]]
    m.face(...(x<0?wall.reverse():wall),finish.siding,0xeeeae2)
  }
  shedRoof(m,-7.297,5.508,1.729,.109,5.447,4.061,finish.shingle,0x59595b,white)
  m.box(-.901,4.028,.238,12.34,.126,.186,white)
  m.box(-1.014,-.044,-3.692,2.876,2.516,7.994,0xeeeae2,finish.siding)
  for(const z of [-7.702,.313]){
    const wall=[[-2.452,2.464,z],[.424,2.464,z],[.424,2.497,z],[-2.452,3.359,z]]
    m.face(...(z<0?wall.reverse():wall),finish.siding,0xeeeae2)
  }
  m.place(shift(b,0,0,turn))
  shedRoof(m,-.361,7.914,.593,-2.606,2.479,3.493,finish.shingle,0x545358,white)
  m.place(b)
}
const farmhouse=home(67,{
  turns:-1,wall:'#f1f0e9',roof:'#515254',trim:'#f4ede2',door:'#796d58',
  blocks:[[-.901,4.139,12.34,4.884,5.224,2.253,'side'],[-4.812,-3.669,4.72,8.05,3.239,1.676,'gable'],
    [-.836,7.831,5.028,2.503,3.184,.12,'flat']],
  gables:[[-.836,6.846,4.791,2.829,5.227,2.441,'siding','#f4f2e9']],
  windows:[...[-4.476,2.692].flatMap(x=>[sash(x,6.587,.831,2.049,.911,1,'grid'),sash(x,6.587,.838,1.227,3.752,1,'grid')]),
    sash(-.836,6.588,.844,1.414,3.658,1,'plain'),...[-2.624,.964].map(u=>sash(u,9.087,.899,1.881,.784,1,'plain')),
    sash(-4.777,-7.699,1.658,1.42,.897,2,'plain',2),sash(2.38,.239,.994,1.421,1.713,1,'grid',2),
    sash(.431,-4.152,1.572,1.321,.872,2,'plain',1),sash(-7.173,-4.459,1.546,1.431,.909,2,'plain',-1)],
  doors:[door(-.833,9.087,.445,'storm',1.074,2.184),door(-3.352,7.539,.318,'glass',1.012,2.09,-1),
    door(-7.174,-6.147,.291,'storm',.907,2.043,-1)],
  porches:[stoop(-7.174,-6.147,1.217,.85,.291,2.414,.434,'shed',0,'',-1)],
  walk:[[-.833,9.113,.84],[-.833,10.176,.84],[-23.918,10.176,.84]],
  drive:[[-9.216,-13.892,5.682],[-2.237,-13.236,5.361],[4.667,-11.991,4.72],[10.284,-7.68,4.865]],paving:'gravel',
  drive2:[[-25.58,-7.762,3.553],[-25.636,1.14,4.159],[-26.304,9.71,7.144],
    [-27.354,20.56,8.389],[-28.081,27.133,4.282],[-28.121,35.426,4.003],[-28.117,37.315,5.641]],
  trees:[[8.416,2.421,8.655,0],[-28.664,-14.618,7.738,0],[-32.298,-1.749,7.901,0]],
  vents:[[-.836,6.867,6.57,.267,'round',.274]],
  extra:{
    footprints:[rearSlope,kitchen],
    plan({walk,park,area}){
      walk(-8.362,2.031,.814,15.844)
      walk(-15.749,-6.147,17.778,.841)
      area(-14.017,-10.397,5.425,2.698,0,0x7b634c,surface.old,.024)
      for(const z of [-12.522,-15.218])park(-6.381,z,-turn+.079)
    },
    collide(solid){
      solid(...rearSlope)
      solid(...kitchen)
      solid(-5.585,7.539,4.498,1.437)
      solid(-.21,18.959,2.663,.131)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        farmhouseAdditions(m,b)
        // Close the narrow returns where the front gable projects beyond the gutter.
        m.box(-.836,5.128,6.694,5.117,.112,.306,white)
        for(const s of [-1,1]){
          const a=[-.836+s*2.565,5.227,6.838],c=[-.836+s*2.328,5.217,6.838]
          m.face(s<0?a:c,s<0?c:a,[-.836,7.668,6.838],null,0,white)
        }
        m.box(-.83,3.066,9.096,5.324,.185,.322,0xbdb7ae)
        m.box(-.901,5.135,6.696,12.746,.104,.246,white)
        for(const x of [-1.478,1.058])m.box(x,.004,18.959,.124,1.423,.131,white)
        m.box(-.21,.428,18.959,2.421,.887,.086,0xdde0dc)
      }else{
        for(const s of [-1,1]){
          m.box(-14.017+s*2.704,.016,-10.397,.089,.144,2.754,0x8a775c)
          m.box(-14.017,.016,-10.397+s*1.332,5.383,.144,.088,0x8a775c)
        }
      }
      ramp(m,b,-3.352,7.539,4.453,.352,near,true)
    }
  }
})

export const youngstown=[behindLot,vacant(59),gravel,pad,redShed,tallChimney,workshop,awningHouse,rearGarage,farmhouse,gardenShed]
