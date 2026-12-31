import {turn,shift,rectangle,white,iron,metal,concrete,shedRoof,vent,panel} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,hall,garage,sash,door,stoop,bay} from './architecture.js'
import {parcel} from './survey.js'

const timber=0xb48e68
const garden=[-6.923,-14.713,2.631,3.396,.055]

// The lower ridge stops at the front steps. A separate gable projects
// toward the double apron, leaving the short path clear on its left.
const deckHouse=home(265,{
  turns:.13367/turn,skin:'brick',wall:'#a8694f',roof:'#706760',garage:'#ebe7de',door:'#4f382d',infill:false,
  blocks:[[3.426,1.075,12.493,10.953,2.954,1.746,'side'],
    [-6.262,.361,6.904,9.627,2.912,1.521,'side'],
    [6.182,5.973,6.938,4.798,2.901,1.276,'gable','brick','#a8694f','siding','#edeae3']],
  garages:[[6.137,8.379,4.901,2.225,'panel',0]],
  doors:[door(-1.132,6.552,.422,'storm'),door(7.262,-4.402,.684,'glass',1.316,2.08,2)],
  porches:[stoop(-1.132,6.549,2.214,1.193,.422,0,0,'none',0,'rail')],
  windows:[sash(-8.263,5.178,1.208,1.377,.833,1,'shutters'),sash(-4.628,5.178,1.47,1.367,.833,2),
    sash(1.056,6.552,1.781,1.467,.827,2,'plain'),sash(9.673,-1.128,1.395,1.178,1.045,2,'plain',1),
    sash(-7.446,-4.456,1.375,1.193,1.037,2,'plain',2),sash(-3.969,-4.456,.826,.958,1.256,1,'plain',2),
    sash(1.851,-4.402,1.387,1.257,1.112,2,'plain',2)],
  downspouts:[[-9.709,4.638,2.894,-1],[9.656,7.897,2.887,1]],
  drive:[[6.135,8.328,5.169],[6.056,11.176,4.922],[5.794,20.952,4.702]],
  walk:[[-1.129,7.672,1.209],[-1.114,8.847,1.206],[-.587,9.429,1.163],[3.998,9.371,1.146]],
  trees:[[-9.751,15.598,10.833,0,.931],[-3.87,15.284,10.128,0,.886]],
  shrubs:[[-3.787,5.866,.492,.674],[2.143,7.136,.436,.529],[9.194,8.946,.468,.581]],
  extra:{
    plan({patch}){
      patch([[3.482,20.896],[8.117,20.896],[8.903,23.219],[2.054,23.219]],-.005,0xbdb6ab,surface.stone)
    },
    collide(solid){
      solid(...garden)
      solid(7.876,-8.511,4.163,.087)
      solid(9.926,-6.455,.087,4.116)
      solid(5.827,-7.334,.087,2.378)
      solid(-.71,-6.681,.105,4.57)
      solid(.483,-8.913,2.308,.105)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(7.876,-.023,-6.461,4.152,.707,4.137,timber,72,72)
        for(const y of [.813,1.596]){
          m.box(7.876,y,-8.511,4.169,.077,.087,timber)
          m.box(9.926,y,-6.455,.087,.077,4.116,timber)
          m.box(5.827,y,-7.334,.087,.077,2.378,timber)
        }
        m.box(-.71,.012,-6.681,.105,1.473,4.57,0x897565,72)
        m.box(.483,.012,-8.913,2.308,1.473,.105,0x897565,72)
        const f=shift(b,garden[0],garden[1],garden[4])
        hall(m,f,0,0,garden[2],garden[3],1.566,.873,
          {shape:'gambrel',wall:0xe1ddd1,skin:finish.siding,roof:0x8a8680})
        for(const x of [-.352,.352])panel(m,x,.098,1.721,.687,1.607,finish.door,white)
      }else{
        for(const x of [5.827,7.876,9.926])m.box(x,.684,-8.511,.094,.996,.093,timber)
        for(const [x,z] of [[5.827,-6.149],[9.926,-4.55]])m.box(x,.684,z,.094,.996,.093,timber)
        for(let i=0;i<3;i++)m.box(5.649-i*.302,.003,-5.307,.304,(3-i)*.17,1.29,timber,72,72)
        for(const x of [-2.346,.014,2.675,5.422,8.036])m.box(x,4.515,.437,.245,.194,.29,iron)
      }
      m.place(b)
    }
  }
})
deckHouse.revision.outlines.push(rectangle(shift(deckHouse,0,0,deckHouse.rotation),...garden))

// The ramp rises across the facade, then turns back to the porch.
// A clear gap between the low rails at the turn serves the landing.
const rails=[[-1.689,10.524,5.578,.07],[-.359,11.957,8.238,.07],
  [1.068,9.957,.07,1.201],[2.687,10.639,.07,2.696]]
const canopy=[-6.683,-3.286,.086,3.418,6.823]
function ramp(m,near){
  const left=-4.478,right=1.068,front=11.957,back=10.524
  const top=x=>.048+.45*(x-left)/(right-left)
  if(!near){
    m.face([left,.048,front],[right,.498,front],[right,.498,back],[left,.048,back],concrete,0xb3aaa0)
    m.box(1.872,-.019,10.544,1.608,.517,2.853,0xaca299,concrete,concrete)
    for(const [x,z,w,d] of rails.slice(2))m.box(x,1.342,z,w,.064,d,iron)
    m.box(1.872,1.342,front,1.608,.064,.067,iron)
  }
  for(const z of [front,back]){
    const n=near?8:4
    for(let i=near?1:0;i<=n;i+=near?2:1){
      const x=left+(right-left)*i/n
      m.box(x,0,z,.064,top(x)+.905,.064,iron)
    }
    const y=near?.21:.842
    const a=[left,top(left)+y,z],b=[right,top(right)+y,z]
    const c=[right,b[1]+.061,z],d=[left,a[1]+.061,z]
    m.face(a,b,c,d,0,iron)
    m.face(d,c,b,a,0,iron)
  }
  if(!near)for(const [x,z] of [[2.687,front],[2.687,9.303],[1.068,9.357]])m.box(x,0,z,.074,1.417,.074,iron)
}

const rampHouse=home(266,{
  turns:.08171/turn,skin:'brick',wall:'#a06850',door:'#584034',roof:'#767777',infill:false,
  blocks:[[.059,2.481,14.118,8.578,3.207,1.576,'side']],
  doors:[door(1.651,6.77,.498,'storm'),door(-4.983,-1.808,.174,'glass',1.016,1.973,2)],
  windows:[sash(-5.172,6.77,1.398,1.29,1.025,2,'plain'),sash(-1.949,6.77,1.548,1.29,1.025,2),
    sash(5.112,6.77,1.475,1.29,1.025,2),sash(7.118,.243,1.117,1.221,1.128,1,'plain',1),
    sash(7.118,4.687,1.188,1.221,1.128,1,'plain',1),
    sash(-7,.769,1.189,1.166,1.241,1,'plain',-1),sash(-7,3.521,1.186,1.166,1.241,1,'plain',-1),
    sash(-7,.768,.867,.383,.163,1,'plain',-1),sash(-7,3.524,.868,.382,.162,1,'plain',-1),
    sash(-1.023,-1.808,1.43,.975,.991,2,'plain',2),sash(4.979,-1.808,1.282,.975,.991,2,'plain',2)],
  porches:[stoop(1.595,6.767,3.125,2.538,.498,2.916,.519,'gable',2,'continuous')],
  chimneys:[[1.184,-1.712,.664,.427,4.493,'siding']],
  downspouts:[[-7,6.486,3.176,-1],[7.118,6.49,3.176,1]],
  drive:[[-11.733,-5.024,5.321],[-11.138,.23,3.706],[-10.717,6.07,3.027],
    [-10.454,14.909,2.946],[-10.012,17.741,3.363],[-8.58,20.808,5.476]],
  walk:[[-9.353,11.866,1.139],[-6.682,11.588,1.159],[-4.316,11.239,1.198]],
  trees:[[3.687,14.017,4.91,1,.798]],
  extra:{
    plan({patch}){
      patch([[-11.337,19.667],[-5.97,19.541],[-4.773,21.606],[-11.362,21.612]],-.005,0xbdb6ab,surface.stone)
      // The concrete court meets the gravel outside the angled garage.
      patch([[-16.182,-14.823],[-1.746,-15.571],[-2.739,-5.79],[-14.841,-5.49]],.008,0xbab3a8,surface.stone)
      patch([[-15.062,-5.881],[-6.908,-5.923],[-6.914,-1.949],[-14.149,-.084]],.009,0xafa89d,surface.stone)
      patch([[-6.988,-5.937],[6.992,-5.936],[6.992,-1.773],[-6.988,-1.773]],.01,0xb7b2a9,surface.stone)
    },
    collide(solid,post){
      for(const r of rails)solid(...r)
      for(const x of canopy)post(x,-5.699,.076)
      solid(-7.579,2.254,.786,.768)
    },
    draw(m,b,near){
      m.place(b)
      ramp(m,near)
      if(!near){
        for(const x of canopy)m.box(x,0,-5.699,.139,2.041,.133,white)
        m.box(.073,1.917,-5.699,13.792,.164,.173,white)
        shedRoof(m,-7.012,7.109,-1.789,-5.937,2.371,2.106,finish.shingle,0x535154,white)
        m.box(-6.992,-.038,2.481,.082,.781,8.551,0xd7d4cc,concrete)
        for(const z of [.769,3.521]){
          m.place(shift(b,-7,z,-turn))
          shedRoof(m,-.799,.799,.671,-.041,2.099,2.576,metal,white,white)
        }
      }else{
        vent(m,-7.579,.006,2.254,.683,.688,.726)
        for(const x of [-5.863,-3.567,-1.344,.865,3.273,5.441])m.box(x,4.543,1.694,.249,.181,.274,iron)
      }
      m.place(b)
    }
  }
})

// The main ridge and rear dormer stand above a much shorter side wing.
// Keep the paved lane in its own lot, west of the pair of parked vehicles.
const dormerHouse=home(267,{
  turns:.12138/turn,skin:'brick',wall:'#aa7656',roof:'#49484d',door:'#453630',infill:false,
  blocks:[[1.995,-1.243,11.322,9.188,2.618,3.692,'side'],
    [-6.505,.566,5.752,5.913,2.584,2.241,'side'],
    [-6.976,-3.807,3.834,3.316,2.052,.483,'gable','siding','#e7e3dc']],
  windows:[sash(-7.511,3.525,1.627,1.229,.838,2),sash(-4.902,3.525,1.063,1.229,.838),
    sash(-2.241,3.351,1.088,1.255,.823),sash(3.613,3.351,1.231,1.273,.827),sash(6.059,3.351,1.194,1.273,.827),
    sash(7.656,.884,.934,.344,.235,1,'plain',1),
    sash(4.976,-5.837,1.261,1.24,.868,2,'plain',2),sash(-2.069,-5.837,1.139,1.201,.91,1,'plain',2),
    sash(-7.528,-5.471,1.205,1.024,.777,2,'plain',2)],
  doors:[door(.715,3.351,.405,'storm',1.112,2.064),door(1.07,-5.837,.207,'glass',1.083,2.053,2)],
  porches:[stoop(.705,3.347,2.089,1.21,.405,0,0,'none',0,'rail iron')],
  dormers:[[1.134,-5.124,3.166,3.586,3.563,1.285,1.227,'plain',2,2]],
  vents:[[7.656,-1.227,5.012,.629,'rect',.596,1]],
  downspouts:[[7.656,3.038,2.605,1],[7.656,-5.488,2.6,1]],
  drive:[[9.463,-10.886,3.82],[9.547,-5.203,3.687],[9.614,4.112,3.612],[9.276,13.825,3.668]],
  walk:[[.71,4.519,1.173],[.713,5.817,1.194],[1.374,6.153,1.152],[8.092,5.838,1.157]],
  trees:[[6.887,7.564,5.213,0,.769],[-6.987,-7.186,7.092,0,.773]],
  shrubs:[[-8.839,4.418,.748,1.073],[-5.812,4.193,.57,.886],[4.881,3.949,.397,.432]],
  extra:{
    plan({patch}){
      patch([[7.483,13.761],[11.064,13.761],[12.241,16.175],[6.792,16.175]],-.005,0xbdb6ab,surface.stone)
      patch([[-3.453,-15.392],[10.019,-14.657],[11.317,-9.399],[-3.518,-9.118]],.008,0xbcb4a7,surface.stone)
      patch([[-3.518,-9.118],[11.317,-9.399],[11.364,-5.756],[-3.599,-5.76]],.008,0xbcb4a7,surface.stone)
    },
    collide(solid){
      solid(-.264,4.006,.067,1.292)
      solid(1.682,4.006,.067,1.292)
      solid(3.377,-6.303,.717,.749)
    },
    draw(m,b,near){
      m.place(b)
      if(near){
        vent(m,3.377,.012,-6.303,.671,.702,.672)
        m.box(3.976,5.495,-2.174,.219,.394,.237,iron)
      }else{
        m.box(1.07,0,-6.16,1.442,.207,.657,0xb1aaa1,concrete)
        shedRoof(m,-5.479,-3.677,-2.382,-5.581,2.724,2.304,finish.shingle,0x626061,white)
      }
    }
  }
})

// Only the red center section is enclosed on all four sides. The
// lower lean-tos have real openings and share the gravel turnaround.
const shedRoofColor=0x68676a,red=0x9e5947
const ends=[[-9.218,-5.381,2.039,2.514],[3.259,7.23,2.514,2.129]]
const redGarage=parcel(271,{
  turns:1.52848/turn,type:'garage',open:true,height:3.979,roofColor:shedRoofColor,
  outline:[-.994,-.117,16.448,10.356],
  plan({patch}){
    patch([[-9.297,-5.343],[7.315,-5.343],[7.454,11.739],[-9.118,11.982]],.004,0xbab0a0,surface.gravel)
    patch([[7.286,-1.259],[7.801,-1.284],[7.777,5.38],[7.29,5.61]],.005,0xbab0a0,surface.gravel)
  },
  collide(solid){
    solid(-1.061,-.117,8.64,10.356)
    for(const [l,r] of ends){
      solid(l<0?l:r,-.117,.139,10.356)
      solid((l+r)/2,-5.232,r-l,.126)
    }
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-1.061,-.117,8.64,10.356,2.376,1.426,{wall:red,roof:shedRoofColor,cover:finish.shingle})
      for(const x of [-3.154,1.012])bay(m,x,5.061,3.472,2.178,0xe5e1dc,0,white)
      for(const [l,r,a,c] of ends){
        const outer=l<0?l:r,h=Math.min(a,c)
        m.place(shift(b,0,0,turn))
        shedRoof(m,-5.266,5.487,r+.153,l-.153,c,a,finish.shingle,shedRoofColor,white)
        m.place(b)
        m.box(outer,-.028,-.117,.139,h-.019,10.356,red,metal)
        m.box(outer,.002,5.029,.168,h-.054,.157,white)
        m.box((l+r)/2,-.05,-5.232,r-l,h-.014,.126,red,metal)
        const p=[l,h-.083,-5.234],q=[r,h-.083,-5.234],t=[l<0?r:l,2.442,-5.234]
        m.face(p,q,t,null,metal,red)
        m.face(t,q,p,null,metal,red)
      }
    }else{
      for(const x of [-3.154,1.012])m.box(x,.013,5.263,3.525,.029,.561,0xbcb7ae,concrete)
      for(const z of [-2.486,1.727])m.box(-.376,3.664,z,.269,.294,.283,white)
      for(const x of [-9.22,7.23])m.box(x,.016,-5.218,.161,1.98,.163,white)
    }
  }
})

// A steep side ridge leaves room for the small high landing on the
// garden end. The front sill is angled slightly relative to the house.
const loftGarage=garage(272,{
  turns:.08134/turn,type:'garage',outline:[-.065,-1.259,10.174,8.196],
  eave:2.381,rise:3.168,shape:'side',wall:0xa4775c,skin:finish.brick,
  end:0xe2dfd7,endSkin:finish.siding,roof:0x525258,cover:finish.shingle,
  bays:[[-.721,5.532,2.145,0xd9d6ce]],entry:[3.613,white,false,.039,2.061],
  plan({patch}){
    patch([[-5.172,2.796],[5.038,2.796],[5.196,5.744],[-5.286,5.827]],.009,0xbab2a5,surface.stone)
  },
  collide(solid){
    solid(-5.839,-2.391,1.378,5.885)
  },
  extra(m,b,near){
    m.place(b)
    if(!near){
      m.box(-5.834,2.207,-.671,1.366,.153,2.406,0x8c765f,72,72,true)
      for(const z of [-1.798,.433])m.box(-6.428,0,z,.113,3.315,.116,0x86705c)
      for(const y of [2.528,3.201])m.box(-6.428,y,-.674,.072,.078,2.384,0xb19b80)
      m.place(shift(b,-5.153,-1.125,-turn))
      panel(m,0,2.36,.053,1.101,2.036,0,white)
      panel(m,0,2.393,.069,.968,1.916,finish.door,0xafa89a)
    }else{
      for(let i=0;i<12;i++)m.box(-5.834,0,-5.183+.287*i,1.356,(i+1)*.181,.288,0x978167,72,72)
      for(const y of [.207,.898]){
        const a=[-6.43,y,-5.204],q=[-6.43,y+2.36,-1.794]
        const c=[-6.43,q[1]+.064,q[2]],d=[-6.43,y+.064,a[2]]
        m.face(a,q,c,d,0,0xab9579)
        m.face(d,c,q,a,0,0xab9579)
      }
      m.box(-6.43,.011,-5.2,.113,.934,.116,0x86705c)
    }
    m.place(b)
  }
})

export const toddWest=[deckHouse,rampHouse,dormerHouse,redGarage,loftGarage]
