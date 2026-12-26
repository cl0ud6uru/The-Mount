// Service yard west of Evans Lane. Both sections share the same bearing.
// The modest step in the ridge and the deep offset of the end doors are
// visible from the road. The southwest corner of the lot is paved and open.
import {turn,shift,metal,white,concrete,glass,panel,shedRoof,shrub,hip} from './kit.js'
import {shell,door,bay,stoop,grille,windowBay,gutter,chimney} from './lloydKit.js'
import {surface} from '../pavement.js'

const enamel=0xd9dfe3,silver=0xe4e6e6,trim=0x4c5055,apron=0xbcb6a9
function lamp(m,x,z,h){
  m.box(x,h,z+.148,.407,.171,.323,trim)
  panel(m,x,h+.026,z+.325,.34,.103,0,0xffdfa9)
}
function lower(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.04,.241,10.777,9.853,3.201,4.962,0xe3e2dc,63,silver,'side',metal)
    shell(m,b,9.78,2.575,8.961,14.344,3.146,5.37,enamel,63,0xe9e9e7,'side',metal)
    m.box(.04,2.961,5.216,10.803,.206,.158,trim)
    m.box(9.78,2.937,9.703,8.98,.195,.159,trim)
  }else{
    for(const x of [-5.185,5.073])gutter(m,x,5.1675,2.981)
    for(const x of [5.5,13.965])gutter(m,x,9.747,2.938)
    lamp(m,-.297,5.1675,2.759)
    for(const u of [5.906,13.821])lamp(m,u,9.747,2.604)
  }
  bay(m,near,-2.813,5.1675,3.892,2.494,0xd6d5cd)
  bay(m,near,2.063,5.1675,3.744,2.494,0xd6d5cd)
  door(m,near,12.771,9.747,0x656969,.047,false)
  panesFront(m,near,9.029,9.747,4.833)
  m.place(shift(b,-5.3485,.241,-turn))
  for(const x of [-2.715,.143,2.67])windowBay(m,near,x,0,1.253,0,1.597,.782)
  if(near)grille(m,0,3.789,.087,1.187)
}
function panesFront(m,near,x,z,w){
  if(!near){
    panel(m,x,.463,z+.021,w+.165,1.953,0,trim)
    panel(m,x,.558,z+.032,w,1.749,glass)
  }else{
    m.box(x,.433,z+.071,w+.236,.121,.169,0xb3b0a8)
    for(let i=-1;i<=1;i++)panel(m,x+i*w*.25,.532,z+.048,.084,1.836,0,0xdcded9)
    panel(m,x,1.974,z+.058,w,.071,0,0xdcded9)
  }
}

function longHall(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.855,.362,26.936,14.614,4.057,6.426,0xc6cbd0,63,0xe1e5e6,'side',metal,trim)
    m.box(.855,3.616,7.73,26.985,.331,.174,trim)
    m.box(.855,-.02,7.69,26.928,.498,.079,0x656565)
    m.box(-4.684,3.45,7.883,15.363,.157,.738,0xeeeeea)
    m.box(-4.684,3.416,8.226,15.427,.106,.081,trim)
  }else{
    for(const x of [-12.402,-5.488,2.796,8.99,14.085]){
      m.box(x,.055,7.801,.223,3.571,.211,0x95999b)
      m.box(x,.036,7.951,.248,.176,.536,trim)
    }
    for(const x of [-9.12,-1.401,6.143,11.701])lamp(m,x,7.709,3.297)
    for(const x of [-10.98,-4.401,1.96])m.box(x,3.267,7.804,.09,.255,.288,trim)
    for(const x of [-7.517,4.412,12.47])m.box(x,6.32,.371,.267,.38,.238,0x8f989a)
    m.box(1.795,3.017,7.801,.826,.296,.179,0x555c5f)
    panel(m,1.795,3.049,7.908,.711,.201,0,0xe8e7e1)
  }
  for(const x of [-8.785,-2.043])bay(m,near,x,7.755,5.441,3.109,0x53565b)
  panesFront(m,near,5.951,7.743,4.38)
  door(m,near,10.306,7.743,0x536276,.061,false)
  panesFront(m,near,12.516,7.743,1.913)
  m.place(shift(b,14.323,.362,turn))
  if(near){
    grille(m,0,5.048,.085,1.521)
    lamp(m,-4.901,.026,3.056)
    for(const x of [-7.082,7.115])m.box(x,.109,.091,.16,3.703,.167,0x989da1)
    m.box(0,3.723,.049,14.606,.221,.123,trim)
  }
  door(m,near,-4.028,0,0x787e84,.058,false)
}

const linen=0xe5e4dc
function ridgeHouse(m,b,near){
  const slate=0x74777a,evergreen=0x416655
  m.place(b)
  if(!near){
    shell(m,b,.15,3.041,20.976,8.826,2.87,4.45,linen,16,slate,'hip')
    m.box(-1.054,-.046,-3.831,10.767,2.763,5.746,linen,16)
    shedRoof(m,-6.631,4.552,-.668,-7.059,3.144,2.762,metal,0xe7e7df,white)
    chimney(m,1.598,3.45,3.677,4.89,0x71574e)
    // The green roof sits below the main eaves at the drive end.
    shell(m,b,-12.837,-.754,5.286,8.754,2.328,3.067,0xdcd8c8,63,evergreen,'front',metal,evergreen)
    stoop(m,1.769,7.454,4.868,1.983,.294)
    hip(m,1.769,7.44,5.199,4.638,2.748,.962,slate,1,white)
    for(const x of [-.529,4.067])m.box(x,.286,9.218,.164,2.342,.164,white)
  }else{
    for(const x of [-10.17,10.475])gutter(m,x,7.454,2.854)
    for(const x of [-.529,4.067]){
      m.box(x,.286,9.218,.299,.718,.299,0xb09a82)
      m.box(x,2.356,9.218,.225,.214,.225,white)
    }
    for(const x of [-5.066,-3.617,-1.859,5.377,7.068,8.91])shrub(m,x,8.227,.631,.742+.114*Math.sin(x))
    for(const x of [-4.496,.149,3.023])m.box(x,2.946,-4.83,.19,.392,.198,0x8b8d88)
  }
  door(m,near,1.769,7.454,evergreen,.294)
  for(const x of [-3.866,7.493])windowBay(m,near,x,7.454,2.441,evergreen,.872,1.427)
  bay(m,near,-8.06,7.454,3.416,2.363,0xd1cdc4)
  bay(m,near,-12.837,3.623,3.746,2.032,0xe1dfd8)
  m.place(shift(b,10.638,3.041,turn))
  for(const x of [-2.336,2.007])windowBay(m,near,x,0,1.486,evergreen)
  m.place(shift(b,-1.054,-6.704,Math.PI))
  door(m,near,-1.899,0,0x81766b,.149)
  if(!near)stoop(m,-1.899,0,1.664,.836,.149)
  for(const x of [1.495,3.638])windowBay(m,near,x,0,1.211)
}
export const millYard=[
  {x:136.92,z:-214.83,angle:1.58699,cleared:true,open:true,draw(){}},
  {x:154.94,z:-238.66,angle:1.07873,rotation:1.06203-1.07873-turn,open:true,draw:lower,
    collide(solid){
      solid(.04,.241,10.777,9.853)
      solid(9.78,2.575,8.961,14.344)
    }},
  {x:177.16,z:-223.55,angle:1.06203,rotation:-turn,open:true,draw:longHall,
    outline:[-3.31,.362,35.266,14.614],
    collide(solid){solid(.855,.362,26.936,14.614)},
    plan({area,patch}){
      // Older gravel in the west bay meets the paved entry without a kerb.
      patch([[-37.324,-2.371],[-11.307,1.172],[-10.183,28.846],[-37.981,31.46]],-.015,0xaaa496,surface.gravel)
      patch([[-12.206,6.948],[29.646,-1.589],[26.973,27.723],[-10.183,28.846]],-.013,0x989691,surface.old)
      patch([[14.143,-3.527],[29.646,-3.531],[29.646,-1.589],[14.143,1.569]],-.013,0x989691,surface.old)
      patch([[28.118,4.949],[35.213,6.36],[34.821,12.57],[27.422,14.39]],-.009,apron,surface.stone)
      patch([[27.42,16.04],[34.647,17.121],[33.143,22.847],[27.06,23.977]],-.009,apron,surface.stone)
      area(-2.61,9.717,32.96,4.612,0,apron,surface.stone,-.008)
      for(const x of [-18.296,-12.537,-6.81,-1.114,4.65,10.352])area(x,9.893,.041,4.157,0,0x868078,surface.paint,-.005)
      // Low-contrast stall marks in the far yard.
      for(let i=0;i<=4;i++)area(-34.19,13.911+i*3.34,5.84,.058,0,0xd7d0b8,surface.paint,-.003)
      area(-26.134,4.075,11.923,2.687,0,0xb8b1a3,surface.stone,-.008)
    }},
  {x:202.92,z:-240.81,angle:1.02354,open:true,draw:ridgeHouse,
    collide(solid,post){
      solid(.15,3.041,20.976,8.826)
      solid(-1.054,-3.831,10.767,5.746)
      solid(-12.837,-.754,5.286,8.754)
      for(const x of [-.529,4.067])post(x,9.218,.135)
    },
    plan({area,patch}){
      patch([[-14.852,3.621],[-10.207,3.621],[-9.827,12.433],[-14.371,10.978]],-.013,apron,surface.stone)
      patch([[-10.343,7.403],[-5.821,7.403],[-6.157,12.768],[-12.039,12.442]],-.012,apron,surface.stone)
      patch([[-12.039,12.442],[-6.157,12.768],[-6.661,21.572],[-10.432,21.287]],-.012,apron,surface.stone)
      patch([[-10.432,21.287],[-6.661,21.572],[-5.621,24.027],[-11.63,23.514]],-.009,apron,surface.stone)
      area(-2.001,10.198,8.962,1.1,0,0xc2bbac,surface.stone,.012)
    }}
]
