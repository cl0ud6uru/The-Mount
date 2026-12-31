import {turn,white,iron,shift,gable} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {home,door,sash,stoop,windowBay} from './architecture.js'
import {yard} from './yards.js'

// Keep the narrow lane past the two front doors open all the way to
// the freestanding garage. The sunroom and red deck face the back yard.
const twinBays=home(333,{
  turns:.058/turn,skin:'brick',wall:'#af684d',roof:'#847263',trim:'#fbf9f2',door:'#566574',infill:false,
  blocks:[[.828,.041,21.151,9.783,2.824,1.522,'side'],
    [1.347,-6.325,4.837,4.282,2.671,.907,'gable','siding','#e3e3db']],
  garages:[[-7.616,4.933,3.279,2.275],[-3.739,4.933,3.244,2.271]],
  doors:[door(1.654,4.933,.237),door(-3.61,-4.851,.623,'glass',1.711,2.096,2),
    door(-9.748,-2.986,.209,'storm',1.029,2.093,-1)],
  porches:[stoop(.631,4.933,5.647,2.912,.237,2.566,1.026,'gable',3),
    stoop(-9.748,-2.986,1.587,.723,.209,0,0,'none',0,'open',-1)],
  windows:[sash(-.971,4.933,1.079,1.336,1.088),sash(2.949,4.933,.877,1.329,1.096),
    sash(5.541,4.933,1.162,1.314,1.14),sash(9.464,4.933,1.817,1.34,1.098,2,'grid'),
    sash(11.404,2.658,1.112,1.225,1.159,1,'plain',1),sash(11.404,-1.833,1.11,1.23,1.152,1,'plain',1),
    sash(9.339,-4.851,1.113,1.057,1.372,1,'plain',2),sash(6.138,-4.851,1.097,1.044,1.38,1,'plain',2),
    sash(1.333,-8.466,4.204,1.487,.913,5,'grid',2),sash(3.766,-6.632,2.964,1.477,.926,3,'grid',1),
    sash(-1.072,-6.638,2.794,1.477,.925,3,'grid',-1),sash(-6.031,-4.851,1.826,1.338,1.061,2,'plain',2)],
  drive:[[-5.931,4.911,7.569],[-5.724,13.843,8.804],[-5.393,16.926,10.452]],
  drive2:[[-12.519,-7.027,5.342],[-12.317,-3.011,4.607],[-11.977,4.167,5.209],
    [-11.692,12.017,5.184],[-11.293,16.82,4.883]],
  walk:[[-4.042,8.364,1.172],[1.654,8.41,1.175],[1.654,7.649,1.181]],
  shrubs:[[4.526,5.922,.864,.86],[6.493,5.964,.872,.932],[8.441,5.924,.901,.946],[10.42,5.867,.851,.866]],
  extra:yard({
    decks:[[-4.152,-7.654,5.935,5.689,.623,2*turn,0xad5846]],
    carports:[[-4.131,-5.785,5.953,1.982,2.578,2*turn,0xdde1e0]],
    sheds:[[9.386,-15.166,3.374,4.629,1.964,1.033,-.738,
      {shape:'gambrel',skin:finish.siding,cover:finish.shingle,wall:0x784e3e,roof:0x675343,bays:[[0,2.298,1.681,0x684331]]}]],
    lawns:[[-.872,1.809,31.151,24.722]],units:[[6.108,-5.726]],
    plan({tree}){tree(15.283,-1.972,11.062,0,1.216);tree(11.24,9.109,4.759,0,.786)}
  })
})

const store=yard({
  sheds:[[1.536,-6.524,3.546,3.307,2.247,.376,.047,{wall:0xe4e2da,roof:0xf0f1ed}]],
  lawns:[[.433,-1.937,10.31,14.581]],pads:[[1.249,-.213,5.681,9.439,0,0x908a7e,.017]]
})
const garageWalls=[[-1.549,-.315,.168,9.101],[4.047,-.315,.168,9.101],[1.249,-4.782,5.437,.167],
  [-1.126,4.137,.682,.19],[3.736,4.137,.449,.19]]
const backGarage=parcel(334,{
  turns:-.015/turn,type:'garage',height:4.012,roofColor:0x837264,open:true,
  footprints:[[1.249,-.315,5.763,9.101],...store.footprints],plan:store.plan,
  collide(solid,post){
    for(const wall of garageWalls)solid(...wall)
    store.collide(solid,post)
  },
  draw(m,b,near){
    store.draw(m,b,near)
    m.place(b)
    if(near){
      m.box(1.365,.016,4.285,4.211,.021,.135,0xa5a297)
      m.box(1.365,2.744,4.354,.488,.158,.21,iron)
      m.box(1.365,2.719,4.376,.426,.075,.207,white,0,0,true)
      m.box(1.365,2.684,-.657,.365,.283,.727,0x535653,0,0,true)
      m.box(1.365,2.737,1.718,.061,.076,4.178,iron,0,0,true)
      for(const x of [-.801,3.546]){
        m.box(x,2.637,1.362,.069,.331,.087,iron)
        m.box(x,2.637,3.239,.069,.331,.087,iron)
      }
      return
    }
    for(const [x,z,w,d] of garageWalls)m.box(x,-.032,z,w,3.057,d,0xe2e1db,finish.siding)
    for(const x of [-.826,3.556])m.box(x,0,4.266,.109,2.581,.118,white)
    m.box(1.249,2.542,4.138,5.43,.493,.202,white,finish.siding,0,true)
    // A rolled-up door, two tracks and a visible rear wall inside the bay.
    m.box(1.365,2.645,2.739,4.298,.076,2.669,0xb6b5ae,0,0,true)
    for(const x of [-.805,3.537])m.box(x,2.575,2.654,.067,.073,2.838,iron)
    m.box(1.249,2.966,-.315,5.469,.042,9.008,0x968e83,0,0,true)
    gable(m,1.249,-.315,6.227,9.467,3.018,.988,0x837264,0xe2e1db,white,finish.siding,finish.shingle)
    m.place(shift(b,4.131,-2.773,turn))
    windowBay(m,0,0,1.02,1.311,1.04)
    m.place(shift(b,-1.633,.112,-turn))
    windowBay(m,0,0,1.351,1.168,1.192,2)
    m.place(b)
  }
})

const fourPosts=home(335,{
  turns:.102/turn,skin:'brick',wall:'#9e5944',roof:'#606568',trim:'#f5f6ec',door:'#494443',infill:false,
  blocks:[[.482,.606,15.413,8.948,3.475,1.763,'side'],[-.196,-6.061,6.035,5.118,3.434,1.212,'hip','siding','#e0e4de'],
    [-8.528,.353,2.741,5.716,2.96,0,'flat','siding','#dee0d7']],
  doors:[door(.019,5.08,.391),door(-9.899,.174,.329,'storm',1.039,2.129,-1),
    door(-1.475,-8.62,.518,'glass',1.584,2.134,2)],
  porches:[stoop(-.046,5.08,6.951,2.473,.391,3.017,1.115,'gable',4),
    stoop(-9.899,.174,1.896,.899,.329,0,0,'none',0,'open',-1),
    stoop(-1.473,-8.62,2.055,1.139,.518,0,0,'none',0,'rail',2)],
  windows:[sash(-5.601,5.08,1.335,1.514,1.11,1,'shutters'),sash(-1.889,5.08,1.181,1.505,1.119),
    sash(2.071,5.08,1.103,1.498,1.122),sash(5.846,5.08,2.416,1.504,1.11,2,'shutters'),
    sash(-8.573,3.211,1.401,1.269,1.09,2,'grid'),sash(8.189,2.858,1.085,1.28,1.309,1,'plain',1),
    sash(8.189,-1.063,1.083,1.302,1.281,1,'plain',1),sash(5.87,-3.868,1.522,1.318,1.25,2,'grid',2),
    sash(1.351,-8.62,1.548,1.383,1.112,2,'grid',2),sash(-5.075,-3.868,1.263,1.366,1.11,1,'plain',2),
    sash(-9.899,-1.732,1.069,1.229,1.202,1,'grid',-1)],
  paving:'asphalt',drive:[[-12.234,-19.043,5.916],[-12.344,-9.429,5.827],[-12.512,-3.42,5.249],
    [-12.597,5.669,5.134],[-12.363,13.386,4.63],[-12.577,16.231,5.892]],
  walk:[[-10.841,8.656,1.013],[.028,8.673,1.044],[.031,7.362,1.075]],
  shrubs:[[9.164,-2.136,.779,2.372],[9.204,-.355,.772,2.531],[9.183,1.453,.806,2.489],[9.194,3.247,.725,2.373]],
  extra:yard({
    leanTos:[[-8.529,.353,5.727,2.785,2.961,.514,-turn,0x62676b,0xe5e3dd]],
    fences:[[-8.813,-13.697,11.511,1.731,turn-.024,0x6a5b51],[-15.649,-12.771,12.657,1.168,turn,0x685447]],
    lawns:[[-2.57,-2.841,27.26,30.654]],units:[[4.667,-4.777]],
    plan({tree}){
      tree(6.855,-7.537,10.809,0,1.352)
      tree(-7.715,6.414,8.333,0,.788)
      tree(7.876,6.624,9.322,0,.896)
      tree(-5.784,-6.121,10.127,0,.755)
    }
  })
})

// The back landing stands on posts and has an offset stair at the west end.
// Its floor is too low for a player underneath. Keep its projection solid.
function raisedLanding(grounds){
  const base=yard(grounds),height=1.667,wood=0x9d6242
  const landings=[[.491,-6.817,11.134,3.224],[-6.686,-7.717,3.22,3.28]]
  return {...base,
    collide(solid,post){
      base.collide(solid,post)
      for(const p of landings)solid(...p)
      solid(-9.566,-7.71,2.54,1.274)
    },
    draw(m,b,near){
      base.draw(m,b,near)
      m.place(b)
      if(!near){
        for(const [x,z,w,d] of landings)m.box(x,height-.186,z,w,.186,d,wood,72,72,true)
        for(const x of [-8.19,-5.181,-2.568,.198,2.911,5.949])
          for(const s of [-1,1])m.box(x,0,x<-5?-7.717+s*1.513:-6.817+s*1.492,.166,height-.172,.165,wood)
        for(let j=1;j<=9;j++)m.box(-8.296-(j-.5)*.28,height*(1-j/10)-.166,-7.71,.28,.166,1.247,wood,72,72)
      }
      function guard(x,z,len,a=0,drop=0){
        const f=shift(b,x,z,a),count=Math.ceil(len/(near?.159:1.533))
        m.place(f)
        const y=t=>height-t*drop
        if(!near){
          for(const h of [.146,.938]){
            const p=(s,t)=>[len*(s-.5),y(s)+h,t]
            m.face(p(0,-.049),p(0,.049),p(1,.049),p(1,-.049),0,wood)
            for(const s of [-.049,.049]){
              const [l,r]=[p(0,s),p(1,s)]
              m.face(l,r,[r[0],r[1]-.077,s],[l[0],l[1]-.077,s],0,wood)
            }
          }
        }
        const size=near?.031:.098
        for(let j=near?1:0;j<=count-(near?1:0);j++){
          const t=j/count
          m.box(len*(t-.5),y(t)+(near?.135:-.063),0,size,near?.738:1.047,size,near?iron:wood)
        }
      }
      guard(.515,-8.365,10.97)
      guard(6,-7.447,1.845,turn)
      guard(-6.663,-9.294,3.16)
      guard(-7.465,-6.138,1.556)
      guard(-5.133,-8.831,.818,turn)
      for(const side of [-1,1]){
        guard(-8.236,-7.714+side*1.099,.937,turn)
        guard(-9.538,-7.71+side*.598,2.603,2*turn,height)
      }
      m.place(b)
    }
  }
}

// The street centreline ends at the asphalt drive. A separate pale
// concrete return turns into the lane on the other side of the house.
const lastHouse=home(336,{
  turns:-.045/turn,skin:'brick',wall:'#a87356',roof:'#917568',trim:'#faf5e7',door:'#796046',infill:false,
  blocks:[[1.292,-.585,15.931,9.368,3.912,3.023,'hip'],
    [-2.194,2.168,8.961,5.76,3.879,2.946,'gable'],[4.722,-5.649,3.07,1.647,3.875,1.092,'hip','siding','#efeee6']],
  doors:[door(1.311,5.048,1.127,'storm',1.088,2.212),
    door(4.317,-6.473,1.667,'glass',1.351,2.025,2)],
  porches:[stoop(1.209,5.048,1.912,1.049,1.127,3.641,.598,'shed',2,'rail')],
  chimneys:[[-.474,-5.537,1.27,.948,6.026]],
  garages:[[7.795,-5.269,2.512,1.986,'plain',2]],
  windows:[sash(-4.817,5.048,1.08,1.362,1.956,1,'grid'),sash(-1.402,5.048,1.056,1.387,1.931,1,'grid'),
    sash(5.436,4.099,2.286,1.314,1.959,2,'grid'),sash(-6.675,.951,1.118,1.353,1.975,1,'plain',-1),
    sash(-6.675,-2.697,1.107,1.347,1.971,1,'plain',-1),sash(7.721,-5.269,1.998,1.21,2.345,2,'grid',2),
    sash(-3.873,-5.269,1.492,1.35,2.104,2,'grid',2),sash(9.258,-2.767,1.065,1.246,2.078,1,'grid',1)],
  paving:'asphalt',drive:[[5.386,-9.297,7.747],[8.119,-9.474,8.423],[11.388,-8.226,8.109],
    [13.122,-5.09,7.119],[13.754,-.322,5.167],[13.667,13.892,5.056],[13.795,17.213,5.966]],
  walk:[[13.301,6.877,.987],[1.272,6.841,1.01],[1.272,5.951,1.096]],
  shrubs:[[-5.341,5.967,.572,.698],[-3.774,6.058,.609,.705],[-2.087,6.08,.601,.737],
    [3.268,5.153,.612,.726],[5.004,5.129,.659,.796],[6.763,5.119,.592,.746],[8.266,5.094,.627,.734]],
  extra:raisedLanding({
    pads:[[-12.086,-5.641,3.699,9.32,.033,0xbdb8ab],[10.994,-12.79,6.761,4.734,.138,0x696661,.009,surface.old]],
    fences:[[-14.208,2.31,29.101,1.71,turn+.004,0x846d59]],
    lawns:[[-1.274,.538,24.45,27.708],[11.37,-2.461,11.315,32.064],[-3.623,15.44,20.018,11.93]],
    plan({patch,tree}){
      // Each pair spans the inside and outside edge of the curve.
      const sections=[[10.419,16.784,10.345,21.264],[5.044,16.829,4.806,21.279],
        [.665,16.061,-.818,21.063],[-3.469,14.877,-6.606,20.487],
        [-6.087,13.496,-11.754,18.466],[-8.063,11.433,-13.738,15.271],
        [-8.362,8.961,-13.862,9.261],[-8.404,5.015,-13.817,5.206],
        [-10.016,3.348,-13.857,3.632],[-10.193,-1.543,-13.907,-1.469]]
      for(let i=1;i<sections.length;i++){
        const [x,z,u,v]=sections[i-1],[X,Z,U,V]=sections[i]
        patch([[x,z],[u,v],[U,V],[X,Z]],.011,0xb6afa4,surface.stone)
      }
      tree(5.179,13.937,6.757,0,1.148)
      tree(17.661,-5.729,8.127,0,1.038)
    }
  })
})

export const stoutEnd=[twinBays,backGarage,fourPosts,lastHouse]
