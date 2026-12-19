// Black Oak Drive. The mail cabinets stand against the back of an open
// shelter, with a paved pull-off between the posts and the bend in the road.
import {shift,turn,gable,white,iron} from './kit.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'

const roof=0x604b43,frame=0xecece8,box=0x212226
const posts=[-5.96,-2.98,0,2.98,5.96]
const cabinets=Array.from({length:10},(_,i)=>(i-4.5)*1.112)

// Reuse the same face for each bank. No personal labels or box numbers.
function mailDoors(c,w,h){
  c.fillStyle='#101216';c.fillRect(0,0,w,h)
  const dx=w/2,dy=h/8
  for(let col=0;col<2;col++)for(let row=0;row<8;row++){
    const x=col*dx,y=row*dy
    c.fillStyle=row%3?'#25262a':'#212328';c.fillRect(x+1,y+1,dx-2,dy-2)
    c.fillStyle='#a6a7a2'
    c.fillRect(x+dx*.135,y+dy*.36,dx*.186,dy*.207)
    c.beginPath();c.arc(x+dx*.796,y+dy*.516,dy*.125,0,2*Math.PI);c.fill()
  }
}

export const blackOakMail={
  x:-1158.26,z:-1638.74,angle:-2.32,open:true,
  newFootprint:{type:'roof',w:12.53,d:3.19,height:2.977,roofColor:roof},
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const s of [-1,1]){
        for(const x of posts)m.box(x,.022,s*1.298,.108,2.368,.114,white)
        m.box(0,2.257,s*1.311,12.157,.164,.136,frame)
        m.box(s*5.96,.074,0,.091,1.294,2.631,white,16)
        m.box(s*5.96,1.367,0,.15,.058,2.717,frame)
      }
      for(const x of cabinets){
        m.box(x,.017,-.748,.136,.373,.136,iron)
        m.box(x,.333,-.748,1.082,1.395,.517,box)
      }
      m.box(6.762,.059,1.348,.692,.996,.727,0x543930)
      m.box(6.762,1.052,1.348,.768,.106,.804,iron)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,3.19,12.53,2.352,.493,roof,white,frame,63)
      m.place(b)
      return
    }
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      m.box(s*5.96,2.258,0,.121,.122,2.685,frame)
      for(const t of [-1,1])
        rod([s*5.96,1.873,t*1.295],[s*5.96,2.289,t*.753],.061,.061,white,4)
      rod([6.762+s*.284,.139,1.591],[6.762+s*.382,.139,1.591],.124,.124,iron,8)
    }
    for(const x of cabinets){
      m.box(x,.024,-.748,.311,.046,.278,iron)
      m.box(x,1.727,-.748,1.103,.036,.542,0x363637)
      m.sign(x,1.027,-.479,1.035,1.332,mailDoors)
    }
  },
  plan({area,tree}){
    tree(10.86,4.56,13.2)
    area(0,3.046,15.673,9.678,0,0x827e79,surface.old,-.011)
    area(0,0,12.24,2.929,0,0x857f76,surface.stone,.013)
  },
  collide(solid){
    for(const s of [-1,1])solid(s*5.96,0,.15,2.718)
    for(const x of posts.slice(1,-1))for(const s of [-1,1])solid(x,s*1.298,.108,.114)
    solid(0,-.748,11.1,.517)
    solid(6.762,1.348,.753,.764)
  }
}
