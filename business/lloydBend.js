// Two independent lots back onto one another here. The bright roof on
// Lloyd has projecting bays. The Evans Lane house has a much lower ridge.
import {turn,shift,white,metal,gable,panel,shrub} from './kit.js'
import {shell,door,windowBay,stoop,gutter,bay,grille} from './lloydKit.js'
import {surface} from '../pavement.js'

const blue=0x86919c,clap=0xeeeae0,green=0x385447
function corner(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-4.253,-3.879,4.198,6.2,2.387,3.559,clap,16,blue,'front',metal)
    shell(m,b,-5.021,2.095,9.574,8.174,2.558,4.201,clap,16,blue,'hip',metal)
    shell(m,b,3.604,2.706,13.429,8.126,2.788,4.537,clap,16,blue,'side',metal)
    // Set the gables against the separate slopes, just above the front plate.
    shell(m,b,-2.826,5.458,4.395,3.414,2.61,4.469,clap,16,0x8995a2,'front',metal)
    gable(m,3.547,5.991,3.998,5.366,2.661,1.371,blue,clap,white,16,metal)
    stoop(m,3.547,6.769,3.564,1.72,.211)
    for(const x of [1.89,5.204])m.box(x,.192,8.377,.154,2.478,.154,white)
    for(let i=0;i<6;i++)m.box(-.127+i*1.781,4.358,2.694,.176,.303,.201,0x696f72)
  }else{
    for(const x of [5.703,10.174])gutter(m,x,6.769,2.784)
    gutter(m,-9.657,6.182,2.54)
    for(const x of [1.89,5.204]){
      m.box(x,.21,8.377,.263,.564,.263,0xe2ded2)
      m.box(x,2.481,8.377,.247,.162,.247,white)
    }
    grille(m,-2.826,3.388,7.242,1.017)
    grille(m,3.547,3.152,8.545,1.051)
    for(const [x,z,r,h] of [[-9.273,6.835,.528,.814],[-7.356,6.871,.494,.728],[-5.829,6.849,.492,.728],
      [-4.638,7.861,.572,1.027],[-2.946,7.837,.509,.729],[-1.106,7.792,.54,.84],[.59,7.681,.606,.949],
      [6.423,7.507,.426,.702],[7.702,7.588,.499,.71],[9.54,7.501,.618,1.192]])shrub(m,x,z,r,h)
  }
  door(m,near,3.547,6.769,green,.211)
  windowBay(m,near,-7.413,6.182,2.263,green,.852,1.391)
  windowBay(m,near,-2.826,7.165,2.318,green,.793,1.462)
  windowBay(m,near,.443,6.769,1.067,green)
  windowBay(m,near,7.836,6.769,2.286,green)
  m.place(shift(b,10.3185,2.706,turn))
  for(const x of [-2.47,2.223])windowBay(m,near,x,0,1.157,green)
  if(near)grille(m,0,3.37,.095,.946)
  m.place(shift(b,-9.808,2.095,-turn))
  for(const x of [-2.139,1.972])windowBay(m,near,x,0,1.353,green)
  if(near)for(const x of [-3.41,-2.143,.216,1.438,3.269])shrub(m,x,.723,.52,.805)
  m.place(shift(b,-4.253,-6.979,Math.PI))
  windowBay(m,near,0,0,1.392)
  m.place(shift(b,3.604,-1.357,Math.PI))
  door(m,near,2,0,green,.162,false)
  if(!near)stoop(m,2,0,1.572,1.044,.162)
  for(const x of [-4.673,-1.513,4.281])windowBay(m,near,x,0,1.183)
}

function motorHouse(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.183,.27,11.694,8.452,2.97,5.277,0xe6e5dc,16,0x78838f,'side',metal)
    // Short utility roof alongside the rear hedge, on its own bearing.
    const f=shift(b,3.657,-7.471,.317)
    shell(m,f,0,0,4.02,3.035,2.122,2.822,0xdad9cf,63,0xe7e5df,'side',metal)
    panel(m,0,.027,1.535,1.791,1.937,0,0xaaa99e)
    panel(m,0,.068,1.548,.068,1.878,0,0xd8d9d3)
    m.place(b)
  }else{
    for(const x of [-5.467,5.866])gutter(m,x,4.496,2.955)
    m.box(0,2.786,4.575,11.541,.071,.204,white)
  }
  for(const x of [-2.141,3.062])bay(m,near,x,4.496,4.438,2.377,0xe2dfd5,true)
  door(m,near,-4.939,4.496,green,.086,false)
  for(const s of [-1,1]){
    m.place(shift(b,.183+s*5.847,.27,s*turn))
    for(const x of [-2.07,2.064])windowBay(m,near,x,0,1.296,0,1.184,1.13)
    if(near)grille(m,0,3.783,.089,1.094)
  }
}

const plaster=0xe5dece,roof=0x7d7467
function upper(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-4.716,-4.63,4.79,8.156,2.684,3.692,plaster,16,roof,'front')
    shell(m,b,-4.06,1.993,19.356,9.322,2.702,4.236,plaster,16,roof,'hip')
    shell(m,b,9.638,2.396,8.159,8.63,2.884,4.475,0xe1d8cb,16,0x736a5f)
    gable(m,1.018,5.213,5.882,6.15,2.757,1.225,roof,plaster,white,16)
    stoop(m,1.018,6.654,5.323,1.442,.211)
    for(const x of [-1.431,3.46])m.box(x,.192,7.936,.154,2.571,.154,white)
    for(const x of [-10.47,-4.381,1.141,9.414])m.box(x,4.065,x===9.414?2.427:1.946,.164,.611,.175,0x70706d)
  }else{
    gutter(m,-13.571,6.654,2.693)
    for(const x of [5.756,13.55])gutter(m,x,6.711,2.84)
    for(const x of [-12.21,-9.88,-8.491,-5.207,-3.109])shrub(m,x,7.296,.583,.751+x*.012)
    grille(m,1.018,3.271,8.164,.99)
  }
  for(const x of [-11.485,-7.617,-3.794])windowBay(m,near,x,6.654,1.782,0x544739,.881,1.382)
  door(m,near,.388,6.654,0x864937,.211)
  windowBay(m,near,2.026,6.654,1.292,0,.832,1.41)
  windowBay(m,near,4.676,6.654,.745,0,.958,1.229)
  bay(m,near,9.638,6.711,5.884,2.409,0xcac5b8,true)
  m.place(shift(b,13.7175,2.396,turn))
  if(near)grille(m,0,3.483,.079,1.117)
  for(const x of [-2.26,1.896])windowBay(m,near,x,0,1.329,0,1.27,.947)
  m.place(shift(b,-13.738,1.993,-turn))
  for(const x of [-2.16,2.165])windowBay(m,near,x,0,1.276,0x544739)
  m.place(shift(b,-4.716,-8.708,Math.PI))
  windowBay(m,near,-1.162,0,1.056)
  door(m,near,.928,0,0x705e49,.15)
  if(!near)stoop(m,.928,0,1.535,.847,.15)
  m.place(shift(b,0,-2.668,Math.PI))
  for(const x of [-2.862,.655,9.781,12.284])windowBay(m,near,x,0,1.199)
}

export const lloydBend=[
  {x:207.65,z:-158.73,angle:-.50182,open:true,draw:corner,
    collide(solid,post){
      solid(-5.021,2.095,9.574,8.174)
      solid(3.604,2.706,13.429,8.126)
      solid(-2.826,5.458,4.395,3.414)
      solid(-4.253,-3.879,4.198,6.2)
      for(const x of [1.89,5.204])post(x,8.377,.124)
    },
    plan({area,patch}){
      area(-11.514,2.964,1.238,10.979,0,0xbfb6a6,surface.stone,.009)
      area(-4.732,8.936,14.791,1.192,0,0xbfb6a6,surface.stone,.012)
      area(6.461,8.937,8.011,1.19,0,0xbfb6a6,surface.stone,.014)
      patch([[2.919,9.24],[4.13,9.24],[4.56,13.91],[3.21,14.28]],.009,0xc2b9ab,surface.stone)
      area(-3.257,7.83,6.921,1.08,0,0x6d5846,surface.old,-.005)
      area(7.844,7.537,4.679,1.366,0,0x71593f,surface.old,-.006)
    }},
  {x:225.39,z:-156.42,angle:-.57418,open:true,draw:motorHouse,
    collide(solid){
      solid(.183,.27,11.694,8.452)
      solid(3.657,-7.471,4.02,3.035,.317)
    },
    plan({area,patch}){
      patch([[-6.038,4.496],[6.038,4.496],[5.9,13.45],[-5.545,15.453]],-.013,0xbdb6a6,surface.stone)
      patch([[-5.545,15.453],[5.9,13.45],[6.834,14.838],[-6.078,19.036]],-.009,0xbeb6a7,surface.stone)
      for(const x of [-4.786,.364])area(x,9.497,.031,9.927,0,0x928979,surface.paint,-.004)
      area(.05,10.4,11.684,.032,0,0x928979,surface.paint,-.005)
    }},
  {x:226.65,z:-180.89,angle:-2.13889,open:true,draw:upper,
    collide(solid,post){
      solid(-4.716,-4.63,4.79,8.156)
      solid(-4.06,1.993,19.356,9.322)
      solid(9.638,2.396,8.159,8.63)
      for(const x of [-1.431,3.46])post(x,7.936,.111)
    },
    plan({patch,area}){
      const old=0x807d78
      patch([[5.483,6.711],[13.54,6.711],[12.614,12.96],[4.707,15.583]],-.012,old,surface.old)
      patch([[1.023,9.216],[5.483,6.711],[4.707,15.583],[1.588,15.47]],-.012,old,surface.old)
      patch([[1.588,15.47],[4.707,15.583],[4.878,21.432],[1.521,21.248]],-.012,old,surface.old)
      patch([[1.521,21.248],[4.878,21.432],[6.04,23.97],[.409,23.591]],-.008,0xac9f91,surface.stone)
      area(1.49,8.87,1.168,2.591,0,0xbeb7a9,surface.stone,.01)
    }}
]
