import {shift,white,panel,board} from '../kit.js'
import {surface} from '../../pavement.js'
import {parcel} from './survey.js'
import {hall,windowBay,serviceDoor} from './architecture.js'

const red=0xb53931,edge=0x963a33,pale=0xe1deda,gray=0xb6b4ae,fence=0x343337
// Local X runs south along each aisle. Columns give center, size, eaves,
// then the number of bays on the forward and reverse elevations.
const rear=[[-21.36,-1.82,18.48,7.95,2.64,6,0],[-3.13,1.32,19.05,8.85,2.82,6,0],
  [18.49,3.76,24.18,4.03,2.55,8,0],[36.49,4.02,11.72,3.04,2.28,4,0]]
const middle=[[-20.21,-1.16,14.41,8.85,2.91,5,5],[-1.49,-.04,23,8.89,3.15,8,8],
  [18.74,.754,17.47,8.91,2.82,7,7]]
const verge=[[0,0,35.17,4.67,2.61,0,12]]
const last=[[-5.48,0,18.3,4.5,2.51,6,0],[9.15,0,10.96,4.47,2.47,7,0]]

function buildings(m,b,rows,near){
  for(const [x,z,w,d,h,front,back] of rows){
    if(!near)hall(m,b,x,z,w,d,h,d*.061,{wall:gray,roof:pale,shape:'side',trim:edge})
    for(const s of [1,-1]){
      const f=shift(b,x,z,s===1?0:Math.PI)
      m.place(f)
      const n=s===1?front:back,p=w/n,v=d/2
      if(!near)m.box(0,h-.104,v+.088,w+.186,.154,.173,edge)
      for(let i=0;i<n;i++){
        const u=p*(i+.5-n/2),width=p-.372,height=h-.28
        if(near){
          m.box(u+width*.381,.823,v+.086,.133,.073,.096,0x9a9185)
          panel(m,u,height+.051,v+.034,.201,.118,0,white)
          m.box(u,.039,v+.08,width,.067,.074,0x6b4943)
        }else{
          panel(m,u,.027,v+.031,width+.142,height+.081,0,0x684541)
          panel(m,u,.048,v+.047,width,height,58,0xf15343)
        }
      }
    }
  }
  m.place(b)
}

// The broken step at the rear is real. Leave the turn past the end of
// the west row open. The gate is parked along the fence beside the office.
function run(id,rows,options={}){
  return parcel(id,{type:'industrial',height:Math.max(...rows.map(r=>r[4]+r[3]*.061+.13)),
    roofColor:pale,open:true,footprints:rows.map(row=>row.slice(0,4)),
    collide(solid){
      for(const [x,z,w,d] of rows)solid(x,z,w,d)
    },
    draw(m,b,near){buildings(m,b,rows,near)},...options})
}
const main=run(18,middle,{
  plan({area,patch}){
    area(-.8,.1,82.15,20.39,0,0x83817e,surface.old,-.015)
    area(24.36,8.44,35.47,7.18,-.018,0x787674,surface.old,-.019)
    patch([[-41.86,17.43],[6.26,15.42],[6.18,9.21],[-41.9,10.03]],-.011,0x8e8984,surface.old)
    patch([[-52.65,15.23],[-41.76,17.53],[-41.76,-15.73],[-51.73,-15.28]],-.01,0xaca298,surface.gravel)
    area(-35,-10.4,19.3,4.77,0,0x9b9993)
    area(41.36,1.56,4.93,18.21,0,0x9c9993)
  },
  collide(solid){
    for(const [x,z,w,d] of middle)solid(x,z,w,d)
    solid(-12.96,15.46,36.47,.14)
  },
  draw(m,b,near){
    buildings(m,b,middle,near)
    for(let j=0;j<=13;j++)m.box(-31.19+j*2.8,0,15.46,.099,1.89,.102,fence)
    if(near){
      for(const y of [.216,1.77])m.box(-12.96,y,15.46,36.47,.085,.078,fence)
      for(let j=0;j<55;j++)m.box(-31+.171*j,.23,15.418,.034,1.5,.04,fence)
      for(const x of [-31.1,-26.49,-21.74])m.box(x,.14,15.42,.138,1.719,.162,fence)
    }
  }
})
const office=parcel('017a',{
  name:'Storage4MtWashington',type:'shop',height:4.63,roofColor:pale,
  outline:[0,.83,12.15,7.38],open:true,
  collide(solid){solid(0,.83,12.15,7.38)},
  plan({walk,area}){
    walk(.06,5.14,12.56,1.25)
    area(.31,8.65,12.71,5.92,0,0xaaa599,surface.old)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,.83,12.15,7.38,3.72,.82,{shape:'side',wall:0x93918d,trim:edge,roof:pale})
      for(const u of [-1.74,.44,2.43])windowBay(m,u,4.52,1.34,1.08,.89,1,0x5e5b58)
      serviceDoor(m,4.57,4.52,0x605c57,true)
      board(m,-4.01,1.82,4.64,2.42,2.38,
        {text:'SELF STORAGE',sub:'OFFICE',ink:'#fff',border:'#dee2dd',paper:'#37414c'},fence)
      m.box(0,3.62,4.751,12.49,.144,.277,edge)
      for(const x of [-5.96,5.96])m.box(x,.02,4.66,.165,3.69,.15,edge)
    }else{
      for(const x of [-5.84,5.84])m.box(x,.053,5.29,.18,1.12,.18,red)
      m.box(4.56,.04,5.13,1.13,.038,.641,fence)
      m.box(4.58,2.63,4.66,.45,.124,.29,fence)
    }
  }
})

export const storage=[run(17,rear),office,main,run(19,verge),
  run(21,last,{plan({area}){area(0,6.41,31.4,9.03,0,0xb6afa1,surface.gravel)}})]
