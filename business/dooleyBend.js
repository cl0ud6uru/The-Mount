import {shift,turn,panel,gable,hip,glass,concrete,metal} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

// The three roofs east of Dooley use the local survey and Kentucky's
// Phase 3 orthophoto. Door placement and wall finishes are estimates.
const ivory=0xece8dc,pewter=0x8d9b9b,linen=0xd6cfb7,bronze=0x4a4440
const longBay=[-3.48,0,10.76,11.53],addition=[5.38,0,6.96,11.53]
const square=[0,0,9.99,8.13]
const home=[0,4.36,12.12,11.52],tail=[2.325,-5.76,7.46,8.72]

function skin(m,block,base,top,tint,tile){
  const [x,z,w,d]=block
  m.box(x,-.053,z,w,base+.053,d,0xa7a29a,concrete)
  for(const side of [1,-1])for(const end of [false,true]){
    const span=end?d:w,n=Math.ceil(span/3.85)
    const corner=(u,y)=>end?[x+side*w/2,y,z-side*span*(u/n-.5)]:[x+side*span*(u/n-.5),y,z+side*d/2]
    const levels=top-base>4?[base,3.012,top]:[base,top]
    for(let k=1;k<levels.length;k++)for(let i=0;i<n;i++){
      const a=levels[k-1],b=levels[k]
      m.face(corner(i,a),corner(i+1,a),corner(i+1,b),corner(i,b),tile,tint)
    }
  }
}

function overhead(m,x,z,w,h,near){
  if(!near){
    m.box(x,.012,z+.025,w+.17,h+.095,.124,bronze)
    panel(m,x,.046,z+.097,w,h-.045,0,ivory)
    return
  }
  for(let j=1;j<6;j++)panel(m,x,.023+j*h/6,z+.106,w,.028,0,0xaaa89e)
  for(const side of [-1,1]){
    m.box(x+side*(w/2+.076),.028,z+.093,.095,h,.112,0xc4c1b6)
    m.box(x+side*(w/2-.19),.241,z+.116,.15,.043,.038,bronze)
  }
  m.box(x,h+.044,z+.111,w+.287,.12,.18,ivory,0,0,true)
  m.box(x,h+.237,z+.105,.281,.17,.18,0x5b5d5b)
  panel(m,x,h+.253,z+.205,.233,.096,0,0xefe3c7)
}

function door(m,x,z,y,tint){
  m.box(x,y,z+.029,1.085,2.174,.136,ivory)
  panel(m,x,y+.023,z+.106,.942,2.066,finish.door,tint)
  m.box(x+.36,y+.98,z+.143,.061,.141,.057,0xb49b69)
  m.box(x,y-.012,z+.078,1.143,.041,.224,0x827c6d)
}
function sash(m,x,z,y,w,h,pair=false){
  m.box(x,y,z+.03,w,h,.104,ivory)
  const n=pair?2:1,span=(w-.071)/n
  for(let i=0;i<n;i++)panel(m,x+(i-(n-1)/2)*span,y+.073,z+.09,span-.075,h-.151,glass,0xb6bcb8)
  panel(m,x,y+h*.537,z+.099,w-.118,.052,0,ivory)
  m.box(x,y-.046,z+.055,w+.115,.077,.171,0xd3cbb9)
}

// The long footprint has a dark gable and a lighter single-slope roof.
// Run the joint along its depth and close both triangular returns.
function leanTo(m){
  const l=1.74,r=9.14,d=5.995,H=3.788,h=3.018
  const a=[l,H,d],b=[r,h,d],c=[r,h,-d],e=[l,H,-d]
  m.face(a,b,c,e,metal,0xa9b7bd)
  m.face([l,H-.115,d],[l,H-.115,-d],[r,h-.115,-d],[r,h-.115,d],0,linen)
  m.face([l,3.319,-d],[l,3.319,d],a,e,0,pewter)
  m.box(l,H-.04,0,.157,.081,2*d+.046,pewter,0,0,true)
  m.face([r,h-.119,d],[r,h-.119,-d],c,b,0,ivory)
  for(const s of [1,-1]){
    const z=s*5.765,p=[1.9,2.91,z],q=[8.86,2.91,z],u=[8.86,3.03,z],v=[1.9,3.74,z]
    if(s>0)m.face(p,q,u,v,metal,linen)
    else m.face(q,p,v,u,metal,linen)
    const f=[l,H,s*d],g=[r,h,s*d],F=[l,H-.115,s*d],G=[r,h-.115,s*d]
    if(s>0)m.face(F,G,g,f,0,ivory)
    else m.face(G,F,f,g,0,ivory)
  }
}
function longDraw(m,b,near){
  m.place(b)
  if(!near){
    skin(m,longBay,.148,3.353,0xc9c6b8,finish.siding)
    skin(m,addition,.125,2.91,linen,metal)
    gable(m,-3.48,0,11.22,11.994,3.24,1.73,0x676966,0xc9c6b8,ivory,finish.gable,finish.shingle)
    leanTo(m)
  }else{
    door(m,-1.59,5.765,.034,0x58584e)
    m.box(-3.48,3.834,5.893,.75,.457,.066,ivory)
    panel(m,-3.48,3.884,5.934,.613,.339,finish.blinds,0x7c786a)
    m.place(shift(b,-8.86,0,-turn))
    for(const x of [-2.86,2.79])sash(m,x,0,1.47,1.28,.916,true)
    m.place(b)
    m.box(8.868,.028,5.731,.104,2.916,.133,ivory)
    m.box(-8.866,.028,5.739,.091,3.162,.127,ivory)
  }
  overhead(m,-5.628,5.765,4.146,2.535,near)
  overhead(m,5.317,5.765,4.215,2.397,near)
}

function yardDraw(m,b,near){
  m.place(b)
  if(!near){
    skin(m,square,.187,2.965,0xccc2ab,finish.siding)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,8.572,10.49,2.868,1.509,0xa29986,0xccc2ab,ivory,finish.gable,finish.shingle)
  }else{
    door(m,-2.137,4.065,.038,0x676a5d)
    sash(m,1.891,4.065,1.273,1.67,1.082,true)
    for(const s of [-1,1])m.box(s*4.826,.014,4.134,.106,2.844,.117,ivory)
  }
  m.place(shift(b,-4.995,0,-turn))
  overhead(m,.14,0,5.43,2.357,near)
  if(near)panel(m,0,3.129,.105,.493,.372,finish.blinds,bronze)
  m.place(b)
}

// An independent entrance off Porter serves the tall hipped L.
function porch(m,near){
  if(!near){
    m.box(-2.25,-.043,10.712,3.27,.413,1.184,0xac9c87,concrete,concrete)
    m.box(-2.25,-.039,11.516,1.85,.221,.424,0xbdb4a6,concrete,concrete)
    hip(m,-2.25,10.788,3.68,1.674,3.071,.58,0x7a6860,finish.shingle,ivory)
    for(const s of [-1,1])m.box(-2.25+s*1.392,.37,11.09,.144,2.564,.144,ivory)
    return
  }
  door(m,-2.25,10.12,.372,0x495b52)
  m.box(-3.037,2.051,10.221,.157,.278,.152,bronze)
  panel(m,-3.037,2.113,10.304,.104,.15,0,0xf9ddb2)
  if(m.winterFace){
    const at=(i,r)=>[-2.25+r*Math.cos(i*Math.PI/5),1.873+r*Math.sin(i*Math.PI/5),10.245]
    for(let i=0;i<10;i++)m.winterFace(at(i,.121),at(i,.229),at(i+1,.229),at(i+1,.121),0,i%2?0x2f603e:0x214930)
    m.winterFace([-2.349,1.652,10.257],[-2.147,1.652,10.257],[-2.25,1.793,10.257],null,0,0xb62a21)
  }
}
function porterDraw(m,b,near){
  m.place(b)
  if(!near){
    for(const part of [home,tail])skin(m,part,.362,5.695,0xaf8466,finish.brick)
    hip(m,0,4.36,12.73,12.14,5.816,2.039,0x90675a,finish.hip,ivory,finish.hipEnd)
    m.place(shift(b,2.325,-4.08,turn))
    hip(m,0,0,12.71,8.002,5.787,1.582,0x8b655a,finish.hip,ivory,finish.hipEnd)
    m.place(b)
  }else{
    for(const x of [-4.896,-2.23,.85,4.006])sash(m,x,10.12,3.72,1.175,1.472)
    sash(m,-4.882,10.12,.97,1.252,1.566)
    sash(m,1.365,10.12,.976,2.247,1.536,true)
    sash(m,4.214,10.12,.976,1.275,1.536)
    for(const s of [-1,1]){
      m.box(5.934*s,.119,10.171,.105,5.573,.135,ivory)
      m.place(shift(b,s*6.06,0,s*turn))
      for(const z of (s===1?[7.81,3.54,-.067,-4.58,-8.076]:[.289,4.115,8.49]))
        for(const y of [1.02,3.77])sash(m,z,0,y,1.184,1.386)
      m.place(b)
    }
    m.place(shift(b,2.325,-10.12,Math.PI))
    for(const x of [-1.828,1.944])for(const y of [1.02,3.77])sash(m,x,0,y,1.175,1.386)
    m.place(b)
    m.box(2.955,6.573,3.633,.838,1.376,.761,0x965440,finish.brick)
    m.box(2.955,7.947,3.633,.926,.106,.838,0x827769)
  }
  porch(m,near)
}

export const dooleyBend=[
  {x:482.29,z:245.21,angle:1.12181,open:true,draw:longDraw,
    collide(solid){solid(0,0,17.72,11.53)},
    plan({patch,area}){
      patch([[-16.8,8.755],[-8.76,5.743],[-8.76,18.82],[-16.893,14.127]],.001,0x777677,surface.old)
      patch([[-8.76,5.743],[1.89,5.743],[1.63,19.395],[-8.76,18.82]],.001,0x777677,surface.old)
      patch([[1.89,5.743],[10.38,5.743],[10.95,19.273],[1.63,19.395]],.001,0xb5ad9f,surface.gravel)
      area(-1.59,6.157,1.49,.806,0,0xb7b1a5,surface.stone,.015)
    }},
  {x:481.29,z:206.46,angle:-2.05597,open:true,draw:yardDraw,
    collide(solid){solid(...square)},
    plan({patch,area}){
      patch([[-10.923,-3.62],[-4.98,-3.29],[-4.98,4.39],[-10.74,4.36]],-.002,0x807d77,surface.old)
      patch([[-10.74,4.36],[-4.98,4.39],[-7.47,8.03],[-11.044,8.03]],-.002,0x807d77,surface.old)
      area(-3.526,4.751,3.962,1.133,0,0xb2a898,surface.stone,.013)
    }},
  {x:532.46,z:193.13,angle:1.13627,open:true,draw:porterDraw,
    collide(solid){
      solid(...home)
      solid(...tail)
      solid(-2.25,10.712,3.27,1.184)
      solid(-2.25,11.516,1.85,.424)
    },
    plan({patch,area}){
      const drive=(a,b,c,d)=>patch([a,b,c,d],.002,0xb1a994,surface.gravel)
      drive([-29.72,16.43],[-26.27,8.72],[-22.68,11.217],[-23.89,17.267])
      drive([-26.27,8.72],[-17.86,5.46],[-16.12,12.82],[-22.68,11.217])
      drive([-17.86,5.46],[-10.12,4.38],[-8.71,11.238],[-16.12,12.82])
      drive([-10.12,4.38],[-6.13,3.025],[-6.13,10.76],[-8.71,11.238])
      area(-2.25,12.21,1.408,1.004,0,0xc2bba8,surface.stone,.014)
      patch([[-9.77,9.65],[-8.187,8.868],[-2.954,11.708],[-2.954,12.712]],.014,0xc2bba8,surface.stone)
    }}
]
