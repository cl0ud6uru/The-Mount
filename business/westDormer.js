// West Street. The L outline and roof colors come from the town survey
// and Kentucky's Phase 3 roof planes. Elevations use the game's house style.
import {shift,turn,hip,concrete,panel,steel,iron} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const trim=0xeeebdf,umber=0x494135,blue=0x345772
const center=-2.676,front=6.19,side=2.196,back=-6.19
const wing=4.872,bay=.735
const roof=0x8a8880,zinc=0x9eafa9,lip=0x768c87

function mass(m,b){
  // Keep the exterior walls one eave inside the two roof rectangles.
  m.box(center,-.055,0,9.737,.378,12.37,0x827b70,concrete)
  for(const y of [.32,2.86])m.box(center,y,0,9.744,2.54,front-back,0xffffff,48)
  m.place(shift(b,center,0,turn))
  hip(m,0,0,13.02,10.384,5.4,1.28,roof,finish.hip,trim,finish.hipEnd)
  m.place(b)
  m.box(center,6.665,0,.192,.057,2.737,0x796f64)
  m.box(wing,-.052,-2.728,5.342,.366,6.903,0x8d8273,concrete)
  m.box(wing,.314,-2.728,5.352,2.449,6.926,0xffffff,48)
  // A lower green-gray metal slope projects over the recessed bay.
  const left=2.183,right=7.865,face=1.052,rear=-6.507
  const y=x=>3.733-(x-left)*.158
  const a=[left,y(left),face],c=[right,y(right),face]
  const d=[right,y(right),rear],e=[left,y(left),rear]
  const drop=([x,h,z])=>[x,h-.108,z]
  m.face(a,c,d,e,0,zinc)
  m.face(drop(e),drop(d),drop(c),drop(a),0,trim)
  for(const [u,v] of [[a,c],[c,d],[d,e]])m.face(drop(u),drop(v),v,u,0,lip)
  for(const [x,X,z] of [[side,7.548,bay],[7.548,side,back]]){
    m.face([x,2.762,z],[X,2.762,z],[X,y(X)-.095,z],[x,y(x)-.095,z],48,0xffffff)
  }
  m.box(7.53,2.761,-2.729,.036,.026,6.927,trim)
  for(let i=0;i<14;i++){
    const z=rear+.223+i*.542
    m.face([left,y(left)+.01,z+.028],[right,y(right)+.01,z+.028],
      [right,y(right)+.01,z],[left,y(left)+.01,z],0,lip)
  }
}

function sash(m,x,y,w,near,shutters){
  const h=1.407
  if(!near){
    m.box(x,y,.023,w,h,.082,trim)
    panel(m,x,y+.066,.068,w-.128,h-.13,87,0xd0d6d2)
    panel(m,x,y+.728,.071,w-.102,.057,0,trim)
    if(shutters)for(const s of [-1,1])panel(m,x+s*(w/2+.222),y,.027,.367,h,finish.shutter,umber)
    return
  }
  m.box(x,y-.061,.057,w+.149,.089,.178,trim)
  m.box(x,y+h-.02,.046,w+.097,.068,.109,trim)
  for(const s of [-1,1]){
    panel(m,x+s*(w-.128)/6,y+.072,.076,.016,h-.144,0,trim)
    if(shutters){
      const u=x+s*(w/2+.222)
      panel(m,u,y+.682,.035,.367,.042,0,umber)
      m.box(u+s*.173,y,.02,.029,h,.043,umber)
    }
  }
}

function entry(m,near){
  if(!near){
    m.box(center,-.05,.635,1.96,.37,1.27,0xb8ac98,concrete,concrete)
    m.box(center,-.05,1.462,1.986,.205,.389,0xa49785,concrete,concrete)
    m.box(center,.32,.034,1.346,2.144,.118,trim)
    panel(m,center,.363,.101,1.103,2.009,finish.door,blue)
    panel(m,center,1.576,.109,.846,.589,81,0xded6ba)
    hip(m,center,.674,2.67,1.62,2.677,.361,roof,finish.shingle,trim)
    return
  }
  for(const s of [-1,1]){
    const x=center+s*1.063
    m.box(x,1.931,.082,.104,.707,.151,umber)
    m.box(x,2.456,.596,.116,.112,1.195,umber)
    const p=(z,d)=>[x+d,1.98+z*.56,z]
    m.face(p(.08,.043),p(.82,.043),p(.82,-.043),p(.08,-.043),0,umber)
    for(const d of [-.043,.043]){
      const u=d>0?.82:.08,v=d>0?.08:.82
      m.face(p(u,d),p(v,d),[x+d,2.482,v],[x+d,2.482,u],0,umber)
    }
  }
  m.box(center,.317,.284,1.206,.028,.456,0x4f493a)
  m.box(center+.408,1.241,.141,.055,.128,.066,0xb89854)
  for(const dx of [-.144,.144])panel(m,center+dx,1.574,.117,.024,.594,0,trim)
  panel(m,center,1.848,.118,.852,.024,0,trim)
  winterWreath(m,center,1.388,.153,.233)
}

function openings(m,b,near){
  m.place(shift(b,0,front))
  for(const i of [-1,0,1]){
    const x=center+i*3.294
    sash(m,x,3.49,1.089,near,true)
    if(i)sash(m,x,.932,1.334,near,true)
  }
  entry(m,near)
  m.place(shift(b,center,back,Math.PI))
  for(const x of [-3.16,.19,3.21])for(const y of [.953,3.49])sash(m,x,y,1.151,near,false)
  for(const s of [-1,1]){
    m.place(shift(b,center+s*4.872,0,s*turn))
    for(const z of [-4.31,-.626,3.721]){
      if(s<0||z>1.4)sash(m,-s*z,1.047,1.026,near,false)
      if(s<0||z>0)sash(m,-s*z,3.484,1.026,near,false)
    }
  }
  m.place(shift(b,wing,bay))
  if(!near){
    m.box(0,-.025,.029,3.78,2.446,.131,trim)
    panel(m,0,.014,.104,3.527,2.297,0,0x9ca9a5)
    m.box(0,-.002,.207,3.834,.045,.439,0xbeb5a7,concrete,concrete)
  }else{
    for(let i=0;i<4;i++)for(const s of [-1,1])
      panel(m,s*.878,.094+i*.544,.111,1.653,.472,finish.panel,0xbabfba)
    m.box(0,1.083,.144,.234,.039,.052,iron)
    m.box(0,2.772,.297,5.631,.089,.111,lip)
    m.box(2.65,.135,.178,.098,2.687,.089,steel)
    m.box(2.65,.096,.264,.097,.116,.236,steel)
  }
  m.place(b)
  if(near)for(const z of [front,back]){
    m.box(center,5.292,z*1.051,10.378,.123,.098,trim)
    for(const s of [-1,1]){
      m.box(center+s*4.846,.311,z,.107,4.99,.127,trim)
      m.box(center+s*4.684,.117,z*1.012,.088,5.158,.099,0xc8c4b8)
    }
  }
}

// The apron follows the lighter surface through the bend in West Street.
// A narrow walk links the central threshold to the inside of the curve.
function plan({patch,area}){
  const lane=(a,b,c,d)=>patch([a,b,c,d],.006,0xb1a694,surface.gravel)
  const sections=[
    [[2.925,bay],[7.354,bay]],[[2.925,6.32],[7.638,6.32]],
    [[3.79,10.92],[9.23,10.92]],[[6.732,15.64],[11.578,15.64]],
    [[7.685,19.43],[11.894,19.43]]
  ]
  for(let i=1;i<sections.length;i++){
    const [a,b]=sections[i-1],[d,c]=sections[i]
    lane(a,b,c,d)
  }
  lane([7.685,19.43],[9.964,19.43],[9.947,21.868],[7.16,21.732])
  lane([9.964,19.43],[11.894,19.43],[12.568,21.907],[9.947,21.868])
  area(center,9.055,1.25,2.47,0,0xbeb49d,surface.stone,.012)
  patch([[-2.051,9.08],[4.409,10.351],[4.431,11.561],[-2.051,10.29]],.012,0xbeb49d,surface.stone)
  for(const t of [.195,.39,.585,.78])
    area(-2.024+t*6.458,9.685+t*1.271,.021,1.14,-.194,0x948777,surface.stone,.015)
}

export const westDormer=[{
  x:122.61,z:298.13,angle:-2.13278,open:true,plan,
  draw(m,b,near){
    m.place(b)
    if(!near)mass(m,b)
    openings(m,b,near)
  },
  collide(solid){
    solid(center,0,9.744,12.38)
    solid(wing,-2.728,5.352,6.926)
  }
}]
