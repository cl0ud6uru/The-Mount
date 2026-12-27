import {shift,white,panel,board,metal,chainLink,turn} from '../kit.js'
import {surface} from '../../pavement.js'
import {parcel} from './survey.js'
import {hall,windowBay,serviceDoor,bay} from './architecture.js'

const red=0xb53931,edge=0x963a33,pale=0xe1deda,gray=0xb6b4ae,fence=0x343337
// Local X runs south along each aisle. Columns give center, size, eaves,
// then the number of bays on the forward and reverse elevations.
const rear=[[-21.36,-1.82,18.48,7.95,2.64,6,0],[-3.13,1.32,19.05,8.85,2.82,6,0],
  [18.49,3.76,24.18,4.03,2.55,8,0],[36.49,4.02,11.72,3.04,2.28,4,0]]
const middle=[[-20.21,-1.16,14.41,8.85,2.91,5,5],[-1.49,-.04,23,8.89,3.15,8,8],
  [18.74,.754,17.47,8.91,2.82,7,7]]
const buff=0xcac0aa
// Looking from inside the yard. The narrow bays cluster at the roof step.
const south=[[-16.51,1.17],[-14.08,1.16],[-11.61,1.12],[-9.17,1.16],[-7.19,1.1],[-5.65,1.1],[-4.1,1.1],[-2.56,1.1]]
const north=[[-.51,1.86],[1.98,1.83],[4.48,1.86],[6.93,1.86],[9.4,1.84],[11.88,1.83],[13.87,1.11],[15.94,2.31]]
const last=[[-5.48,0,18.3,4.5,2.51,6,0],[9.15,0,10.96,4.47,2.47,7,0]]

// Profiles run from the yard to the road. Each pair is depth and roof height.
function span(m,l,r,profile,wall,roof){
  const count=Math.ceil((r-l)/4.1)
  for(let i=1;i<profile.length;i++){
    const [z,y]=profile[i-1],[v,h]=profile[i]
    for(const [x,a,b,u,t] of [[l,z,v,y,h],[r,v,z,h,y]]){
      m.face([x,-.05,a],[x,-.05,b],[x,t,b],[x,u,a],metal,wall)
      m.face([x,u,a],[x,t,b],[x,t+.094,b],[x,u+.094,a],0,edge)
    }
    for(let j=0;j<count;j++){
      const a=l+j*(r-l)/count,b=l+(j+1)*(r-l)/count
      m.face([a,h+.094,v],[b,h+.094,v],[b,y+.094,z],[a,y+.094,z],metal,roof)
      if(i===1)m.face([b,-.05,z],[a,-.05,z],[a,y,z],[b,y,z],metal,wall)
      if(i===profile.length-1)m.face([a,-.05,v],[b,-.05,v],[b,h,v],[a,h,v],metal,wall)
    }
  }
  for(const [z,y] of [profile[0],profile.at(-1)])m.box((l+r)/2,y-.025,z,r-l,.134,.085,wall)
}

function shutter(m,u,v,width,height,near){
  if(near){
    m.box(u+width*.381,.823,v+.086,.133,.073,.096,0x9a9185)
    panel(m,u,height+.051,v+.034,.201,.118,0,white)
    m.box(u,.039,v+.08,width,.067,.074,0x6b4943)
  }else{
    panel(m,u,.027,v+.031,width+.142,height+.081,0,0x684541)
    panel(m,u,.048,v+.047,width,height,58,0xf15343)
  }
}

const verge=parcel(19,{type:'industrial',height:3.34,roofColor:buff,open:true,
  footprints:[[0,0,35.17,4.67]],
  collide(solid){solid(0,0,35.17,4.67)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      span(m,-17.585,1.72,[[-2.335,3.24],[2.335,3.02]],gray,buff)
      span(m,1.72,17.585,[[-2.335,2.78],[2.335,2.43]],gray,buff)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const [x,w] of south)shutter(m,x,2.335,w,2.23,near)
    for(const [x,w] of north)shutter(m,x,2.335,w,2.52,near)
    m.place(b)
  }
})

function buildings(m,b,rows,near){
  for(const [x,z,w,d,h,front,back] of rows){
    if(!near)hall(m,b,x,z,w,d,h,d*.061,{wall:gray,roof:pale,shape:'side',trim:edge})
    for(const s of [1,-1]){
      const f=shift(b,x,z,s===1?0:Math.PI)
      m.place(f)
      const n=s===1?front:back,p=w/(n||1),v=d/2
      if(!near)m.box(0,h-.104,v+.088,w+.186,.154,.173,edge)
      for(let i=0;i<n;i++)shutter(m,p*(i+.5-n/2),v,p-.372,h-.28,near)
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
// The parked sliding leaf shares its first post with the outer return.
const rails=[[-12.96,15.46,36.47,0],[-19.25,4.71,2.94,turn],
  [-19.25,13.79,3.34,turn],[-17.16,12.12,4.18,0,1]]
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
    for(const [x,z,w,a] of rails)solid(x,z,w,.14,a)
  },
  draw(m,b,near){
    buildings(m,b,middle,near)
    for(const [x,z,w,a,first=0] of rails){
      const n=Math.ceil(w/3.36)
      if(!near){
        m.place(shift(b,x,z,a))
        for(let j=first;j<=n;j++)m.box(w*(j/n-.5),0,0,.099,1.89,.102,fence)
        for(const y of [.216,1.77])m.box(0,y,0,w,.085,.078,fence)
      }else for(const side of [0,Math.PI]){
        m.place(shift(b,x,z,a+side))
        for(let j=0;j<n;j++)m.sign(w*((j+.5)/n-.5),1.034,.003,w/n,1.586,chainLink)
      }
    }
    m.place(b)
  }
})
const office=parcel('017a',{
  name:'Storage4MtWashington',type:'shop',height:5.57,roofColor:pale,
  outline:[0,.83,12.15,7.38],open:true,
  collide(solid){solid(0,.83,12.15,7.38)},
  plan({walk,area}){
    walk(.06,5.14,12.56,1.25)
    area(.31,8.65,12.71,5.92,0,0xaaa599,surface.old)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      span(m,-6.075,6.075,[[-2.86,4.37],[-.11,5.39],[4.52,3.64]],0x93918d,pale)
      m.box(0,5.448,-.11,12.28,.119,.31,red)
      m.place(shift(b,0,0,Math.PI))
      bay(m,4.03,2.86,3.05,2.54,0xf15343)
      serviceDoor(m,-4.43,2.86,0x83817d)
      m.place(b)
      for(const u of [-1.74,.44,2.43])windowBay(m,u,4.52,1.34,1.08,.89,1,0x5e5b58)
      serviceDoor(m,4.57,4.52,0x605c57,true)
      board(m,-4.01,1.82,4.64,2.42,2.38,
        {text:'SELF STORAGE',sub:'OFFICE',ink:'#fff',border:'#dee2dd',paper:'#37414c'},fence)
      m.box(0,3.62,4.689,12.49,.144,.411,edge)
      for(const x of [-5.96,5.96])m.box(x,.02,4.66,.165,3.69,.15,edge)
    }else{
      for(const x of [-5.84,5.84])m.box(x,.053,5.29,.18,1.12,.18,red)
      m.box(4.56,.04,5.13,1.13,.038,.641,fence)
      m.box(4.58,2.63,4.66,.45,.124,.29,fence)
    }
  }
})

export const storage=[run(17,rear),office,main,verge,
  run(21,last,{plan({area}){area(0,6.41,31.4,9.03,0,0xb6afa1,surface.gravel)}})]
