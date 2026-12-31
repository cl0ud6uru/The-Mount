// 714 N Bardstown. The blue eaves follow the east side of the store. The
// long row behind it is a separate roof with the bays open at both ends.
import {shift,turn,white,steel,iron,concrete,metal,shedRoof,panes,flat,vent,rail} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'
import {serviceDoor,shedWing} from './architecture.js'

const blue=0x244584,gate=0x983832,trim=0xd3cbbb,washed=0xb7b2a8
const angle=.0483
export const partsFrame=b=>shift(b,0,0,angle)
const local={x:0,z:0,angle}
const front=29.172,back=7.576,left=-14.463,right=15.83,wing=2.91,step=7.561
const end=-31.443,divider=-12.219,plant=-7.433
const supports=[end,-26.637,-21.831,-17.025,divider,plant,-2.452,2.529]
const machines=[-19.365,-16.462,-13.559]
const gateRows=[1.954,7.423]
export const partsWalls=[
  [left,front],[left,back],[-11.118,back],[-11.118,4.562],[wing,4.562],
  [wing,divider],[step,divider],[step,end],[right,end],[right,front]
]
// The footprint is for the map. Collisions use only the blockwork, columns,
// payment island and the three equipment pads at the east edge.
export function partsContact(solid,post){
  const box=(x,z,w,d)=>{
    const p=shift(local,x,z)
    solid(p.x,p.z,w,d,angle)
  }
  const pole=(x,z,r)=>{
    const p=shift(local,x,z)
    post(p.x,p.z,r)
  }
  box((left+right)/2,(front+back)/2,right-left,front-back)
  box((wing-11.118)/2,6.069,wing+11.118,3.014)
  box((right+wing)/2,5.0525,right-wing,5.047)
  box((right+wing)/2,(plant+divider)/2,right-wing,plant-divider)
  for(const z of supports){
    const l=z<divider?step:wing
    box((right+l)/2,z,right-l,.343)
    pole(17.467,z,.121)
  }
  box(21.516,4.702,3.018,3.761)
  for(const z of gateRows)box(21.843,z,7.676,.183)
  for(const z of machines)box(36.463,z,1.771,.797)
  // The three bins stand beside the glass doors below the overhang.
  for(const x of [-2.375,.853,1.588])box(x+.561,front+.47,.523,.539)
}
export function partsApron({area,walk,row}){
  const pad=(x,z,w,d,y=-.005)=>{
    const p=shift(local,x,z)
    area(p.x,p.z,w,d,angle,washed,surface.stone,y)
  }
  pad(21.342,-12.017,11.251,39.517)
  pad(8.325,-22.103,16.517,20.244,-.004)
  pad(9.745,-9.861,13.804,4.45,-.004)
  pad(4.465,-2.125,24.301,11.028,-.004)
  pad(36.463,-16.462,2.081,9.165)
  pad(.752,33.374,33.021,9.139)
  const curb=shift(local,.69,30.323),bays=shift(local,.763,35.234)
  walk(curb.x,curb.z,31.274,2.428,angle)
  row(bays.x,bays.z,11,Math.PI+angle,[0,9],2.952,7)
}

function equipment(m,z,near){
  const x=36.463
  if(!near){
    m.box(x,-.015,z,1.771,.16,.797,washed,concrete)
    m.box(x,.108,z,.82,1.419,.593,blue,metal)
    m.box(x,1.506,z,.934,.395,.741,steel)
    m.box(x,1.867,z,.089,1.646,.098,iron)
    return
  }
  // Two suspended hoses on bent metal booms can be seen from Bardstown.
  const {rod}=sculpture(m,x,z)
  for(const s of [-1,1]){
    const boom=t=>[s*1.724*t,2.783+2.743*t-3.61*t*t,.16*s]
    for(let i=0;i<5;i++)rod(boom(i/5),boom((i+1)/5),.046,.046,steel,5)
    rod(boom(1),[s*1.719,.338,.16*s],.043,.043,iron,5)
    rod([s*1.719,.338,.16*s],[s*.746,.267,0],.044,.044,iron,5)
    rod([s*.746,.267,0],[s*.381,1.568,0],.044,.044,iron,5)
    m.box(x+s*.442,1.293,z,.073,.408,.339,iron)
  }
  m.box(x,2.681,z,.637,.147,.48,blue)
}

const slope=z=>3.97+.064*z
function storeDeck(m,l,r,a,b){
  const y=3.615,A=slope(a),B=slope(b)
  m.face([r,y,a],[l,y,a],[l,A-.08,a],[r,A-.08,a],63,trim)
  m.face([l,y,b],[r,y,b],[r,B-.08,b],[l,B-.08,b],63,trim)
  for(const x of [l,r]){
    const f=x===l?a:b,k=x===l?b:a
    m.face([x,y,f],[x,y,k],[x,slope(k)-.08,k],[x,slope(f)-.08,f],metal,trim)
  }
  shedRoof(m,l,r,b,a,B,A,3,0xefece6,white)
}
export function partsShell(m,b,taupe){
  m.place(b)
  m.box((left+right)/2,-.04,(front+back)/2,right-left,3.655,front-back,taupe,63)
  m.box((wing+right)/2,-.04,5.13825,right-wing,3.655,4.8755,taupe,63)
  storeDeck(m,left,right,back,front)
  storeDeck(m,wing,right,2.529,back)
  // Two dark rectangles on the sloping white surface, with a mechanical
  // unit just inboard of each. Shallow rear return below the main pitch.
  for(const [l,r,a] of [[-14.081,-6.394,14.151],[11.047,15.397,11.226]]){
    const b=28.846
    m.face([l,slope(b)+.023,b],[r,slope(b)+.023,b],[r,slope(a)+.023,a],[l,slope(a)+.023,a],3,0x4e5054)
  }
  for(const [x,z] of [[-6.91,13.28],[9.932,12.81]])vent(m,x,slope(z)-.072,z,1.496,2.076,1.053)
  shedWing(m,[-4.104,6.069,14.028,3.014],2.856,2.964,0xa19b94,white,{skin:63,cover:3})
  m.place(shift(b,0,4.562,Math.PI))
  serviceDoor(m,8.376,.011,0x726966)
  m.place(b)
}

function washDeck(m,l,a,b){
  const y=x=>3.687+.009*x
  const k=3.497
  m.box((l+right)/2,k,(a+b)/2,right-l,.146,b-a,0xb8b7ab,0,0,true)
  m.face([l,y(l),b],[right,y(right),b],[right,y(right),a],[l,y(l),a],metal,0xbab8b2)
  for(const s of [-1,1]){
    const z=s>0?b:a,p=s>0?l:right,q=s>0?right:l
    m.face([p,3.643,z],[q,3.643,z],[q,y(q),z],[p,y(p),z],0,white)
    m.box(s>0?right:l,3.602,(a+b)/2,.151,.332,b-a+.13,white)
    m.box((l+right)/2,3.401,z,right-l+.224,.167,.155,blue)
  }
}
function washLane(m,z,next,near){
  const small=z<divider,l=small?step:wing,x=(l+right)/2,w=right-l
  if(!near){
    m.box(x,-.012,z,w,1.319,.343,blue)
    m.box(x,1.307,z,w,2.24,.343,white,63)
    m.box(x,.018,z,w+.818,.107,.596,washed,concrete)
    m.box(17.467,.018,z,.164,3.511,.149,gate)
    if(next===undefined||z===divider)return
    m.box(x,3.368,(z+next)/2,.422,.149,next-z,steel)
    m.box(l,3.264,(z+next)/2,.253,.266,next-z,blue)
    return
  }
  m.box(17.467,.014,z,.192,1.14,.181,blue)
  m.box(17.467,2.647,z,.223,.263,.487,white)
  if(next===undefined||z===divider)return
  const mid=(z+next)/2
  m.box(x,.015,mid,.525,.039,3.486,iron,5,5)
  m.box(l+.786,.842,z+.234,.589,.839,.158,iron)
  m.box(l+.786,1.263,z+.327,.398,.264,.044,0xd2c7ad)
  m.box(x,3.284,mid,1.439,.086,.178,0xf1e9b4)
  if(small){
    m.box(x,3.223,mid-.842,.071,.071,2.081,iron)
    m.box(x,.674,z+.346,.058,2.574,.058,steel)
    m.box(x,1.291,z+.227,.604,.72,.117,blue)
  }else{
    for(const s of [-1,1]){
      m.box(x-.682,.02,mid+s*1.612,.232,3.21,.159,steel)
      m.box(x-.682,.031,mid+s*1.612,.314,.843,.283,blue)
      m.box(x,.028,mid+s*1.277,w-.423,.063,.085,0xc89f45)
    }
    m.box(x-.682,3.032,mid,.497,.214,3.321,steel)
  }
}

export function partsService(m,b,near){
  m.place(b)
  for(const z of machines)equipment(m,z,near)
  for(const [i,z] of supports.entries())washLane(m,z,supports[i+1],near)
  if(near)return
  washDeck(m,wing,divider,2.529)
  washDeck(m,step,end,divider)
  m.box((right+wing)/2,-.017,(plant+divider)/2,right-wing-.034,3.508,plant-divider-.343,white,63)
  m.box((right+wing)/2,-.016,(plant+divider)/2,right-wing+.066,1.322,plant-divider-.321,blue)
  m.place(shift(b,right,0,turn))
  serviceDoor(m,9.737,.072,blue)
  m.place(shift(b,wing,0,-turn))
  serviceDoor(m,-10.827,.064,blue)
  m.place(b)
  // The narrow white duct jogs towards the high side at the wall offset.
  m.box(11.815,3.799,-20.179,.648,.356,17.744,white)
  m.box(10.091,3.78,-3.837,.653,.373,6.109,white)
  m.place(shift(b,10.953,-9.085,-.372))
  m.box(0,3.796,0,.646,.367,4.981,white)
  m.place(b)
  for(const x of [5.264,8.19])vent(m,x,3.721,-6.883,.491,.476,.504)
  m.box(wing,3.741,-4.844,.165,.324,14.851,blue)
  // The kiosk and red railings stop short of the first open lane.
  flat(m,21.516,4.702,3.018,3.761,2.481,white,metal,0xc2b29c)
  panes(m,21.516,.913,6.639,2.811,1.319,3,iron)
  for(const z of gateRows){
    rail(m,21.843,.032,z,7.676,1.512,gate,.196)
    for(const x of [18.005,25.681])m.box(x,.015,z,.137,1.677,.131,gate)
  }
  m.place(shift(b,23.025,4.702,turn))
  panes(m,0,.913,.043,3.437,1.317,3,iron)
  m.place(b)
}
