import {shift,turn,iron,white,black,steel,metal,concrete,glass,rail,board,panel,flat,vent,awning,entrance,panes,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {type} from '../lettering.js'
import {sculpture} from '../../sissyPatio.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {home,door,sash,stoop,hall,bay,serviceDoor} from './architecture.js'

const rearRoom=[-1.217,-6.764,8.63,3.031]
const yellow=home(135,{
  turns:.046/turn,wall:'#f1dcac',roof:'#606265',door:'#655a4a',trim:'#f4efe0',infill:false,
  blocks:[[-1.231,-.197,8.779,10.091,2.819,3.27,'gable']],
  doors:[door(-1.297,4.853,.427,'glass sidelights',1.544)],
  windows:[sash(-1.23,4.85,.931,1.516,3.633,1,'grid'),sash(-3.757,4.85,1.646,1.678,.889,2),
    sash(1.132,4.85,1.662,1.712,.859,2),sash(-5.538,-6.53,1.172,1.514,.928,1,'plain',-1),
    sash(-5.627,-3.577,.987,1.472,.912,1,'plain',-1),sash(-5.627,2.674,1.056,1.623,.963,1,'plain',-1),
    sash(3.165,-2.608,1.465,1.438,.92,2,'plain',1)],
  porches:[stoop(-1.218,4.853,8.832,2.908,.426,2.724,.772,'hip',4,'brick')],
  drive:[[-9.494,-11.875,6.334],[-9.186,-1.276,6.988],[-9.598,10.861,8.372],[-11.372,19.736,9.417]],
  paving:'asphalt',walk:[[-1.23,7.745],[-1.21,9.533],[-7.029,9.567]],
  shrubs:[[-5.065,8.051,.984,1.241],[-3.907,8.363,.981,1.401],[1.018,8.274,1.373,1.63],[2.657,8.039,1.074,1.421],
    [-6.013,4.832,.58,.771],[-6.047,.887,.605,.621],[-5.944,-6.886,.539,.653]],
  trees:[[-2.206,15.529,7.632,0],[5.633,8.745,7.226,0]],
  extra:{
    footprints:[rearRoom],
    collide(solid){solid(...rearRoom);solid(-1.324,-9.754,5.024,2.946)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        // The back windows sit under a low shed roof beyond the gable.
        m.box(-1.217,-.03,-6.764,8.63,2.982,3.039,0xf1dcac,finish.siding)
        shedRoof(m,-5.696,3.26,-5.188,-8.492,3.601,3.016,finish.shingle,0x636569,white)
        for(const x of [-5.532,3.098]){
          const points=[[x,2.952,-5.243],[x,2.952,-8.286],[x,2.982,-8.286],[x,3.535,-5.243]]
          m.face(...(x<0?points.reverse():points),finish.siding,0xf1dcac)
        }
        panel(m,-1.217,2.938,-5.244,8.63,.574,finish.siding,0xf1dcac)
        m.box(-1.217,2.947,-8.289,8.676,.051,.071,white)
        m.box(-.528,4.568,-.846,.759,2.212,.701,0x8e6351,finish.pier)
        m.box(-.528,6.774,-.846,.906,.13,.843,0x594742)
        m.box(-1.324,.039,-9.754,5.024,.518,2.946,0xc8965d,72,72)
        rail(m,-1.31,.547,-11.165,4.974,.907,0xbb9567)
        m.place(shift(b,-1.329,-8.289,Math.PI))
        serviceDoor(m,0,0,white,true,.562,2.154)
        m.place(b)
        for(const x of [-4.065,1.613])m.box(x,.147,7.606,2.674,1.022,.187,0xb3795e,finish.brick)
      }else{
        m.place(shift(b,-5.629,-.695,-turn))
        const {rod}=sculpture(m,0,0)
        rod([0,2.034,0],[0,2.034,.092],.396,.396,white,12)
        rod([0,2.034,.089],[0,2.034,.109],.335,.335,iron,12)
        for(const y of [1.931,2.071,2.211])m.box(0,y,.116,.576,.025,.033,steel)
      }
    }
  }
})

// The brown roof has a steeper pitch toward the pumps. The back door
// opens onto a raised timber landing with a stair down the lawn side.
const garageBox=[-3.153,4.125,7.164,9.013]
const rearBox=[-2.163,-4.605,8.69,8.446]
const leanTo=[2.852,4.155,4.846,9.735]
function garageRear(m,b,near){
  const timber=0x845e49
  if(!near){
    const wall=0xe2dbce,roof=0x785e50
    m.box(-2.163,-.034,-4.605,8.69,4.475,8.446,wall,finish.siding)
    for(const z of [-.369,-8.841]){
      const fill=(x,h,u,y)=>{
        const pts=[[x,4.406,z],[u,4.406,z],[u,y,z],[x,h,z]]
        m.face(...(z< -1?pts.reverse():pts),finish.siding,wall)
      }
      fill(-6.508,4.567,-3.139,6.293)
      fill(-3.139,6.293,2.182,4.741)
    }
    m.box(2.171,4.37,-4.605,.079,.345,8.462,wall)
    m.box(-6.497,4.326,-4.605,.08,.15,8.462,wall)
    m.place(shift(b,0,0,-turn))
    shedRoof(m,-9.024,-.209,6.701,3.139,4.533,6.37,finish.shingle,roof,white)
    m.place(shift(b,0,0,turn))
    shedRoof(m,.209,9.024,2.401,-3.139,4.762,6.37,finish.shingle,roof,white)
    m.place(b)
    m.box(-3.139,6.315,-4.619,.151,.094,8.893,roof)
    m.place(shift(b,0,-8.838,Math.PI))
    serviceDoor(m,1.43,0,white,true,2.947,2.106)
    panes(m,4.788,3.255,.018,1.271,1.142,2,white)
    m.box(.669,2.75,1.64,5.085,.186,3.311,timber,72,72,true)
    for(const x of [-1.775,.669,3.112])m.box(x,-.035,3.169,.148,2.826,.142,timber)
  }else{
    m.place(shift(b,0,-8.838,Math.PI))
    rail(m,.669,2.936,3.19,5.072,1.018,timber)
    m.place(shift(b,-3.102,-10.463,-turn))
    rail(m,0,2.936,0,3.209,1.018,timber)
    m.place(b)
    for(let k=0;k<16;k++){
      const x=2.001+k*.238,y=2.936*(1-k/16)
      m.box(x,y-.184,-9.684,.242,.184,1.054,timber,72,72)
      if(k%3===0)m.box(x,.001,-10.172,.091,y+.924,.093,timber)
    }
    const {rod}=sculpture(m,0,0)
    rod([1.931,3.899,-10.172],[5.674,1.035,-10.172],.055,.055,timber)
  }
}

const cluster=parcel(136,{
  turns:-.045/turn,type:'garage',open:true,height:6.409,roofColor:0x979591,
  footprints:[garageBox,rearBox,leanTo],
  plan({area,park}){
    area(-4.446,15.048,8.191,13.045,.024,0x948f86)
    park(-5.046,12.986,Math.PI-.018)
  },
  collide(solid,post){
    for(const block of [garageBox,rearBox,leanTo])solid(...block)
    solid(-.669,-10.478,5.085,3.311)
    solid(3.778,-9.684,3.817,1.054)
    for(const s of [-1,1])for(const z of [10.052,13.185,16.318])post(-5.041+s*2.714,z,.058)
    solid(-8.401,-.684,.113,19.136)
  },
  draw(m,b,near){
    m.place(b)
    garageRear(m,b,near)
    m.place(b)
    if(!near){
      hall(m,b,...garageBox,2.529,2.47,{wall:0xe8d3a3,skin:finish.siding,trim:white,roof:0x979591})
      bay(m,-4.927,8.686,3.079,2.333,white,4)
      bay(m,-1.393,8.686,2.993,2.292,0x8a7860)
      // Ribbed low wing alongside the silver garage roof.
      m.box(2.852,.01,4.155,4.846,1.982,9.735,0x806352,metal)
      for(const z of [-.723,9.034]){
        const pts=[[.428,1.974,z],[5.279,1.974,z],[5.279,2.003,z],[.428,2.53,z]]
        m.face(...(z<0?pts.reverse():pts),metal,0x806352)
      }
      m.place(shift(b,0,0,turn))
      shedRoof(m,-9.204,.918,5.461,.378,2.069,2.618,metal,0x954d3c,0x663d31)
      m.place(b)
      m.box(.098,2.404,6.167,.221,1.295,.232,steel)
      m.box(.098,3.672,6.167,.34,.092,.338,iron)
      // The freestanding white cover is open on all four sides.
      for(const s of [-1,1]){
        m.place(shift(b,-5.041,13.185,s*turn))
        shedRoof(m,-3.293,3.293,2.92,0,2.131,3.014,0,0xe8e7e2,white)
        for(const x of [-3.133,0,3.133])m.box(x,.008,2.714,.069,2.189,.069,steel)
        m.box(0,2.067,2.746,6.589,.123,.129,white)
      }
      m.place(b)
      for(let i=0;i<34;i++)m.box(-8.401,.005,8.608-i*.562,.112,1.829,.551,i%3?0x958775:0x897a68,72)
    }
  }
})

const blue=0x215199,red=0xbd352c,sky=0x296dbd,pale=0xe0dfd7
// Prices and panel colors belong to the dated street photograph.
function priceBoard(c,w,h){
  const box=(x,y,W,H,col)=>{c.fillStyle=col;c.fillRect(w*x,h*y,w*W,h*H)}
  box(0,0,1,1,'#e7e8e2')
  box(.017,.014,.966,.968,'#163880')
  c.fillStyle='#ffcb27'
  c.beginPath()
  for(const [x,y] of [[.04,.246],[.49,.068],[.96,.113],[.51,.289]])c.lineTo(w*x,h*y)
  c.fill()
  type(c,'SUNOCO',w*.5,h*.175,w*.806,h*.118,'#18296b','italic 900 1em Arial')
  type(c,'PRICE VALU MARKET',w*.5,h*.36,w*.898,h*.058)
  for(const [i,color,ink,value] of [[0,'#b02727','#f04231','2.39'],[1,'#126132','#4ccc55','3.15']]){
    const t=.427+i*.276
    box(.018,t,.962,.263,color)
    box(.067,t+.016,.874,.233,'#161c19')
    type(c,value,w*.438,h*(t+.138),w*.661,h*.191,ink,'bold 1em Courier')
    type(c,'9',w*.857,h*(t+.088),w*.094,h*.085,ink)
  }
}
function dispenser(m,b,z,near){
  const frame=shift(b,0,z,turn)
  m.place(frame)
  if(!near){
    m.box(0,.017,0,3.231,.168,1.219,0xb1aea3,concrete,concrete)
    m.box(-.944,.114,0,.367,3.641,.354,steel)
    m.box(.186,.143,0,1.082,.871,.772,blue)
    m.box(.186,.975,0,1.089,.919,.751,black)
    m.box(.186,1.871,0,1.523,.312,.953,blue)
    m.box(1.347,.176,.018,.375,.706,.61,iron)
    m.box(1.347,.801,.018,.45,.157,.638,black)
  }
  for(const s of [1,-1]){
    m.place(shift(frame,.186,0,s>0?0:Math.PI))
    if(!near){
      panel(m,0,.199,.391,.902,.637,0,red)
      panel(m,0,1.319,.387,.808,.372,0,white)
      panel(m,0,1.374,.392,.487,.234,0,0x627679)
      m.sign(0,2.023,.485,1.357,.244,{text:'SUNOCO',paper:'#173b8b',ink:'#ffd140',font:'italic 900 1em Arial'})
    }else{
      for(let i=-1;i<2;i++)m.box(i*.274,1.015,.403,.222,.129,.043,0xffbe2b)
      const {rod}=sculpture(m,0,0)
      const line=[[.586,1.881,0],[.811,1.292,0],[.896,.542,0],[.746,.32,0],[.606,.496,0],[.587,1.249,.307]]
      for(let i=1;i<line.length;i++)rod(line[i-1],line[i],.029,.029,black,5)
      m.box(.554,1.164,.279,.106,.311,.183,iron)
    }
  }
}
const island=parcel(137,{
  name:'Sunoco canopy',type:'roof',open:true,height:4.29,roofColor:0xdcd8cd,
  plan({area,patch,lawn}){
    area(-3.258,-1.157,24.915,30.855,.012,0xaaa59c,surface.old,-.019)
    area(-9.051,9.997,16.929,21.885,.02,0xa4a097,surface.old)
    area(5.898,10.613,9.382,19.919,.017,0xa69f96,surface.old)
    patch([[-16.861,7.683],[-15.829,-13.253],[-9.364,-21.696],[-5.267,7.683]],-.005,0xaaa599,surface.old)
    lawn(-.225,15.579,2.08,5.287)
  },
  collide(solid,post){
    for(const z of [-5.265,5.271])solid(0,z,1.22,3.231)
    post(-.286,14.864,.221)
    post(-16.256,10.024,.255)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,3.789,0,7.193,.394,17.121,0xc6c7c5,0,0,true)
      m.box(0,3.987,0,7.297,.298,17.211,blue,0,3)
      for(const u of [-1.056,1.056])m.box(u,4.266,0,.124,.086,17.063,0x796859)
      for(const v of [-5.617,5.49])m.box(0,4.259,v,6.991,.092,.125,0x726259)
      for(const v of [-6.842,-3.339,0,3.339,6.842])
        for(const x of [-1.937,1.937])m.box(x,3.718,v,.769,.091,.442,0xf8f2e7,0,0,true)
      const sign=shift(b,-.286,14.864,turn)
      m.place(sign)
      // The support runs inside both sign cabinets.
      m.box(0,-.02,0,.368,5.886,.178,0x9f9b93)
      m.box(0,2.123,0,2.003,3.861,.24,0xa7a5a1)
      m.box(0,.403,0,1.788,1.526,.209,white)
      for(const s of [-1,1]){
        m.place(shift(sign,0,0,s<0?Math.PI:0))
        m.sign(0,4.058,.128,1.927,3.782,priceBoard)
        m.sign(0,1.189,.114,1.752,1.428,{text:'RACE FUEL',sub:'DRIVE THRU',paper:'#eee9db',ink:'#2c2930',second:'#b13426'})
      }
      m.place(b)
      m.box(-16.256,0,10.024,.387,.639,.396,0xa39d92,concrete)
      m.box(-16.256,.574,10.024,.148,5.79,.151,steel)
      m.box(-15.522,6.246,10.024,1.493,.14,.135,steel)
      m.box(-14.794,6.091,10.024,.691,.349,.536,0xb8b3aa)
    }
    for(const z of [-5.265,5.271])dispenser(m,b,z,near)
  }
})
const market=parcel(139,{
  name:'Sunoco',type:'shop',height:3.147,roofColor:0x40403e,
  plan({area,walk,park,tree}){
    area(.134,-1.923,21.671,15.432,.018,0xa7a196,surface.old)
    walk(0,3.986,8.677,1.143)
    park(1.012,6.412,turn+.184)
    tree(4.56,-13.343,8.832,0)
  },
  collide(solid){
    solid(-5.175,-.899,1.953,4.639)
    solid(-3.349,3.98,1.337,.819)
    solid(1.82,-4.233,3.854,1.71)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      flat(m,0,0,8.346,6.821,3.047,0x9b9d9b,63,iron)
      flat(m,1.82,-4.233,3.854,1.71,2.846,0x9d9d98,63,iron)
      flat(m,-5.175,-.899,1.953,4.639,2.584,0xb6b4ae,63,iron)
      awning(m,0,2.378,3.432,8.792,1.124,.655,sky,.148)
      panes(m,-2.595,1.011,3.478,2.159,.976,2,steel)
      entrance(m,.148,.039,3.497,1.135,2.297,white,false)
      for(const x of [-.994,1.453,2.896])panes(m,x,.14,3.484,1.335,2.074,1,white)
      m.box(-3.349,.032,3.98,1.336,1.074,.819,pale,63)
      vent(m,1.115,3.157,-1.988,.977,.957,.741)
      m.place(shift(b,4.201,0,turn))
      awning(m,2.071,2.186,.016,2.26,.781,.537,sky)
      panes(m,2.066,1.006,.04,1.381,1.076,2,white)
    }else{
      for(const x of [-.988,1.459,2.891]){
        panel(m,x,.376,3.546,1.028,.487,0,blue)
        panel(m,x,.891,3.547,.954,.33,0,white)
        panel(m,x,1.264,3.549,.84,.186,0,red)
      }
      board(m,-2.452,1.756,3.57,.693,.276,{text:'OPEN',ink:'#f04530',paper:'#25252a'},iron,.04)
      m.box(2.211,3.166,1.591,.191,1.129,.177,white)
      m.box(3.778,.036,4.094,.396,.831,.487,red)
    }
  }
})
export const sunoco=[yellow,cluster,island,market]
