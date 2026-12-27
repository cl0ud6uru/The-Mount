import {shift,turn,white,metal,concrete,gable,panel,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {bay,hall,serviceDoor,windowBay} from './architecture.js'

const silver=0xb3bbc0,grey=0x92938c,green=0x426552,oak=0x705744
// The cross hall and raised middle section open toward the truck yard.
const workshop=parcel(10,{
  type:'industrial',height:7.58,roofColor:silver,
  plan({area}){
    area(-16.1,6.4,34.92,39,0,0xb9afa1,surface.gravel)
    area(-8.1,31.96,41.7,8.42,0,0xbcb3a3,surface.gravel)
  },
  draw(m,b,near){
    if(near)return
    hall(m,b,0,-21.54,25.51,13.32,5.31,1.57,{wall:0xc9c8be,roof:silver,shape:'side'})
    hall(m,b,4.11,-7.19,17.2,15.44,5.47,2.12,{wall:0xd7d5ca,roof:0x9dabb4})
    hall(m,b,7.21,14.37,10.95,27.62,5.04,1.32,{wall:0xc6c9cc,roof:silver})
    windowBay(m,9.671,28.18,1.361,1.04,.731,2)
    windowBay(m,6.491,28.18,1.38,1.04,.731,2)
    m.place(shift(b,0,0,-turn))
    // Three open truck positions, followed by a small enclosed office.
    for(const x of [4.02,10.93,17.84])bay(m,x,-1.735,6.64,4.61,null)
    for(const x of [22.98,25.14])windowBay(m,x,-1.735,1.36,1.044,1.12,2)
    serviceDoor(m,27.056,-1.735)
    for(const x of [-11.85,-4.19])bay(m,x,4.49,5.07,4.23,white)
    serviceDoor(m,-.46,4.49)
    bay(m,-21.56,12.755,12.39,4.92,null)
  }
})
// The portable office has two elevated doors. The larger landing and
// short flight of steps are visible from the shared truck yard.
const trailer=[-2.94,-2.03,13.76,3.387,.158]
const lowWing=parcel(11,{
  turns:-1,type:'industrial',roofColor:0xb8b5ab,height:4.32,outline:trailer,
  collide(solid){
    solid(.66,.843,4.377,3.439,.158)
    solid(3.745,1.279,1.625,1.284,.158)
    solid(-5.996,.778,2.152,1.197,.158)
  },
  draw(m,b,near){
    const f=shift(b,trailer[0],trailer[1],trailer[4])
    m.place(f)
    if(!near){
      m.box(0,.101,0,13.311,.72,3.094,0x545359)
      m.box(0,.791,0,13.761,2.846,3.386,0xe6e6e1,metal)
      m.box(0,3.623,0,13.875,.157,3.598,0xbebbb6,0,3)
      for(const x of [-5.312,.062,5.371])windowBay(m,x,1.695,1.079,1.991,.698,2)
      for(const x of [-3.443,3.036])serviceDoor(m,x,1.695,0x4b5050,false,.899,2.18)
      m.box(-3.46,.747,2.292,2.152,.147,1.197,oak)
      m.box(3.103,.758,3.404,4.377,.149,3.439,oak)
      m.box(3.103,.295,5.007,4.377,.153,.119,oak)
      for(const x of [1.042,5.182])for(const z of [1.939,4.977])m.box(x,.025,z,.115,3.472,.115,oak)
      m.place(shift(f,3.103,3.366,turn))
      gable(m,0,0,3.898,4.84,3.592,.614,0x9299a0,0xbfc3c0,white,metal,metal)
      m.place(f)
      for(let j=0;j<5;j++)m.box(5.435+j*.323,.031,4.32,.333,.868-j*.178,1.284,oak)
    }else{
      const {rod}=sculpture(m,0,0)
      for(const x of [-4.34,-2.58])m.box(x,0,2.713,.086,.81,.086,oak)
      for(let j=0;j<=9;j++)m.box(1.067+j*.454,.891,4.975,.055,1.023,.055,oak)
      for(const y of [1.064,1.832]){
        m.box(3.103,y,5.002,4.392,.082,.09,oak)
        for(const z of [3.721,4.958])rod([5.21,y,z],[6.902,y-.859,z],.046,.046,oak,5)
      }
      for(const z of [3.721,4.958])m.box(6.712,.064,z,.084,1.038,.084,oak)
    }
  }
})
// Four covered delivery trucks are parked across the north wall of the
// loading shed. Local Z points out of the open bays, toward the cabs.
const trucks=[[-5.783,0xd1dbe3],[-1.84,0x9aacc2],[1.575,0x445c86],[4.71,0x566f96]]
function delivery(m,x,roof,near){
  const cab=x>4?0x344f84:0xe0e1de
  const {rod}=sculpture(m,x,0)
  for(const z of [4.28,5.59,11.808])for(const s of [-1,1]){
    if(!near)rod([s*.877,.526,z],[s*1.275,.526,z],.505,.505,0x302e2b,8)
    else rod([s*1.275,.526,z],[s*1.32,.526,z],.288,.288,0xbbbdc2,8)
  }
  if(!near){
    m.box(x,.573,7.77,2.388,.588,8.814,0x434448)
    m.box(x,1.142,6.706,2.478,1.979,6.744,0x727883,metal)
    gable(m,x,6.717,2.602,6.964,3.112,.406,roof,roof,roof,metal,metal)
    m.box(x,.852,10.918,2.419,1.023,1.533,cab)
    m.box(x,1.864,10.951,2.377,.957,1.444,0x31404b,71)
    m.box(x,2.817,10.941,2.425,.189,1.61,cab)
    m.box(x,.874,12.235,2.248,.924,1.158,cab)
    m.box(x,.509,12.783,2.432,.384,.225,0xa9acab)
    m.box(x,.952,12.838,1.221,.713,.086,0x414449,5)
    for(const s of [-1,1])m.box(x+.934*s,1.108,12.84,.373,.25,.075,0xe8dfbb)
  }else{
    for(const s of [-1,1])m.box(x+1.142*s,1.81,11.642,.083,1.01,.098,cab)
    m.box(x,1.822,11.692,.059,1.033,.084,cab)
  }
}
// On the north side of the small utility building, the tank axes run
// across the yard. Each cylinder has separate rounded heads and saddles.
const tanks=parcel(12,{
  type:'industrial',height:5.07,roofColor:0xd3d0c7,
  plan({area}){area(-2.41,7.86,30.6,39.56,0,0xaaa092,surface.gravel)},
  collide(solid){
    for(let i=0;i<5;i++)solid(0,10.05+i*4.12,14.52,3.47)
    for(const [u] of trucks)solid(-8.118,u,9.52,2.484)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(3.226,0,0,.223,4.69,15.136,0x9ba0a3,metal)
      for(const s of [-1,1])m.box(0,0,7.485*s,6.703,4.69,.182,0x92999d,metal)
      gable(m,0,0,6.977,15.442,4.701,.263,0xe1e1db,grey,white,metal,metal)
      m.box(-3.29,4.35,0,.135,.329,15.176,0x646569)
      for(const u of [-3.75,-.07,3.244])m.box(-3.274,0,u,.136,4.393,.114,0x575457)
    }
    m.place(shift(b,0,0,-turn))
    for(const [x,paint] of trucks)delivery(m,x,paint,near)
    m.place(b)
    for(let i=0;i<5;i++){
      const z=10.05+i*4.12,{rod,round}=sculpture(m,0,z)
      if(!near){
        rod([-6.45,2.09,0],[6.45,2.09,0],1.66,1.66,0xf4f5f3,10)
        for(const s of [-1,1]){
          round(s*6.39,2.09,0,1.03,1.675,1.675,0xf4f5f3,8,5)
          m.box(s*4.28,.018,z,.57,.94,2.21,0x716c64,concrete)
        }
      }else{
        m.box(1.83,3.72,z,.59,.33,.46,grey)
        rod([-7.33,1.98,0],[-7.95,1.98,0],.083,.083,grey)
        rod([-7.95,1.98,0],[-7.95,.106,0],.079,.079,grey)
      }
    }
  }
})
const shop=parcel(13,{
  type:'industrial',height:5.77,roofColor:0xa09d98,
  plan({area}){
    area(-10.84,11.26,36.17,11.68,0,0xbeb4a3,surface.gravel)
    area(-.61,-18.57,56.83,11.62,0,0xb6ada2,surface.gravel)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-11.72,-3.704,29.96,18.264,4.67,.985,{shape:'side',wall:0xd2c8b6,roof:0xa4a39c})
      hall(m,b,14.97,0,23.44,25.67,4.72,1.18,{shape:'side',wall:0xd6c9b3,roof:0x8f908d})
      bay(m,-14.35,5.428,3.776,4.018,white)
      serviceDoor(m,-2.47,5.428,white,true)
      m.place(shift(b,0,0,turn))
      bay(m,-2.886,26.69,3.42,3.273,white)
      serviceDoor(m,-.218,26.69,0x64766b)
      m.place(shift(b,0,0,Math.PI))
      for(const x of [-23.06,-17.74,-12.66,8.81,14.58])bay(m,x,12.84,3.664,3.97,white)
      for(const x of [-7.43,11.721])serviceDoor(m,x,12.84,0x747c6b)
    }else{
      m.place(shift(b,0,0,Math.PI))
      for(let j=0;j<8;j++)m.box(-24.95+j*7.19,4.258,13.02,.524,.126,.399,0x595855)
    }
  }
})

// Weathered boards under interleaved oxidized and replacement metal sheets.
function barn(id,turns,w,d,y,rise,opening,plates,z=0){
  const side=id===14
  return parcel(id,{turns,type:'industrial',height:y+rise,roofColor:plates[0],
    outline:[0,z,w,d],plan({area}){
      if(id===14){
        area(0,-13.58,38.37,11.99,0,0xbfb4a0,surface.gravel)
        area(0,12.88,37.37,10.07,0,0xc6bba6,surface.gravel)
      }
    },
    draw(m,b,near){
      if(near)return
      hall(m,b,0,z,w,d,y,rise,{wall:id===14?0x695a4e:0x77736b,trim:0x6f6559,
        shape:side?'side':'gable',roof:plates[0]})
      if(opening)bay(m,0,z+d/2,opening,y-.24,null,0,0x65594f)
      m.place(shift(b,0,z,side?turn:0))
      const span=(side?d:w)/2+.18,length=(side?w:d)+.33
      for(const s of [-1,1]){
        const n=Math.round(length/1.28)
        for(let i=0;i<n;i++){
          const tone=id===14?plates[(13*i+3*s+Math.floor(i/3)+8)%plates.length]:
            plates[s<0?1:2]
          const l=(i/n-.5)*length*s,r=((i+1)/n-.5)*length*s
          const v=(p,t)=>[s*span*(1-t),y+.146+rise*t,p]
          const t=id===14?.98:s<0?.76:.39
          m.face(v(r,0),v(l,0),v(l,t),v(r,t),metal,tone)
        }
      }
    }
  })
}
const brown=[0x743f30,0x9b664c,0xb3b6b3]
const westBarn=barn(15,2,16.2,27.72,5.59,4.01,5.41,brown)
const nearBarn=barn(16,0,18.58,15.49,4.03,3.73,4.64,[0x804935,0x9a7559,0xbabbba],-.34)
const loopBarn=barn(14,0,30.24,15.77,3.96,1.32,0,[0x9e5e41,0xaaa39a,0x9b795f,0xbead98,0xa48874,0x88533f,0x8a6554])

const container=parcel(20,{
  type:'shed',height:2.69,roofColor:0xb65c39,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(.33,.03,1.87,11.18,2.61,2.73,0xbc5c34,metal,metal)
      m.box(0,.013,-1.59,12.12,2.32,4.08,0xc5c3bc,metal)
      shedRoof(m,-6.12,6.12,.58,-3.75,2.36,2.84,metal,0xd0d1c9,white)
      for(const y of [.06,2.46])m.box(.33,y,3.239,11.21,.153,.12,0x844a31)
    }else{
      for(let i=0;i<9;i++)panel(m,-4.4+i*1.161,.19,3.247,.057,2.31,0,0x8d4c32)
      m.place(shift(b,.33,1.87,turn))
      for(const x of [-1.02,-.34,.34,1.02])m.box(x,.148,5.65,.053,2.35,.09,0xb2b2a5)
    }
  }
})
const greenGarage=parcel(22,{
  turns:2,type:'shed',height:4.69,roofColor:green,
  draw(m,b,near){
    if(near)return
    const finish={shape:'hip',wall:0xe1e3d9,roof:green}
    // Align the two wings at the rear, 2 cm inside the taller bay.
    hall(m,b,-9.39,-3.85,10.91,9.87,2.83,1.49,finish)
    hall(m,b,1.76,0,11.67,17.61,3.06,1.93,finish)
    hall(m,b,11.18,-4.02,7.34,9.53,2.84,1.5,{...finish,shape:'gable'})
    bay(m,.91,8.81,6.31,2.67,white,4)
    serviceDoor(m,5.88,8.81)
    bay(m,11.22,.745,4.91,2.27,null)
    windowBay(m,-9.27,1.09,1.71,1.02,1.28,2)
  }
})
const carport=parcel(23,{
  type:'roof',height:3.16,roofColor:green,open:true,
  collide(solid,post){for(const u of [-3.99,0,3.99])for(const v of [-1.93,1.93])post(u,v,.084)},
  draw(m,b,near){
    if(near)return
    m.place(b)
    for(const u of [-3.99,0,3.99])for(const v of [-1.93,1.93])m.box(u,0,v,.135,2.51,.135,white)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,4.41,8.62,2.47,.623,green,white,white,metal,metal)
  }
})
// Paired dormers on opposite slopes. Only the one on the front is visible
// from the road. The pale rear extension projects over the uphill drive.
const greenHouse=parcel(24,{
  type:'house',height:6.54,roofColor:green,open:true,
  collide(solid,post){
    solid(0,.66,8.44,14.85)
    solid(1.39,-8.48,5.66,3.45)
    for(const x of [-3.99,.02,3.99])post(x,10.03,.138)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,.66,8.44,14.85,3.09,3.24,{shape:'side',roof:green,skin:finish.siding,wall:white})
      hall(m,b,1.39,-8.48,5.66,3.45,2.79,.452,{shape:'side',wall:white,roof:0xbfc1ba})
      m.box(0,-.048,9.09,8.43,.387,2.18,0x86755f)
      shedRoof(m,-4.48,4.48,10.51,7.64,2.762,3.44,metal,green,white)
      for(const x of [-3.99,.02,3.99])m.box(x,.31,10.03,.159,2.45,.159,white)
      serviceDoor(m,.878,8.087,white,true,.34)
      for(const x of [-2.28,2.84])windowBay(m,x,8.087,1.81,1.03,1.41,2)
      for(const s of [-1,1]){
        m.place(shift(b,0,.66,s<0?Math.PI:0))
        m.box(0,3.322,3.88,3.85,2.26,4.91,white,finish.siding)
        gable(m,0,3.88,4.18,5.25,5.542,.84,green,white,white,finish.siding,metal)
        windowBay(m,0,6.337,1.69,3.65,1.66,2)
      }
    }else{
      for(const x of [-3.99,.02,3.99])m.box(x,.346,10.03,.34,.797,.34,0xc8c4b2)
      for(const x of [-1.89,-.64,1.32,2.81])m.box(x,.36,10.01,.104,.877,.106,oak)
      m.box(0,1.18,10.01,7.95,.095,.128,oak)
    }
  }
})

export const ranch=[workshop,lowWing,tanks,shop,loopBarn,westBarn,nearBarn,container,greenGarage,carport,greenHouse]
