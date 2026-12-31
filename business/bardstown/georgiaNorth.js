import {turn,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,sash,door,stoop} from './architecture.js'
import {yard} from './yards.js'

// The ridges north of the bend run parallel to the opposite sides of
// Georgia. Keep the garage locations independent as the street turns.
const chimney=home(314,{
  turns:.019/turn,skin:'brick',wall:'#905139',trim:'#f2ebe1',roof:'#876c55',door:'#70402d',infill:false,
  blocks:[[.917,-.931,13.711,8.596,2.911,1.391,'side']],
  doors:[door(1.975,3.367,.471),door(2.968,-5.229,.333,'glass',1.309,2.136,2)],
  porches:[stoop(1.977,3.367,3.741,1.928,.471,2.722,.939,'gable',2,'rail'),
    stoop(2.966,-5.229,1.981,.969,.333,0,0,'none',0,'open',2)],
  windows:[sash(-4.276,3.367,1.142,1.424,.923),sash(-1.695,3.367,1.112,1.423,.922),
    sash(5.576,3.367,2.25,1.423,.927,2),sash(7.773,-1.991,1.102,1.133,1.152,1,'plain',1),
    sash(-4.282,-5.229,1.149,1.192,1.123,1,'plain',2),sash(.024,-5.229,1.029,1.136,1.251,1,'plain',2),
    sash(5.874,-5.229,1.132,1.268,1.103,1,'grid',2)],
  chimneys:[[6.653,2.337,.764,.62,4.701]],
  drive:[[8.822,-7.263,4.136],[9.51,-5.585,3.041],[9.559,4.154,3.07],[9.42,12.089,3.161],[9.247,15.082,4.571]],
  walk:[[1.951,5.397,1.058],[1.976,6.487,1.06],[8.672,6.497,1.046]],
  extra:yard({sheds:[[-.664,-6.822,3.652,2.186,1.91,.646,2*turn+.034,{shape:'side',wall:0x956047,roof:0x6b5140,
    entry:[.034,white,false,.026,1.718]}],[8.236,-10.066,3.532,5.819,2.038,.883,-.01,
    {wall:0x8b8b88,roof:0x33363a,bays:[[0,2.781,1.853,0xbdbfbe]]}]],
    pads:[[3.852,-6.76,4.899,3.289]],units:[[-4.112,-6.183]],
    lawns:[[2.734,-.71,17.681,28.937]]})
})

const charcoal=home(315,{
  turns:.027/turn,skin:'brick',wall:'#a55e40',roof:'#626668',trim:'#f1ede2',door:'#e7e3d9',infill:false,
  blocks:[[-1.184,.618,14.082,8.623,2.833,1.38,'side']],
  doors:[door(.731,4.93,.391),door(3.977,-3.694,.234,'storm',1.08,2.081,2)],
  porches:[stoop(.734,4.93,1.957,1.223,.391,0,0,'none',0,'rail'),
    stoop(3.973,-3.694,1.792,.866,.234,0,0,'none',0,'open',2)],
  windows:[sash(-6.129,4.93,1.108,1.339,.959),sash(-3.066,4.93,1.12,1.331,.968),
    sash(3.729,4.93,2.242,1.388,.911,2,'grid'),sash(-8.225,1.343,1.051,1.128,1.221,1,'plain',-1),
    sash(5.858,1.252,1.018,1.176,1.237,1,'plain',1),sash(-5.754,-3.694,1.093,1.128,1.196,1,'blind',2),
    sash(-2.574,-3.694,.86,1.019,1.275,1,'plain',2),sash(.722,-3.694,1.256,1.149,1.141,1,'grid',2)],
  drive:[[7.529,-4.282,2.93],[7.587,5.919,2.972],[7.617,14.636,3.011],[7.595,18.149,3.95]],
  walk:[[.692,6.089,1.054],[.702,6.962,1.01],[6.65,7.059,1.016]],
  extra:yard({units:[[-4.397,-4.523]],pads:[[3.57,-4.614,2.984,1.947]],
    lawns:[[4.773,5.724,10.465,22.369],[.033,-7.09,17.918,7.437]]})
})

const redGarage=garage(316,{
  turns:.02/turn,type:'garage',outline:[1.231,.041,8.427,9.113],
  eave:2.022,rise:1.389,shape:'gable',wall:0xab6649,roof:0xa85c48,
  skin:finish.brick,endSkin:finish.siding,end:0xf1eee6,
  bays:[[1.271,5.582,1.831,white,8]],
  plan({area,turf}){
    turf(1.336,-.154,12.958,17.627)
    area(1.224,6.107,7.585,3.158,0,0xb3aba1,surface.stone,.014)
  }
})

// A smaller porch ridge interrupts the red metal slope. Behind the house
// the paths to the deck and the low garage meet next to a round pool.
const redMetal=home(317,{
  turns:.13/turn,skin:'brick',wall:'#ab6748',roof:'#ac5b47',trim:'#f0ece1',metal:true,door:'#e2ded6',infill:false,
  blocks:[[.859,-.494,13.982,8.769,2.919,1.463,'side']],
  doors:[door(2.887,3.891,.521),door(4.943,-4.879,.637,'glass',1.265,2.179,2)],
  porches:[stoop(2.883,3.891,3.297,1.813,.521,2.775,.923,'gable',2,'rail')],
  windows:[sash(-4.195,3.891,1.04,1.337,1.014),sash(-1.156,3.891,1.063,1.333,1.018),
    sash(.659,3.891,.957,1.339,1.012),sash(6.122,3.891,1.947,1.396,.963,2,'grid'),
    sash(7.851,-.474,1.077,1.21,1.223,1,'plain',1),sash(-3.874,-4.879,1.163,1.219,1.173,1,'plain',2),
    sash(-.91,-4.879,1.075,1.203,1.196,1,'plain',2),sash(2.189,-4.879,1.411,1.117,1.233,2,'plain',2)],
  drive:[[8.259,-11.594,5.963],[9.439,-9.119,4.812],[9.756,-4.838,3.67],
    [9.965,3.79,3.639],[9.694,10.36,3.576],[9.244,15.999,5.318]],
  walk:[[2.908,5.684,1.01],[2.904,6.61,1.007],[8.775,6.61,1.019]],
  extra:yard({pools:[[-2.413,-9.725,2.227]],decks:[[4.965,-6.123,3.867,2.506,.637,2*turn,0x865c3b]],
    units:[[-5.284,-5.752]],pads:[[5.208,-9.348,5.678,3.166,0,0xa49b8c,.012,surface.gravel]],
    lawns:[[3.129,.355,20.087,29.715]]})
})

const treeGarage=garage(318,{
  turns:.039/turn,type:'garage',outline:[1.348,.064,6.826,6.775],eave:2.154,rise:1.064,
  wall:0x9e644c,roof:0x767677,skin:finish.brick,cover:finish.shingle,endSkin:finish.siding,end:0xe6e2d8,
  bays:[[1.326,5.478,1.959,0xecebe6]],
  plan({area,turf}){
    turf(1.281,-.414,11.654,17.014)
    area(1.318,4.887,6.838,3.033,0,0x736d66,surface.old,.009)
  }
})

const grayShingle=home(319,{
  turns:-.01/turn,skin:'brick',wall:'#a66a50',roof:'#84847f',trim:'#f3f1e5',door:'#ede9d9',infill:false,
  blocks:[[1.298,-.297,13.927,8.766,3.08,1.423,'side']],
  doors:[door(2.634,4.086,.484),door(.911,-4.68,.432,'glass',1.094,2.141,2)],
  porches:[stoop(2.634,4.086,3.369,1.879,.484,2.81,1.019,'gable',2,'rail'),
    stoop(.911,-4.68,1.794,1.239,.432,0,0,'none',0,'open',2)],
  windows:[sash(-3.783,4.086,1.146,1.385,1.075),sash(-.648,4.086,1.174,1.375,1.081),
    sash(6.327,4.086,2.492,1.464,.981,2,'grid'),sash(8.262,-1.806,1.251,1.208,1.207,1,'plain',1),
    sash(-5.666,.452,1.168,1.13,1.27,1,'grid',-1),sash(-3.158,-4.681,1.018,1.183,1.16,1,'plain',2),
    sash(-.844,-4.681,.966,1.106,1.263,1,'plain',2),sash(4.665,-4.681,1.471,1.226,1.168,2,'grid',2)],
  drive:[[10.246,-12.274,6.093],[10.664,-6.215,5.08],[10.251,-1.864,3.661],
    [9.987,3.889,3.67],[8.711,10.477,3.479],[7.514,16.893,4.353]],
  paving:'asphalt',walk:[[2.649,6.338,1.162],[2.684,7.405,1.136],[9.548,7.452,1.132]],
  shrubs:[[.527,4.991,.53,.861],[-.673,4.905,.581,.892],[4.876,4.976,.554,.848]],
  extra:yard({units:[[6.423,-5.587]],pads:[[4.476,-5.989,9.394,2.796]],
    lawns:[[3.674,.854,19.438,28.866]]})
})

const tallGarage=garage(320,{
  turns:-.023/turn,type:'garage',outline:[1.36,.208,6.903,7.497],eave:2.354,rise:1.672,
  wall:0xe2dbcf,roof:0x88817a,skin:finish.siding,cover:finish.shingle,
  bays:[[1.296,5.031,2.08,0xf3ece4]],
  plan({area,turf}){
    turf(1.44,-.735,12.483,17.559)
    area(1.34,5.594,6.912,3.341,0,0xbcb5a9,surface.stone,.013)
  }
})

const limestone=home(321,{
  turns:-.087/turn,skin:'stone',wall:'#d6cabc',roof:'#867e75',trim:'#f6f4eb',shutter:'#4c5151',infill:false,
  blocks:[[1.431,-.235,13.738,8.623,2.924,1.513,'side']],
  doors:[door(2.647,4.077,.416),door(3.197,-4.547,.786,'glass',1.273,2.056,2)],
  porches:[stoop(2.647,4.077,3.342,1.849,.416,2.715,1.038,'gable',2,'rail')],
  windows:[sash(-3.327,4.077,1.068,1.334,1.056),sash(-.447,4.077,1.062,1.334,1.056),
    sash(6.232,4.077,2.165,1.39,.984,2,'grid'),sash(8.301,-.335,1.05,1.181,1.244,1,'plain',1),
    sash(-5.439,1.419,1.162,1.222,1.188,1,'plain',-1),sash(-3.426,-4.548,1.11,1.171,1.241,1,'plain',2),
    sash(-.971,-4.548,1.235,1.168,1.233,1,'plain',2),sash(6.311,-4.548,1.293,1.209,1.212,1,'grid',2)],
  drive:[[10.738,-9.269,6.134],[11.994,-4.382,7.866],[11.73,2.023,7.018],[10.048,6.892,3.932],
    [9.656,11.52,3.47],[9.494,16.679,4.591]],
  walk:[[2.636,6.143,1.032],[2.635,7.314,1.041],[9.328,7.41,1.041]],
  extra:yard({decks:[[3.193,-5.784,6.146,2.483,.786,2*turn,0x775039]],
    pads:[[6.373,13.602,7.466,3.629,-.163,0xafa99e,.012,surface.gravel]],units:[[-2.579,-5.381]],
    lawns:[[4.45,2.503,22.773,24.062]]})
})

export const georgiaNorth=[chimney,charcoal,redGarage,redMetal,treeGarage,grayShingle,tallGarage,limestone]
