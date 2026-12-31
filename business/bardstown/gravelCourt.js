import {turn,shift,white,metal,concrete,awning,shingle,gable,rail,panel,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,door,sash,stoop,bay,hall} from './architecture.js'
import {parcel,vacant} from './survey.js'

// Timber stairs climb the two facing walls of the gravel court. Use the
// side of the house as the origin so the steps and the landing meet.
function stairs(m,b,x,z,side,height,run,near){
  const wood=0x916746,d=1.37,deck=2.774
  const f=shift(b,x,z,side*turn)
  m.place(f)
  if(!near){
    m.box(0,height-.16,d/2,deck,.16,d,wood,72,72,true)
    for(const u of [-1.299,1.299])m.box(u,.022,d-.082,.143,height+.867,.13,wood)
    m.box(0,height+.798,d-.082,deck,.11,.107,wood)
    const n=Math.ceil(height/.186)
    for(let j=0;j<n;j++){
      m.box(1.387*side+side*(j+.5)*run/n,height*(1-(j+1)/n),d/2,run/n,height/n,d-.07,wood,72,72,true)
    }
    for(const v of [.095,d-.072]){
      for(let j=0;j<=3;j++){
        const y=height*(1-j/3)
        m.box(side*(1.374+run*j/3),y,v,.095,.933,.096,wood)
      }
      const a=1.353*side,r=a+run*side
      for(const y of [-.078,.791]){
        const p=[a,height+y,v],q=[r,y,v],u=[r,y+.132,v],t=[a,height+y+.132,v]
        m.face(p,q,u,t,0,wood)
        m.face(t,u,q,p,0,wood)
        const cap=[t,u,[r,y+.132,v-.092],[a,height+y+.132,v-.092]]
        if(side<0)cap.reverse()
        m.face(...cap,0,wood)
      }
    }
  }else{
    rail(m,0,height,d-.072,deck-.123,.843,wood,.162)
    m.place(shift(f,-side*1.311,d/2,turn))
    rail(m,0,height,0,d,.839,wood,.157)
  }
}
// The trees hide a one-story addition behind the two-story house.
// Keep its low roof below the upper window and the exterior stair landing.
const backRoom=[-.804,-5.936,8.651,3.957]
const shaded=home(92,{
  type:'apartments',wall:'#d4c1a2',door:'#654b36',roof:'#73594a',trim:'#ede3d3',
  blocks:[[-.777,.984,8.984,9.881,5.271,2.018,'side']],
  windows:[sash(-3.477,5.926,1.281,1.244,.899,2),sash(1.591,5.926,1.556,1.223,.89,2),
    sash(-3.417,5.926,1.048,1.233,3.688),sash(-.532,5.926,.963,1.227,3.682),sash(1.901,5.926,1.625,1.249,3.691,2),
    sash(-5.269,3.882,.976,1.097,3.642,1,'plain',-1),sash(-5.135,-4.87,1.076,1.181,.877,1,'blind',-1)],
  doors:[door(-.702,5.926,.257,'glass'),door(-5.269,.126,2.811,'plain',1.019,2.07,-1)],
  porches:[stoop(-.56,5.926,6.617,2.314,.259,2.531,.664,'shed',3)],
  trees:[[-3.342,16.128,6.319,0],[3.575,15.983,7.33,0],[8.981,13.646,7.241,0],[-1.886,9.476,7.488,0]],
  shrubs:[[2.179,8.719,.819,.923],[3.106,8.376,.656,.914],[-2.207,8.627,.859,1.142]],
  extra:{
    footprints:[backRoom],
    collide(solid){
      solid(...backRoom)
      solid(-6.004,-2.013,1.485,7.036)
    },
    draw(m,b,near){
      if(!near){
        m.place(b)
        m.box(backRoom[0],-.04,backRoom[1],backRoom[2],2.356,backRoom[3],0xd4c1a2,finish.siding)
        for(const x of [-5.1295,3.5215]){
          const top=[[x,2.316,-3.9575],[x,2.316,-7.9145],[x,2.323,-7.9145],[x,3.231,-3.9575]]
          m.face(...(x<0?top.reverse():top),finish.siding,0xd4c1a2)
        }
        shedRoof(m,-5.334,3.774,-3.92,-8.155,3.309,2.335,finish.shingle,0x896e5d,white)
        m.box(-.805,2.282,-7.926,8.809,.077,.113,white)
      }
      stairs(m,b,-5.269,.126,-1,2.811,4.276,near)
    }
  }
})
const greenRow=home(95,{
  type:'apartments',wall:'#e8daba',roof:'#275c46',metal:true,trim:'#e3d9c5',door:'#4e382f',
  blocks:[[0,0,15.449,10.083,2.452,1.713,'side']],
  windows:[-6.738,-3.653,2.851,6.717].map(x=>sash(x,5.041,1.15,1.297,.848,1,'plain')),
  doors:[-5.135,-.748,4.897].map(x=>door(x,5.041,.067,'glass')),
  extra:{
    plan({area,row}){
      area(1.752,13.218,22.376,16.271,.018,0xa49b8d,surface.gravel)
      row(.663,9.386,5,0,[0,4])
    },
    collide(){},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const x of [-5.135,-.748,4.897])m.box(x,0,5.366,1.162,.061,.632,0xbab2a7,concrete)
    }
  }
})
const twoStory=home(96,{
  type:'apartments',skin:'stucco',wall:'#c9aa92',shutter:'#30413a',trim:'#f3eee6',roof:'#585352',
  blocks:[[0,0,10.473,18.33,5.249,.816,'flat']],
  windows:[sash(-2.738,9.165,1.878,1.392,.788,1,'shutters blind'),sash(2.755,9.165,1.91,1.402,.79,2,'shutters grid'),
    ...[-3.03,0,3.03].map(x=>sash(x,9.165,1.918,1.148,3.725,2,'shutters')),
    ...[-6.632,-2.354,3.095,6.218].flatMap(z=>[sash(-5.236,z,.766,1.238,.871,1,'plain',-1),sash(-5.236,z,.807,1.247,3.706,1,'plain',-1)]),
    sash(5.236,7.137,1.578,1.428,3.442,2,'shutters',1),sash(5.236,6.942,1.156,1.351,.779,1,'plain',1)],
  doors:[door(0,9.165,.062),door(5.236,3.171,2.712,'plain',1.076,2.017,1),door(5.236,2.607,.089,'glass',1.071,2.047,1)],
  extra:{
    plan({area}){area(10.295,.521,9.194,43.024,-.047,0xa89e8d,surface.gravel,-.005);area(.174,15.598,15.727,12.795,.091,0x968c7f,surface.gravel)},
    collide(solid){solid(5.943,1.058,1.421,7.018)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.place(shift(b,0,7.376,turn))
        gable(m,0,0,4.131,10.932,5.243,.892,0x6d6760,white,white,finish.siding,shingle)
        m.place(b)
        awning(m,0,2.382,9.17,1.586,.997,.49,0xdbd6ca,.086)
        m.box(0,.011,9.627,1.608,.053,.966,0xc3b9ab,concrete)
        m.place(shift(b,5.239,.024,turn))
        shedRoof(m,-5.94,6.294,1.724,-.027,5.097,5.312,1,0x61605f,white)
      }
      stairs(m,b,5.236,3.171,1,2.712,4.23,near)
    }
  }
})
const tiny=garage(98,{
  shape:'side',wall:0x9f9c86,eave:2.516,rise:1.222,roof:0x2d5f47,entry:[-.32,0x72755a]
})
const lawn=vacant(99,({tree})=>{
  tree(.716,12.34,6.294,0)
  tree(4.475,-15.816,10.664,0)
  tree(-.317,-14.132,9.371,0)
})
const rust=parcel(101,{
  type:'garage',height:6.084,roofColor:0x9d604c,
  plan({area}){area(-1.448,13.034,15.714,7.829,0,0xa79880,surface.gravel)},
  draw(m,b,near){
    if(near)return
    const wall=0xccc1a6,roof=0x9d604c
    hall(m,b,-1.467,.021,11.815,18.529,3.641,2.448,{wall,roof})
    hall(m,b,5.823,-7.303,3.109,3.958,2.801,1.156,{wall,roof,shape:'side'})
    m.place(b)
    bay(m,-2.589,9.29,6.774,2.9,0xe8e0ca)
    panel(m,2.694,.014,9.325,3.117,2.977,0,0x292427)
  }
})
const rearGarage=garage('103a',{
  turns:1,type:'garage',wall:0xe7daca,roof:0xb3a186,trim:white,eave:2.734,rise:1.198,
  windows:[[-1.09,2.004,.967,1.135,2]],entry:[1.667,white,true],
  extra(m,b,near){
    if(near)return
    for(const x of [-2.605,1.668])for(let j=0;j<3;j++){
      const v=-4.23+j*3.622+x*.264
      const a=u=>[u,2.883+1.198*(1-Math.abs(u)/3.781),v]
      const p=a(x-.521),q=a(x+.439)
      m.face(p,q,[...q.slice(0,2),v-1.13],[...p.slice(0,2),v-1.13],metal,0x9b6c4a)
    }
  }
})
const stone=home(104,{
  skin:'stone',wall:'#d2bea5',trim:'#f4e9d9',roof:'#837b71',shutter:'#392d29',door:'#583a24',
  blocks:[[0,-1.672,23.035,9.168,3.052,2.793,'side'],[7.191,3.141,8.632,6.161,3.04,2.51,'gable']],
  chimneys:[[-8.327,-1.608,.798,.933,5.937]],
  doors:[door(-.417,2.913,.271,'glass')],
  windows:[sash(-8.388,2.913,1.992,1.569,.941,2,'shutters'),sash(-3.335,2.913,2.385,1.681,.791,3,'grid'),
    sash(7.298,6.221,2.535,1.789,.817,3,'shutters'),sash(11.505,1.327,1.273,1.678,.862,1,'grid',1)],
  porches:[stoop(-1.591,2.913,8.921,3.292,.264,2.934,.57,'shed',4)],
  walk:[[-.399,6.167],[-.413,8.021],[9.881,8.041],[15.644,5.625]],
  drive:[[14.225,-9.315,5.143],[14.986,3.93,5.413],[19.521,11.955,4.452],[20.728,24.24,4.953]],paving:'gravel',
  trees:[[-11.701,9.325,8.381,0],[-14.679,5.802,10.592,0],[5.842,17.151,7.929,0]],
  shrubs:[[-8.32,3.944,.981,1.088],[2.337,6.562,.907,.873],[9.962,7.34,.981,1.035]],
  extra:{
    collide(solid){solid(-2.871,23.948,37.362,.156,-.082)},
    draw(m,b,near){
      m.place(shift(b,-2.871,23.948,-.082))
      if(!near){
        for(let i=0;i<=14;i++)m.box(-18.648+i*2.664,.017,0,.137,.739,.173,0x8d7e68)
        m.box(0,.482,.124,37.362,.302,.114,0xa4a6a0)
      }else for(const y of [.491,.719])m.box(0,y,.18,37.352,.079,.087,0xcbcac1)
    }
  }
})
export const gravelCourt=[shaded,greenRow,twoStory,tiny,lawn,rust,vacant(102),rearGarage,stone]
