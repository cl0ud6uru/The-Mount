// The Hilltop court and the small roof at the end of the Evans drive.
// Roof axes and paving follow KyFromAbove Phase 3. Elevations are estimated.
import {turn,shift,panel,panes,white,metal,shingle,concrete} from './kit.js'
import {surface} from '../pavement.js'

const limestone=0xb9b19f,frame=0xe8e2d5,iron=0x393f40,pearl=0xe2e4dd
const courtRoof=0x7f7b75,shedRoof=0x79828d

function door(m,x,z,y,color){
  m.box(x,y,z,1.137,2.211,.101,white)
  m.box(x,y+.011,z+.053,.998,2.108,.059,color)
  panel(m,x,y+1.042,z+.086,.771,.885,0,frame)
  for(const s of [-1,1]){
    panel(m,x+s*.178,y+1.097,z+.091,.323,.78,87)
    panel(m,x+s*.196,y+.157,z+.086,.329,.722,0,iron)
    panel(m,x+s*.196,y+.194,z+.089,.275,.652,0,color)
  }
  m.box(x+.411,y+.926,z+.118,.059,.104,.091,0xd7bb82)
  m.box(x,y+.009,z+.289,.861,.02,.432,0x534941)
  m.box(x-.758,y+1.532,z+.048,.143,.257,.172,iron)
  m.box(x-.758,y+1.576,z+.091,.156,.148,.136,0xffefca)
}
function sash(m,x,z,w,cols=1){
  panes(m,x,.828,z,w,1.31,cols,frame,2,87)
  for(let i=0;i<cols;i++)panel(m,x+(i+.5-cols/2)*w/cols,1.49,z+.062,.028,.562,0,white)
  m.box(x,2.123,z+.021,w+.125,.092,.13,white)
}

// A six-sided hip. The short ridge over the northeast return is lower
// than the long ridge. The two rear slopes share a common plane.
function steppedHip(m){
  const y=2.519,h=3.2,k=y+(h-y)*2.76/5.32
  const a=[-7.39,y,5.31],b=[8.91,y,5.31],c=[8.91,y,.34],d=[10.64,y,.34]
  const e=[10.64,y,-4.76],f=[-7.39,y,-4.76],t=[1.49,y,-4.76]
  const p=[-2.07,h,.56],q=[4.22,h,.56],r=[6.79,k,-2],s=[8.047,k,-2]
  for(const [A,B,C,D] of [[a,b,q,p],[b,c,q],[c,r,q],[c,d,s,r],[d,e,s],
    [e,t,r,s],[t,q,r],[t,f,p,q],[f,a,p]]){
    m.face(A,B,C,D,shingle,courtRoof)
  }
  m.box(.76,y-.151,.275,16.3,.151,10.07,frame,0,0,true)
  m.box(9.774,y-.15,-2.21,1.732,.15,5.1,frame,0,0,true)
}
function court(m,b,near){
  m.place(b)
  if(!near){
    for(const [x,z,w,d] of [[.76,.275,15.702,9.46],[9.486,-2.21,1.75,4.499]]){
      m.box(x,-.047,z,w+.068,.274,d+.065,limestone,concrete)
      m.box(x,.222,z,w,2.184,d,0xffffff,32)
    }
    steppedHip(m)
    m.box(1.411,-.041,5.38,1.947,.269,.792,limestone,concrete,concrete)
    m.box(1.411,-.037,5.943,2.092,.154,.369,0xc8beaf,concrete,concrete)
    m.box(-7.539,-.04,1.136,.97,.267,1.631,limestone,concrete,concrete)
    return
  }
  door(m,1.411,5.041,.229,0x36565c)
  for(const [x,w,n] of [[-5.42,1.476,2],[-2.117,2.197,3],[4.324,1.444,2],[7.095,1.239,1]])sash(m,x,5.029,w,n)
  for(const x of [-6.989,8.49]){
    m.box(x,.114,5.085,.089,2.259,.124,frame)
    m.box(x,.062,5.231,.102,.096,.343,frame)
  }
  m.box(.765,2.397,5.327,16.34,.102,.103,white)
  m.place(shift(b,-7.091,.275,-turn))
  door(m,.861,.027,.229,0x55473d)
  sash(m,-2.258,.028,1.298)
  m.place(shift(b,8.611,2.522,turn))
  sash(m,.23,.026,1.795,2)
  m.place(shift(b,10.361,-2.21,turn))
  sash(m,0,.027,1.198)
  m.place(shift(b,1.64,-4.459,Math.PI))
  for(const x of [-6.541,-2.661,.498,4.018,7.114])sash(m,x,.027,1.156)
  m.place(b)
  for(const [x,y,z] of [[-6.517,2.559,-1.897],[8.451,2.66,-.966]]){
    m.box(x,y,z,.179,.388,.176,0x928c82)
    m.box(x,y+.37,z,.245,.071,.247,iron)
  }
}

// Four long metal planes bend down toward the two lower eaves.
// Reuse the same cross section for the end panels and the rake trim.
function foldedCap(m){
  const lines=[[-3.639,2.423],[-2.65,3.501],[-.114,4.232],[2.345,3.501],[3.305,2.423]]
  for(let i=1;i<lines.length;i++){
    const [l,h]=lines[i-1],[r,H]=lines[i]
    m.face([l,h,3.597],[r,H,3.597],[r,H,-5.187],[l,h,-5.187],metal,shedRoof)
    m.face([l,h-.107,-5.187],[r,H-.107,-5.187],[r,H-.107,3.597],[l,h-.107,3.597],0,white)
    for(const sign of [-1,1]){
      const z=sign>0?3.597:-5.187,v=z-.174*sign
      const [x,y,X,Y]=sign>0?[l,h,r,H]:[r,H,l,h]
      m.face([x,y-.108,z],[X,Y-.108,z],[X,Y,z],[x,y,z],0,white)
      m.face([x,2.261,v],[X,2.261,v],[X,Y-.096,v],[x,y-.096,v],metal,pearl)
    }
  }
  for(const x of [-3.615,3.285])m.box(x,2.306,-.795,.103,.125,8.786,white)
  m.box(-.114,4.193,-.795,.158,.081,8.849,0x89929c)
}
function workshop(m,b,near){
  m.place(b)
  if(!near){
    m.box(-.166,-.042,-.795,6.603,.271,8.342,0xa39c8e,concrete)
    m.box(-.166,.209,-.795,6.563,2.102,8.302,pearl,metal)
    foldedCap(m)
    m.box(-.807,.015,3.402,4.812,2.254,.114,iron)
    m.box(-.807,.033,3.457,4.62,2.141,.059,0xc8c8bf)
    m.box(2.298,-.047,3.907,1.433,.221,1.113,limestone,concrete,concrete)
    return
  }
  for(let i=1;i<5;i++)panel(m,-.807,i*.424,3.491,4.618,.035,0,0x827e78)
  for(let i=0;i<8;i++){
    const x=-.807+(i-3.5)*.567
    panel(m,x,1.779,3.494,.489,.322,0,frame)
    panel(m,x,1.825,3.501,.42,.235,87)
  }
  for(const x of [-3.178,1.561])m.box(x,.03,3.472,.134,2.251,.16,white)
  m.box(-.807,2.193,3.494,4.843,.105,.144,white)
  m.box(-.807,.044,3.496,4.651,.072,.044,iron)
  m.box(-.807,.603,3.528,.306,.04,.054,iron)
  door(m,2.298,3.396,.179,0x46515c)
  for(const x of [-3.382,3.046])m.box(x,.111,3.389,.1,2.209,.103,white)
  for(const [z,a] of [[3.441,0],[-5.029,Math.PI]]){
    m.place(shift(b,-.147,z,a))
    m.box(0,3.033,.012,1.124,.463,.077,frame)
    panel(m,0,3.078,.057,.996,.366,5,0x696d70)
  }
  for(const sign of [-1,1]){
    m.place(shift(b,sign>0?3.115:-3.448,-.795,sign*turn))
    for(const x of [-1.957,1.957])panes(m,x,1.413,.029,1.372,.588,2,white,1,87)
  }
  m.place(b)
}

export const hilltopSide=[{
  x:29.79,z:-101.13,angle:-1.87414,rotation:1.44294,open:true,draw:court,
  collide(solid){
    solid(.76,.275,15.702,9.46)
    solid(9.486,-2.21,1.75,4.499)
  },
  plan({walk,patch,area}){
    // Leave the existing court surface and service route exposed.
    walk(1.411,6.54,1.658,1.365)
    walk(-8.607,1.136,1.326,1.34)
    patch([[10.49,-5.72],[14.07,-5.97],[14.046,1.27],[10.48,1.271]],-.012,0xbcb5a9,surface.stone)
    patch([[10.48,1.271],[14.046,1.27],[14.354,7.335],[9.583,7.333]],-.012,0xc1b8a9,surface.stone)
    area(12.283,-2.54,3.535,.032,0,0x9f9588,surface.stone,-.008)
    area(12.265,1.271,3.573,.036,0,0xa79d90,surface.stone,-.008)
  }
},{
  x:87.57,z:-109.35,angle:1.13701,rotation:-.18701,open:true,draw:workshop,
  collide(solid){
    solid(-.166,-.795,6.563,8.302)
    solid(-.807,3.42,4.812,.143)
  },
  plan({patch,walk}){
    // These two corners meet the upper edge of the paired drive without
    // duplicating its paved run between the Evans Lane homes.
    patch([[-3.326,3.343],[1.448,3.343],[-.67,4.53],[-4.33,4.81]],-.011,0xbdb7a8,surface.stone)
    patch([[1.448,3.343],[1.735,8.56],[-.24,8.554],[-.67,4.53]],-.011,0xb5ae9e,surface.gravel)
    walk(1.817,4.938,1.837,1.254)
  }
}]
