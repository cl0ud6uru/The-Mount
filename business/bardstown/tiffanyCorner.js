import {shift,turn,rectangle,rail,white,panel} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,sash,door,stoop,hall} from './architecture.js'

// The short end faces Federick. The porch, trees and concrete drive
// run along Tiffany Court. The concealed openings are estimates.
const shed=[14.936,-4.83,4.116,3.318]
const timber=0x906f57
const corner=home(232,{
  turns:(.891+.69112)/turn,skin:'brick',wall:'#c4a58d',roof:'#909499',trim:'#f3f0e7',
  door:'#584839',infill:false,
  blocks:[[-.207,.737,14.462,8.766,2.886,1.973,'hip']],
  // A cross hip rises behind the two porch posts to meet the main roof.
  covers:[[-.225,2.68,6.572,8.522,2.927,1.476,'hip',[[-3.248,6.634,.152],[2.798,6.634,.152]]]],
  porches:[stoop(-.225,5.12,6.42,1.736,.268,2.927,0,'none',0)],
  doors:[door(-1.136,5.12,.268,'storm',1.013,2.112),door(-1.654,-3.646,.593,'glass',1.19,2.09,2)],
  windows:[sash(-5.286,5.12,1.672,1.308,.957,2),sash(1.116,5.12,1.85,1.346,.915,2,'picture'),
    sash(5.153,5.12,1.633,1.29,.952,2),sash(-5.173,-3.646,1.47,1.23,1.101,2,'plain',2),
    sash(2.863,-3.646,1.015,1.264,1.093,1,'blind',2),
    sash(7.024,1.938,.957,1.285,.981,1,'plain',1),sash(7.024,-1.656,.923,1.269,.985,1,'blind',1),
    sash(-7.438,1.637,1.023,1.238,.997,1,'blind',-1)],
  drive:[[-9.479,-.989,3.198],[-9.448,8.625,3.124],[-9.395,23.724,3.107],[-9.331,28.88,5.596]],
  walk:[[-9.417,8.676,1.13],[-1.136,8.676,1.13],[-1.136,6.854,1.13]],
  trees:[[-13.502,-1.082,9.534,0,.886],[-13.526,7.898,8.818,0,.872]],
  shrubs:[[-6.676,5.942,.734,.991],[-5.428,5.987,.73,1.03],[-4.153,6.03,.679,.99],
    [1.067,7.486,.641,1.29],[2.218,7.483,.616,1.24],[3.949,5.975,.53,.746]],
  extra:{
    plan({patch}){
      // The old pavement mask reaches into the corner lawn. The modeled
      // drive, Tiffany turning head and both streets remain above this.
      patch([[-21.623,-8.5],[10.936,-8.5],[10.936,29.18],[-21.828,28.13]],-.019,0x77854a,surface.grass)
    },
    collide(solid){
      solid(...shed)
      solid(-1.823,-6.561,5.984,.133)
      solid(1.105,-5.108,.133,2.962)
      solid(-4.742,-5.816,.133,1.58)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-.225,2.688,6.634,6.421,.251,.195,white,0,0,true)
        m.box(-1.823,.441,-5.136,5.98,.152,2.98,timber,72,72,true)
        for(const x of [-4.742,1.105])for(const z of [-6.561,-3.724])m.box(x,0,z,.127,1.548,.128,timber)
        m.box(-4.742,0,-5.038,.13,1.548,.129,timber)
        for(let j=1;j<4;j++)m.box(-4.814-(j-.5)*.288,.004,-4.362,.288,.147*(4-j),1.216,timber,72,72)
        hall(m,b,...shed,2.209,.651,{shape:'hip',wall:0xe8e5db,skin:finish.siding,roof:0x898e94,cover:finish.shingle})
        for(const x of [14.471,15.401])panel(m,x,.058,-3.146,.894,1.947,finish.door,white)
      }else{
        for(const x of [-3.248,2.798]){
          m.box(x,.268,6.634,.204,.127,.202,white)
          m.box(x,2.558,6.634,.209,.136,.212,white)
        }
        for(const x of [-2.31,-1.21,-.11,.99,2.09])m.box(x,4.611,.105,.313,.201,.291,0xd9dbd6)
        rail(m,-1.823,.59,-6.561,5.85,.914,timber,.204)
        for(const [x,z,w] of [[1.105,-5.142,2.832],[-4.742,-5.799,1.524]]){
          m.place(shift(b,x,z,turn))
          rail(m,0,.59,0,w,.914,timber,.204)
        }
      }
      m.place(b)
    }
  }
})
corner.revision.outlines.push(rectangle(shift(corner,0,0,corner.rotation),...shed))
export const tiffanyCorner=[corner]
