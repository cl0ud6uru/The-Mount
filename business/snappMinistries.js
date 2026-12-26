// Snapp Street. The survey polygon includes the covered loading area.
// Keep the east bay open. Elevations and door locations are estimates.
import {shift,turn,hip,courses,panes,entrance,board,white,shrub,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {ministryLot} from './ministryLot.js'

const trim=0xece6da,bronze=0x354944,brick=0xb6775b
const sign={text:'MOUNT WASHINGTON',sub:'COMMUNITY MINISTRIES',paper:'#fffbf0',ink:'#23483b',border:'#ae9666'}
const columns=[-.62,-6.82]
const walls=[
  // Midpoint, orientation, span, window stations and optional doorway.
  [-7.88,9.68,0,9.46,[-3.14,3.14]],
  [-3.15,4.7,turn,9.96,[-2.68,.02,2.68]],
  [1.15,-.28,0,8.6,[-2.64,2.91],.35],
  [5.45,-4.98,turn,9.4,[-2.85,3.13],-.09],
  [-3.58,-9.68,2*turn,18.06,[-6.92,-3.6,3.6,6.92],0],
  [-12.61,0,-turn,19.36,[-7.4,-3.68,0,3.68,7.4]]
]
function wing(m,b,near){
  for(const [x,z,a,w,windows,door] of walls){
    m.place(shift(b,x,z,a))
    if(!near){
      courses(m,0,-.04,0,w,2.91,brick,finish.brick,2.68)
      m.box(0,.03,.008,w,.185,.057,0xb9ae97,concrete)
      m.box(0,2.638,.04,w,.146,.15,trim)
      if(door!=null)entrance(m,door,.02,.059,1.95,2.24,bronze)
    }
    for(const u of windows){
      if(near){
        m.box(u,.75,.122,1.62,.105,.206,0xc9b997)
        m.box(u,2.255,.041,1.57,.209,.111,0xd89f7c,finish.soldier)
        m.box(u,1.56,.129,1.32,.048,.035,trim)
      }else panes(m,u,.85,.054,1.46,1.4,2,trim)
    }
    if(near&&door!=null){
      for(const s of [-1,1]){
        m.box(door+s*1.26,1.71,.115,.148,.307,.153,0xffedbe)
        m.box(door+s*1.26,2.017,.115,.204,.074,.204,bronze)
      }
      m.sign(door,2.447,.055,.74,.277,{text:'275',paper:'#23483b'})
    }
  }
}
export const snappMinistries=[{
  x:133.79,z:2.63,angle:-.5786,open:true,plan:ministryLot,
  draw(m,b,near){
    wing(m,b,near)
    m.place(b)
    if(!near){
      // Two intersecting hips follow the main L. The narrow drive canopy
      // has a lower ridge and a separate fascia along the outside edge.
      m.place(shift(b,-7.88,0,turn))
      hip(m,0,0,20.06,10.16,2.927,1.223,b.roofColor,finish.hip,white,finish.hipEnd)
      m.place(b)
      hip(m,-2.72,-4.98,17.16,10.02,2.92,1.21,b.roofColor,finish.hip,white,finish.hipEnd)
      hip(m,8.56,-3.75,9.09,7.46,2.825,.983,b.roofColor,finish.hip,white,finish.hipEnd)
      board(m,-7.88,1.64,9.83,5.04,1.556,sign,bronze)
      for(const z of columns)m.box(12.27,0,z,.236,2.74,.236,trim)
      m.box(12.27,2.431,-3.72,.274,.26,6.7,trim)
    }else{
      for(let i=0;i<8;i++)shrub(m,-11.78+i*1.11,10.28,.49,.62+(i%3)*.056)
      for(const z of columns){
        m.box(12.27,.018,z,.436,.535,.436,0xcbad8a,finish.pier)
        m.box(12.27,.55,z,.467,.094,.467,trim)
        m.box(12.27,2.271,z,.336,.175,.336,trim)
      }
      for(const x of [-11.76,-4])m.box(x,.114,9.724,.118,2.658,.114,white)
      for(const x of [-10.81,-5.07])m.box(x,2.536,9.866,.346,.122,.337,bronze)
      m.box(-1.55,3.776,-4.95,.646,.782,.739,brick,finish.brick)
      m.box(-1.55,4.55,-4.95,.78,.123,.81,0x696254)
    }
  },
  collide(solid){
    solid(-7.88,0,9.46,19.36)
    solid(1.15,-4.98,8.6,9.4)
    for(const z of columns)solid(12.27,z,.45,.45)
  }
}]
