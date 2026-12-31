import {turn,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,sash,door,stoop} from './architecture.js'
import {yard} from './yards.js'

// These are adjacent garages, a long hip with a single door and a
// shorter, steeper gable. The lawn between them is visible from Gene.
const longBay=garage(322,{
  type:'garage',turns:.063/turn,outline:[-.257,-1.363,6.061,14.937],
  eave:2.201,rise:1.326,shape:'hip',wall:0xe7e7e1,roof:0x787c7c,skin:finish.siding,cover:finish.shingle,
  bays:[[-.231,3.465,2.019,white]],
  plan({area,turf}){
    turf(-.264,-1.461,8.176,20.844)
    area(-.237,7.054,5.844,2.159,0,0xb9b2a4,surface.stone,.009)
  }
})

const doubleBay=garage(323,{
  type:'garage',turns:.027/turn,outline:[-.195,-1.076,8.164,8.157],
  eave:2.481,rise:1.746,wall:0xe4dfd3,roof:0x928777,skin:finish.siding,cover:finish.shingle,
  bays:[[-.239,5.791,2.253,0xeae5da]],
  plan({area,turf}){
    turf(-.174,-1.465,10.316,16.596)
    area(-.253,4.585,7.868,3.239,0,0xb9b1a3,surface.stone,.009)
  }
})

const underTrees=home(324,{
  turns:.042/turn,skin:'brick',wall:'#ac684c',trim:'#f5f1e5',roof:'#7b7c78',door:'#ece3d4',infill:false,
  blocks:[[-.117,-1.202,13.214,8.394,2.517,1.925,'hip']],
  doors:[door(-.644,2.995,.168),door(-6.724,-3.1,.15,'storm',1.044,2.119,-1)],
  porches:[stoop(-.644,2.995,1.972,1.025,.168,0,0,'none',0),
    stoop(-6.724,-3.1,1.767,.817,.15,0,0,'none',0,'open',-1)],
  windows:[sash(-4.172,2.995,1.959,1.27,.877,2,'grid'),sash(2.171,2.995,1.127,1.295,.861),
    sash(4.921,2.995,1.14,1.293,.862),sash(-6.724,.946,1.161,1.25,.987,1,'plain',-1),
    sash(6.49,-1.435,1.174,1.201,1.006,1,'plain',1),sash(-4.747,-5.399,1.108,1.103,1.132,1,'plain',2),
    sash(-.761,-5.399,1.027,1.002,1.229,1,'plain',2),sash(3.766,-5.399,1.136,1.16,1.071,1,'grid',2)],
  drive:[[-9.464,-8.092,5.858],[-9.491,-4.331,5.572],[-9.659,2.817,5.684],[-8.927,6.289,6.069],
    [-8.657,11.269,6.912],[-9.252,15.683,6.051],[-9.812,20.324,7.238]],
  walk:[[-9.118,5.704,1.006],[-.646,5.73,1.047],[-.646,3.807,1.036]],
  extra:yard({pads:[[-6.248,8.103,3.871,5.85,-.007,0xbdb6ab,.009]],
    units:[[3.417,-6.246]],lawns:[[-1.796,3.513,22.918,29.152]],
    plan({tree}){tree(8.876,.944,13.628,0,1.149);tree(4.832,-9.873,10.161,0,1.078)}
  })
})

// At the neighboring house one uninterrupted hip extends over an open
// parking bay. Leave a driveable passage to the garage behind it.
const throughRoof=home(325,{
  turns:.019/turn,wall:'#dcd4c4',trim:'#f7f4e8',shutter:'#544740',roof:'#8d8272',door:'#624434',infill:false,
  blocks:[[-3.511,-1.487,15.271,9.143,2.634,0,'flat']],
  covers:[[-.026,-1.479,22.414,9.357,2.659,1.581,'hip',
    [[10.931,-5.852,.191],[10.931,-1.591,.19],[10.931,2.893,.191]]]],
  doors:[door(-5.696,3.085,.343),door(4.125,.46,.169,'storm',1.014,2.063,1),
    door(1.045,-6.059,.543,'glass',1.371,2.034,2)],
  porches:[stoop(-5.693,3.085,3.298,1.917,.343,2.519,.898,'hip',2,'rail'),
    stoop(4.125,.46,1.864,.881,.169,0,0,'none',0,'open',1)],
  windows:[sash(-9.119,3.085,1.427,1.239,.97,2,'grid'),sash(-2.444,3.085,1.122,1.308,.912),
    sash(1.137,3.085,2.5,1.365,.866,3,'grid'),sash(4.125,-3.219,1.271,1.061,1.19,1,'plain',1),
    sash(-11.147,-1.22,1.139,1.188,1.084,1,'plain',-1),sash(-8.813,-6.06,1.11,1.174,1.091,1,'plain',2),
    sash(-5.283,-6.06,1.099,1.186,1.076,1,'plain',2),sash(-2.736,-6.06,1.368,1.13,1.114,2,'plain',2)],
  drive:[[6.981,-11.062,6.338],[7.351,-5.924,6.504],[7.478,2.947,6.479],[7.177,7.989,6.96],
    [6.893,16.666,6.579],[6.791,20.658,7.773]],
  walk:[[-5.695,4.864,1.088],[-5.694,5.939,1.062],[4.405,5.91,1.052]],
  shrubs:[[-3.814,3.891,.531,.733],[-2.666,3.881,.508,.733],[-1.501,3.882,.532,.728],[.021,3.88,.523,.759],
    [1.212,3.894,.53,.762],[2.413,3.917,.539,.767]],
  extra:yard({decks:[[1.048,-7.334,3.938,2.593,.543,2*turn]],units:[[-1.973,-6.873],[-6.531,-6.876]],
    lawns:[[.816,3.537,25.394,29.686]]})
})
throughRoof.revision.height=4.24

// Across the street a short white canopy connects the back corner of
// this brick house to the end of a much longer garage.
const link=home(326,{
  turns:.052/turn,skin:'brick',wall:'#ac7156',trim:'#f2f3e8',roof:'#959b9b',door:'#e7e2ce',infill:false,
  blocks:[[3.173,8.604,18.849,9.893,2.926,1.976,'hip']],
  doors:[door(2.206,13.551,.659),door(-6.252,7.559,.481,'storm',1.054,2.066,-1),
    door(-3.499,3.657,.357,'glass',1.231,2.08,2)],
  porches:[stoop(2.211,13.551,5.176,1.983,.659,2.831,1.056,'hip',4,'rail'),
    stoop(-6.252,7.562,1.867,.783,.481,0,0,'none',0,'open',-1),
    stoop(-3.502,3.656,2.145,1.129,.357,0,0,'none',0,'open',2)],
  windows:[sash(-3.554,13.551,1.613,1.29,1.139,2,'grid'),sash(6.981,13.551,1.148,1.332,1.102),
    sash(10.368,13.551,1.16,1.329,1.101),sash(-6.252,10.956,1.019,1.125,1.258,1,'plain',-1),
    sash(12.598,8.807,1.058,1.214,1.205,1,'grid',1),sash(-.265,3.656,1.666,1.211,1.08,2,'plain',2),
    sash(4.107,3.656,1.12,1.234,1.138,1,'grid',2),sash(8.605,3.656,1.159,1.315,1.061,1,'grid',2)],
  drive:[[-8.722,1.245,8.085],[-10.057,5.214,7.622],[-10.994,13.141,6.969],
    [-11.285,24.972,7.036],[-11.247,29.23,7.883]],
  walk:[[-8.538,16.932,1.266],[2.241,16.94,1.253],[2.21,15.471,1.204]],
  extra:yard({
    sheds:[[-8.702,-5.903,8.198,14.093,2.423,1.538,0,{shape:'hip',wall:0xa8674d,roof:0x989b99,
      skin:finish.brick,cover:finish.shingle,bays:[[-1.928,3.179,2.197,white]],entry:[1.736,white,false,.049,2.091],
      sideWindows:[[1,-3.563,1.079,1.109,.955],[1,2.933,1.085,1.104,.944]]}]],
    carports:[[-2.57,1.815,7.955,4.116,2.48,0,0xf2f2eb]],
    pads:[[-3.582,14.494,5.752,2.429],[-2.858,2.322,8.302,3.879]],
    units:[[10.164,2.828]],lawns:[[-1.324,6.042,29.96,41.842]],
    plan({tree}){tree(-.218,22.431,7.861,0,1.055)}
  })
})

export const geneCourt=[longBay,doubleBay,underTrees,throughRoof,link]
