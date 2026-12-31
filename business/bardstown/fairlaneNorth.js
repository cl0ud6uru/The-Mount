import {turn,white} from '../kit.js'
import {home,garage,sash,door,stoop} from './architecture.js'
import {yard} from './yards.js'
import {parcel} from './survey.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'

// Across Fairlane, the long sides face the street. The three deep drives
// line up with different garage centers near the north fence.
const porchHip=home(294,{
  turns:.026/turn,wall:'#ded9cb',roof:'#74777a',trim:'#f5f4ec',shutter:'#46494b',infill:false,
  blocks:[[.612,.817,16.513,8.609,2.758,1.783,'hip'],[-6.434,-3.081,2.706,2.076,2.483,.453,'hip']],
  doors:[door(1.263,5.122,.284),door(-6.515,-4.119,.241,'storm',1.065,2.132,2)],
  porches:[stoop(1.265,5.122,4.008,1.629,.284,2.601,.941,'hip',2),
    stoop(-6.514,-4.119,1.932,.878,.241,0,0,'none',0,'open',2)],
  windows:[sash(-5.476,5.122,1.173),sash(-2.303,5.122,1.171),
    sash(5.678,5.122,3.135,1.438,.788,3,'grid'),sash(8.869,1.214,1.216,1.14,1.109,1,'plain',1),
    sash(-7.645,1.163,1.114,1.29,.97,1,'grid',-1),sash(-2.206,-3.489,1.821,1.128,1.099,2,'plain',2),
    sash(1.456,-3.489,.891,.856,1.452,1,'plain',2),sash(5.996,-3.489,2.076,1.379,.867,2,'grid',2)],
  drive:[[9.385,-12.945,6.927],[10.293,-7.119,5.321],[10.803,-2.37,3.705],[10.745,13.71,3.704],[10.626,17.309,4.744]],
  walk:[[1.268,6.537,1.143],[1.248,7.589,1.068],[9.456,7.61,1.063]],paving:'asphalt',
  shrubs:[[-6.247,5.914,.541,.843],[-4.746,5.908,.513,.721],[-2.543,5.984,.563,.838],
    [4.324,5.867,.364,.652],[5.223,5.892,.377,.629],[6.284,5.924,.385,.661],[7.347,5.868,.378,.657]],
  extra:yard({pads:[[-5.213,-5.966,5.169,3.764]],units:[[-.604,-4.397]],
    lawns:[[2.779,2.242,20.058,26.501]]})
})

// The first bay opens onto a short spur. Beyond it the drive passes the
// side wall to a second, freestanding hip roof.
const twoGarages=home(295,{
  turns:.1/turn,skin:'brick',wall:'#d4bda1',roof:'#776e62',trim:'#f0eadd',door:'#715641',infill:false,
  blocks:[[.502,2.337,18.08,7.796,2.943,1.576,'hip'],
    [-2.544,5.245,12.047,5.917,2.872,1.073,'hip'],
    [4.284,-1.717,4.515,5.467,2.918,.868,'hip']],
  doors:[door(-1.437,8.204,.237),door(4.856,6.235,.174,'storm',1.052,2.126),
    door(-5.636,-1.561,.313,'glass',1.497,2.121,2)],
  windows:[sash(-5.516,8.207,1.449,1.425,.836,2,'grid'),sash(1.116,8.207,2.683,1.454,.796,3,'grid'),
    sash(-8.54,.533,1.115,1.235,1.079,1,'grid',-1),sash(-8.57,5.744,1.113,1.228,1.084,1,'grid',-1),
    sash(-1.071,-1.563,2.041,1.344,1.064,2,'plain',2),sash(4.254,-4.455,1.611,1.212,1.13,2,'plain',2),
    sash(9.542,.596,1.175,.943,1.425,1,'plain',1)],
  garages:[[7.327,6.235,3.027,2.276,'panel']],
  porches:[stoop(-1.438,8.206,1.996,1.032,.237,0,0,'none',0),
    stoop(4.855,6.235,1.99,.904,.174,0,0,'none',0),stoop(-5.637,-1.561,2.202,1.061,.313,0,0,'none',0,'open',2)],
  drive:[[8.057,-11.986,6.205],[9.958,-7.156,5.904],[11.459,-1.379,3.671],[11.448,6.334,3.825],
    [10.276,10.653,6.46],[10.601,16.971,4.337],[10.814,20.421,5.684]],
  drive2:[[7.482,6.174,4.365],[7.924,9.746,4.63],[9.411,12.911,4.821]],paving:'asphalt',
  walk:[[-1.442,9.071,1.024],[-1.439,9.897,1.019],[5.366,9.895,1.046],[5.367,6.986,1.078]],
  shrubs:[[-4.918,9.482,.825,1.214],[2.93,8.984,.392,.725]],
  extra:yard({units:[[-3.564,-2.385]],pads:[[4.894,7.316,2.446,2.207]],
    lawns:[[2.746,11.978,21.263,13.79]]})
})

const canopy=home(296,{
  turns:.034/turn,skin:'brick',wall:'#a25840',trim:'#f6f4e8',roof:'#75777a',door:'#f2ebdd',infill:false,
  blocks:[[.609,1.379,16.233,8.534,2.652,1.569,'hip']],
  doors:[door(.717,5.646,.204),door(1.513,-2.888,.224,'glass',1.137,2.082,2)],
  porches:[stoop(.712,5.646,2.106,1.02,.204,0,0,'none',0),
    stoop(1.504,-2.888,3.791,3.346,.224,2.403,.652,'hip',2,'open',2)],
  windows:[sash(-5.462,5.646,1.142,1.359,.864),sash(-2.614,5.646,1.141,1.359,.864),
    sash(4.711,5.646,2.694,1.487,.737,3),sash(-7.508,-.024,1.087,1.321,.949,1,'grid',-1),
    sash(-7.508,2.854,1.085,1.321,.949,1,'grid',-1),sash(8.726,2.153,1.129,1.31,.95,1,'plain',1),
    sash(-5.821,-2.889,1.112,1.31,.929,1,'plain',2),sash(-2.182,-2.889,.883,.931,1.315,1,'plain',2),
    sash(5.822,-2.889,1.704,1.246,1.003,2,'blind',2)],
  drive:[[10.16,-9.643,4.352],[10.701,-6.029,4.219],[10.958,5.695,4.349],[11.037,16.506,4.081],[11.056,18.296,5.239]],
  walk:[[.717,6.523,1.016],[.726,8.314,1.039],[9.346,8.371,1.06]],
  extra:yard({units:[[-3.782,-3.723]],pads:[[1.465,-6.269,4.274,1.831]],
    lawns:[[1.035,3.911,24.115,24.593]]})
})

// The dark rear pitch starts below the main ridge. The small garage
// alongside the drive is separate from the pale side-gabled cottage.
const silverRoof=home(297,{
  turns:.119/turn,wall:'#f1eee4',roof:'#91989c',trim:'#fbfaf4',door:'#43505d',infill:false,
  blocks:[[.737,3.42,11.33,8.76,2.869,2.009,'side'],[.737,-2.027,11.315,5.926,2.558,0,'flat']],
  doors:[door(1.783,7.8,.329,'glass'),door(6.401,4.413,.274,'storm',1.062,2.116,1)],
  porches:[stoop(1.788,7.8,2.057,1.035,.329,2.589,.532,'gable',2,'rail'),
    stoop(6.401,4.413,2.057,.994,.274,0,0,'none',0,'open',1)],
  windows:[sash(-2.069,7.8,2.937,1.466,.872,3,'grid'),sash(4.546,7.8,1.191,1.441,.893,1,'grid'),
    sash(-4.929,2.051,1.135,1.304,.948,1,'grid',-1),sash(-4.929,5.663,1.113,1.304,.948,1,'grid',-1),
    sash(6.402,1.982,1.038,1.302,.991,1,'grid',1),sash(6.398,-2.616,1.22,1.157,1.105,1,'plain',1),
    sash(-2.346,-4.992,1.364,1.194,1.029,2,'plain',2),sash(4.045,-4.992,1.702,1.232,.993,2,'plain',2)],
  vents:[[-4.932,3.42,3.462,.642,'rect',.412,-1],[6.405,3.42,3.462,.642,'rect',.412,1]],
  drive:[[10.391,-5.899,4.688],[10.358,-2.749,4.761],[11.681,2.231,6.603],[11.728,8.663,6.318],
    [11.758,15.572,4.774],[11.788,17.751,5.631]],
  walk:[[1.798,8.641,1.093],[1.788,9.588,1.089],[9.02,9.638,1.09]],
  extra:yard({leanTos:[[.737,-2.027,11.315,5.926,2.558,1.096,2*turn,0x343338,0xf1eee4]],
    sheds:[[10.39,-9.18,4.516,6.844,2.204,.884,-.032,{wall:0xe8e3d9,roof:0x876659,
      bays:[[.003,3.37,1.978,0xd2cabb]],sideWindows:[[-1,.277,.804,1.049,.845]]}]],
    units:[[-3.571,-5.856]],pads:[[7.675,4.383,2.664,1.478]],lawns:[[11.25,1.47,7.041,24.819]]})
})

const grayHip=garage(298,{
  turns:.045/turn,type:'garage',outline:[.578,1.114,7.489,7.92],eave:2.264,rise:1.142,
  shape:'hip',wall:0xe5decb,roof:0x727679,skin:finish.siding,cover:finish.shingle,
  bays:[[.651,5.478,2.024,white,8]],
  plan({area}){area(.574,6.377,7.51,2.741,0,0x72706d,surface.old)}
})

const sandyHip=garage(299,{
  turns:.105/turn,type:'garage',outline:[.62,1.314,7.286,7.798],eave:2.231,rise:1.229,
  shape:'hip',wall:0xd8c2a5,roof:0x8d8984,skin:finish.siding,cover:finish.shingle,
  bays:[[.615,5.317,2.003,0xe8e4d9]],
  plan({area}){area(.634,6.216,7.236,2.157,0,0xb4ab9e,surface.stone,.014)}
})

const sideShelter=parcel(300,{
  turns:.046/turn,type:'garage',height:3.196,roofColor:0x91979a,open:true,
  ...yard({
    sheds:[[2.174,.294,4.161,12.291,2.326,.87,0,{wall:0xe4e1d7,roof:0x91979a,
      skin:finish.siding,cover:finish.shingle,bays:[[.031,3.198,2.094,white]],
      sideWindows:[[1,-2.84,1.001,1.19,.876],[1,2.434,1.006,1.19,.876]]}]],
    carports:[[-1.865,.037,4.295,12.389,2.018,0,0xf3f2ee,.32]],
    pads:[[2.18,7.145,4.263,1.571],[-1.844,.018,4.083,12.062,0,0xa49c88,.01,surface.old]],
    lawns:[[-.057,-1.109,12.307,20.343]]
  })
})

const atFence=garage(301,{
  turns:-.056/turn,outline:[.547,.038,5.888,6.214],wall:0xb9b0a2,roof:0x69625e,
  eave:2.687,rise:1.251,skin:finish.siding,cover:finish.shingle,
  bays:[[-.294,2.841,2.133,0xc9c4b8]],windows:[[2.441,.837,1.134,1.069]],
  plan({area}){area(-.247,3.773,3.381,1.333,0,0xb5ab97,surface.stone)}
})

export const fairlaneNorth=[porchHip,twoGarages,canopy,silverRoof,grayHip,sandyHip,sideShelter,atFence]
