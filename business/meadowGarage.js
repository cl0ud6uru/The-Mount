// Corner of Evans and Meadowview. The farm-style garage at the end of the
// drive is a separate roof from the little two-door garage on Meadowview.
import {turn,shift,white,metal,brick,concrete,panel,gable,shrub} from './kit.js'
import {surface} from '../pavement.js'
import {shell,windowBay,door,stoop,gutter,grille,chimney,bay} from './lloydKit.js'

const cream=0xe8e0d1,mulberry=0x694241,gray=0x817a73,stone=0xb5afa2,blue=0x567599
const angle=.9611236732051034
const front=5.77
function corner(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-.185,1.014,14.836,9.512,2.937,4.92,0xcaaaa0,brick,gray)
    chimney(m,5.127,2.816,3.67,5.301,0xa07e6d)
    gable(m,-1.823,5.704,2.883,3.389,2.703,.824,gray,white,white,16)
    stoop(m,-1.823,front,2.477,1.6,.277)
    for(const x of [-2.975,-.671])m.box(x,.264,7.161,.157,2.473,.157,white)
  }else{
    for(const x of [-7.471,7.069])gutter(m,x,front,2.952)
    grille(m,-1.823,3.018,7.277,.929)
    for(const x of [-6.983,-5.967,-4.691,-3.719,-.081,1.582,3.253,4.779,6.362]){
      const r=.293+.062*Math.cos(x*3.17)
      shrub(m,x,6.442,r,.49+.134*Math.sin(x*1.3))
    }
    for(const x of [-5.823,-4.62,-2.78,.91,2.55,4.505]){
      m.box(x,4.736,.523,.128,.286,.126,0x555555)
      m.box(x,4.986,.523,.221,.055,.221,0x79736d)
    }
  }
  door(m,near,-1.823,front,0x61746b,.277,false)
  for(const x of [-5.587,.885,3.424])windowBay(m,near,x,front,1.097,mulberry,.954,1.363)
  windowBay(m,near,5.979,front,1.885,0,.724,1.577)
  m.place(shift(b,7.233,1.014,turn))
  door(m,near,-1.308,0,0x495653,.23)
  if(!near)stoop(m,-1.308,0,1.632,.742,.231)
  windowBay(m,near,1.243,0,1.491,0,.83,1.443)
  windowBay(m,near,3.288,0,1.253,0,.83,1.443)
  m.place(shift(b,-7.603,1.014,-turn))
  windowBay(m,near,-1.989,0,1.174)
  windowBay(m,near,1.867,0,1.131)
  m.place(shift(b,0,-3.742,Math.PI))
  for(const x of [-5.2,-2.47,1.347,4.59])windowBay(m,near,x,0,1.337,0,1.075,1.182)
  // The white privacy fence runs down the east side of the service lane.
  m.place(b)
  if(!near){
    m.box(-9.252,-.025,-21.64,.107,1.833,45.38,white,16)
    m.box(-11.341,-.025,-44.331,4.18,1.833,.104,white,16)
  }else{
    m.box(-9.252,1.805,-21.64,.151,.084,45.423,cream)
    for(let i=0;i<=16;i++){
      const z=1.051-i*2.8361
      m.box(-9.252,-.024,z,.143,1.97,.146,cream)
      m.box(-9.252,1.937,z,.177,.056,.174,white)
    }
  }
  // A low equipment trailer on the fence side leaves a full clear lane.
  m.place(shift(b,-10.786,-19.8))
  const red=0xac3d30
  if(!near){
    m.box(0,.338,0,2.064,.524,5.608,red,metal)
    m.box(0,.862,-1.83,1.94,.781,1.812,red,metal)
    m.box(0,1.638,-1.83,1.986,.09,1.855,cream)
    m.box(0,.843,.817,1.901,.086,3.408,0x727476,metal)
    for(const x of [-1.049,1.049])for(const z of [-.591,.421])m.box(x,-.015,z,.186,.654,.732,0x383736)
  }else{
    for(const x of [-.931,.931]){
      m.box(x,1.285,.831,.074,.048,3.428,red)
      for(const z of [-.903,.836,2.533])m.box(x,.929,z,.068,.365,.078,red)
      panel(m,x,.453,2.815,.126,.146,0,0xffb478)
    }
    m.box(0,.387,3.328,.113,.17,1.059,0x696966)
    m.box(0,.95,-1.783,1.992,.116,1.78,cream)
  }
}
function detached(m,b,near){
  if(!near)shell(m,b,-.435,1.11,7.04,6.662,2.412,3.801,0xddd8c6,16,0x77736e,'side')
  m.place(shift(b,3.085,1.11,turn))
  for(const x of [-1.491,1.491])bay(m,near,x,0,2.473,2.123,0xe2deda)
  m.place(shift(b,-.435,4.441))
  door(m,near,-.798,0,0x837363,.068,false)
  windowBay(m,near,1.489,0,.97,0,1.031,.939)
  if(near){
    m.place(shift(b,3.085,1.11,turn))
    grille(m,0,2.928,.09,.849)
  }
}
function workshop(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,0,0,13.117,9.973,3.965,5.872,0xdedcd5,16,blue,'side',metal)
    m.box(0,-.035,0,13.134,.89,9.993,0x435e81,metal)
    m.box(0,5.664,0,.596,.575,.543,0x7189a3,metal)
    gable(m,0,0,.735,.724,6.198,.18,blue,white)
    // The blue tool locker lies outside the main gable.
    shell(m,b,-7.962,-1.373,2.668,4.732,2.107,2.702,0x516783,16,0x8b8c88,'front',metal)
  }else{
    for(let i=-7;i<=7;i++)for(const s of [-1,1]){
      const x=i*.89,z=s*5.231,y=4.128
      const a=[x-.015,5.883,0],c=[x+.015,5.883,0],d=[x+.015,y,z],e=[x-.015,y,z]
      if(s>0)m.face(e,d,c,a,0,0x7a92a8)
      else m.face(a,c,d,e,0,0x7a92a8)
    }
    m.place(b)
    for(const x of [-6.413,6.413])gutter(m,x,4.9865,3.938)
    for(const x of [-8.791,-7.133]){
      m.box(x,.068,1.039,.066,1.962,.065,white)
      m.box(x,.938,1.065,.135,.068,.067,0x424c4f)
    }
    m.box(-7.962,.045,1.021,.067,2,.084,white)
  }
  m.place(b)
  door(m,near,-4.645,4.9865,white,.052,false)
  for(const x of [-1.045,3.415])bay(m,near,x,4.9865,3.497,3.172,0xf0ede5,true)
  if(near)for(const x of [-6.29,-3.576,.912,6.195])m.box(x,.78,5.017,.099,3.134,.085,white)
}
function gardenBarn(m,b,near){
  if(!near){
    shell(m,b,0,0,3.217,5.019,1.962,3.01,0xb49579,16,0x9e4534,'front',metal)
    panel(m,0,.064,2.535,2.287,1.832,0,0x815e47)
    for(const x of [-.554,.554])panel(m,x,.106,2.55,1.045,1.693,16,0xc7ac8b)
    m.box(0,-.03,3.072,2.399,.132,1.111,0xa99481,concrete)
  }else{
    m.place(b)
    for(const x of [-1.115,0,1.115])m.box(x,.079,2.578,.062,1.826,.067,0x6c4638)
    for(const y of [.175,1.734])m.box(0,y,2.573,2.275,.085,.071,0x735047)
  }
}
export const meadowGarage=[
  {x:246.49,z:-329.17,angle:2.64487,cleared:true,open:true,draw(){}},
  {x:270.28,z:-331.15,angle:2.53192,rotation:-turn,outline:[-.185,1.014,14.836,9.512],open:true,draw:corner,
   collide(solid,post){
     solid(-.185,1.014,14.836,9.512)
     for(const x of [-2.975,-.671])post(x,7.161,.116)
     solid(-9.252,-21.64,.151,45.411)
     solid(-11.341,-44.331,4.2,.12)
     solid(-10.786,-19.8,2.22,5.65)
     solid(-10.786,-16.47,.126,1.028)
   },
   plan({patch,area}){
     area(7.442,2.348,1.076,10.257,0,stone,surface.stone,-.009)
     area(12.46,2.333,10.126,1.233,0,stone,surface.stone,-.007)
     area(2.799,8.267,10.345,1.127,0,stone,surface.stone,-.009)
     area(-.18,6.746,14.763,1.795,0,0x897660,surface.gravel,-.006)
     patch([[-1.144,-19.411],[19.312,-19.023],[19.118,-13.827],[-1.162,-12.621]],-.011,0x6b6a68,surface.old)
     area(3.212,-16.012,6.761,6.74,0,0x797778,surface.old,-.009)
     patch([[-16.586,4.377],[-9.112,4.377],[-10.722,19.927],[-15.501,19.927]],-.012,0x898781,surface.old)
     patch([[-15.501,19.927],[-10.722,19.927],[-9.94,20.801],[-16.092,20.762]],-.009,0x9e9a90,surface.old)
     patch([[-17.182,-10.46],[-9.261,-10.46],[-9.112,4.377],[-16.586,4.377]],-.011,0xb6b1a5,surface.gravel)
     patch([[-17.182,-10.46],[-19.4,-17.626],[-9.314,-17.626],[-9.261,-10.46]],-.011,stone,surface.gravel)
     patch([[-19.4,-17.626],[-26.913,-28.174],[-9.374,-28.174],[-9.314,-17.626]],-.011,stone,surface.gravel)
     patch([[-26.913,-28.174],[-27.369,-34.056],[-9.375,-34.056],[-9.374,-28.174]],-.011,stone,surface.gravel)
     area(-11.482,-38.856,4.159,9.65,0,stone,surface.gravel,-.009)
     area(-13.874,-2.255,5.806,13.197,0,0xc1bcac,surface.stone,-.008)
     // Match the adjoining house's front walk and the side landing.
     patch([[-17.683,-5.151],[-15.917,-5.151],[-15.922,-3.668],[-17.681,-3.681]],-.006,0xbab4a7,surface.stone)
     patch([[-17.686,5.468],[-15.969,5.451],[-15.92,6.676],[-17.704,6.673]],-.007,0xbab4a7,surface.stone)
     area(-20.113,-32.644,13.64,2.432,0,0xbbb4a6,surface.stone,-.006)
   }},
  {x:254.25,z:-337.54,angle:2.51931,rotation:-turn,outline:[-.435,1.11,7.04,6.662],open:true,draw:detached,collide(solid){solid(-.435,1.11,7.04,6.662)}},
  {x:226.787,z:-336.168,angle,open:true,draw:workshop,newFootprint:{type:'shed',w:13.117,d:9.973,height:5.872,roofColor:blue},
    collide(solid){solid(0,0,13.117,9.973);solid(-7.962,-1.373,2.668,4.732)}},
  {x:249.11,z:-348.29,angle,open:true,draw:gardenBarn,newFootprint:{type:'shed',w:3.217,d:5.019,height:3.01,roofColor:0x9e4534},
    collide(solid){solid(0,0,3.217,5.019)}}
]
