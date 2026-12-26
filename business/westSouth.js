// West Street. The survey supplies the footprints and roof colors. The
// Commonwealth Phase 3 aerial supplies the ridges and ground layout.
// Wall finishes and openings remain procedural estimates.
import {shift,turn,courses,panel,gable,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

// All stations are in the frame of the first house. Leave the grass
// between the long side drive and the separate rear gravel patch intact.
function plan({patch}){
  const strip=(l,r,z,L,R,Z,material,tint,h=-.012)=>
    patch([[l,z],[r,z],[R,Z],[L,Z]],h,tint,material)
  // The drive flares at the road and contracts where it meets the older pad.
  strip(-12.58,-6.49,21.32,-14.83,-5.47,23.72,surface.old,0x787676)
  strip(-11.67,-7.24,13.22,-12.58,-6.49,21.32,surface.old,0x7d7977)
  strip(-10.75,-6.96,5.08,-11.67,-7.24,13.22,surface.old,0x898481)
  strip(-11.12,-6.64,-1.37,-10.75,-6.96,5.08,surface.stone,0xb8b3a8)
  strip(-12.84,-6.35,-2.17,-11.12,-6.64,-1.37,surface.stone,0xb8b3a8)
  strip(-12.68,-6.26,-7.81,-12.84,-6.35,-2.17,surface.stone,0xb8b3a8)
  strip(-10.19,-6.65,-9.16,-12.68,-6.26,-7.81,surface.gravel,0xada796)
  strip(-20.61,-16.81,-15.53,-18.58,-14.91,-12.36,surface.gravel,0xbbb6a8)
  strip(-18.58,-14.91,-12.36,-17.41,-15.68,-9.54,surface.gravel,0xb0aa9d)
  // The narrow approach starts just off the doorway axis and runs to
  // West Street. There is no continuous sidewalk across this lawn.
  strip(-.48,.48,7.18,-.37,.59,12.06,surface.stone,0xbcb5a8,.018)
  strip(-.37,.59,12.06,-.21,.75,23.37,surface.stone,0xbcb5a8,.018)
}

function sash(m,x,wall,trim,near){
  const y=.897,h=Math.min(1.469,wall-.41-y),w=1.153
  if(!near){
    m.box(x,y,.043,w,h,.098,trim)
    panel(m,x,y+.072,.101,w-.146,h-.15,87)
    m.box(x,y-.063,.092,w+.127,.091,.261,0xc0b9a8)
  }else{
    m.box(x,y+h*.49,.115,w-.09,.061,.047,trim)
    panel(m,x,y+.075,.114,.024,h-.15,0,trim)
    if(wall>2.9)m.box(x,y+h+.012,.069,w+.127,.193,.144,0xa66b55,finish.soldier)
  }
}

function entrance(m,x,low,trim,paint,near){
  const floor=low ? .196 : .297,head=floor+1.976
  if(!near){
    m.box(x,floor,.041,1.108,2.043,.107,trim)
    panel(m,x,floor+.013,.107,.945,1.945,0,paint)
    panel(m,x,head-.871,.119,.608,.667,87)
    m.box(x,-.026,.705,1.946,floor+.026,1.419,0xbab3a9,concrete,concrete)
    m.box(x,-.026,1.598,1.649,floor*.5+.026,.385,0xc6beb3,concrete,concrete)
    if(low)return
    m.box(x,2.502,.727,2.443,.122,1.556,trim,0,finish.shingle,true)
    for(const s of [-1,1])m.box(x+1.031*s,0,1.318,.121,2.515,.121,trim)
  }else{
    for(const s of [-1,1]){
      panel(m,x+s*.177,floor+.181,.116,.289,.746,finish.panel,paint)
      if(!low)m.box(x+1.031*s,.014,1.318,.212,.546,.212,0x988978,finish.pier)
    }
    m.box(x+.395,floor+.911,.155,.059,.069,.095,0xb1a07e)
    m.box(x-.768,head-.31,.116,.117,.204,.173,0xe8d9aa)
    m.box(x-.768,head-.113,.116,.153,.037,.182,0x3c3937)
  }
}

function house(x,z,angle,across,brick,trim,accent){
  return {
    x,z,angle,
    draw(m,b,near){
      const {w,d,roofColor}=b
      const peak=b.height||5.45,low=peak<3.5
      // Constrain the lower building's eave and pitch together. Independent
      // minimums for both would push its roof above the survey height.
      const wall=low?peak-.517:Math.min(3.55,b.height?peak*.66:3.1)
      const roofBase=wall+.038,base=low ? .184 : .32
      if(!near){
        m.place(b)
        m.box(0,-.048,0,w,base+.048,d,0x958f85,concrete)
        // Two longitudinal ridges. The eastern roof runs across its lot.
        if(across)m.place(shift(b,0,0,turn))
        gable(m,0,0,(across?d:w)+.56,(across?w:d)+.56,roofBase,
          peak-roofBase-.132,roofColor,brick,trim,finish.gable,finish.shingle)
      }
      for(let i=0;i<4;i++){
        const span=i%2?d:w,depth=i%2?w:d
        const count=Math.round(span/(i?3.8:3.5)),entry=Math.floor((count-1)/2)
        const side=shift(b,0,0,i*turn)
        m.place(shift(side,0,depth/2))
        if(!near)courses(m,0,base,0,span,roofBase-base+.012,brick,finish.brick,2.63)
        for(let j=0;j<count;j++){
          const u=span*((j+.5)/count-.5)
          if(!i&&j===entry)entrance(m,u,low,trim,accent,near)
          else if(!i||j===0||j===count-1)sash(m,u,wall,trim,near)
        }
        if(near&&i%2===(across?0:1)){
          m.box(0,wall-.064,.302,span+.535,.119,.114,trim)
          for(const s of [-1,1]){
            const u=s*(span/2-.183)
            m.box(u,.126,.062,.077,wall-.141,.089,trim)
            m.box(u,.119,.162,.085,.093,.289,trim)
          }
        }
      }
    },
    collide(solid,post,b){
      if(b.height&&b.height<3.5)return
      const n=Math.round(b.w/3.5)
      const x=b.w*((Math.floor((n-1)/2)+.5)/n-.5)
      for(const s of [-1,1])post(x+s*1.031,b.d/2+1.318,.119)
    }
  }
}

export const westSouth=[
  {...house(103.68,328.85,-2.19832,false,0x844737,0xede7d3,0x475e52),plan},
  house(126.70,334.45,-2.00625,false,0x844737,0xede7d3,0x7f4138),
  house(134.87,320.91,-2.13358,true,0xa15f43,0xe7e1cf,0x345772)
]
