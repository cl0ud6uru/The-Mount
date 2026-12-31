import {turn,shift,white,iron,fence,rail,shrub,chainLink,metal,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,sash,door,timberStair} from './architecture.js'

const stone=0xafa694
const retaining=[[-15.381,16.624,13.921,.392],[7.717,16.627,26.615,.399]]
const gate=[-8.583,-5.478]
const green=0x446659,cream=0xf4f1e3
// The green roof changes direction over the front windows. Its short
// corner hip and the lean-to over the stair meet the main pitch.
function flatlickRoofs(m,b){
  const a=[.654,5.749,12.109],c=[5.157,5.702,12.109]
  const p=[.654,7.12,8.151],q=[5.157,5.702,8.151]
  m.face(a,c,p,null,metal,green)
  m.face(c,q,p,null,metal,green)
  m.box(-4.041,5.975,12.022,9.795,.179,.409,white,0,0,true)
  m.box(2.905,5.41,10.115,4.484,.233,3.961,white,0,0,true)
  for(const [l,r] of [[a,c],[c,q]]){
    const lower=([x,y,z])=>[x,y-.294,z]
    m.face(lower(l),lower(r),r,l,0,white)
  }
  m.place(shift(b,0,0,turn))
  shedRoof(m,-.41,5.158,6.446,4.731,5.236,5.787,metal,green,white)
  // The rear ridge lies well off center. The west side is much longer.
  shedRoof(m,4.824,13.218,-.292,-7.469,5.006,3.152,metal,green,white)
  shedRoof(m,4.824,13.218,4.857,-.292,2.996,5.006,metal,green,white)
  m.place(b)
  for(const z of [-13.009,-4.936]){
    const face=[[-7.227,2.881,z],[4.671,2.881,z],[4.671,3.046,z],[-.292,5.003,z]]
    m.face(...(z<0?face.reverse():face),finish.siding,cream)
    const panel=[[-7.227,2.881,z],[-.292,5.003,z],[-7.227,3.178,z]]
    m.face(...(z<0?panel.reverse():panel),null,finish.siding,cream)
  }
  m.box(-7.241,2.884,-8.967,.191,.277,8.066,white)
  m.box(4.682,2.874,-8.967,.154,.167,8.066,white)
  for(const z of [-4.732,.169])m.box(6.122,.013,z,.127,5.279,.134,white)
}
const whiteHouse=home(159,{
  turns:-.016/turn,wall:'#f4f1e3',trim:'#f8f4e5',roof:'#446659',door:'#efeee5',metal:true,infill:false,
  blocks:[[-1.278,1.603,12.216,13.036,5.496,2.21,'gable'],
    [-4.041,8.33,9.583,7.347,6.073,1.648,'side'],
    [2.769,9.975,4.134,3.828,5.424,.218,'flat'],
    [-1.278,-8.94,11.88,8.105,2.928,2.078,'flat']],
  doors:[door(-7.031,12.017,.654,'panel sidelights',2.136,2.288),
    door(-7.395,-.644,.491,'glass',1.072,2.141,-1),door(4.847,-2.689,2.893,'glass',.998,2.086,1),
    door(4.678,-10.126,.295,'glass',1.008,2.128,1)],
  windows:[
    ...[-7.026,-3.587,-1.094].map(x=>sash(x,12.016,.934,1.878,3.694,1,'grid')),
    ...[-3.587,-1.094].map(x=>sash(x,12.017,.948,1.844,1.174,1,'grid')),
    ...[1.153,3.762].map(y=>sash(2.864,11.906,.754,1.333,y,1,'grid')),
    ...[9.227,10.909].map(z=>sash(-8.846,z,.812,1.771,3.659,1,'grid',-1)),
    sash(-7.395,-.097,8.136,1.011,4.118,8,'grid',-1),
    ...[-3.231,-1.835,1.722,3.021,4.033].map(z=>sash(-7.398,z,.838,1.322,1.145,1,'plain',-1)),
    ...[.897,4.242,9.352].flatMap(z=>[1.114,3.689].map(y=>sash(4.858,z,.793,1.345,y,1,'grid',1))),
    sash(-7.236,-8.849,1.487,1.42,1.1,2,'grid',-1),sash(4.676,-11.967,.714,1.213,.981,1,'plain',1)],
  drive:[[-1.417,-13.023,7.814],[-2.369,-18.755,8.025],[-5.347,-24.957,4.996],
    [-9.381,-27.651,4.341],[-15.273,-27.778,3.763],[-19.884,-24.494,3.447],[-21.663,-15.916,3.403],
    [-22.733,2.897,3.439],[-24.34,15.229,3.883],[-24.813,19.818,4.542]],paving:'gravel',
  walk:[[-7.027,12.267,1.894],[-7.029,18.714,1.424]],
  chimneys:[[-1.798,-1.077,.764,.864,8.253,'stone'],[1.32,8.158,.54,.878,8.86,'stone']],
  trees:[[-15.918,-16.42,10.627,0],[12.912,-18.668,12.373,0]],
  extra:{
    plan({park,walk}){
      park(.063,-16.348,.069)
      walk(5.529,-11.559,1.358,5.963)
      walk(3.943,-14.146,3.345,1.183)
    },
    collide(solid){
      for(const part of retaining)solid(...part)
      for(const x of gate)solid(x,16.629,.518,.569)
      solid(5.528,-4.414,1.388,9.283)
      solid(-7.973,-.331,1.186,2.517)
    },
    draw(m,b,near){
      timberStair(m,b,4.837,-2.344,1,2.898,4.723,near,4.037,1.374,0x84705b)
      m.place(b)
      if(!near){
        flatlickRoofs(m,b)
        for(const [x,z,w,d] of retaining){
          for(let i=0,n=Math.ceil(w/2.28);i<n;i++)
            m.box(x+w*((i+.5)/n-.5),-.033,z,w/n,1.051,d,stone,finish.ashlar)
          m.box(x,1.012,z,w,.093,d+.073,stone)
        }
        for(const x of gate){
          m.box(x,.014,16.629,.516,1.563,.559,stone,finish.ashlar)
          m.box(x,1.563,16.629,.604,.147,.642,0xb2ab98)
        }
        m.box(-7.031,.031,12.461,2.622,.611,.972,stone,finish.ashlar)
        for(let i=0;i<4;i++)
          m.box(-7.031,.004,13.111+i*.348,2.294,.632-.157*i,.349,0xc4baa5,66)
        for(const x of [-8.237,-5.825])m.box(x,.619,12.221,.148,2.504,.438,white)
        m.box(-7.031,3.102,12.221,2.663,.155,.476,white)
        for(const [x,z,w,d] of [[-4.041,8.33,9.624,7.384],[-1.278,1.603,12.26,13.077],[2.769,9.975,4.195,3.869]])
          m.box(x,.01,z,w,.554,d,0xe2dccd,62)
        m.box(-7.984,.004,-.331,1.204,.481,2.517,0xb0a996,66)
        for(let i=0;i<2;i++){
          m.box(-9.052+i*.31,.015,-.644,.311,.152*(1+i),1.311,0xb0a996,66)
          m.box(5.146+i*.303,.013,-10.126,.304,.293-.148*i,1.141,0xb0a996,66)
        }
        m.box(4.832,.013,-10.126,.321,.291,1.14,0xb0a996,66)
      }else{
        for(const [x,z,w] of retaining){
          const n=Math.ceil(w/2.652)
          for(let i=0;i<n;i++){
            const u=x+(i+.5)*w/n-w/2
            m.box(u-w/(2*n),1.051,z,.055,.83,.055,0x777365)
            m.sign(u,1.464,z+.026,w/n,.819,chainLink)
            if(i%3!==1)shrub(m,u,z-.331,.849,1.463+.242*(i%3))
          }
          m.box(x,1.857,z,w,.046,.047,0x696453)
        }
        for(const z of [-1.56,.887]){
          m.place(shift(b,-7.985,z))
          rail(m,0,.473,0,1.202,.893,iron)
        }
      }
    }
  }
})

// The one-story wing and the high return share the front parking apron.
// Leave the asphalt open between the return and the church beyond it.
const yard=[[-.764,-10.801,22.218,.122],[11.476,-8.071,.127,5.546],
  [1.54,-7.827,.12,5.774],[-11.83,-6.469,.122,6.476]]
const annex=home(162,{
  type:'office',wall:'#b5b2ad',trim:'#f4f1e8',roof:'#5d5e5e',door:'#f7f4ee',infill:false,
  blocks:[[7.158,.014,10.861,10.53,5.981,1.811,'hip'],
    [-5.459,1.082,14.23,8.244,2.733,1.55,'hip','siding','#cbc9c4']],
  windows:[
    ...[2.782,5.391].flatMap(x=>[.891,3.793].map(y=>sash(x,5.286,.879,1.713,y,1,'blind'))),
    ...[1.422,4.363].map(y=>sash(8.854,5.285,1.031,.749,y,2,'grid')),
    ...[-10.939,-8.263,-3.723].map(x=>sash(x,5.211,1.114,1.157,.999,1,'blind')),
    ...[-10.33,-7.702,-4.161,-1.592].map(x=>sash(x,-3.049,1.049,1.242,1.066,1,'blind',2)),
    ...[-3.773,2.698].flatMap(z=>[1.474,4.183].map(y=>sash(12.595,z,.911,1.098,y,1,'grid',1))),
    ...[3.214,5.989,10.582].map(x=>sash(x,-5.259,1.011,1.528,3.91,1,'blind',2))],
  doors:[door(.882,5.212,.144,'panel',1.034,2.183),
    door(-6.123,5.212,.129,'glass',1.128,2.239),door(9.994,-5.258,.18,'panel',1.046,2.14,2)],
  shrubs:[[3.519,5.682,.384,.402],[7.617,5.807,.447,.572],[9.411,5.702,.483,.584]],
  extra:{
    plan({area,park,walk}){
      area(.536,8.841,27.621,7.031,0,0x6c6763)
      walk(-5.388,5.675,14.619,.929)
      for(let i=0;i<=9;i++)area(-12.565+i*2.986,8.979,.108,5.506,0,0xe3b876,surface.paint,.006)
      park(-8.086,8.937,Math.PI)
    },
    collide(solid){for(const part of yard)solid(...part)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const [x,z,w,d] of yard){
          m.place(shift(b,x,z,d>w?turn:0))
          fence(m,0,0,Math.max(w,d),1.36,0x504941,3)
        }
        m.place(b)
        m.box(11.238,5.911,-1.229,.345,1.811,.375,iron)
      }else{
        for(const x of [5.734,7.189])m.box(x,.089,-6.013,1.292,1.124,1.318,0xaaa79f,5,6)
        m.box(-4.359,.014,-5.904,5.658,.062,4.423,0xb3afa5,66,66)
      }
    }
  }
})

export const flatlick=[whiteHouse,annex]
