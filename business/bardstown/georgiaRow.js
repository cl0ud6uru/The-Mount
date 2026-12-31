import {turn,shift,white,iron,concrete,hip,panel} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,door,sash,stoop,hall} from './architecture.js'

const trim='#efece3',stone=0xbeb9ad,board=63

// The two gray roofs turn out over the left bedrooms. The short return
// has its own ridge running back to the valley at the inside corner.
function offsetHip(left,step,right,back,front,nose,eave,slope,roof){
  const a=.295,y=eave-.135,r=(front-back)/2,s=(step-left)/2
  const blocks=[
    [(left+step)/2,(back+nose)/2,step-left-2*a,nose-back-2*a,y,r*slope+.135,'flat'],
    [(step+right)/2-a,(back+front)/2,right-step,front-back-2*a,y-.012,r*slope+.135,'flat']
  ]
  function draw(m){
    const at=(x,z,t=0)=>[x,eave+t*slope,z]
    const A=at(left,nose),B=at(step,nose),C=at(step,front),D=at(right,front)
    const E=at(right,back),F=at(left,back),G=at(left,front)
    const P=at(left+r,front-r,r),Q=at(right-r,front-r,r)
    const U=at(left+s,nose-s,s),V=at(left+s,front-s,s)
    const end=finish.hipEnd
    m.face(A,B,U,null,end,roof)
    m.face(B,C,V,U,finish.shingle,roof)
    m.face(C,D,Q,P,finish.hip,roof)
    m.face(C,P,V,null,finish.shingle,roof)
    m.face(D,E,Q,null,end,roof)
    m.face(E,F,P,Q,finish.hip,roof)
    m.face(F,G,V,null,end,roof)
    m.face(F,V,P,null,end,roof)
    m.face(G,A,U,V,finish.shingle,roof)
    // A closed fascia and soffit under both eaves.
    const lower=p=>[p[0],eave-.163,p[2]]
    const edge=[A,B,C,D,E,F,G]
    edge.forEach((p,i)=>{
      const q=edge[(i+1)%edge.length]
      m.face(lower(p),lower(q),q,p,0,white)
    })
    m.face(lower(A),lower(G),lower(C),lower(B),0,white)
    m.face(lower(G),lower(F),lower(E),lower(D),0,white)
  }
  return {blocks,draw}
}

// Small timber garden buildings are part of their lots. The broad doors
// face the houses. Keep the paired sheds on their own sides of the fence.
function shed(m,b,[x,z,w,d,eave,rise,wall,roof],near){
  const face=z+d/2
  if(!near){
    hall(m,b,x,z,w,d,eave,rise,{shape:'gambrel',wall,roof,skin:board,trim:0xd6cbbb})
    m.box(x,.046,face+.031,1.807,1.974,.067,0xd5cdbc)
    panel(m,x,.066,face+.071,1.678,1.869,board,wall)
  }else{
    m.box(x,.052,face+.092,.049,1.921,.055,0xd6cbbb)
    for(const side of [-1,1])for(const y of [.389,1.599])
      m.box(x+side*.722,y,face+.092,.214,.065,.042,iron)
  }
}

const first=offsetHip(-6.053,-.073,8.374,-5.298,3.784,4.997,2.705,.312,0x75777a)
const last=offsetHip(-5.824,-1.019,8.228,-5.269,3.741,4.797,2.889,.317,0x787673)
const sheds=[
  [7.58,-9.867,3.114,4.187,2.154,1.181,0x866e5d,0x735246],
  [-6.34,-10.082,2.617,4.49,2.195,1.126,0x76675c,0x74716b],
  [-4.176,-9.681,3.379,4.497,2.656,1.321,0xc8b38f,0x827d74]
]

const gravel=home(262,{
  turns:.108/turn,skin:'brick',wall:'#9d6a51',roof:'#75777a',trim,door:'#825841',infill:false,
  blocks:first.blocks,
  windows:[sash(-3.177,4.702,1.121,1.287,.856),sash(.949,3.492,1.115,1.271,.863),
    sash(5.861,3.492,1.813,1.175,.97,2,'plain'),
    sash(-2.283,-5.003,1.181,1.077,.993,1,'plain',2),sash(2.852,-5.006,1.205,1.088,.987,1,'plain',2),
    sash(5.976,-5.006,1.275,1.068,1.011,1,'plain',2)],
  doors:[door(2.891,3.492,.226,'storm',.971,2.04),door(8.082,.812,.179,'glass',.963,2.031,1)],
  porches:[stoop(2.891,3.489,1.416,1.121,.225,2.512,0,'none',0)],
  drive:[[9.483,-6.817,2.687],[9.462,4.889,2.676],[9.221,8.473,2.864],
    [7.167,12.227,2.997],[6.681,15.227,2.977],[6.546,16.84,3.774]],
  walk:[[2.886,4.699,1.061],[2.971,6.08,1.056],[6.781,6.032,1.055],[8.415,6.122,1.059]],
  downspouts:[[-5.632,4.702,2.564],[7.887,3.492,2.551]],
  extra:{
    plan({patch,area}){
      // Flare clear of the existing speed-limit post at (8.44,15.23).
      patch([[2.602,6.325],[10.476,5.698],[10.592,12.16],[2.514,12.16]],.006,0xb2a798,surface.gravel)
      patch([[2.514,12.16],[6.766,12.16],[6.773,16.343],[5.433,16.354]],.006,0xb2a798,surface.gravel)
      area(7.281,-5.824,2.767,1.601,0,stone,surface.stone,.009)
    },
    collide(solid){
      solid(...sheds[0].slice(0,4))
      solid(10.954,-7.698,.107,8.336)
    },
    draw(m,b,near){
      m.place(b)
      shed(m,b,sheds[0],near)
      if(!near){
        first.draw(m)
        m.place(shift(b,10.954,-7.698,turn))
        m.box(0,.016,0,8.336,1.543,.107,0x6e584d,board)
      }else{
        for(const x of [-1.229,.761,2.732])m.box(x,3.968,-1.115,.271,.173,.284,iron)
        m.box(8.341,.003,.812,.522,.176,1.205,stone,concrete,concrete)
      }
    }
  }
})

// The middle house has a dark side drive. Paving narrows beyond the
// landscaped entrance and leads to the pale patio behind the kitchen.
const gable=home(263,{
  turns:-.017/turn,skin:'brick',wall:'#a36a49',roof:'#806757',trim,shutter:'#efebe4',door:'#e1ddd5',infill:false,
  blocks:[[1.084,-.5675,13.908,8.585,2.747,1.417,'side']],
  gables:[[-2.962,3.761,4.954,3.495,2.724,1.022,'brick','#a36a49']],
  windows:[sash(-3.118,3.725,1.135,1.369,.901,1,'shutters'),sash(-.083,3.725,1.137,1.376,.894,1,'shutters'),
    sash(5.793,3.725,1.967,1.211,.983,2,'plain'),sash(-3.752,-4.86,1.167,1.251,.937,1,'plain',2),
    sash(-.714,-4.86,1.177,1.18,1.007,1,'plain',2),sash(5.172,-4.86,1.913,1.177,.984,2,'plain',2)],
  doors:[door(2.263,3.725,.217,'storm',1.024,2.036),door(2.481,-4.86,.34,'glass',1.036,2.062,2)],
  porches:[stoop(2.263,3.724,1.583,1.167,.217,2.513,0,'none',0),
    stoop(2.481,-4.858,1.644,1.225,.337,2.523,0,'none',0,'open',2)],
  paving:'asphalt',
  drive:[[9.483,-12.786,2.946],[9.641,-6.012,3.084],[9.687,3.248,3.143],
    [9.577,6.127,3.366],[8.299,9.672,5.478],[8.232,14.465,5.475],[8.285,16.304,5.936]],
  walk:[[2.263,4.977,1.112],[2.374,5.984,1.108],[5.132,6.217,1.111],[8.448,6.456,1.119]],
  shrubs:[[-5.288,4.771,.41,.519],[-3.171,4.932,.422,.563],[-1.592,5.249,1.047,1.513],
    [.823,5.127,.441,.515],[3.982,4.527,.276,.372],[5.776,4.553,.269,.352],[7.059,4.564,.248,.353],
    [1.985,7.683,.741,1.049],[3.516,7.658,.366,.466],[5.122,7.581,.464,.772]],
  extra:{
    plan({area}){
      area(5.426,4.527,4.437,1.235,0,0x44372d,surface.old,.008)
      area(2.522,-8.428,4.572,4.179,0,0xd2cec5,surface.stone,.008)
      area(6.455,-8.965,3.472,1.147,0,stone,surface.stone,.013)
    },
    collide(solid){
      solid(...sheds[1].slice(0,4))
      solid(-1.591,5.262,1.018,.811)
      solid(5.426,4.527,4.437,1.235)
      for(const x of [.467,4.538])solid(x,-9.039,.369,2.418)
    },
    draw(m,b,near){
      m.place(b)
      shed(m,b,sheds[1],near)
      if(!near){
        for(const x of [.467,4.538]){
          m.box(x,.016,-9.039,.353,.349,2.418,stone,concrete)
          m.box(x,.365,-9.039,.446,.085,2.499,white)
        }
      }else{
        m.box(5.426,.007,5.123,4.523,.154,.091,stone,concrete)
        for(const x of [3.209,7.643])m.box(x,.007,4.494,.082,.154,1.164,stone,concrete)
        m.box(6.922,3.231,-3.291,.168,.734,.175,iron)
        m.box(6.922,3.946,-3.291,.344,.093,.331,iron)
        m.box(2.918,4.183,-.368,.251,.146,.252,iron)
      }
    }
  }
})

// On the southern lot the side steps and rear shelter are reached off
// the concrete drive. Spaced pavers link the shelter to the garden shed.
const shelter=home(264,{
  turns:.019/turn,skin:'brick',wall:'#99634a',roof:'#787673',trim,door:'#e9e3d8',infill:false,
  blocks:last.blocks,
  windows:[sash(-3.066,4.502,1.256,1.269,.949),sash(.701,3.449,1.148,1.261,.963),
    sash(5.478,3.449,1.864,1.163,1.046,2,'plain'),
    sash(-3.152,-4.974,1.232,1.178,.969,1,'plain',2),sash(3.661,-4.977,1.349,1.146,.977,1,'plain',2)],
  doors:[door(3.122,3.449,.383,'storm',.986,2.021),door(7.936,-1.284,.512,'glass',.974,2.021,1)],
  porches:[stoop(3.122,3.446,1.421,1.272,.383,2.576,0,'none',0),
    stoop(7.932,-1.284,1.327,.544,.512,2.58,0,'none',0,'open',1)],
  drive:[[9.823,-7.551,3.257],[9.759,-3.924,3.312],[9.704,3.87,3.381],
    [9.499,10.014,3.302],[9.481,14.362,3.304],[9.471,16.321,4.507]],
  walk:[[3.122,4.803,1.121],[3.122,6.066,1.142],[7.989,6.056,1.138],[8.771,5.828,1.137]],
  shrubs:[[.781,4.231,.444,.608],[5.216,4.279,.394,.495],[6.674,4.239,.327,.387]],
  extra:{
    plan({area}){
      area(6.226,-6.274,3.984,2.573,0,stone,surface.stone,.009)
      for(let i=0;i<11;i++)area(-3.931+i*.788,-6.567+.034*i,.466,.457,.041,0xc7c5b9,surface.stone,.014)
    },
    collide(solid,post){
      solid(...sheds[2].slice(0,4))
      for(const x of [4.488,7.606])for(const z of [-7.39,-5.169])post(x,z,.051)
    },
    draw(m,b,near){
      m.place(b)
      shed(m,b,sheds[2],near)
      if(!near){
        last.draw(m)
        for(const x of [4.488,7.606])for(const z of [-7.39,-5.169])m.box(x,.01,z,.064,1.989,.063,white)
        hip(m,6.047,-6.28,3.456,2.522,2.093,.321,0xeae6e0,0,white)
      }else{
        for(const x of [-1.209,.823,3.041])m.box(x,4.178,-.963,.294,.197,.332,iron)
      }
    }
  }
})

export const georgiaRow=[gravel,gable,shelter]
