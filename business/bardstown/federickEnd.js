import {turn,shift,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {parkedCamper} from '../porterCourt.js'
import {surface} from '../../pavement.js'
import {home,door,sash,stoop} from './architecture.js'
import {yard} from './yards.js'

// The central slope projects past the two brick wings to cover the
// entrance steps. A lower cross gable looks onto the deck at the rear.
const redDeck=home(362,{
  turns:-.061/turn,skin:'brick',wall:'#b1795b',roof:'#72675f',trim:'#f3f2e9',door:'#443931',infill:false,
  blocks:[[-1.048,.842,14.114,9.364,3.071,2.198,'side'],[1.753,-3.898,5.352,5.988,2.869,1.11,'gable']],
  covers:[[-1.261,1.297,5.37,11.617,3.038,2.545,'side',[[-3.801,6.919,.149],[1.267,6.919,.149]]]],
  doors:[door(-2.351,5.524,.608),door(-2.243,-3.84,.618,'glass',1.449,2.096,2)],
  porches:[stoop(-1.251,5.524,5.189,1.571,.608,0,0,'none',0,'rail')],
  windows:[sash(-6.302,5.524,1.862,1.412,1.028,2,'grid'),sash(-.293,5.524,1.238,1.379,1.06),
    sash(3.697,5.524,1.919,1.414,1.028,2,'grid'),
    sash(-6.287,-3.84,1.131,1.235,1.197,1,'plain',2),sash(1.644,-6.892,1.911,1.273,1.089,2,'plain',2),
    sash(4.429,-5.276,1.012,1.229,1.118,1,'plain',1)],
  drive:[[7.512,-10.697,4.344],[7.723,-.414,4.128],[8.171,4.083,4.102],
    [7.149,8.354,3.078],[7.074,19.453,3.19],[7.08,21.633,4.561]],
  drive2:[[11.548,-10.996,6.611],[11.436,-4.751,6.977],[10.697,-.094,5.913],[8.491,4.861,3.597]],
  walk:[[-2.286,7.209,1.09],[-2.349,8.596,1.169],[6.891,8.584,1.156]],
  shrubs:[[-7.518,6.297,.592,.642],[-6.231,6.326,.813,.713],[-4.936,6.294,.738,.637],[3.957,6.284,1.131,.661]],
  extra:yard({
    decks:[[-2.317,-6.444,3.222,5.245,.617,2*turn,0x9f5946]],
    units:[[-8.867,.413]],
    pads:[[2.174,-8.094,5.873,2.429,.01,0xae8a70],[3.717,-8.546,3.935,1.817,.013,0xb48b6c,.007]],
    lawns:[[-1.868,-.079,21.832,40.145],[10.181,7.536,8.571,23.201]],
    plan({tree}){tree(-4.349,-14.726,10.147,0,1.156)}
  })
})

// Both garage and small red shed use the side drive of 362. The lot
// beyond the back fence serves the apartments and has no gate here.
const trailer=[0,0,2.458,9.815],camp=[12.475,-.593,.104]
const barn=[-1.478,-9.906,5.076,3.214,1.917,1.046,turn+.127]
const shared=yard({
  sheds:[[...barn,
      {shape:'gambrel',skin:finish.siding,wall:0x953632,roof:0x3e3e44,
        bays:[[0,1.971,1.818,0x903634]],windows:[[-1.799,.55,1.027,.509,1],[1.799,.556,1.021,.513,1]]}]],
  pads:[[9.412,-2.198,9.202,13.152,0,0xaca99e,.008,surface.gravel],
    [5.776,-6.526,7.567,6.619,.034,0xbcb4a6,.006,surface.gravel]],
  lawns:[[2.921,-3.203,19.469,19.051],[12.167,-.326,6.333,11.939]],
  fences:[[1.251,6.041,18.211,1.769,.033,0x574a42],[15.117,5.586,9.531,1.781,.039,0x574a42]],
  plan({tree}){
    tree(-3.667,-5.242,7.746,0,.964)
    tree(6.674,4.708,8.118,0,1.113)
  }
})
const garage=home(364,{
  turns:-.016/turn,type:'garage',skin:'brick',wall:'#aa7056',roof:'#564f4e',trim:'#eeede8',door:'#f1ecdf',infill:false,
  blocks:[[1.109,.393,7.247,7.31,2.443,1.101,'side','brick','#aa7056','siding','#e4ded3']],
  garage:'#ebeae5',garages:[[4.733,.51,4.967,2.155,'plain',1]],
  doors:[door(1.577,-3.262,.037,'storm',1.098,2.193,2)],
  extra:{
    ...shared,
    collide(solid,post){
      shared.collide(solid,post)
      solid(camp[0],camp[1],trailer[2],trailer[3],camp[2])
    },
    draw(m,b,near){
      shared.draw(m,b,near)
      m.place(shift(b,barn[0],barn[1],barn[6]))
      if(!near){
        for(const x of [-1.009,0,1.009])m.box(x,.036,1.748,.078,1.856,.048,white)
        for(const y of [.101,.94,1.825])m.box(0,y,1.752,2.052,.074,.056,white)
      }
      parkedCamper(m,shift(b,...camp),near,trailer)
      m.place(b)
    }
  }
})

export const federickEnd=[redDeck,garage]
