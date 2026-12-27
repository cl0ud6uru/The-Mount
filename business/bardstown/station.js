import {shift,turn,white,metal,iron,concrete,gable,shedRoof,panel} from '../kit.js'
import {finish} from '../village/finishes.js'
import {garage,windowBay,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

// March obliques show two connected hip roofs extending east and then
// south from the station. They are set back from the apparatus room.
const annexe={type:'civic',shape:'hip',skin:finish.siding,cover:finish.shingle,wall:0xd6d3c9,
  trim:white,roof:0x606267,eave:2.855,rise:2.018}
const rear=garage('111a',{
  ...annexe,entry:[-2.736,white],windows:[[.128,1.281,.96,1.287],[2.961,1.26,.96,1.287]],
  extra(m,b,near){
    if(near)return
    m.place(shift(b,-7.82,-4.169,-turn))
    for(const x of [-5.2,-2.46,5.182])windowBay(m,x,0,1.19,.867,1.45)
    serviceDoor(m,1.798,0,white,true)
  },
  plan({area,walk}){
    area(-15.89,-7.471,15.447,19.628,.01,0x74706c,surface.old,-.019)
    walk(-8.632,-4.332,1.711,17.965)
  }
})
const wing=garage('111a-west',{...annexe,entry:[-5.112,white,true],
  windows:[[-2,1.736,.968,1.27,2],[6.651,1.084,1.064,1.161]]})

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
        for(const s of [-1,1])m.box(0,.012,z+s*.058,15.72,.119,.399,0x8e8982,concrete)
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
