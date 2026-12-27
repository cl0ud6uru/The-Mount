import {turn,white,iron,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,sash,door,stoop} from './architecture.js'

const roof=0x80858a,wood=0x91694f

// The rear deck wraps out to an octagonal shelter. Keep its open sides
// visible from Bardstown even when the close joinery is out of range.
function deck(m,near){
  if(!near)m.box(3.274,-.036,-7.816,6.092,.461,4.923,wood,72,72)
  const corner=(i,r,y)=>{
    const a=(i+.5)*Math.PI/4
    return [6.184+r*Math.cos(a),y,-11.14+r*Math.sin(a)]
  }
  for(let i=0;i<8;i++){
    const p=(r,y)=>corner(i,r,y),q=(r,y)=>corner(i+1,r,y)
    if(!near){
      const [x,,z]=p(1.847,0)
      m.box(x,.439,z,.107,2.357,.107,white)
      m.face(p(2.117,2.831),[6.184,3.83,-11.14],q(2.117,2.831),null,finish.shingle,roof)
      m.face(p(2.117,2.697),q(2.117,2.697),[6.184,3.69,-11.14],null,0,white)
      m.face(p(2.117,2.697),p(2.117,2.831),q(2.117,2.831),q(2.117,2.697),0,white)
      m.face(p(1.965,.439),[6.184,.425,-11.14],q(1.965,.439),null,72,wood)
      m.face(p(1.965,-.04),p(1.965,.439),q(1.965,.439),q(1.965,-.04),72,wood)
    }else if(i!==1&&i!==2){
      for(const h of [.536,1.278]){
        const a=p(1.847,h),b=q(1.847,h),c=q(1.847,h+.072),d=p(1.847,h+.072)
        m.face(a,d,c,b,0,white)
        m.face(b,c,d,a,0,white)
      }
    }
  }
}

const clarks=home(235,{
  turns:-.015/turn,wall:'#f5f3e9',roof:'#80858a',trim:'#fffdf4',shutter:'#313438',door:'#3a3937',infill:false,
  blocks:[
    [-7.29,-.15,13.82,10.64,3.05,3.667,'side'],
    [1.84,-.69,4.84,9.45,3.029,3.105,'side'],
    [8.49,.634,8.84,8.998,3.004,3.009,'gable'],
    [-9.006,-5.561,3.987,1.859,3.031,1.164,'gable']
  ],
  // Lower connecting ridge dies into the cross gable over the garage.
  gables:[[8.186,-.69,7.31,4.32,3.562,2.431,'siding','#f5f3e9',1]],
  dormers:[-10.592,-6.889,-3.142].map(x=>[x,3.803,1.481,3.623,4.371,1.372,.79,'grid']),
  porches:[stoop(-7.013,3.241,12.279,3.852,.324,3.111,1.439,'shed',6)],
  windows:[
    ...[-11.793,-9.401,-7.018,-2.271].map(x=>sash(x,5.17,1.014,1.462,.923,1,'grid shutters')),
    ...[6.876,10.188].map(x=>sash(x,5.133,1.096,1.404,.834,1,'grid shutters')),
    sash(-14.2,-.744,1.079,1.433,.891,1,'grid shutters',-1),
    sash(-12.006,-5.47,1.155,1.31,.956,1,'plain',2),
    sash(-5.163,-5.47,1.573,1.359,.865,2,'plain',2),
    sash(-9.006,-6.491,1.889,1.318,.921,2,'plain',2)
  ],
  doors:[door(-4.926,5.17,.324,'storm',1.091),door(12.91,-2.611,.086,'glass panel',.972,2.09,1),
    door(2.019,-5.415,.425,'glass',1.563,2.124,2)],
  garages:[[12.91,1.678,5.258,2.368,'panel',1]],
  drive:[[19.63,9.381,5.84],[19.59,28.431,5.661],[19.576,31.921,10.159]],
  walk:[[14.292,6.176,1.102],[4.06,6.156],[2.38,6.527],[.24,7.96],[-4.329,7.961],[-5.066,7.591],[-4.926,6.865]],
  shrubs:[[-12.577,7.812,.595,.785],[-9.405,7.735,.539,.733],[-1.289,6.698,.411,.745],
    [5.868,5.612,.38,.694],[8.524,5.601,.394,.699],[11.868,5.619,.461,.914],[-14.853,2.425,.49,.732]],
  extra:{
    plan({patch,area}){
      // Restore the lawn under the old mask along the walk and drive.
      // The outer edge stops at the shoulder of Clarks Drive.
      patch([[-15.66,3.7],[8.388,3.7],[10.538,14.45],[-13.1,11.74]],-.019,0x77854a,surface.grass)
      patch([[-23.73,12.76],[-5.96,13.01],[-5.62,20.76],[-21.48,20.76]],-.019,0x77854a,surface.grass)
      patch([[8.388,3.7],[24.68,3.7],[24.3,31.53],[13.89,31.21]],-.019,0x77854a,surface.grass)
      // The drive opens out into the turning apron, with a narrower pad behind it.
      area(19.167,.234,12.773,7.544,0,0xbdb6ab,surface.stone,.009)
      area(18.324,-6.511,10.413,6.13,0,0xbdb6ab,surface.stone,.008)
      patch([[12.781,3.982],[25.553,3.982],[22.584,9.499],[16.656,9.499]],.01,0xbdb6ab,surface.stone)
    },
    collide(solid,post){
      solid(3.274,-7.816,6.092,4.923)
      post(6.184,-11.14,1.867)
      solid(-14.752,-1.958,.859,.883)
    },
    draw(m,b,near){
      m.place(b)
      deck(m,near)
      if(near){
        vent(m,-14.752,.012,-1.958,.859,.883,.825)
        for(const x of [-12.504,-10.761,-9.078,-7.365,-5.641,-3.921,-2.241,-.916])
          m.box(x,6.391,-.683,.285,.191,.329,iron)
      }
    }
  }
})
export const clarksDormers=[clarks]
