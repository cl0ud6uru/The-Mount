// College Street. The upper floor projects past the lower windows. Its
// roof continues over an open gallery at the right-hand gable.
import {shift,turn,gable,panel,concrete,iron,steel} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const siding=0xfff9ee,trim=0xfaf7ee,shutter=0xcdc9bc,shingle=0x987963
const timber=0x796354,cap=0xa08b77,beam=0x5f4e46,cement=0xc7c0b4
const upper=4.58,lower=4.04,deck=2.51,pad=.102
const body=[-.97,-.17,9.1,8.42]
const posts=[[4.86,4.24],[4.86,-1.19],[6.06,.02]]

function shell(m,b){
  m.box(-.97,-.05,-.17,9.06,.268,8.38,0xb2ae9f,concrete)
  m.box(-.97,.206,-.17,9.1,2.167,8.42,siding,finish.siding)
  m.box(-.97,2.373,.1,9.1,2.77,8.96,siding,finish.siding,0,true)
  m.box(-.97,2.33,4.315,9.14,.087,.583,0xe7dfcf,0,0,true)
  m.place(shift(b,-.33,.1,turn))
  gable(m,0,0,9.52,11.09,5.106,2.265,shingle,siding,trim,finish.siding,finish.shingle)
  m.place(b)
  m.box(4.325,5.025,.1,1.513,.101,9.08,0xe6decc,0,0,true)
  for(const z of [-4.64,4.84])m.box(-.33,5.015,z,11.12,.121,.114,trim,0,0,true)
  for(const x of [-5.713,5.055])m.box(x,5.053,.1,.121,.114,9.283,trim,0,0,true)
  for(const x of [-5.503,3.563]){
    m.box(x,.204,4.023,.092,2.146,.093,trim)
    m.box(x,2.417,4.554,.101,2.694,.111,trim)
    m.box(x,.209,-4.361,.087,4.902,.104,trim)
  }
}

// Both floors have a single sash to the left and a wider pair to the
// right. The lower panes are shorter and sit back beneath the overhang.
function windowBay(m,near,x,y,z,w,h,n=1,shutters=true,blind=0){
  const pitch=(w-.062)/n
  if(!near){
    m.box(x,y,z+.021,w,h,.082,trim)
    for(let i=0;i<n;i++)
      panel(m,x+(i-(n-1)/2)*pitch,y+.066,z+.07,pitch-.067,h-.132,87)
    if(shutters)for(const s of [-1,1])
      m.box(x+s*(w*.5+.21),y-.015,z+.036,.36,h+.027,.092,shutter,finish.shutter)
    return
  }
  if(blind)for(let i=0;i<n;i++){
    const depth=(h-.132)*blind
    panel(m,x+(i-(n-1)/2)*pitch,y+h-.066-depth,z+.078,pitch-.07,depth,
      finish.blinds,0xb1b8bf)
  }
  m.box(x,y+h*.484,z+.086,w-.063,.043,.039,trim)
  m.box(x,y-.026,z+.055,w+.057,.057,.163,trim)
  if(shutters)for(const s of [-1,1])
    m.box(x+s*(w*.5+.21),y+h*.474,z+.091,.353,.055,.03,shutter)
}

function openings(m,b,near){
  for(const [x,n] of [[-3.33,1],[1.12,2]]){
    windowBay(m,near,x,3.49,upper,n===1?.946:1.87,1.294,n,true,n===1?.46:.87)
    windowBay(m,near,x,.967,lower,n===1?.91:1.769,1.037,n,true,.37)
  }
  // Two separated upper sashes on the gable facing Old Mill.
  m.place(shift(b,-5.52,0,-turn))
  for(const x of [-2.66,2.33])windowBay(m,near,x,3.412,0,.951,1.28)
  m.place(shift(b,0,-4.38,Math.PI))
  for(const x of [-1.56,2.87])windowBay(m,near,x,3.443,0,1.052,1.267,1,false)
  m.place(shift(b,3.58,0,turn))
  for(const [x,y] of [[-.52,pad],[-1.51,deck]]){
    if(!near){
      m.box(x,y,.027,1.025,2.108,.094,trim)
      panel(m,x,y+.031,.083,.882,2.009,finish.door,0xc9c3b4)
      m.box(x,y,.121,1.048,.037,.31,steel)
    }else{
      m.box(x+.361,y+.923,.132,.069,.076,.107,iron)
      m.box(x-.708,y+1.578,.048,.142,.266,.125,iron)
      m.box(x-.708,y+1.621,.114,.113,.171,.082,0xf3e6b9)
    }
  }
  for(const y of [1.013,3.452])windowBay(m,near,2.68,y,0,.934,1.18,1,false)
  m.place(b)
}

// Rectangular stringers and handrails follow the pitch of the exterior stair.
function slope(m,x,y,Y,w,h,color){
  const a=x-w/2,b=x+w/2,z=1.235,Z=4.653
  const p=[a,y,z],q=[b,y,z],r=[b,Y,Z],s=[a,Y,Z]
  const P=[a,y+h,z],Q=[b,y+h,z],R=[b,Y+h,Z],S=[a,Y+h,Z]
  m.face(s,r,R,S,0,color)
  m.face(q,p,P,Q,0,color)
  m.face(p,s,S,P,0,color)
  m.face(r,q,Q,R,0,color)
  m.face(S,R,Q,P,0,color)
  m.face(p,q,r,s,0,color)
}

function stairs(m,near){
  const rise=(deck-pad)/14,run=3.4/13
  for(let i=0;i<13;i++){
    const y=deck-(i+1)*rise,z=1.245+(i+.5)*run
    if(!near){
      m.box(5.52,y-.069,z,1.184,.069,run-.002,0x95887b,0,0,true)
      panel(m,5.52,y-rise,z+run/2-.031,1.106,rise-.069,0,0x786c60)
    }else m.box(5.52,y-.028,z+run/2,1.173,.034,.041,0xc0b6aa)
  }
  if(near)return
  for(const x of [4.993,6.047]){
    slope(m,x,deck-.339,pad-.08,.087,.198,beam)
    slope(m,x,deck+.778,pad+.911,.113,.083,cap)
    for(const t of [0,.5,1]){
      const y=deck-.194-(deck-pad-.198)*t
      m.box(x,y,1.273+t*3.337,.086,1.029,.088,timber)
    }
  }
}

function balustrade(m,b,x,z,angle,w,near){
  m.place(shift(b,x,z,angle))
  if(!near){
    m.box(0,deck+.771,0,w,.086,.115,cap,0,0,true)
    m.box(0,deck+.062,0,w,.079,.068,timber)
  }else{
    const count=Math.round(w/.151)
    for(let i=1;i<count;i++)m.box((i/count-.5)*w,deck+.129,0,.04,.653,.045,i%3?timber:cap)
  }
  m.place(b)
}

function gallery(m,b,near){
  if(!near){
    m.box(4.985,-.049,1.967,2.914,pad+.049,6.686,cement,concrete)
    m.box(6.468,-.039,3.24,.134,.341,4.194,0xbdb5a5,concrete)
    m.box(4.246,deck-.185,1.545,1.36,.185,5.54,timber,0,72,true)
    m.box(5.535,deck-.171,.612,1.218,.171,1.266,timber,0,72,true)
    for(const [x,z] of posts)m.box(x,pad,z,.117,deck-pad+.906,.122,beam)
    m.box(4.868,deck+.862,4.244,.099,1.681,.098,timber)
    m.box(4.869,deck+.862,-1.192,.099,1.681,.098,timber)
    m.box(4.246,deck-.265,4.254,1.396,.13,.147,beam)
    m.box(4.238,deck-.25,-1.187,1.37,.11,.132,beam)
    m.box(3.875,pad,3.21,.51,.894,.523,0x363330)
    m.box(3.875,.986,3.21,.562,.072,.565,0x24272a)
  }
  balustrade(m,b,4.235,4.252,0,1.333,near)
  balustrade(m,b,4.871,2.76,turn,3.025,near)
  balustrade(m,b,6.058,.627,turn,1.223,near)
  balustrade(m,b,5.474,.016,0,1.204,near)
  balustrade(m,b,4.864,-.585,turn,1.213,near)
  balustrade(m,b,4.226,-1.192,0,1.311,near)
  stairs(m,near)
}

function details(m){
  // Flag on the visible gallery post. The shared flag tile hangs from an
  // angled bracket, with the hoist against the pole on both faces.
  const {rod}=sculpture(m,0,0)
  rod([4.875,3.781,4.232],[5.977,4.493,4.829],.023,.017,steel)
  const a=[4.996,3.859,4.298],b=[5.948,4.475,4.814]
  const c=[5.61,3.208,5.105],d=[4.994,3.238,4.576]
  m.face(a,d,c,b,75)
  m.face(b,c,d,a,75)
  m.box(-5.13,1.961,4.106,.296,.306,.175,0x9d9e92)
  m.box(-5.13,2.016,4.211,.155,.184,.062,steel)
  m.box(-5.81,-.057,2.856,.564,1.292,1.178,0xaaa698,concrete)
  m.box(-5.764,1.122,2.816,.659,.116,1.302,cement)
  for(let i=0;i<7;i++)m.box(4.251,deck-.236,-.647+i*.694,1.312,.063,.048,beam)
}

export const bend17={
  x:370.66,z:369.01,angle:-.66548,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)details(m)
    else shell(m,b)
    openings(m,b,near)
    gallery(m,b,near)
  },
  collide(solid,post){
    solid(...body)
    solid(5.52,2.945,1.184,3.418)
    solid(6.468,3.24,.134,4.194)
    solid(-5.81,2.856,.564,1.178)
    solid(3.875,3.21,.562,.565)
    for(const [x,z] of posts)post(x,z,.081)
  },
  plan({patch,walk}){
    // The unstriped, worn gravel drive opens out to the bend. Keep the
    // hydrant on its grass shoulder and the continuation at right clear.
    const gravel=0xaaa8a0
    patch([[-4.82,9.011],[-1.994,5.933],[3.534,4.585],[3.534,10.156]],-.009,gravel,surface.gravel)
    patch([[3.534,10.156],[3.534,4.585],[8.32,5.162],[8.32,11.157]],-.009,gravel,surface.gravel)
    patch([[8.32,8.05],[8.32,5.162],[14.704,3.728],[14.74,5.396]],-.009,gravel,surface.gravel)
    // Small breaks in the gravel between the worn wheel tracks.
    for(const [u,v,w,d] of [[.57,6.94,.14,.16],[.84,7.45,.25,.19],[.75,8.34,.17,.4],
      [3.54,6.18,.21,.19],[3.65,6.63,.15,.16],[3.53,7.35,.39,.4],[3.2,7.86,.19,.28],
      [3.67,8.18,.28,.27],[3.29,8.54,.21,.17],[3.89,8.67,.16,.19],[3.61,9.48,.27,.32],
      [6.79,7.97,.23,.36],[7.14,7.43,.31,.21],[7.2,8.31,.15,.28],[7.42,9.15,.2,.38]])
      for(const [dx,dz,r] of [[0,0,.48],[.38,-.65,.27],[-.57,.42,.22]]){
        const x=u+dx*w,z=v+dz*d
        patch([[x-r*w,z+.05*d],[x+.06*w,z-r*d],[x+r*w,z-.08*d],[x+.13*w,z+r*d]],
          -.002,w>.22?0x909052:0x9c965d,surface.grass)
      }
    walk(5.481,5.439,1.622,.451)
  }
}
