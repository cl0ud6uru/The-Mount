// The narrow gray gable shares the paved approach of the house closer
// to Old Mill. The survey supplies the footprint, height and roof color.
import {gable,glass,panel,shift,turn} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const linen=0xeeeae0,cream=0xdad4c7,slate=0x45515b,stone=0xb4aba0
const half=6.339,depth=4.064,eave=3.01,entry=-.715

function sash(m,x,near,pair=false){
  const w=pair?2.304:1.059
  if(!near){
    panel(m,x,.873,.011,w,1.425,0,linen)
    for(const side of pair?[-1,1]:[0]){
      const u=x+side*w*.246
      panel(m,u,.944,.022,pair?1.035:.923,1.284,glass)
    }
    return
  }
  m.box(x,.827,.056,w+.144,.085,.156,stone)
  m.box(x,2.268,.045,w+.092,.084,.108,linen)
  for(const side of [-1,1])m.box(x+side*(w/2-.029),.908,.033,.066,1.365,.085,linen)
  for(const side of pair?[-1,1]:[0]){
    const u=x+side*w*.246
    panel(m,u,1.631,.034,pair?1.032:.919,.593,finish.blinds,0xd8d1c3)
    panel(m,u,.945,.042,.034,1.272,0,linen)
  }
  panel(m,x,1.565,.056,w,.067,0,linen)
  if(pair)m.box(x,.907,.042,.094,1.361,.086,linen)
}

function front(m,near){
  sash(m,-4.212,near,true)
  sash(m,1.986,near)
  sash(m,4.541,near)
  if(!near){
    panel(m,entry,.207,.019,1.221,2.277,0,linen)
    panel(m,entry,.241,.028,1.04,2.153,finish.door,slate)
    panel(m,entry,1.554,.038,.703,.651,glass)
    return
  }
  for(const s of [-1,1])m.box(entry+s*.565,.224,.064,.091,2.194,.094,linen)
  m.box(entry,2.402,.084,1.326,.128,.166,linen)
  m.box(entry,.023,.328,1.756,.103,.707,stone)
  m.box(entry,.126,.177,1.563,.099,.368,0xcac4ba)
  m.box(entry+.377,1.038,.087,.066,.129,.119,0xb68a4e)
  panel(m,entry,1.858,.047,.703,.036,0,linen)
  panel(m,entry,1.554,.047,.031,.65,0,linen)
  m.box(entry-.806,1.765,.092,.168,.343,.175,slate)
  panel(m,entry-.806,1.804,.186,.134,.229,0,0xffdea1)
  winterWreath(m,entry,1.461,.094,.257)
}

function draw(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.047,0,2*half,.256,2*depth,stone)
    m.box(0,.207,0,2*half,eave-.182,2*depth,cream,finish.siding)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,2*depth+.342,2*half+.324,eave,b.height-eave-.132,b.roofColor,cream,linen,finish.gable,finish.shingle)
  }
  for(const s of [-1,1]){
    m.place(shift(b,0,s*depth,s>0?0:Math.PI))
    if(s>0)front(m,near)
    else for(const u of [-4.138,-1.39,2.906])sash(m,u,near)
    if(!near)m.box(0,eave-.112,.185,2*half+.371,.154,.119,linen)
    else for(const t of [-1,1]){
      m.box(t*(half-.06),.166,.034,.124,eave-.173,.079,linen)
      m.box(t*(half-.202),.076,.098,.081,eave-.103,.094,0xb8b2a6)
      m.box(t*(half-.202),.054,.213,.087,.105,.303,0xb8b2a6)
    }
    m.place(shift(b,s*half,0,s*turn))
    for(const u of [-1.883,1.883])sash(m,u,near)
    if(near){
      panel(m,0,3.353,.018,.865,.612,0,slate)
      for(let i=0;i<6;i++)m.box(0,3.377+.103*i,.057,.895,.043,.092,linen)
      m.box(0,3.008,.07,2*depth+.202,.124,.175,linen)
    }
  }
}

export const millLane={
  x:135.55,z:359.88,angle:1.17637,draw,
  plan({patch}){
    // Meet the existing angled rear edge of millWest's drive.
    patch([[-1.741,4.061],[.345,4.061],[.345,5.202],[-1.741,5.082]],.006,0xc6bcae,surface.stone)
  }
}
