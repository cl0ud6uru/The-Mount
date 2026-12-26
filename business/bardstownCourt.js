// North Bardstown frontage and detached shed. The survey frames already
// face the road and rear yard respectively. Elevations are estimates.
import {concrete,gable,glass,iron,panel,shift,turn} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const cream=0xe5ddcb,trim=0xf6f0df,stone=0xb5aa98,oak=0x81644c,green=0x354e4c
const half=5.18,end=8.325,eave=3.46,rise=1.82

function sash(m,near,x,w,y=.91,h=1.55){
  if(!near){
    panel(m,x,y,.014,w,h,0,trim)
    panel(m,x,y+.074,.027,w-.145,h-.148,glass)
    return
  }
  panel(m,x,y+h*.62,.032,w-.155,h*.38-.081,finish.blinds,0xb8b7a9)
  m.box(x,y-.053,.068,w+.15,.089,.188,stone,concrete)
  m.box(x,y+h-.035,.046,w+.106,.094,.115,trim)
  panel(m,x,y+h*.59,.049,w-.13,.045,0,trim)
  if(w>1.6)panel(m,x,y+.055,.052,.071,h-.116,0,trim)
}

function door(m,near,x,y,front=false){
  if(!near){
    panel(m,x,y,.011,1.257,2.288,0,trim)
    panel(m,x,y+.028,.024,1.077,2.135,finish.door,green)
    panel(m,x,y+.977,.036,.831,1.064,glass)
    return
  }
  m.box(x,y+2.236,.084,1.426,.121,.202,trim)
  for(const s of [-1,1])m.box(x+s*.581,y,.052,.082,2.247,.107,trim)
  m.box(x,y-.02,.097,1.24,.044,.211,stone)
  m.box(x+.413,y+.836,.076,.047,.196,.088,0xc49d63)
  for(const t of [-1,1])panel(m,x+t*.139,y+.977,.049,.023,1.065,0,green)
  panel(m,x,y+1.558,.052,.841,.028,0,green)
  m.box(x-.849,y+1.709,.113,.163,.324,.206,iron)
  panel(m,x-.849,y+1.746,.218,.125,.221,0,0xfce3ac)
  if(front)winterWreath(m,x,y+1.474,.098,.293)
}

function frontage(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.061,0,b.w,.482,b.d,stone,finish.ashlar)
    m.box(0,.421,0,b.w,eave-.418,b.d,cream,finish.siding)
    gable(m,0,0,b.w+.52,b.d+.38,eave,rise,b.roofColor||0xb39d81,cream,trim,finish.siding,finish.shingle)
  }else{
    // Four low roof vents and a light flue on the west plane.
    for(const z of [-4.79,-2.30,3.49,6.17]){
      const h=eave+rise+.132-.93*rise/5.44
      m.box(.93,h-.114,z,.307,.18,.318,0x645245)
    }
    m.box(1.07,4.91,.74,.369,.383,.37,0xc8c4b9)
    m.box(1.07,5.287,.74,.433,.057,.433,trim)
    for(const s of [-1,1]){
      m.box(s*5.436,eave-.062,0,.109,.163,17.063,trim)
      for(const t of [-1,1]){
        m.box(s*5.211,.045,t*8.174,.094,eave-.035,.096,trim)
        m.box(s*5.104,.407,t*8.344,.104,eave-.4,.066,trim)
      }
    }
  }
  m.place(shift(b,0,end))
  for(const s of [-1,1])sash(m,near,s*2.723,2.638,.782,1.706)
  door(m,near,0,.078,true)
  if(near){
    panel(m,0,3.761,.034,.921,.465,0,trim)
    panel(m,0,3.809,.042,.816,.363,finish.shutter,0x66594f)
    m.box(0,.014,.641,2.155,.064,1.309,stone,0,concrete)
  }
  m.place(shift(b,-half,0,-turn))
  for(const u of [-1.952,1.61,5.375])sash(m,near,u,1.665)
  door(m,near,-6.014,.422)
  if(near){
    // The short landing and steps descend along the driveway.
    m.box(-6.014,-.02,.693,1.646,.442,1.415,stone,0,concrete)
    for(let i=0;i<3;i++)m.box(-5.006+i*.358,-.021,.695,.358,.339-i*.105,1.41,stone,0,concrete)
    for(const u of [-6.796,-5.22])m.box(u,.421,1.351,.052,.884,.052,iron)
    m.box(-6.009,1.302,1.351,1.63,.055,.059,iron)
  }
  m.place(shift(b,half,0,turn))
  for(const u of [-5.529,-.54,4.55])sash(m,near,u,1.255,1.182,1.251)
  m.place(shift(b,0,-end,Math.PI))
  door(m,near,-.394,.112)
  sash(m,near,2.822,1.213,1.36,1.095)
  if(!near)return
  m.place(b)
  // The two closely spaced lines lead from the rear wall onto the gravel.
  for(const x of [-.34,1.128]){
    for(const z of [-8.632,-10.711,-12.82])m.box(x,.006,z,.084,.924,.084,oak)
    for(const y of [.399,.916])m.box(x,y,-10.698,.086,.074,4.428,oak)
  }
  for(let i=0;i<=4;i++)m.box(4.191,-.033,-8.553-i*2.169,.106,1.117,.106,oak)
  for(const y of [.361,.848])m.box(4.19,y,-12.893,.068,.116,8.75,0xa9987a)
}

const shop={
  x:442.41,z:302.23,angle:2.61088,draw:frontage,open:true,
  collide(solid,post,b){
    solid(0,0,b.w,b.d)
    solid(-5.87,-5.493,1.409,2.699)
    for(const x of [-.34,1.128])solid(x,-10.698,.086,4.428)
    solid(4.19,-12.893,.106,8.75)
  },
  plan({patch,area}){
    // The eastern lane and its yellow hatching belong to the adjoining lot.
    // Keep the west apron and its gravel extension distinct.
    patch([[-14.98,-8.54],[-5.04,-8.54],[-5.04,17.66],[-14.98,18.401]],-.009,0x999794,surface.old)
    patch([[-14.98,-8.54],[-14.12,-17.719],[-4.96,-17.719],[-5.04,-8.54]],-.009,0xa3a09a,surface.old)
    patch([[-14.12,-17.719],[-13.86,-42.101],[-.65,-42.101],[.299,-17.719]],-.014,0xbab5a9,surface.gravel)
    patch([[-5.04,-8.54],[-4.96,-17.719],[.299,-17.719],[.299,-8.54]],-.013,0xb3aea3,surface.gravel)
    area(.394,-10.924,1.574,5.369,0,0xbfb5a2,surface.stone,.011)
    area(.3,11.788,10.98,7.024,0,0xa6a39c,surface.old,-.011)
    area(0,11.879,1.711,4.887,0,0xcac3b6,surface.stone,.007)
    area(-4.646,14.805,21.18,1.412,.074,0xccc5b7,surface.stone,.013)
    for(let i=0;i<13;i++)area(-14.34+i*1.599,15.525-i*.118,.021,1.401,.074,0xa39b8c,surface.stone,.016)
    for(let j=0;j<3;j++)area(0,10.619+j*1.273,1.711,.026,0,0xab9f94,surface.stone,.011)
  }
}

const shed={
  x:439.74,z:332.08,angle:-.55822,open:true,
  collide(solid,post,b){solid(0,0,b.w,b.d)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.043,0,b.w,.215,b.d,0x928775)
      m.box(0,.172,0,b.w,2.117,b.d,0xcbb296,finish.siding)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,b.d+.341,b.w+.359,2.286,.681,0xa58061,0xcbb296,trim,finish.siding,finish.shingle)
    }else{
      for(const s of [-1,1]){
        m.box(0,2.211,s*1.57,5.815,.096,.104,trim)
        for(const t of [-1,1])m.box(t*2.765,.16,s*1.552,.091,2.055,.058,trim)
      }
    }
    m.place(shift(b,-b.w/2,0,-turn))
    if(!near){
      panel(m,0,.031,.016,2.41,2.119,0,trim)
      panel(m,0,.051,.031,2.209,1.991,finish.panel,0x84624c)
      return
    }
    m.box(0,2.064,.069,2.518,.111,.132,trim)
    m.box(0,.054,.062,.042,2.015,.047,trim)
    panel(m,0,2.408,.063,.5,.25,finish.shutter,0x685a49)
    for(const s of [-1,1]){
      m.box(s*1.162,.029,.062,.102,2.073,.097,trim)
      m.box(s*.089,.93,.102,.038,.24,.074,iron)
      for(const y of [.328,1.712])m.box(s*.972,y,.059,.329,.053,.044,iron)
    }
  },
  plan({area}){
    area(-3.77,0,2.009,2.704,0,0xb9b3a6,surface.stone,.004)
    area(-1.197,-4.572,5.86,3.73,.049,0x918981,surface.old,-.004)
  }
}

export const bardstownCourt=[shop,shed]
