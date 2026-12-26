// The service courts behind Evans Lane. Positive Z points down each approach.
// Heights use the two roof planes, ignoring the high returns from the maples.
import {gable,shift,turn,panel,glass,iron,metal,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const chalk=0xf3f1e9,base=0xa59f96,seam=0xb9bcb8
const roofs=[
  // wall width, depth, eave, rise, siding, shingles, bay center and width
  [7.71,7.38,2.145,1.08,0xe3e2dc,0x8b7469,-.467,5.09],
  [8.139,8.431,2.164,.998,0xe2e2dd,0xaaaead,.027,5.581],
  [7.52,7.583,2.27,1.217,0xb5b5a5,0x777777,-.44,5.168]
]

function garage(m,b,near,k){
  const [w,d,e,r,side,roof,x,width]=roofs[k],z=d/2
  m.place(b)
  if(!near){
    m.box(0,-.052,0,w,.231,d,base,concrete)
    m.box(0,.179,0,w,e-.166,d,side,finish.siding)
    gable(m,0,0,w+.389,d+.385,e,r,roof,side,chalk,finish.siding,finish.shingle)
    panel(m,x,.013,z+.012,width+.2,2.107,0,0x6c6b66)
    panel(m,x,.027,z+.029,width,2.022,finish.panel,chalk)
    if(k!==1){
      panel(m,2.949,.038,z+.018,1.039,2.033,0,chalk)
      panel(m,2.949,.063,z+.035,.883,1.93,finish.door,k===2?0x919482:0xd7d8d4)
    }
  }else{
    for(const s of [-1,1]){
      m.box(x+s*(width/2+.081),.003,z+.044,.118,2.139,.121,chalk)
      m.box(s*(w/2+.161),e-.065,0,.128,.127,d+.274,chalk)
      for(const t of [-1,1])m.box(s*(w/2-.016),.047,t*(z+.021),.112,e-.034,.083,chalk)
      m.box(s*(w/2+.025),.036,-z+.208,.074,e-.018,.092,0xbabdb7)
    }
    m.box(x,2.083,z+.058,width+.318,.11,.16,chalk)
    for(const y of [.512,1.018,1.522])panel(m,x,y,z+.046,width,.024,0,seam)
    m.box(x,.815,z+.055,.184,.036,.063,iron)
    if(k!==1)m.box(3.256,.94,z+.064,.052,.117,.079,iron)
    m.box(x,e+.191,z+.101,.219,.107,.159,iron)
    panel(m,x,e+.191,z+.183,.182,.073,0,0xf8edce)
    m.box(0,.001,z+.112,w-.137,.029,.266,base,0,concrete)
  }
  if(k){
    m.place(shift(b,-w/2,0,-turn))
    for(const a of k===1?[-.94,2.386]:[-1.989,1.216]){
      if(!near){
        panel(m,a,1.106,.015,1.042,.806,0,chalk)
        panel(m,a,1.182,.024,.9,.655,glass)
      }else{
        panel(m,a,1.522,.041,.907,.042,0,chalk)
        m.box(a,1.073,.046,1.074,.06,.118,chalk)
      }
    }
  }
}

// An open metal cover next to the brown roof. Rolled lower edges and
// widely spaced frames leave the center clear right through to the grass.
const frames=[-3.094,-.229,2.659]
function shelter(m,b,near){
  m.place(shift(b,6.191,-.217))
  if(!near){
    for(const s of [-1,1]){
      const a=3.109*s,X=2.068*s
      m.face([X,2.138,a],[X,2.138,-a],[0,2.656,-a],[0,2.656,a],metal,0xad4937)
      m.face([0,2.615,a],[0,2.615,-a],[X,2.097,-a],[X,2.097,a],0,0xb88a75)
      m.face([X,1.951,a],[X,1.951,-a],[X,2.138,-a],[X,2.138,a],0,0x933b31)
      for(const t of [-1,1]){
        const z=t*3.109
        const rim=[[X,2.097,z],[0,2.615,z],[0,2.656,z],[X,2.138,z]]
        m.face(...(t===s?rim.reverse():rim),0,0x78372f)
      }
      for(const z of frames)m.box(1.993*s,-.024,z+.217,.077,2.142,.078,0xb1afa8)
    }
    return
  }
  for(const s of [-1,1])m.box(1.993*s,.027,0,.106,.066,6.038,0x989794)
  for(const z of frames)m.box(0,2.054,z+.217,4.012,.072,.076,0xb1b1ab)
}

// Two small storage roofs beside the long drives. The outer courses
// break more sharply than the crown.
function sideShed(m,b,near,pale){
  const x=pale?-6.371:-7.873,z=pale?-1.184:-.424
  const w=pale?2.867:2.811,d=pale?4.185:3.944
  m.place(shift(b,x,z,pale?0:turn))
  const color=pale?0xe1e4dd:0x856454,h=1.813
  if(!near){
    m.box(0,-.031,0,w,h+.038,d,color,finish.siding)
    const a=d/2+.102
    for(const s of [-1,1]){
      const lip=w*.527*s,k=w*.331*s,A=s*a
      m.face([lip,h,A],[lip,h,-A],[k,2.338,-A],[k,2.338,A],finish.shingle,0xa2a5a2)
      m.face([k,2.338,A],[k,2.338,-A],[0,2.672,-A],[0,2.672,A],finish.shingle,0xb2b5b3)
      const Z=d*.5*s
      m.face([-lip,h,Z],[lip,h,Z],[k,2.338,Z],[-k,2.338,Z],finish.siding,color)
      m.face([-k,2.338,Z],[k,2.338,Z],[0,2.672,Z],null,finish.siding,color)
    }
    panel(m,0,.033,d/2+.019,1.852,1.947,finish.panel,pale?chalk:0x74533e)
    return
  }
  for(const u of [-.946,0,.946])m.box(u,.02,d/2+.051,.064,1.951,.061,chalk)
  m.box(0,1.94,d/2+.054,1.978,.084,.083,chalk)
  for(const u of [-.105,.105])m.box(u,.817,d/2+.11,.034,.159,.072,iron)
}

// Cross sections start at the exact boundary of the front house paving.
function strip(patch,rows,tint,finish,y){
  for(let i=1;i<rows.length;i++){
    const [a,b,c,d]=rows[i-1],[x,z,u,v]=rows[i]
    patch([[x,z],[u,v],[c,d],[a,b]],y,tint,finish)
  }
}
const redCover={
  x:96.55,z:-123.59,angle:.96812,open:true,
  draw(m,b,near){garage(m,b,near,0);shelter(m,b,near)},
  collide(solid,post){
    solid(0,0,7.71,7.38)
    for(const s of [-1,1])for(const z of frames)post(6.191+s*1.993,z,.069)
  },
  plan({area,patch}){
    patch([[-3.399,8.54],[1.722,8.94],[1.2606,10.561],[-3.3596,10.5695]],-.009,0x555354,surface.old)
    patch([[-3.779,3.635],[3.996,3.635],[4.118,9.133],[-3.399,8.54]],-.01,0xc4bcb0,surface.stone)
    patch([[3.996,2.921],[8.139,2.921],[7.21,10.905],[4.118,9.133]],-.01,0xc4bcb0,surface.stone)
    patch([[1.722,8.94],[4.118,9.133],[7.21,10.905],[1.2606,10.561]],-.01,0xc4bcb0,surface.stone)
    area(6.182,-.127,3.977,6.119,0,0xa8a49b,surface.old,-.013)
    area(.066,6.094,.025,5.008,0,0x998f86,surface.stone,-.006)
    area(2.108,6.2,11.436,.028,-.048,0x998f86,surface.stone,-.005)
  }
}
const bend={
  x:96.69,z:-146.12,angle:1.15084,open:true,
  draw(m,b,near){garage(m,b,near,1);sideShed(m,b,near,true)},
  collide(solid){
    solid(0,0,8.139,8.431)
    solid(-6.371,-1.184,2.867,4.185)
  },
  plan({patch,area}){
    strip(patch,[[-9.8807,24.0701,-6.4377,24.7],[-9.788,21.193,-6.338,21.524],
      [-9.248,18.147,-5.937,19.108],[-8.268,15.671,-5.112,16.976],
      [-6.878,13.238,-3.851,14.996],[-5.298,10.886,-2.219,12.778],
      [-4.199,8.846,-.549,10.633],[-3.498,6.669,1.362,8.727],
      [-3.322,4.161,3.295,4.161]],0x89847e,surface.old,-.009)
    area(-6.371,1.329,2,.867,0,0xb5b2ad,surface.stone,-.008)
  }
}
const paleCourt={
  x:115.87,z:-149.22,angle:1.11973,open:true,
  draw(m,b,near){garage(m,b,near,2);sideShed(m,b,near,false)},
  collide(solid){
    solid(0,0,7.52,7.583)
    solid(-7.873,-.424,3.944,2.811)
  },
  plan({area,patch}){
    strip(patch,[[-4.7315,11.1642,-1.1223,11.7083],[-4.824,8.911,1.169,9.911],
      [-4.768,6.18,2.458,7.38],[-4.656,3.739,3.432,3.739]],0xc2b9a7,surface.stone,-.009)
    area(-.604,6.403,7.255,.031,-.154,0x9d968b,surface.stone,-.005)
  }
}
export const evansRear=[redCover,bend,paleCourt]
