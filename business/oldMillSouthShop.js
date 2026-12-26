import {shift,turn,panel,metal,stone,glass,hip} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'

// The two entries share a deep porch. Only the left bay has steps.
const trim=0xf3f0e8,paint=0xe2e1d9,iron=0x2d2c2b,green=0x174335
const stair=-3.56,deck=1.54,rise=.19,run=.24
// The left corner follows the survey outline. The right wall
// is inset to keep the photographed spacing from the upper sash pair.
const center=-.32,width=10.81
const walls=[[-5.69,stair-1.05],[stair+1.05,5.05]]
const piers=[-5.48,-.23,4.92]

function shell(m){
  m.box(center,-.07,0,width-.06,deck-.058,14.18,0xc9bcaa,62)
  m.box(center,deck-.128,0,width+.01,.128,14.26,0xab9e8a)
  for(let i=0;i<3;i++)m.box(center,deck+1.76*i,-.985,width,1.76,12.27,
    0xf9f8f4,finish.siding)
  hip(m,center,-.985,width+.72,12.99,6.98,2.38,0x88928b,metal,paint)
  // Three sloping faces return to the wall below the paired upstairs sashes.
  const a=[-6.05,4.28,7.47],b=[5.41,4.28,7.47],c=[5.41,4.28,5.1],d=[-6.05,4.28,5.1]
  const l=[-3.82,4.77,5.1],r=[3.18,4.77,5.1]
  m.face(a,b,r,l,metal,0x416354)
  m.face(b,c,r,null,metal,green)
  m.face(d,a,l,null,metal,green)
  m.face(c,d,l,r,0,paint)
  m.box(center,4.135,6.285,width+.67,.145,2.39,paint,0,0,true)
  m.box(center,3.73,7.295,width+.56,.41,.145,green,0,0,true)
  for(const s of [-1,1]){
    m.box(center+s*5.59,3.73,6.183,.16,.41,2.096,green,0,0,true)
    m.box(center+s*5.22,deck,5.995,.29,.49,1.70,trim,stone)
    m.box(center+s*5.22,deck+.49,5.98,.34,.069,1.688,trim)
  }
  for(const [a,b] of walls){
    m.box((a+b)/2,deck,6.99,b-a,.49,.28,paint)
    m.box((a+b)/2,deck+.49,6.99,b-a+.014,.069,.331,trim)
  }
  for(const x of [...piers,stair+1.21]){
    m.box(x,deck,6.99,.432,.726,.431,trim,stone)
    m.box(x,deck+.726,6.99,.502,.072,.505,trim)
  }
  for(const x of piers)m.box(x,deck+.798,6.99,.343,4.14-deck-.798,.342,trim,finish.pier)
  for(let i=0;i<8;i++)m.box(stair,-.018,7.13+(i+.5)*run,2.11,
    deck-i*rise+.018,run,0x978875,62)
}

function sash(m,x,y,z,pair=false){
  const w=pair?1.746:.937
  m.box(x,y,z+.02,w,1.688,.101,trim)
  m.box(x,y-.034,z+.039,w+.082,.068,.192,paint)
  for(const u of pair?[x-.397,x+.397]:[x]){
    panel(m,u,y+.092,z+.074,.662,1.514,glass,0xcbd4cd)
    if(pair){
      panel(m,u,y+.844,z+.08,.661,.761,finish.blinds,0xe6e6de)
      if(u>x||x>0)panel(m,u,y+.095,z+.08,.661,.71,finish.blinds,0xb3b3ab)
    }
    m.box(u,y+.805,z+.089,.721,.051,.041,paint)
  }
}

function doors(m){
  for(const [x,shopfront] of [[-3.44,false],[2.48,true]]){
    m.box(x,deck,5.182,1.057,2.16,.115,paint)
    panel(m,x,deck+.099,5.244,.813,1.93,glass,shopfront?0xdbdcd9:0x99948d)
    for(const s of [-1,1])m.box(x+s*.136,deck+.1,5.256,.026,1.934,.024,paint)
    for(const y of shopfront?[.44,.78,1.12,1.46,1.8]:[1.57,1.8])
      m.box(x,deck+y,5.264,.822,.027,.026,paint)
    m.box(x+(shopfront?-.433:.433),deck+.935,5.284,.052,.177,.074,iron)
    m.box(x,deck,5.27,1.172,.052,.263,0xb4a995)
  }
  // Narrow notice-covered sidelight beside the glazed right door.
  m.box(1.79,deck,5.184,.381,2.157,.11,paint)
  panel(m,1.79,deck+.15,5.246,.252,1.872,glass)
  for(const [x,y,w,h,c] of [[1.79,.95,.239,.29,0xb9b8a7],[1.79,1.35,.234,.265,trim],
    [2.48,1.43,.246,.282,0xc4c9bc],[2.48,1.87,.197,.104,0xad9363]])
    panel(m,x,deck+y,5.284,w,h,0,c)
  for(const x of [-4.33,-2.57]){
    m.box(x,3.236,5.191,.104,.323,.086,iron)
    m.box(x,3.315,5.29,.123,.181,.13,0xc4aa7c)
    const {rod}=sculpture(m,x,5.29)
    rod([0,3.258,0],[0,3.321,0],.029,.108,iron,5)
    rod([0,3.488,0],[0,3.603,0],.115,.017,iron,5)
  }
}

// Turned white concrete bowls stand on both cheeks of the staircase.
function urn(m,x,y,z){
  const profile=[[.148,0],[.154,.046],[.076,.121],[.164,.174],[.209,.344],[.228,.382],[.175,.382],[.145,.297]]
  for(let i=0;i<8;i++){
    const p=([r,h],j)=>[x+r*Math.sin(j*Math.PI/4),y+h,z+r*Math.cos(j*Math.PI/4)]
    for(let j=1;j<profile.length;j++){
      const a=profile[j-1],b=profile[j]
      m.face(p(a,i),p(a,i+1),p(b,i+1),p(b,i),0,j>5?paint:trim)
    }
    m.face(p(profile[7],i),p(profile[7],i+1),[x,y+.294,z],null,0,0x76614d)
  }
}

function porch(m){
  for(const [a,b] of walls){
    const n=Math.ceil((b-a)/.89),w=(b-a)/n
    for(let i=0;i<n;i++)panel(m,a+w*(i+.5),deck,7.137,w,.49,stone,trim)
  }
  for(const x of piers)m.box(x,4,6.99,.408,.141,.413,paint)
  m.box(center,4.228,7.482,width+.737,.076,.088,trim)
  m.box(center,4.049,7.311,width+.625,.085,.173,0x315444)
  // Scalloped edge of the dark green fabric under the porch gutter.
  for(let i=0;i<57;i++){
    const x=center+(i-28.5)*.2
    m.face([x+.05,3.692,7.373],[x+.15,3.692,7.373],[x+.2,3.737,7.373],[x,3.737,7.373],0,green)
  }
  for(const s of [-1,1]){
    const u=stair+s*1.218,x=stair+s*.89
    m.box(u,-.02,7.672,.347,.974,1.087,0x807262,62)
    m.box(u,-.02,8.606,.347,.436,.783,0x8b7d6b,62)
    urn(m,u,.416,8.748)
    if(s>0)urn(m,u,.954,7.978)
    const {rod}=sculpture(m,x,7.15)
    rod([0,deck+.848,-.042],[0,1.02,1.858],.023,.023,iron)
    for(let j=0;j<=12;j++){
      const z=7.17+1.81*j/12,h=deck-rise*Math.floor((z-7.13)/run)
      const rail=deck+.848-(deck-.172)*(z-7.108)/1.9
      const w=j%12?.018:.042
      m.box(x,h-.017,z,w,rail-h+.017,w,iron)
    }
  }
  for(let i=1;i<=8;i++)m.box(stair,deck-(i-1)*rise-.036,7.124+i*run,2.117,.04,.067,0xb5a58c)
}

export const shop={
  draw(m,b,near){
    m.place(b)
    if(!near){shell(m);return}
    for(const s of [-1,1]){
      const x=center+s*(width/2-.083)
      for(const z of [5.104,-7.065])m.box(x+s*.039,deck,z,.138,6.815-deck,.147,paint)
      m.box(center,6.868,-.985+s*6.48,width+.784,.108,.114,trim)
      m.box(x,4.341,5.223,.068,2.343,.075,paint)
      sculpture(m,x,5.223).rod([0,6.67,0],[0,6.916,.281],.048,.048,paint,6)
    }
    for(const x of [-2.14,1.85])sash(m,x,4.832,5.15,true)
    sash(m,-1.76,2.061,5.15)
    doors(m)
    porch(m)
    // Secondary elevations use the sash spacing and trim of the front.
    for(const s of [-1,1]){
      m.place(shift(b,center+s*width/2,-.985,s*turn))
      for(const x of [-3.87,0,3.87])for(const y of [2.071,4.832])sash(m,x,y,0)
    }
    m.place(shift(b,center,-7.12,Math.PI))
    for(const x of [-2.42,2.42])for(const y of [2.071,4.832])sash(m,x,y,0,true)
    m.place(b)
  },
  collide(solid){
    // The walking surface ends at the foot of the raised porch.
    solid(center,0,width,14.26)
    solid(stair,8.09,2.84,1.92)
  }
}
