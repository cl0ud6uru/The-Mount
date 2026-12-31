import {shift,turn,white,metal,concrete,gable,panel,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {bay,hall,serviceDoor,windowBay} from './architecture.js'

const silver=0xb3bbc0,grey=0x92938c,green=0x426552,oak=0x705744
function pitch(m,[p,h],[q,k],back,front,paint,trim,repair=-1){
  const panels=Math.round((front-back)/1.017)
  for(let i=0;i<panels;i++){
    const start=front+(back-front)*i/panels,end=front+(back-front)*(i+1)/panels
    // The optional silver patch only runs partway up a sheet.
    const repaired=i===repair
    const t=repaired?.598:1,joinX=p+t*(q-p),joinY=h+t*(k-h)
    const light=[.845,1,.957,.789,.963,.871,.921][i%7]
    const dark=1-(1-light)*.31
    m.face([p,h,start],[joinX,joinY,start],[joinX,joinY,end],[p,h,end],
      metal,paint,[light,dark,dark,light])
    if(repaired)m.face([joinX,joinY,start],[q,k,start],[q,k,end],[joinX,joinY,end],metal,0x9a9896)
  }
  m.face([p,h-.107,back],[q,k-.107,back],[q,k-.107,front],[p,h-.107,front],0,trim)
  for(const v of [back,front]){
    const points=[[p,h-.107,v],[q,k-.107,v],[q,k,v],[p,h,v]]
    m.face(...(v===back?points.reverse():points),0,trim)
  }
}

// One continuous eastern pitch runs above the two closed doors, three
// open truck positions and small office. On the yard side the roof changes
// slope abruptly where the enclosed shop gives way to the line of posts.
const bearings=[.391,7.106,13.821,20.536]
const shopTrim=0x7d858a,shopWall=0xc7c7c2
const middle=[[-3.529,3.864],[3.152,6.569],[13.957,3.914]]
const canopy=[[1.723,3.856],[3.116,6.624],[14.05,3.921]]
function shopEnd(m,z,profile,l,r,y,paint){
  for(let j=0;j<2;j++){
    const [p,h]=profile[j],[q,k]=profile[j+1]
    const edge=x=>h+(k-h)*(x-p)/(q-p)-.079
    const a=j?p:l,c=j?r:q,n=Math.ceil((c-a)/3.4)
    for(let i=0;i<n;i++){
      const u=a+(c-a)*i/n,v=a+(c-a)*(i+1)/n
      m.face([u,y,z],[v,y,z],[v,edge(v),z],[u,edge(u),z],metal,paint)
    }
  }
}
const workshop=parcel(10,{
  turns:.018/turn,type:'industrial',open:true,height:7.804,roofColor:silver,
  footprints:[[.946,-22.334,24.75,13.278],[5.246,-7.806,17.028,15.882],[7.889,13.816,11.855,27.379]],
  plan({area}){
    area(-16.1,6.4,34.92,39,0,0xb9afa1,surface.gravel)
    area(-8.1,31.96,41.7,8.42,0,0xbcb3a3,surface.gravel)
    area(-12.106,-22.361,25.92,12.971,0,0xada79c,surface.stone,.003)
    area(6.648,10.415,14.152,20.772,0,0x9b978e,surface.stone,.007)
  },
  collide(solid,post){
    solid(6.397,-22.334,13.857,13.278)
    for(const z of [-28.846,-15.845])solid(-5.958,z,10.96,.224)
    solid(5.246,-7.806,17.028,15.882)
    solid(13.681,10.344,.241,20.683)
    solid(7.889,23.986,11.855,7.039)
    for(const z of bearings)post(2.05,z,.192)
  },
  draw(m,b,near){
    m.place(b)
    if(near){
      for(const z of bearings){
        m.box(2.05,.016,z,.361,.314,.363,0x989283,concrete)
        m.box(2.05,3.571,z,.361,.216,.386,shopTrim)
      }
      for(const [x,z,h] of [[11.336,24.912,4.612],[10.879,-10.866,4.671]]){
        m.box(x,h-.261,z,.244,.861,.243,shopTrim)
        m.box(x,h+.59,z,.331,.127,.331,white)
      }
      return
    }
    // The transverse shed has an open gable end above a concrete apron.
    const span=[[-29.216,5.603],[-22.378,7.761],[-15.445,5.512]]
    m.place(shift(b,0,0,-turn))
    for(let j=0;j<2;j++)pitch(m,span[j],span[j+1],-13.592,11.641,silver,shopTrim)
    m.box(-22.378,7.691,-.976,.168,.113,25.292,shopTrim)
    m.box(-22.334,-.024,-6.397,13.278,5.519,13.857,0xbdbfba,metal)
    shopEnd(m,.542,span,-28.962,-15.744,-.034,0xa0a098)
    shopEnd(m,11.442,span,-28.963,-15.733,5.354,shopWall)
    m.box(-22.334,5.265,11.388,13.414,.187,.204,shopTrim)
    for(const x of [-28.846,-15.845]){
      m.box(x,-.028,5.958,.224,5.558,10.96,shopWall,metal)
      m.box(x,5.379,5.953,.281,.289,11.153,shopTrim)
    }
    for(const z of [1.004,6.162,11.222]){
      m.box(-22.334,5.155,z,13.096,.196,.142,shopTrim)
      m.box(-22.378,5.344,z,.106,2.323,.121,shopTrim)
    }
    m.place(shift(b,0,0,turn))
    const facingBack=profile=>profile.map(([u,v])=>[-u,v]).reverse()
    shopEnd(m,13.335,facingBack(span),15.698,28.967,-.028,shopWall)
    shopEnd(m,-11.413,facingBack(span),15.734,28.962,5.348,0x9e9f98)
    m.place(shift(b,0,0,Math.PI))
    shopEnd(m,-20.459,facingBack(canopy),-13.814,-1.958,-.025,0xaeaea8)
    m.place(b)
    for(const [points,back,front,color] of [[middle,-15.712,.243,0x939aa3],[canopy,.21,27.731,silver]]){
      for(let j=0;j<2;j++)pitch(m,points[j],points[j+1],back,front,color,shopTrim)
      const [x,y]=points[1]
      m.box(x,y-.039,(back+front)/2,.143,.079,front-back+.024,shopTrim)
      for(const [u,v] of [points[0],points[2]])m.box(u,v-.186,(back+front)/2,.127,.198,front-back,shopTrim)
    }
    // Only the ridge continues over the cross shed. Extending the low
    // edge of the pitch would put a strip of roofing inside the open bay.
    const apex=[3.152,6.569,-18.791],base=[3.152,6.569,-15.712]
    m.face([.723,5.586,-15.712],base,apex,null,metal,0x939aa3)
    m.face(base,[7.153,5.586,-15.712],apex,null,metal,0x939aa3)
    m.box(3.152,6.524,-17.248,.141,.083,3.068,shopTrim)
    m.box(5.246,-.041,-7.806,17.028,3.871,15.882,0xd0ccc1,metal)
    shopEnd(m,.142,middle,-3.266,13.761,-.026,0xccc9bd)
    m.box(13.681,-.035,10.344,.241,3.932,20.683,0xb5b5ac,metal)
    m.box(7.889,-.031,23.986,11.855,3.926,7.039,shopWall,metal)
    shopEnd(m,27.513,canopy,1.958,13.814,-.025,shopWall)
    for(const z of bearings){
      m.box(2.05,-.016,z,.245,4.338,.241,shopTrim)
      m.box(7.895,3.808,z,11.798,.147,.124,0x807d75)
    }
    m.box(13.722,3.795,13.726,.175,.163,27.571,shopTrim)
    m.box(13.729,3.736,-7.795,.216,.209,15.958,shopTrim)
    m.box(-3.271,3.712,-7.798,.237,.189,15.924,shopTrim)
    m.box(1.955,3.741,10.459,.163,.568,20.39,shopWall,metal)
    m.box(1.96,3.844,23.999,.133,.414,7.03,shopWall,metal)
    windowBay(m,9.671,27.524,1.361,1.04,.731,2)
    windowBay(m,6.491,27.524,1.38,1.04,.731,2)
    m.place(shift(b,0,0,-turn))
    for(const x of [22.037,24.297])windowBay(m,x,-1.949,1.36,1.044,1.12,2)
    serviceDoor(m,26.443,-1.949)
    for(const x of [-11.85,-4.393])bay(m,x,3.275,5.07,3.477,white)
    serviceDoor(m,-.836,3.275)
  }
})

// The portable office has two elevated doors. The larger landing and
// short flight of steps are visible from the shared truck yard.
const trailer=[-2.94,-2.03,13.76,3.387,.158]
const lowWing=parcel(11,{
  turns:-1,type:'industrial',roofColor:0xb8b5ab,height:4.32,outline:trailer,
  collide(solid){
    solid(.66,.843,4.377,3.439,.158)
    solid(3.745,1.279,1.625,1.284,.158)
    solid(-5.996,.778,2.152,1.197,.158)
  },
  draw(m,b,near){
    const f=shift(b,trailer[0],trailer[1],trailer[4])
    m.place(f)
    if(!near){
      m.box(0,.101,0,13.311,.72,3.094,0x545359)
      m.box(0,.791,0,13.761,2.846,3.386,0xe6e6e1,metal)
      m.box(0,3.623,0,13.875,.157,3.598,0xbebbb6,0,3)
      for(const x of [-5.312,.062,5.371])windowBay(m,x,1.695,1.079,1.991,.698,2)
      for(const x of [-3.443,3.036])serviceDoor(m,x,1.695,0x4b5050,false,.899,2.18)
      m.box(-3.46,.747,2.292,2.152,.147,1.197,oak)
      m.box(3.103,.758,3.404,4.377,.149,3.439,oak)
      m.box(3.103,.295,5.007,4.377,.153,.119,oak)
      for(const x of [1.042,5.182])for(const z of [1.939,4.977])m.box(x,.025,z,.115,3.472,.115,oak)
      m.place(shift(f,3.103,3.366,turn))
      gable(m,0,0,3.898,4.84,3.592,.614,0x9299a0,0xbfc3c0,white,metal,metal)
      m.place(f)
      for(let j=0;j<5;j++)m.box(5.435+j*.323,.031,4.32,.333,.868-j*.178,1.284,oak)
    }else{
      const {rod}=sculpture(m,0,0)
      for(const x of [-4.34,-2.58])m.box(x,0,2.713,.086,.81,.086,oak)
      for(let j=0;j<=9;j++)m.box(1.067+j*.454,.891,4.975,.055,1.023,.055,oak)
      for(const y of [1.064,1.832]){
        m.box(3.103,y,5.002,4.392,.082,.09,oak)
        for(const z of [3.721,4.958])rod([5.21,y,z],[6.902,y-.859,z],.046,.046,oak,5)
      }
      for(const z of [3.721,4.958])m.box(6.712,.064,z,.084,1.038,.084,oak)
    }
  }
})
// Four covered delivery trucks are parked across the north wall of the
// loading shed. Local Z points out of the open bays, toward the cabs.
const trucks=[[-5.783,0xd1dbe3],[-1.84,0x9aacc2],[1.575,0x445c86],[4.71,0x566f96]]
function delivery(m,x,roof,near){
  const cab=x>4?0x344f84:0xe0e1de
  const {rod}=sculpture(m,x,0)
  for(const z of [4.28,5.59,11.808])for(const s of [-1,1]){
    if(!near)rod([s*.877,.526,z],[s*1.275,.526,z],.505,.505,0x302e2b,8)
    else rod([s*1.275,.526,z],[s*1.32,.526,z],.288,.288,0xbbbdc2,8)
  }
  if(!near){
    m.box(x,.573,7.77,2.388,.588,8.814,0x434448)
    m.box(x,1.142,6.706,2.478,1.979,6.744,0x727883,metal)
    gable(m,x,6.717,2.602,6.964,3.112,.406,roof,roof,roof,metal,metal)
    m.box(x,.852,10.918,2.419,1.023,1.533,cab)
    m.box(x,1.864,10.951,2.377,.957,1.444,0x31404b,71)
    m.box(x,2.817,10.941,2.425,.189,1.61,cab)
    m.box(x,.874,12.235,2.248,.924,1.158,cab)
    m.box(x,.509,12.783,2.432,.384,.225,0xa9acab)
    m.box(x,.952,12.838,1.221,.713,.086,0x414449,5)
    for(const s of [-1,1])m.box(x+.934*s,1.108,12.84,.373,.25,.075,0xe8dfbb)
  }else{
    for(const s of [-1,1])m.box(x+1.142*s,1.81,11.642,.083,1.01,.098,cab)
    m.box(x,1.822,11.692,.059,1.033,.084,cab)
  }
}
// On the north side of the small utility building, the tank axes run
// across the yard. Each cylinder has separate rounded heads and saddles.
const tanks=parcel(12,{
  type:'industrial',height:5.07,roofColor:0xd3d0c7,
  plan({area}){area(-2.41,7.86,30.6,39.56,0,0xaaa092,surface.gravel)},
  collide(solid){
    for(let i=0;i<5;i++)solid(0,10.05+i*4.12,14.52,3.47)
    for(const [u] of trucks)solid(-8.118,u,9.52,2.484)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(3.226,0,0,.223,4.69,15.136,0x9ba0a3,metal)
      for(const s of [-1,1])m.box(0,0,7.485*s,6.703,4.69,.182,0x92999d,metal)
      gable(m,0,0,6.977,15.442,4.701,.263,0xe1e1db,grey,white,metal,metal)
      m.box(-3.29,4.35,0,.135,.329,15.176,0x646569)
      for(const u of [-3.75,-.07,3.244])m.box(-3.274,0,u,.136,4.393,.114,0x575457)
    }
    m.place(shift(b,0,0,-turn))
    for(const [x,paint] of trucks)delivery(m,x,paint,near)
    m.place(b)
    for(let i=0;i<5;i++){
      const z=10.05+i*4.12,{rod,round}=sculpture(m,0,z)
      if(!near){
        rod([-6.45,2.09,0],[6.45,2.09,0],1.66,1.66,0xf4f5f3,10)
        for(const s of [-1,1]){
          round(s*6.39,2.09,0,1.03,1.675,1.675,0xf4f5f3,8,5)
          m.box(s*4.28,.018,z,.57,.94,2.21,0x716c64,concrete)
        }
      }else{
        m.box(1.83,3.72,z,.59,.33,.46,grey)
        rod([-7.33,1.98,0],[-7.95,1.98,0],.083,.083,grey)
        rod([-7.95,1.98,0],[-7.95,.106,0],.079,.079,grey)
      }
    }
  }
})
const shop=parcel(13,{
  type:'industrial',height:5.77,roofColor:0xa09d98,
  plan({area}){
    area(-10.84,11.26,36.17,11.68,0,0xbeb4a3,surface.gravel)
    area(-.61,-18.57,56.83,11.62,0,0xb6ada2,surface.gravel)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,-11.72,-3.704,29.96,18.264,4.67,.985,{shape:'side',wall:0xd2c8b6,roof:0xa4a39c})
      hall(m,b,14.97,0,23.44,25.67,4.72,1.18,{shape:'side',wall:0xd6c9b3,roof:0x8f908d})
      bay(m,-14.35,5.428,3.776,4.018,white)
      serviceDoor(m,-2.47,5.428,white,true)
      m.place(shift(b,0,0,turn))
      bay(m,-2.886,26.69,3.42,3.273,white)
      serviceDoor(m,-.218,26.69,0x64766b)
      m.place(shift(b,0,0,Math.PI))
      for(const x of [-23.06,-17.74,-12.66,8.81,14.58])bay(m,x,12.84,3.664,3.97,white)
      for(const x of [-7.43,11.721])serviceDoor(m,x,12.84,0x747c6b)
    }else{
      m.place(shift(b,0,0,Math.PI))
      for(let j=0;j<8;j++)m.box(-24.95+j*7.19,4.258,13.02,.524,.126,.399,0x595855)
    }
  }
})

// The gravel loop barn has a shallow transverse ridge. Its panels
// alternate along the entire roof, including its face toward the road.
const loopBarn=parcel(14,{
  type:'industrial',height:5.28,roofColor:0x9e5e41,outline:[0,0,30.24,15.77],
  plan({area}){
    area(0,-13.58,38.37,11.99,0,0xbfb4a0,surface.gravel)
    area(0,12.88,37.37,10.07,0,0xc6bba6,surface.gravel)
  },
  draw(m,b,near){
    if(near)return
    hall(m,b,0,0,30.24,15.77,3.96,1.32,{wall:0x695a4e,trim:0x6f6559,shape:'side',roof:0x9e5e41})
    m.place(shift(b,0,0,turn))
    const plates=[0x9e5e41,0xaaa39a,0x9b795f,0xbead98,0xa48874,0x88533f,0x8a6554]
    for(const s of [-1,1])for(let i=0;i<24;i++){
      const tone=plates[(13*i+3*s+Math.floor(i/3)+8)%plates.length]
      const l=(i/24-.5)*30.57*s,r=((i+1)/24-.5)*30.57*s
      const v=(p,t)=>[s*8.065*(1-t),4.106+1.32*t,p]
      m.face(v(r,0),v(l,0),v(l,.98),v(r,.98),metal,tone)
    }
  }
})

// Each of the barns farther south has an off-center ridge and a shallower
// silver addition. The outer edge of the nearer addition is open to the yard.
function ranchBarn(id,rotation,back,front,profile,colors){
  const west=id===15
  const [[x,left],[ridge,high],[join,knee],[u,right]]=profile
  const l=x+.217,r=u-.217,a=back+.193,d=front-.193,z=(a+d)/2
  const width=r-l,depth=d-a,wall=0x94918b,trim=0x6b655f
  const box=[(l+r)/2,z,width,depth]
  const posts=[a+.193,z-depth*.236,z+depth*.236,d-.193]
  return parcel(id,{
    turns:rotation/turn,open:true,type:'industrial',height:high+.045,roofColor:colors[1],
    outline:box,footprints:west?[box]:[box,[-5.14,-8.133,4.909,2.199]],
    collide(solid,post){
      if(west){solid(...box);return}
      solid((l+join)/2,z,join-l,depth)
      for(const v of [a+.079,d-.079])solid((r+join)/2,v,r-join,.158)
      for(const v of posts)post(r,v,.132)
      solid(-5.14,-8.133,4.909,2.199)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        // End walls follow the profile and meet each pitch under the tin.
        for(let j=0;j<3;j++){
          const [p,h]=profile[j],[q,k]=profile[j+1]
          const L=Math.max(l,p),R=Math.min(r,q)
          const edge=t=>h+(k-h)*(t-p)/(q-p)-.093
          const count=Math.ceil((R-L)/2.66)
          for(const v of [a,d])for(let i=0;i<count;i++){
            const s=L+(R-L)*i/count,t=L+(R-L)*(i+1)/count
            const points=[[s,-.048,v],[t,-.048,v],[t,edge(t),v],[s,edge(s),v]]
            m.face(...(v===a?points.reverse():points),metal,wall)
          }
          pitch(m,profile[j],profile[j+1],back,front,colors[j],trim,west&&j===1?5:-1)
        }
        m.box(ridge,high-.074,z,.19,.119,front-back+.043,0x685c51)
        for(const [s,v,y] of [[-1,l,left],[1,west?r:join,west?right:knee]]){
          const slope=s<0?(high-left)/(ridge-x):west?(knee-right)/(u-join):0
          const eave=y-.097+.217*slope,n=Math.ceil(depth/3)
          for(let i=0;i<n;i++){
            const A=z+s*depth*(.5-i/n),B=A-s*depth/n
            m.face([v,-.052,A],[v,-.052,B],[v,eave,B],[v,eave,A],metal,wall)
          }
        }
        m.box(x,left-.147,z,.109,.158,front-back,trim)
        m.box(u,right-.147,z,.109,.158,front-back,trim)
        if(west){
          bay(m,ridge,d+.009,4.337,3.688,null,0,0x65594f)
          bay(m,5.883,d+.009,1.467,2.657,null,0,0x65594f)
          for(const x of [-6.842,-3.77,-.67,2.396,5.48])
            m.box(x,-.032,a-.051,.151,3.474,.131,trim)
        }else{
          // The gray double doors face the track, the green shed faces the other barn.
          for(const j of [-1,1])panel(m,-4.827+j*1.476,.025,d+.027,2.922,3.066,metal,j<0?0x6d6a63:0x706e6a)
          for(const v of [a+.158,d-.158]){
            const pts=[[join,-.041,v],[r,-.041,v],[r,right-.071,v],[join,knee-.103,v]]
            m.face(...(v>z?pts.reverse():pts),metal,0x68645d)
          }
          for(const v of posts)m.box(r,-.037,v,.187,right-.037,.188,0x665c51)
          m.box(r,right-.26,z,.203,.188,depth,trim)
          m.box(-5.14,-.035,-8.133,4.909,1.903,2.199,0x82796b,metal)
          m.place(shift(b,0,0,Math.PI))
          shedRoof(m,2.528,7.75,9.376,6.978,1.93,2.386,metal,0x54706b,trim)
        }
        return
      }
      if(west){
        // Sliding boards on a long exposed rail, beside the main opening.
        m.box(ridge+.044,3.868,d+.133,9.522,.118,.146,0x443a34)
        for(const x of [ridge-3.471,ridge+3.471]){
          panel(m,x,.148,d+.109,2.42,3.546,metal,0x847b71)
          for(const y of [.397,3.45])m.box(x,y,d+.147,2.39,.091,.091,trim)
        }
        // A low strip of old siding along the tree side.
        m.place(shift(b,l,0,-turn))
        shedRoof(m,-12.273,14.691,1.041,0,2.353,2.621,metal,0x978c7c,trim)
      }else{
        for(const x of [-7.809,-4.831,-1.86])m.box(x,.01,d+.044,.103,3.178,.116,trim)
        for(const v of posts)m.box((r+join)/2,3.017,v,r-join,.179,.128,0x74685a)
        m.place(shift(b,join,0,turn))
        bay(m,.018,.022,3.474,2.914,null,0,trim)
      }
    }
  })
}
const westBarn=ranchBarn(15,Math.PI-.041,-12.718,15.034,
  [[-8.862,5.372],[-2.639,10.14],[3.734,5.577],[7.786,3.795]],
  [0xa87b63,0x80594a,0xb9bcbc])
const nearBarn=ranchBarn(16,-.027,-7.227,9.416,
  [[-10.135,3.168],[-4.54,8.168],[-.876,4.978],[9.163,3.278]],
  [0xa28f72,0x6c4a40,0xd7dbdd])

const container=parcel(20,{
  type:'shed',height:2.69,roofColor:0xb65c39,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(.33,.03,1.87,11.18,2.61,2.73,0xbc5c34,metal,metal)
      m.box(0,.013,-1.59,12.12,2.32,4.08,0xc5c3bc,metal)
      shedRoof(m,-6.12,6.12,.58,-3.75,2.36,2.84,metal,0xd0d1c9,white)
      for(const y of [.06,2.46])m.box(.33,y,3.239,11.21,.153,.12,0x844a31)
    }else{
      for(let i=0;i<9;i++)panel(m,-4.4+i*1.161,.19,3.247,.057,2.31,0,0x8d4c32)
      m.place(shift(b,.33,1.87,turn))
      for(const x of [-1.02,-.34,.34,1.02])m.box(x,.148,5.65,.053,2.35,.09,0xb2b2a5)
    }
  }
})
const greenGarage=parcel(22,{
  turns:2,type:'shed',height:4.69,roofColor:green,
  draw(m,b,near){
    if(near)return
    const finish={shape:'hip',wall:0xe1e3d9,roof:green}
    // Align the two wings at the rear, 2 cm inside the taller bay.
    hall(m,b,-9.39,-3.85,10.91,9.87,2.83,1.49,finish)
    hall(m,b,1.76,0,11.67,17.61,3.06,1.93,finish)
    hall(m,b,11.18,-4.02,7.34,9.53,2.84,1.5,{...finish,shape:'gable'})
    bay(m,.91,8.81,6.31,2.67,white,4)
    serviceDoor(m,5.88,8.81)
    bay(m,11.22,.745,4.91,2.27,null)
    windowBay(m,-9.27,1.09,1.71,1.02,1.28,2)
  }
})
const carport=parcel(23,{
  type:'roof',height:3.16,roofColor:green,open:true,
  collide(solid,post){for(const u of [-3.99,0,3.99])for(const v of [-1.93,1.93])post(u,v,.084)},
  draw(m,b,near){
    if(near)return
    m.place(b)
    for(const u of [-3.99,0,3.99])for(const v of [-1.93,1.93])m.box(u,0,v,.135,2.51,.135,white)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,4.41,8.62,2.47,.623,green,white,white,metal,metal)
  }
})
// Paired dormers on opposite slopes. Only the one on the front is visible
// from the road. The pale rear extension projects over the uphill drive.
const greenHouse=parcel(24,{
  type:'house',height:6.54,roofColor:green,open:true,
  collide(solid,post){
    solid(0,.66,8.44,14.85)
    solid(1.39,-8.48,5.66,3.45)
    for(const x of [-3.99,.02,3.99])post(x,10.03,.138)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,.66,8.44,14.85,3.09,3.24,{shape:'side',roof:green,skin:finish.siding,wall:white})
      hall(m,b,1.39,-8.48,5.66,3.45,2.79,.452,{shape:'side',wall:white,roof:0xbfc1ba})
      m.box(0,-.048,9.09,8.43,.387,2.18,0x86755f)
      shedRoof(m,-4.48,4.48,10.51,7.64,2.762,3.44,metal,green,white)
      for(const x of [-3.99,.02,3.99])m.box(x,.31,10.03,.159,2.45,.159,white)
      serviceDoor(m,.878,8.087,white,true,.34)
      for(const x of [-2.28,2.84])windowBay(m,x,8.087,1.81,1.03,1.41,2)
      for(const s of [-1,1]){
        m.place(shift(b,0,.66,s<0?Math.PI:0))
        m.box(0,3.322,3.88,3.85,2.26,4.91,white,finish.siding)
        gable(m,0,3.88,4.18,5.25,5.542,.84,green,white,white,finish.siding,metal)
        windowBay(m,0,6.337,1.69,3.65,1.66,2)
      }
    }else{
      for(const x of [-3.99,.02,3.99])m.box(x,.346,10.03,.34,.797,.34,0xc8c4b2)
      for(const x of [-1.89,-.64,1.32,2.81])m.box(x,.36,10.01,.104,.877,.106,oak)
      m.box(0,1.18,10.01,7.95,.095,.128,oak)
    }
  }
})

export const ranch=[workshop,lowWing,tanks,shop,loopBarn,westBarn,nearBarn,container,greenGarage,carport,greenHouse]
