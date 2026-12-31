import {turn,shift,white,iron,metal,concrete,panel,panes,rail} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,garage,door,sash,stoop,shedWing} from './architecture.js'

// Three different porch treatments along the east side of the road.
// The two dormers also differ. The north one is a broad, flat shed.
const redDoor=home(88,{
  wall:'#efece3',door:'#8f1921',roof:'#6c6a66',
  blocks:[[0,1.342,9.68,9.223,2.873,2.351,'side'],[1.181,-4.871,7.284,3.567,2.512,1.164,'hip']],
  windows:[sash(-2.58,5.953,1.676,1.494,1.081,2,'plain'),sash(2.676,5.953,.879,1.481,1.074,1,'plain'),
    sash(4.841,1.232,.804,1.049,3.445,1,'plain',1),sash(-4.84,-.758,1.577,1.317,.943,2,'plain',-1)],
  doors:[door(0,5.953,.238,'panel')],
  porches:[stoop(0,5.953,2.298,.885,.236,2.833,.631,'gable',0,'iron rail')],
  shrubs:[[-3.73,6.65,.519,.736],[-2.053,6.726,.385,.346],[2.082,6.838,.566,.479],[3.477,6.927,.441,.689]],
  extra:{
    collide(solid){solid(-2.674,1.319,.751,.616);solid(5.814,9.347,.098,8.428)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-2.674,2.11,1.319,.751,3.603,.616,0x8b4933,finish.brick)
        m.box(-2.674,5.681,1.319,.831,.09,.721,0x874b37)
        m.box(0,.035,7.015,2.528,.125,.636,0xab9e8f,concrete,concrete)
      }
      m.place(shift(b,5.814,9.347,turn))
      if(!near){
        for(const z of [.195,.707])m.box(0,z,0,8.406,.096,.057,white)
        for(const u of [-4.184,0,4.184])m.box(u,0,0,.108,.989,.103,white)
      }else for(let i=-20;i<=20;i++){
        const x=i*.204
        m.box(x,.048,.068,.079,.817,.033,white)
        m.face([x-.04,.86,.089],[x+.04,.86,.089],[x,.969,.089],null,0,white)
      }
    }
  }
})
// A steep central ridge sits between the long shed at the rear and the
// shallower pitch over the front room and porch. Only the middle is two stories.
const backRoom=[1.123,-5.406,7.194,6.5],frontRoom=[1.123,4.701,7.205,1.417]
const wide=home(90,{
  wall:'#a09888',trim:'#f2eee2',door:'#5b4634',roof:'#716355',infill:false,
  outline:[1.123,-1.623,7.22,14.066],
  blocks:[[1.123,.916,7.22,6.16,3.66,2.607,'side']],
  windows:[sash(1.335,5.417,1.621,1.536,.768,2,'plain'),sash(3.78,5.417,1.024,1.455,.847),
    sash(4.738,.942,1.301,1.291,3.942,2,'plain',1),sash(4.738,2.457,.857,1.32,.913,1,'plain',1),
    sash(-2.482,-4.774,.959,1.402,.84,1,'grid',-1)],
  doors:[door(-1.126,5.417,.231,'glass')],
  porches:[stoop(1.123,5.417,7.242,2.846,.232,2.442,.978,'shed',4,'rail')],
  walk:[[-1.126,8.235,.954],[-1.126,10.063,.945],[.247,11.82,.954],[2.305,12.55,.954],[2.328,19.457,.984]],
  trees:[[-6.137,13.78,9.664,0]],
  extra:{
    footprints:[backRoom,frontRoom],
    collide(solid){
      solid(...backRoom)
      solid(...frontRoom)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        shedWing(m,backRoom,2.511,3.966,0xa09888,0x716355)
        shedWing(m,frontRoom,3.879,3.401,0xa09888,0x716355)
        // The wide dormer has a separate, low pitch and paired windows.
        shedWing(m,[1.164,2.743,3.433,2.667],6.151,5.541,0xd7cead,0x776654,{base:3.784})
        panes(m,1.163,4.166,4.097,2.143,1.037,2,white,1,finish.blinds)
        for(const s of [-1,1])panel(m,1.163+1.307*s,4.111,4.093,.306,1.096,finish.shutter,0xe6dfc9)
        for(const x of [-1.288,.268,2.742]){
          m.box(x,5.334,-.192,.158,.728,.154,iron)
          m.box(x,6.054,-.192,.229,.088,.227,0x8a8581)
        }
      }else{
        for(const x of [-3.46,-1.149,1.149,3.46]){
          for(const s of [-1,1])if(Math.abs(x+s*.22)<3.602){
            const u=x+1.123
            m.face([u,1.816,8.148],[u+.41*s,2.316,8.148],[u+.289*s,2.303,8.148],[u,1.958,8.148],0,white)
          }
        }
      }
    }
  }
})
const workshop=garage(91,{
  type:'garage',wall:0xb9b7ac,roof:0xc6c4bf,trim:0xf2eee4,eave:2.99,rise:1.366,skin:metal,
  entry:[-2.657,0xbdbbae],
  plan({area}){area(3.935,12.724,18.711,13.375,.051,0xbeb5a6,surface.gravel)},
  extra(m,b,near){
    m.place(b)
    if(!near){
      panes(m,1.306,.032,6.508,3.242,2.794,3,white,4,71)
      panel(m,2.385,.102,6.598,1.041,.625,58,white)
    }
  }
})
const rear=home(93,{
  turns:2,type:'apartments',wall:'#eeeae1',roof:'#69625a',trim:'#eeebe0',
  blocks:[[0,0,14.376,9.461,5.718,1.463,'hip']],
  windows:[sash(-2.674,4.731,.876,1.606,3.938,1,'plain'),sash(1.654,4.731,.884,1.602,3.936,1,'plain'),
    sash(7.19,.845,1.097,1.433,3.918,1,'plain',1),sash(-7.19,-2.841,.951,1.457,3.94,1,'blind',-1)],
  garages:[[-3.664,4.731,5.674,2.543,'plain'],[3.631,4.731,5.593,2.54,'plain']],
  doors:[door(-.043,4.731,.068,'plain')],
  extra:{
    plan({area,row}){
      area(-.212,10.216,16.577,12.731,.005,0xbdb4a3,surface.gravel)
      row(-.453,7.544,4,0,[0,2],2.991)
    },
    collide(solid){solid(8.052,-1.517,1.824,3.211)},
    draw(m,b,near){
      if(!near){
        m.place(b)
        m.box(0,.031,.031,14.399,2.81,9.452,0xb4b4ae,finish.brick)
        m.box(0,2.803,4.834,14.642,.127,.277,white)
        m.box(8.052,2.74,-1.517,1.844,.173,3.211,0xa29277,72)
        for(const x of [7.399,8.819])for(const z of [-.099,-2.873])m.box(x,0,z,.109,3.825,.11,iron)
      }else{
        m.place(shift(b,8.809,-1.517,turn))
        rail(m,0,2.925,0,3.006,.945,iron)
      }
    }
  }
})
const dormer=home(94,{
  wall:'#a49f92',trim:'#eee9dc',roof:'#766658',door:'#684a3d',
  blocks:[[0,-1.337,8.174,11.741,2.856,3.182,'side']],
  dormers:[[-.266,2.273,2.328,3.829,3.833,1.534,.992,'plain',1]],
  windows:[sash(-2.653,4.533,1.066,1.392,1.022,1,'grid'),sash(2.403,4.533,1.091,1.413,1.033,1,'grid'),
    sash(-4.087,-1.241,1.031,1.281,3.678,2,'plain',-1),sash(4.087,.791,.961,1.112,1.033,1,'plain',1)],
  doors:[door(.016,4.533,.357,'storm')],
  porches:[stoop(0,4.533,8.117,2.683,.358,2.735,.923,'shed',0)],
  walk:[[0,7.216,1.146],[.076,21.64,1.106]],
  shrubs:[[-3.396,7.744,.316,.429],[-2.41,7.743,.26,.412],[-1.38,7.728,.294,.42]],
  extra:{
    collide(solid){
      for(const s of [-1,1]){
        solid(s*2.343,7.046,3.437,.364)
        solid(s*3.846,5.778,.327,2.52)
      }
    },
    draw(m,b,near){
      if(near)return
      m.place(b)
      for(const s of [-1,1]){
        m.box(s*2.343,.077,7.046,3.437,.841,.364,0xaaa79d,finish.siding)
        m.box(s*3.846,.067,5.778,.327,.851,2.52,0xb0ac9d,finish.siding)
        for(const x of [.873,3.741])m.box(x*s,.826,7.027,x>2?.539:.411,1.847,.353,0xaaa79d,finish.siding)
        m.box(s*2.34,.907,7.037,3.447,.055,.414,0xebe4d7)
      }
      m.box(-.266,3.767,2.306,2.337,.125,.169,white)
    }
  }
})
const low=home(97,{
  wall:'#bfb3a1',trim:'#f0e9dc',roof:'#816d58',
  blocks:[[0,-1.514,9.071,12.004,2.348,1.515,'side']],
  windows:[sash(-2.572,4.488,1.316,1.159,.886,1,'blind'),sash(2.772,4.488,1.223,1.177,.894),
    sash(-4.537,-2.996,1.247,1.198,.934,2,'plain',-1),sash(4.537,-.842,.943,1.124,.934,1,'plain',1)],
  doors:[door(0,4.488,.059,'glass',.941,2.016)],
  porches:[stoop(0,4.488,9.034,3.027,.063,2.249,.398,'shed',4,'iron')],
  shrubs:[[-2.663,8.065,.764,1.183],[2.666,8.115,.829,1.217]],
  extra:{
    collide(){},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const x of [-4.356,-1.453,1.453,4.356]){
        m.box(x,.08,7.353,.102,2.041,.101,white)
        for(const s of [-1,1]){
          if(Math.abs(x+.412*s)>4.53)continue
          const a=[x,1.662,7.42],b=[x+s*.47,2.13,7.42],c=[x+s*.557,2.13,7.42],d=[x,1.529,7.42]
          m.face(a,b,c,d,0,white);m.face(d,c,b,a,0,white)
        }
      }
    }
  }
})
const whiteHouse=home(100,{
  wall:'#eae7df',roof:'#867261',trim:'#f8f5ea',
  blocks:[[0,-.541,9.931,10.267,2.91,1.983,'side']],
  gables:[[-1.364,4.619,5.232,4.231,2.926,1.796,'siding','#eeebe2']],
  windows:[sash(-3.124,4.593,.989,1.471,.874,1,'plain'),sash(.574,4.593,1.047,1.451,.891,1,'plain'),
    sash(3.733,4.593,.953,1.406,.917),sash(-4.966,1.307,1.341,1.3,.896,2,'plain',-1)],
  vents:[[-1.364,4.678,3.44,.676,'rect',.628]],
  doors:[door(2.058,4.593,.279,'storm'),door(-4.966,-2.517,.151,'plain',1.041,2.041,-1)],
  porches:[stoop(2.058,4.593,2.362,1.131,.281,2.543,.653,'shed',2)],
  trees:[[3.799,17.819,10.217,0]]
})

export const porches=[redDoor,wide,workshop,rear,dormer,low,whiteHouse]
