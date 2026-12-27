import {shift,turn,iron,white,black,steel,metal,concrete,glass,rail,board,panel,flat,vent,awning,entrance,panes,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {type} from '../lettering.js'
import {sculpture} from '../../sissyPatio.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {home,door,sash,stoop,hall,bay,serviceDoor} from './architecture.js'

const yellow=home(135,{
  wall:'#f3dba6',roof:'#5e605f',door:'#655a4a',trim:'#f4efe0',infill:false,
  blocks:[[0,-1.561,9.293,12.821,3.084,3.061,'gable']],
  doors:[door(-.067,4.853,.427,'glass sidelights',1.544)],
  windows:[sash(0,4.85,.931,1.516,3.633,1,'grid'),sash(-2.567,4.85,1.646,1.678,.889,2),
    sash(2.512,4.85,1.662,1.712,.859,2),sash(-4.648,-6.53,1.172,1.514,.928,1,'plain',-1),
    sash(-4.648,-3.577,.987,1.472,.912,1,'plain',-1),sash(-4.648,2.674,1.056,1.623,.963,1,'plain',-1),
    sash(4.648,-2.608,1.465,1.438,.92,2,'plain',1)],
  porches:[stoop(.012,4.853,9.361,3.163,.426,2.783,1.051,'hip',4,'brick')],
  drive:[[-8.657,-11.875,6.532],[-8.471,-1.276,7.216],[-9.116,10.861,8.612],[-10.96,19.736,9.417]],
  paving:'asphalt',walk:[[0,7.985],[.021,9.577],[-6.689,9.606]],
  shrubs:[[-4.167,8.259,.984,1.241],[-2.722,8.733,.981,1.401],[2.248,8.61,1.373,1.63],[3.976,8.261,1.074,1.421],
    [-5.026,4.832,.58,.771],[-4.999,.887,.605,.621],[-5.003,-6.886,.539,.653]],
  trees:[[-2.206,15.529,7.632,0],[5.633,8.745,7.226,0]],
  extra:{
    collide(solid){solid(.146,-9.071,3.878,2.247)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(.585,4.568,-2.846,.779,2.321,.741,0x8e6351,finish.pier)
        m.box(.585,6.801,-2.846,.926,.168,.883,0x594742)
        m.box(.153,.039,-9.064,3.878,.518,2.247,0xc8965d,72,72)
        rail(m,.141,.547,-10.123,3.88,.907,0xbb9567)
        for(const x of [-2.977,3.023])m.box(x,.147,7.861,2.916,1.022,.187,0xb3795e,finish.brick)
      }else{
        m.place(shift(b,-4.65,-.695,-turn))
        const {rod}=sculpture(m,0,0)
        rod([0,2.034,0],[0,2.034,.092],.396,.396,white,12)
        rod([0,2.034,.089],[0,2.034,.109],.335,.335,iron,12)
        for(const y of [1.931,2.071,2.211])m.box(0,y,.116,.576,.025,.033,steel)
      }
    }
  }
})

// White portable shelter, cream garage, rusty lean-to and a brown roof
// behind it. The fence separates this drive from the forecourt to its left.
const cluster=parcel(136,{
  type:'garage',open:true,height:5.31,roofColor:0xa99986,
  plan({area,park}){
    area(-3.443,15.028,8.348,13.045,.048,0x948f86)
    park(-2.878,12.679,Math.PI-.032)
  },
  collide(solid,post){
    solid(-1.671,4.23,8.69,9.057)
    solid(-1.503,-4.484,8.928,8.548)
    solid(4.345,3.407,3.449,8.783)
    for(const s of [-1,1])for(const z of [9.635,12.765,15.895])post(-4.232+s*2.714,z,.058)
    solid(-6.483,-.684,.113,19.136)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-1.671,4.23,8.69,9.057,2.856,2.239,{wall:0xe8d3a3,skin:finish.siding,trim:white,roof:0x979591})
      bay(m,-3.776,8.761,3.459,2.38,white,4)
      bay(m,.139,8.761,3.127,2.349,0x8a7860)
      hall(m,b,-1.503,-4.484,8.928,8.548,2.948,1.625,
        {wall:0xe2dbce,skin:finish.siding,roof:0x785e50,cover:finish.shingle,shape:'side'})
      m.box(4.345,.01,3.407,3.449,2.241,8.783,0x806352,metal)
      m.place(shift(b,4.345,3.407,turn))
      shedRoof(m,-4.568,4.568,1.939,-1.895,2.202,2.968,metal,0x954d3c,0x663d31)
      m.place(shift(b,-4.232,12.766,turn))
      for(const s of [-1,1]){
        m.place(shift(b,-4.232,12.766,s*turn))
        shedRoof(m,-3.293,3.293,2.92,0,2.131,2.885,0,0xe8e7e2,white)
        for(const x of [-3.133,0,3.133])m.box(x,.008,2.714,.069,2.189,.069,steel)
        m.box(0,2.067,2.746,6.589,.123,.129,white)
      }
      m.place(b)
      for(let i=0;i<34;i++)m.box(-6.483,.005,8.608-i*.562,.112,1.829,.551,i%3?0x958775:0x897a68,72)
    }else{
      m.place(shift(b,-1.503,-8.762,Math.PI))
      serviceDoor(m,.911,0,white,true)
      m.box(.814,0,.769,2.584,.361,1.552,0x866952,72,72)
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
