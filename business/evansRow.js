// Evans Lane, opposite Lloyd Court. Roof planes follow the Kentucky
// elevation returns. The two northern houses share one flared entrance.
import {shift,turn,gable,shingle,panel,concrete,shrub} from './kit.js'
import {surface} from '../pavement.js'
const white=0xf4f1e8,ivory=0xe9e3d5,umber=0x69463d,soot=0x414241,
  plum=0x75443d,pea=0x777667,stone=0xb9afa0,grey=0x878989
const both=[-1,1]

function wall(m,x,z,w,d,h,tint){
  m.box(x,-.056,z,w+.027,.308,d+.032,0xa99c8b,concrete)
  m.box(x,.247,z,w,h-.247,d,tint,16)
}
function slab(m,x,z,w,d,t=.238){
  m.box(x,-.018,z,w,t+.018,d,stone,concrete,concrete)
}
function sash(m,x,z,near,w=1.004,shutter=null,y=.837,h=1.311,n=1){
  if(!near){
    m.box(x,y,z+.027,w,h,.091,white)
    const span=(w-.064)/n
    for(let i=0;i<n;i++)panel(m,x+(i+.5-n/2)*span,y+.062,z+.08,span-.061,h-.123,87)
    if(shutter)for(const s of both)
      m.box(x+s*(w*.5+.146),y,z+.029,.244,h,.057,shutter,5)
    return
  }
  m.box(x,y-.047,z+.056,w+.089,.066,.184,white)
  m.box(x,y+h-.043,z+.057,w+.063,.067,.094,white)
  if(n>1)m.box(x,y+.07,z+.087,.051,h-.124,.035,white)
}
function doorstep(m,x,z,tint,near){
  if(!near){
    m.box(x,.208,z+.027,1.109,2.129,.111,white)
    panel(m,x,.255,z+.09,.968,2.012,0,tint)
    panel(m,x,1.17,z+.103,.711,.922,81)
    return
  }
  for(const a of [.522,.813])panel(m,x,a,z+.119,.682,.217,0,0x393a3a)
  for(const s of both)m.box(x+.343*s,.455,z+.124,.053,1.682,.049,ivory)
  for(const a of [.444,1.161,2.079])m.box(x,a,z+.121,.704,.052,.049,ivory)
  m.box(x+.391,1.088,z+.148,.069,.142,.091,0xc3a779)
  m.box(x,.238,z+.402,.957,.017,.426,0x63564b)
  m.box(x-.752,1.745,z+.084,.161,.327,.172,soot)
  m.box(x-.752,1.791,z+.179,.108,.207,.043,0xffe3b0)
}
function pipes(m,z,y,...xs){
  for(const x of xs){
    m.box(x,.068,z+.056,.086,y-.078,.092,white)
    m.box(x,.069,z+.139,.124,.084,.291,0xd6d4cc)
  }
}
function cap(m,x,y,z,tint=soot){
  m.box(x,y-.181,z,.269,.222,.214,tint)
  m.box(x,y+.032,z,.341,.066,.287,tint)
}
// Single pitches tuck behind the higher ridge. Close the underside and
// rake boards so the projecting porch edges remain visible from below.
function single(m,x,w,a,b,h,y,tint,cheeks=false){
  const L=x-w/2,R=x+w/2,T=.119
  const points=[[L,y,b],[R,y,b],[R,h,a],[L,h,a]]
  if(b<a)points.reverse()
  const under=points.map(([u,v,t])=>[u,v-T,t])
  m.face(...points,shingle,tint)
  m.face(...under.toReversed(),0,ivory)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    m.face(under[i],under[j],points[j],points[i],0,white)
  }
  if(cheeks)for(const s of both){
    const u=x+(w/2-.206)*s
    const tri=[[u,y-T-.075,a],[u,y-T-.075,b],[u,h-T,a]]
    if((b-a)*s>0)tri.reverse()
    m.face(...tri,null,16,white)
  }
}
function porch(m,x,z,width,peak,near){
  if(!near){
    slab(m,x,z+.881,width-.162,1.83)
    slab(m,x,z+1.96,1.433,.392,.119)
    gable(m,x,z+.458,width+.239,3.182,2.561,peak-2.693,0x5d6162,white,white,16)
    m.box(x,2.396,z+1.668,width,.167,.185,ivory)
    for(const s of both)m.box(x+s*(width/2-.171),.226,z+1.648,.119,2.207,.119,white)
    return
  }
  for(const s of both){
    const u=x+s*(width/2-.171)
    for(const y of [.237,2.292])m.box(u,y,z+1.648,.179,.119,.179,white)
    m.box(u,2.424,z+.839,.114,.129,1.618,ivory)
  }
}

// Detached brown gable reached by the pair of grass-separated wheel tracks.
// This sits behind the first house, clear of the next lot's western approach.
const garage={x:-2.645,z:-15.078,w:6.582,d:7.411}
function outbuilding(m,b,near){
  const {x,z,w,d}=garage
  m.place(shift(b,x,z,turn))
  if(!near){
    wall(m,0,0,w,d,2.342,0xfdf7ef)
    gable(m,0,0,w+.592,d+.523,2.323,1.748,0x735850,white,ivory,16)
    m.box(-.737,.017,3.737,3.892,2.182,.107,soot)
    panel(m,-.737,.062,3.798,3.728,2.061,0,0xdbd8cc)
    m.box(2.131,.016,3.729,1.083,2.155,.124,ivory)
    panel(m,2.131,.055,3.801,.932,2.042,68)
    m.place(shift(b,x,z))
    sash(m,.127,w/2,false,1.416,null,.923,.923,2)
  }else{
    for(let i=1;i<5;i++)panel(m,-.737,.051+i*.408,3.809,3.728,.025,0,0xa9a599)
    m.box(-.737,2.182,3.77,4.087,.103,.188,white)
    panel(m,0,2.594,3.816,.719,.519,7,ivory)
    m.place(shift(b,x,z))
    sash(m,.127,w/2,true,1.416,null,.923,.923,2)
  }
  m.place(b)
}
const verandaX=[-4.379,-1.648,.874,3.568]
const brown={
  x:142.26,z:-154.24,angle:1.16118,rotation:1.006-1.16118,open:true,
  outline:[-.397,.024,8.54,12.68],
  draw(m,b,near){
    m.place(b)
    if(!near){
      wall(m,-.397,1.417,8.54,9.894,2.419,0xffffff)
      gable(m,-.397,1.417,9.187,10.558,2.392,3.373,0x986c56,white,white,16)
      wall(m,-.397,-4.923,8.54,2.786,2.269,0xf9f8f4)
      single(m,-.397,9.003,-3.344,-6.714,3.124,2.261,0x876553,true)
      single(m,-.397,9.087,6.315,8.984,3.138,2.352,0x865e4d)
      slab(m,-.397,7.497,8.524,2.305)
      slab(m,-.37,8.833,1.78,.44,.12)
      m.box(-.397,2.132,8.534,8.285,.179,.146,white)
      for(const u of verandaX)m.box(u,.235,8.534,.131,1.955,.135,white)
      for(const v of [-1.349,1.512,4.603])cap(m,-.977,5.552,v,0x925f45)
    }
    doorstep(m,-.37,6.364,0x594339,near)
    for(const u of [-2.798,2.13])sash(m,u,6.364,near,1.194,null,.794,1.377)
    for(const s of both){
      m.place(shift(b,-.397+4.27*s,0,s*turn))
      for(const z of s>0?[-2.262,.852,4.657]:[-2.254,-1.122,2.53])
        sash(m,-s*z,0,near,.89,null,.863,1.214)
      sash(m,4.972*s,0,near,.847,null,1.04,.941)
    }
    m.place(shift(b,-.397,-6.316,Math.PI))
    sash(m,2.072,0,near,1.471,null,.893,1.015,2)
    doorstep(m,-1.147,0,0x646665,near)
    m.place(b)
    if(!near){
      slab(m,.75,-6.758,1.516,.964)
      slab(m,.75,-7.431,1.302,.404,.117)
    }else{
      for(const s of both)m.box(-.397+4.559*s,2.269,1.417,.124,.146,10.555,white)
      for(const u of verandaX){
        m.box(u,.238,8.534,.18,.19,.181,ivory)
        m.box(u,2.041,8.534,.219,.111,.216,ivory)
      }
      for(const u of [-3.545,-2.04,1.192,2.683])m.box(u,.239,7.531,.015,.003,2.13,0xa49b8e)
      m.box(-.397,2.226,8.958,9.078,.099,.104,ivory)
      panel(m,-.397,3.624,6.545,.671,.618,7,ivory)
      pipes(m,8.553,2.233,-4.253,3.453)
    }
    outbuilding(m,b,near)
  },
  plan({patch}){
    const t=[[-12.19,6.226],[-8.081,6.611],[-1.067,7.295],[5.423,7.984],[12.312,8.841],[18.732,9.312],[21.681,9.77]]
    for(let i=1;i<t.length;i++){
      const [z,x]=t[i-1],[v,u]=t[i]
      for(const offset of [-.842,.842]){
        const spread=i===1?.532:.432
        patch([[x+offset-spread,z],[x+offset+spread,z],[u+offset+.455,v],[u+offset-.455,v]],-.007,
          (i+offset>2&&offset<0)?0xaaa08d:0xb6ad99,surface.gravel)
      }
    }
    // End the concrete behind the existing walk and tuck the outer apron
    // under the bitumen. No raised lip across the sidewalk.
    patch([[8.087,20.625],[11.245,20.834],[11.993,23.981],[7.793,23.811]],-.012,0xc9beaa,surface.stone)
    patch([[1.023,-18.171],[3.439,-17.537],[6.93,-14.086],[1.023,-14.159]],-.013,0xa1947b,surface.gravel)
    patch([[1.023,-14.159],[6.93,-14.086],[7.629,-11.717],[1.023,-11.771]],-.013,0xa69b83,surface.gravel)
    patch([[1.452,-12.212],[2.462,-12.166],[2.584,-7.371],[1.354,-7.555]],.004,0xbcb39f,surface.stone)
    patch([[.037,-8.232],[1.513,-8.23],[1.522,-7.339],[.053,-7.365]],.006,0xb0a793,surface.stone)
    patch([[-1.182,8.912],[.47,8.912],[.384,10.28],[-1.127,10.136]],.004,0xb7ad9c,surface.stone)
  },
  collide(solid,post){
    solid(-.397,.024,8.54,12.68)
    solid(garage.x,garage.z,garage.w,garage.d,turn)
    for(const x of verandaX)post(x,8.534,.095)
  }
}

// Along Evans the ridge here turns ninety degrees. The rear pitch changes
// above the slightly narrower addition. A separate short gable shades the door.
const bayPost=[-1.403,.713]
const middle={
  x:153.11,z:-169.69,angle:1.12741,rotation:1.095-1.12741,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      wall(m,-.356,2.186,8.62,7.636,2.57,0xf0dfc6)
      wall(m,-.36,-3.069,7.619,2.874,2.443,0xeee1cc)
      m.place(shift(b,-.356,2.186,turn))
      gable(m,0,0,8.508,9.29,2.534,2.769,grey,0xede0ce,white,16)
      m.place(b)
      single(m,-.36,8.052,.351,-4.825,4.184,2.473,0x787c7d,true)
      for(const x of [-4.031,-2.834,-.041,1.834])cap(m,x,5.145,1.756)
      for(const [x,z,y] of [[1.766,-.932,3.65],[1.429,-2.021,3.276],[.509,-2.243,3.212]]){
        m.box(x,y-.205,z,.138,.502,.136,0xbcbcb4)
        m.box(x,y+.268,z,.196,.061,.198,soot)
      }
      slab(m,-.205,-4.971,1.273,.996)
    }
    porch(m,-.345,6.004,2.456,3.697,near)
    doorstep(m,-.345,6.004,0x5d5453,near)
    for(const x of [-2.981,2.252])sash(m,x,6.004,near,1.228,0x58494b)
    for(const s of both){
      m.place(shift(b,-.356+s*4.31,2.186,s*turn))
      for(const u of [-1.821,.697])sash(m,u,0,near,.93,null,.881,1.267)
      sash(m,-.039,.186,near,.79,null,3.059,1.168)
      m.place(shift(b,-.36+s*3.8095,-3.069,s*turn))
      if(s<0)sash(m,.082,0,near,1.077,null,1.016,.914)
    }
    m.place(shift(b,0,-4.506,Math.PI))
    doorstep(m,.205,0,0xbbb7a6,near)
    m.place(b)
    if(!near)return
    pipes(m,6.004,2.545,-4.497,3.787)
    m.box(-.356,2.418,6.416,9.264,.121,.121,white)
    m.box(-.36,2.349,-4.78,8.06,.123,.125,white)
    for(const x of [-4.594,3.872])m.box(x,.239,5.995,.139,2.25,.121,white)
    shrub(m,-4.681,-3.484,.666,.956)
    shrub(m,-4.38,-4.411,.589,.914)
    m.box(-2.383,.004,-5.047,.773,.807,.723,0x878783,5,6)
    m.box(-2.383,.813,-5.047,.818,.049,.749,0x565d57)
  },
  plan({patch}){
    // The wheel lanes share one continuous apron from the road to the
    // parking court. Its northern edge follows the neighboring white house.
    const rows=[
      [[4.876,-6.193],[11.437,-6.464]],
      [[4.471,-4.667],[12.035,-4.69]],
      [[4.444,-1.637],[12.252,-1.56]],
      [[4.181,2.184],[12.248,2.245]],
      [[4.085,6.003],[12.241,5.944]],
      [[4.139,7.521],[12.179,7.509]],
      [[4.711,9.681],[12.027,9.565]],
      [[5.001,13.621],[11.992,13.63]],
      [[5.397,17.391],[11.965,17.877]],
      [[5.795,22.598],[11.793,23.507]]
    ]
    for(let i=1;i<rows.length;i++){
      const [a,b]=rows[i-1],[c,d]=rows[i]
      patch([a,b,d,c],-.008,[0x9f9b92,0xa5a195,0xa4a097][i%3],surface.old)
    }
    patch([[5.795,22.598],[11.793,23.507],[12.894,25.739],[4.704,24.448]],-.011,0xc9c2b2,surface.stone)
    patch([[.633,6.394],[4.757,6.29],[4.726,7.487],[.641,7.617]],.003,0xbab3a5,surface.stone)
    patch([[-1.024,-5.721],[4.59,-5.891],[4.571,-4.885],[-1.035,-4.69]],-.004,0xb1a998,surface.stone)
  },
  collide(solid,post){
    solid(-.356,2.186,8.62,7.636)
    solid(-.36,-3.069,7.619,2.874)
    for(const x of bayPost)post(x,7.652,.089)
    solid(-2.383,-5.047,.773,.723)
    post(-4.681,-3.484,.357)
  }
}

const backPosts=[-3.207,.083,2.413]
const small={
  x:162.08,z:-183.62,angle:1.13042,rotation:1.094-1.13042,open:true,
  outline:[-.457,1.235,7.56,8.67],
  draw(m,b,near){
    m.place(b)
    if(!near){
      wall(m,-.457,1.235,7.56,8.67,2.68,0xfff8e9)
      gable(m,-.457,1.231,8.226,9.379,2.657,1.921,0x848788,0xfaf8eb,white,16)
      for(const z of [-2.197,1.751])cap(m,.343,4.369,z)
      m.box(-1.07,4.107,-.762,.132,.567,.141,0xb7b6af)
      // Narrow covered landing. Open posts frame a dark recessed railing.
      single(m,-.401,6.47,-3.039,-5.206,3.124,2.527,0x727779)
      slab(m,-.401,-4.025,6.032,1.908)
      for(const x of backPosts)m.box(x,.224,-4.814,.119,2.27,.119,white)
      // The detached low roof immediately behind the end of the driveway.
      wall(m,-3.259,-7.35,2.984,2.326,1.691,0xf3ebd6)
      gable(m,-3.259,-7.35,3.198,2.592,1.663,.318,grey,ivory,white,16)
      panel(m,-3.184,.069,-6.161,1.76,1.478,63,0xd0c7b1)
    }
    porch(m,-.677,5.57,2.307,3.497,near)
    doorstep(m,-.677,5.57,0x4b403b,near)
    sash(m,-2.922,5.57,near,1.024,plum)
    sash(m,1.787,5.57,near,1.18,plum)
    m.place(shift(b,-4.237,0,-turn))
    for(const u of [-1.767,3.578])sash(m,u,0,near,.826,null,.966,1.123)
    m.place(shift(b,3.323,0,turn))
    for(const [u,h] of [[-3.84,1.214],[-1.099,.97],[1.294,1.178]])
      sash(m,u,0,near,.863,null,2.16-h,h)
    m.place(shift(b,0,-3.1,Math.PI))
    doorstep(m,-1.125,0,0x574d42,near)
    sash(m,1.44,0,near,1.082)
    m.place(b)
    if(!near)return
    for(const s of both)m.box(-.457+4.076*s,2.529,1.233,.107,.142,9.388,white)
    pipes(m,5.57,2.663,-4.09,3.178)
    m.box(-1.577,.327,-4.88,3.264,.698,.072,0x4d5049,63)
    m.box(-1.577,1.004,-4.882,3.309,.083,.143,ivory)
    m.box(-3.176,.094,-6.134,.032,1.451,.039,0x868579)
    shrub(m,-3.401,6.81,.473,.571)
    shrub(m,-2.646,7.106,.437,.437)
    shrub(m,.972,6.304,.498,.641)
    m.box(3.856,.001,.916,.826,.751,.811,0x818586,5,6)
    m.box(3.856,.748,.916,.887,.086,.864,soot)
  },
  plan({patch}){
    patch([[-4.867,5.91],[-1.608,5.963],[-1.636,7.294],[-4.829,7.317]],.004,0xbab1a2,surface.stone)
    patch([[-4.857,7.307],[.838,7.28],[.869,8.203],[-4.628,8.411]],.005,0xa99180,surface.brick)
    patch([[-4.796,-5.45],[-1.763,-5.633],[-1.774,-4.936],[-4.882,-4.821]],-.002,0xb4ac9d,surface.stone)
  },
  collide(solid,post){
    solid(-.457,1.235,7.56,8.67)
    solid(-3.259,-7.35,2.984,2.326)
    for(const x of backPosts)post(x,-4.814,.091)
    solid(-1.577,-4.88,3.264,.09)
    for(const x of [-1.6595,.3055])post(x,7.218,.089)
    post(3.856,.916,.409)
  }
}

export const evansRow=[brown,middle,small]
