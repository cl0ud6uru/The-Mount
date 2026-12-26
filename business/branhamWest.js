// West of Branham Way. Outlines, the open patio and hardstanding follow
// the project survey and KyFromAbove Phase 3. Elevations are estimated.
import {brick,concrete,gable,glass,metal,panel,panes,shift,shingle,shrub,turn} from './kit.js'
import {surface} from '../pavement.js'

const trim=0xf2eae0,stone=0xbeb3a4,slate=0x4b505b,iron=0x373b40
const clay=0xbc816a,plaster=0xd4c9b6,cocoa=0x7d6961
function sash(m,x,z,y,w,n=1,shutters=false){
  panes(m,x,y,z,w,1.294,n,trim,2)
  if(shutters)for(const s of [-1,1])m.box(x+s*(w*.5+.16),y-.02,z,.254,1.349,.085,iron)
}
function door(m,x,z,y,tint){
  m.box(x,y,z,1.158,2.209,.112,trim)
  panel(m,x,y+.039,z+.064,.962,2.056,0,tint)
  panel(m,x,y+1.081,z+.074,.692,.836,0,trim)
  panel(m,x,y+1.132,z+.081,.607,.732,glass)
  m.box(x,y+1.466,z+.092,.636,.037,.035,trim)
  m.box(x+.379,y+.958,z+.118,.074,.08,.085,0xbfaa77)
  m.box(x,y-.014,z+.109,1.118,.059,.252,stone,concrete)
}
function dormer(m,near,u){
  if(!near){
    m.box(u,3.736,3.705,1.572,.978,2.069,plaster)
    gable(m,u,3.031,1.841,3.968,4.671,.495,slate,trim,trim,0,shingle)
  }else panes(m,u,3.972,4.765,.944,.641,1,trim,2)
}
function northDraw(m,b,near){
  m.place(b)
  const wall=5.852,back=3.792
  if(!near){
    m.box(.618,-.042,1.03,10.378,.425,9.644,stone,concrete)
    m.box(.618,.383,1.03,10.378,2.663,9.644,clay,brick)
    gable(m,.618,1.03,11.076,10.384,3.019,2.427,slate,plaster,trim,0,shingle)
    // Recessed side entrance. A short cover runs toward the path.
    m.box(-6.028,.002,1.889,3.087,.364,4.435,stone,concrete,concrete)
    gable(m,-5.972,2.011,3.742,4.906,2.916,.885,slate,plaster,trim)
    for(const z of [.089,3.916])m.box(-7.277,.363,z,.199,2.618,.199,trim)
    m.box(-6.021,.003,4.334,2.291,.193,.483,stone,concrete,concrete)
  }else{
    sash(m,-1.927,wall+.022,.964,1.595,2,true)
    sash(m,2.859,wall+.022,.964,1.595,2,true)
    panes(m,.618,3.454,6.081,1.057,1.123,1,trim,2)
    for(const x of [-4.424,5.668])m.box(x,.383,wall+.056,.123,2.716,.108,trim)
    for(const z of [.089,3.916])m.box(-7.277,.351,z,.337,.451,.337,trim)
    m.place(shift(b,0,0,-turn))
    door(m,2.048,4.594,.374,0x445264)
    sash(m,-1.952,4.594,.975,1.072,1)
    m.place(shift(b,0,0,Math.PI))
    for(const x of [-3.35,.038,2.74])sash(m,x,back+.023,.957,1.107)
    panes(m,-.618,3.476,4.021,1.119,1.045,1,trim,2)
  }
  m.place(shift(b,0,0,turn))
  for(const u of [-3.262,1.301]){
    dormer(m,near,u)
    if(near)sash(m,u,5.832,.924,1.189,1,true)
  }
  m.place(b)
}
const north={x:112.29,z:516.61,angle:2.23205,rotation:2.185-2.23205,
  outline:[.618,1.03,10.378,9.644],draw:northDraw,
  collide(solid,post){
    for(const z of [.089,3.916])post(-7.277,z,.133)
  },
  plan({patch,walk}){
    patch([[-5.134,14.802],[-4.085,14.802],[-4.776,6.654],[-5.839,6.654]],.009,0xc9bfae,surface.stone)
    patch([[-5.839,6.654],[-4.776,6.654],[-5.459,4.236],[-6.607,4.236]],.009,0xc9bfae,surface.stone)
    walk(-5.99,4.427,2.401,.435)
  }}

// The square FEMA polygon is open hardscape. Suppress its generic house
// and leave a passage at the street-side gate to the gravel parking.
const fenceRuns=[
  [-4.799,5.228,17.966,-.051],[-16.178,4.647,1.367,-.051],
  [-5.714,-13.691,26.063,-.089]
]
const patio={x:118.62,z:527.31,angle:1.76053,rotation:2.23205-1.76053,
  cleared:true,open:true,
  draw(m,b,near){
    for(const [x,z,w,a] of fenceRuns){
      m.place(shift(b,x,z,a))
      if(!near)m.box(0,.076,0,w,1.588,.111,0x926f58,72)
      else{
        const n=Math.ceil(w/2.676)
        for(let i=0;i<=n;i++)m.box((i/n-.5)*w,.014,0,.142,1.746,.181,0x785844)
        m.box(0,1.628,0,w+.14,.084,.152,0xad8870)
      }
    }
    m.place(b)
    if(!near)return
    // Small round masonry ring on the patio.
    for(let i=0;i<10;i++){
      const a=Math.PI*.2*i
      m.place(shift(b,-1.956+.546*Math.sin(a),-3.34+.546*Math.cos(a),a))
      m.box(0,.011,0,.352,.319,.169,i%2?0xad8971:0x987563,concrete,concrete)
    }
    m.place(b)
  },
  collide(solid,post){
    for(const [x,z,w,a] of fenceRuns)solid(x,z,w,.124,a)
    post(-1.956,-3.34,.63)
  },
  plan({area,patch}){
    patch([[6.536,-4.814],[4.747,3.371],[-4.644,3.502],[-4.72,-5.58]],.006,0xb59882,surface.brick)
    area(-.109,3.319,9.217,.224,0,0xceb79c,surface.stone,.009)
    patch([[-9.58,6.049],[-14.186,5.956],[-15.837,14.13],[-10.023,14.906]],-.011,0xb0aba1,surface.gravel)
    patch([[-21.16,5.822],[-25.406,5.977],[-26.756,12.619],[-21.921,13.355]],-.011,0xa5a094,surface.gravel)
  }}

// The detached roof faces Sunnyside. Its apron narrows beside the house
// to the south, so the drive follows the inside edge of the concrete.
const garage={x:127.27,z:585.47,angle:1.98702,rotation:.5236-1.98702,
  outline:[.784,.394,10.168,7.674],
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(.784,-.044,.394,10.168,2.996,7.674,0xd3cdc1)
      gable(m,.784,.394,10.743,8.162,2.899,1.342,0x928f87,plaster,trim,0,metal)
    }
    for(const x of [-1.678,3.203]){
      if(!near){
        m.box(x,.006,4.277,4.187,2.562,.138,iron)
        panel(m,x,.044,4.352,3.997,2.413,0,0xe2dfd6)
      }else{
        for(let i=1;i<=4;i++)panel(m,x,i*.489,4.362,3.978,.036,0xb7b2a7)
        m.box(x,2.521,4.373,4.315,.094,.186,trim)
        m.box(x,.326,4.392,.284,.052,.08,iron)
      }
    }
    if(!near)return
    m.box(.771,2.701,4.36,.451,.16,.241,iron)
    for(const x of [-4.146,5.72])m.box(x,.07,4.266,.103,2.777,.12,trim)
    m.place(shift(b,0,0,turn))
    door(m,-.591,5.891,.077,0x746661)
    m.box(-.591,.005,6.232,1.478,.079,.744,stone,concrete,concrete)
    m.place(b)
  },
  plan({patch}){
    const rows=[
      [[-4.126,4.148],[6.172,4.162]],
      [[-3.923,6.021],[6.463,6.021]],
      [[-2.031,12.814],[6.718,12.814]],
      [[1.691,14.573],[6.806,14.573]],
      [[1.781,29.971],[7.261,29.971]],
      [[1.431,41.523],[7.093,42.196]],
      [[.784,43.342],[7.984,42.845]]
    ]
    for(let i=1;i<rows.length;i++){
      const [a,b]=rows[i-1],[c,d]=rows[i]
      patch([a,b,d,c],-.007,i%2?0xb6afa1:0xb9b3a6,surface.stone)
    }
  }}

function southDraw(m,b,near){
  m.place(b)
  if(!near){
    m.box(.062,-.041,2.476,14.886,.546,8.045,0x9f9991,concrete)
    m.box(.062,.505,2.476,14.886,2.788,8.045,plaster)
    m.box(2.195,-.04,-3.736,8.672,3.032,4.423,0xcfbfae)
    m.place(shift(b,0,2.476,turn))
    gable(m,0,.062,8.783,15.694,3.259,2.271,cocoa,trim,trim)
    m.place(b)
    gable(m,2.195,-2.584,9.207,7.4,2.978,1.652,0x79685d,plaster,trim)
    // Shallow roof over the inset rear landing.
    m.box(-3.784,2.536,-3.411,3.567,.19,3.949,0xd3d1c9,0,metal,true)
    m.box(-3.784,.012,-3.411,3.313,.307,3.834,stone,concrete,concrete)
    m.box(-5.198,.318,-5.039,.157,2.232,.157,trim)
    return
  }
  for(const x of [-4.807,2.379,5.342])sash(m,x,6.524,.993,x<0?2.143:1.227,x<0?2:1,true)
  door(m,-1.451,6.531,.347,0x654b40)
  m.box(-1.451,.004,6.972,1.965,.337,.955,stone,concrete,concrete)
  m.box(-1.451,.005,7.589,2.119,.166,.338,stone,concrete,concrete)
  for(const s of [-1,1]){
    m.place(shift(b,0,2.476,s*turn))
    const z=7.47+s*.062
    for(const u of [-2.198,1.855])sash(m,u,z,.926,1.15)
    panel(m,0,4.238,z+.247,.838,.397,5)
  }
  m.place(shift(b,0,0,Math.PI))
  for(const x of [-4.562,.188])sash(m,x,5.973,.967,1.656,2)
  door(m,3.623,1.569,.338,0x735145)
  m.place(b)
  shrub(m,6.251,7.625,.641,.905)
  shrub(m,5.239,7.688,.463,.764)
}
const south={x:148.22,z:589.57,angle:1.97782,rotation:2.076-1.97782,open:true,
  draw:southDraw,
  collide(solid,post){
    solid(.062,2.476,14.886,8.045)
    solid(2.195,-3.736,8.672,4.423)
    post(-5.198,-5.039,.112)
  },
  plan({patch,walk,tree}){
    // Wide mouth on Branham. The narrow leg continues along the end wall.
    patch([[-10.417,-.122],[-7.491,-.164],[-7.491,7.348],[-10.317,7.348]],-.006,0xc4beb2,surface.stone)
    patch([[-10.317,7.348],[-2.507,7.348],[-2.539,12.701],[-10.139,12.701]],-.006,0xc6bfb2,surface.stone)
    patch([[-10.139,12.701],[-2.539,12.701],[-2.056,15.662],[-10.729,14.198]],-.006,0xd2cbbe,surface.stone)
    walk(-2.302,7.938,2.967,.938)
    tree(3.512,11.442,7.302,0,.77)
    tree(8.631,-4.237,9.273,0,.87)
  }}

export const branhamWest=[north,patio,garage,south]
