import {shift,turn,white,iron,stone,metal,concrete,panes,entrance,board,hip,gable,vent,shrub} from '../kit.js'
import {finish} from '../village/finishes.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {hall,serviceDoor,windowBay} from './architecture.js'
import {surface} from '../../pavement.js'

const roof=0x55796a,cream=0xf1e8d2,trim=0x96989a,frame=0x3f3c37
// The pale roof and play yard are well behind the three green porticos.
// Keep the north side and the field beyond the fence unbuilt.
const rear=parcel(44,{
  type:'civic',height:4.89,roofColor:0xbdbbb2,
  plan({area,walk}){
    area(0,23.45,55.22,26.91,0,0xbdb6aa,surface.gravel)
    walk(0,11.24,53.02,2.11)
    area(9.25,-16.42,34.25,12.34,0,0x70817b,surface.old)
  },
  collide(solid){
    solid(9.25,-22.49,34.25,.11)
    for(const x of [-7.82,26.32])solid(x,-16.42,.12,12.24)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,52.94,20.35,3.53,1.195,{shape:'side',wall:0xded9c5,roof:0xbdbeb9,trim:roof,skin:stone})
      m.box(0,2.96,10.25,52.92,.59,.22,roof,metal)
      for(let i=0;i<14;i++){
        const x=-24.09+i*3.72
        if(i===2||i===7||i===12)serviceDoor(m,x,10.175,white,true)
        else windowBay(m,x,10.175,1.55,1.01,1.232,2)
      }
      for(const s of [-1,1]){
        m.place(shift(b,0,0,s*turn))
        serviceDoor(m,-5.77,26.47,0xe0dbc9)
        for(const u of [-1.85,2.91,7.05])windowBay(m,u,26.47,1.41,.983,1.34,2)
      }
      m.place(b)
      for(const [x,c] of [[2.05,0x536c68],[19.93,0x899c56]]){
        for(const s of [-1,1])for(const a of [-1,1])m.box(x+3.16*s,0,-17.61+2.87*a,.108,2.827,.117,iron)
        hip(m,x,-17.61,6.68,6.05,2.89,.947,c,0,c)
      }
      m.box(7.15,4.24,-3.66,6.52,.155,4.21,0x34404b,metal,71)
    }else{
      for(const x of [-23.3,-13.67,-1.54,11.44,18.82,23.89])vent(m,x,4.28,3.61,1.17,.85,.513)
      for(let i=0;i<14;i++)m.box(-7.82+34.14*i/13,0,-22.49,.081,1.66,.078,iron)
      for(const y of [.096,1.593]){
        m.box(9.25,y,-22.49,34.21,.068,.075,iron)
        for(const x of [-7.82,26.32])m.box(x,y,-16.42,.085,.067,12.22,iron)
      }
    }
  }
})

const bays=[[-19.39,7.25,6.31,2.68],[.37,13.04,7.61,3.76],[19.85,7.27,5.49,2.56]]
const storeFront=3.46
// Keep the standing seams straight where a long trapezoid becomes a hip.
// A single stretched metal tile would bend every rib at the diagonal.
function foldedRoof(m,b,near){
  const f=shift(b,0,-1.97)
  if(!near)hip(m,0,-1.97,56.35,12.11,3.49,3.335,roof,0,roof)
  else for(const a of [0,1,2,-1]){
    const span=(a%2?12.11:56.35)/2,front=a%2?28.175:6.055
    m.place(shift(f,0,0,a*turn))
    const n=Math.round(span/.413)
    for(let i=1-n;i<n;i++){
      const x=span*i/n,t=Math.min(6.055,span-Math.abs(x))
      const p=(u,v)=>[u,3.508+3.335*v/6.055,front-v]
      m.face(p(x-.019,0),p(x+.019,0),p(x+.019,t),p(x-.019,t),0,0x324f47)
    }
  }
  m.place(b)
}
function portico(m,b,[x,w,z,rise],near){
  const f=shift(b,x,z)
  m.place(f)
  const depth=z-storeFront+3.12,y=3.708,spring=y+.145
  if(!near){
    gable(m,0,-depth/2+.055,w,depth,y,rise,roof,cream,cream,0,metal)
    m.box(0,3.064,-depth/2,w,.667,depth,cream,0,0,true)
    for(const s of [-1,1]){
      const u=s*(w*.426-.18)
      m.box(u,0,-.58,.684,3.126,.692,cream)
      m.box(u,.037,-.58,.916,1.015,.925,trim)
      m.box(u,1.01,-.58,.949,.081,.971,0xb3b3ae)
    }
    // Two horizontal returns form the distinctive stepped border under
    // each rake. Keep the infill and the colored band in one wall plane.
    m.box(0,3.066,.014,.82*w,.316,.102,trim)
    const top=spring+rise*.751
    for(const s of [-1,1]){
      const a=s*w*.329,c=s*w*.281
      m.box(a,3.374,.012,.312,.427,.089,trim)
      m.box((a+c)/2,3.753,.012,Math.abs(a-c)+.288,.209,.089,trim)
      m.box(c,3.846,.012,.277,.304,.089,trim)
      const p=(u,v)=>[u,v,.063]
      m.face(p(0,top),p(c,4.02),p(c,4.237),p(0,top+.234),0,trim)
      m.face(p(0,top+.234),p(c,4.237),p(c,4.02),p(0,top),0,trim)
    }
  }else{
    for(const s of [-1,1]){
      m.box(s*(w*.426-.18),2.911,-.58,.791,.183,.805,cream)
      m.box(s*w*.225,3.022,-1.23,.225,.072,.217,0xfff4dd,0,0,true)
    }
  }
}

function directory(c,w,h){
  c.fillStyle='#ece7d9';c.fillRect(0,0,w,h)
  type(c,'EASTLAND',w*.5,h*.118,w*.79,h*.133,'#45464d','bold 1em Georgia')
  type(c,'PROFESSIONAL BUILDING',w*.5,h*.253,w*.94,h*.124,'#45464d','bold 1em Georgia')
  c.fillStyle='#77777a';c.fillRect(0,h*.329,w,h*.165)
  type(c,'1200',w*.5,h*.417,w*.5,h*.162,'#fff')
  type(c,'Edward Jones',w*.5,h*.62,w*.83,h*.196,'#344236','bold 1em Georgia')
  type(c,'Lulu’s  SALON',w*.5,h*.843,w*.85,h*.187,'#4b3338','italic 1em Georgia')
}

const main=parcel(45,{
  name:'Eastland Professional Building',type:'shop',height:7.52,roofColor:roof,
  footprints:[[0,-1.96,55.29,10.84],...bays.map(([x,w,z])=>[x,(storeFront+z)/2,w,z-storeFront])],
  open:true,
  collide(solid,post){
    solid(0,-1.96,55.29,10.84)
    for(const [x,w,z] of bays)for(const s of [-1,1])post(x+s*(w*.426-.18),z-.58,.517)
    solid(-14.74,18.76,4.98,.59,.255)
  },
  plan({area,row,walk,patch}){
    area(.61,10.41,64.08,18.89,0,0x74716f)
    area(-.29,-13.62,58.21,12.48,0,0x737271)
    patch([[-24.61,-19.87],[25.64,-19.87],[11.91,-38.95],[-18.9,-26.75]],-.012,0x7e7b77,surface.old)
    walk(0,4.23,55.72,1.58)
    for(const [x,w,z] of bays)walk(x,(storeFront+z)/2,w,z-storeFront+.18)
    row(7.08,17.936,14,Math.PI,[1,4,5,7,11],2.952,9)
    row(-.91,-12.16,17,0,[3,6,10,12,14],2.97)
  },
  draw(m,b,near){
    m.place(b)
    foldedRoof(m,b,near)
    if(!near){
      m.box(0,-.072,-1.96,55.29,3.376,10.84,cream,80)
      m.box(0,2.943,-1.97,56.32,.565,12.08,roof,metal,0,true)
      for(const s of [-1,1]){
        m.place(shift(b,0,0,s*turn))
        panes(m,-.77*s,.606,27.7,2.97,1.945,3,frame,1,finish.blinds)
        m.box(0,2.964,27.74,5.46,.074,.28,roof)
      }
      m.place(shift(b,0,0,Math.PI))
      for(let j=0;j<13;j++){
        const x=(j-6)*4.05
        if(j%3===1)serviceDoor(m,x,7.38,white,true)
        else panes(m,x,.89,7.43,1.696,1.41,2,frame)
      }
      m.place(b)
      for(const [x,w,n] of [[-25.79,3.21,3],[-13.28,3.49,3],[-9.55,.99,1],[-6.76,1.06,1],
        [-3.55,1.09,1],[4.41,1.14,1],[7.43,1.01,1],[10.38,1.034,1],[14.22,3.46,3],[25.24,3.47,3]])
        panes(m,x,.639,3.524,w,1.926,n,frame,1,71)
      for(const [x,w] of [[-19.42,3.04],[.394,4.43],[19.85,3.04]]){
        entrance(m,x,.044,3.534,w,2.562,frame,true)
        if(x<0)m.sign(x,1.766,3.674,2.611,.507,{text:'The Treatment Room',paper:'#f1eadc',ink:'#393e39',font:'italic 1em Georgia'})
        if(w>4)m.sign(x,1.612,3.674,2.881,.819,{text:'Lulu’s',font:'italic 1em Georgia'})
      }
      const sign=shift(b,-14.74,18.76,.255)
      m.place(sign)
      for(const x of [-2.083,2.083]){
        m.box(x,.016,0,.638,2.398,.549,cream)
        m.box(x,.011,0,.838,.512,.731,trim)
      }
      gable(m,0,0,4.97,.89,2.38,.629,trim,cream,trim,0,metal)
      board(m,0,1.33,0,3.538,2.112,directory,cream,.553)
      m.place(b)
      for(const x of [-18.61,-6.2,12.98,19.91])vent(m,x,4.93,-5.21,1.05,.773,.463)
    }else{
      for(const x of [-24.11,-15.33,-12.05,-8.91,-6.83,7.84,10.62,14.73,16.41,23.21,25.65])
        shrub(m,x,5.116,.887,.884+(x>10?.17:0))
      m.box(0,.011,7.75,13.13,.073,.325,0xc4bdae,concrete)
      m.box(0,2.88,3.59,55.73,.101,.283,cream)
    }
    for(const p of bays)portico(m,b,p,near)
  }
})
export const eastland=[rear,main]
