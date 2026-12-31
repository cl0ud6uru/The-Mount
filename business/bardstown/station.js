import {shift,turn,white,metal,iron,concrete,gable,hip,shedRoof,panel} from '../kit.js'
import {finish} from '../village/finishes.js'
import {windowBay,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

// Join the two legs behind the apparatus room with a single valley.
const slate=0x939699,cladding=0xdcdad4
const rearParts=[[-1.115,2.267,13.381,27.43],[-11.824,8.629,8.037,14.688]]
const vestibule=[-16.977,3.308,6.316,3.241,-2.366]
const store=[7.439,-17.596,5.139,3.099]
const generator=[7.54,10.956,2.989,5.991]
const dumpster=[2.754,-13.439,3.969,1.828]
function stationHip(m){
  const a=[-8.073,3,-11.801],b=[5.843,3,-11.801],c=[5.843,3,16.317]
  const d=[-16.351,3,16.317],e=[-16.351,3,.945],f=[-8.073,3,.945]
  const p=[-1.115,6.468,-4.788],q=[-1.115,6.468,7.956]
  const r=[-1.708,6.762,8.561],s=[-16.351,6.762,8.561]
  for(const [A,B,C,D] of [[b,a,p],[c,b,p,q],[c,q,r],[d,c,r,s],[a,f,q,p],[f,e,s,r],[f,r,q],[e,d,s]])
    m.face(A,B,C,D,D?finish.hip:finish.hipEnd,slate)
  for(const [A,B] of [[b,a],[c,b],[d,c],[f,e],[a,f]]){
    const lower=([x,,z])=>[x,2.83,z]
    m.face(lower(A),lower(B),B,A,0,white)
  }
  m.face([-16.351,2.844,.945],[-16.351,2.844,16.317],d,e,0,white)
  m.box(-1.115,2.839,2.256,13.862,.077,28.061,white,0,0,true)
  m.box(-11.814,2.844,8.627,8.356,.074,15.292,white,0,0,true)
}
function rearCourt(m,b,near){
  const [x,z,w,d,a]=vestibule
  m.place(shift(b,x,z,a))
  if(!near){
    m.box(0,-.052,0,w,3.23,d,cladding,finish.siding)
    m.box(0,3.149,0,w+.18,.139,d+.18,white,0,3)
    serviceDoor(m,-.873,d/2+.007,white,true)
    windowBay(m,1.183,d/2+.008,1.618,.907,1.365,2)
    m.place(b)
    m.box(-15.831,-.042,2.861,1.186,2.954,3.316,cladding,finish.siding)
    m.box(store[0],-.041,store[1],store[2],1.861,store[3],0xe3e5e2,metal)
    m.place(shift(b,store[0],store[1],turn))
    gable(m,0,0,3.296,5.355,1.816,.347,0xe7e6df,white,white,metal,metal)
    m.place(shift(b,store[0],store[1],-turn))
    panel(m,0,.028,2.584,1.92,1.703,metal,0xc2c7c2)
    m.place(b)
    m.box(generator[0],-.04,generator[1],generator[2],.179,generator[3],0xa9a397,concrete)
    m.box(7.515,.123,10.873,1.397,1.438,3.647,0xd6d8d3,5)
    m.box(7.515,1.549,10.873,1.421,.161,3.714,white)
    m.box(dumpster[0],.012,dumpster[1],dumpster[2],2.133,dumpster[3],0x993836,metal)
    m.box(2.754,2.138,-13.439,4.042,.13,1.945,0xaa3f3c)
  }else{
    m.place(b)
    for(const z of [8.035,10.955,13.88])m.box(8.971,.028,z,.064,1.707,.065,iron)
    for(const y of [.323,1.109,1.661])m.box(8.971,y,10.963,.054,.052,5.92,iron)
  }
}
const rear=parcel('111a',{
  type:'civic',turns:.022/turn,open:true,height:6.762,roofColor:slate,
  footprints:[...rearParts,vestibule,store],
  collide(solid){for(const part of [...rearParts,vestibule,store,generator,dumpster])solid(...part)},
  draw(m,b,near){
    rearCourt(m,b,near)
    m.place(b)
    if(!near){
      for(const [x,z,w,d] of rearParts)m.box(x,-.043,z,w,2.901,d,cladding,finish.siding)
      stationHip(m)
      serviceDoor(m,-2.736,15.988,white)
      for(const x of [.128,2.961])windowBay(m,x,15.988,1.281,.96,1.287)
      m.place(shift(b,-7.812,-4.169,-turn))
      for(const x of [-5.2,-2.46,3.821])windowBay(m,x,0,1.19,.867,1.45)
      serviceDoor(m,1.798,0,white,true)
      m.place(shift(b,-11.344,1.274,Math.PI))
      windowBay(m,-.284,0,1.365,.881,1.333,2)
      serviceDoor(m,2.219,0,white,true)
    }else{
      for(const z of [-8.723,-5.224,-1.424,3.13,6.924,11.863]){
        const y=Math.min(6.468,8.789+.491*z,11.024-.495*z)
        m.box(-1.171,y-.216,z,.213,.447,.222,iron)
      }
      m.box(1.321,4.611,-1.83,.133,1.193,.139,white)
    }
  },
  plan({area,walk}){
    area(-15.89,-7.471,15.447,19.628,.01,0x74706c,surface.old,-.019)
    area(-4.13,-14.503,18.615,6.12,0,0x74706c,surface.old,-.017)
    walk(-8.632,-4.332,1.711,17.965)
  }
})

// The hipped two-story connector shares a wall with the white truck bays.
// Both outlines are local to the west wing's own survey anchor.
const highWing=[-3.864,2.296,15.973,11.444]
const returnWall=[-13.918,-6.354,4.706,24.688]
const wing=parcel('111a-west',{
  turns:.022/turn,type:'civic',height:9.056,open:true,roofColor:slate,footprints:[highWing,returnWall],
  collide(solid){solid(...highWing);solid(...returnWall)},
  draw(m,b,near){
    m.place(b)
    if(near)return
    m.box(highWing[0],-.03,highWing[1],highWing[2],6.044,highWing[3],cladding,finish.siding)
    hip(m,-3.864,2.296,16.626,12.136,6.092,2.964,slate,finish.hip,white,finish.hipEnd)
    m.box(returnWall[0],-.04,returnWall[1],returnWall[2],6.546,returnWall[3],0xe3e2dc)
    m.box(-13.771,6.481,-6.354,4.661,.136,24.753,0xe8e7df,0,3)
    serviceDoor(m,-5.112,8.033,white,true)
    for(const x of [-9.377,-2.217,1.025])windowBay(m,x,8.044,1.472,.968,1.27,2)
    m.place(shift(b,0,-3.433,Math.PI))
    for(const x of [.64,3.442,6.244,9.046]){
      windowBay(m,x,0,1.237,.942,1.302)
      windowBay(m,x,0,1.237,3.776,1.344)
    }
  }
})

// This frame is visible only in the September 2024 panorama. Its position
// is estimated relative to the station. Leave the doorways and trusses open.
const wood=0xb88651,lightWood=0xe3b881,steelRoof=0x9d9fa0
const piers=[-13.144,-7.788,-2.648,2.648,7.788,13.144]
const frame=parcel('111b',{
  type:'industrial',source:'September 2024 street survey',open:true,height:8,roofColor:steelRoof,
  plan({area}){area(0,5.9,28.244,12.639,0,0x857c72,surface.gravel,-.019)},
  collide(solid){
    solid(0,-5.53,26.481,.169)
    for(const x of [-13.14,13.14])solid(x,0,.164,11.223)
    for(const x of piers)solid(x,5.498,.368,.236)
  },
  draw(m,b,near){
    m.place(b)
    const {rod}=sculpture(m,0,0)
    if(!near){
      m.box(0,-.021,0,26.749,.124,11.561,0xa39a89,concrete,concrete)
      for(const side of [-1,1]){
        m.place(shift(b,0,0,side>0?0:Math.PI))
        shedRoof(m,-13.753,13.753,5.995,0,5.179,7.957,metal,steelRoof,0x989592)
        m.box(0,4.911,5.511,26.547,.196,.179,wood)
        for(const x of piers)m.box(x,.046,5.503,.271,4.879,.183,lightWood)
        for(let j=0;j<4;j++)m.box(13.147,1.144+j*1.167,0,.103,.087,11.142,lightWood)
        for(const x of piers)rod([x,4.946,5.569],[x,7.859,0],.115,.105,wood,4)
      }
      m.place(b)
      m.box(0,7.926,0,27.51,.076,.23,steelRoof)
      for(let j=0;j<5;j++)m.box(0,.297+j*1.115,-5.532,26.36,.108,.127,wood)
      for(let j=0;j<24;j++)m.box(-12.62+j*1.095,0,-5.469,.084,4.968,.129,lightWood)
    }else{
      rod([-2.569,.129,-5.409],[2.567,4.838,-5.407],.078,.078,wood,4)
      for(const s of [-1,1]){
        for(let j=0;j<=16;j++){
          const z=-5.5+j*.688,h=7.739-.513*Math.abs(z)
          m.box(s*13.157,.109,z,.129,h,.074,wood)
        }
        for(const x of piers){
          m.box(x+s*.164,.058,5.506,.085,4.938,.129,wood)
          m.box(x,4.731,0,.15,.166,11.063,lightWood)
          rod([x,4.775,s*3.38],[x,7.667,0],.087,.082,lightWood,4)
        }
        rod([s*13.135,.151,-3.611],[s*13.135,4.853,1.995],.081,.081,wood,4)
      }
    }
  }
})

const blue=0x234993,red=0xb64635
const partitions=[-8.826,-2.946,2.946,8.826]
// The taller blue gable is detached. The three wash lanes run across it,
// perpendicular to the service bays on the AutoZone side of the lot.
const wash=parcel(117,{
  type:'garage',open:true,height:7.55,roofColor:blue,
  plan({area}){
    area(-.362,-.966,34.261,26.519,0,0xb5b1a4,surface.stone,-.005)
    area(-16.711,-.258,9.384,44.702,0,0xbeb9ab,surface.stone,-.0155)
    area(15.622,3.249,10.628,38.834,0,0x77726e,surface.old,-.019)
  },
  collide(solid){
    for(const s of [-1,1]){
      solid(0,s*9.636,15.656,1.765)
      solid(0,s*2.946,15.631,.235)
    }
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const z of partitions){
        const end=Math.abs(z)>8,d=end?1.753:.244,v=end?z+Math.sign(z)*.774:z
        m.box(0,-.042,v,15.637,1.424,d,blue)
        m.box(0,1.382,v,15.637,2.278,d,white,63)
        m.box(0,3.66,v,15.637,.235,d,red)
        m.box(0,3.895,v,15.637,.282,d,white)
        m.box(0,3.978,z,.148,3.44-.317*Math.abs(z),.232,white)
        m.box(0,.012,z,15.72,.119,.515,0x8e8982,concrete)
      }
      m.place(shift(b,0,0,turn))
      // Carry the white triangles above the openings on a lintel.
      gable(m,0,0,21.265,16.123,4.061,3.368,blue,white,blue,metal,metal)
      for(const z of [-7.814,7.814]){
        m.box(0,3.829,z,20.912,.27,.176,white)
        m.box(0,3.641,z,20.932,.193,.19,red)
      }
      return
    }
    for(const s of [-1,1]){
      m.place(shift(b,0,s*10.528,s>0?0:Math.PI))
      serviceDoor(m,4.604,0,blue)
      panel(m,-6.61,2.623,.032,.62,.601,5)
    }
    m.place(b)
    for(const z of [-5.886,0,5.886]){
      m.box(0,3.502,z,.269,.143,5.663,steelRoof)
      m.box(0,3.426,z+.927,.071,.072,3.729,iron)
      m.box(.274,.748,z+2.731,.719,.872,.209,0x878484)
      m.box(.274,1.11,z+2.597,.462,.363,.064,iron)
      m.box(0,1.272,z+2.619,.029,2.185,.03,iron)
      m.box(0,.003,z,.456,.026,4.321,iron,5,5)
    }
  }
})

export const station=[rear,wing,frame,wash]
