import {shift,rectangle,white,iron,metal,turn,panel,gable,vent,shrub} from '../kit.js'

export const isMcFarland=b=>b.x===255.65&&b.z===214.18
export const canopyPosts=[-.057,5.543].map(x=>[x,-15.838])
// The original single outline also covered the carport. Only the two
// brick wings are solid. Keep the canopy on the map as a separate roof.
export function funeralPlan(b){
  const p=[[3.63,16.185],[11.22,16.185],[11.22,-9.085],[-11.22,-9.085],
    [-11.22,10.585],[3.63,10.585]].map(([u,v])=>{
      const {x,z}=shift(b,u,v)
      return [x,z]
    })
  return {p,outlines:[p,rectangle(b,2.743,-12.718,6.27,7.436)],height:8.488,roofColor:0xdadbd7}
}

const fascia=0xf5f1e7,cap=0xbabbb6,membrane=0xdadbd7
export function funeralRoof(m,b,stone){
  m.place(b)
  // The low white hip follows the two street facades and turns over
  // the balcony. Its valley runs back from the flat equipment deck.
  m.box(-3.795,-.07,.75,14.85,7.361,19.67,stone,62)
  m.box(7.425,-.07,3.55,7.59,7.436,25.27,stone,62)
  m.box(-3.795,7.204,.75,15.592,.163,20.422,white,0,0,true)
  m.box(-3.795,7.361,.75,15.754,.121,20.579,fascia)
  m.box(-3.795,7.478,.75,15.776,.036,20.602,cap,0,3)
  m.box(7.425,7.322,3.435,7.542,.106,25.082,membrane,0,3)
  const l=[-11.676,7.522,11.014],r=[3.816,7.522,11.014],end=[3.816,7.522,2.804]
  const notch=[-1.521,7.522,2.804],back=[-1.521,7.522,-9.398],corner=[-11.676,7.522,-9.398]
  const bend=[-6.317,8.278,6.766],frontPeak=[.129,8.237,6.766],sidePeak=[-6.317,8.248,-5.226]
  for(const [a,c,p,q,color] of [
    [l,r,frontPeak,bend,0xe1e1dc],[r,end,frontPeak,null,0xccccca],
    [end,notch,bend,frontPeak,0xc8c9c7],[notch,back,sidePeak,bend,0xdadcd9],
    [back,corner,sidePeak,null,0xc7c8c7],[corner,l,bend,sidePeak,0xe9e9e3]
  ])m.face(a,c,p,q,3,color)
  // A higher stone parapet preserves the blank chapel face beside the bench.
  m.box(7.429,7.232,16.083,7.588,.824,.207,stone,80)
  for(const x of [3.736,11.116]){
    if(x>7){
      m.box(x,7.361,3.438,.212,.176,25.097,stone)
      m.box(x,7.539,3.446,.267,.063,25.106,cap)
    }
    m.box(x,7.318,13.466,.221,.778,5.244,stone,80)
    m.box(x,8.064,13.427,.535,.222,5.328,fascia,0,0,true)
    m.box(x,8.283,13.473,.617,.143,5.436,cap)
  }
  m.box(7.425,8.052,16.183,8.242,.222,.682,fascia,0,0,true)
  m.box(7.425,8.269,16.185,8.382,.158,.818,0xe6e3da)
  m.box(7.425,8.424,16.185,8.477,.064,.879,0xa7a8a6)
  m.box(7.423,7.347,-9.013,7.582,.219,.19,cap)
  // Brick stacks, duct chases and grouped rooftop condensers.
  for(const [x,z,h] of [[-4.939,6.453,9.794],[-10.561,-3.576,9.436]]){
    m.box(x,7.514,z,.607,h-7.738,.941,stone,80)
    m.box(x,h-.227,z,.701,.096,1.021,0x999b97)
    m.box(x,h-.133,z,.762,.133,1.108,0x737579)
  }
  m.box(6.871,7.412,1.463,1.196,.504,5.032,0xb1b4b7)
  m.box(6.202,7.429,3.861,4.917,.514,1.169,0xbcbdbd)
  m.box(7.945,7.437,.467,.523,.147,3.234,0x868c8f)
  vent(m,5.737,7.914,3.365,1.713,1.468,1.409)
  m.box(7.837,7.423,1.302,1.351,.497,1.061,0xb4b5b8)
  vent(m,7.827,7.906,1.309,1.225,.864,1.127)
  vent(m,2.252,7.512,-4.656,1.473,.907,1.468)
}


// The limestone curb follows the corner, stopping on each side of the
// highway steps. Keep the signal pole and the passage to the ironwork clear.
const curve=[[-19.792,2.368],[-19.912,7.874],[-19.63,11.476],[-19.167,13.349],
  [-18.272,14.492],[-16.937,15.057],[-14.794,15.278]]
const oval=[-16.701,7.739]
const seat=b=>shift(b,...oval,1.164)
function border(b,each){
  for(let i=1;i<curve.length;i++){
    const [x,z]=curve[i-1],[u,v]=curve[i]
    each(shift(b,(u+x)/2,(v+z)/2,Math.atan2(z-v,u-x)),Math.hypot(u-x,v-z),i)
  }
}
export function cornerColliders(b,rectangle){
  border(b,(f,w)=>rectangle(f,0,0,w,.292))
  rectangle(seat(b),0,0,1.813,.545)
}
export function cornerGarden(m,b){
  const limestone=0xa9a18d,edge=0xc5bca9
  border(b,(f,w,i)=>{
    m.place(f)
    const h=.71-i*.063
    m.box(0,-.038,0,w+.054,h+.041,.297,limestone,66)
    m.box(0,h,0,w+.089,.067,.352,edge)
    if(i<6){
      const n=Math.ceil(w/1.369)
      for(let j=0;j<n;j++)shrub(m,w*((j+.5)/n-.5),-.664,.731,h+.492)
    }
  })
  m.place(b)
  const [x,z]=oval
  const p=(i,h,t=0)=>[x+(1.44-t)*Math.sin(i*Math.PI/10),h,z+(1.781-t)*Math.cos(i*Math.PI/10)]
  for(let i=0;i<20;i++){
    const j=i+1
    m.face(p(i,-.021),p(j,-.021),p(j,.182),p(i,.182),0,i%3?limestone:edge)
    m.face(p(i,.182),p(j,.182),p(j,.182,.147),p(i,.182,.147),0,edge)
    m.face(p(j,.182,.147),p(i,.182,.147),p(i,.124,.147),p(j,.124,.147),0,limestone)
    m.face(p(i,.124,.147),p(j,.124,.147),[x,.124,z],null,0,0x5c4735)
    if(i%3===1){
      const [u,,v]=p(i,.124,.409)
      shrub(m,u,v,.278,.349,.118)
    }
  }
  m.place(seat(b))
  for(const u of [-.603,.603])m.box(u,.109,0,.183,.422,.444,limestone,66)
  m.box(0,.491,0,1.818,.156,.54,0xd1c7ad,66,66)
  m.place(b)
  for(const v of [3.612,5.149,7.028,9.448])shrub(m,-11.884,v,.653,.774)
}

// Seen from the lot, the gable spans a single pickup lane. Its supports
// align with the outer edge of the paved apron, well away from the door.
export function funeralPickup(m,b){
  m.place(b)
  const gray=0x797d83,roof=0x9a9c99
  gable(m,2.743,-12.718,6.27,7.436,2.798,1.104,roof,white,white,63,metal)
  m.box(2.743,2.629,-12.638,6.039,.181,7.287,white,0,0,true)
  for(const [x,z] of canopyPosts){
    m.box(x,.003,z,.257,2.74,.268,white)
    m.box(x,.004,z,.385,.245,.39,0xb8b4aa,66)
    m.box(x,2.455,z,.451,.182,.437,white)
    m.box(x,2.513,-12.651,.292,.194,7.097,white)
  }
  m.box(2.743,2.464,-15.842,5.924,.174,.267,white)
  for(const v of [-11.348,-14.106])m.box(2.743,2.602,v,.828,.041,.209,0xfff2cf,0,0,true)
  m.box(2.743,.001,-12.729,6.161,.024,7.271,0xb9b3a6,66,66)
  m.place(shift(b,0,-9.085,Math.PI))
  m.box(-2.743,.005,.441,4.792,.118,1.012,0xb1aaa0,66,66)
  m.box(-2.743,.118,.024,2.659,2.446,.169,white)
  for(const s of [-1,1]){
    const x=-2.743+.59*s
    panel(m,x,.144,.124,1.128,2.287,0,iron)
    panel(m,x,.444,.132,.99,1.879,71)
    m.box(-2.743+.161*s,1.073,.185,.043,.546,.077,white)
  }
  for(const x of [-7.944,6.328,9.338]){
    m.box(x,4.951,.061,1.229,1.516,.127,white)
    panel(m,x,5.053,.135,1.063,1.328,87)
    m.box(x,5.691,.142,1.131,.049,.023,white)
    m.box(x,4.914,.093,1.357,.102,.237,white)
  }
  for(const x of [-8.039,7.849]){
    m.box(x,.043,.068,1.328,2.392,.144,white)
    panel(m,x,.085,.149,1.116,2.206,0,gray)
    panel(m,x,1.22,.158,.776,.849,71)
    m.box(x+.404,.987,.211,.067,.178,.116,white)
    m.box(x,2.395,.338,1.961,.139,.856,white,0,3,true)
    m.box(x,.006,.515,1.918,.053,1.089,0xb9b6aa,66,66)
  }
  m.place(shift(b,11.221,0,turn))
  for(const x of [-14.826,1.247,8.889]){
    m.box(x,.117,.044,.112,7.379,.106,gray)
    m.box(x,.121,.127,.111,.106,.218,gray)
  }
  m.place(b)
}
