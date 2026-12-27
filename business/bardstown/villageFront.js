import {white,iron,metal,concrete,pot} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,door,sash,stoop,bay,hall} from './architecture.js'
import {parcel} from './survey.js'

const lowRow=home(70,{
  type:'apartments',skin:'stone',wall:'#d0ba9d',trim:'#e9e3d7',door:'#5c4134',roof:'#7b7c77',
  blocks:[[.003,2.4,32.892,9.654,2.746,1.978,'hip'],[13.535,-4.773,5.817,4.908,2.729,1.441,'gable']],
  doors:[door(-3.286,7.227,.108),door(8.286,7.227,.129),door(10.605,-4.171,.081,'glass',1.052,2.13,-1)],
  windows:[sash(-8.134,7.227,1.043,1.284,.898,1),sash(-5.629,7.227,3.439,1.283,.886,3,'plain'),
    sash(-.989,7.227,1.559,1.318,.869,2),sash(5.044,7.227,2.713,1.155,.987,3),
    sash(12.435,7.227,2.872,1.051,1.152,3),sash(15.175,7.227,1.828,1.051,1.152,2),
    ...[-13.67,-9.72,-6.17,1.359,6.12].map(x=>sash(x,-2.427,1.387,1.219,.978,2,'plain',2))],
  porches:[stoop(8.206,7.227,3.026,1.344,.139,2.61,.421,'hip',2)],
  drive:[[-12.565,7.197,5.773],[-12.756,14.125,6.936],[-13.164,31.718,6.553]],paving:'asphalt',
  walk:[[-12.192,9.31],[8.209,9.31],[8.209,8.55]],
  trees:[[5.431,15.277,8.592,0],[12.313,22.179,7.897,0]],
  shrubs:[[10.19,8.389,.7,.817],[6.104,8.448,.764,.777]],
  extra:{
    collide(){},
    draw(m,b,near){
      if(!near){
        m.place(b)
        bay(m,-12.675,7.245,5.371,2.196,white,0,0xd7d3c9)
        for(const x of [-8.78,1.206,9.891,15.952])m.box(x,.016,7.305,.074,2.744,.081,0xe4dece)
      }
    }
  }
})
const office=home(72,{
  type:'office',wall:'#f4f0e9',roof:'#b4825b',shutter:'#292b2d',door:'#6e4836',trim:'#f7e9d7',
  blocks:[[0,0,11.97,7.619,2.704,1.492,'hip']],
  doors:[door(-2.915,3.81,.215),door(2.918,3.81,.214)],
  windows:[sash(-4.635,3.81,1.073,1.404,.815,1,'shutters'),sash(4.629,3.81,1.073,1.404,.817,1,'shutters'),
    sash(-1.237,3.81,.694,.815,1.437),sash(1.353,3.81,.694,.815,1.437)],
  porches:[stoop(0,3.809,11.953,1.139,.218,2.603,.46,'hip',3)],
  extra:{
    collide(){},
    plan({walk,area,row}){
      area(-.176,9.421,15.539,11.932,-.018,0x555356,surface.old,-.005)
      walk(-.021,5.513,12.113,1.179)
      row(-.251,9.636,5,0,[0,1,4],2.91)
      area(8.901,5.179,5.253,22.393,.041,0x85817b)
    },
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const x of [-1.756,1.789])pot(m,x,.026,5.192,.365,true,white)
      for(let i=-2;i<=2;i++)m.box(-.251+i*2.91,.016,6.935,2.106,.121,.172,0xdcc994,concrete)
    }
  }
})

// For the two fronts obscured in the panorama, use the visible porch ends
// and the aerials for the pitch, extent of the shelter and driveway edges.
const front=home(73,{
  wall:'#e2dcc9',trim:'#f2f0e9',roof:'#75756f',
  blocks:[[0,-1.372,12.621,9.681,3.082,1.471,'hip']],
  doors:[door(-2.382,3.469,.524,'storm')],
  windows:[sash(-4.895,3.469,1.405,1.339,1.051,2),sash(1.311,3.469,2.033,1.341,1.052,2),sash(4.738,3.469)],
  porches:[stoop(-.76,3.46,11.055,2.748,.528,2.919,.582,'hip',5,'rail')],
  drive:[[-8.679,-12.733,3.861],[-8.068,4.629,3.624],[-7.654,26.751,4.271]],paving:'gravel',
  trees:[[-1.721,14.767,6.221,0],[4.831,10.362,8.154,0]],
  shrubs:[[3.65,7.245,.991,1.142],[-5.658,7.37,.787,1.018]]
})
const smallGarage=garage(74,{
  wall:0xe6e3d8,skin:finish.siding,shape:'hip',cover:finish.shingle,
  eave:2.467,rise:1.268,roof:0x827d74,bays:[[-1.697,3.492,2.124,white]],entry:[1.623,white],
  collide(solid,post){
    for(const x of [5.121,10.841])for(const z of [-2.32,2.014])post(x,z,.058)
  },
  extra(m,b,near){
    if(near)return
    for(const x of [5.121,10.841])for(const z of [-2.32,2.014])m.box(x,0,z,.092,2.34,.095,iron)
    m.box(7.981,2.269,-.152,6.194,.149,4.798,white,metal,metal,true)
  }
})
const driveHouse=home(75,{
  skin:'brick',wall:'#975641',roof:'#77716b',trim:'#ede9df',
  blocks:[[0,0,14.475,8.837,2.951,1.969,'side','brick','#9e5946','siding','#eee8d9']],
  gables:[[-3.391,4.452,6.987,4.411,2.952,1.752,'siding','#eee7d9']],
  doors:[door(-1.381,4.419,.437,'glass')],
  windows:[sash(-4.672,4.419,2.073,1.421,1.062,2),sash(1.648,4.419,1.553,1.337,1.056,2),sash(5.118,4.419,1.186,1.341,1.078)],
  porches:[stoop(-1.381,4.419,2.179,1.273,.436,2.69,0,'none',0)],
  drive:[[10.267,-18.714,4.535],[9.649,.626,3.954],[10.432,25.464,4.684]],paving:'gravel',
  trees:[[-6.979,11.946,7.459,0],[6.862,12.917,5.894,0]],
  shrubs:[[-5.052,5.1,.639,.771],[3.116,5.034,.599,.76]]
})
const backGarage=garage(76,{
  turns:2,eave:3.969,rise:.911,roof:0xa9b1b5,trim:white,wall:0xc5c7bf,
  bays:[[0,3.863,3.392,0xe9e9e4,3]]
})

const blackRoof=home(78,{
  wall:'#eeeae0',trim:'#efebe0',roof:'#343638',metal:true,
  blocks:[[-2.273,-.471,13.371,8.893,2.666,1.723,'hip'],[6.68,-.591,4.53,8.642,2.562,1.238,'hip']],
  gables:[[-4.519,4.143,7.383,4.612,2.682,1.953,'siding','#f4f3ed']],
  doors:[door(.778,3.972,.251)],
  windows:[sash(-6.113,3.972,1.706,1.383,.794,2,'shutters'),sash(-2.466,3.972,1.343,1.38,.794,2),
    sash(2.731,3.972,1.52,1.36,.819,2,'shutters')],
  porches:[stoop(.61,3.971,7.231,1.055,.244,2.497,.319,'hip',3,'iron')],
  garage:'#393938',garages:[[6.627,3.734,3.441,2.184,'plain']],
  drive:[[6.596,3.649,5.038],[7.455,7.824,7.982],[9.633,23.682,7.44],[10.199,27.056,7.732]],
  walk:[[.776,4.948],[.776,5.947],[6.706,5.947]],
  trees:[[-3.872,19.728,6.88,0]],
  shrubs:[[-7.822,4.931,.763,.721],[-6.375,5.167,.653,.737],[-4.961,5.218,.718,.855],[-2.839,5.785,.707,.732],[2.666,5.673,.574,.61],[3.947,5.563,.583,.622]],
  extra:{
    collide(){},
    draw(m,b,near){
      if(near){
        m.place(b)
        pot(m,3.565,.097,5.401,.361,true)
      }
    }
  }
})
const back=parcel('078a',{
  type:'shed',height:3.174,roofColor:0x444241,open:true,
  collide(solid){solid(-.428,0,6.458,4.16);solid(4.791,-.526,3.981,3.093)},
  draw(m,b,near){
    if(near)return
    hall(m,b,-.428,0,6.458,4.16,2.449,.939,{wall:0xdcd5c8,roof:0x3d3c3b,skin:finish.siding})
    hall(m,b,4.791,-.526,3.981,3.093,2.137,.671,{wall:0xe6e0d6,roof:0x312e2e,skin:finish.siding,shape:'side'})
  }
})
const leanTo=parcel(79,{
  type:'shed',height:3.15,roofColor:0x8e776b,
  draw(m,b,near){
    if(near)return
    hall(m,b,.017,3.97,6.38,4.793,2.226,.976,{shape:'side',wall:0xd9d2bf,roof:0x815e50})
    hall(m,b,1.591,-2.409,3.182,7.983,2.16,.47,{wall:0xcdc5af,roof:0xbfb5a0})
    bay(m,-1.156,6.364,2.911,2.008,white)
    m.box(3.846,2.008,1.577,1.446,.157,6.947,0xdfdfd9,0,metal,true)
  }
})

const tan=home(80,{
  wall:'#c8b497',trim:'#f2eadb',roof:'#805e4e',
  blocks:[[0,0,9.69,12.543,2.919,3.104,'side']],
  doors:[door(-.458,6.272,.325,'glass')],
  windows:[sash(-2.926,6.272,.966,1.634,1.025,1,'grid'),sash(2.758,6.272,1.017,1.643,.991,1,'plain'),
    ...[-1,1].map(s=>sash(s*4.845,.084,.924,1.43,3.695,1,'blind',s)),
    sash(-4.845,-3.675,1.458,1.161,.992,2,'plain',-1)],
  porches:[stoop(-.449,6.272,2.861,1.714,.324,2.92,1.222,'gable',2)],
  drive:[[-6.645,-9.375,3.26],[-6.459,6.773,3.065],[-6.513,25.646,3.834]],paving:'asphalt',
  shrubs:[[-2.412,7.29,.511,.446],[1.847,7.19,.614,.502]]
})
const brown=garage(81,{
  eave:2.814,rise:1.528,wall:0x8c583d,roof:0x695141,skin:finish.brick,cover:finish.shingle,
  entry:[-2.671,white,true],windows:[[.677,3.588,.588,1.674,3]],trim:0xebe1cb,
  plan({area}){area(-.486,10.961,9.564,9.832,0,0xad9d86,surface.gravel)}
})

export const villageFront=[lowRow,office,front,smallGarage,driveHouse,backGarage,blackRoof,back,leanTo,tan,brown]
