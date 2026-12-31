import {shift,turn,white,concrete,iron,metal} from '../kit.js'
import {finish} from '../village/finishes.js'
import {home,garage,sash,door,stoop,windowBay,shedWing} from './architecture.js'

// The wide roll-up faces the narrow drive, parallel to the brick bungalow.
// The next drive serves the blue house and runs to the east of the bungalow.
const laneGarage=garage(154,{
  // The ridge runs across the front third. The back half is almost flat.
  shape:'side',wall:0xe4e4de,roof:0xdadbd6,eave:2.774,rise:1.542,
  outline:[.726,.366,12.266,13.852],section:[.726,2.695,12.266,9.194],
  bays:[[-1.199,6.948,2.307,0xe8e6dd]],entry:[3.639,white],
  extra(m,b,near){
    if(near)return
    m.place(b)
    shedWing(m,[.726,-4.201,12.246,4.719],2.532,3.01,0xe4e4de,0xd2d3d3,{skin:metal,cover:metal})
  },
  plan({area,walk}){
    walk(.077,9.749,12.386,5.841)
    area(-3.607,23.652,4.942,23.689,-.009,0x8a847a)
    walk(-3.522,36.94,4.799,3.289)
  }
})

const brick=0x9e6147
const bungalow=home(155,{
  // Keep the survey anchor for routing. The metal ridge runs on the
  // garage alignment, 1.3 m to the right of the old rectangle's center.
  turns:-.118/turn,outline:[1.291,.542,9.452,17.601],skin:'brick',blend:true,metal:true,
  wall:'#9d5e48',roof:'#994f45',trim:'#eee4d2',door:'#ece5d5',infill:false,
  blocks:[[1.294,.537,9.264,11.984,3.119,3.992,'gable'],[1.286,-6.746,9.197,2.855,2.924,.984,'hip']],
  windows:[sash(1.294,6.535,1.714,1.55,4.454,2,'grid'),sash(1.294,-5.463,1.026,1.39,4.513,1,'grid',2),
    sash(-1.456,6.535,.982,1.569,1.329),sash(2.191,6.535,1.029,1.573,1.329),
    sash(4.733,6.535,1.065,1.583,1.329),
    ...[-1,1].flatMap(s=>[-4.012,-.351,3.112].map((z,i)=>
      sash(1.294+s*4.638,z,i===1?1.539:.936,1.439,1.284,i===1?2:1,'grid',s))),
    ...[-1.117,3.913].map(x=>sash(x,-8.182,2.623,1.296,1.174,3,'plain',2))],
  doors:[door(.745,6.536,.856,'storm',1.075,2.143),door(1.518,-8.182,.477,'glass',1.003,2.074,2)],
  porches:[stoop(1.294,6.533,9.274,2.657,.858,2.93,.965,'hip',0),
    stoop(1.518,-8.182,1.199,.688,.477,0,0,'none',0,'open',2)],
  // The chimney crowds the front dormer on the drive side.
  dormers:[...[-1,1].flatMap(s=>[-2.687,s<0?2.468:3.269].map(z=>
    [1.294+s*3.731,z,1.965,2.929,4.413,1.433,.744,'grid',1,s]))],
  chimneys:[[-2.72,3.864,.706,1.164,7.514]],
  shrubs:[[-.905,9.687,.789,1.041],[2.979,9.691,.846,.92]],
  walk:[[.745,10.318,1.473],[.741,11.521,1.48],[.668,14.71,1.448]],
  extra:{
    plan({walk}){walk(-2.858,11.231,7.419,1.028)},
    collide(solid){
      solid(-1.728,9.029,3.422,.508)
      solid(3.892,9.029,4.259,.508)
    },
    draw(m,b,near){
      m.place(b)
      const posts=[-3.075,5.663,-.338,1.926]
      if(near){
        for(const x of posts){
          m.box(x,1.571,9.022,.635,.107,.657,0xe4d4b9,concrete)
          m.box(x,2.613,9.022,.655,.151,.665,white)
        }
        for(const s of [-1,1])for(let i=0;i<3;i++){
          m.box(.745+s*1.016,.041,9.529+i*.475,.334,1.119-.291*i,.487,brick,finish.pier)
          m.box(.745+s*1.016,1.149-i*.291,9.529+i*.475,.383,.084,.497,0xceba9f)
        }
        return
      }
      m.box(1.294,-.037,.522,9.305,.708,12.101,0xe6d9c2,concrete)
      m.box(1.294,-.051,7.852,9.307,.743,2.714,0xe9dcc7,concrete)
      for(const [x,w] of [[-1.711,3.145],[3.79,4.078]]){
        m.box(x,.676,8.999,w,.795,.368,brick,finish.brick)
        m.box(x,1.463,8.999,w+.04,.085,.472,0xd9c9ad,concrete)
      }
      for(const x of posts){
        const big=Math.abs(x-1.294)>4
        m.box(x,.703,9.022,.558,big?2.057:.941,.583,brick,finish.pier)
        if(!big)m.box(x,1.621,9.022,.199,1.046,.204,white)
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
