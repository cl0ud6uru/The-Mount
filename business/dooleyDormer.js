// The long metal slope faces Bardstown. The round vent is in the gable
// facing the neighboring garages, above a shallow square window bay.
import {shift,turn,panel,metal,concrete,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'

const white=0xf2f0e9,ivory=0xdedbd0,gray=0x707177,clay=0x924f42,roof=0x868077
const slab=0xc2b9a8,wood=0x503b32,bronze=0x39302f,deck=.357
const piers=[-4.617,-1.47,1.47,4.617],chairs=[-2.12,2.11]

// The folded rakes and the underside share the same section as the metal.
function sheet(m,half,z,y,Z,Y,split=false){
  const a=[-half,y,z],b=[half,y,z],c=[half,Y,Z],d=[-half,Y,Z]
  const drop=([x,v,u])=>[x,v-.113,u]
  if(split){
    const p=[0,y,z],q=[0,Y,Z]
    m.face(a,p,q,d,metal,roof)
    m.face(p,b,c,q,metal,roof)
  }else m.face(a,b,c,d,metal,roof)
  m.face(drop(d),drop(c),drop(b),drop(a),0,ivory)
  for(const [p,q] of [[a,b],[b,c],[c,d],[d,a]])m.face(drop(p),drop(q),q,p,0,white)
}

function sash(m,x,y,z,w,h,n=1,divided=false){
  m.box(x,y,z+.024,w,h,.086,white)
  const pitch=(w-.084)/n
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*pitch,W=pitch-.073
    panel(m,u,y+.081,z+.071,W,h-.162,87,0xe3e6e3)
    if(divided){
      for(const s of [-1,1])panel(m,u+s*W/6,y+.081,z+.076,.017,h-.162,0,ivory)
      for(const s of [-1,1])panel(m,u,y+h*.5+s*(h-.162)*.25,z+.077,W,.018,0,ivory)
    }
  }
  m.box(x,y+h*.492,z+.076,w-.084,.046,.029,ivory)
  m.box(x,y-.045,z+.039,w+.071,.072,.156,white)
}

function roundVent(m){
  const point=(i,r)=>[r*Math.cos(i*Math.PI/10),6.617+r*Math.sin(i*Math.PI/10),.037]
  for(let i=0;i<20;i++){
    m.face(point(i,.375),point(i+1,.375),point(i+1,.3),point(i,.3),0,white)
    m.face(point(i,.3),point(i+1,.3),[0,6.617,.037],null,0,0x4b4b46)
  }
  for(let i=-3;i<=3;i++){
    const y=.074*i
    panel(m,0,6.607+y,.046,2*Math.sqrt(.088-y*y),.038,0,0xbfbdb6)
  }
}

function roofline(m,b){
  // The ridge is over the main rooms. The longer slope covers the porch.
  sheet(m,5.184,7.46,2.993,0,7.823,true)
  sheet(m,5.184,0,7.823,-5.18,4.469,true)
  m.box(0,7.802,0,10.412,.092,.154,0x635f59)
  for(const s of [-1,1]){
    m.place(shift(b,s*4.84,0,s*turn))
    m.face([-4.8,4.603,0],[4.8,4.603,0],[0,7.71,0],null,finish.siding,gray)
    const a=[-s*4.8,3.012,0],v=[-s*7.253,3.012,0],p=[-s*4.8,4.603,0]
    m.face(s<0?a:v,s<0?v:a,p,null,finish.siding,gray)
    roundVent(m)
  }
  m.place(b)
  // Shallow shed over two banks of three short double-hung windows.
  sheet(m,3.084,5.037,5.949,.953,7.253)
  m.box(0,4.557,4.821,5.721,1.359,.099,gray,finish.siding)
  for(const s of [-1,1]){
    m.place(shift(b,s*2.856,0,s*turn))
    const a=[-s*4.865,4.635,0],v=[-s*.956,7.143,0],p=[-s*4.865,5.895,0]
    m.face(s<0?v:a,s<0?a:v,p,null,finish.siding,gray)
    m.place(b)
    m.box(2.827*s,4.653,4.873,.119,1.231,.111,white)
    sash(m,s*1.197,4.747,4.878,2.17,1.101,3,true)
  }
  m.box(0,4.671,4.895,5.8,.071,.124,ivory)
  // Short brick flue at the right rake with folded flashing at its foot.
  m.box(4.27,6.204,1.987,.477,2.406,.527,clay,finish.pier)
  m.box(4.27,8.59,1.987,.526,.105,.591,0x8d735f)
  m.box(4.27,8.69,1.987,.419,.033,.425,bronze)
  m.box(4.27,6.229,1.987,.573,.514,.628,0x656465)
}

function house(m,b){
  m.box(0,-.07,0,9.712,.469,9.621,0xa19b8f,concrete)
  m.box(0,.399,0,9.68,2.147,9.6,gray,finish.siding)
  m.box(0,2.546,0,9.68,2.057,9.6,gray,finish.siding)
  roofline(m,b)
  // Low glazed return at the back of the west wall.
  m.box(-2.274,-.047,-5.992,5.131,.756,2.398,clay,finish.brick)
  m.box(-2.274,.709,-5.992,5.131,1.976,2.398,gray,finish.siding)
  m.place(shift(b,-2.274,-4.8))
  sheet(m,2.748,.035,3.313,-2.645,2.738)
  for(const s of [-1,1]){
    m.place(shift(b,-2.274+s*2.565,-4.8,s*turn))
    const a=[0,2.685,0],v=[s*2.397,2.685,0],p=[0,3.192,0]
    m.face(s<0?v:a,s<0?a:v,p,null,finish.siding,gray)
    sash(m,s*1.215,.896,0,2.114,1.415,3)
  }
  m.place(shift(b,-2.274,-7.191,Math.PI))
  sash(m,0,.9,0,4.411,1.411,5)
  m.place(shift(b,0,-4.8,Math.PI))
  sash(m,-2.627,.914,0,1.76,1.553,2)
  for(const s of [-1,1]){
    // The west side has a projecting window with a low metal cap.
    m.place(shift(b,s*4.84,0,s*turn))
    sash(m,2.16*s,1.548,0,1.741,1.079,2,true)
    sash(m,2.16*s,3.975,0,1.012,1.748)
    sash(m,-1.479*s,3.937,0,1.962,1.771,2)
    if(s<0){
      m.box(1.671,.034,.223,2.698,2.737,.463,gray,finish.siding)
      m.box(1.671,2.762,.274,2.975,.136,.576,0x736b5d,0,metal,true)
      sash(m,1.671,.836,.455,2.37,1.781,3)
    }else sash(m,-1.649,.871,0,2.312,1.693,3)
    for(const u of [-4.762,4.762])m.box(u,.275,.009,.098,4.332,.074,ivory)
  }
  m.place(b)
}

function porch(m){
  m.box(0,-.043,5.979,9.698,.347,2.354,clay,finish.brick)
  m.box(0,.302,5.989,9.741,.055,2.397,slab,0,concrete)
  m.box(0,.014,7.348,2.351,.235,.357,slab,concrete,concrete)
  m.box(0,.012,7.676,2.371,.106,.331,slab,concrete,concrete)
  m.box(0,2.801,6.018,9.681,.211,2.431,ivory,0,0,true)
  m.box(0,2.543,6.958,9.736,.299,.411,0x524e48,0,0,true)
  m.box(0,2.548,7.176,9.758,.052,.082,white)
  m.box(0,2.831,7.428,10.386,.124,.128,white)
  for(const x of piers){
    m.box(x,.022,6.911,.496,2.464,.496,clay,finish.pier)
    m.box(x,2.466,6.911,.549,.093,.549,ivory)
  }
  for(const s of [-1,1]){
    m.box(s*3.04,.302,6.913,2.682,.32,.334,clay,finish.brick)
    m.box(s*3.04,.616,6.913,2.725,.073,.438,white)
    m.box(s*4.609,.299,5.758,.363,.32,1.912,clay,finish.brick)
    m.box(s*4.609,.609,5.758,.411,.079,1.912,white)
    sash(m,s*2.956,.88,4.803,2.488,1.617,3)
  }
  // Dark storm door with a single tall leaded sidelight.
  m.box(.126,deck,4.855,1.23,2.289,.119,white)
  m.box(.126,deck+.045,4.929,1.044,2.137,.052,wood,finish.door)
  panel(m,.126,.72,4.962,.906,1.739,87,0xbd9890)
  m.box(-.69,.882,4.851,.36,1.722,.122,white)
  panel(m,-.69,.967,4.919,.225,1.533,81,0xededf6)
  m.box(.126,.37,4.972,1.026,.107,.025,0xa68957)
  m.box(.126,.349,5.046,1.186,.045,.307,ivory)
}

function trim(m){
  for(const x of [-.872,-.508])m.box(x,.411,4.945,.036,2.14,.044,ivory)
  for(const s of [-1,1]){
    panel(m,-.69+.054*s,1,4.925,.014,1.472,0,ivory)
    for(const y of [1.071,1.704,2.332])panel(m,-.69,y+.035*s,4.931,.233,.017,0,ivory)
    // Dark wood porch chairs on both sides of the entry.
    const x=chairs[s<0?0:1]
    m.box(x,.755,5.545,.603,.087,.553,wood,0,0,true)
    for(const u of [-.251,.251]){
      m.box(x+u,deck,5.314,.058,1.008,.065,wood)
      m.box(x+u,deck,5.76,.046,.661,.053,wood)
      m.box(x+u,.988,5.555,.076,.062,.608,wood)
    }
    m.box(x,.838,5.293,.561,.543,.067,wood)
    panel(m,x,.873,5.332,.464,.458,finish.blinds,0xd6a68c)
    m.box(x,.828,5.546,.451,.082,.444,0xb5644b)
    const u=1.163*s
    m.box(u,1.937,4.908,.13,.293,.191,bronze)
    m.box(u,1.988,4.995,.122,.179,.089,0xffdea1)
    m.box(u,2.159,4.982,.183,.053,.194,bronze)
  }
  m.box(.55,1.243,4.989,.045,.255,.051,0xbc975b)
  m.box(.144,deck+.007,5.32,1.055,.019,.452,0x694634)
  const {rod}=sculpture(m,0,0)
  rod([-4.814,.139,7.236],[-4.814,2.311,7.236],.049,.049,white,5)
  rod([-4.814,2.311,7.236],[-4.988,2.535,7.399],.049,.049,white,5)
  rod([-4.988,2.535,7.399],[-4.988,2.868,7.399],.049,.049,white,5)
  for(const x of [-1.051,1.051]){
    rod([x,.248,7.301],[x,.477,7.301],.088,.132,0x985733,8)
    rod([x,.439,7.301],[x,.494,7.301],.141,.141,0xb26b42,8)
    rod([x,.495,7.301],[x,.503,7.301],.123,.123,0x403126,8)
  }
}

// Narrow drifts of variegated grass between the clipped bushes.
function clump(m,x,z,r,h){
  for(let i=0;i<13;i++){
    const a=i*2.4,c=Math.cos(a),s=Math.sin(a),t=.79+.17*Math.cos(3*i)
    const point=(reach,y,w)=>[x+c*reach*r*t-s*w,.033+y*t*h,z+s*reach*r*t+c*w]
    const p=point(.21,0,.042),q=point(.21,0,-.042)
    const u=point(.55,.98,-.029),v=point(.55,.98,.029),tip=point(1.36,.29,0)
    const tone=[0x858447,0xd1c67e,0xa2a454,0xddd49d][i%4]
    m.face(p,q,u,v,0,tone)
    m.face(v,u,q,p,0,0x8b894a)
    m.face(v,u,tip,null,0,tone)
    m.face(tip,u,v,null,0,0xbab05d)
  }
}

function garden(m,near){
  if(!near){
    // Gravel follows the angled center walk and stops at the public path.
    m.face([-8.1,.035,10.116],[-1.475,.035,10.43],[-1.025,.035,7.78],[-1.19,.035,7.191],73,white)
    m.face([-8.1,.035,10.116],[-1.19,.035,7.191],[-6.97,.035,7.198],[-7.796,.035,8.809],73,white)
    m.face([.575,.035,10.527],[5.704,.035,10.77],[5.704,.035,7.78],[1.025,.035,7.78],73,white)
    m.face([1.025,.035,7.78],[5.704,.035,7.78],[5.704,.035,7.191],[1.19,.035,7.191],73,white)
    shrub(m,-5.636,6.053,.986,2.398)
    shrub(m,5.168,5.264,.806,2.566)
    // The side path runs back to a white privacy gate.
    m.box(7.955,.035,-2.84,6.229,1.787,.109,white,63)
    m.box(7.955,1.806,-2.84,6.298,.091,.171,white,0,0,true)
    for(const x of [5.891,7.237,9.139,11.054])
      m.box(x,-.024,-2.84,.126,1.97,.171,white)
    return
  }
  for(const y of [.331,1.559])m.box(6.079,y,-2.776,.31,.055,.038,bronze)
  m.box(7.153,1.036,-2.744,.139,.044,.044,bronze)
  for(const [x,z,r,h] of [[-4.094,8.268,.577,.558],[-3.419,8.047,.49,.533],[-2.462,7.821,.461,.551],
    [1.851,7.926,.394,.482],[2.689,8.189,.532,.572],[4.218,8.32,.625,.867],[4.993,7.833,.707,1.683]])
    shrub(m,x,z,r,h)
  for(const [x,z,r,h] of [[-7.115,9.133,.33,.313],[-5.268,9.361,.311,.471],[-3.831,9.568,.434,.387],
    [-1.982,9.564,.37,.423],[1.254,9.737,.331,.408],[2.11,9.45,.31,.339],[3.548,9.431,.395,.425],[5.041,9.601,.36,.407]])
    clump(m,x,z,r,h)
  const {round}=sculpture(m,0,0)
  for(const x of [-4.18,-2.574,1.743,2.737])for(let i=0;i<4;i++)
    round(x+.143*Math.sin(i*1.79),.434+.084*Math.sin(i*2.33),8.487+.073*Math.cos(i),.082,.079,.09,
      [0xe6c8a7,0xd89976,0xb86643,0xe9dbbc][i],5,3)
  for(const x of [-6.3,-5.22,-4.73,-3.14,2.418,3.07,4.31,4.877,5.32]){
    const r=.083+.051*Math.abs(Math.cos(44*x))
    round(x,.049,8.968+.406*Math.sin(x*5),r,.755*r,.911*r,x<0?0xab9a82:0xe6daca,5,3)
  }
}

export const dormer={
  x:467.89,z:269.48,angle:-.40908,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)trim(m)
    else{house(m,b);porch(m)}
    garden(m,near)
  },
  collide(solid,post){
    solid(0,0,9.712,9.621)
    solid(-2.274,-5.992,5.131,2.398)
    solid(-5.063,1.671,.463,2.698)
    for(const x of piers)solid(x,6.911,.496,.496)
    for(const s of [-1,1]){
      solid(s*3.04,6.913,2.682,.334)
      solid(s*4.609,5.758,.363,1.912)
    }
    for(const x of chairs)solid(x,5.545,.603,.553)
    solid(7.955,-2.84,6.229,.109)
    post(-5.636,6.053,.678)
    post(5.168,5.264,.542)
    post(4.993,7.833,.447)
  }
}
