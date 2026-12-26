import {shift,turn,gable,panel,glass,concrete,shingle} from './kit.js'

// Survey axes follow the long ridge. The drive approaches from local -Z.
const cream=0xe5daca,wall=0xc2ab8c,roof=0x92857a,base=0x96897a,trim=0x62584f
const blocks=[[-6.05,-2.085,12.10,8.13],[6.045,-1.07,12.09,7.30],[-.96,4.06,10.70,4.16]]
function sash(m,x,w,near){
  if(!near){
    panel(m,x,.83,.023,w,1.39,0,cream)
    panel(m,x,.9,.032,w-.14,1.25,glass)
    return
  }
  panel(m,x,1.5,.044,w-.09,.049,0,cream)
  if(w>1.4)panel(m,x,.89,.045,.063,1.29,0,cream)
  m.box(x,.776,.068,w+.12,.074,.156,trim)
}
function door(m,x,near){
  if(!near){
    panel(m,x,.08,.034,1.2,2.24,0,cream)
    panel(m,x,.10,.046,1,2.13,0,0x555f58)
    return
  }
  panel(m,x,1.31,.058,.67,.69,0,cream)
  panel(m,x,1.37,.066,.56,.57,glass)
  for(const s of [-1,1])panel(m,x+s*.2,.31,.055,.32,.78,0,0x48534b)
  m.box(x-.38,1,.092,.081,.065,.099,0xb69962)
  m.box(x,.012,.41,1.46,.104,.84,0xbab4aa,concrete)
  m.box(x+.8,1.78,.092,.153,.304,.164,trim)
  panel(m,x+.8,1.823,.18,.107,.201,0,0xffefd1)
}
// The lower rear roof runs across the step between the two main ridges.
function backRoof(m){
  const l=-6.51,r=4.59,z=6.38,a=-.16,h=2.697,H=3.41
  m.face([l,h,z],[r,h,z],[r,H,a],[l,H,a],shingle,roof)
  m.face([l,H-.13,a],[r,H-.13,a],[r,h-.13,z],[l,h-.13,z],0,cream)
  m.face([l,h-.13,z],[r,h-.13,z],[r,h,z],[l,h,z],0,cream)
  for(const s of [-1,1]){
    const x=s<0?l:r,f=s<0?a:z,t=s<0?z:a,y=s<0?H:h,Y=s<0?h:H
    m.face([x,y-.13,f],[x,Y-.13,t],[x,Y,t],[x,y,f],0,cream)
    const u=x-.2*s
    m.face([u,2.54,f],[u,2.54,t],[u,Y-.08,t],[u,y-.08,f],0,wall)
  }
}
function walk(m,b,near){
  m.place(b)
  if(!near)m.box(3.56,-.026,6.765,1.22,.047,1.32,0xc8c0b2,concrete)
  const dx=3.3,dz=5.2,len=Math.hypot(dx,dz)
  m.place(shift(b,5.21,9.73,Math.atan2(dx,dz)))
  if(!near)m.box(0,-.03,0,1.01,.047,len,0xc8c0b2,concrete)
  if(near)for(const i of [-2,-1,0,1,2])m.box(0,.017,i*1.06,.99,.003,.016,0x988f81)
  m.place(b)
}
export const porterGables={
  x:523.28,z:119.4,angle:1.00118,open:true,
  collide(solid){for(const rect of blocks)solid(...rect)},
  draw(m,b,near){
    m.place(b)
    for(const [x,z,w,d] of blocks){
      if(!near)m.box(x,-.045,z,w,2.686,d,wall)
      if(near)m.box(x,-.055,z,w+.024,.349,d+.024,base,concrete)
    }
    if(!near){
      m.place(shift(b,-6.05,-2.085,turn))
      gable(m,0,0,8.75,12.62,2.625,1.26,roof,cream,cream)
      m.place(shift(b,4.95,-1.07,turn))
      gable(m,0,0,7.9,10.14,2.625,1.14,roof,cream,cream)
      m.place(b)
      gable(m,9.95,-1.07,4.8,7.89,2.621,1.237,0x887b6e,cream,cream)
      gable(m,3.89,-3.185,6.48,3.95,2.608,1.02,0x8c7e70,cream,cream)
      backRoof(m)
    }
    m.place(shift(b,0,-6.15,Math.PI))
    for(const x of [10.19,6.96,4.84])sash(m,x,1.48,near)
    door(m,2.18,near)
    m.place(shift(b,0,-4.72,Math.PI))
    door(m,-3.68,near)
    for(const x of [-1.37,-5.84,-8.72,-10.73])sash(m,x,1.21,near)
    m.place(shift(b,0,6.14))
    for(const x of [-4.75,-1.91,1.24])sash(m,x,1.53,near)
    door(m,3.56,near)
    for(const [x,z,a] of [[-12.1,-2.085,-turn],[12.09,-1.07,turn]]){
      m.place(shift(b,x,z,a))
      for(const u of [-1.69,1.69])sash(m,u,1.26,near)
    }
    if(near){
      for(const [x,z] of [[-9.29,1.98],[6.54,2.58],[10.2,2.58]]){
        m.place(shift(b,x,z))
        sash(m,0,1.64,false)
        sash(m,0,1.64,true)
      }
      m.place(b)
      for(const [x,z] of [[-11.98,-6.15],[-.12,-6.15],[11.98,-4.72],[-6.16,6.14],[4.25,6.14]])
        m.box(x,.09,z+Math.sign(z)*.061,.099,2.56,.104,cream)
      for(const [x,z,y] of [[-6.2,.09,3.37],[4.64,-.23,3.62]]){
        m.box(x,y,z,.31,.34,.31,0xb9afa3)
        m.box(x,y+.34,z,.38,.058,.38,trim)
      }
    }
    walk(m,b,near)
  }
}
