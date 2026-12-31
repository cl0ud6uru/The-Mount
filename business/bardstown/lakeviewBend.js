import {shift,turn,white,iron,panel,rail} from '../kit.js'
import {surface} from '../../pavement.js'
import {grounds} from '../village/paths.js'
import {home,sash,door,stoop} from './architecture.js'

// Both back yards face the long sightline from Bardstown. Keep the breaks
// beside the houses open. The shared fence is drawn only from the north lot.
const board=0x86705e,cap=0x655746
const northYard=[
  [18.526,-4.455,13.794,.022],
  [27.283,-17.24,25.428,turn-.144],
  [-16.332,-13.066,18.761,turn+.005]
]
const southYard=[[16.282,1.816,10.875,.048]]
function boundaries(solid,runs){
  for(const [x,z,w,a] of runs)solid(x,z,w+.09,.153,a)
}
function fences(m,b,runs,near){
  for(const [x,z,w,a] of runs){
    m.place(shift(b,x,z,a))
    if(!near){
      m.box(0,.027,0,w,1.597,.097,board,63)
      m.box(0,1.621,0,w+.037,.053,.137,cap)
    }else{
      const n=Math.ceil(w/2.672)
      for(let i=0;i<=n;i++)m.box(w*(i/n-.5),.008,0,.106,1.714,.143,cap)
      for(const y of [.256,1.26])m.box(0,y,.056,w,.098,.044,0xb19c83)
    }
  }
  m.place(b)
}

// Follow the pitch on opposite sides of the rear gable. A narrow standing
// curb and a lighter divider surround the dark pane on each slope.
const sunroom=[-4.535,-5.109,6.186,6.08,2.878,.967,'gable']
function skylight(m,s){
  const [x,,w,,eave,rise]=sunroom
  const pt=(d,v,h)=>[x+d,eave+.137+rise*(1-Math.abs(d)/(w/2+.235))+h,-6.32+v]
  const center=s*1.185
  function sheet(r,d,h,tint){
    const l=center-r,u=center+r
    m.face(pt(l,d,h),pt(u,d,h),pt(u,-d,h),pt(l,-d,h),0,tint)
  }
  sheet(.483,.647,.022,0xb9ae9f)
  sheet(.423,.579,.045,0x39434a)
  sheet(.424,.022,.061,0x9c9991)
}

const timber=0xa59681,railColor=0x655b52
function deck(m,b,near){
  m.place(b)
  if(!near){
    m.box(-3.728,.014,-9.853,7.496,.681,3.44,timber,72,72)
    m.box(-.706,.015,-6.523,1.486,.68,3.22,timber,72,72)
    for(let i=0;i<3;i++){
      const x=.15+.299*i,y=.174*(3-i)
      m.box(-7.476-x,.006,-9.143,.299,y,1.427,timber)
      m.box(.037+x,.006,-6.84,.299,y,1.512,timber)
    }
    for(const x of [-7.397,-5.015,-2.602,-.042])
      m.box(x,.69,-11.493,.112,1.035,.115,railColor)
    m.box(-3.717,1.652,-11.482,7.513,.084,.135,railColor)
  }else{
    for(const v of [-11.147,-10.37,-9.593,-8.816])m.box(-3.715,.696,v,7.423,.008,.022,cap)
    for(const y of [.839,1.24])m.box(-3.719,y,-11.475,7.368,.064,.065,railColor)
    for(const [x,v,w] of [[-7.409,-10.66,1.565],[-.046,-9.528,3.733]]){
      m.place(shift(b,x,v,turn))
      rail(m,0,.696,0,w,.987,railColor,.254)
    }
    m.place(b)
    m.box(-4.371,.701,-9.989,.192,.701,.183,iron)
    m.box(-4.371,1.392,-9.989,1.432,.106,1.168,0xc5b49b)
    for(const x of [-5.437,-3.299]){
      m.box(x,.704,-9.985,.531,.415,.546,0x6a5e55)
      m.box(x+(x< -4?-.239:.239),1.106,-9.985,.058,.536,.552,0x78685c)
    }
  }
}

const brown=home(260,{
  turns:.042/turn,skin:'siding',wall:'#e2d6c1',roof:'#94755e',trim:'#f2eadc',door:'#533e32',garage:'#e9e4d8',infill:false,
  blocks:[[-.333,.414,21.426,10.418,2.807,1.724,'side'],sunroom],
  gables:[[-7.183,5.756,7.673,4.569,2.861,1.312,'siding','#e1d6c5']],
  chimneys:[[2.914,2.433,.792,1.514,4.919]],
  garages:[[7.232,5.623,4.812,2.214,'panel',0]],
  doors:[door(-1.741,5.623,.341,'glass',1.12,2.125),door(-6.263,-8.149,.703,'glass',1.059,2.037,2)],
  porches:[stoop(-1.733,5.623,2.586,1.232,.341,2.67,0,'none',0)],
  windows:[
    sash(-9.165,5.623,1.313,1.396,.902,2,'plain'),sash(-5.603,5.623,1.311,1.397,.901,2,'plain'),
    sash(.858,5.623,2.357,1.438,.845,3,'picture'),
    sash(10.38,2.433,.987,.847,1.257,1,'plain',1),sash(10.38,-2.736,1.061,.881,1.219,1,'plain',1),
    sash(-11.046,.819,1.236,1.21,1.095,2,'plain',-1),
    sash(-9.424,-4.795,1.304,1.279,1.01,1,'plain',2),sash(2.887,-4.795,1.566,1.177,1.019,2,'plain',2),
    sash(-3.494,-8.149,3.141,1.18,1.298,3,'grid',2),sash(-7.628,-6.39,1.624,1.118,1.351,2,'plain',-1),
    sash(-1.442,-6.317,1.678,1.135,1.345,2,'plain',1)
  ],
  downspouts:[[10.234,5.623,2.742,0],[-10.934,-4.795,2.76,2]],
  drive:[[7.387,5.556,5.847],[7.635,9.61,6.071],[7.787,13.324,5.821],[6.891,18.193,4.62],
    [6.748,25.271,4.737],[6.751,27.994,6.541]],
  walk:[[-1.74,6.778,1.041],[-1.74,7.665,1.097],[-1.097,8.573,1.097],[.117,9.405,1.097],
    [1.739,9.978,1.1],[3.267,10.186,1.1],[4.98,10.137,1.089]],
  shrubs:[[.227,8.186,.406,.646],[1.065,8.504,.381,.634],[1.901,8.705,.376,.607],
    [2.709,8.778,.391,.644],[3.559,8.831,.369,.656],[4.298,8.751,.323,.557]],
  trees:[[-10.126,18.033,5.608,1,.954],[1.449,-19.857,3.791,0,.791]],
  extra:{
    plan(layout){
      // Carry the walk between the two concrete driveways. Bend just into
      // the lawn around the existing East Lakeview lamp at (18.62,25.66).
      grounds(layout,{walk:[[-16.26,25.363,1.064],[4.424,25.338,1.058]]})
      grounds(layout,{walk:[[9.075,25.34,1.058],[15.31,25.347,1.053],[18.687,24.566,1.057],
        [22.314,25.388,1.061],[46.532,25.409,1.059]]})
      layout.area(14.589,-23.131,6.472,6.275,-.157,0xbcb2a2,surface.old,.007)
      layout.patch([[-.693,-4.706],[4.74,-4.74],[3.236,-6.771],[-.672,-7.538]],.008,0xbcb2a6,surface.stone)
      layout.area(-9.297,-6.183,3.376,2.787,0,0xbfb6a6,surface.stone,.007)
    },
    collide(solid,post){
      boundaries(solid,northYard)
      solid(-3.728,-9.853,7.496,3.44)
      solid(-.706,-6.523,1.486,3.22)
      solid(-7.912,-9.143,.886,1.427)
      solid(.478,-6.84,.89,1.512)
      post(15.044,-26.867,.091)
    },
    draw(m,b,near){
      fences(m,b,northYard,near)
      if(!near){
        for(const s of [-1,1])skylight(m,s)
        m.box(15.044,.003,-26.867,.089,3.032,.094,iron)
        m.box(15.044,2.974,-26.523,.093,.087,.767,iron)
      }else{
        panel(m,-7.181,3.041,5.773,.532,.336,91,white)
        for(const u of [-9.226,-3.352,4.66,8.341])m.box(u,4.485,.631,.245,.19,.259,0x806e5e)
      }
      deck(m,b,near)
    }
  }
})

// The garage ridge steps down, but its back wall and the main house
// both face the concrete terrace. The porch has a narrower cross gable.
const columns=[-2.338,2.654]
const silver=home(261,{
  turns:.012/turn,skin:'siding',wall:'#e2dacb',roof:'#92969a',trim:'#f4efe5',door:'#39474a',garage:'#e1e1db',infill:false,
  blocks:[[-3.563,-1.436,14.766,10.328,2.966,1.573,'side'],[7.207,-1.956,6.84,9.138,2.898,1.472,'side']],
  gables:[[.158,5.412,5.412,5.14,2.897,.89,'siding','#eee9de']],
  porches:[stoop(.158,3.728,5.378,1.72,.295,2.842,0,'none',0),stoop(-2.896,-6.6,1.492,.867,.19,2.54,0,'none',0,'open',2)],
  doors:[door(-.357,3.728,.295,'storm',1.145,2.149),door(-2.896,-6.6,.19,'glass',1.071,2.113,2)],
  garages:[[7.16,2.613,4.926,2.281,'panel',0]],
  windows:[
    sash(-8.567,3.728,1.612,1.378,.997,2,'plain'),sash(-5.065,3.728,1.473,1.336,.979,2,'plain'),
    sash(1.443,3.728,1.197,1.309,.987,1,'plain'),
    sash(10.627,.207,1.012,.889,1.316,1,'plain',1),sash(10.627,-4.186,1.065,.896,1.319,1,'plain',1),
    sash(-10.946,-2.707,.955,1.117,1.079,1,'plain',-1),sash(-10.946,1.119,.949,1.113,1.092,1,'plain',-1),
    sash(-8.216,-6.6,1.149,1.262,1.017,1,'plain',2),sash(-.813,-6.6,1.764,1.194,1.021,2,'plain',2),
    sash(2.138,-6.6,1.505,1.172,1.014,2,'plain',2),sash(6.838,-6.525,1.024,.869,1.321,1,'blind',2)
  ],
  downspouts:[[-10.829,3.728,2.879,0],[-10.829,-6.6,2.878,2],[10.509,-6.525,2.855,2]],
  drive:[[7.113,2.547,5.841],[7.093,7.1,5.69],[6.909,14.053,5.299],[6.752,23.619,5.24],[6.742,26.412,6.31]],
  walk:[[-.368,5.384,1.024],[-.376,7.025,1.048],[.309,8.038,1.052],[1.346,8.891,1.052],[2.796,9.448,1.046],[4.577,9.864,1.05]],
  shrubs:[[-3.428,5.858,.907,2.326],[-10.189,4.823,.828,1.837]],
  extra:{
    plan({patch,area}){
      patch([[9.743,7.113],[14.782,7.239],[14.727,14.04],[9.317,14.061]],.004,0xb2a99b,surface.old)
      area(2.806,-7.771,15.613,2.57,-.018,0xb5aba0,surface.old,.006)
    },
    collide(solid,post){
      boundaries(solid,southYard)
      for(const x of columns)post(x,5.296,.109)
      solid(-4.409,-7.159,1.056,.882)
    },
    draw(m,b,near){
      fences(m,b,southYard,near)
      if(!near){
        for(const x of columns)m.box(x,.284,5.296,.147,2.616,.154,white)
        m.box(.158,2.694,5.282,5.339,.203,.188,white)
        m.box(3.768,2.652,3.163,.152,.232,1.253,white)
        m.box(-4.437,.013,-7.192,1.036,.835,.849,0x777771)
      }else{
        for(const x of columns)m.box(x,.283,5.296,.198,.235,.205,white)
        panel(m,.158,3.012,5.436,.522,.303,91,white)
        m.place(shift(b,-4.437,0,Math.PI))
        panel(m,0,.11,7.629,.871,.643,5,0x858585)
        m.place(b)
        for(const [x,z,h] of [[-5.031,-4.864,.622],[-4.745,-4.818,.498],[1.199,-4.942,.354]])m.box(x,3.472,z,.164,h,.16,iron)
      }
    }
  }
})

export const lakeviewBend=[brown,silver]
