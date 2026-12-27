import {white,turn,shift,rectangle,panel,shedRoof,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {home,hall,sash,door,stoop,windowBay} from './architecture.js'

// The small roof beside the gravel drive has an enclosed gable to the
// east and a lower, open lean-to running the entire length of its west wall.
const enclosed=[-1.754,-1.303,4.194,7.28]
const posts=[-4.827,-2.478,-.128,2.221]
const yard=parcel(236,{
  type:'shed',height:2.93,roofColor:0x969698,open:true,
  footprints:[enclosed,[1.845,-1.303,3.004,7.28]],
  plan({area}){
    area(1.852,-1.302,3.02,7.289,0,0xaaa18f,surface.stone,.004)
  },
  collide(solid,post){
    solid(...enclosed)
    for(const z of posts)post(3.222,z,.071)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,...enclosed,2.179,.598,{wall:0xe3e2dc,roof:0x969698,skin:finish.siding,cover:finish.shingle})
      m.place(shift(b,.261,-1.303,turn))
      shedRoof(m,-3.782,3.782,3.215,0,2.021,2.277,finish.shingle,0x78797e,white)
      m.place(b)
      m.box(3.222,1.828,-1.303,.112,.143,7.254,white)
      for(const z of posts)m.box(3.222,.004,z,.096,1.842,.098,white)
      m.box(-1.758,.046,2.362,3.048,1.992,.084,white)
      panel(m,-1.758,.071,2.409,2.882,1.928,58,0xd7d8d5)
    }else{
      m.box(-2.109,2.701,-1.127,.336,.182,.359,0x57595b)
      for(const z of posts)m.box(3.222,.01,z,.149,.157,.161,0xb8b4aa)
      m.place(shift(b,-3.851,-.983,-turn))
      windowBay(m,0,0,.727,1.036,.693)
      m.place(b)
    }
  }
})

// The two back rooms share a shallow roof, with a longer projection
// beside the gravel drive. Both terminate under the main ridge slope.
const rooms=[[-2.365,-5.393,5.12,3.536],[2.36,-4.967,4.33,2.684]]
const gardenShed=[4.602,-19.756,3.756,6.756]
function backRoof(m){
  const height=z=>3.25+(z+2.44)*.134
  for(const [x,z,w,d] of rooms){
    const end=z-d/2,eave=height(end)-.061
    m.box(x,-.036,z,w,eave+.036,d,0xe9e8e1,finish.siding)
    for(const s of [-1,1]){
      if(x>0&&s<0)continue
      const front=x<0&&s>0?-6.309:-2.44
      const u=x+s*w/2,lo=s>0?front:end,hi=s>0?end:front
      m.face([u,eave,lo],[u,eave,hi],
        [u,height(hi)-.058,hi],[u,height(lo)-.058,lo],finish.siding,0xebeae4)
    }
  }
  shedRoof(m,-5.12,.32,-2.44,-7.37,height(-2.44),height(-7.37),finish.shingle,0x939598,white)
  shedRoof(m,.32,4.736,-2.44,-6.509,height(-2.44),height(-6.509),finish.shingle,0x939598,white)
}

const house=home(237,{
  skin:'siding',wall:'#f0efe9',roof:'#606369',trim:'#f5f3eb',door:'#555c5b',infill:false,
  blocks:[[-.195,.325,9.48,7.9,2.493,2.08,'side']],
  doors:[door(.758,4.275,.222,'storm',1.032,2.043),door(-.731,-7.161,.168,'glass',.98,2.05,2),
    door(-4.925,-6.094,.11,'plain',.927,2.035,-1)],
  windows:[sash(-3.262,4.275,1.82,1.286,.822,2),sash(-1.057,4.275,.942,1.286,.822),
    sash(3.006,4.275,1.635,1.286,.822,2),sash(4.545,1.563,1.015,1.064,1.018,1,'plain',1),
    sash(4.525,-5.123,.876,.873,1.185,1,'plain',1),sash(-4.935,.707,.945,1.14,.956,1,'plain',-1),
    sash(-3.388,-7.161,1.208,1.143,1.02,1,'blind',2),sash(2.385,-6.309,1.094,.914,1.128,1,'plain',2)],
  downspouts:[[-4.8,4.275,2.462],[4.409,4.275,2.462],[-4.799,-7.161,2.57,2]],
  porches:[stoop(.758,4.275,2.004,.881,.222,2.389,.154,'shed',0)],
  walk:[[.758,5.145,.942],[.835,11.61,.942]],
  drive:[[-9.456,-15.133,6.072],[-9.348,-7.19,5.592],[-10.235,-3.16,3.713],
    [-10.79,2.42,3.606],[-11.345,8.14,4.225],[-11.174,12.743,5.067]],paving:'gravel',
  extra:{
    plan({patch,walk}){
      // Erase the coarse surface mask at the drive and the shed corners.
      patch([[-16.516,12.28],[-3.63,11.345],[-3.63,-11.672],[-16.516,-11.672]],-.019,0x77854a,surface.grass)
      patch([[1.62,-15.63],[8.35,-15.63],[8.35,-24.63],[1.62,-24.63]],-.019,0x77854a,surface.grass)
      walk(-2.451,-7.502,5.398,.899)
      walk(-6.17,-6.094,2.69,.919)
      patch([[-.445,-7.863],[.413,-7.863],[2.871,-15.713],[2.024,-15.713]],.015,0xbeb6a9,surface.stone)
      walk(3.537,-15.944,3.157,.921)
    },
    collide(solid){
      for(const part of rooms)solid(...part)
      solid(...gardenShed)
      solid(5.247,.803,.79,.786)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        backRoof(m)
        hall(m,b,...gardenShed,2.035,.878,{wall:0xe9e9e0,roof:0x7c8083,skin:finish.siding,cover:finish.shingle})
        m.place(b)
        m.box(4.598,.042,-16.344,1.965,1.856,.09,white)
        for(const x of [4.132,5.064])panel(m,x,.079,-16.293,.891,1.773,finish.door,0xcaccc4)
      }else{
        vent(m,5.247,.004,.803,.724,.718,.681)
        for(const x of [-3.437,-1.859,.495,2.316,3.856])
          m.box(x,4.202,-.432,.314,.275,.277,0x595c60)
        m.place(shift(b,6.48,-19.756,turn))
        for(const x of [-1.849,0,1.849])windowBay(m,x,0,.784,1.192,.534)
        m.place(b)
      }
    }
  }
})
for(const part of [...rooms,gardenShed])house.revision.outlines.push(rectangle(house,...part))

export const meadowviewYard=[yard,house]
