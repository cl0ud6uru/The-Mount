import {turn,shift,white,iron,concrete,shrub} from '../kit.js'
import {type} from '../lettering.js'
import {canopy} from '../../northBlock.js'
import {parcel} from './survey.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'

// Both roofs use the same columns and dispensers. One faces Bardstown,
// the other faces Snapp. The green price board is on the street frontage.
const street={x:-147.67,z:-134.32,angle:-1.17815}
const roadside=shift(street,.331,8.365,turn)
function prices(c,w,h){
  c.fillStyle='#0e613e';c.fillRect(0,0,w,h)
  c.fillStyle='#184431';c.fillRect(w*.077,h*.307,w*.846,h*.29)
  c.fillRect(w*.077,h*.627,w*.846,h*.179)
  c.fillStyle='#f5f3de';c.fillRect(w*.05,h*.025,w*.897,h*.229)
  type(c,'bp',w*.5,h*.139,w*.711,h*.213,'#0d7246')
  type(c,'2.79⁹',w*.5,h*.445,w*.751,h*.203,'#afda66','bold 1em Courier')
  type(c,'3.15⁹',w*.637,h*.724,w*.522,h*.134,'#b3dc7a','bold 1em Courier')
  type(c,'DIESEL',w*.209,h*.721,w*.219,h*.069)
  type(c,'bp  ·  Regular',w*.491,h*.898,w*.784,h*.096)
}
export const bp=[parcel('151a',{
  type:'roof',height:4.862,roofColor:0xc2b8ac,open:true,
  plan({area}){
    area(-1.159,-.723,21.916,11.526,.023,0xc4bcae,surface.stone,-.005)
    area(-1.116,-4.945,31.968,15.977,.07,0x76716a)
  },
  collide(solid,post,b){
    for(const x of [-2.75,2.75])solid(x,0,.962,2.795)
    solid(-2.662,9.394,5.241,1.23,.671)
    const dx=roadside.x-b.x,dz=roadside.z-b.z,c=Math.cos(b.angle),s=Math.sin(b.angle)
    post(dx*c-dz*s,dx*s+dz*c,.223)
  },
  draw(m,b,near){
    m.place(b)
    canopy(m,b,near)
    m.place(roadside)
    if(!near){
      m.box(0,0,0,.396,2.445,.402,0xc6c0af,concrete)
      m.box(0,2.436,0,1.949,2.684,.343,0x2d7457,0,0,true)
      for(const s of [1,-1]){
        m.place(shift(roadside,0,0,s>0?0:Math.PI))
        m.sign(0,3.772,.183,1.902,2.61,prices)
      }
      // Propane tank and protection rails by Snapp Street.
      m.place(shift(b,-2.662,9.394,.671))
      const {rod,round}=sculpture(m,0,0)
      rod([-1.884,.855,0],[1.884,.855,0],.561,.561,white,11)
      for(const s of [-1,1]){
        round(s*1.876,.855,0,.423,.558,.566,white,9,6)
        m.box(s*1.145,.016,0,.19,.399,.516,iron)
        m.box(s*2.564,.014,-.587,.121,1.077,.133,0xe0b639)
      }
    }else{
      for(const x of [-.913,-.438,.286,.741])shrub(m,x,.161,.387,.452)
    }
  }
})]
