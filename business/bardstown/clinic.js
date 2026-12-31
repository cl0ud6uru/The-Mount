import {shift,turn,white,iron,metal,fence,board,pylon} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,garage,door,sash,stoop,shedWing} from './architecture.js'

// The shallow rear extension sits below the antenna. The plank fence
// returns to the left corner of the white shop, beside the small window.
const workshop=garage(112,{
  turns:-1,type:'garage',shape:'side',wall:0xefe7d3,trim:0xd6cebd,roof:0xf7f2e6,eave:2.564,rise:1.573,
  outline:[-1.065,.522,7.638,11.128],section:[-1.065,2.306,7.638,7.56],
  bays:[[-1.039,2.478,2.191,0xe8e0d1]],windows:[[-3.578,.856,.689,1.526]],
  plan({area}){
    area(-.497,12.371,15.832,19.262,.064,0xb2a89d,surface.gravel,-.005)
    area(-.684,28.215,15.448,18.267,.052,0xb9afa2,surface.gravel,-.019)
  },
  collide(solid){
    solid(-6.773,5.783,3.784,.116)
    solid(1.491,6.455,2.048,.663)
  },
  extra(m,b,near){
    m.place(b)
    if(!near){
      shedWing(m,[-1.065,-3.259,7.613,3.566],2.167,2.772,0xe9e3d0,0xece7dc,
        {skin:metal,cover:metal,trim:0xd6cebd})
      m.box(-1.065,3.496,1.041,.052,2.148,.058,iron)
      m.box(-1.065,4.97,1.041,1.387,.036,.041,iron)
      for(let i=0;i<23;i++)m.box(-8.577+.164*i,.015,5.783,.161,1.816,.114,i%3?0x967b60:0x826752,72)
      for(const x of [1.474,2.203])m.box(x,.012,6.457,.592,.687,.575,0xa7a398,5)
    }else{
      m.box(.724,.012,6.467,.584,.816,.691,0x474338)
      m.box(.724,.811,6.467,.672,.134,.761,0x587066)
      m.box(-3.578,1.421,6.199,.857,.074,.044,white)
    }
  }
})
const yardGarage=garage(113,{
  turns:-1,type:'garage',shape:'side',skin:finish.siding,cover:finish.shingle,eave:2.613,rise:1.162,trim:white,
  wall:0xede7d8,roof:0x686664,bays:[[.363,4.167,2.267,white]],
  plan({area}){area(.319,8.419,6.444,9.278,0,0x9f9489,surface.gravel)}
})
const shed=garage('113a',{
  roof:0xeeeeeb,wall:0xdad9d1,trim:0xd9d6c8,eave:2.302,rise:.961,
  bays:[[-.383,2.648,1.942,0xece7de]]
})
const ranch=home(114,{
  skin:'brick',wall:'#a76249',trim:'#f2efe6',roof:'#71695c',shutter:'#462e23',door:'#556355',
  blocks:[[-.027,1.639,18.74,7.466,2.625,1.688,'side','brick','#a86149','siding','#ede7da'],
    [-6.534,5.263,5.739,7.35,2.599,1.263,'gable','brick','#ab6c4d','siding','#ebe6d5'],
    [1.36,-5.519,8.968,6.899,2.529,1.275,'side']],
  windows:[sash(-6.594,8.939,1.236,1.247,1.001,1,'shutters grid'),sash(-.873,5.373,2.326,1.671,.642,3,'plain'),
    sash(4.112,5.373,1.239,1.294,.979,1,'shutters'),sash(7.629,5.373,1.559,1.371,.892,2),
    ...[.134,3.349,6.437].map(z=>sash(-9.403,z,.832,1.319,.954,1,'grid',-1))],
  doors:[door(-2.918,5.373,.365,'glass oval'),door(5.839,-6.313,.21,'glass',1.091,2.071,1)],
  porches:[stoop(-.901,5.373,5.696,3.514,.366,2.503,.589,'shed',3)],
  drive:[[11.658,-18.44,3.637],[12.22,1.393,3.411],[12.129,18.556,3.329],[12.501,36.166,3.536]],paving:'gravel',
  walk:[[-2.913,8.865],[-2.917,10.127],[11.718,10.114]],
  trees:[[6.691,11.486,10.282,0],[-12.465,5.711,8.626,0],[-11.871,-1.213,5.782,0]],
  shrubs:[[-9.553,7.617,.912,1.329],[-8.212,9.322,.721,.847],[-4.842,9.619,.672,.78],
    [.779,9.212,.737,.874],[2.53,7.351,1.014,1.228],[4.457,6.599,1.286,1.467],[7.561,6.571,1.117,1.241],[-4.529,21.862,1.134,.925]]
})
const animalClinic=home(116,{
  type:'civic',turns:2,name:'Mt. Washington Animal Clinic',skin:'stucco',wall:'#eddfbc',roof:'#784e3a',
  trim:'#5b4938',door:'#665545',
  blocks:[[0,-2.417,16.462,12.678,2.881,2.117,'hip'],[1.007,4.528,8.271,8.459,2.743,1.858,'hip']],
  windows:[sash(1.162,8.758,4.432,1.452,.862,3,'picture'),sash(-5.453,3.922,1.285,1.392,.916,1,'plain'),
    sash(8.231,-.534,1.423,1.373,.967,2,'plain',1),sash(-8.231,-4.226,1.471,1.349,.942,2,'plain',-1)],
  doors:[door(-3.128,6.195,.128,'glass',1.292,2.238,-1),door(-5.248,-8.756,.113,'plain',1.099,2.128,2)],
  porches:[stoop(-3.128,6.197,3.806,2.019,.126,2.581,.59,'hip',2,'open',-1)],
  shrubs:[[-1.764,9.626,.997,1.295],[2.974,9.432,1.174,1.242],[4.736,9.225,.907,1.218],[6.706,5.12,1.282,1.481]],
  extra:{
    plan({area,walk,row,tree}){
      area(-15.876,13.563,14.034,59.921,.054,0x77736e,surface.old,-.019)
      area(-13.474,61.28,8.204,63.311,.059,0x7f7a76)
      walk(-7.516,6.344,6.528,2.476)
      walk(-9.063,-2.611,1.52,16.557)
      row(-12.851,-1.168,7,-turn-.054,[0,1,3,4,6],2.881,5)
      row(-10.794,26.569,11,-turn-.063,[0,1,3,4,5,7,8,10],2.894)
      for(const [x,z,h] of [[-21.452,17.78,7.62],[-21.834,38.14,10.137],[-21.163,48.355,7.78],
        [-20.112,57.659,9.31],[-20.211,68.187,7.882],[-20.01,78.17,6.892],[15.9,11.471,9.002]])
        tree(x,z,h,0)
    },
    collide(solid,post){
      solid(11.814,-3.136,.121,18.154)
      post(-18.912,84.611,.148)
    },
    draw(m,b,near){
      if(!near){
        pylon(m,b,-18.912,84.611,turn,2.019,1.244,2.446,
          {text:'MT. WASHINGTON',sub:'ANIMAL CLINIC',paper:'#eae5cd',ink:'#494136'},0x675b4c,.166)
        for(const s of [-1,1]){
          m.place(shift(b,-18.912,84.611,s*turn))
          board(m,0,1.865,.034,1.563,.652,{text:'ANIMAL CARE',paper:'#eee6d6',ink:'#534739'},0x776a5b,.136)
        }
        m.place(shift(b,11.814,-3.136,turn))
        fence(m,0,0,18.154,1.628,0x8b8373,2)
        m.place(shift(b,-3.128,6.175,-turn))
        board(m,0,2.422,.114,1.623,.263,{text:'ANIMAL CLINIC',ink:'#493a30',paper:'#e7e1ca'},0x60493b,.063)
      }else{
        m.place(b)
        m.box(-6.928,.049,4.487,.687,.716,.452,iron)
        m.box(-6.928,.719,4.482,.734,.139,.499,0x729573)
      }
    }
  }
})
const chinaGarage=garage(121,{
  type:'garage',wall:0xefebde,trim:0xd3c9b7,eave:2.787,rise:1.543,roof:0xf3f1ec,
  bays:[[.953,4.099,2.399,white]],entry:[-2.939,white],
  plan({area}){area(.412,7.773,9.218,7.202,0,0xb1a690,surface.gravel)}
})

export const clinic=[workshop,yardGarage,shed,ranch,animalClinic,chinaGarage]
