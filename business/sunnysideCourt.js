// Sunnyside Drive, north side. Survey footprints and the Kentucky Phase 3
// roof and pavement plan. The elevations and opening details are estimates.
import {turn,shift,gable,metal,concrete,panel,shrub} from './kit.js'
import {surface} from '../pavement.js'

const linen=0xf0ede2,putty=0xd5cebf,dark=0x3e4344,lead=0x555b60,blueGrey=0x465a63
const clay=0x884d38,pine=0x385451,oak=0x80604a
function block(m,x,z,w,d,h,tint,skin){
  m.box(x,-.053,z,w+.029,.383,d+.035,0xa39d91,concrete)
  m.box(x,.328,z,w,h-.328,d,tint,skin)
}
function landing(m,x,z,w,d){
  m.box(x,-.041,z,w,.378,d,0xc6bbab,concrete,concrete)
}
function lintel(m,x,z,y,w){
  m.box(x,y,z+.092,w+.157,.083,.217,linen)
}
function windowGroup(m,u,z,w,parts,near,shutter,y=.997,h=1.435){
  if(!near){
    m.box(u,y,z+.021,w,h,.101,linen)
    const span=(w-.072)/parts
    for(let j=0;j<parts;j++){
      const x=u+(j+.5-parts/2)*span
      panel(m,x,y+.067,z+.081,span-.064,h-.135,parts===3&&j===1?81:87)
    }
    return
  }
  lintel(m,u,z,y-.058,w)
  if(shutter)for(const s of [-1,1]){
    const x=u+s*(w*.5+.171)
    m.box(x,y,z+.034,.279,h,.078,shutter,5)
    for(const a of [.063,h-.113])m.box(x,y+a,z+.084,.285,.046,.033,shutter)
  }
}
function lamp(m,x,z){
  m.box(x,1.86,z+.078,.155,.372,.156,dark)
  m.box(x,1.913,z+.163,.114,.248,.076,0xffe2a9)
  m.box(x,2.208,z+.115,.201,.047,.241,dark)
}
function entry(m,x,z,tint,near){
  if(!near){
    m.box(x,.309,z+.034,1.207,2.257,.128,linen)
    panel(m,x,.364,z+.107,.999,2.098,0,tint)
    panel(m,x,1.325,z+.118,.743,1.016,81)
    return
  }
  for(const s of [-1,1]){
    m.box(x+s*.206,.493,z+.119,.327,.635,.041,tint)
    m.box(x+s*.368,1.302,z+.134,.049,1.073,.049,linen)
  }
  for(const y of [1.302,1.799,2.326])m.box(x,y,z+.133,.753,.049,.049,linen)
  m.box(x+.42,1.163,z+.165,.063,.187,.095,0xd0af77)
  m.box(x,.337,z+.512,1.117,.023,.553,0x695342)
  lamp(m,x-.896,z)
}
function pipe(m,x,z,h){
  m.box(x,.144,z+.063,.092,h-.153,.088,0xddd9d1)
  m.box(x,.066,z+.193,.098,.101,.348,0xbbbcb4)
}
function shortRail(m,x,z,d){
  m.box(x,.322,z+d/2,.081,.922,.087,dark)
  m.box(x,1.217,z,.074,.059,d+.105,dark)
  m.box(x,.469,z,.043,.037,d,dark)
  const n=Math.ceil(d/.19)
  for(let i=0;i<n;i++)m.box(x,.496,z+(i/n-.5)*d,.028,.729,.027,dark)
}

// Long pale auxiliary roof across the court. Its two doors face the apron.
// The southern side of the concrete is drawn with the main house.
const bays=[-2.067,2.059]
const workshop={
  x:101.75,z:587.05,angle:.46993,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.041,0,9.086,.268,14.295,0xb4ac9e,concrete)
      m.box(0,.217,0,9.03,2.832,14.26,0xd8d8ce,63)
      gable(m,0,0,9.697,14.941,3.027,1.248,0xd2d4d3,0xe0dfd6,linen,63,metal)
      panel(m,0,3.259,7.319,.958,.499,5,0x8b9393)
      m.box(0,4.349,0,.196,.089,14.979,0xb9bcb8)
    }
    for(const x of bays){
      if(!near){
        m.box(x,.014,7.161,3.906,2.713,.132,lead)
        panel(m,x,.058,7.237,3.688,2.496,0,0xe0ded7)
      }else{
        for(let j=1;j<6;j++)panel(m,x,.046+j*.416,7.247,3.688,.02,0,0xa4998c)
        for(const s of [-1,1])m.box(x+s*1.888,.012,7.25,.096,2.678,.109,linen)
        lintel(m,x,7.208,2.657,3.754)
        m.box(x,.042,7.266,3.7,.069,.089,dark)
        m.box(x,.671,7.293,.268,.059,.068,lead)
        for(const q of [-1.337,-.445,.445,1.337]){
          panel(m,x+q,2.181,7.258,.701,.311,0,linen)
          panel(m,x+q,2.218,7.266,.616,.231,81)
        }
      }
    }
    for(const s of [-1,1]){
      m.place(shift(b,s*4.515,0,turn*s))
      for(const u of [-2.486,2.481])windowGroup(m,u,0,1.607,2,near,null,1.652,.796)
      if(s>0){
        if(!near){
          m.box(-5.239,.077,.02,1.151,2.211,.131,linen)
          panel(m,-5.239,.113,.095,.978,2.094,68)
          m.box(-5.239,.001,.541,1.423,.105,1.121,0xc3bbaa,concrete,concrete)
        }else lamp(m,-6.068,0)
      }
    }
    m.place(b)
    if(!near)return
    lamp(m,0,7.143)
    for(const s of [-1,1]){
      m.box(s*4.816,2.903,0,.176,.146,14.948,linen)
      pipe(m,s*4.318,7.13,3.03)
      for(const t of [-1,1])m.box(s*4.492,.211,t*7.114,.127,2.834,.122,linen)
    }
  },
  collide(solid){solid(0,0,9.03,14.26)}
}

const cornerBeds=[[-9.471,8.687,.695,.876],[-8.024,8.676,.619,.708],[-6.571,8.669,.732,.797],
  [-4.941,8.751,.79,.849],[-3.567,8.733,.473,.576],[4.472,8.663,.563,.686],
  [5.872,8.603,.74,.938],[7.619,8.741,.771,.808],[9.3,8.658,.768,.904]]
function cornerRoof(m,b){
  block(m,0,3.05,21.42,9.8,3.082,0xdedccb,16)
  block(m,-6.675,-4.89,8.07,6.08,3.071,0xdedccb,16)
  m.place(shift(b,0,3.05,turn))
  gable(m,0,0,10.553,22.206,3.056,1.873,0x464e56,putty,linen,16)
  m.place(b)
  gable(m,-6.674,-2.49,8.781,11.742,3.05,1.56,0x424950,putty,linen,16)
  // Small roof penetrations on the dark planes.
  for(const [x,y,z] of [[-4.41,4.114,5.014],[1.288,4.302,.984],[7.791,4.531,3.87]]){
    m.box(x,y,z,.178,.591,.183,0x9b9b94)
    m.box(x,y+.567,z,.255,.058,.257,lead)
  }
  landing(m,.631,9.033,5.349,2.26)
  m.box(.851,.003,10.387,1.849,.17,.463,0xbbac99,concrete,concrete)
  landing(m,5.223,-2.486,2.19,1.372)
  m.box(5.223,.004,-3.368,1.663,.169,.43,0xb2a696,concrete,concrete)
  landing(m,-1.933,-5.419,1.486,2.151)
  m.box(-.976,.003,-5.419,.451,.17,1.55,0xb2a696,concrete,concrete)
}
function yard({patch}){
  // Each station is the left and right edge of the same pour. The broad
  // garage apron narrows into the lane at the northeast corner of the house.
  const rows=[
    [[2.087,-22.941],[12.241,-22.668]],
    [[2.222,-18.13],[12.63,-18.28]],
    [[.381,-13.218],[12.662,-14.801]],
    [[2.526,-10.018],[13.007,-11.332]],
    [[5.513,-8.975],[13.902,-8.993]],
    [[8.11,-7.343],[15.154,-5.809]],
    [[10.156,-5.936],[16.338,-2.807]],
    [[11.939,-3.628],[16.629,.36]],
    [[11.794,2.513],[16.924,4.215]],
    [[11.64,7.597],[16.789,8.02]],
    [[11.583,13.401],[16.503,13.401]],
    [[11.612,18.969],[16.276,18.952]],
    [[10.156,24.568],[17.72,24.279]]
  ]
  for(let i=1;i<rows.length;i++){
    const [a,b]=rows[i-1],[c,d]=rows[i]
    patch([a,b,d,c],-.009,[0xcac0aa,0xcec3b0,0xc8bda9][i%3],surface.stone)
  }
  // The short return walks meet a rounded pad in the lawn behind the house.
  const cx=2.456,cz=-6.973
  const point=i=>[cx+2.646*Math.cos(i*Math.PI/8),cz+2.234*Math.sin(i*Math.PI/8)]
  for(let i=0;i<16;i+=2)patch([[cx,cz],point(i),point(i+1),point(i+2)],.004,0xc1b5a4,surface.old)
  patch([[-1.141,-6.051],[.38,-7.371],[1.539,-6.782],[-1.138,-4.804]],.011,0xc2b9a9,surface.stone)
  patch([[4.609,-3.232],[5.88,-3.232],[6.569,-9.764],[5.405,-9.891]],.012,0xc8bdaa,surface.stone)
  patch([[3.991,-7.151],[5.817,-6.948],[5.703,-5.876],[3.931,-6.069]],.009,0xc3b6a2,surface.stone)
  patch([[1.85,-8.973],[2.136,-10.75],[3.42,-10.628],[3.05,-8.811]],.009,0xc6bba8,surface.stone)
}
const corner={
  x:109.98,z:616.59,angle:.49584,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)cornerRoof(m,b)
    for(const [x,w,n] of [[-8.46,1.594,1],[-4.496,2.311,2],[4.669,1.426,1],[8.033,2.447,2]])
      windowGroup(m,x,7.95,w,n,near,pine)
    windowGroup(m,-1.448,7.95,1.147,1,near)
    entry(m,.851,7.95,pine,near)
    m.place(shift(b,0,-1.85,Math.PI))
    for(const x of [-8.138,-1.749,.814])windowGroup(m,x,0,1.296,1,near)
    entry(m,-5.223,0,clay,near)
    m.place(shift(b,-2.64,-5.419,turn))
    entry(m,0,0,clay,near)
    m.place(shift(b,-6.675,-7.93,Math.PI))
    windowGroup(m,.54,0,2.573,2,near,pine)
    if(!near)panel(m,0,3.431,.277,.726,.477,7,linen)
    for(const s of [-1,1]){
      m.place(shift(b,s*10.71,3.05,s*turn))
      for(const u of [-2.336,1.683])windowGroup(m,u,0,1.322,1,near)
      if(s<0)windowGroup(m,-8.314,0,1.567,1,near)
      if(!near)panel(m,0,3.511,.251,.791,.514,7,linen)
    }
    m.place(b)
    if(!near)return
    m.box(0,2.931,8.292,22.191,.143,.148,linen)
    for(const x of [-10.479,10.479])pipe(m,x,7.95,3.048)
    for(const x of [-1.921,3.182])shortRail(m,x,9.094,2.029)
    for(const x of [-1.283,2.76]){
      m.box(x,.343,10.09,1.067,.893,.083,oak,63)
      m.box(x,1.203,10.09,1.116,.085,.123,linen)
    }
    for(const p of cornerBeds)shrub(m,...p)
  },
  plan:yard,
  collide(solid,post){
    solid(0,3.05,21.42,9.8)
    solid(-6.675,-4.89,8.07,6.08)
    for(const x of [-1.921,3.182])solid(x,9.094,.086,2.029)
    for(const x of [-1.283,2.76])solid(x,10.09,1.067,.087)
    for(const [x,z,r,h] of cornerBeds)if(h>.864)post(x,z,r*.58)
  }
}

// The adjoining plan at x=127.27 already supplies the long driveway on the
// east side of this house. Keep the front landing and walk on its west edge.
const narrow={
  x:135.08,z:606.21,angle:.52154,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      block(m,0,0,10.01,13.48,2.994,0xe0d4c3,16)
      gable(m,0,0,10.664,14.166,2.976,1.879,0x85877e,0xe7ded0,linen,16)
      m.place(shift(b,2.64,-4.512,turn))
      gable(m,0,0,4.935,5.403,2.967,1.144,0x797e79,0xe7ded0,linen,16)
      m.place(b)
      landing(m,.824,7.217,2.218,1.006)
      m.box(.824,.004,7.914,1.687,.174,.417,0xb6a893,concrete,concrete)
      m.box(-2.591,3.668,1.883,.221,.665,.221,0xa8a597)
      m.box(-2.591,4.31,1.883,.293,.088,.289,lead)
      panel(m,0,3.543,7.008,.816,.495,7,linen)
    }
    windowGroup(m,-2.483,6.74,2.497,3,near,blueGrey)
    windowGroup(m,3.32,6.74,1.305,1,near,blueGrey)
    entry(m,.824,6.74,blueGrey,near)
    for(const s of [-1,1]){
      m.place(shift(b,5.005*s,0,s*turn))
      for(const x of [-4.506,-1.309,2.316,4.817])windowGroup(m,x,0,1.158,1,near)
    }
    m.place(shift(b,0,-6.74,Math.PI))
    for(const x of [-3.139,.2,3.16])windowGroup(m,x,0,1.353,1,near)
    m.place(b)
    if(!near)return
    for(const s of [-1,1]){
      m.box(s*5.294,2.863,0,.122,.138,14.103,linen)
      pipe(m,s*4.806,6.74,2.964)
    }
    for(const u of [-4.424,-3.217,-1.927,-.831])shrub(m,u,7.461,.501,.731)
    m.box(1.864,.336,7.236,.078,.853,.085,dark)
    m.box(1.864,1.174,7.003,.082,.063,.578,dark)
  },
  plan({patch}){
    // Fill the short strip between the shared apron and Sunnyside's bend.
    // Tuck its edges below the existing concrete and the road surface.
    patch([[5.931,21.297],[11.61,20.911],[11.685,21.156],[5.932,21.942]],-.012,0xb9b3a6,surface.stone)
    patch([[4.44,21.423],[5.931,21.297],[5.932,21.942],[4.415,21.777]],-.012,0xb9b3a6,surface.stone)
    patch([[-.003,7.977],[1.698,7.977],[1.719,8.149],[.057,9.272]],.003,0xbcb1a1,surface.stone)
    patch([[.057,9.272],[1.719,8.149],[5.526,8.027],[5.508,9.184]],.003,0xbcb1a1,surface.stone)
  },
  collide(solid,post){solid(0,0,10.01,13.48);post(1.864,7.236,.056)}
}
export const sunnysideCourt=[corner,workshop,narrow]
