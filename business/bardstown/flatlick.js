import {turn,shift,white,iron,fence,rail,shrub,chainLink} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,sash,door} from './architecture.js'

const stone=0xafa694
const retaining=[[-13.436,16.624,17.811,.392],[8.789,16.627,24.471,.399]]
const whiteHouse=home(159,{
  wall:'#f4f1e3',trim:'#f8f4e5',roof:'#446659',door:'#efeee5',metal:true,infill:false,
  blocks:[[-1.639,1.852,9.89,12.264,7.326,1.856,'gable'],
    [-1.642,10.251,9.918,4.401,7.408,1.646,'side'],
    [4.385,3.603,4.273,17.381,6.568,1.143,'gable'],
    [-.31,-8.461,12.209,7.941,4.278,1.337,'side']],
  doors:[door(-4.685,12.46,1.339,'panel sidelights',2.179,2.579),
    door(-6.599,-.644,1.21,'glass',1.155,2.173,-1)],
  windows:[
    ...[-4.72,-1.118,1.434].map(x=>sash(x,12.456,.984,1.976,4.657,1,'grid')),
    ...[-1.122,1.44].map(x=>sash(x,12.457,.998,1.947,1.824,1,'grid')),
    ...[1.822,4.667].map(y=>sash(4.836,12.299,.776,1.498,y,1,'grid')),
    ...[9.227,10.909].map(z=>sash(-6.608,z,.833,1.931,4.598,1,'grid',-1)),
    sash(-6.586,1.449,9.693,.98,5.369,8,'grid',-1),
    ...[-3.231,-1.835,1.722,3.021,4.333].map(z=>sash(-6.585,z,.895,1.322,1.925,1,'plain',-1)),
    ...[-.992,2.514,8.827].flatMap(z=>[1.827,4.648].map(y=>sash(6.526,z,.793,1.439,y,1,'grid',1))),
    sash(-6.423,-8.849,1.487,1.42,1.397,2,'grid',-1)],
  drive:[[-1.417,-12.551,7.814],[-2.369,-18.755,8.025],[-5.347,-24.957,4.996],
    [-9.381,-27.651,4.341],[-15.273,-27.778,3.763],[-19.884,-24.494,3.447],[-21.663,-15.916,3.403],
    [-22.733,2.897,3.439],[-24.34,15.229,3.883],[-24.813,19.818,4.542]],paving:'gravel',
  walk:[[-4.682,12.724,1.825],[-4.683,18.714,1.421]],
  chimneys:[[.863,2.83,.812,1.068,9.558,'stone'],[2.448,9.851,.58,.873,9.163,'stone']],
  trees:[[-15.918,-16.42,10.627,0],[12.912,-18.668,12.373,0]],
  extra:{
    plan({park}){park(.063,-16.202,.069)},
    collide(solid){
      for(const part of retaining)solid(...part)
      for(const x of [-6.274,-3.081])solid(x,16.629,.518,.569)
      solid(-6.519,10.998,.285,3.18)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const [x,z,w,d] of retaining){
          for(let i=0,n=Math.ceil(w/2.28);i<n;i++)
            m.box(x+w*((i+.5)/n-.5),-.033,z,w/n,1.051,d,stone,finish.ashlar)
          m.box(x,1.012,z,w,.093,d+.073,stone)
        }
        for(const x of [-6.274,-3.081]){
          m.box(x,.014,16.629,.516,1.563,.559,stone,finish.ashlar)
          m.box(x,1.563,16.629,.604,.147,.642,0xb2ab98)
        }
        m.box(-4.681,.031,12.981,2.622,1.293,1.152,stone,finish.ashlar)
        for(let i=0;i<8;i++)
          m.box(-4.684,.004,13.713+i*.348,2.294,1.301-.159*i,.349,0xc4baa5,66)
        for(const x of [-5.984,-3.372])m.box(x,1.121,12.717,.151,2.979,.448,white)
        m.box(-4.682,4.078,12.709,2.893,.189,.476,white)
        for(const [x,z,w,d] of [[-1.644,10.331,9.948,4.29],[-1.637,1.834,9.934,12.314],[4.396,3.603,4.295,17.406]])
          m.box(x,.01,z,w,1.109,d,0xe2dccd,62)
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
        m.place(shift(b,-6.643,0,-turn))
        m.box(.253,1.084,.632,3.236,.121,1.301,white)
        rail(m,.253,1.191,1.206,3.237,.998,iron)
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
