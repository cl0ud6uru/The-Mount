import {turn,white} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,sash,door,stoop} from './architecture.js'
import {parcel} from './survey.js'
import {yard} from './yards.js'

// At the south bend a separate building has a shallow slope along its
// back wall. Its front bay faces the cross drive behind the brick house.
const tanGarage=home(309,{
  turns:.013/turn,type:'garage',wall:'#e6e1d8',roof:'#9d7e5c',trim:'#f2eee2',garage:'#dddbd2',infill:false,
  blocks:[[.359,.055,7.886,7.509,2.443,1.277,'gable','brick','#985e44','siding','#e5dfd2'],
    [.358,-4.239,7.648,2.302,2.088,0,'flat']],
  sides:['siding','#e4ded4'],
  garages:[[.673,3.81,4.568,2.11,'panel']],
  doors:[door(-2.584,3.81,.04,'wood',.989,2.049)],
  windows:[sash(4.302,.531,1.261,1.016,1.092,1,'plain',1),
    sash(-3.584,-.892,1.158,1.02,1.083,1,'plain',-1),sash(2.466,-5.393,1.264,.846,1.051,1,'plain',2)],
  chimneys:[[1.594,-3.303,.633,.591,4.068]],
  extra:yard({leanTos:[[.358,-4.239,7.648,2.302,2.088,.517,2*turn,0xa18567,0xe4ded4]],
    pads:[[.155,6.668,8.883,5.808]],lawns:[[.214,.335,13.217,19.114]]})
})

const lowGable=home(310,{
  turns:-.04/turn,skin:'brick',wall:'#9b6042',trim:'#f5efe0',roof:'#9f805f',door:'#eee8dd',infill:false,
  blocks:[[.681,-1.512,13.867,8.789,2.837,1.476,'side']],
  doors:[door(2.514,2.883,.356),door(-1.228,-5.907,.311,'glass',1.245,2.154,2)],
  windows:[sash(-3.829,2.883,2.346,1.364,.967,2),sash(-.551,2.883,1.051,1.38,.946),
    sash(5.669,2.883,1.877,1.361,.971,2),sash(-6.253,-.454,1.075,1.262,1.034,1,'plain',-1),
    sash(7.615,-2.914,1.194,1.208,1.096,1,'plain',1),sash(-4.532,-5.908,1.191,1.116,1.164,1,'plain',2),
    sash(1.352,-5.908,1.152,1.072,1.264,1,'plain',2),sash(5.503,-5.908,1.176,1.238,1.091,1,'grid',2)],
  porches:[stoop(2.514,2.883,3.356,2.191,.356,2.745,.892,'gable',2),
    stoop(-1.231,-5.907,1.911,1.025,.311,0,0,'none',0,'open',2)],
  drive:[[-8.192,-10.933,3.876],[-8.564,-7.247,3.356],[-8.653,4.614,2.926],
    [-8.694,11.588,2.958],[-8.72,14.288,3.325]],
  walk:[[-7.694,6.142,.932],[2.481,6.145,.945],[2.508,4.911,.952]],
  extra:yard({units:[[5.323,-6.726]],pads:[[-4.765,-8.119,7.62,3.824,0,0xaca497,.014],[.919,-6.89,4.563,2.039]],
    lawns:[[-2.178,-.091,17.866,25.573]]})
})

// The crown covers much of this roof. The two opposing planes extend
// past the original outline to the east of the covered patio.
const darkShop=parcel(311,{
  turns:-.012/turn,type:'garage',height:4.057,roofColor:0x414248,open:true,
  ...yard({
    sheds:[[1.814,-.64,7.706,8.659,2.464,1.593,0,{wall:0xd6d0bb,roof:0x414248,skin:finish.siding,cover:finish.shingle,
      bays:[[.169,4.693,2.186,0x625e57]],entry:[-3.002,0xe4e1d8,false,.041,2.068],
      sideWindows:[[-1,-1.431,1.015,.982,1.002],[1,1.189,1.015,.982,1.002]]}],
      [4.337,-7.195,2.773,2.449,1.771,.512,.108,{shape:'side',wall:0xcdc9c2,roof:0xb2b3ad,
        entry:[-.017,white,false,.031,1.623]}]],
    pads:[[1.763,5.233,7.314,3.199,0,0x8f8676,.015,surface.gravel]],
    lawns:[[.673,-.32,12.428,16.978]]
  })
})

const plumRoof=home(312,{
  turns:-.012/turn,skin:'brick',wall:'#ab7050',roof:'#65434c',metal:true,trim:'#eee9dd',shutter:'#48383b',infill:false,
  blocks:[[-.417,.991,13.857,8.657,2.877,1.406,'side']],
  doors:[door(2.696,5.32,.398,'storm'),door(-.653,-3.338,.312,'wood',1.039,2.115,2)],
  porches:[stoop(2.691,5.32,3.345,1.613,.398,2.693,.852,'gable',2,'rail'),
    stoop(-.653,-3.338,1.794,1.074,.312,0,0,'none',0,'open',2)],
  windows:[sash(-5.044,5.32,1.113,1.391,.927),sash(-1.389,5.32,2.181,1.376,.938,2),
    sash(5.081,5.32,1.071,1.383,.944),sash(-7.346,1.971,1.032,1.236,1.043,1,'blind',-1),
    sash(6.512,.557,1.136,1.111,1.19,1,'plain',1),sash(-5.056,-3.339,1.178,1.297,1.063,1,'plain',2),
    sash(2.293,-3.339,1.511,1.14,1.122,2,'plain',2),sash(4.894,-3.339,1.029,1.223,1.078,1,'blind',2)],
  drive:[[10.267,6.115,3.394],[10.458,14.691,3.437],[10.604,18.979,4.273]],
  walk:[[2.689,6.738,1.012],[2.694,7.876,1.017],[9.219,7.866,1.015]],
  extra:yard({units:[[-5.867,-4.17]],lawns:[[3.418,10.131,18.754,15.309]]})
})

const whiteMetal=home(313,{
  turns:.016/turn,skin:'brick',wall:'#ad6c4b',roof:'#e6e8e4',trim:'#f6f4ed',metal:true,door:'#eee9dd',infill:false,
  blocks:[[-.93,.556,14.145,8.526,3.068,1.403,'side']],
  doors:[door(1.096,4.819,.546),door(4.519,-3.707,.221,'storm',1.092,2.134,2)],
  porches:[stoop(1.09,4.819,2.186,1.159,.546,0,0,'none',0,'rail'),
    stoop(4.516,-3.707,2.124,1.228,.221,0,0,'none',0,'open',2)],
  windows:[sash(-5.896,4.819,1.139,1.312,1.079),sash(-2.566,4.819,1.156,1.312,1.079),
    sash(3.974,4.819,2.126,1.356,1.044,2,'grid'),sash(-8.003,2.012,1.101,1.275,1.147,1,'grid',-1),
    sash(-5.509,-3.708,1.106,1.202,1.176,1,'plain',2),sash(-2.282,-3.708,1.126,1.211,1.168,1,'plain',2),
    sash(.95,-3.708,1.661,1.192,1.180,2,'plain',2)],
  drive:[[8.159,5.163,3.062],[8.148,14.579,3.141],[8.182,18.157,3.653]],
  walk:[[1.087,6.231,1.188],[1.094,7.08,1.01],[6.862,7.112,1.029]],
  extra:yard({pads:[[4.567,-4.658,3.916,1.99]],units:[[1.069,-4.496]],
    fences:[[-.663,-8.192,8.886,1.533,turn,0x795a48]],lawns:[[.73,9.527,20.72,15.079]]})
})

export const georgiaBend=[tanGarage,lowGable,darkShop,plumRoof,whiteMetal]
