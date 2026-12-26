// Meadowview at Evans Lane. The two gray gables share a short covered passage.
// Farther up Evans, a narrow drive reaches an open single-bay outbuilding.
import {turn,shift,white,brick,shingle,concrete,rail,shrub,gable,shedRoof,panel,courses} from './kit.js'
import {shell,windowBay,door,stoop,bay,grille,gutter} from './lloydKit.js'
import {surface} from '../pavement.js'
const slate=0x4c5059,linen=0xded9c6,stone=0xc9c3b2,taupe=0x928575

function court(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.131,-.078,8.536,9.258,2.66,4.156,linen,16,slate,'front')
    // A garden gate behind the shallow covered passage.
    m.box(6.517,-.027,-4.483,4.269,1.722,.119,0x624f3d,4)
    shedRoof(m,4.376,8.694,.743,-2.978,2.421,2.785,2,0x7c7d7d,white)
    for(const x of [4.619,8.382])m.box(x,.007,.592,.118,2.347,.114,white)
    for(const x of [4.973,7.941])m.box(x,-.034,-4.493,.157,1.918,.161,0x54402f)
    // Driveway hoop on the verge, facing across the apron.
    m.place(shift(b,-4.337,9.029,turn))
    m.box(0,-.036,0,.133,3.616,.138,0x29282a)
    m.box(0,3.346,.249,.138,.115,.511,0x29282a)
    m.box(0,2.946,.548,1.449,.948,.102,0x34373b)
    panel(m,0,3.016,.607,1.306,.812,0,0xc6c1b7)
  }else{
    grille(m,.127,3.139,4.626,.893)
    for(const x of [-3.983,4.224])gutter(m,x,4.551,2.649)
    for(const z of [-2.408,.355])m.box(6.479,2.28-.098*z,z,4.146,.104,.116,0x565350)
    for(let i=0;i<7;i++)m.box(-7.532-.492*i,-.04,4.537-.25*i,.368,.071,.722,stone,concrete,concrete)
    m.place(shift(b,-4.337,9.029,turn))
    panel(m,0,3.084,.613,.619,.478,0,0x503f36)
    panel(m,0,3.139,.618,.519,.37,0,0xc6c1b7)
    for(let j=0;j<10;j++){
      const t=j*Math.PI/5
      m.place(shift(b,-3.397+.231*Math.cos(t),9.029-.231*Math.sin(t),t))
      m.box(0,3.05,0,.16,.042,.04,0xc75b37)
      if(!(j%2))m.box(0,2.716,0,.022,.34,.021,white)
    }
    m.place(shift(b,-4.337,9.029,turn))
    m.box(0,3.044,.695,.154,.056,.196,0xc75b37)
  }
  m.place(b)
  bay(m,near,.122,4.551,5.679,2.209,0xe5e4dc)
  m.place(shift(b,4.399,0,turn))
  door(m,near,.906,0,0x687075,.074,false)
  m.place(shift(b,-4.137,0,-turn))
  for(const x of [-2.761,2.722])windowBay(m,near,x,0,1.174,0,1.286,.915)
}
function bend(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.214,.28,8.936,14.184,2.814,4.711,0xc4b7a5,brick,slate,'front',shingle,linen)
    shell(m,b,4.229,-.178,3.166,4.803,2.732,3.732,0xc9bca9,brick,slate,'side',shingle,linen)
    m.box(.928,4.258,-3.208,.452,.808,.474,0x979698)
    m.box(.928,5.023,-3.208,.568,.098,.588,white)
    m.place(shift(b,4.682,0,turn))
    stoop(m,-4.573,0,3.413,1.506,.334)
    shedRoof(m,-6.616,-2.536,1.802,-.369,2.59,3.037,shingle,slate,white)
    for(const x of [-6.178,-2.894])m.box(x,.291,1.422,.112,2.237,.108,white)
  }else{
    for(const x of [-4.107,4.534])gutter(m,x,7.372,2.804)
    for(const x of [-3.52,-2.331,1.425,2.546,3.798])shrub(m,x,7.918,.481,.647)
    for(const z of [-4.697,-2.001,.531,3.114])m.box(-.523,4.258,z,.316,.259,.324,0x383737)
    grille(m,.229,3.537,7.445,.945)
    for(const z of [2.896,6.179])rail(m,5.448,.327,z,1.459,.923,white,.158)
    m.place(shift(b,6.107,0,turn))
    for(const x of [-5.731,-3.358])rail(m,x,.327,0,.926,.922,white,.158)
  }
  m.place(b)
  for(const x of [-2.063,2.279])windowBay(m,near,x,7.372,2.186,0,.856,1.418)
  m.place(shift(b,4.682,0,turn))
  door(m,near,-4.573,0,0x384745,.334)
  windowBay(m,near,4.383,0,1.804)
  m.place(shift(b,5.812,-.178,turn))
  windowBay(m,near,0,0,2.736,0,1.074,1.176)
  m.place(shift(b,0,-6.812,Math.PI))
  for(const x of [-2.524,-.226,1.969])windowBay(m,near,x,0,.878,0,1.014,1.253)
  m.place(shift(b,-4.254,0,-turn))
  door(m,near,-3.661,0,0x69695e,.146)
  if(!near)stoop(m,-3.661,0,1.584,.861,.146)
  for(const x of [.016,5.408])windowBay(m,near,x,0,1.63)
}

function shop(m,b,near){
  m.place(b)
  if(!near){
    // The sliding door and the smaller opening beside the jamb are both open.
    m.box(.584,-.048,4.346,5.402,.094,8.384,0x928e82,concrete,concrete)
    m.box(.584,.019,.294,5.258,2.379,.151,linen,16)
    m.box(3.144,.019,4.37,.138,2.379,8.132,linen,16)
    m.box(-1.976,.019,3.384,.138,2.379,6.161,linen,16)
    m.box(-1.976,.019,8.033,.138,2.379,.806,linen,16)
    m.box(-1.976,2.077,7.049,.138,.321,1.246,linen,16)
    for(const x of [-1.543,2.711])m.box(x,.023,8.374,1.004,2.382,.135,linen,16)
    m.box(.584,2.274,8.374,3.394,.162,.142,white)
    m.box(.584,2.393,4.379,5.384,.069,8.269,0xa29880)
    gable(m,.584,4.379,5.799,8.58,2.432,1.114,taupe,linen,white,16)
    for(const x of [-1.041,2.209])m.box(x,.011,8.473,.117,2.309,.101,white)
    m.box(.512,.057,.685,4.212,.791,.563,0x73543d,4)
    m.box(.512,.839,.685,4.31,.078,.654,0x4c4137)
  }else{
    for(const x of [-1.844,3.008])gutter(m,x,8.44,2.418)
    for(const z of [1.236,3.187,5.138,7.089])m.box(.584,2.269,z,5.068,.128,.103,0x806546)
    for(const x of [-.944,2.112])m.box(x,2.192,7.104,.048,.085,2.643,0x838588)
    for(const z of [6.247,6.729,7.211,7.693])m.box(.584,2.213,z,3.048,.045,.467,0xa8a79d)
    grille(m,.584,2.745,8.527,.691)
  }
}

function longSlope(m,b,near){
  const tint=0xa16b55,trim=0xe2dccd
  m.place(b)
  if(!near){
    m.box(-.53,-.042,.865,10.095,.389,12.253,0xb4ac9c,concrete)
    // The rear slope is more than three metres longer than the front.
    for(const s of [-1,1]){
      m.place(shift(b,-.53,.865+s*6.087,s===1?0:Math.PI))
      courses(m,0,.321,0,10.04,2.326,tint)
      m.place(shift(b,-.53+s*5.02,0,s*turn))
      courses(m,-s*.865,.321,0,12.174,2.326,tint)
      m.face([s>0?-6.962:-5.232,2.644,0],[s>0?5.232:6.962,2.644,0],[-2.492*s,4.691,0],null,16,trim)
    }
    m.place(b)
    m.box(-.53,2.581,.865,10.383,.092,12.544,trim)
    shedRoof(m,-5.898,4.838,7.306,2.492,2.674,4.818,shingle,taupe,trim)
    shedRoof(m,-5.898,4.838,2.492,-5.592,4.818,2.674,shingle,taupe,trim)
    m.box(1.517,3.889,.458,.233,1.784,.242,0x574f48)
    m.box(1.517,5.56,.458,.366,.135,.369,0x423f3d)
    stoop(m,3.225,6.952,2.047,1.294,.248)
  }else{
    for(const x of [-5.383,4.361])gutter(m,x,6.952,2.598)
    for(const x of [-4.889,-3.688,-2.714,-.294,.785,1.692])shrub(m,x,7.649,.426,.575)
  }
  door(m,near,3.225,6.952,0x4e4636,.248)
  windowBay(m,near,-3.53,6.952,1.796,0,.902,1.342)
  windowBay(m,near,.077,6.952,2.293,0,.902,1.342)
  m.place(shift(b,4.49,0,turn))
  door(m,near,-.88,0,0x655d52,.199)
  if(!near)stoop(m,-.88,0,1.887,.844,.199)
  for(const x of [-4.697,2.976])windowBay(m,near,x,0,1.637,0,1.022,1.183)
  if(near)grille(m,-2.49,3.398,.048,.835)
  m.place(shift(b,-5.55,0,-turn))
  for(const x of [-2.759,1.066,4.537])windowBay(m,near,x,0,1.289)
  m.place(shift(b,0,-5.222,Math.PI))
  for(const x of [-2.908,.286,3.488])windowBay(m,near,x,0,1.411,0,1.11,1.116)
}

// The little gambrel roof stands by itself on the grass across the yard.
function garden(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.044,0,3.372,2.265,3.491,0xd7d5c7,16)
    const eave=2.209,breakY=3.034,peak=3.406
    const profile=[[-1.839,eave],[-1.21,breakY],[0,peak],[1.21,breakY],[1.839,eave]]
    for(let i=1;i<profile.length;i++){
      const [x,y]=profile[i-1],[u,v]=profile[i]
      m.face([x,y,1.876],[u,v,1.876],[u,v,-1.876],[x,y,-1.876],shingle,0x88857c)
      for(const s of [-1,1]){
        const z=s*1.877
        m.face([s*x,y-.089,z],[s*u,v-.089,z],[s*u,v,z],[s*x,y,z],0,white)
      }
    }
    for(const s of [-1,1]){
      m.place(shift(b,0,1.747*s,s<0?Math.PI:0))
      m.face([-1.837,2.166,0],[1.837,2.166,0],[1.21,3.035,0],[-1.21,3.035,0],16,0xd7d5c7)
      m.face([-1.21,3.029,0],[1.21,3.029,0],[0,peak,0],null,16,0xd7d5c7)
    }
    m.place(b)
    panel(m,0,.033,1.771,2.19,2.096,0,white)
    for(const x of [-.516,.516])panel(m,x,.083,1.784,.987,1.961,16,0xc3c0b4)
  }else{
    for(const x of [-1.607,1.607])m.box(x,-.027,1.754,.088,2.266,.066,white)
    for(const x of [-.961,-.072,.072,.961]){
      m.box(x,1.126,1.829,.079,.172,.04,0x4d493f)
      if(Math.abs(x)>.5)for(const y of [.345,1.763])m.box(x,y,1.822,.136,.053,.039,0x4d493f)
    }
    for(const h of [.191,1.017,1.931])m.box(0,h,1.802,2.057,.085,.042,white)
    grille(m,0,2.582,1.789,.713)
  }
}

export const meadowEntry=[
 {x:286.44,z:-416.162,angle:.947,open:true,draw:garden,
  newFootprint:{type:'shed',w:3.372,d:3.491,height:3.406,roofColor:0x88857c},
  collide(solid){solid(0,0,3.372,3.491)}},
 {x:282.14,z:-372.04,angle:-.588,open:true,draw:court,outline:[.131,-.078,8.536,9.258],
  collide(solid,post){
    solid(.131,-.078,8.536,9.258)
    solid(6.517,-4.483,4.269,.119)
    for(const x of [4.619,8.382])post(x,.592,.086)
    post(-4.337,9.029,.104)
  },
  plan({area,patch}){
    patch([[-3.811,4.428],[4.514,4.428],[3.841,18.773],[-4.111,18.185]],-.014,0xcac2ac,surface.stone)
    patch([[-6.017,-4.756],[-4.111,-4.756],[-3.738,4.484],[-6.655,4.484]],-.012,0xc8bfac,surface.stone)
    patch([[-6.655,4.484],[-3.738,4.484],[-3.987,8.852],[-6.737,5.663]],-.012,0xc8bfac,surface.stone)
    area(6.491,-.093,4.352,8.882,0,0xbcae98,surface.stone,-.013)
    area(6.171,4.376,4.013,.964,0,0xb6ae9f,surface.stone,-.01)
    area(-6.319,4.893,1.938,1.274,0,0xb6ac99,surface.stone,-.009)
  }},
 {x:291.35,z:-362.59,angle:-.44306,rotation:-.14494,open:true,draw:bend,
  outline:[.214,.28,8.936,14.184],
  collide(solid){
    solid(.214,.28,8.936,14.184)
    solid(4.229,-.178,3.166,4.803)
    for(const z of [2.896,6.179])solid(5.448,z,1.459,.108)
    for(const z of [3.358,5.731])solid(6.107,z,.107,.926)
  },
  plan({patch}){
    // The concrete path bends around the corner landing.
    const sections=[[6.061,3.92,6.061,5.214],[7.167,4.376,6.337,5.41],
      [8.178,5.989,7.041,6.59],[8.682,8.121,7.392,8.325],
      [8.966,12.086,7.681,11.949],[8.931,15.611,7.656,15.587],[8.721,17.761,7.439,17.733]]
    for(let i=1;i<sections.length;i++){
      const [x,z,u,v]=sections[i-1],[X,Z,U,V]=sections[i]
      patch([[x,z],[X,Z],[U,V],[u,v]],-.013,0xd6cebc,surface.stone)
    }
  }},
 {x:304.45,z:-417.72,angle:.90408,open:true,draw:shop,outline:[.584,4.379,5.258,8.132],
  collide(solid){
    solid(.584,.294,5.258,.151)
    solid(3.144,4.37,.138,8.132)
    solid(-1.976,3.384,.138,6.161)
    solid(-1.976,8.033,.138,.806)
    for(const x of [-1.543,2.711])solid(x,8.374,1.004,.135)
    solid(.512,.685,4.212,.563)
  }},
 {x:316.99,z:-396.93,angle:.96589,open:true,draw:longSlope,outline:[-.53,.865,10.04,12.174],
  collide(solid){solid(-.53,.865,10.04,12.174)},
  plan({patch,area}){
    patch([[6.942,-13.946],[12.85,-13.491],[12.537,-3.506],[6.473,-3.695]],-.012,0x91908b,surface.old)
    patch([[6.473,-3.695],[12.537,-3.506],[11.914,7.225],[6.172,7.018]],-.012,0x898886,surface.old)
    patch([[6.172,7.018],[11.914,7.225],[10.983,18.783],[5.711,18.865]],-.012,0x838385,surface.old)
    patch([[5.711,18.865],[10.983,18.783],[12.076,20.213],[4.687,20.287]],-.012,0x818282,surface.old)
    area(6.101,.876,3.169,1.293,0,stone,surface.stone,-.008)
    area(4.786,8.238,4.19,1.331,0,0xbcb3a3,surface.stone,-.009)
    area(6.174,-15.113,2.835,1.199,.062,stone,surface.stone,-.016)
  }}
]
