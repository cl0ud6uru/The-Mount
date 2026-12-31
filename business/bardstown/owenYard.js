import {turn,shift,white} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,door} from './architecture.js'
import {yard} from './yards.js'

// The lane along the west wall bends into Owen Road at one end and
// opens onto the paved lot behind 206 at the other.
const stock=[
  [.754,6.332,.664,.027,0x925764],[2.349,6.26,.815,-.067,0x784857],[3.898,6.381,.924,.116,0x996d76],
  [.781,7.943,1.086,-.104,0xb6a6a0],[2.368,7.87,.682,.078,0x806475],[3.95,8.003,.797,.128,0x735776],
  [.831,9.536,.869,-.123,0x924858],[2.343,9.543,.821,.129,0xb6aba3],[3.994,9.623,.896,.031,0x91444f],
  [2.246,11.062,.682,.074,0x775274],[3.876,11.166,.783,-.046,0x9c5570],
  [2.332,12.586,.646,-.138,0xc4bbab],[3.922,12.692,.662,.169,0xb5a699]
]
const gravel=yard({
  pads:[[.86,9.314,8.008,8.613,0,0xc5b9a7,.009,surface.stone],
    [-2.608,1.376,2.491,7.803,0,0xbeb5a9,.008,surface.gravel]],
  lawns:[[.978,-4.427,10.014,19.165],[3.701,18.285,8.542,20.557]],
  fences:[[5.963,3.178,29.154,1.571,turn+.022,0xdcd9d2]],
  plan({patch,tree}){
    patch([[-9.753,-18.829],[-3.608,-18.947],[-3.771,3.351],[-9.769,1.238]],.007,0xaaa49c,surface.old)
    patch([[-9.338,-10.264],[-4.024,-10.212],[-2.486,7.722],[-9.834,-.989]],.006,0xbab3a3,surface.old)
    tree(5.486,1.49,8.847,0,.887)
    tree(-14.987,8.851,6.831,0,1.054)
  }
})

const shop=home(358,{
  type:'shed',turns:.188/turn,skin:'board',wall:'#f1f2ef',roof:'#e1e3e1',metal:true,
  door:'#b48a5a',garage:'#bf9464',infill:false,
  blocks:[[.713,1.214,7.502,7.081,2.752,1.134,'gable']],
  garages:[[2.428,4.755,3.184,2.318,'plain']],doors:[door(-3.038,1.806,.061,'plain',1.264,2.204,-1)],
  paving:'gravel',drive:[[-6.651,-3.169,5.564],[-5.579,3.886,5.883],[-4.311,10.423,6.31],
    [-3.418,17.791,6.977],[-2.718,26.587,6.883],[-2.275,31.667,7.052],[-2.206,34.131,9.343]],
  extra:{
    ...gravel,
    collide(solid,post){
      gravel.collide(solid,post)
      for(const [x,z,,a] of stock)solid(x,z,1.267,1.233,a)
    },
    draw(m,b,near){
      gravel.draw(m,b,near)
      for(const [x,z,h,a,tint] of stock){
        m.place(shift(b,x,z,a))
        if(!near){
          m.box(0,.019,0,1.276,.185,1.241,0x987552,72,72)
          m.box(0,.209,0,1.191,h,1.158,white)
          m.box(0,.238+h*.271,0,1.207,h*.39,1.173,tint)
        }else{
          for(const u of [-.422,.422])m.box(u,.224,0,.05,h+.011,1.195,0xd1c4c0)
          for(const s of [-1,1])for(const u of [-.287,.287])m.box(u,.068,s*.624,.413,.104,.011,0x40362d)
        }
      }
      m.place(b)
    }
  }
})

export const owenYard=[shop]
