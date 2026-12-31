import {turn,shift,white,iron,concrete} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {finish} from '../village/finishes.js'
import {hall,serviceDoor,windowBay} from './architecture.js'
import {parcel} from './survey.js'

const house=[-.968,-.33,17.853,9.533]
const tables=[-4.591,-1.619,1.428,4.343]
const shadePosts=[11.481,17.078]

// The white fabric projects out over the deck. Both posts stand on
// the paved side, leaving the edge of the water and the ladders clear.
function shade(m,rod){
  for(const z of shadePosts){
    rod([8.314,.057,z],[8.314,2.774,z],.069,.069,0x595e62)
    rod([8.314,2.121,z],[6.314,3.405,z],.062,.05,0x717474)
  }
  const point=(u,v)=>[6.133+u*(1.914-.287*(1-v*v)),2.71+(1-u*u)*(.41+.348*(1-v*v)),14.285+v*(3.067-.178*(1-u*u))]
  for(let j=-2;j<2;j++)for(let i=-3;i<3;i++){
    const a=point(i/3,j/2),b=point(i/3,(j+1)/2),c=point((i+1)/3,(j+1)/2),d=point((i+1)/3,j/2)
    m.face(a,b,c,d,0,0xf9f7ed)
    m.face(a,d,c,b,0,0xe3e2db)
  }
}

function picnicSet(m,x,paint){
  const {rod}=sculpture(m,x,5.942)
  rod([0,.071,0],[0,.777,0],.078,.078,iron)
  rod([0,.764,0],[0,.845,0],.519,.519,paint,10)
  for(const s of [-1,1]){
    rod([s*.812,.056,0],[s*.812,.428,0],.052,.052,iron)
    m.box(x+s*.812,.414,5.942,.342,.077,1.024,paint,0,0,true)
    rod([s*.812,.273,0],[0,.336,0],.046,.046,iron)
  }
}

const poolHouse=parcel(374,{
  turns:-.015/turn,type:'civic',height:3.614,roofColor:0x786c62,open:true,footprints:[house],
  plan({area,walk,turf}){
    turf(-1.056,-.236,28.189,13.502)
    // Join the concrete platform of the existing pool in local.js.
    area(-.348,6.051,20.097,3.814,0,0xcec7b6,surface.stone,.026)
    walk(-16.027,.938,12.447,1.917)
    walk(-10.964,3.917,1.917,6.345)
    area(-10.146,-2.592,1.583,4.931,0,0x856a50,surface.old,.007)
  },
  collide(solid,post){
    solid(...house)
    for(const z of shadePosts)post(8.314,z,.073)
    for(const x of tables)solid(x,5.942,1.972,1.062)
    for(const x of [-9.85,7.957])post(x,4.835,.069)
  },
  draw(m,b,near){
    m.place(b)
    const {rod}=sculpture(m,0,0)
    if(!near){
      hall(m,b,...house,2.568,.913,{shape:'side',wall:0xd3d8d5,roof:0x786c62,
        trim:0xe5e5dc,skin:finish.siding,cover:finish.shingle})
      m.box(-.965,.001,-.334,17.915,.588,9.594,0x898a87,concrete)
      for(const x of [-7.067,-1.424,4.523]){
        const z=x<-6?1.083:1.634
        rod([x,3.045,z],[x,3.756,z],.25,.245,0x606262,9)
        rod([x,3.721,z],[x,3.872,z],.416,.376,0xc6c9c9,10)
        rod([x,3.868,z],[x,3.989,z],.376,.147,0xe1e0dc,10)
      }
      m.box(-.946,2.344,4.733,17.976,.166,.967,0xefebe0,0,0,true)
      for(const x of [-9.85,7.957])m.box(x,.014,4.835,.121,2.366,.121,white)
      for(const x of [-8.113,6.744])serviceDoor(m,x,4.472,0x6d7d80)
      for(const x of [-3.068,1.235])windowBay(m,x,4.48,2.939,1.107,.93,3)
      m.place(shift(b,0,0,-turn))
      serviceDoor(m,.934,9.932,0x687c83,true)
      serviceDoor(m,2.127,9.932,0x687c83,true)
      m.place(b)
      shade(m,rod)
    }else{
      tables.forEach((x,i)=>picnicSet(m,x,i%2?0x66686d:0xac453c))
      for(const x of [-3.068,1.235])m.box(x,1.033,4.673,3.154,.094,.427,0xc8c4b9)
      for(const z of [.893,2.17])m.box(-10.133,.033,z,.475,.063,1.17,0xbcbcb7)
    }
    m.place(b)
  }
})

export const waterPool=[poolHouse]
