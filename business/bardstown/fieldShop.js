import {turn,shift,white,metal} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'
import {grounds} from '../village/paths.js'
import {hall,bay,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'

// In the field behind the Methodist church, the gravel strip follows the
// edge of the play area before widening at the single workshop door.
const barn=[-1.173,-.335,16.295,9.582]
const container=[-6.304,5.967,6.049,2.389]
const track=[[6.892,-.302,4.822],[12.356,-.288,5.177],[16.64,.821,4.624],[20.485,1.981,3.036],
  [28.439,2.798,2.812],[40.777,2.916,2.724],[48.272,2.618,2.763],[65.258,1.216,2.747],
  [74.912,.288,3.086],[79.216,-.581,4.797],[84.391,-2.809,4.603],[88.894,-5.837,6.663]]
const logs=[[-13.452,-3.651,4.676,-.316],[-13.578,-2.837,3.628,.407],[-12.271,-1.57,3.753,.649]]
const shop=parcel(372,{
  turns:-.018/turn,type:'industrial',height:4.862,roofColor:0x8e6a56,open:true,footprints:[barn,container],
  plan(layout){
    const {area,turf,patch}=layout
    turf(-4.669,1.044,22.853,15.673)
    turf(19.122,.574,24.811,13.272)
    grounds(layout,{drive:track,paving:'gravel'})
    area(-1.172,-.331,17.096,10.453,0,0x948778,surface.stone,.007)
    area(-11.056,-.147,3.486,9.061,.088,0xad9b82,surface.gravel,.006)
    area(5.902,4.973,1.305,1.068,0,0xcac3b9,surface.stone,.014)
    // Turnout on the church side of the rutted service track.
    patch([[69.224,1.048],[80.517,-.858],[82.945,24.987],[72.111,25.518]],.005,0xbdb3a0,surface.gravel)
  },
  collide(solid){
    solid(...barn)
    solid(...container)
    for(const [x,z,w,a] of logs)solid(x,z,w,.374,a)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,...barn,3.524,1.208,{shape:'side',wall:0xdacdb1,roof:0x8e6a56,trim:0x7e5f4f})
      serviceDoor(m,5.902,4.458,white)
      m.place(shift(b,0,0,turn))
      bay(m,.298,6.982,3.862,3.44,0x514e48,0,0x705848)
      m.place(b)
      m.box(-6.304,.061,5.967,6.049,2.246,2.389,0xe0e2dd,metal,metal)
      m.box(-6.304,2.304,5.967,6.103,.103,2.428,white,0,metal)
      m.box(-6.304,.083,5.967,6.103,.113,2.428,0xbbbdb7)
      for(const [x,z,w,a] of logs){
        const {rod}=sculpture(m,x,z,a)
        rod([-w/2,.205,0],[w/2,.174,0],.205,.174,0x846144,7)
      }
    }else{
      m.box(7.267,.014,-.298,.625,.046,4.057,0xb4aea3)
      m.box(7.056,3.923,-.297,.237,.162,.592,0x514940)
      m.box(7.082,3.915,-.297,.241,.066,.468,white)
      m.place(shift(b,-3.263,5.967,turn))
      for(const s of [-1,1]){
        m.box(s*.569,.178,.006,1.082,2.094,.042,0xd5d7d3,metal)
        for(const d of [-.289,.289])m.box(s*.569+d,.224,.051,.042,1.989,.045,0xa1a097)
      }
    }
    m.place(b)
  }
})

export const fieldShop=[shop]
