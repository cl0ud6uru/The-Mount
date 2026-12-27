import {finish} from '../village/finishes.js'
import {turn,shift,white,metal,iron,flat,concrete,panel,panes,entrance,pylon,shedRoof,board} from '../kit.js'
import {type} from '../lettering.js'
import {surface} from '../../pavement.js'
import {hall} from './architecture.js'
import {parcel} from './survey.js'

const silver=0x9da9b0,navy=0x28487b,steel=0xbcbdbb
function sign(c,w,h){
  c.fillStyle='#eee9dc'
  c.fillRect(0,0,w,h)
  type(c,'GOINS',w*.5,h*.296,w*.926,h*.464,'#9a2624','bold 1em Georgia')
  type(c,'AUTOMOTIVE',w*.5,h*.718,w*.943,h*.278,'#283a59')
}
function roadside(c,w,h){
  c.fillStyle='#f0ecde'
  c.fillRect(0,0,w,h)
  c.fillStyle='#404974'
  c.fillRect(0,.203*h,w,h*.372)
  type(c,'GOINS',w*.5,h*.184,w*.786,h*.277,'#c64039','bold 1em Georgia')
  type(c,'AUTOMOTIVE',w*.5,h*.426,w*.95,h*.241)
  type(c,'Complete',w*.5,h*.694,w*.827,h*.161,'#932524','italic bold 1em Georgia')
  type(c,'AUTO SERVICE',w*.5,h*.863,w*.944,h*.149,'#9e2526')
}
// Dark returns behind the jambs give each raised shutter depth at a
// grazing angle. Fixtures sit back under the lintel, above vehicle height.
function service(m,b,count,pitch,h,near,blue=true){
  m.place(b)
  const span=count*pitch
  for(let i=0;i<count;i++){
    const u=(i+.5-count/2)*pitch
    if(!near){
      panel(m,u,.051,.029,pitch-.277,h,0,0x211f20)
      panel(m,u,.177,.033,pitch-.729,h*.789,0,0x131519)
      m.box(u,h-.102,.20,pitch-.311,.368,.576,iron,58,0,true)
      m.box(u,h-.144,.156,pitch*.689,.066,.14,0xfff9d4,0,0,true)
    }else{
      m.box(u,.026,.441,pitch-.386,.07,.819,0x9a9588,concrete,concrete)
      for(const j of [-1,1])m.box(u+j*(pitch*.5-.337),.05,.193,.066,h,.052,0x686768)
      m.box(u+.065,h*.737,.183,pitch*.533,.055,.094,0xdadac8)
    }
  }
  if(!near)for(let i=0;i<=count;i++){
    const u=i*pitch-span/2
    m.box(u,.016,.261,.517,h+.184,.654,silver)
    if(blue||i>0&&i<count)m.box(u,.018,.282,.53,1.319,.671,navy)
  }
}
const shop=parcel(57,{
  type:'shop',turns:-1,name:'Goins Automotive',height:7.244,roofColor:0x777779,
  plan({area,row,walk,patch}){
    area(-13.85,-1.86,26.651,42.94,.146,0x847e79)
    patch([[-24.746,15.357],[11.907,10.743],[19.97,30.945],[-19.962,37.229]],-.011,0x7c7773,surface.old)
    patch([[-17.083,26.148],[20.096,21.2],[19.725,33.252],[-15.317,39.775]],-.01,0x7a746f,surface.old)
    row(-5.571,30.695,4,-.222,[0,1,2,3],2.764)
    row(11.314,28.201,3,-1.785,[0,1,2],2.831)
    row(-23.086,4.145,8,turn+.146,[0,1,3,4,5,6,7],2.9)
    walk(-4.951,20.439,10.678,1.414,-.219)
  },
  collide(solid,post){post(-11.912,29.168,.199)},
  draw(m,b,near){
    // The rear metal shop bears east of the front wall. The short office
    // elevation turns back toward the motor court at the other end.
    const rear=shift(b,0,0,.153),front=shift(b,0,0,-.221)
    if(!near){
      hall(m,rear,.381,-11.136,16.199,18.549,4.808,2.302,{wall:0xc4c8c7,roof:0xaba9a4,trim:navy})
      m.place(rear)
      flat(m,.284,6.095,15.977,16.636,3.91,0x81909e,metal,0x555859)
      m.box(.28,3.704,-1.316,16.396,.372,1.419,navy)
      m.place(front)
      flat(m,3.582,15.349,19.672,8.644,3.247,silver,0,0x515455)
      m.box(-1.312,.02,19.778,10.288,3.142,.217,silver,finish.siding)
      panes(m,-4.526,.581,19.928,3.891,1.927,3,0xe1e1d8)
      panes(m,1.95,.598,19.928,3.766,1.91,3,white)
      entrance(m,-.714,.067,19.971,1.255,2.248,white,false)
      for(const x of [-1.882,.53])panel(m,x,.784,19.988,.184,1.694,0,iron)
      m.box(-1.005,2.964,19.862,11.163,.281,1.379,0x45464a,0,0,true)
      shedRoof(m,-6.648,4.627,20.681,19.557,3.173,3.898,1,0x4c4d51,iron)
      board(m,-.864,3.534,20.719,2.626,.912,sign,iron)
      m.box(9.004,3.239,19.937,9.68,.485,1.342,0x525358,0,1,true)
      m.place(b)
      pylon(m,b,-11.912,29.168,-.146,2.587,1.859,3.53,roadside,iron,.217)
    }else{
      m.place(front)
      m.sign(4.21,1.655,20.11,.882,.723,{text:'SERVICE',paper:'#f4f2e4',ink:'#3b4991'})
      m.sign(-.687,2.573,20.028,.795,.224,{text:'1098',ink:'#344878'})
      for(const x of [-2.187,.212])m.box(x,1.499,19.995,.216,.247,.227,iron)
    }
    service(m,shift(front,9.102,19.69),2,4.213,3.197,near,false)
    service(m,shift(rear,-7.711,3.317,-turn),2,4.204,3.38,near)
    service(m,shift(rear,-7.728,-11.153,-turn),4,4.421,4.091,near)
  }
})

export const goins=[shop]
