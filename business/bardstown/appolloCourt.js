import {turn,white} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,garage,door,sash,stoop} from './architecture.js'
import {yard} from './yards.js'

// The house behind the white garage faces across the end of the gravel
// lane behind 246. A short run of stepping stones connects the two.
const laneHouse=home(340,{
  turns:.099/turn,skin:'brick',wall:'#ad684a',trim:'#ece9e1',roof:'#948675',door:'#ebe8da',infill:false,
  blocks:[[-.313,-1.159,8.701,13.728,2.868,1.415,'gable']],
  doors:[door(-4.664,.384,.53,'storm',1.068,2.082,-1),door(2.792,5.705,.689,'glass',1.001,2.084)],
  porches:[stoop(-4.664,.454,3.616,1.997,.53,2.683,.902,'hip',2,'rail',-1),
    stoop(2.791,5.705,1.672,1.025,.689,0,0,'none',0,'rail')],
  windows:[sash(-4.664,-6.303,1.173,1.295,1.112,1,'grid',-1),
    sash(-4.664,-3.419,1.152,1.32,1.092,1,'grid',-1),sash(-4.664,3.691,1.781,1.312,1.097,2,'grid',-1),
    sash(4.038,-5.128,1.23,1.212,1.169,1,'plain',1),sash(4.038,-.721,1.72,1.073,1.336,2,'grid',1),
    sash(4.038,3.78,1.091,1.154,1.227,1,'plain',1),sash(.973,-8.023,1.045,1.14,1.276,1,'plain',2)],
  paving:'gravel',drive:[[-9.483,10.296,5.612],[-9.607,13.579,5.326],[-9.502,16.389,4.844],
    [-8.871,20.322,3.849],[-8.304,22.37,2.862]],
  extra:yard({
    units:[[4.971,-2.15]],lawns:[[-.888,-.293,20.794,19.728]],
    fences:[[4.237,10.019,19.321,1.773,-.073,0x756759]],
    plan({area,tree}){
      for(let i=0;i<12;i++)area(-7.168-.079*i,.49+i*.822,.528,.398,.061,0xc8beae,surface.stone,.013)
      tree(-.971,-11.599,10.285,0,1.165)
      tree(8.921,-5.265,11.519,0,1.217)
    }
  })
})

const laneGarage=garage(341,{
  turns:.023/turn,type:'garage',shape:'gable',outline:[-.663,-1.021,6.443,7.838],
  skin:finish.siding,cover:finish.shingle,wall:0xe8e9e2,roof:0x80858a,eave:2.637,rise:1.063,
  bays:[[-.724,4.836,2.254,white]],
  plan({area,turf}){
    turf(.069,-.642,9.413,12.511)
    area(-1.275,5.627,6.935,5.722,-.071,0xa59b88,surface.old,.009)
  }
})

const smallHip=home(342,{
  turns:.113/turn,skin:'brick',wall:'#ad6c51',trim:'#f4f3ee',roof:'#858789',door:'#725443',infill:false,
  blocks:[[-.774,-1.375,13.27,8.694,2.84,1.456,'side']],
  doors:[door(1.991,2.972,.203),door(-.762,-5.722,.219,'storm',1.068,2.134,2)],
  porches:[stoop(1.986,2.972,3.561,2.014,.203,2.593,1.002,'hip',2),
    stoop(-.762,-5.722,1.732,.868,.219,0,0,'none',0,'open',2)],
  windows:[sash(-5.374,2.972,1.314,1.318,.994),sash(-2.423,2.972,1.227,1.278,1.046),
    sash(4.442,2.972,1.207,1.323,1.004),sash(-5.079,-5.722,1.187,1.12,1.149,1,'plain',2),
    sash(3.146,-5.722,2.273,1.246,1.078,2,'grid',2)],
  paving:'asphalt',drive:[[8.405,-12.768,2.991],[8.423,-8.638,3.028],[8.093,-4.77,3.63],
    [8.123,3.673,3.267],[8.295,11.87,3.056],[8.363,16.084,4.121]],
  walk:[[8.161,5.816,1.024],[2.02,5.854,.989],[1.997,4.899,.994]],
  extra:yard({lawns:[[-.428,.128,20.982,22.871]],
    units:[[-8.298,-3.037]],pads:[[2.503,-7.391,7.491,1.137],[-.762,-6.54,1.153,1.097]],
    fences:[[10.012,-7.647,15.117,1.083,turn+.014,0x6c5943]],
    plan({tree}){tree(-.491,11.659,6.931,0,.896)}})
})

// This house and the open bay at 339 share an L-shaped parking apron.
const stoneCorner=home(343,{
  turns:.035/turn,skin:'stone',wall:'#c0b49f',trim:'#f7f4e8',roof:'#747b81',shutter:'#525760',door:'#ecece5',infill:false,
  blocks:[[-.71,-1.37,12.141,8.01,3.148,1.422,'hip'],[-3.918,1.831,5.341,3.311,3.115,.876,'hip']],
  doors:[door(.771,2.635,.432),door(5.361,-1.527,.376,'storm',1.043,2.129,1)],
  porches:[stoop(.768,2.635,1.729,.867,.432,2.669,.253,'shed',2),
    stoop(5.361,-1.526,1.691,.741,.376,0,0,'none',0,'open',1)],
  windows:[sash(-4.049,3.487,2.611,1.421,1.031,3,'grid'),sash(-.361,2.635,.637,1.355,1.102),
    sash(3.27,2.635,2.012,1.43,1.021,2,'shutters'),sash(-6.781,-3.223,1.045,1.303,1.111,1,'plain',-1),
    sash(-5.398,-5.375,1.137,1.278,1.132,1,'plain',2),sash(-.767,-5.375,1.03,1.145,1.28,1,'plain',2),
    sash(3.629,-5.375,1.141,1.27,1.134,1,'plain',2)],
  paving:'gravel',drive:[[8.21,-14.787,5.623],[8.633,-10.614,5.733],[8.577,-5.719,4.529],
    [8.366,.792,3.444],[8.421,13.461,3.092],[8.47,17.679,4.479]],
  drive2:[[5.585,-12.883,7.279],[8.644,-12.698,7.498],[11.978,-12.844,6.706],[16.916,-13.337,5.878]],
  walk:[[7.789,-1.539,1.009],[5.97,-1.534,1.017]],
  extra:yard({
    units:[[-7.61,-3.568]],lawns:[[1.482,1.708,21.962,22.643],[13.662,-7.796,8.193,15.586]],
    pads:[[.785,3.871,1.751,.809]],plan({tree}){tree(-2.477,11.034,4.139,0,.676)}
  })
})

export const appolloCourt=[laneHouse,laneGarage,smallHip,stoneCorner]
