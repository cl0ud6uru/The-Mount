import {shift,metal,white,iron,black,concrete,panel,panes,awning,board,gable} from '../kit.js'
import {type} from '../lettering.js'
import {surface} from '../../pavement.js'
import {hall,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'

const red=0x963a2e,crimson=0xac3931,ivory=0xf3efe5
function club(c,w,h){
  c.fillStyle='#eae9df'
  c.fillRect(0,0,w,h)
  c.fillStyle='#cda344'
  c.beginPath()
  c.arc(w*.47,h*.518,h*.389,0,2*Math.PI)
  c.fill()
  c.fillStyle='#34487b'
  c.beginPath()
  c.arc(w*.47,h*.518,h*.295,0,2*Math.PI)
  c.fill()
  type(c,'L',w*.47,h*.535,h*.344,h*.477,'#f2d572','bold 1em Georgia')
  type(c,'MT. WASHINGTON',w*.184,h*.457,w*.341,h*.18,'#672521')
  type(c,'LIONS CLUB',w*.827,h*.454,w*.297,h*.204,'#762820')
  type(c,'KENTUCKY',w*.811,h*.673,w*.234,h*.102,'#353661')
}
// The two old engine doors have clipped corners, a thin red reveal and
// two courses of small glass lights instead of the usual single strip.
function engineDoor(m,u,near){
  const z=5.211
  if(!near){
    for(const [r,l,tint] of [[.086,.021,0x622f26],[0,.047,0xe6e5e0]]){
      const w=1.978+r,h=4.106+r,j=.412
      panel(m,u,.058,z+l,2*w,h-j,0,tint)
      m.face([u-w,h-j,z+l+.001],[u+w,h-j,z+l+.001],[u+w-j,h+.053,z+l+.001],[u-w+j,h+.053,z+l+.001],0,tint)
    }
    for(let i=0;i<7;i++)for(const y of [1.191,1.807])panel(m,u+(i-3)*.532,y,z+.066,.414,.332,71)
  }else{
    for(let j=1;j<7;j++)m.box(u,j*.586,z+.073,3.914,.019,.018,0xb6b5af)
    m.box(u,.012,z+.292,4.033,.033,.589,0xb9b09e,concrete,concrete)
    m.box(u,.648,z+.098,.306,.043,.077,iron)
    m.box(u,4.685,z+.193,.714,.149,.318,white)
  }
}
const rampX=6.413
function entranceRamp(m,b,near){
  m.place(shift(b,rampX,5.22))
  const run=4.681,w=1.257
  if(!near){
    m.face([-w,.059,run],[w,.059,run],[w,.365,0],[-w,.365,0],concrete,0xccc4b5)
    for(const s of [-1,1]){
      const x=s*w
      for(const z of [.063,run*.51,run-.057])m.box(x,.008,z,.134,2.453,.142,ivory)
      m.box(x,.948,run/2,.124,.108,run,ivory)
      m.box(x,.236,run/2,.123,.094,run,ivory)
    }
    m.box(0,2.298,run-.06,w*2+.231,.19,.151,white)
    gable(m,0,run/2,w*2+.671,run+.432,2.488,.544,crimson,white,white,metal,metal)
  }else{
    for(const s of [-1,1])for(let i=1;i<28;i++)m.box(w*s,.258,run*i/28,.04,.719,.046,white)
    m.box(0,2.241,4.689,.202,.108,.222,iron)
    m.box(0,2.149,4.689,.147,.103,.139,0xf0cc92,0,0,true)
  }
}

const hallSite=parcel(105,{
  name:'Mount Washington Lions Club',type:'civic',height:6.844,roofColor:crimson,
  plan({area,row,walk,patch}){
    area(.043,11.452,36.916,14.993,-.002,0x968d84)
    area(.055,-16.733,38.711,23.529,.004,0x8e8881)
    patch([[-16.316,16.65],[19.699,14.411],[17.598,22.551],[-17.491,17.912]],-.011,0x968c81,surface.old)
    row(-.763,-9.3,10,Math.PI,[0,1,2,4,6,7,8,9],2.927)
    row(3.777,-20.418,8,.003,[1,2,3,5,6],2.932)
    walk(5.568,6.047,21.572,1.538)
    for(let i=0;i<11;i++)area(-14.161+i*2.983,14.337,.094,5.091,0,0xccc8b9,surface.paint,.005)
  },
  collide(solid){
    for(const x of [rampX-1.257,rampX+1.257])solid(x,7.564,.141,4.671)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-9.082,0,14.16,10.415,5.808,1.006,{shape:'side',wall:0xeeeae6,roof:crimson,trim:red})
      hall(m,b,7.098,0,18.149,10.385,3.72,1.522,{shape:'side',wall:0xf0ece7,roof:0xb85d43,trim:0xede2d6})
      for(const s of [-1,1]){
        m.place(shift(b,0,0,s>0?0:Math.PI))
        m.box(0,.004,5.222,32.36,1.068,.051,red,metal)
      }
      m.place(b)
      board(m,-4.282,3.401,5.376,3.147,1.284,club,0xbdb6ad)
      panes(m,-5.017,.692,5.311,1.983,1.57,2,white,2)
      serviceDoor(m,-2.993,5.27,white,true)
      awning(m,-3.011,2.546,5.271,1.823,.697,.288,red,.089)
      for(const x of [2.465,12.57])panes(m,x,.857,5.301,1.663,1.513,2,white,2)
      serviceDoor(m,rampX,5.301,white,true,.329,2.064)
      m.place(shift(b,0,0,Math.PI))
      for(const x of [-12.439,-.401,10.617])serviceDoor(m,x,5.272,white)
      m.place(b)
    }else{
      for(const [u,paint] of [[-6.238,0x294f78],[1.678,0xdaab23],[-1.951,0xeae5d9]]){
        m.box(u,.028,5.706,.523,1.088,.512,paint)
        panel(m,u,.818,5.976,.354,.203,0,black)
        m.box(u,1.107,5.703,.581,.073,.545,iron)
      }
      m.sign(-3.052,2.687,5.988,1.126,.194,{text:'810',ink:'#332720',paper:'#e6dbba'})
      for(const u of [1.104,12.993])m.box(u,.017,6.968,1.823,.141,.18,0xdeb34b)
    }
    for(const x of [-13.517,-8.741])engineDoor(m,x,near)
    entranceRamp(m,b,near)
  }
})
export const lions=[hallSite]
