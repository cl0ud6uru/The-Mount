import {turn,shift,metal,white,iron,glass,panel,courses,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {grounds} from '../village/paths.js'
import {surface} from '../../pavement.js'
import {parcel} from './survey.js'
import {home,hall,bay,door,sash,stoop,serviceDoor} from './architecture.js'

const brick=0xa47763,roof=0x817b74,wood=0x735741,trim=0xd9d0bf
const bronze=0x4f453b
function apartmentWindow(m,x,y,z){
  panel(m,x,y,z,1.018,1.448,0,bronze)
  panel(m,x,y+.062,z+.016,.905,1.327,glass)
  panel(m,x,y+.483,z+.033,.879,.898,finish.blinds)
  panel(m,x,y+.419,z+.049,.937,.051,0,bronze)
}
// Each pair of porches flanks a break in the eaves. The common walk
// enters from the west, opposite the two grass-side balconies.
function balcony(m,b,x,near){
  const f=shift(b,x,7.585)
  m.place(f)
  if(!near){
    for(const y of [.118,2.702]){
      panel(m,0,y,.038,1.99,2.14,0,bronze)
      for(const u of [-.47,.47]){
        panel(m,u,y+.081,.057,.872,1.976,glass)
        const width=u*x>0?.836:.507
        panel(m,u+Math.sign(u)*(.421-width/2),y+.114,.073,width,1.924,finish.blinds)
      }
    }
    m.box(0,2.562,.787,3.34,.154,1.627,wood,72,72,true)
    for(const u of [-1.591,1.591])m.box(u,.013,1.526,.113,3.604,.116,wood)
  }
  for(const [u,v,a,w] of [[0,1.526,0,3.21],[-1.593,.773,turn,1.51],[1.593,.773,turn,1.51]]){
    m.place(shift(f,u,v,a))
    if(!near){
      for(const y of [2.778,3.566])m.box(0,y,0,w,.082,.088,wood)
    }else{
      const n=Math.round(w/.169)
      for(let i=1;i<n;i++)for(const s of [-1,1])
        panel(m,s*(i/n-.5)*w,2.846,s*.014,s*.046,.733,0,wood)
    }
  }
}
// The same recessed stair and balcony spans occur on both sides of the
// courtyard. The service units are on opposite gable ends.
export function brickApartments(cx,cz,end){
  const apartments=[[cx-5.25,cz,8.18,15.17],[cx+5.25,cz,8.18,15.17],[cx,cz,2.32,11.47]]
  const fans=[cz-2.698,cz+1.116],unitX=cx+end*10.046
  function collide(solid,post){
    for(const r of apartments)solid(...r)
    for(const s of [-1,1])for(const x of [-3.564,3.564])
      for(const u of [-1.591,1.591])post(cx+x+u,cz+s*9.11,.079)
    for(const z of fans)solid(unitX,z,.83,.868)
  }
  function draw(m,b,near){
    const base=shift(b,cx,cz)
    for(const s of [-1,1]){
      const f=shift(base,0,0,s<0?Math.PI:0)
      if(!near){
        m.place(f)
        courses(m,0,-.05,5.735,2.32,5.834,brick,finish.brick)
        serviceDoor(m,0,5.735,0x76644d,true)
        apartmentWindow(m,0,3.421,5.759)
        for(const [l,r,d] of [[-9.676,-1.078,7.885],[-1.078,1.078,5.98],[1.078,9.676,7.885]]){
          shedRoof(m,l,r,d,0,7.764-d*.325,7.764,finish.shingle,roof,trim)
        }
        for(const k of [-1,1]){
          courses(m,k*5.25,-.035,7.585,8.18,5.277,brick,finish.brick)
          panel(m,k*6.825,.567,7.609,1.102,4.235,0,bronze)
          panel(m,k*6.825,2.15,7.626,.993,1.121,0,trim)
          for(const y of [.718,3.28])apartmentWindow(m,k*6.825,y,7.647)
          m.place(shift(f,k*1.16,6.66,-k*turn))
          courses(m,0,-.037,0,1.85,5.312,brick,finish.brick)
          m.face([-.925,5.275,0],[.925,5.275,0],[-k*.925,5.867,0],null,finish.brick,brick)
          m.place(f)
        }
        m.place(shift(f,9.34,0,turn))
        courses(m,0,-.036,0,15.17,5.295,brick,finish.brick)
        m.face([-7.585,5.259,0],[7.585,5.259,0],[0,7.742,0],null,finish.brick,brick)
      }
      for(const x of [-3.564,3.564])balcony(m,f,x,near)
    }
    m.place(b)
    if(!near)m.box(cx,7.692,cz,19.39,.142,.18,iron)
    else{
      for(const z of fans){
        m.box(unitX,.012,z,.95,.094,.97,0xb5ad9f)
        m.box(unitX,.104,z,.83,.782,.868,0x8f9293,5,6)
      }
      for(const x of [-7.93,7.924])m.box(cx+x,7.199,cz-1.254,.146,.425,.146,trim)
    }
    m.place(b)
  }
  function plan({area}){
    for(const x of [-3.564,3.564])for(const s of [-1,1])
      area(cx+x,cz+s*8.391,3.498,1.719,0,0xc0b5a4,surface.stone,.017)
  }
  return {height:7.84,roofColor:roof,open:true,footprints:apartments,draw,collide,plan}
}
const firstBlock=brickApartments(0,1.28,-1)
const meadows=parcel(255,{
  type:'house',...firstBlock,
  plan(layout){
    const {area,row,walk}=layout
    // The shared lane and the opposite row belong to the existing lot.
    area(-22.721,-1.453,8.651,33.519,-.019,0x8e8984,surface.old,-.012)
    row(-22.113,-1.414,12,turn-.019,[],2.70)
    walk(-9.565,-12.013,19.288,1.192)
    walk(0,-8.015,1.238,7.23)
    firstBlock.plan(layout)
  }
})

// The house and detached garage share their +Z toward Federick Court.
// Join the two drive segments beneath the carport, away from the door.
const yaw=-2.25346+turn
const rearFence=[[-12.853,-1.11,23.05,turn],[-4.623,-12.636,16.46,0],[3.607,-8.601,8.076,turn]]
const garageLot=parcel(256,{
  turns:1,type:'garage',outline:[1.193,.231,6.003,9.538],open:true,
  footprints:[[1.193,.231,6.003,9.538]],
  height:3.779,roofColor:0x8c8275,
  plan(layout){
    grounds(layout,{drive:[[1.706,4.987,6.895],[2.119,7.19,6.91],[3.3505,8.93,5.705],[3.3505,10.19606,5.705]]})
    layout.area(-3.004,8.412,6.194,3.787,0,0xbcb3a4,surface.stone,.006)
    for(let j=0;j<4;j++)layout.area(-4.731,6.189-j*.736,1.176,.574,0,0xa57f64,surface.brick,.01)
  },
  collide(solid){
    solid(1.193,.231,6.003,9.538)
    for(const [x,z,w,a] of rearFence)solid(x,z,w,.112,a)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,1.193,.231,6.003,9.538,2.372,1.287,
        {shape:'hip',skin:finish.brick,wall:0xc5af98,roof:0x8c8275,cover:finish.shingle})
      bay(m,1.723,5,4.451,2.097,white)
      serviceDoor(m,-1.208,5,white)
    }else{
      m.box(1.708,.012,5.286,4.582,.047,.542,0xb5afa0)
      m.box(-.548,1.78,5.077,.154,.134,.113,iron)
    }
    for(const [x,z,w,a] of rearFence){
      m.place(shift(b,x,z,a))
      const n=Math.ceil(w/2.881)
      if(!near)for(let j=0;j<n;j++)m.box(w*((j+.5)/n-.5),.013,0,w/n,1.691,.106,0x867661,63,63)
      else for(let j=0;j<n;j++)m.box(w*(j/n-.5),0,0,.123,1.782,.153,wood)
    }
    m.place(b)
  }
})
const carportPosts=[-4.766,-1.79,1.194]
const cottage=home(259,{
  turns:(yaw+2.23779)/turn,wall:'#c7b298',skin:'brick',roof:'#787679',trim:'#eee9df',door:'#5a5149',infill:false,
  blocks:[[1.171,-.017,12.681,9.352,2.872,1.856,'hip']],
  covers:[[3.024,4.015,2.63,3.827,2.84,.612,'hip',[[1.886,5.764,.139],[4.162,5.764,.139]]]],
  doors:[door(2.806,4.659,.207,'storm'),door(3.101,-4.693,.163,'glass',1.396,2.084,2)],
  porches:[stoop(3.024,4.659,2.608,1.231,.207,2.84,0,'none',0)],
  windows:[sash(-3.623,4.659,1.487,1.182,.966,2),sash(.027,4.659,1.413,1.182,.966,2),
    sash(5.913,4.659,1.489,1.182,.966,2),sash(-2.024,-4.693,1.513,1.203,1.031,2,'blind',2),
    sash(-5.17,-1.954,1.167,1.251,.997,1,'plain',-1),sash(-5.17,2.132,1.2,1.251,.997,1,'plain',-1)],
  drive:[[10.484,-6.456,5.705],[10.484,1.427,5.751],[10.424,9.496,5.468],[9.33,12.325,3.285],
    [9.229,18.496,3.287],[9.163,19.943,5.249]],
  walk:[[2.806,5.816,1.14],[2.806,7.317,1.14],[8.243,7.317,1.14]],
  extra:{
    plan({area}){
      area(4.129,-5.702,7.148,2.082,0,0xbcb4a8,surface.stone,.009)
      area(-5.658,.231,1.042,10.43,0,0xc9bca6,surface.gravel,.007)
      area(-1.785,5.183,6.763,1.079,0,0xc9bca6,surface.gravel,.007)
      area(5.95,5.192,3.269,1.087,0,0xc9bca6,surface.gravel,.007)
    },
    collide(solid,post){
      solid(13.161,-1.786,.09,6.102)
      solid(3.306,-6.652,4.953,.071)
      for(const z of carportPosts)post(7.809,z,.067)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(3.024,2.594,5.763,2.608,.248,.188,white)
        m.box(3.306,.022,-6.652,4.953,1.688,.071,0x564c45,63)
        m.box(13.161,.012,-1.786,.09,2.354,6.102,white,metal)
        for(const z of carportPosts)m.box(7.809,0,z,.099,2.418,.104,white)
        m.box(7.809,2.311,-1.786,.126,.134,6.144,white)
        m.place(shift(b,10.487,-1.786,turn))
        shedRoof(m,-3.179,3.179,2.807,0,2.436,3.029,metal,white,white)
        shedRoof(m,-3.179,3.179,0,-2.807,3.029,2.436,metal,white,white)
      }else{
        for(const x of [-.938,.133,1.004,2.577,3.438])m.box(x,4.443,-.811,.149,.273,.153,trim)
        for(const x of [.909,5.703])m.box(x,0,-6.652,.137,1.757,.143,wood)
        m.box(10.487,2.962,-1.786,.187,.092,6.388,white)
      }
      m.place(b)
    }
  }
})

// The separate roofs and back wall are visible from both sides. Keep both
// mouths open and stop the approach at the shared paved fork.
const high=[-5.131,2.968,4.443,8.051],low=[-.523,2.968,4.773,8.051]
const shelter=parcel(257,{
  turns:(1.722-1.61675)/turn,type:'shed',height:4.539,roofColor:0x996557,open:true,footprints:[high,low],
  plan(layout){
    grounds(layout,{paving:'asphalt',drive:[[-5.106,6.66,3.336],[-5.55,12.58,3.471],
      [-7.074,17.409,3.792],[-9.69,23.729,4.092],[-10.544,26.629,4.663]]})
    layout.patch([[-8.852,22.741],[-5.018,26.788],[-5.709,29.038],[-12.403,28.112]],.007,0x999389,surface.old)
    layout.area(-5.106,3.025,4.461,8.096,0,0x978f86,surface.old,.005)
    layout.area(-.504,3.118,4.791,8.576,0,0xb3a893,surface.gravel,.003)
  },
  collide(solid,post){
    solid(-2.716,-1.012,9.188,.111)
    solid(-7.289,2.97,.111,8.041)
    for(const x of [-2.933,1.792])for(const z of [2.971,6.899])post(x,z,.09)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const [x,w,h] of [[-5.121,4.445,3.541],[-.547,4.709,2.181]])m.box(x,-.038,-1.012,w,h,.111,0x7a7d77,metal)
      m.box(-7.289,-.031,2.97,.111,3.574,8.041,0x96948b,metal)
      // The rear gable infill is also visible from the open bays.
      for(const [a,c,y,u,h] of [[-7.344,-2.901,3.481,-5.121,4.461],[-2.902,1.807,2.126,-2.902,2.61]]){
        m.face([c,y,-1.069],[a,y,-1.069],[u,h,-1.069],null,metal,0x80807a)
        m.face([a,y,-.957],[c,y,-.957],[u,h,-.957],null,metal,0x72716c)
      }
      for(const [x,h] of [[-2.933,3.514],[1.792,2.188]]){
        for(const z of [2.971,6.899])m.box(x,-.026,z,.141,h,.144,trim)
        m.box(x,h-.166,2.964,.167,.182,8.037,wood)
      }
      m.box(-2.936,2.492,2.967,.063,1.009,8.046,0x898984,metal)
      m.box(-5.11,3.381,6.899,4.368,.16,.154,wood)
      m.place(shift(b,0,2.967,turn))
      for(const [p,q,y,h,t] of [[-5.121,-7.473,4.491,3.493,0x9c6656],[-2.792,-5.121,3.493,4.491,0x905c4e],
        [2.041,-2.933,2.176,2.661,0x986657]])shedRoof(m,-4.197,4.197,p,q,y,h,metal,t,trim)
    }else{
      m.box(-5.121,4.429,2.967,.148,.107,8.416,0xc0967c)
      for(const z of [-.847,.941,2.97,4.994,6.899]){
        m.box(-.539,1.972,z,4.751,.122,.079,wood)
        m.box(-5.11,3.251,z,4.363,.114,.082,wood)
      }
      for(const x of [-2.933,1.792])m.box(x,.042,6.899,.233,.216,.235,0x99938b)
    }
    m.place(b)
  }
})

export const meadowsClarks=[meadows,garageLot,shelter,cottage]
