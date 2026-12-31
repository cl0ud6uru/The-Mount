import {turn,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,door,sash,stoop} from './architecture.js'
import {parcel} from './survey.js'
import {yard} from './yards.js'

// A small projecting hip marks the front. At the back the roof ends in
// a covered terrace and the stair down to the open part of the deck.
const silverHip=home(351,{
  turns:.112/turn,skin:'brick',wall:'#ba7b56',trim:'#f4f5ef',roof:'#adb0b1',door:'#efebe3',infill:false,
  blocks:[[.482,-1.032,16.596,9.971,2.856,1.661,'hip'],[-5.217,-5.456,5.213,2.691,2.804,.779,'hip']],
  doors:[door(-.826,3.954,.295),door(-7.816,1.329,.264,'storm',1.068,2.13,-1),
    door(.377,-6.018,.551,'glass',1.829,2.079,2)],
  porches:[stoop(-.864,3.954,5.159,2.363,.295,2.722,1.104,'hip',4),
    stoop(-7.816,1.329,1.952,1.031,.264,0,0,'none',0,'open',-1)],
  windows:[sash(-6.002,3.954,1.068,1.449,.984),sash(-4.331,3.954,1.037,1.433,.999),
    sash(.77,3.954,1.021,1.333,1.046),sash(3.516,3.954,1.167,1.329,1.067),
    sash(6.985,3.954,1.391,1.329,1.066,2,'grid'),sash(8.78,-2.982,1.119,1.11,1.216,1,'plain',1),
    sash(-5.378,-6.802,1.42,1.248,1.111,2,'plain',2),sash(3.226,-6.018,1.399,1.3,1.106,2,'grid',2),
    sash(6.987,-6.018,1.168,1.287,1.134,1,'plain',2)],
  drive:[[-13.629,2.199,7.939],[-13.421,5.992,7.933],[-11.504,9.205,8.316],
    [-8.804,12.849,6.697],[-8.066,15.275,3.691],[-8.237,22.613,3.336],[-8.329,24.974,4.125]],
  walk:[[-11.538,5.443,1.479],[-4.402,5.459,1.482],[-2.506,5.913,1.446]],
  extra:yard({
    decks:[[-.134,-9.048,6.796,6.112,.551,2*turn,0xae8865]],
    carports:[[1.575,-7.344,6.339,2.766,2.743,2*turn,0xe5e8e5]],
    units:[[-4.341,-7.618]],pads:[[-8.954,1.346,2.538,5.546],[-5.442,6.597,4.692,4.233]],
    lawns:[[-.851,.608,22.362,27.089],[-10.032,14.824,12.11,15.812]],
    plan({tree}){tree(-8.717,-12.358,5.113,0,1.022)}
  })
})

const silverGarage=garage(352,{
  turns:.071/turn,type:'garage',skin:finish.siding,cover:finish.shingle,
  wall:0xe6e5dc,roof:0xa2a5a5,eave:2.639,rise:1.259,outline:[-.066,-1.082,7.796,8.786],
  bays:[[-.949,4.827,2.214,white,6]],entry:[2.731,white,false,.061,2.151],
  plan({area,turf}){
    area(-.146,4.089,7.896,1.64,0,0xb6b0a5,surface.stone,.007)
    turf(-.191,-.945,9.879,13.509)
  }
})

// A pair of sliding doors faces the stepping stones beside the chimney
// house at 249. The narrow path curves past the gable end.
const greenDoors=home(353,{
  turns:.039/turn,type:'shed',skin:'board',wall:'#e6e1ce',roof:'#527b70',trim:'#f4f4e9',metal:true,infill:false,
  blocks:[[.377,1.136,7.469,8.719,2.87,1.457,'side']],
  garage:'#eeecdf',garages:[[-3.358,.167,2.142,2.404,'plain',-1],[-3.358,2.487,2.147,2.411,'plain',-1]],
  doors:[door(-1.853,5.496,.107,'plain',1.011,2.226)],
  windows:[sash(-3.358,-1.959,1.018,1.327,1.03,1,'grid',-1),sash(-3.358,4.527,.981,1.342,1.018,1,'grid',-1)],
  extra:yard({sheds:[[-6.624,-6.735,3.323,3.286,1.758,.623,.096,
      {wall:0xcbbda5,roof:0x705b49,shape:'gambrel',entry:[0,0xdec9a5,false,.041,1.618]}],
    [-5.066,-13.497,3.27,4.859,1.992,.972,-.031,
      {wall:0x994a3c,roof:0x868784,shape:'gambrel',entry:[.068,white,false,.048,1.846]}]],
    fences:[[5.95,-.31,23.764,1.657,turn-.004,0x705749]],
    lawns:[[-.774,-1.291,15.238,19.771],[-7.409,-12.719,10.231,9.855]],
    pads:[[-3.792,1.353,.96,5.011],[-1.751,5.833,2.172,.736]],
    plan({area}){
      for(let i=0;i<9;i++)area(-4.44-.336*i,3.679+.609*i,.565,.513,.314,0xbdb3a1,surface.stone,.013)
    }
  })
})

// The existing back walk at 231 terminates inside this white canopy.
const walkEnd=parcel(354,{
  turns:.123/turn,type:'shed',height:3.418,roofColor:0x936e55,open:true,
  ...yard({
    sheds:[[1.598,1.237,6.089,6.523,2.318,1.101,0,
      {skin:finish.siding,cover:finish.shingle,wall:0xe6dfd0,roof:0x936e55,entry:[-1.601,white,false,.048,2.037]}],
      [10.795,-.346,3.899,4.899,2.027,1.108,.058,
        {shape:'gambrel',wall:0xe9e9e1,roof:0x878986,bays:[[.049,2.378,1.822,white]]}]],
    carports:[[-2.998,1.163,3.264,5.769,2.156,0,0xf1f3ec,.152]],
    pads:[[-2.961,1.307,3.348,5.901],[-1.485,4.761,3.943,1.282]],
    lawns:[[-.156,1.972,12.642,13.737],[10.606,-.557,7.963,8.928]],
    fences:[[1.634,-5.133,29.407,1.716,.009,0x665344]],
    plan({tree}){tree(-10.731,-.832,6.479,0,.943)}
  })
})

export const firstYards=[silverHip,silverGarage,greenDoors,walkEnd]
