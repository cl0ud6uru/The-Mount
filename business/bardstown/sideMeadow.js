import {shift,turn,metal,white,concrete,iron,panel,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,hall,sash,door,stoop,bay,serviceDoor,windowBay} from './architecture.js'
import {parcel} from './survey.js'

// Terminal fence runs use the same bearings for the board panels and solids.
function boards(m,b,runs){
  for(const [x,z,w,d,a] of runs){
    m.place(shift(b,x,z,a))
    const n=Math.ceil(w/3.09)
    for(let i=0;i<n;i++)m.box(w*((i+.5)/n-.5),.036,0,w/n,1.706,d,0x796958,72)
  }
  m.place(b)
}

// The garage faces its own apron. Its eaves differ in angle from the
// original survey rectangle, and the outside stair is on the garden end.
const tall=[-.64,-1.26,8.862,8.956,.149]
const corner=[-10.789,-3.293,3.283,3.371,.061]
const courtFence=[[5.157,-1.033,12.164,.092,1.438],[-3.407,-6.507,18.607,.092,.061],[-12.94,.325,12.496,.092,1.527]]
const workshop=parcel(214,{
  type:'garage',height:6.987,roofColor:0x867f79,open:true,footprints:[tall,corner],
  plan({patch}){
    // Match the end of the house's existing double concrete drive.
    patch([[-4.54,3.849],[4.036,2.561],[4.203,4.477],[-4.52,5.201]],.008,0xbcb7aa,surface.stone)
  },
  collide(solid){
    for(const p of [tall,corner,...courtFence])solid(...p)
    solid(-5.634,-.448,1.271,5.041,.149)
  },
  draw(m,b,near){
    const [x,z,w,d,a]=tall,f=shift(b,x,z,a)
    m.place(f)
    if(!near){
      hall(m,f,0,0,w,d,5.294,1.693,{shape:'side',wall:0xf0f0ec,roof:0x867f79,skin:finish.siding,cover:finish.shingle})
      // Close the gap under the overhanging eaves at the two upper corners.
      m.box(0,5.247,0,w+.11,.146,d+.23,white,0,0,true)
      for(const k of [0,1,2,3]){
        m.place(shift(f,0,0,k*turn))
        panel(m,0,.113,(k%2?w:d)/2+.016,k%2?d:w,2.326,4,0xbebbb5)
      }
      m.place(f)
      for(const u of [-2.308,2.256]){
        bay(m,u,4.503,3.047,2.243,0xe2e2dc,0,0x9d9d96)
        windowBay(m,u,4.482,1.11,3.643,.917,2)
      }
      serviceDoor(m,0,4.503,0x888985)
      m.place(shift(f,-w/2,0,-turn))
      serviceDoor(m,-1.794,0,white,false,2.734)
      m.box(-1.788,2.576,.63,1.335,.161,1.251,0x7f7c71,72,72,true)
      for(const u of [-2.395,-1.191])m.box(u,.012,1.181,.102,3.587,.099,iron)
      m.box(-1.784,3.571,1.176,1.366,.076,.088,iron)
      for(let i=0;i<14;i++){
        const u=-1.13+i*.265,y=2.734*(1-i/14)
        m.face([u,y,1.173],[u+.265,y,1.173],[u+.265,y,.133],[u,y,.133],72,0x918879)
        m.face([u+.265,y-.196,1.173],[u+.265,y-.196,.133],[u+.265,y,.133],[u+.265,y,1.173],0,0x736a5c)
      }
      m.face([-1.13,2.507,.133],[2.58,-.199,.133],[2.58,-.199,1.173],[-1.13,2.507,1.173],0,0x5e584d)
      m.face([-1.13,2.507,1.173],[2.58,-.199,1.173],[2.58,.192,1.173],[-1.13,2.898,1.173],0,0x766858)
      m.face([-1.132,3.54,1.172],[2.586,.807,1.172],[2.586,.899,1.172],[-1.132,3.632,1.172],0,iron)
      for(let i=1;i<=4;i++)m.box(-1.13+.929*i,2.734*(1-i/4),1.168,.073,.882,.073,iron)
      const [u,v,sw,sd,r]=corner
      const shed=shift(b,u,v,r)
      hall(m,shed,0,0,sw,sd,2.034,.608,{wall:0xe5dece,skin:finish.siding,roof:0x807a6d,cover:finish.shingle})
      serviceDoor(m,.074,sd/2,white,false,.087,1.872)
      boards(m,b,courtFence)
    }else{
      for(const u of [-2.31,0,2.27])m.box(u,6.439,-1.059,.302,.482,.296,0xd0cebf)
      for(const u of [-2.974,.193])m.box(u,5.912,-2.819,.106,.619,.106,iron)
      m.place(shift(f,0,-d/2,Math.PI))
      windowBay(m,-2.484,.015,.938,3.61,.841,2)
    }
  }
})

const fairlane=home(215,{
  skin:'brick',wall:'#975f4a',trim:'#f1e9de',roof:'#54565b',infill:false,
  blocks:[[-.603,-2.083,14.072,9.674,2.718,1.837,'hip']],
  chimneys:[[-4.967,.024,.592,1.815,5.332]],
  porches:[stoop(.158,2.754,4.013,1.836,.195,2.634,.778,'hip',2)],
  doors:[door(.144,2.754,.195,'storm'),door(-7.639,-3.481,.146,'plain',1.004,2.035,-1)],
  windows:[sash(-4.047,2.754,2.027,1.278,.831,2,'plain'),sash(3.813,2.754,1.669,1.311,.819,2,'plain'),
    ...[-4.612,-1.421,1.043].map(z=>sash(6.433,z,1.078,1.24,.883,1,'plain',1)),
    sash(-7.639,.827,1.402,1.192,.915,2,'plain',-1),
    sash(3.91,-6.921,1.394,1.168,.969,2,'plain',2),sash(-2.94,-6.921,1.136,1.188,.961,1,'plain',2)],
  drive:[[-7.959,-13.362,2.994],[-8.977,-9.141,3.125],[-9.443,-6.892,3.303],[-9.691,4.814,3.347],[-10.014,13.772,3.301],[-9.917,16.061,4.63]],
  paving:'asphalt',walk:[[.145,4.522,1.149],[.143,5.654,1.124],[-8.113,5.681,1.119]],
  extra:{
    collide(solid){solid(9.047,.219,31.851,.089,turn+.025)},
    draw(m,b,near){
      m.place(b)
      if(!near)boards(m,b,[[9.047,.219,31.851,.089,turn+.025]])
      else{
        for(const x of [-2.492,-1.291,-.111,1.028])m.box(x,4.215,-2.928,.286,.264,.321,0x45484a)
        m.box(1.265,.013,-7.548,.931,.762,.877,0x9b9b8e,5)
      }
    }
  }
})

const wine=0x72494b
const meadowFence=[[-8.111,2.39,7.369,.11,.029],[-11.623,-15.31,35.411,.101,turn-.016],[12.752,-15.076,23.414,.104,turn-.024]]
const meadow=home(216,{
  wall:'#f3e9d7',trim:'#f4ecdb',roof:'#72494b',metal:true,shutter:'#593d3c',infill:false,
  blocks:[[.15,1.967,9.302,8.103,2.916,2.414,'side'],[.15,-3.532,9.274,2.89,2.149,0,'flat']],
  porches:[stoop(.376,6.018,2.973,2.064,.174,2.63,.927,'gable',2)],
  doors:[door(.334,6.018,.174,'storm'),door(4.801,1.847,.21,'glass',1.048,2.044,1),
    door(4.788,-4.11,.115,'plain',.927,1.972,1)],
  windows:[sash(-2.354,6.018,1.222,1.293,.821,1,'shutters'),sash(3.193,6.018,1.076,1.311,.821,1,'shutters'),
    sash(-4.501,4.148,1.087,1.292,.826,1,'shutters',-1),sash(-4.501,.004,1.22,1.203,.875,2,'shutters',-1),
    sash(-4.501,1.975,.772,1.052,3.334,1,'shutters',-1),sash(-4.488,-3.516,1.102,1.197,.765,1,'shutters',-1),
    sash(4.801,4.195,1.029,1.233,.893,1,'shutters',1),sash(4.801,-.924,1.008,1.246,.897,1,'shutters',1),
    sash(4.801,1.829,.863,1.191,3.41,1,'shutters',1)],
  drive:[[8.188,-9.819,5.087],[7.647,-4.175,4.334],[7.024,5.483,3.238],[7.661,8.359,4.294],[7.193,13.913,4.342],[7.227,15.746,5.859]],
  walk:[[.417,8.077,1.103],[.447,8.816,1.047],[5.994,8.636,1.138]],
  extra:{
    plan({patch}){
      patch([[.928,-10.19],[11.541,-9.606],[11.106,-4.258],[.705,-5.078]],.005,0xc3bdad,surface.stone)
    },
    collide(solid){for(const p of meadowFence)solid(...p)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        // A shallower metal plane covers the low rooms behind the main ridge.
        shedRoof(m,-4.683,4.964,-1.909,-5.164,3.138,2.301,metal,wine,white)
        for(const s of [-1,1]){
          const x=.15+s*4.637
          const a=[x,2.15,-4.976],c=[x,2.15,-2.064],p=[x,3.012,-2.064]
          m.face(a,s<0?c:p,s<0?p:c,null,finish.siding,0xeee4d2)
        }
        boards(m,b,meadowFence)
        m.place(shift(b,4.803,1.848,turn))
        shedRoof(m,-.825,.825,.874,.012,2.474,2.745,metal,0x522f32,white)
        m.box(0,.014,.355,1.327,.19,.677,0xbcbaa9,concrete)
      }else{
        for(const u of [-2.318,1.186])m.box(u,4.26,.284,.147,.747,.153,0xbfb9ad)
        m.box(4.843,.016,-4.109,.267,.091,1.046,0xadaba0)
      }
    }
  }
})

// The west half of the garage roof is an open, shallow lean-to.
// Preserve both the parking bay and the route between its posts.
const garageBlock=[2.551,.973,6.068,8.853]
const rearCover=[2.956,-7.339,3.863,5.683]
const garageCourt=parcel(227,{
  type:'garage',height:4.03,open:true,roofColor:wine,
  footprints:[garageBlock,[-2.805,.978,4.643,8.924],rearCover],
  plan({area}){area(-2.783,1.036,4.743,9.325,0,0xb5af9e,surface.stone,.007)},
  collide(solid,post){
    solid(...garageBlock)
    for(const z of [-3.269,-.384,2.428,5.253])post(-4.983,z,.097)
    solid(3.17,-5.774,3.424,2.539)
    solid(4.824,-8.79,.127,3.235)
    solid(2.984,-10.359,3.781,.097)
    post(1.161,-10.259,.086)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,...garageBlock,2.563,1.467,{wall:0xe6ded0,skin:finish.siding,roof:wine})
      bay(m,3.413,5.411,3.217,2.185,0xeee8dd,4,0xb7ae9a)
      serviceDoor(m,.679,5.411,white,true,.069,2.058)
      for(const z of [-3.269,-.384,2.428,5.253])m.box(-4.983,.008,z,.128,2.278,.137,white)
      m.box(-4.985,2.119,.985,.156,.169,9.199,white)
      m.place(shift(b,-.478,.97,-turn))
      shedRoof(m,-4.609,4.609,4.717,-.632,2.317,2.976,metal,0x815756,white)
      m.place(b)
      // Separate gray lean-to and small enclosed bay behind the garage.
      m.box(3.17,-.031,-5.774,3.424,2.433,2.539,white,finish.siding)
      m.box(4.824,.004,-8.79,.123,2.006,3.235,white,finish.siding)
      m.box(2.984,.005,-10.359,3.781,1.846,.096,white,finish.siding)
      m.box(1.161,.007,-10.259,.1,1.897,.105,white)
      shedRoof(m,1.012,4.927,-4.36,-10.546,3.02,1.959,finish.shingle,0x686870,white)
    }else{
      m.box(3.38,2.338,5.494,.359,.116,.137,iron)
      m.box(2.955,3.647,-2.701,.192,.679,.195,0xc2b8b0)
    }
  }
})

const driveShed=parcel(228,{
  type:'shed',height:3.067,open:true,roofColor:0x939393,
  footprints:[[-.261,-.899,4.128,7.255]],
  collide(solid){solid(-.261,-.899,4.128,7.255)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-.261,-.899,4.128,7.255,2.276,.791,{wall:0xe2e0d8,skin:finish.siding,roof:0x939393,cover:finish.shingle})
      bay(m,-.339,2.741,2.877,2.038,0xe5e3da,0,0xbebcb1)
      m.place(shift(b,1.803,.934,turn))
      serviceDoor(m,0,.009,white,true,.061,2.043)
    }else{
      m.place(shift(b,-2.325,-.858,-turn))
      windowBay(m,0,.007,.761,.99,.758)
    }
  }
})
export const sideMeadow=[workshop,fairlane,meadow,garageCourt,driveShed]
