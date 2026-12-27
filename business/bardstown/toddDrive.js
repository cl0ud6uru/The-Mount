import {turn,shift,shedRoof,white,metal,iron} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,hall,sash,door,stoop,bay} from './architecture.js'

const roof=0x696b70,posts=[-4.717,-.357,4.399]

// The high roof spans the deep porch. Its shallow front pitch breaks
// over the middle of the house and drops to the back wing.
function porchRoof(m){
  shedRoof(m,-5.281,4.944,4.247,.103,3.981,4.961,finish.shingle,roof,white)
  shedRoof(m,-5.281,4.944,.103,-6.418,4.961,2.568,finish.shingle,roof,white)
  for(const x of [-4.947,4.629]){
    for(const [z,y,v,t] of [[-6.008,2.658,.103,4.888],[.103,4.888,2.152,4.404]]){
      const a=[x,2.434,z],b=[x,2.434,v],c=[x,t,v],d=[x,y,z]
      if(x<0)m.face(a,b,c,d,finish.siding,white)
      else m.face(d,c,b,a,finish.siding,white)
    }
  }
  m.box(-.159,2.441,-5.982,9.583,.217,.054,white)
  for(let i=0;i<4;i++){
    const l=-4.947+2.394*i,r=l+2.394
    m.face([l,-.017,2.152],[r,-.017,2.152],[r,3.09,2.152],[l,3.09,2.152],finish.brick,0x975f49)
  }
  m.face([4.629,-.017,2.152],[4.629,-.017,1.936],[4.629,2.451,1.936],[4.629,2.451,2.152],finish.brick,0x975f49)
  m.face([-4.947,3.09,2.152],[4.629,3.09,2.152],[4.629,4.411,2.152],[-4.947,4.411,2.152],finish.siding,white)
  m.box(-.159,3.691,3.851,9.789,.298,.226,white)
  for(const x of posts)m.box(x,.684,3.851,.176,3.061,.174,white)
}

const todd=home(229,{
  turns:.107/turn,skin:'brick',wall:'#9d6047',roof:'#696b70',trim:'#eee9e0',door:'#584737',infill:false,
  blocks:[[-.159,-2.036,9.576,7.944,2.448,2.513,'flat'],
    [-6.779,-1.915,4.573,8.89,2.494,1.341,'side'],
    [6.306,-2.515,3.912,8.19,2.587,1.38,'side'],
    [1.064,-7.929,5.891,10.409,2.293,1.362,'gable']],
  windows:[sash(-7.048,2.533,1.532,1.162,.804,2,'plain'),
    sash(-3.516,2.152,1.355,1.442,1.463),sash(-1.213,2.152,1.352,1.442,1.463),
    sash(6.415,1.586,1.595,1.241,.753,2,'plain'),
    sash(-1.89,-7.707,1.278,.996,1.027,1,'plain',-1),sash(-1.89,-11.195,1.278,.996,1.027,1,'plain',-1),
    sash(4.019,-11.318,1.562,1.17,.944,2,'plain',1),sash(1.156,-13.143,1.654,1.159,.931,2,'plain',2)],
  doors:[door(2.473,2.152,.687,'storm'),door(8.268,-2.217,.129,'glass',.946,2.027,1),
    door(4.019,-8.246,.232,'glass',1.031,2.023,1)],
  porches:[stoop(-.159,2.147,9.486,1.852,.684,3.69,0,'none',0),
    stoop(4.011,-8.246,1.837,1.188,.231,2.31,0,'none',0,'open',1)],
  chimneys:[[.892,-5.389,1.339,.659,5.161]],
  paving:'asphalt',
  drive:[[11.142,-8.545,6.524],[11.484,-4.27,6.414],[11.793,6.078,5.965],[11.517,14.386,5.993],[11.451,16.808,8.222]],
  walk:[[2.473,4.028,1.305],[2.473,6.252,1.298],[9.477,6.132,1.304]],
  shrubs:[[-5.676,3.15,.687,1.377],[5.529,2.726,.888,1.235],[7.561,4.628,.532,.527]],
  trees:[[-2.668,-14.575,8.216,0],[4.979,-19.202,9.175,0]],
  extra:{
    plan({area,park}){
      area(8.859,-2.209,1.299,1.381,0,0xc4bdb2,surface.stone,.018)
      area(5.865,-9.479,3.805,5.99,0,0xb8b3a8,surface.stone,.006)
      area(7.117,-7.585,2.723,1.915,0,0xb8b3a8,surface.stone,.008)
      park(13.527,1.841,.029)
      park(13.478,-3.967,-.014)
    },
    collide(solid,post){
      for(const x of posts)post(x,3.851,.102)
      solid(-.159,2.037,9.576,.23)
      solid(-8.946,-10.409,.107,8.112)
      solid(-2.709,-21.389,4.381,2.594)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        porchRoof(m)
        m.place(shift(b,8.268,-2.217,turn))
        shedRoof(m,-.832,.832,.992,-.022,2.227,2.523,metal,white,white)
        m.place(shift(b,-8.946,-10.409,turn))
        m.box(0,.017,0,8.112,1.584,.107,0x775f50,63)
        hall(m,b,-2.709,-21.389,4.381,2.594,2.103,.63,{shape:'side',skin:finish.siding,wall:0xccc9bf,cover:finish.shingle,roof:0x49494e})
        bay(m,-2.71,-20.092,1.831,1.891,0xd5d0c7)
      }else{
        for(const x of posts)m.box(x,.685,3.851,.219,.138,.221,white)
        for(const x of [-3.747,-1.351,1.234,3.61])m.box(x,4.618,1.328,.263,.096,.347,iron)
      }
    }
  }
})

// Align the broad door to the lane on the west side of the house.
const outbuilding=garage(230,{
  turns:-.1657/turn,type:'garage',outline:[-.5,-.415,7.64,9.61],eave:2.409,rise:1.176,
  skin:finish.siding,wall:0x935f4d,cover:finish.shingle,roof:0x65676b,
  bays:[[-.493,5.242,2.091,0xe3e1db,4]]
})
export const toddDrive=[todd,outbuilding]
