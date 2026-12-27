import {turn,shift,white,metal,iron,panes,entrance,board,pylon,awning} from '../kit.js'
import {surface} from '../../pavement.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {serviceDoor} from './architecture.js'

// The painted east elevation is lower than the wraparound metal facade.
// The glazed double doors address the parking lot, not the drive-up window.
function badge(c,w,h,faded=false){
  c.fillStyle=faded?'#aa7566':'#9c201a'
  for(const [x,y,a,d] of [[.2,.01,.6,.45],[.012,.262,.976,.73]]){
    c.beginPath();c.roundRect(w*x,y*h,w*a,h*d,h*.198);c.fill()
  }
  const ink=faded?'#e1d6c4':'#fcf5df'
  type(c,"COX’S",w*.5,h*.202,w*.473,h*.226,ink)
  type(c,'SMOKERS',w*.5,h*.506,w*.869,h*.256,ink)
  type(c,'OUTLET',w*.5,h*.779,w*.71,h*.189,ink,'italic 900 1em Arial')
}
function mural(c,w,h){
  c.save()
  c.translate(w*.268,0);badge(c,w*.464,h,true)
  c.restore()
  for(const [x,a,b] of [[.126,'COLD','DRINKS'],[.874,'FINE','CIGARS']]){
    type(c,a,w*x,h*.408,w*.201,h*.24,'#596373')
    type(c,b,w*x,h*.714,w*.242,h*.24,'#596373')
  }
}
const logo={text:'COX’S',sub:'Spirit Shoppe',paper:'#a52d25',ink:'#fff0d8',font:'bold 1em Georgia',subFont:'bold 1em Georgia'}
const special={text:'FINE CIGARS',sub:'BEER  •  WINE  •  SPIRITS',ink:'#903335',paper:'#dad6ce'}
const drive={text:'DRIVE',sub:'THRU',ink:'#fff4de',font:'italic 900 1em Arial',subFont:'italic 900 1em Arial'}
const red=0x9c3127,fascia=0x555961,wall=0xe4d9c7
const shop=parcel(157,{
  turns:2,type:'shop',name:'Cox’s Smokers Outlet',height:5.769,roofColor:0x989897,
  plan({row,area,walk}){
    area(-5.335,4.736,24.412,32.557,.011,0xa5a097)
    area(8.825,13.94,9.647,11.059,0,0xa09b92,surface.old,-.019)
    area(1.404,21.915,10.674,5.6,.015,0x9d9a95,surface.old,-.005)
    walk(.12,12.797,13.248,4.011)
    walk(-7.178,.053,1.565,21.7)
    row(-10.629,-.5,7,-turn,[0,2,5],2.804,4)
  },
  collide(solid,post){
    solid(4.315,20.691,3.084,3.607)
    solid(-3.682,-11.425,1.498,.972)
    solid(2.483,-11.584,5.892,1.424)
    solid(1.087,-13.215,6.763,.137,-.179)
    solid(-7.176,-4.928,1.275,.994)
    post(2.838,24.759,.216)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.041,0,12.87,4.197,21.695,wall,62)
      m.box(0,4.137,0,12.94,.118,21.758,0x999697,0,3)
      m.box(0,3.133,10.948,13.393,2.563,.466,fascia,metal,0,true)
      m.box(0,5.683,10.956,13.431,.116,.511,red)
      m.box(-6.563,3.138,-.034,.429,2.562,21.813,fascia,metal,0,true)
      m.box(-6.561,5.683,-.028,.492,.116,21.839,red)
      m.box(-5.611,3.054,11.242,1.835,2.704,.172,white)
      m.sign(-5.611,4.411,11.34,1.641,1.162,special)
      panes(m,.862,1.033,10.909,1.746,1.373,2,white)
      m.box(.862,.975,11.06,2.075,.084,.426,iron)
      awning(m,.862,2.912,11.191,2.397,.896,.746,red)
      m.sign(.862,3.308,11.639,2.126,.666,drive,-1.2)
      // The bins and the separate sign leave a full width lane between them and the store.
      pylon(m,b,2.838,24.759,.012,4.064,2.674,2.76,logo,red,.351)
      m.box(4.315,.031,20.691,3.084,1.625,3.607,0x858481,metal)
      m.box(4.315,1.634,20.691,3.177,.099,3.697,iron)
      m.place(shift(b,6.445,0,turn))
      m.box(-.009,.012,0,21.692,4.026,.064,0xe9e4db,62)
      m.sign(.031,2.052,.044,15.478,2.704,mural)
      m.place(shift(b,-6.439,0,-turn))
      entrance(m,2.557,.043,.067,1.902,2.572,0xaba69f)
      for(const [x,w] of [[-2.407,2.528],[.381,2.444],[4.722,1.443]])
        panes(m,x,1.04,.063,w,1.392,w>2?2:1,0xa09d96)
      m.sign(-2.847,4.373,.411,3.917,2.037,badge)
      board(m,2.314,4.388,.425,4.462,1.283,{text:'Spirit Shoppe',ink:'#fcf3dc',paper:'#9e211d',font:'bold 1em Georgia'},red)
      for(const x of [-9.343,9.325])board(m,x,4.451,.425,1.626,2.538,
        {text:'Spirit',sub:'Shoppe',paper:'#e9e4db',ink:'#95362a',font:'bold 1em Georgia'},white)
      m.box(-4.928,.025,.723,1.275,1.647,.994,white)
      m.place(shift(b,0,-10.86,Math.PI))
      serviceDoor(m,4.664,0,0xcabea7)
      m.place(shift(b,1.087,-13.215,-.179))
      m.box(0,.031,0,6.763,1.81,.136,white,63)
      for(const x of [-3.38,0,3.38])m.box(x,0,0,.176,1.984,.18,white)
    }else{
      for(const x of [-3.683,1.475,3.539]){
        m.box(x,.017,-11.566,1.348,1.155,1.228,0x999795,5,6)
        m.box(x,1.161,-11.532,.454,2.394,.381,0xb9afa5)
        m.box(x,3.345,-11.155,.454,.379,1.122,0xaf9b91)
      }
      for(const x of [-3.677,4.166])m.box(x,2.512,10.918,.245,.154,.223,iron)
      for(const s of [-1,1]){
        m.box(4.315+s*1.45,.053,22.598,.121,1.717,.133,iron)
        m.box(4.315+s*.752,.153,22.54,1.326,1.363,.121,0xdcd6c8)
      }
      m.place(shift(b,-6.439,0,-turn))
      for(const x of [-5.244,-4.617])m.box(x,.14,1.232,.503,1.447,.069,0xd4dce1)
      m.box(-.935,.026,.455,.469,.92,.481,iron)
    }
  }
})
export const cox=[shop]
