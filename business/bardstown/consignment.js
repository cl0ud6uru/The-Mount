import {shift,turn,white,iron,black,glass,concrete,panel,panes,board,gable,entrance,courses,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {hall,bay,serviceDoor} from './architecture.js'

const blue=0x516a7c,brown=0x694b41,mortar=0x9c654b,ivory=0xe8e1cd
const canopy=[-12.235,-8.863,-5.449,-3.164,.169,3.797,7.503,10.712,12.232]
function sign(c,w,h){
  c.fillStyle='#873948'
  c.fillRect(0,0,w,h)
  c.lineWidth=h*.024
  c.strokeStyle='#dabcb2'
  c.strokeRect(w*.021,h*.021,w*.958,h*.958)
  type(c,"Cindy’s",w/2,h*.293,w*.871,h*.463,'#fff0e4','bold 1em Georgia')
  type(c,'Consignments',w/2,h*.698,w*.898,h*.267,'#fff0e4','bold 1em Georgia')
}
const sideSign={text:"Cindy’s",sub:'Consignments',paper:'#853e4b',ink:'#ffe9e2',font:'bold 1em Georgia'}
const rearSign={text:'Town & Country',paper:'#465b76',ink:'#e4e9e7',font:'bold 1em Georgia'}
function front(m,b,near){
  m.place(b)
  const v=28.972
  if(!near){
    courses(m,0,0,v,24.747,3.087,mortar,finish.blend,2.671)
    courses(m,0,3.076,v,24.747,2.932,blue,finish.siding)
    for(const x of [-9.517,-5.583,-1.672,3.811,7.157,10.387]){
      panes(m,x,3.727,v+.054,1.097,1.852,1,white,2,87)
      for(const s of [-1,1])panel(m,x+s*.814,3.723,v+.067,.45,1.856,finish.shutter,0x443633)
    }
    for(const [x,w,n] of [[-8.864,5.632,3],[-5.211,1.521,1],[1.993,3.164,2],[5.856,2.889,2],[9.957,3.671,2]])
      panes(m,x,.369,v+.052,w,2.348,n,white,1,glass)
    entrance(m,-1.385,.137,v+.091,2.272,2.503,white,true)
    for(const x of [-2.865,.093])panes(m,x,.328,v+.059,.683,2.283,1,white)
    m.box(0,.004,30.118,24.81,.147,2.272,0xbcb1a3,concrete,concrete)
    // Shingles, slim fascia and posts run past the ends of the glazing.
    for(let i=0;i<6;i++){
      const x=-12.745+i*4.249
      shedRoof(m,x,x+4.249,31.408,28.834,2.929,3.583,1,brown,ivory)
    }
    m.box(0,2.686,31.338,25.489,.237,.164,white)
    for(const u of canopy)m.box(u,.11,31.129,.139,2.661,.135,white)
    board(m,-1.385,3.607,31.408,1.415,1.463,sign,0x673c3b)
  }else{
    for(const x of canopy)m.box(x,.102,31.125,.173,.179,.18,ivory)
    for(const x of [-5.314,2.594])m.sign(x,1.964,v+.136,.701,.32,{text:'OPEN',paper:'#374364',ink:'#ff8d72'})
    for(const x of [-1.94,-.875])m.sign(x,1.59,v+.243,.731,.55,{text:'Cindy’s',sub:'Consignments',ink:'#f6eee5'})
    for(const x of [-9.901,-1.733,6.485])m.box(x,2.792,30.582,.942,.051,.201,white,0,0,true)
  }
}
const shop=parcel(103,{
  type:'shop',name:'Cindy’s Consignments',height:7.714,roofColor:brown,open:true,
  plan({area,walk,row,patch}){
    area(.264,36.158,28.129,10.991,-.039,0x918881)
    row(.08,35.439,8,.038,[0,2,4,6,7],2.976)
    walk(-1.362,31.558,3.339,.696)
    area(10.813,11.613,19.654,39.813,.002,0x999086,surface.old,-.019)
    patch([[.263,9.718],[19.936,5.827],[16.034,-32.19],[.851,-32.199]],-.009,0xb1a797,surface.gravel)
    row(4.772,-14.817,10,-turn,[0,1,2,3,6,8],2.86)
  },
  collide(solid,post){
    solid(.009,22.452,24.747,13.037)
    solid(-5.72,-7.483,13.338,47.391)
    solid(6.654,12.064,11.434,7.989)
    for(const x of canopy)post(x,31.129,.085)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      // The blue north wing runs five times as deep as the front shop.
      hall(m,b,-5.718,-5.381,13.331,51.582,5.965,1.479,{wall:blue,skin:finish.siding,roof:brown,trim:ivory,cover:finish.shingle})
      // Closed ends on the cross ridge. Its upper floor lines up with
      // the clapboards above the six shuttered windows on the road side.
      m.box(.009,-.046,22.45,24.747,6.058,13.01,blue,finish.siding)
      m.place(shift(b,.009,22.45,turn))
      gable(m,0,0,13.649,25.318,6.013,1.568,brown,blue,ivory,finish.siding,1)
      m.place(b)
      hall(m,b,6.641,12.063,11.447,7.992,3.391,.804,{shape:'side',wall:0x8897a2,roof:0x9d7461,trim:ivory})
      for(const x of [-8.031,-1.217,8.352,8.867,9.376]){
        m.box(x,7.246,22.312,.187,.901,.194,iron)
        m.box(x,8.101,22.312,.274,.072,.279,black)
      }
      // Front-facing upper gables have different boards at the two ends.
      m.place(shift(b,-12.574,22.441,-turn))
      board(m,0,5.066,.073,4.27,1.93,sideSign,0x6c4149)
      panes(m,4.256,3.781,.047,1.021,1.531,1,white,2,87)
      m.place(shift(b,12.571,22.441,turn))
      board(m,.044,4.821,.094,4.714,1.769,rearSign,white)
      panel(m,0,.001,.01,12.93,2.79,0,0x87949c)
      m.place(shift(b,.964,-7.45,turn))
      for(const x of [-15.505,-3.301,12.321,18.813])serviceDoor(m,x,0,0x637482)
      bay(m,5.775,0,3.817,3.012,0x92a0a4)
    }else{
      m.place(shift(b,12.573,22.449,turn))
      for(let i=0;i<5;i++){
        const x=-5.143+i*.446
        m.box(x,.67,.048,.054,5.646,.082,iron)
        m.box(x,1.111,.091,.311,.464,.195,0x656a69)
        panel(m,x,1.209,.204,.214,.222,0,0xb8b5a4)
      }
      m.place(shift(b,6.636,8.057,Math.PI))
      serviceDoor(m,2.061,0,white)
    }
    front(m,b,near)
  }
})
export const consignment=[shop]
