// West Street ends in a paved court. Its two sides are laid out together in
// the longer building's frame so that their grades meet across the road end.
import {shift,turn,gable,concrete,glass,white,panel,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const oak=0x73513b,olive=0x3b514b,ash=0xd8d2c5,trim=0xf2eadc
function lights(m,x,z,n,pitch,sill,h){
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n*.5)*pitch
    panel(m,u,sill,z+.026,pitch-.017,h,87)
  }
  m.box(x,sill-.083,z+.06,n*pitch+.14,.095,.19,ash)
  panel(m,x,sill+h+.023,z+.028,n*pitch+.14,.146,finish.soldier,trim)
}

function door(m,x,z,wood){
  m.box(x,.022,z+.04,1.27,2.404,.137,trim)
  panel(m,x,.086,z+.117,1.093,2.27,finish.door,wood)
  panel(m,x,1.21,z+.133,.79,.94,glass)
  m.box(x+.419,1,z+.146,.054,.216,.088,0xc7a06e)
  m.box(x,.027,z+.367,1.2,.025,.568,0x504239)
  const pt=(i,r)=>[x+Math.cos(i*Math.PI/6)*r,1.68+Math.sin(i*Math.PI/6)*r,z+.165]
  for(let i=0;i<12;i++)
    m.winterFace?.(pt(i,.292),pt(i+1,.292),pt(i+1,.16),pt(i,.16),0,i%2?0x186039:0x26472d)
  for(const s of [-1,1])
    m.winterFace?.([x,1.48,z+.174],[x+s*.163,1.48-s*.085,z+.174],[x+s*.163,1.48+s*.085,z+.174],null,0,0xb11d32)
}

// The main plane and its shorter return follow the step at the north corner.
function lowRoof(m){
  const l=-8.35,r=8.37,k=4.92
  const eave=3.913,a=4.12,ridge=5.19,front=7.97,back=-7.97,crease=.83,step=6.54
  const y=ridge-(step-crease)*(ridge-a)/(front-crease)
  m.face([l,a,front],[k,a,front],[k,ridge,crease],[l,ridge,crease],finish.shingle,0x939598)
  m.face([k,y,step],[r,y,step],[r,ridge,crease],[k,ridge,crease],finish.shingle,0x939598)
  m.face([r,a,back],[l,a,back],[l,ridge,crease],[r,ridge,crease],finish.shingle,0x828689)
  for(const [x1,x2,z,h] of [[l,k,front,a],[k,r,step,y],[r,l,back,a]])
    m.face([x1,eave,z],[x2,eave,z],[x2,h,z],[x1,h,z],0,trim)
  for(const s of [-1,1]){
    const x=s===1?r:l,t=s===1?step:front,end=s===1?y:a
    const P=[x,eave,t],Q=[x,eave,crease],R=[x,eave,back]
    const p=[x,end,t],q=[x,ridge,crease],u=[x,a,back]
    if(s>0){
      m.face(P,Q,q,p,finish.siding,ash)
      m.face(Q,R,u,q,finish.siding,ash)
    }else{
      m.face(Q,P,p,q,finish.siding,ash)
      m.face(R,Q,q,u,finish.siding,ash)
    }
  }
  m.face([k,eave,front],[k,eave,step],[k,y,step],[k,a,front],0,trim)
  // The fascia already closes each roof edge. Only the soffits face down.
  for(const [x1,x2,z] of [[l,k,front],[k,r,step]])
    m.face([x1,eave,back],[x2,eave,back],[x2,eave,z],[x1,eave,z],0,ash)
}

const longWalk={
  x:18.28,z:326.98,angle:1.22129,open:true,
  collide(solid){
    solid(0,-.71,15.96,13.72)
    solid(-1.66,6.85,12.64,1.46)
    for(const x of [-4.43,.29])solid(x,9.37,.38,.38)
  },
  plan({patch,walk,area}){
    walk(-2.07,8.811,5.45,2.55)
    patch([[-2.17,10.086],[-.88,10.086],[-1.99,29.86],[-3.34,29.86]],.018,0xcac5b9,surface.stone)
    for(let i=1;i<=11;i++)area(-1.525-.096*i,10.086+i*1.71,1.29,.023,0,0x918d86,surface.stone,.022)
    for(const s of [-1,1])area(-2.07+s*1.66,27.52,1.1,1.05,0,0x82705e,surface.gravel,.012)
  },
  draw(m,b,near){
    m.place(b)
    const brick=0xaa7963
    if(!near){
      m.box(0,-.04,-.71,15.96,3.962,13.72,brick,finish.brick)
      m.box(-1.66,-.024,6.85,12.64,3.94,1.46,brick,finish.brick)
      lowRoof(m)
      m.box(-2.07,3.18,8.76,5.81,.274,2.48,trim,0,3,true)
      m.box(-2.07,3.447,8.76,5.95,.086,2.61,0x878580,0,3)
      for(const x of [-4.43,.29])m.box(x,0,9.37,.264,3.21,.264,trim)
      return
    }
    const slope=(5.19-4.12)/(7.97-.83)
    for(const x of [-5.65,-3.07,-.54,1.94,4.42,6.49]){
      const y=5.19-slope*(1.74-.83)
      m.box(x,y-.05,1.74,.397,.162,.413,0x696762)
      m.box(x,y+.1,1.74,.461,.063,.464,0x484849)
    }
    m.box(0,-.048,-.71,16.07,.449,13.82,0xbdb6a9,concrete)
    m.box(-1.66,-.035,6.85,12.71,.437,1.54,0xbdb6a9,concrete)
    door(m,-1.6,7.58,oak)
    for(const s of [-1,1])panel(m,-1.6+.925*s,.41,7.61,.47,1.96,86)
    for(const x of [-4.43,.29]){
      m.box(x,.021,9.37,.38,.66,.38,brick,finish.pier)
      m.box(x,.674,9.37,.439,.105,.439,trim)
      m.box(x,2.935,9.37,.375,.247,.375,trim)
    }
    panel(m,-2.07,3.237,10.012,5.715,.082,0,olive)
    lights(m,-6.22,7.58,2,.93,1.012,1.62)
    lights(m,2.55,7.58,2,1.018,1.012,1.62)
    lights(m,6.29,6.15,1,1.29,1.012,1.62)
    shrub(m,-3.78,27.52,.546,.82)
    shrub(m,-.42,27.52,.51,.87)
    for(const s of [-1,1]){
      m.place(shift(b,s*7.98,0,s*turn))
      for(const x of [-4.64,.03,4.64])lights(m,x,0,2,.92,1.012,1.62)
    }
    m.place(shift(b,0,-7.57,Math.PI))
    for(const x of [-5.61,0,5.61])lights(m,x,0,1,1.59,1.72,.91)
    m.place(b)
  }
}

const court={
  x:53.36,z:378.46,angle:-2.15153,open:true,
  collide(solid){
    solid(0,0,19.44,11.41)
    for(const x of [-5.12,4.79])solid(x,6.243,3.44,1.109)
  },
  plan({patch,walk,area}){
    // The north end meets the older apron. Keep the through lane and the
    // concrete walk visible above this slightly recessed paving.
    const lot=q=>patch(q,-.011,0xa3a098,surface.old)
    lot([[-26.71,8.85],[-10.15,8.12],[-10.15,17.55],[-26.05,17.74]])
    lot([[-10.15,8.12],[9.48,8.12],[9.07,17.74],[-10.15,17.55]])
    lot([[4.15,17.6966],[9.07,17.74],[8.23,24.29],[4.15,24.29]])
    lot([[-30.79,22.75],[-20.18,23.64],[-20.18,29.57],[-27.43,29.49]])
    lot([[-20.18,23.64],[-8.75,23.97],[-8.75,31.63],[-20.18,29.57]])
    lot([[-8.75,23.97],[4.15,24.29],[0,35.64],[-8.75,31.63]])
    lot([[4.15,24.29],[8.23,24.29],[8.1,30.86],[0,35.64]])
    // Keep a verge around the existing utility pole beside the lawn.
    area(-14.24,28.65,1.992,4.97,0,0xbab3a8,surface.stone,.004)
    area(-14.24,28.73,1.68,4.81,0,0x788644,surface.grass,.012)
    walk(-.2,7.48,19.27,1.56)
    walk(-.37,6.178,4.86,1.044)
    for(const x of [-23.7,-20.64,-17.58,-14.52,-11.46,-8.4,-5.34,-2.28,.78,3.84,6.9])
      area(x,11.278,.069,4.75,0,0xd2ccc0,surface.paint,.004)
    for(const x of [-6.85,-3.62,-.39,2.84])area(x,27.32,.066,4.78,0,0xc8c3bc,surface.paint,.004)
  },
  draw(m,b,near){
    const brick=0x995f4e,roof=0x686b71
    m.place(b)
    if(!near){
      m.box(0,-.03,0,19.44,3.47,11.41,brick,finish.brick)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,12.23,20.27,3.44,2.17,roof,trim,trim,finish.siding,finish.shingle)
      m.place(b)
      for(const x of [-5.12,4.79]){
        m.box(x,-.037,6.243,3.44,3.099,1.109,brick,finish.brick)
        m.box(x,3.045,6.28,3.72,.164,1.57,trim,0,3,true)
      }
      m.box(-.37,2.821,6.35,4.04,.162,1.36,olive,0,3,true)
      return
    }
    m.box(0,-.026,0,19.53,.364,11.51,0xc3b5a2,concrete)
    for(const x of [-8.49,-6.53,-4.59,-2.61,-.63,1.35,3.33,5.31,7.29,9.04]){
      m.box(x,5.342,.927,.343,.172,.361,0x414345)
      m.box(x,5.506,.927,.395,.062,.411,0x53545b)
    }
    door(m,-.37,5.714,olive)
    for(const s of [-1,1]){
      panel(m,-.37+.951*s,.44,5.734,.44,1.962,86)
      lights(m,8.16*s,5.705,1,1.377,.968,1.59)
      m.box(9.268*s,.21,5.799,.106,3.28,.114,ash)
    }
    for(const x of [-5.12,4.79]){
      lights(m,x,6.798,3,.89,.752,1.839)
      m.box(x,-.031,6.258,3.49,.361,1.164,ash,concrete)
    }
    for(const s of [-1,1]){
      m.place(shift(b,9.72*s,0,s*turn))
      panel(m,0,3.957,.266,1.298,.613,finish.blinds,trim)
      for(const x of [-3.45,.16,3.45])lights(m,x,0,1,1.367,.97,1.59)
    }
    m.place(shift(b,0,-5.705,Math.PI))
    for(const x of [-7.8,-3.9,0,3.9,7.8])lights(m,x,0,1,1.67,1.242,1.266)
    m.place(b)
  }
}

export const westLane=[longWalk,court]
