import {turn,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,sash,door,stoop} from './architecture.js'
import {yard} from './yards.js'

// Two tall gables to the east of the apartment drive. One has an open
// porch with square posts, the other has a chimney and an enclosed porch.
const porch=home(281,{
  turns:-.116/turn,wall:'#f0eee6',roof:'#85888a',trim:'#faf8ec',door:'#625b51',infill:false,
  blocks:[[.735,-.929,7.841,9.285,3.036,2.621,'gable'],[.739,-6.036,7.807,2.677,2.727,.622,'hip']],
  doors:[door(.768,3.714,.384),door(.377,-7.378,.625,'glass',1.209,2.038,2)],
  porches:[stoop(.737,3.714,7.791,2.348,.384,2.67,.613,'shed',4)],
  windows:[sash(-1.559,3.714,1.496,1.412,1.025,2),sash(2.957,3.714,1.501,1.409,1.029,2),
    sash(.763,3.714,.924,1.116,3.687,1,'grid'),sash(.741,-5.572,.939,1.191,3.68,1,'grid',2),
    sash(-3.186,-2.819,1.093,1.309,1.04,1,'plain',-1),sash(4.656,1.232,1.147,1.274,1.074,1,'plain',1),
    sash(4.656,-2.67,1.191,1.256,1.107,1,'plain',1),sash(2.568,-7.378,1.652,1.226,1.066,2,'plain',2)],
  walk:[[-.515,13.741,1.008],[.821,9.101,.982],[.76,7.261,1.014],[.758,5.964,1.021]],
  extra:yard({decks:[[.384,-8.585,7.32,2.414,.625,2*turn]],units:[[5.356,-3.684]]})
})

const chimney=home(282,{
  turns:-.062/turn,wall:'#e5e2db',trim:'#f1f1eb',roof:'#73777d',door:'#f4ebd9',infill:false,
  blocks:[[.596,-.981,8.052,9.953,2.874,2.811,'gable'],[.585,4.816,7.974,2.755,2.563,0,'flat']],
  doors:[door(3.426,6.197,.226),door(-1.393,-5.958,.468,'wood',1.131,2.103,2)],
  porches:[stoop(3.424,6.197,1.783,.86,.226,0,0,'none',0),stoop(-1.393,-5.958,1.801,.964,.468,0,0,'none',0,'open',2)],
  windows:[sash(-1.916,6.197,1.552,1.347,.856,2),sash(.947,6.197,1.397,1.337,.869,2),
    sash(.591,3.996,1.176,1.102,3.618,1,'grid'),sash(.6,-5.958,1.037,1.113,3.71,1,'grid',2),
    sash(2.081,-5.958,1.091,1.228,1.163,1,'blind',2),sash(4.622,-3.429,1.158,1.378,.964,1,'plain',1),
    sash(4.622,1.413,1.087,1.302,1.063,1,'plain',1),sash(-3.43,-1.051,1.039,1.181,1.129,1,'plain',-1)],
  chimneys:[[1.773,-.63,.653,.608,6.321]],
  drive:[[6.965,-6.354,4.389],[6.981,5.483,4.46],[6.464,9.152,5.117],[5.531,15.227,7.229]],
  paving:'asphalt',
  extra:yard({leanTos:[[.585,4.816,7.974,2.755,2.563,.513,0,0x4d4c4a,0xe5e2db]],
    pads:[[.821,10.672,8.888,8.983,.015,0x807e7a,-.009,surface.old],[-1.399,-6.823,2.137,1.81]]})
})

// Opposite side of Flatlick. Leave the pale gravel turnout short of
// the front wall and continue the narrow path along the road.
const elbow=home(283,{
  turns:-.056/turn,wall:'#eeeadd',roof:'#91705f',trim:'#f4eee3',infill:false,
  blocks:[[-1.994,-.361,11.289,5.704,2.824,1.777,'side'],
    [3.493,-.021,5.588,9.521,2.883,1.689,'gable'],[-3.111,-3.703,8.887,2.849,2.476,0,'flat']],
  doors:[door(-1.031,2.491,.311,'wood'),door(-.548,-5.134,.564,'storm',1.05,2.145,2)],
  windows:[sash(-5.288,2.491,1.417,1.469,.909,2),sash(3.531,4.743,1.701,1.343,1.039,2),
    sash(6.287,-2.34,1.146,1.377,1.02,1,'plain',1),sash(6.287,2.441,1.135,1.297,1.032,1,'plain',1),
    sash(3.568,-4.782,2.166,1.131,1.237,2,'plain',2),sash(-5.301,-5.134,1.239,1.241,1.173,1,'grid',2)],
  porches:[stoop(-1.039,2.491,2.394,1.321,.311,2.448,.286,'shed',2),stoop(-.548,-5.134,1.74,.906,.564,0,0,'none',0,'open',2)],
  drive:[[9.212,4.992,3.243],[9.211,11.634,3.361],[9.294,14.767,4.341]],paving:'gravel',
  walk:[[-1.037,3.803,.983],[-1.072,11.307,.948],[-1.637,13.004,.917]],
  extra:yard({leanTos:[[-3.111,-3.703,8.887,2.849,2.476,.796,2*turn,0x927363,0xeeeadd]],
    pads:[[-.548,-5.958,1.92,1.724],[1.115,13.142,25.15,.854,.006,0xb1aa9d,-.003]]})
})

// The approach follows the garage rather than the center of the
// bungalow. The low rear addition has a silver metal roof.
const brownBay=home(284,{
  turns:-.089/turn,wall:'#cdbb9e',roof:'#866e59',door:'#625146',trim:'#eee6d9',garage:'#6b4841',infill:false,
  blocks:[[8.369,.696,8.709,8.488,3.145,2.794,'side'],[8.305,3.815,4.169,5.272,3.085,1.411,'gable']],
  doors:[door(8.121,6.455,.618,'storm'),door(5.779,-3.548,.413,'wood',1.132,2.091,2)],
  windows:[sash(4.961,4.944,1.119,1.511,1.061),sash(11.676,4.944,1.232,1.486,1.087),
    sash(12.724,.851,1.022,1.285,3.691,1,'grid',1),sash(12.724,2.782,1.144,1.463,1.065,1,'plain',1),
    sash(12.724,-1.294,1.166,1.467,1.063,1,'plain',1),sash(10.609,-3.548,1.44,1.328,1.15,2,'plain',2)],
  porches:[stoop(8.131,6.454,2.989,1.008,.618,0,0,'none',0),stoop(5.779,-3.548,1.859,.936,.413,0,0,'none',0,'open',2)],
  chimneys:[[7.324,-2.191,.684,.654,5.593]],
  drive:[[-.161,2.952,5.786],[-.131,9.847,5.982],[-.095,13.851,5.347],[-.09,16.698,5.91]],paving:'asphalt',
  walk:[[2.759,8.836,1.158],[6.652,9.553,1.142],[8.104,8.905,1.179],[8.116,7.41,1.17]],
  shrubs:[[10.139,7.194,.507,.628],[9.731,8.101,.435,.604],[7.642,9.83,.384,.533]],
  extra:yard({sheds:[
    [-.068,-.188,6.324,6.268,2.164,1.913,.009,{wall:0xf1eee7,roof:0x866d53,skin:finish.siding,cover:finish.shingle,
      bays:[[-.548,3.878,1.947,0x704e46]],windows:[[2.284,.786,.941,.853]]}],
    [-.052,-4.656,6.227,2.723,2.049,.423,-.012,{shape:'side',wall:0xc5c1b7,roof:0xc6c9c9}]
  ],pads:[[5.769,-4.333,2.041,1.677]]})
})

const longBarn=garage(285,{
  turns:-.083/turn,outline:[.716,.195,5.302,12.102],
  eave:1.965,rise:.621,wall:0xae5a45,end:0xdfcfac,roof:0xa9604d,trim:0xdec4a9,
  bays:[[1.146,3.121,1.798,0xb96d56]],entry:[-1.21,white,false,.044,1.813]
})

// These two houses share one asphalt entrance. The thin white roof
// beside the older house is separate from its back porch.
const whitePorch=home(286,{
  turns:-.009/turn,wall:'#efefe9',roof:'#747679',trim:'#f8f7ec',door:'#685044',infill:false,
  blocks:[[.835,2.595,7.654,10.45,2.848,2.316,'gable'],
    [.811,-2.39,7.598,3.967,2.798,1.348,'hip']],
  doors:[door(.921,7.82,.691,'storm'),door(-.761,-4.377,.432,'glass',1.103,2.059,2)],
  windows:[sash(-1.453,7.82,1.124,1.511,1.007,1,'grid'),sash(3.193,7.82,1.134,1.5,1.017,1,'grid'),
    sash(-2.992,5.236,1.087,1.327,1.048,1,'plain',-1),
    sash(-2.992,1.692,1.154,1.292,1.067,1,'plain',-1),sash(-2.992,-1.082,.973,1.049,1.187,1,'plain',-1),
    sash(4.662,4.31,1.143,1.349,1.042,1,'plain',1),sash(4.662,.637,1.058,1.221,1.201,1,'plain',1),
    sash(2.383,-4.377,1.278,1.292,1.102,1,'grid',2)],
  porches:[stoop(.921,7.82,4.506,1.991,.691,2.698,.866,'gable',2,'rail'),
    stoop(-.732,-4.378,2.631,1.785,.432,0,0,'none',0,'open',2)],
  drive:[[-8.293,-13.422,4.599],[-8.066,-5.589,5.714],[-8.106,1.067,8.289],[-8.16,14.356,8.22],[-8.187,20.952,8.437]],
  paving:'asphalt',walk:[[-4.193,11.624,1.061],[.923,11.623,1.093],[.923,9.727,1.122]],
  extra:yard({carports:[[-4.987,-13.877,3.689,6.22,2.586,.023],[.866,-6.607,6.885,4.201,2.568,-.014]],
    pads:[[-4.957,-9.573,3.918,14.981,.005,0xcabda8,.004],[.803,-6.618,7.012,4.506]]})
})

const lowHip=home(287,{
  turns:-.046/turn,wall:'#e0d5bd',roof:'#6d7075',trim:'#f6f0e3',infill:false,
  blocks:[[.851,-.096,12.243,9.079,3.366,1.552,'hip'],
    [.782,4.622,4.653,3.892,3.297,.837,'hip']],
  doors:[door(.419,6.574,.688,'glass'),door(.648,-4.636,.831,'glass',1.506,2.158,2)],
  porches:[stoop(.419,6.574,2.332,1.199,.688,2.775,.549,'hip',2,'iron rail')],
  windows:[sash(-3.125,4.444,1.777,1.527,1.037,2),sash(5.113,4.444,1.783,1.538,1.036,2),
    sash(2.178,6.574,.907,1.46,1.131),sash(6.973,1.941,1.14,1.241,1.333,1,'plain',1),
    sash(6.973,-1.846,1.163,1.295,1.316,1,'plain',1),sash(-5.271,1.737,1.143,1.237,1.181,1,'plain',-1),
    sash(-3.581,-4.636,1.391,1.434,1.056,1,'blind',2),sash(4.336,-4.636,2.032,1.338,1.16,2,'grid',2)],
  walk:[[7.476,9.401,1.065],[.441,9.403,1.055],[.415,7.68,1.104]],
  extra:yard({decks:[[.652,-6.116,9.592,2.973,.831,2*turn]],
    pads:[[8.285,-10.797,8.247,11.581,.006,0x8b8982,-.012,surface.old],
      [1.982,-11.957,4.768,5.739,.044,0xa9a28c,-.011,surface.grass]]})
})

export const flatlickLane=[porch,chimney,elbow,brownBay,longBarn,whitePorch,lowHip]
