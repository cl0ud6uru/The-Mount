// Three homes and one detached garage on the west side of Evans Lane.
// Local +Z is toward the street. The two southern sites share one blacktop.
import {turn,shift,white,concrete,brick,metal,shingle,gable,shedRoof,shrub,panel,courses} from './kit.js'
import {shell,windowBay,door,stoop,grille,gutter,bay,chimney} from './lloydKit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const ivory=0xf1f0e6,putty=0xc3b7a4,slate=0x434b53,clay=0xc69473
const umber=0x806858,walnut=0x705448,stone=0xb7b0a5
const {siding}=finish

function flue(m,x,y,z,size=.147,h=.54){
  m.box(x,y,z,size,h,size,0x9c9c97)
  m.box(x,y+h-.036,z,size+.057,.065,size+.059,0x545453)
}
function slats(m,x,y,z,w,h,paint){
  for(const s of [-1,1])m.box(x+s*(w/2-.041),y,z,.084,h,.084,paint)
  for(const v of [.104,h-.076])m.box(x,y+v,z,w,.072,.076,paint)
  const n=Math.ceil(w/.249)
  for(let i=1;i<n;i++){
    const u=x+w*(i/n-.5)
    panel(m,u,y+.122,z+.019,.054,h-.183,0,paint)
    panel(m,u,y+.122,z-.019,-.054,h-.183,0,paint)
  }
}
function landing(m,x,z,w,d,h){
  m.box(x,-.044,z+d/2,w,h+.044,d,stone,concrete,concrete)
  for(let i=1;i<3;i++)m.box(x,-.036,z+d+.317*i-.158,w+.091,h*(1-i/3)+.036,.321,putty,concrete,concrete)
}
function strip(patch,rows,color){
  for(let i=1;i<rows.length;i++){
    const [a,l,r]=rows[i-1],[z,L,R]=rows[i]
    patch([[l,a],[r,a],[R,z],[L,z]],-.011,color,surface.old)
  }
}

// The two front openings have different widths and lintels. The lower
// roof behind the gable shelters an open corner beside the small return.
function garage(m,b,near){
  m.place(b)
  if(!near){
    m.box(-.307,-.034,1.544,6.637,.314,7.083,0xa89e93,concrete)
    m.box(-.307,.274,1.544,6.603,2.029,7.063,ivory,siding)
    m.box(-.307,2.181,1.544,6.998,.132,7.406,white,0,0,true)
    gable(m,-.307,1.544,7.183,7.503,2.303,1.232,umber,0xb18871,white,brick)
    m.box(-1.609,-.041,-3.353,2.567,2.083,2.757,ivory,siding)
    for(const x of [-2.8925,-.3255]){
      const a=[x,2.035,-4.716],v=[x,2.035,-1.979],c=[x,2.337,-1.979]
      m.face(x< -1?a:v,x< -1?v:a,c,null,siding,ivory)
    }
    shedRoof(m,-3.128,2.567,-1.918,-4.993,2.424,2.064,shingle,walnut,white)
    m.box(2.368,-.036,-4.781,.129,2.04,.129,white)
    m.box(-.305,2.216,5.211,6.699,.119,.103,walnut)
  }else{
    for(const x of [-3.463,2.86])gutter(m,x,5.0755,2.226)
    grille(m,-.307,2.651,5.174,.628)
    for(const z of [-.417,2.698])m.box(-1.151,3.306,z,.316,.155,.338,0x57504c)
    flue(m,2.051,2.662,-.277,.146,.604)
  }
  bay(m,near,1.009,5.0755,3.226,2.032,0xe3e0d3)
  door(m,near,-2.371,5.0755,0xe8e7dd,.029,false)
  windowBay(m,near,-1.264,5.0755,.616,0,1.064,.965)
  m.place(shift(b,2.9945,1.544,turn))
  windowBay(m,near,-.426,0,1.042,0,1.196,.601)
}

// The main hip and the transverse hip meet along the valley at the
// drive-side recess. Each roof face shares the same ridge vertices.
function hipped(m){
  const h=2.912,y=4.649
  const A=[-4.43,h,-8.357],B=[5.496,h,-8.357],C=[5.496,h,9.142],D=[-6.052,h,9.142]
  const E=[-6.052,h,-.784],F=[-4.43,h,-.784]
  const P=[.533,y,-3.394],T=[.533,y,4.179],V=[-1.089,y,4.179]
  for(const [a,b,c,d] of [[B,A,P],[A,F,T,P],[C,B,P,T],[D,C,T,V],[E,D,V],[F,E,V,T]])
    m.face(a,b,c,d,finish.hip,umber)
  // The fascia follows the recess rather than covering the side entrance.
  const eaves=[A,B,C,D,E,F]
  for(let i=0;i<6;i++){
    const [x,,z]=eaves[i],[u,,v]=eaves[(i+1)%6]
    m.box((x+u)/2,h-.177,(z+v)/2,Math.abs(u-x)+.036,.177,Math.abs(v-z)+.036,white)
  }
  m.box(.533,2.705,.38,9.921,.059,17.495,ivory,0,0,true)
  m.box(-5.235,2.704,4.179,1.632,.063,9.913,ivory,0,0,true)
}
function ranch(m,b,near){
  m.place(b)
  if(!near){
    hipped(m)
    // Only build the six exterior sides of the L-shaped masonry footprint.
    for(const [x,z,angle,w] of [[-.278,8.833,0,10.928],[5.186,.3925,turn,16.881],
      [.533,-8.048,Math.PI,9.306],[-4.12,-4.2615,-turn,7.573],
      [-4.931,-.475,Math.PI,1.622],[-5.742,4.179,-turn,9.308]]){
      m.place(shift(b,x,z,angle))
      panel(m,0,-.043,0,w,.327,concrete,stone)
      courses(m,0,.284,0,w,2.482,clay)
    }
    m.place(b)
    m.box(5.083,-.031,-3.255,1.017,4.609,2.526,0xa5775e,brick)
    for(const z of [-4.011,-2.501]){
      m.box(5.075,4.566,z,1.158,.141,1.117,0xbab6ad)
      m.box(5.078,4.699,z,.452,.177,.418,0x69524a)
    }
    stoop(m,.782,8.833,2.513,1.133,.303)
    shedRoof(m,-.731,2.286,10.334,8.529,2.752,2.979,shingle,umber,white)
    m.box(2.523,-.036,-10.682,4.747,.526,5.274,0xb28a6e,72,72)
    for(let i=0;i<2;i++)m.box(-.023-.333*i,-.028,-9.006,.355,.343-.139*i,1.622,0xa37758,72)
  }else{
    for(const x of [-5.619,5.037])gutter(m,x,8.833,2.776)
    for(const [x,z,y] of [[-.547,-3.292,4.206],[-.561,-.611,4.167],[-.586,2.158,4.201],[-.49,4.556,4.184]])
      m.box(x,y,z,.371,.168,.359,0x58514a)
    flue(m,.991,4.39,-1.422)
    flue(m,.307,4.372,3.045)
    for(const x of [-5.015,-3.793,-2.338,3.104,4.308])shrub(m,x,9.588,.543,.932)
    slats(m,2.523,.49,-13.252,4.747,.916,white)
    m.place(shift(b,4.829,-10.659,turn))
    slats(m,0,.49,0,5.047,.916,white)
    m.place(shift(b,.207,-11.568,-turn))
    slats(m,0,.49,0,3.246,.916,white)
    m.place(b)
  }
  door(m,near,.782,8.833,0x674638,.303)
  windowBay(m,near,-3.243,8.833,2.611,0,.884,1.463)
  windowBay(m,near,3.49,8.833,1.601,0,1.053,1.309)
  m.place(shift(b,-5.742,4.179,-turn))
  for(const x of [-2.627,.352,2.567])windowBay(m,near,x,0,x===.352?.722:1.281,0,1.026,1.332)
  m.place(shift(b,-4.12,-4.2615,-turn))
  door(m,near,.996,0,ivory,.215)
  if(!near)stoop(m,.996,0,1.567,.647,.215)
  for(const x of [-1.666,2.772])windowBay(m,near,x,0,1.125)
  m.place(shift(b,.533,-8.048,Math.PI))
  door(m,near,-.854,0,ivory,.49,false)
  windowBay(m,near,-2.831,0,1.861)
  windowBay(m,near,2.818,0,1.03)
  m.place(shift(b,5.186,.3925,turn))
  for(const x of [-5.099,-.367,1.316,6.727])windowBay(m,near,x,0,1.072,0,1.012,1.254)
}

// The high ridge runs parallel to Evans Lane. A masonry flue breaks the
// back pitch, and two handrails flank the short stairs at the gable end.
function ash(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-.332,.374,13.754,8.816,2.84,5.036,0xd6d0bf,siding,0x9a9183)
    chimney(m,.139,-1.859,3.527,5.005,0x917968)
    stoop(m,1.883,4.782,1.688,.969,.363)
  }else{
    for(const x of [-7.032,6.395])gutter(m,x,4.782,2.816)
    for(const x of [3.711,4.672,5.909])shrub(m,x,5.611,.522,.892)
    for(const x of [-6.405,-4.938])shrub(m,x,5.329,.434,.537)
  }
  door(m,near,1.883,4.782,0x634e44,.363)
  windowBay(m,near,-4.971,4.782,1.953)
  windowBay(m,near,-1.501,4.782,1.256)
  windowBay(m,near,4.617,4.782,1.817)
  m.place(shift(b,6.545,.374,turn))
  door(m,near,-.677,0,0xdeddd6,.432)
  if(!near)landing(m,-.677,0,1.524,.911,.432)
  else{
    grille(m,0,3.796,.093,1.115)
    for(const x of [-1.367,.013]){
      for(const [z,y] of [[.14,.432],[.857,.432],[1.461,.106]])m.box(x,y,z,.065,.867,.065,white)
      m.box(x,1.271,.491,.079,.063,.84,white)
      for(const s of [-1,1]){
        const u=x+s*.034
        m.face([u,1.264,.866],[u,.942,1.537],[u,1.018,1.537],[u,1.34,.866],0,white)
      }
    }
  }
  windowBay(m,near,-2.81,0,1.054,0,1.135,1.107)
  m.place(shift(b,-7.209,.374,-turn))
  if(near)grille(m,0,3.762,.09,.863)
  for(const x of [-2.581,2.475])windowBay(m,near,x,0,.989)
  m.place(shift(b,-.332,-4.034,Math.PI))
  for(const x of [-4.213,-1.767,1.562,4.482])windowBay(m,near,x,0,1.047,0,1.158,1.124)
}

// On the white cottage the rear half is shallower than the front pitch.
// A small return gable cuts through the lower slope at the back left.
function whiteRoof(m){
  const l=-5.319,r=4.926,z=-5.609,q=-.214,p=-2.7665
  const A=[l,2.738,5.874],B=[r,2.738,5.874],C=[l,4.553,1.466],D=[r,4.553,1.466]
  const E=[l,2.52,z],F=[r,2.52,z],G=[q,2.52,z],H=[p,3.534,z],K=[p,3.534,-2.079]
  for(const [a,b,c,d] of [[A,B,D,C],[C,D,F,K],[F,G,K],[C,K,E],[E,K,H],[H,K,G]])
    m.face(a,b,c,d,shingle,slate)
  // Closed gable ends, white bargeboards and soffits.
  for(const [P,Q,R,x] of [[A,C,E,-5.102],[F,D,B,4.712]]){
    m.face([x,R[1]-.115,R[2]],[x,P[1]-.115,P[2]],[x,Q[1]-.092,Q[2]],null,siding,ivory)
    m.face([x,2.433,R[2]],[x,2.433,P[2]],[x,P[1]-.115,P[2]],[x,R[1]-.115,R[2]],siding,ivory)
    for(const [U,V] of [[P,Q],[Q,R]]){
      const [a,b,c]=U,[d,e,f]=V
      m.face([d,e-.133,f],[a,b-.133,c],U,V,0,white)
      m.face([a,b-.126,c],[x,b-.126,c],[x,e-.126,f],[d,e-.126,f],0,ivory)
    }
  }
  m.face([-.372,2.425,-5.427],[-5.178,2.425,-5.427],[p,3.463,-5.427],null,siding,ivory)
  for(const [U,V] of [[E,H],[H,G]])m.face(U,V,[V[0],V[1]-.12,z],[U[0],U[1]-.12,z],0,white)
  m.box(-.197,2.547,5.729,10.243,.193,.287,white,0,0,true)
  m.box(2.356,2.36,-5.5,5.141,.161,.217,white,0,0,true)
}
function porch(m,b,near){
  m.place(b)
  if(!near){
    m.box(-.197,-.047,.07,9.79,.384,10.983,stone,concrete)
    m.box(-.197,.33,.07,9.772,2.165,10.96,ivory,siding)
    m.box(-.197,2.483,3.952,9.755,.121,3.198,ivory,siding)
    whiteRoof(m)
    // Corrugated pale green awning and raised open-front veranda.
    m.box(-2.238,-.042,7.022,5.651,.473,2.969,putty,concrete,72)
    shedRoof(m,-5.247,.774,8.732,5.494,2.563,2.744,metal,0x9fb9a1,white)
    for(const x of [-4.972,-2.215,.449])m.box(x,.42,8.388,.137,2.069,.137,white)
    m.box(-2.265,2.332,8.393,5.622,.144,.137,white)
    for(let i=0;i<2;i++)m.box(.764+.316*i,-.041,7.057,.339,.334-.128*i,1.605,stone,concrete)
    flue(m,-4.784,3.371,3.697,.296,1.603)
    m.box(-4.784,4.951,3.697,.524,.151,.539,slate)
    m.box(-6.459,-.04,-5.27,2.765,1.783,.097,ivory,63)
    m.box(-7.796,-.04,-6.533,.094,1.782,2.44,ivory,63)
  }else{
    slats(m,-2.277,.433,8.389,5.362,.896,white)
    m.place(shift(b,-4.973,6.96,-turn))
    slats(m,0,.433,0,2.649,.896,white)
    m.place(b)
    gutter(m,4.511,5.55,2.605)
    for(const x of [1.941,3.099,4.217])shrub(m,x,6.088,.549,.875)
    for(const x of [-7.796,-5.095])m.box(x,-.015,-5.264,.137,1.834,.14,white)
    m.box(-7.796,-.015,-7.801,.137,1.834,.14,white)
    for(const x of [-.829,1.378,3.115])m.box(x,4.021,.021,.317,.191,.299,0x303236)
    flue(m,-2.554,3.241,-3.337,.115,.793)
  }
  door(m,near,-.768,5.55,0x586675,.431)
  windowBay(m,near,-3.247,5.55,1.846)
  windowBay(m,near,2.624,5.55,1.274,slate)
  m.place(shift(b,4.689,.07,turn))
  for(const x of [-3.191,.962])windowBay(m,near,x,0,1.094,slate,1.037,1.342)
  door(m,near,3.514,0,0x3b4553,.383,false)
  if(!near)landing(m,3.514,0,1.649,.604,.383)
  m.place(shift(b,-5.083,.07,-turn))
  for(const x of [-3.619,-1.18])windowBay(m,near,x,0,1.049,slate,.971,1.289)
  m.place(shift(b,-.197,-5.41,Math.PI))
  for(const x of [2.034,3.344])windowBay(m,near,x,0,.796,0,1.061,1.103)
}

export const evansGables=[
  {x:214.76,z:-278.34,angle:1.1013,rotation:.976-1.1013,open:true,draw:garage,
    collide(solid,post){
      solid(-.307,1.544,6.603,7.063)
      solid(-1.609,-3.353,2.567,2.757)
      post(2.368,-4.781,.087)
    },
    plan({patch,area}){
      strip(patch,[[5.027,-3.279,3.288],[9.806,-2.314,3.629],[15.545,-1.17,4.351],
        [22.154,.095,5.758],[28.624,1.213,6.098],[34.882,1.876,6.225]],0x777170)
      area(.969,-3.309,2.648,2.657,0,stone,surface.stone,-.009)
    }},
  {x:231.94,z:-281.52,angle:1.05284,rotation:.976-1.05284,open:true,draw:ranch,
    collide(solid){
      solid(.533,.3925,9.306,16.881)
      solid(-4.931,4.179,1.622,9.308)
      solid(5.083,-3.255,1.017,2.526)
      solid(2.523,-13.252,4.747,.086)
      solid(4.829,-10.659,.087,5.047)
      solid(.207,-11.568,.087,3.246)
    },
    plan({area}){
      const paver=0xb78d70
      area(-6.537,-3.266,5.087,.933,0,paver,surface.stone,.011)
      area(-3.113,10.395,7.925,.952,0,paver,surface.stone,.011)
    }},
  {x:245.62,z:-294.76,angle:.95443,rotation:.966-.95443,open:true,draw:ash,
    collide(solid){
      solid(-.332,.374,13.754,8.816)
      for(const z of [.361,1.741])solid(7.373,z,1.461,.074)
    },
    plan({patch,walk}){
      strip(patch,[[-4.027,6.52,11.269],[-2.894,6.519,12.271],[3.926,6.518,12.354],
        [6.671,7.797,12.119],[13.274,7.512,11.41],[18.909,7.027,11.403]],0x8a8480)
      walk(7.633,1.051,2.106,1.648)
    }},
  {x:256.17,z:-312.53,angle:.97164,rotation:.973-.97164,open:true,draw:porch,
    collide(solid,post){
      solid(-.197,.07,9.772,10.96)
      solid(-2.265,8.388,5.59,.153)
      solid(-4.972,6.96,.135,2.838)
      solid(-6.459,-5.27,2.765,.11)
      solid(-7.796,-6.533,.104,2.44)
      for(const x of [-4.972,-2.215,.449])post(x,8.388,.091)
    },
    plan({area}){
      area(3.261,7.061,5.296,1.134,0,0xcabda6,surface.stone,.014)
    }}
]
