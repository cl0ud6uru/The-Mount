import {turn,shift,metal,white,iron,shedRoof,rail,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,door,sash,stoop} from './architecture.js'

const trim='#f2ede4',oak=0xa18360

// The bend gives the middle lot a tapered approach. The white roof
// beyond the rear wall is supported at its outer corners.
const bend=home(252,{
  turns:.011/turn,skin:'brick',wall:'#996446',roof:'#756d63',trim,shutter:'#453e3d',door:'#e2ddce',infill:false,
  blocks:[[.823,.914,13.738,8.146,2.681,1.397,'side']],
  doors:[door(2.467,4.987,.389,'storm',1.038),door(3.463,-3.159,.223,'glass',1.496,2.111,2)],
  windows:[sash(-3.329,4.987,1.088,1.317,.91),sash(-.139,4.987,1.092,1.317,.91),
    sash(5.379,4.987,1.823,1.33,.897,2),sash(-3.114,-3.159,1.644,1.171,.903,2,'plain',2),
    sash(-.927,-3.159,.934,1.043,1.028,1,'plain',2)],
  gables:[[2.467,6.653,3.048,4.184,2.658,.616,'siding',trim]],
  porches:[stoop(2.467,4.984,3.048,1.687,.388,2.658,0,'none',2),
    stoop(3.463,-3.157,1.947,.799,.223,2.432,0,'none',0,'open',2)],
  drive:[[7.349,9.56,2.791],[6.751,15.73,2.875],[6.197,19.189,2.824],[5.992,20.81,3.875]],
  walk:[[2.467,6.674,1.063],[2.467,8.255,1.062],[6.956,8.235,1.073],[7.22,9.831,1.083]],
  shrubs:[[.241,5.644,.477,.828],[4.791,5.792,.405,.628],[5.824,5.748,.381,.532]],
  extra:{
    plan({area}){area(3.108,-5.413,5.641,4.53,0,0xbab4a9,surface.stone,.009)},
    collide(solid,post){for(const x of [.445,5.813])post(x,-7.483,.075)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const x of [1.103,3.831])m.box(x,.388,6.521,.144,2.199,.144,white)
        m.box(2.467,2.452,6.521,3.048,.213,.247,white)
        for(const x of [.445,5.813])m.box(x,.009,-7.483,.126,2.365,.127,white)
        m.box(3.129,2.184,-7.484,5.605,.153,.142,white)
        shedRoof(m,.206,6.051,-3.137,-7.693,2.709,2.389,metal,white,white)
      }else{
        for(const x of [-4.506,-1.491,1.625,4.765])m.box(x,3.982,.576,.32,.19,.285,iron)
      }
    }
  }
})

// The driveway follows the shared lot line to the back patio. Short
// perpendicular walks at both doors meet the same strip of concrete.
const south=home(253,{
  turns:-.142/turn,skin:'brick',wall:'#9f6147',roof:'#66696b',trim,shutter:'#30393c',door:'#704b3e',infill:false,
  blocks:[[.409,-1.399,13.73,8.56,2.784,1.434,'side']],
  gables:[[-2.271,2.907,4.512,3.161,2.762,.886,'brick','#9f6147']],
  windows:[sash(-4.017,2.881,.932,1.343,.883),sash(-.492,2.881,.946,1.335,.891),
    sash(5.126,2.881,1.585,1.188,1.039,2,'plain'),sash(4.886,-5.679,1.176,1.203,.939,1,'plain',2),
    sash(-4.135,-5.679,1.139,1.237,.913,1,'plain',2)],
  doors:[door(2.347,2.881,.348,'storm',1.016),door(.483,-5.679,.351,'glass',.951,2.044,2)],
  porches:[stoop(2.347,2.879,1.727,1.086,.347,2.476,0,'none',0),
    stoop(.483,-5.677,1.611,.843,.35,2.382,0,'none',0,'open',2)],
  drive:[[8.754,-7.845,2.679],[8.825,3.62,2.748],[8.739,12.64,2.783],[8.619,14.69,3.626]],
  walk:[[2.347,4.028,1.056],[2.347,5.589,1.058],[7.953,5.569,1.059]],
  downspouts:[[-6.289,2.881,2.778],[7.114,2.881,2.779]],
  shrubs:[[-3.989,3.754,.549,.864],[-.492,3.753,.521,.811],[4.956,3.604,.466,.743]],
  extra:{
    plan({area}){
      area(.487,-6.946,1.079,1.781,0,0xbab5a8,surface.stone,.012)
      area(4.014,-7.311,6.041,1.057,0,0xbab5a8,surface.stone,.014)
      area(5.878,-9.077,3.621,4.704,0,0xb7b0a2,surface.stone,.009)
    },
    collide(solid){solid(-5.038,-6.329,1.083,.979)},
    draw(m,b,near){
      m.place(b)
      if(!near)vent(m,-5.038,.013,-6.329,.953,.849,.742)
    }
  }
})

const north=home(254,{
  skin:'brick',wall:'#ad7556',roof:'#767778',trim,shutter:'#d3d3ce',door:'#777064',infill:false,
  blocks:[[1.071,-.545,14.148,8.452,2.809,1.441,'side']],
  gables:[[-1.938,3.707,4.588,3.193,2.788,.875,'brick','#ad7556']],
  windows:[sash(-2.905,3.681,1.142,1.348,.898),sash(.879,3.681,1.079,1.343,.904),
    sash(5.944,3.681,2.057,1.298,.935,2,'plain'),sash(-3.611,-4.771,1.241,1.186,.922,1,'plain',2),
    sash(5.884,-4.771,1.081,1.239,.934,1,'plain',2)],
  doors:[door(3.033,3.681,.321,'storm',1.048),door(1.149,-4.771,.461,'glass',1.201,2.087,2)],
  porches:[stoop(3.033,3.678,1.708,1.079,.32,2.497,0,'none',0)],
  drive:[[9.821,-5.603,2.892],[9.729,3.611,2.927],[9.49,14.979,2.946],[9.374,16.842,3.984]],
  walk:[[3.033,4.894,1.133],[3.033,6.093,1.137],[8.812,6.17,1.139]],
  shrubs:[[.153,4.553,.541,.585],[4.915,4.502,.395,.504],[6.132,4.512,.396,.407]],
  extra:{
    collide(solid){
      solid(1.977,-7.512,3.576,.107)
      solid(.245,-6.119,.108,2.816)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        shedRoof(m,2.016,7.664,4.527,3.654,2.324,2.617,metal,white,white)
        m.box(1.977,.006,-6.176,3.608,.453,2.829,oak,72,72)
      }else{
        for(let j=0;j<2;j++)m.box(3.924+.284*j,.006,-6.213,.294,.301-j*.147,1.321,oak,72,72)
        rail(m,1.977,.458,-7.512,3.576,.919,oak,.178)
        m.place(shift(b,.245,-6.119,turn))
        rail(m,0,.458,0,2.816,.919,oak,.175)
      }
    }
  }
})

export const georgiaYards=[bend,south,north]
