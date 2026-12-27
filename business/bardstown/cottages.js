import {turn,shift,white,iron,metal,pylon,rail,panes,panel,entrance,awning,shrub} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,door,stoop,sash,serviceDoor} from './architecture.js'
import {parcel,vacant} from './survey.js'

// The two full porches have new timber rails, matching attic openings
// and quite different eaves. Preserve the gap down the drive between lots.
const gray=home(140,{
  wall:'#dddeda',roof:'#797976',trim:'#f5f3e8',railColor:'#98643a',door:'#352921',infill:false,
  blocks:[[-.528,-1.434,7.81,13.006,3.317,2.765,'gable']],
  windows:[sash(-.542,5.07,.759,1.32,3.895,1,'plain'),sash(-2.797,5.071,1.023,1.609,1.1),
    sash(1.425,5.071,1.266,1.623,1.1,2,'grid'),sash(-4.433,1.726,1.151,1.504,1.07,1,'blind',-1),
    sash(-4.433,-5.742,1.072,1.557,1.061,1,'blind',-1),sash(3.381,-3.81,1.091,1.571,1.055,1,'grid',1)],
  doors:[door(-.859,5.071,.571,'panel',1.041,2.146)],
  porches:[stoop(.013,5.071,8.885,2.871,.572,2.968,.847,'hip',4,'rail')],
  walk:[[-.859,8.791],[-.814,9.231],[-.132,12.796]],
  drive:[[6.661,-.509,3.142],[6.698,7.591,3.285],[6.921,13.745,3.556]],
  trees:[[-7.918,4.345,9.002,0],[-5.829,-9.159,8.923,0]],
  extra:{
    plan({park}){park(6.702,8.344,-.04)},
    collide(){},
    draw(m,b,near){
      if(near)return
      m.place(b)
      m.box(.009,.01,7.965,8.905,.548,.067,white)
      for(const s of [-1,1])m.box(-.859+s*.77,.053,8.382,.139,1.45,1.023,0xa3734a,72)
      for(let i=0;i<4;i++)m.box(-.859,.522-i*.14,8.077+i*.284,1.486,.051,.289,0x94633f)
    }
  }
})
const charcoal=home(142,{
  wall:'#535659',roof:'#48484a',metal:true,trim:'#ece9e1',door:'#494949',railColor:'#95603a',infill:false,
  blocks:[[0,-1.121,8.449,10.047,3.44,3.048,'gable']],
  windows:[sash(0,3.904,.831,1.064,4.193,1,'plain'),sash(-2.613,3.904,.948,1.448,1.209),
    sash(2.596,3.904,.962,1.446,1.207),sash(-4.225,.761,.808,1.407,1.394,1,'grid',-1),
    sash(-4.225,-4.391,.841,1.344,1.366,1,'blind',-1),sash(4.225,-2.299,1.13,1.431,1.16,1,'plain',1)],
  doors:[door(-.123,3.904,.923,'panel')],
  porches:[stoop(0,3.904,8.437,2.234,.926,3.129,.922,'hip',3,'rail')],
  drive:[[3.043,6.243,4.564],[3.042,10.613,6.516],[2.82,14.604,8.892]],paving:'asphalt',
  extra:{
    collide(solid){solid(-1.951,-.411,.774,.721)},
    draw(m,b,near){
      m.place(b)
      if(near){
        for(const x of [-.94,.681])m.box(x,.427,6.802,.126,1.032,1.416,0x805236,72)
      }else{
        m.box(-1.951,3.572,-.411,.77,2.722,.727,0x996757,finish.pier)
        m.box(-1.951,6.292,-.411,.879,.084,.815,iron)
        m.box(0,-.037,6.182,8.461,.966,.114,white)
        m.box(0,-.032,-1.124,8.477,.824,10.084,0xe4e2d8,63)
      }
    }
  }
})

const apartments=home(144,{
  type:'house',wall:'#e1ddd2',roof:'#79746b',trim:'#f4f0e5',turns:2,infill:false,
  blocks:[[.23,0,24.221,11.431,5.619,2.438,'hip'],[-12.067,-2.084,3.653,6.431,2.791,1.391,'hip']],
  windows:[...[-8.431,-3.51,3.298,8.351].flatMap(x=>[.83,3.701].flatMap(y=>[
    sash(x,5.717,1.824,1.289,y,2,'blind'),sash(x,-5.717,1.997,1.284,y,2,'plain',2)]))],
  doors:[door(-5.797,5.717,.086,'glass'),door(5.844,5.717,.086,'glass')],
  trees:[[3.413,-12.153,9.763,0],[-12.894,-11.622,8.576,0]],
  extra:{
    plan({walk}){walk(.068,6.492,24.616,1.339);walk(1.384,10.157,1.347,7.247)},
    collide(){},
    draw(m,b,near){
      if(near)return
      m.place(b)
      for(const x of [-7.693,-.573,6.681])m.box(x,7.627,.379,.604,.762,.586,iron,5)
    }
  }
})

const chiropractic=home(145,{
  name:'Mount Washington Chiropractic',type:'office',skin:'brick',wall:'#9e5c46',roof:'#615d5c',
  door:'#473e33',trim:'#eee7da',sides:['siding','#eee8de'],infill:false,
  blocks:[[0,-.84,9.223,9.607,3.381,3.528,'side','brick','#9e604d','siding','#f0e9dd']],
  dormers:[[-.104,3.401,3.217,3.392,4.006,1.869,1.163,'grid',2]],
  chimneys:[[-2.957,-.808,.689,.787,7.254]],
  windows:[sash(-2.654,3.967,.963,1.513,1.121),sash(2.657,3.967,.957,1.488,1.143),
    sash(4.613,-.912,.881,1.47,3.987,1,'plain',1),sash(4.613,-3.934,.966,1.424,1.051,1,'grid',1),
    sash(4.613,2.168,.918,1.371,1.11,1,'grid',1)],
  doors:[door(.205,3.967,.914,'glass sidelights',1.456)],
  porches:[stoop(.067,3.967,7.883,1.729,.917,3.189,.669,'shed',4,'brick')],
  drive:[[6.267,-6.41,2.919],[6.177,5.671,3.137],[6.024,15.649,3.743]],paving:'gravel',
  extra:{
    plan({area}){area(-.398,10.894,12.872,10.996,0,0x88827b)},
    collide(solid){
      for(const x of [-2.442,2.67])solid(x,5.562,3.079,.397)
      solid(-6.678,12.849,2.63,.252,-turn)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const x of [-2.442,2.67]){
          m.box(x,.427,5.562,3.079,1.301,.397,0xae6954,finish.brick)
          m.box(x,1.721,5.562,3.111,.085,.468,0x875443)
        }
        pylon(m,b,-6.678,12.849,-turn,2.613,1.261,.839,
          {text:'MT. WASHINGTON',sub:'CHIROPRACTIC',paper:'#ebe9e1',ink:'#44332f',font:'bold 1em Georgia'},0x845e40,.121,1.219)
      }else{
        for(const x of [-5.78,-4.993]){
          m.box(x,.019,5.746,.596,.996,.735,x<-5?0x324e74:iron)
          m.box(x,.977,5.746,.684,.108,.797,iron)
        }
      }
    }
  }
})

const longShop=parcel(148,{
  type:'shop',height:4.906,roofColor:0xb3b1a2,
  plan({area}){
    area(.184,20.05,13.274,11.371,0,0x8a8580)
    area(-12.361,.387,12.428,34.985,.014,0x827d75,surface.old,-.005)
  },
  collide(solid){solid(-.094,15.671,1.761,.582)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(-.341,-.036,-3.358,11.564,4.688,23.378,0xc2ccab,metal)
      m.box(0,-.041,11.602,12.234,4.696,6.828,0xd6c5a6,62)
      m.box(0,4.593,0,12.296,.136,30.235,0xb4b2a5,0,metal)
      m.box(0,2.498,15.662,12.607,.907,1.422,0x8e7763,metal,0,true)
      for(let j=0;j<6;j++)awning(m,-5.244+j*2.098,3.449,15.047,2.099,1.319,1.373,0xac9273,.099)
      for(let i=0;i<=27;i++)m.box((i-13.5)*.46,2.491,16.383,.038,.973,.061,0x675948)
      entrance(m,-3.329,.037,15.11,2.018,2.251,0x433933)
      serviceDoor(m,1.737,15.032,0x4a413a,true)
      for(const x of [3.489,4.868])panes(m,x,1.081,15.098,.553,1.251,1,0x45392d)
      m.place(shift(b,-6.137,0,-turn))
      serviceDoor(m,-11.618,0,0x566153,true)
      m.place(shift(b,0,-15.06,Math.PI))
      serviceDoor(m,2.187,0,0x505547)
    }else{
      for(const s of [-1,1]){
        m.box(-.094+s*.697,.003,15.692,.069,.502,.499,iron)
        shrub(m,-.096+s*1.161,15.507,.298,.376)
      }
      for(let j=0;j<3;j++){
        m.box(-.094,.483,15.573+j*.161,1.761,.054,.141,0x8c7460)
        m.box(-.094,.568+j*.118,15.494,1.761,.101,.041,0x786250)
      }
    }
  }
})
export const cottages=[gray,charcoal,apartments,chiropractic,longShop,vacant(149)]
