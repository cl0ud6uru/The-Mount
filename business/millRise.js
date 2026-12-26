// Old Mill and Justin Trace. The two northern roofs share a narrow drive.
// The longer brown roof has its own apron facing the bend in Justin Trace.
import {shift,turn,panel,gable,hip,metal,glass,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const trim=0xece9db,stone=0xb7ad99,slate=0x465052
function walls(m,x,z,w,d,h,color,tile){
  m.box(x,-.04,z,w,.24,d,stone,concrete)
  m.box(x,.2,z,w,h-.18,d,color,tile)
}
function sash(m,x,near,w=1.15,n=1){
  if(!near){
    panel(m,x,.893,.01,w,1.391,0,trim)
    for(let j=0;j<n;j++)panel(m,x+w*((j+.5)/n-.5),.974,.018,w/n-.105,1.221,glass)
    return
  }
  m.box(x,.852,.047,w+.113,.077,.15,stone)
  panel(m,x,2.253,.038,w+.129,.087,0,trim)
  for(let j=0;j<n;j++){
    const u=x+w*((j+.5)/n-.5)
    panel(m,u,1.651,.032,w/n-.106,.545,finish.blinds,0xcecabd)
    panel(m,u,.98,.043,.032,1.192,0,trim)
  }
  panel(m,x,1.582,.051,w,.061,0,trim)
  for(const s of [-1,1])m.box(x+s*(w/2-.028),.906,.031,.053,1.367,.069,trim)
}
function entry(m,x,near,paint){
  if(!near){
    panel(m,x,.16,.014,1.208,2.345,0,trim)
    panel(m,x,.191,.024,1.024,2.224,finish.door,paint)
    panel(m,x,1.381,.032,.728,.854,glass)
    return
  }
  for(const s of [-1,1])m.box(x+s*.557,.189,.053,.083,2.273,.091,trim)
  m.box(x,2.416,.048,1.311,.105,.116,trim)
  m.box(x,.008,.327,1.429,.175,.691,stone,concrete)
  m.box(x+.362,1.033,.083,.069,.091,.101,0xd7b65d)
  panel(m,x,1.784,.046,.727,.027,0,trim)
  panel(m,x,1.392,.044,.033,.827,0,trim)
  winterWreath(m,x,1.427,.09,.254)
}
function overhead(m,x,near,w){
  if(!near){
    panel(m,x,.008,.016,w+.243,2.41,0,trim)
    panel(m,x,.032,.029,w,2.278,finish.panel,0xc1c0b4)
    return
  }
  for(const s of [-1,1])m.box(x+s*(w/2+.059),.013,.066,.137,2.395,.125,trim)
  m.box(x,2.34,.074,w+.35,.103,.134,trim)
  for(let j=1;j<5;j++)panel(m,x,.035+j*.454,.039,w,.022,0,0x88837a)
  const n=w>4?6:4
  for(let j=0;j<n;j++)panel(m,x+w*((j+.5)/n-.5),1.893,.043,w/n-.134,.29,glass)
  m.box(x,.787,.071,.31,.047,.07,slate)
}
function vent(m,x,y){
  panel(m,x,y,.028,.627,.357,0,slate)
  for(let j=0;j<4;j++)m.box(x,y+.026+j*.089,.052,.657,.034,.073,trim)
}
function pipe(m,x){
  m.box(x,.066,.066,.09,2.608,.087,trim)
  m.box(x,.048,.17,.118,.109,.264,trim)
}
function darkRoof(m,b,near){
  m.place(b)
  if(!near){
    walls(m,.545,.473,9.62,9.1,2.807,0xbeb8a7,finish.siding)
    gable(m,.545,.473,10.21,9.5,2.81,1.208,0x475152,0xd1cbbb,trim,finish.gable,finish.shingle)
  }
  m.place(shift(b,0,5.023))
  overhead(m,1.186,near,5.58)
  entry(m,-2.869,near,slate)
  if(near){m.place(shift(b,.545,5.063));vent(m,0,3.093)}
  for(const s of [-1,1]){
    m.place(shift(b,.545+s*4.81,.473,s*turn))
    for(const u of [-2.179,2.11])sash(m,u,near,1.247)
    if(near)for(const u of [-4.313,4.313])pipe(m,u)
    else m.box(0,2.722,.28,9.496,.123,.107,trim)
  }
}

// The apron widens between the two buildings. These offsets share
// the same axis as the pale metal ridge and the green lower return.
const apron=[
  [-12.32,-7.13,18.49],[-10.61,-6.219,13.27],[-8.44,-5.067,8.17],
  [-7.672,-4.131,2.42],[-7.551,-4.174,-3.68],[-7.575,-3.688,-9.949],
  [-7.304,.254,-12.131],[-7.153,3.57,-17.689],[-6.24,4.41,-22.073]
]
function court({patch,area}){
  for(let j=1;j<apron.length;j++){
    const [x,u,z]=apron[j-1],[a,b,c]=apron[j]
    patch([[x,z],[u,z],[b,c],[a,c]],-.009,0x98958d,surface.old)
  }
  patch([[-12.32,18.49],[-7.13,18.49],[-6.82,21.096],[-12.27,18.599]],-.008,0x97948c,surface.old)
  area(-3.931,-5.769,1.634,4.298,0,0xa88a78,surface.brick,.004)
}
function paleRoof(m,b,near){
  const cladding=0xcac9b7,green=0x577a73
  m.place(b)
  if(!near){
    walls(m,.73,.874,8.255,12.951,3.009,cladding,finish.siding)
    gable(m,.73,.874,8.786,13.409,3.009,1.639,0x91a39e,cladding,trim,finish.gable,metal)
    m.box(.73,4.704,.874,.146,.08,13.531,0xaebeb7,metal,metal)
    walls(m,.73,-7.574,8.255,3.95,2.547,0xc5c3ae,finish.siding)
    m.box(.73,2.503,-7.615,8.767,.111,4.36,trim,0,0,true)
    m.face([-3.655,2.626,-5.411],[5.115,2.626,-5.411],[5.115,2.626,-9.816],[-3.655,2.626,-9.816],metal,green)
  }else{
    m.box(-2.034,3.498,3.819,.57,1.018,.665,0x9d8071,finish.brick)
    m.box(-2.034,4.489,3.819,.682,.105,.761,0x665c59)
    m.box(-2.034,4.587,3.819,.415,.063,.449,0x4f4c47)
  }
  m.place(shift(b,.73,7.35))
  for(const u of [-2.262,2.131])sash(m,u,near,1.772,2)
  if(near){m.place(shift(b,.73,7.419));vent(m,0,3.383)}
  m.place(shift(b,-3.398,0,-turn))
  entry(m,-4.693,near,green)
  for(const x of [-1.567,1.668,4.842])sash(m,x,near,1.317)
  if(near)for(const x of [-5.293,7.159])pipe(m,x)
  m.place(shift(b,4.858,0,turn))
  for(const x of [-5.141,-.245,3.482])sash(m,x,near,1.194)
  m.place(shift(b,.73,-9.549,Math.PI))
  for(const x of [-2.381,2.349])sash(m,x,near,1.276)
}

const plan=[[-.005,2.629,21.306,8.043],[6.256,-2.144,8.788,1.508],[-.985,-4.044,5.677,5.32]]
function longRoof(m,b,near){
  const board=0xd4c2aa,roof=0x877a75
  m.place(b)
  if(!near){
    for(const [x,z,w,d] of plan)walls(m,x,z,w,d,2.654,board,finish.siding)
    m.place(shift(b,0,2.636,turn))
    gable(m,0,0,8.564,21.716,2.649,1.059,roof,board,trim,finish.gable,finish.shingle)
    m.place(b)
    hip(m,6.271,-1.99,9.13,2.361,2.736,.301,roof,finish.shingle,trim)
    hip(m,5.752,5.725,10.212,2.317,2.73,.298,roof,finish.shingle,trim)
    m.box(-.985,2.607,-4.051,6.167,.151,5.547,trim,0,metal,true)
    m.box(1.722,2.381,7.22,3.042,.142,1.423,trim,0,finish.shingle,true)
    for(const x of [.35,3.094])m.box(x,.139,7.776,.123,2.293,.126,trim)
  }else{
    for(const x of [-8.815,-6.513,-3.104,-.225,3.154,6.468,9.24]){
      m.box(x,3.457,1.548,.177,.281,.201,slate)
      m.box(x,3.704,1.548,.211,.063,.236,0x766c62)
    }
    m.box(-4.557,3.315,1.064,.379,.659,.374,0x6e665b)
    m.box(-4.557,3.959,1.064,.463,.087,.44,0xcecbc2)
  }
  m.place(shift(b,-10.658,0,-turn))
  overhead(m,2.935,near,3.428)
  m.place(shift(b,0,6.651))
  entry(m,1.711,near,0x3f594b)
  for(const x of [-7.803,-3.142,5.72,8.482])sash(m,x,near,1.638,2)
  if(near)for(const x of [-10.468,10.464])pipe(m,x)
  m.place(shift(b,10.648,1.95,turn))
  for(const x of [-2.352,2.355])sash(m,x,near)
  m.place(shift(b,0,-1.393,Math.PI))
  for(const u of [5.311,8.01])sash(m,u,near,1.351)
  m.place(shift(b,0,-2.898,Math.PI))
  for(const u of [-8.588,-4.918])sash(m,u,near,1.574)
  m.place(shift(b,0,-6.704,Math.PI))
  sash(m,1.227,near,2.318,2)
}
function justin({patch,walk,area}){
  const slab=p=>patch(p,.005,0xc5beaf,surface.stone)
  slab([[-10.59,-.241],[-10.59,5.559],[-19.592,5.817],[-19.592,.04]])
  slab([[-19.592,.04],[-19.592,5.817],[-26.817,6.423],[-27.712,.238]])
  for(let i=0;i<5;i++)area(-13.04-i*2.9,2.866,.026,5.54,0,0x968f84,surface.stone,.009)
  slab([[-12.567,5.58],[-11.384,5.58],[-11.03,7.817],[-11.978,8.818]])
  slab([[-11.978,8.818],[-11.03,7.817],[1.882,8.066],[1.878,9.085]])
  walk(1.715,7.831,2.884,2.395)
}

export const millRise=[
  {x:32.51,z:479.57,angle:1.2042,outline:[.545,.473,9.62,9.1],draw:darkRoof},
  {x:57.82,z:489.21,angle:1.27258,rotation:-.077,outline:[.73,-1.1,8.255,16.9],draw:paleRoof,plan:court},
  {x:28.98,z:505.93,angle:-.94679,rotation:turn,draw:longRoof,plan:justin,
    collide(solid){for(const x of [.35,3.094])solid(x,7.776,.123,.126)}}
]
