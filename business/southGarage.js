// Surveyed hip roof and the smaller brown metal roof beside the drive.
// Elevations, doors and the open timber frame are estimates from above.
import {hip,gable,shift,turn,shingle,metal,concrete,panel} from './kit.js'

const trim=0xe5e1d8,taupe=0xb6ac9c,umber=0x76503c,ash=0x555454
const uprights=[-10.26,-4.15],ends=[-2.72,4.55],doors=[-1.73,1.73]

function envelope(m,b){
  m.box(0,-.043,0,7.7,.256,8.8,0xa8a194,concrete)
  m.box(0,.213,0,7.7,2.345,8.8,taupe,16)
  m.place(shift(b,0,0,turn))
  hip(m,0,0,9.16,8.08,2.72,.71,0x919a96,shingle,trim)
  m.place(b)
  for(const x of doors){
    m.box(x,.014,4.429,3.19,2.363,.088,trim)
    panel(m,x,.031,4.478,3.002,2.249,0,ash)
    panel(m,x,.056,4.483,2.948,2.197,0,0xe3ded2)
  }
  // Keep the open shelter driveable between the corner posts.
  for(const x of uprights){
    for(const z of ends)m.box(x,-.035,z,.164,2.394,.164,umber)
    m.box(x,2.188,.91,.178,.178,7.681,0x875d45,0,0,true)
  }
  for(const z of ends)m.box(-7.205,2.222,z,6.114,.164,.137,umber,0,0,true)
  m.box(-3.966,2.304,.91,.266,.114,7.61,umber,0,0,true)
  gable(m,-7.22,.91,6.62,7.82,2.345,.68,0xa7755d,0xa38169,0x664c3d,0,metal)
}

function detail(m,b){
  for(const x of doors){
    for(let i=1;i<4;i++)panel(m,x,.041+.549*i,4.49,2.942,.021,0,0x978f84)
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const u=x+(i-1.5)*.723,y=.128+j*.549
      panel(m,u,y,4.492,.639,.39,0,0xbdb6a9)
      panel(m,u,y+.018,4.499,.6,.343,0,0xd7d1c4)
    }
    m.box(x,.509,4.525,.211,.043,.057,ash,0,0,true)
  }
  for(const s of [-1,1]){
    m.box(s*3.804,.104,4.391,.125,2.455,.144,trim)
    m.box(s*3.961,2.587,0,.173,.095,9.186,0xc0b9ac,0,0,true)
    m.box(s*3.906,.04,-4.324,.086,2.553,.088,trim)
  }
  for(const z of [-.731,.477]){
    m.box(.19,3.326,z,.32,.082,.319,ash)
    m.box(.19,3.401,z,.202,.123,.201,0x4e5052)
    m.box(.19,3.519,z,.26,.052,.262,0x666769)
  }
  // Narrow ridge flashing and exposed cross ties beneath the metal panels.
  m.box(-7.22,3.127,.91,.172,.053,7.834,0x7d5746)
  for(const z of [-.45,2.27])m.box(-7.205,2.265,z,6.112,.115,.096,umber,0,0,true)
  for(const x of uprights)for(const z of ends)
    m.box(x,-.033,z,.244,.263,.244,0xa8a095,concrete)
  m.place(shift(b,-3.85,.74,-turn))
  m.box(0,.042,.026,1.106,2.139,.094,trim)
  panel(m,0,.083,.08,.961,2.014,0,0x776a5b)
  m.box(.373,.965,.102,.089,.081,.064,ash)
  m.place(b)
}

export const southGarage={
  x:488.51,z:353.95,angle:-.59938,rotation:Math.PI,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)detail(m,b)
    else envelope(m,b)
  },
  collide(solid){
    solid(0,0,7.7,8.8)
    for(const x of doors)solid(x,4.454,3.19,.108)
    for(const x of uprights)for(const z of ends)solid(x,z,.244,.244)
  }
}
