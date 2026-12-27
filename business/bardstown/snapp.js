import {shift,turn,white,concrete,iron} from '../kit.js'
import {finish} from '../village/finishes.js'
import {home,garage,sash,door,stoop,windowBay} from './architecture.js'

// The wide roll-up faces the narrow drive, parallel to the brick bungalow.
// The next drive serves the blue house and runs to the east of the bungalow.
const laneGarage=garage(154,{
  shape:'side',wall:0xe4e4de,roof:0xdadbd6,eave:2.826,rise:1.612,
  bays:[[-1.925,6.948,2.307,0xe8e6dd]],entry:[2.913,white],
  plan({area,walk}){
    walk(.077,9.749,12.386,5.841)
    area(-3.607,23.652,4.942,23.689,-.009,0x8a847a)
    walk(-3.522,36.94,4.799,3.289)
  }
})

const brick=0x9e6147
const bungalow=home(155,{
  // The original rectangle is skewed six degrees relative to the two drives.
  turns:-.109/turn,outline:[0,0,9.34,17.31],skin:'brick',blend:true,metal:true,
  wall:'#9d5e48',roof:'#994f45',trim:'#eee4d2',door:'#ece5d5',infill:false,
  blocks:[[0,-.257,8.946,12.605,3.684,3.915,'gable'],[0,-7.19,8.99,2.75,3.374,1.134,'hip']],
  windows:[sash(0,6.047,1.761,1.606,4.826,2,'grid'),
    sash(-2.75,6.047,.982,1.743,1.478),sash(.897,6.047,1.029,1.752,1.477),
    sash(3.439,6.047,1.065,1.751,1.478),
    ...[-1,1].flatMap(s=>[-4.782,-1.02,2.893].map((z,i)=>
      sash(s*4.475,z,i===1?1.539:.936,1.432,1.736,i===1?2:1,'grid',s)))],
  doors:[door(-.549,6.047,.961,'storm',1.075,2.247)],
  porches:[stoop(0,6.047,9.274,2.538,.963,3.445,1.221,'hip',0)],
  dormers:[...[-1,1].flatMap(s=>[-3.911,2.121].map(z=>
    [s*3.432,z,2.102,2.669,4.639,1.535,.867,'grid',1,s]))],
  chimneys:[[-3.721,4.068,.598,.982,7.142]],
  shrubs:[[-2.199,9.045,.789,1.041],[1.685,9.079,.846,.92]],
  walk:[[-.459,9.76,1.473],[-.356,11.06,1.48],[-.328,14.71,1.448]],
  extra:{
    plan({walk}){walk(-3.682,10.576,5.839,1.028)},
    collide(solid){
      for(const s of [-1,1])solid(s*2.846-.266,8.43,3.32,.395)
    },
    draw(m,b,near){
      m.place(b)
      if(near){
        for(const x of [-4.369,4.369,-1.632,.632]){
          m.box(x,1.702,8.422,.635,.107,.657,0xe4d4b9,concrete)
          m.box(x,3.065,8.422,.655,.151,.665,white)
        }
        for(const s of [-1,1])for(let i=0;i<3;i++){
          m.box(-.56+s*1.016,.041,8.935+i*.494,.334,1.23-.293*i,.51,brick,finish.pier)
          m.box(-.56+s*1.016,1.261-i*.293,8.935+i*.494,.383,.084,.524,0xceba9f)
        }
        return
      }
      m.box(0,-.037,-.213,8.977,.761,12.734,0xe6d9c2,concrete)
      m.box(0,-.051,7.306,9.307,.828,2.61,0xe9dcc7,concrete)
      for(const [x,w] of [[-3.005,3.145],[2.496,4.078]]){
        m.box(x,.709,8.399,w,.92,.368,brick,finish.brick)
        m.box(x,1.615,8.399,w+.04,.085,.472,0xd9c9ad,concrete)
      }
      for(const x of [-4.369,4.369,-1.632,.632]){
        const big=Math.abs(x)>4
        m.box(x,.718,8.422,.558,big?2.532:1.039,.583,brick,finish.pier)
        if(!big)m.box(x,1.733,8.422,.199,1.563,.204,white)
      }
    }
  }
})

// The flat-roofed parts of the house wrap three sides of the older hip.
// A chamfered window bay projects from the east wall, beside the porch.
const blue=home(156,{
  wall:'#91a2af',trim:'#edece5',roof:'#54585d',door:'#eae8dc',infill:false,
  blocks:[[1.224,.334,13.095,14.795,3.098,1.682,'hip'],
    [-.05,-5.267,15.395,3.614,3.044,.087,'flat'],
    [-4.086,3.52,3.723,8.449,3.126,.086,'flat']],
  windows:[sash(-4.103,7.747,2.934,1.725,.919,3,'grid'),
    sash(.911,7.734,2.343,1.664,.965,2,'grid'),sash(6.538,7.733,1.878,1.699,.968,2,'grid'),
    sash(-5.329,-2.248,1.423,1.039,1.596,2,'plain',-1),sash(7.775,-3.346,2.032,1.286,1.139,2,'grid',1)],
  doors:[door(-1.424,7.736,.336,'glass'),door(4.028,7.734,.354,'panel')],
  porches:[stoop(2.764,7.74,10.124,1.882,.342,3.161,.076,'flat',4,'iron')],
  shrubs:[[.238,10.047,.711,.976],[3.335,10.174,.555,.825],[6.815,10.139,.744,.859]],
  drive:[[-11.442,-17.927,3.074],[-11.398,9.776,3.048],[-11.493,16.492,3.29]],
  walk:[[-1.324,9.857],[-2.047,10.603],[-3.917,11.054],[-11.013,10.949]],
  extra:{
    collide(solid){solid(8.171,3.861,.86,2.945);solid(5.125,9.469,5.227,.265)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-2.113,2.938,-3.359,.741,2.157,.833,0x854638,finish.pier)
        m.box(-2.113,5.078,-3.359,.814,.114,.953,iron)
        m.box(5.125,.302,9.469,5.227,.867,.265,0x887965,finish.ashlar)
        m.box(5.125,1.161,9.469,5.279,.117,.32,0xd0c29f)
        for(const x of [-2.138,1.13,4.398,7.666])for(const d of [-.122,.122])
          m.box(x+d,.327,9.526,.051,2.799,.095,white)
        const f=shift(b,7.721,3.861,turn)
        m.place(f)
        m.box(0,.013,.414,2.171,2.898,.816,white,finish.siding)
        windowBay(m,0,.819,1.843,.832,1.799,2)
        for(const s of [-1,1]){
          m.place(shift(f,1.203*s,.352,s*.65))
          m.box(0,.032,0,1.036,2.856,.236,white)
          windowBay(m,0,.119,.766,.811,1.789)
        }
      }else{
        m.box(-4.102,.947,7.801,3.074,.062,.177,white)
        for(const x of [-2.138,1.13,4.398,7.666]){
          for(let i=0;i<10;i++)m.box(x+(i%2?.067:-.067),.532+i*.248,9.566,.105,.129,.05,white)
        }
      }
    }
  }
})
export const snapp=[laneGarage,bungalow,blue]
