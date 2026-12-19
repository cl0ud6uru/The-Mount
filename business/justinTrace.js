// The private drive across from Branham Way bends slightly as it enters
// the parking court. All three roofs face the road, on different axes.
import {shift,turn,white,black,steel,metal,concrete,gable,panes,panel,entrance,
  courses,shrub,vent,pot} from './kit.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'

const bone=0xd8d5cb,blackTrim=0x241f21,dove=0xb3a696,silver=0xbcbeb7
const center=-.46,half=7.066,front=10.53

// Split-face limestone in thin, irregular courses. Clip it to the
// two picture windows and the angles of the black rakes at the corners.
function limestone(m){
  const shades=[0xd1bca2,0xb29c85,0xe1cbae,0xb4987b,0xccb396,0xd9bfa5,0xb49a80,0x947965]
  let seed=10424
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  let y=.021,i=0
  while(y<3.921){
    const h=[.103,.142,.082,.119,.094,.126][i++%6]
    const outer=Math.min(half,7.458-(y+h-2.958)/.423)
    const inner=y>2.367?4.582:.939
    for(const s of [-1,1]){
      let u=inner
      const glazed=y>.641&&y<2.367
      while(u<outer-.012){
        if(glazed&&u>=1.628&&u<4.581){u=4.582;continue}
        const end=Math.min(u+.171+rand()*.487,outer,glazed&&u<1.628?1.628:Infinity)
        const x=s*u,X=s*end,z=front+.016+rand()*.018
        const l=Math.min(x,X)+.005,r=Math.max(x,X)-.005
        if(l<r)m.face([l,y,z],[r,y,z],[r,y+h-.009,z],[l,y+h-.009,z],0,shades[Math.floor(rand()*shades.length)])
        u=end
      }
    }
    y+=h
  }
}
function privacy(m,b,x,z,length,near){
  m.place(shift(b,x,z,turn))
  const n=Math.ceil(length/2.348)
  if(!near){
    for(let j=0;j<n;j++)
      m.box((j+.5-n/2)*length/n,.033,0,length/n,1.751,.079,j%3===0?0xbac0be:0xa7adae,72)
  }else{
    for(let i=0;i<=n;i++)m.box((i/n-.5)*length,.01,0,.136,1.841,.145,0x675648)
    for(const h of [.327,1.443])m.box(0,h,.063,length,.111,.056,0x766355)
  }
  m.place(b)
}
const partitions=[[-10.036,24.59,33.22],[8.226,28.184,35.286]]

function lounge(m,b,near){
  for(const [x,z,d] of partitions)privacy(m,b,x,z,d,near)
  const f=shift(b,center,0)
  m.place(f)
  if(!near){
    m.box(0,-.026,0,2*half,3.077,2*front,dove,63)
    gable(m,0,0,14.916,21.392,2.958,3.156,0x464244,dove,blackTrim,63,metal)
    // The central siding is uninterrupted over the portico. The stone
    // corner piers climb higher than the heads of the windows.
    m.box(0,.014,front+.004,14.131,2.385,.009,0x9b836b)
    for(const s of [-1,1]){
      m.box(s*half,2.911,0,.43,.159,21.281,blackTrim)
      m.box(s*6.997,.029,front+.074,.108,2.949,.104,blackTrim)
      m.box(s*5.809,2.389,front+.009,2.378,.774,.008,0x99836e)
      panes(m,3.105*s,.691,front+.095,2.996,1.748,3,silver,1,83)
      m.box(3.105*s,.611,front+.101,3.051,.089,.205,0xd6c7ad)
      m.box(s*1.409,.019,12.081,.221,2.947,.221,blackTrim)
      m.box(s*1.409,.036,12.081,.253,.161,.253,black)
      m.box(s*1.409,2.694,11.36,.242,.231,1.812,blackTrim,0,0,true)
      m.box(s*1.479,.024,front+.096,.172,2.74,.169,blackTrim)
      shrub(m,s*5.791,11.222,.566,.576)
    }
    m.box(0,2.697,12.09,3.06,.216,.221,blackTrim,0,0,true)
    gable(m,0,11.391,3.931,2.014,2.879,.779,blackTrim,dove,blackTrim,63,metal)
    m.box(0,2.811,11.391,3.259,.081,1.783,bone,0,0,true)
    m.box(0,2.888,12.342,3.861,.081,.132,blackTrim)
    entrance(m,0,.045,front+.128,1.933,2.408,silver)
    shrub(m,6.273,11.549,.856,4.452)
  }else{
    limestone(m)
    m.sign(-.451,1.488,front+.249,.264,.104,{text:'10424',ink:'#f5ecda'})
    for(const x of [-.213,.213]){
      m.box(x,2.741,11.379,.131,.087,.131,black)
      m.box(x,2.723,11.379,.102,.024,.103,0xffefba,0,0,true)
    }
    for(let i=-16;i<=16;i++){
      const x=i*.274
      const h=6.035-Math.abs(x)*.423-2.391
      m.box(x,2.391,front+.047,.021,h,.026,0xa09180)
    }
    for(const s of [-1,1]){
      m.place(shift(f,s*half,0,s*turn))
      courses(m,0,.016,.011,2*front,2.889,dove,63,4.211)
    }
    m.place(shift(f,0,-front,Math.PI))
    m.box(-2.251,.013,.076,1.122,2.235,.135,blackTrim)
    m.box(-2.251,.026,.142,1.031,2.168,.059,bone)
    m.box(-1.903,.947,.207,.153,.057,.064,steel)
    vent(m,3.89,.026,.738,1.044,.976,.936)
  }
  m.place(b)
}

const council={
  x:32.95,z:453.04,angle:1.22328,draw:lounge,outline:[center,0,half*2,front*2],
  collide(solid,post){
    for(const [x,z,d] of partitions)solid(x,z,.143,d)
    for(const s of [-1,1])solid(center+s*1.409,12.081,.249,.249)
    post(center+6.273,11.549,.352)
    solid(center-3.89,-front-.738,1.175,1.112)
  },
  plan({area,row,walk,tree}){
    area(-.891,31.483,18.233,41.712,0,0x6e6c69,surface.old,-.006)
    area(2.572,53.38,7.633,10.299,.321,0x777470,surface.old,-.007)
    area(3.783,65.39,6.812,19.376,0,0x777470,surface.old,-.009)
    walk(center,11.672,10.796,2.376)
    walk(center,12.987,3.796,.378)
    row(-6.585,30.81,12,-turn,[1,2,4,7,9,10],2.917,0)
    row(5.456,30.81,12,-turn,[0,3,4,7,10,11],2.917)
    tree(-3.844,11.934,5.87,1)
    tree(-10.92,27.871,8.867)
    tree(-10.877,39.851,8.765)
  }
}

// Shared colours on the blue bungalow and its separate garage. The survey
// includes the depth of the open front porch and the width of the carport.
const blue=0x34567e,seam=0x797c85,porcelain=0xf4f0e6,ochre=0xe5ac25
function sheet(m,halfWidth,z,y,Z,Y){
  const a=[-halfWidth,y,z],b=[halfWidth,y,z],c=[halfWidth,Y,Z],d=[-halfWidth,Y,Z]
  const upper=([x,v,u])=>[x,v+.099,u]
  m.face(upper(a),upper(b),upper(c),upper(d),metal,seam)
  m.face(d,c,b,a,0,bone)
  m.face(a,upper(a),upper(d),d,0,porcelain)
  m.face(c,upper(c),upper(b),b,0,porcelain)
  m.face(a,b,upper(b),upper(a),0,porcelain)
  m.face(c,d,upper(d),upper(c),0,porcelain)
}
function roof(m,b){
  const profile=[[6.742,2.783],[2.366,3.548],[-.868,5.513],[-4.561,3.417],[-7.291,2.584]]
  for(let i=1;i<profile.length;i++)sheet(m,4.89,...profile[i-1],...profile[i])
  // The dormer is a single shallow shed with three sash windows.
  sheet(m,2.247,3.524,5.009,-.863,5.522)
  m.box(0,3.362,3.262,4.183,1.657,.109,blue,16)
  m.box(0,3.328,3.341,4.321,.098,.132,porcelain)
  panes(m,0,3.506,3.384,2.309,1.383,3,porcelain,2)
  for(const s of [-1,1]){
    m.place(shift(b,s*4.444,0,s*turn))
    const point=(z,y)=>[-s*z,y,0]
    const top=[[3.795,3.29],...profile.slice(1,4),[-6.685,2.769]]
    for(let i=1;i<top.length;i++){
      const [z,y]=top[i-1],[v,h]=top[i]
      const a=point(z,2.677),c=point(v,h),d=point(z,y),e=point(v,2.677)
      if(s<0)m.face(e,a,d,c,16,blue)
      else m.face(a,e,c,d,16,blue)
    }
    m.place(shift(b,s*2.067,0,s*turn))
    const a=point(3.295,3.347),c=point(-.868,5.524),d=point(3.295,5.041)
    m.face(a,s>0?c:d,s>0?d:c,null,16,blue)
    m.box(-s*3.298,3.368,.021,.087,1.643,.12,porcelain)
  }
  m.place(b)
}

function bench(m,b,s){
  m.place(shift(b,4.041*s,5.141,-s*turn))
  m.box(0,.598,0,1.587,.081,.501,porcelain)
  for(const a of [-1,1]){
    for(const z of [-.201,.209])m.box(.713*a,.184,z,.079,.667,.068,porcelain)
    m.box(.713*a,.811,0,.092,.068,.623,porcelain)
  }
  for(let i=-6;i<=6;i++)m.box(.115*i,.669,-.214,.081,.491,.049,porcelain)
  m.box(0,1.131,-.214,1.588,.095,.089,porcelain)
  m.place(b)
}
function porchFlag(m){
  const {rod}=sculpture(m,1.496,6.391)
  rod([0,1.916,0],[.574,2.734,1.268],.016,.016,steel)
  const a=[2.059,2.702,7.636],b=[1.632,2.085,6.704],
    c=[1.518,1.016,6.753],d=[1.972,1.66,7.704]
  m.face(c,d,a,b,75)
  m.face(d,c,b,a,75)
}
function bungalow(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,.026,-1.445,8.871,2.686,10.48,blue,16)
    m.box(0,-.027,-1.445,8.892,.227,10.499,0x666970,concrete)
    m.box(0,2.681,3.717,8.872,.608,.156,blue,16)
    m.box(0,2.641,-6.719,8.941,.132,.132,porcelain)
    roof(m,b)
    m.box(0,-.015,5.12,9.121,.212,2.723,0x7b7771)
    m.box(0,2.657,5.162,9.193,.127,2.811,porcelain,0,0,true)
    m.box(0,2.664,6.621,9.827,.179,.157,porcelain,0,0,true)
    for(const x of [-4.415,-1.52,1.496,4.415]){
      m.box(x,.179,6.376,.174,2.545,.174,white)
      m.box(x,.191,6.376,.232,.208,.232,porcelain)
      m.box(x,2.527,6.376,.255,.172,.255,porcelain)
    }
    m.box(0,.186,3.852,1.194,2.233,.122,porcelain)
    m.box(0,.207,3.927,1.024,2.122,.063,ochre)
    panel(m,0,1.214,3.965,.764,.917,81)
    for(const s of [-1,1]){
      panes(m,2.238*s,.662,3.859,.956,1.727,1,porcelain,2)
      bench(m,b,s)
      m.place(shift(b,4.444*s,0,s*turn))
      panes(m,-1.371*s,.726,.058,.741,1.674,1,porcelain,2)
      panes(m,.783*s,3.635,.068,.625,1.321,1,porcelain,2)
      panes(m,3.22*s,s<0?1.484:.777,.069,s<0?1.195:.719,s<0?1.027:1.631,s<0?2:1,porcelain,2)
      if(s<0)panes(m,-5.573,1.284,.072,.591,1.033,1,porcelain,2)
      m.place(b)
      for(const z of [3.744,-6.642])m.box(4.418*s,.123,z,.118,2.61,.106,white)
    }
    porchFlag(m)
  }else{
    m.box(.394,1.096,3.998,.059,.122,.052,black)
    for(const x of [-.184,.184])m.box(x,.362,3.961,.281,.625,.019,0xe9b341)
    for(const s of [-1,1]){
      m.box(.782*s,1.748,3.964,.137,.224,.117,black)
      m.box(.782*s,1.78,4.02,.089,.154,.104,0xeed5ab)
      pot(m,.996*s,.198,4.137,.24,false,porcelain)
      m.box(s*1.985,3.096,4.709,.071,.083,2.742,white)
      m.box(4.546*s,.052,6.428,.084,2.715,.095,white)
    }
    m.box(-4.62,.807,-4.124,.26,.499,.352,steel)
    m.box(-4.578,.168,-4.124,.091,2.931,.061,steel)
    vent(m,5.091,.056,-5.694,1.061,1.026,.837)
  }
}
const blueHouse={
  x:86.54,z:454.24,angle:1.18664,outline:[0,-1.445,8.892,10.48],draw:bungalow,
  collide(solid){
    for(const x of [-4.415,-1.52,1.496,4.415])solid(x,6.376,.212,.212)
    for(const s of [-1,1])solid(4.041*s,5.141,.544,1.596)
    solid(5.091,-5.694,1.182,1.16)
  },
  plan({area,row,walk,tree}){
    area(-5.229,13.29,18.919,13.704,0,0x67666a,surface.old,-.005)
    area(-6.805,-2.662,4.233,21.376,0,0x6c6867,surface.old,-.006)
    walk(0,7.201,5.221,1.39)
    walk(0,6.647,1.826,.501)
    row(-.018,10.791,3,0,[],2.932)
    area(5.541,-1.418,2.088,12.294,0,0xc1b8af,surface.stone,-.003)
    tree(5.919,5.163,10.443)
  }
}

function detached(m,b,near){
  m.place(b)
  if(!near){
    m.box(-1.791,.007,0,6.354,2.432,8.536,blue,16)
    gable(m,-1.791,0,6.779,8.859,2.389,1.345,seam,blue,porcelain,16,metal)
    m.box(-1.791,.027,4.316,5.326,2.212,.122,porcelain)
    m.box(-1.791,.054,4.396,5.134,2.073,.064,0xd9d6cc)
    for(const x of [-4.896,1.333])m.box(x,.038,4.283,.118,2.352,.109,white)
    m.place(shift(b,0,0,turn))
    sheet(m,4.198,4.947,2.039,1.354,2.581)
    m.place(b)
    for(const z of [-4.086,0,4.086])m.box(4.866,.017,z,.121,2.103,.121,white)
  }else{
    m.box(-1.791,.027,4.453,.023,2.126,.043,blackTrim)
    for(const s of [-1,1]){
      m.box(-1.791+s*1.243,.833,4.445,.048,.217,.042,black)
      for(const y of [.337,1.798])m.box(-1.791+.397*s,y,4.449,.667,.042,.026,black)
    }
    m.box(-1.791,2.652,4.321,.179,.183,.124,white)
    m.box(-1.791,2.769,4.335,.239,.088,.154,steel)
  }
}
const garage={
  x:63.68,z:448.88,angle:1.18886,draw:detached,outline:[-1.791,0,6.354,8.536],
  collide(solid){
    for(const z of [-4.086,0,4.086])solid(4.866,z,.122,.122)
  },
  plan({area,row}){
    area(2.264,10.333,15.413,11.935,0,0x777270,surface.old,-.007)
    area(3.194,0,3.666,8.915,0,0x8d8983,surface.old,-.006)
    row(6.667,12.817,2,0,[1],2.875)
  }
}

export const justinTrace=[council,blueHouse,garage]
