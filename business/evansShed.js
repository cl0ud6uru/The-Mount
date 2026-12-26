// The small footprint behind First Christian belongs to the back lot.
// Its gabled end faces the edge of the parking area, away from Evans.
import {white,panel} from './kit.js'
import {shell,grille,gutter} from './lloydKit.js'
import {surface} from '../pavement.js'

function utility(m,b,near){
  if(!near){
    shell(m,b,.329,-.75,6.528,8.697,2.278,4.026,0xd4d1c6,16,0x73787c,'front')
    panel(m,.329,.023,3.617,3.407,2.167,0,white)
    panel(m,.329,.037,3.625,3.218,2.056,16,0xb4b5b2)
  }else{
    m.place(b)
    grille(m,.329,2.912,3.673,1.169)
    for(let i=1;i<=4;i++)panel(m,.329,.426*i,3.635,3.224,.029,0,0x757875)
    m.box(.329,.551,3.683,.34,.068,.101,0x4a4942)
    for(const x of [-2.798,3.41])gutter(m,x,3.598,2.307)
    m.box(.329,2.19,3.768,.424,.101,.334,white)
    panel(m,.329,2.198,3.942,.323,.065,0,0xffefcc)
    m.box(-2.101,1.074,3.682,.288,.46,.154,0x74787c)
    m.box(-2.101,-.016,3.627,.067,1.114,.074,0x9a9c9a)
  }
}
export const evansShed=[{
  x:161.72,z:-276.74,angle:.41123,rotation:Math.PI,outline:[.329,-.75,6.528,8.697],open:true,
  draw:utility,collide(solid){solid(.329,-.75,6.528,8.697)},
  plan({patch,area}){
    // The surveyed lot runs past the painted bays. Leave the door clear
    // and mark a narrow loading apron in the worn asphalt.
    const paint=0xaaa998
    patch([[-24.683,4.913],[20.193,4.776],[20.031,16.5],[-24.302,16.4]],-.015,0x787878,surface.old)
    area(.329,4.407,4.153,1.821,0,0xb5af9f,surface.gravel,-.009)
    for(const x of [-3.452,4.13])area(x,6.536,.091,3.176,0,paint,surface.paint,-.005)
    area(.339,8.117,7.686,.081,0,paint,surface.paint,-.005)
    for(const [x,a] of [[-2.139,-.712],[2.817,.712]])area(x,6.537,.078,3.962,a,paint,surface.paint,-.002)
  }
}]
