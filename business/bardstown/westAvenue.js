import {shift,turn,iron,concrete} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,door,sash} from './architecture.js'
import {sculpture} from '../../sissyPatio.js'

const blue='#a5b5c3',white='#ecebe1',pink='#af7a72'
const rails=[
  [[-.843,8.141,.779],[-.843,9.954,.779],[-.843,11.282,.111]],
  [[1.078,9.954,.779],[1.078,11.282,.111]],
  [[1.078,9.954,.779],[6.814,9.954,.442],[6.814,2.652,.106]],
  [[1.17,8.539,.779],[5.376,8.539,.478],[5.376,2.652,.106]]
]
function ramp(m,a,b,c,d){
  m.face(a,b,c,d,concrete,0xbab3a3)
  for(const [x,y] of [[a,b],[b,c],[c,d],[d,a]])
    m.face([x[0],.01,x[2]],[y[0],.01,y[2]],y,x,concrete,0x958b7d)
}
function guards(m,points){
  const {rod}=sculpture(m,0,0)
  const lift=([x,z,y],h=0)=>[x,y+h,z]
  for(let i=0;i<points.length;i++){
    const p=points[i]
    rod(lift(p),lift(p,.872),.027,.027,iron,6)
    if(!i)continue
    const q=points[i-1]
    for(const y of [.449,.87])rod(lift(p,y),lift(q,y),.026,.026,iron,6)
    const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/2.026)
    for(let j=1;j<n;j++){
      const middle=p.map((v,k)=>v+(q[k]-v)*j/n)
      rod(lift(middle),lift(middle,.876),.027,.027,iron,6)
    }
  }
}

// West Avenue shows the high side gable and the short rear addition.
// From Bardstown, the white front wing hides most of the second floor.
const house=home(171,{
  turns:-1,wall:blue,trim:white,roof:pink,door:'#85878a',shutter:'#302f32',metal:true,infill:false,
  blocks:[[.187,-2.019,11.91,5.389,6.617,1.926,'side'],
    [-1.047,1.153,7.738,7.729,6.635,2.195,'hip'],
    [-3.491,2.957,4.134,6.516,6.579,1.524,'gable'],
    [-.42,4.452,10.48,7.657,3.451,1.203,'hip','siding',white],
    [-.331,-6.29,10.261,4.225,3.181,1.188,'hip']],
  windows:[sash(-2.932,8.295,1.252,1.393,1.534,2,'bay shutters grid'),
    sash(2.528,8.295,1.04,.794,2.019,1,'shutters'),
    ...[3.451,5.857].map(z=>sash(4.833,z,.873,1.482,1.339,1,'shutters',1)),
    sash(2.837,1.869,.959,1.534,4.41,1,'plain',1),
    sash(4.923,.679,1.019,1.641,4.263,1,'grid'),
    sash(-3.419,6.221,1.023,1.41,4.672,1,'grid'),
    ...[1.368,4.412].map(y=>sash(6.147,-2.053,1.025,1.551,y,1,'grid',1)),
    ...[-3.066,3.61].flatMap(z=>[1.228,4.298].map(y=>sash(z<0?-5.772:-5.56,z,.981,1.538,y,1,'grid',-1))),
    ...[-3.92,.041,3.15].map(x=>sash(x,-4.717,1.06,1.642,4.307,1,'blind',2))],
  doors:[door(.064,8.296,.773,'glass',1.087,2.209),door(2.778,-8.416,.279,'panel',1.074,2.127,2)],
  walk:[[.064,11.19,1.174],[.002,21.115,1.13]],
  extra:{
    plan({area,park}){
      area(9.398,-5.574,7.23,13.463,0,0x867e74,surface.old,-.005)
      area(7.928,-11.579,14.247,5.729,0,0x807a6f)
      park(9.289,-.885,turn)
    },
    collide(solid){
      solid(3.884,9.931,5.934,.062)
      solid(6.816,6.299,.065,7.324)
      for(const x of [-.843,1.078])solid(x,10.636,.059,1.383)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-.423,-.071,4.458,10.51,.669,7.695,0xb6b5a9,66)
        m.box(.089,.003,9.032,2.107,.774,1.886,0xb1a895,66,66)
        for(let i=0;i<5;i++)m.box(.11,0,10.051+i*.283,1.787,.718-i*.144,.291,0xc0b5a1,66,66)
        ramp(m,[1.14,.773,9.978],[6.877,.441,9.978],[6.877,.441,8.493],[1.14,.773,8.493])
        ramp(m,[5.353,.441,8.493],[6.877,.441,8.493],[6.877,.088,2.646],[5.353,.088,2.646])
      }else{
        for(const line of rails)guards(m,line)
        m.place(shift(b,5.025,1.168,turn))
        m.box(0,3.57,.065,.719,.374,.452,0xaaaca9,5)
      }
    }
  }
})
export const westAvenue=[house]
