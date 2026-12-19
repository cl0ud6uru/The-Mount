import {turn,white,black,iron,brick,metal,shift,courses,panes,entrance,board,shrub,vent,lantern,hip,
  flagpole,fence,awning,bollard} from './kit.js'
import {clearance,orderStation,pickup,lampRow} from './driveThrough.js'
import {type} from './lettering.js'

const blue=0x496ea1,cream=0xedeae4,buff=0xd7be9e,oak=0x2b2a2c
function pnc(c,w,h){
  const s=h*.456,x=s*1.13
  c.fillStyle='#f46d21';c.beginPath();c.arc(x,h/2,s,0,Math.PI*2);c.fill()
  c.fillStyle='#fefaf3'
  for(let i=0;i<3;i++){
    c.save();c.translate(x,h/2);c.rotate(i*Math.PI*2/3)
    c.beginPath();c.moveTo(-s*.534,s*.42);c.lineTo(0,-s*.732);c.lineTo(.186*s,-.371*s);c.lineTo(-s*.154,s*.42);c.fill()
    c.restore()
  }
  type(c,'PNC BANK',(w+2.1*s)*.5,h*.526,w-2.47*s,h*.638,'#174374','bold 1em Georgia')
}
// The five tall red shrubs by the service door have clipped sides and
// rounded shoulders. The lower row beneath the glass stays green.
function pncHedge(m,x,h){
  const corners=[[-.7,1],[.7,1],[1,.7],[1,-.7],[.7,-1],[-.7,-1],[-1,-.7],[-1,.7]]
  const ring=(r,y)=>corners.map(([u,v])=>[x+r*u,y,9.83+r*v])
  const base=ring(.59,.04),side=ring(.745,h-.23),top=ring(.597,h)
  for(let i=0;i<8;i++){
    const j=(i+1)%8
    m.face(base[i],base[j],side[j],side[i],79,0xc56a8a)
    m.face(side[i],side[j],top[j],top[i],79,0xde7a93)
    m.face(top[i],top[j],[x,h+.041,9.83],null,79,0xea8c9f)
  }
}
function branch(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.083,-1.788,20.092,4.527,13.302,buff,brick)
    m.box(-1.707,-.073,6.434,16.748,4.52,4.07,buff,brick)
    hip(m,-1.738,0,18.478,18.28,4.623,2.313,blue)
    hip(m,7.116,-1.875,8.875,14.569,4.62,1.524,blue)
    courses(m,-1.609,.174,8.477,16.662,4.09,buff,brick)
    m.box(-1.618,.031,8.502,16.772,.476,.229,0xb29d87)
    m.box(-1.612,4.165,8.514,16.905,.237,.302,white)
    // Bring the white sign surround forward of the hip's 9.14 m eave.
    // The central picture window is unbroken between the divided sidelights.
    m.box(3.45,0,8.68,6.79,.87,1.28,buff,brick)
    m.box(3.45,.87,8.68,6.79,4.4,1.04,white)
    m.box(3.45,5.254,8.68,6.979,.171,1.4,cream)
    panes(m,3.45,.89,9.247,1.52,2.49,1,white)
    for(const s of [-1,1]){
      m.box(3.45+s*2.99,.87,9.19,.81,4.38,.26,cream)
      panes(m,3.45+s*1.18,.89,9.247,.84,2.49,1,white,2)
      panes(m,3.45+s*2.23,.89,9.247,.61,2.49,1,white,2)
    }
    m.sign(3.45,4.267,9.24,4.52,.83,pnc)
    m.box(-8.76,0,8.55,1.2,2.47,.223,0x8e867e)
    m.box(-8.76,.056,8.665,1.068,2.329,.045,cream)
    // On the return, keep the door sign below the projecting soffit.
    m.place(shift(b,10.052,-1.899,turn))
    m.box(0,-.015,0,6.69,5.188,.397,cream)
    panes(m,0,.12,.243,5.9,3.326,6,white)
    entrance(m,0,.12,.299,2.26,3.326,white)
    m.sign(0,3.925,.268,4.52,.83,pnc)
    m.place(b)
    // Blue-roofed motor bank extends past the west wall on slender columns.
    hip(m,-16.056,-2.117,14.29,10.399,4.037,1.734,blue)
    m.box(-16.046,3.545,-2.119,14.28,.358,10.254,white,0,0,true)
    for(const x of [-22.471,-18.209,-13.659]){
      for(const z of [-6.44,2.027])m.box(x,0,z,.56,3.605,.56,buff,brick)
      m.box(x,.011,-2.203,.716,.167,9.396,0xb5aaa0)
      m.box(x,.151,-1.47,.561,1.466,.873,iron)
      m.box(x,1.61,-1.47,.665,.243,1.015,white)
    }
    m.place(shift(b,-10.08,-1.614,-turn))
    panes(m,0,.82,.039,2.275,1.9,2,iron)
    board(m,3.684,1.622,.187,1.12,.693,{text:'ATM',paper:'#1b4e7a'})
    m.place(b)
    fence(m,2.957,27.37,65.078,1.203,oak)
    return
  }
  // Service entrance, hooded light and the two vents below the gutter.
  m.box(-8.36,1.018,8.724,.151,.055,.082,iron)
  m.box(-8.76,2.575,8.58,.49,.25,.204,iron,0,0,true)
  m.box(-8.76,2.565,8.623,.39,.075,.163,0xfff0cd,0,0,true)
  for(const [x,w] of [[-8.96,.62],[-6.08,.23]])m.box(x,4.191,8.688,w,.166,.071,cream,5)
  m.box(-.24,.065,8.65,.128,4.39,.15,white)
  for(let i=0;i<5;i++)pncHedge(m,-7.27+1.6*i,1.55+.046*Math.cos(i*1.55))
  for(const x of [1.6,2.82,4.06,5.29])shrub(m,x,9.956,.686,.781)
  for(const x of [-26,-15.09,-5.09,4.55,14.37,24.093,33.47])shrub(m,x,28.281,.926,1.277)
  for(const x of [-22.471,-18.209,-13.659]){
    bollard(m,x,2.476,white);bollard(m,x,-6.94,white)
    board(m,x+1.866,3.37,2.927,1.413,.356,{paper:'#18654b',text:'OPEN'},black)
  }
  flagpole(m,b,13.471,8.077,9.387,1.126)
  lantern(m,4.188,22.879,6.34)
  lantern(m,-25.86,16.81,6.34)
}
export const pncBank={
  x:641.49,z:-236.15,angle:.50406,draw:branch,
  collide(solid,post){
    // The picture window and entrance project beyond the surveyed walls.
    solid(3.45,8.68,6.79,1.28)
    solid(10.24,-1.899,.46,6.69)
    for(const x of [-22.471,-18.209,-13.659])solid(x,-2.214,.69,9.539)
    solid(2.957,27.37,65.078,.164)
    post(13.471,8.077,.099);post(4.188,22.879,.268);post(-25.86,16.81,.273)
  },
  plan({area,walk,lawn,row,tree}){
    area(-1.748,-4.351,55.786,53.272)
    area(-22.62,-26.646,15.774,13.606)
    walk(.025,-1.227,22.176,14.17)
    walk(-1.889,7.691,18.706,5.161)
    lawn(1.97,25.394,59.166,5.059)
    lawn(.097,10.224,15.855,1.836)
    row(-15.443,18.936,6,0,[2,5])
    row(10.221,18.748,5,0,[2])
    row(23.612,-5.37,8,turn,[0,3,6])
    tree(-26.839,24.322,7.65)
  }
}

const red=0xc63438,gray=0x494447
const kfcLetters={text:'KFC',ink:'#fffdf9',font:'italic bold 1em Georgia'}
function chicken(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.055,0,11.173,5.987,20.245,cream)
    m.box(0,.024,0,11.287,.585,20.36,gray)
    m.box(0,5.79,0,11.495,.237,20.456,white,0,3)
    m.box(0,6.024,0,10.968,.05,20.06,0xaba9a1,0,3)
    // Vertical red bands continue around the corner, then fold out
    // across the soffit and over the upper lip of the sign tower.
    m.box(-1.229,.024,9.046,7.807,7.361,3.341,red)
    for(let j=0;j<7;j++){
      const x=-4.577+j*1.116,tint=j%2?white:red
      m.box(x,0,10.754,1.12,7.427,.116,tint)
      m.box(x,7.347,10.886,1.12,.213,2.065,tint,0,0,true)
      m.box(x,7.436,11.774,1.12,.764,.291,tint)
    }
    m.box(-1.229,7.357,9.12,7.88,.148,3.351,gray)
    m.box(-1.229,4.393,10.881,5.51,1.724,.149,black)
    m.sign(-1.229,5.256,10.976,5.13,1.674,kfcLetters)
    // The bypass-facing glass bay sits inside a tall, dark surround.
    m.box(4.083,.026,10.18,2.558,4.835,.2,black)
    panes(m,4.083,.117,10.309,2.149,3.317,2,white)
    for(const y of [1.106,2.491])m.box(4.083,y,10.377,2.149,.08,.058,white)
    awning(m,4.083,3.433,10.273,2.224,.937,1.237,red,.091)
    for(const side of [-1,1]){
      m.place(shift(b,side*5.63,0,side*turn))
      m.box(0,4.147,.069,20.331,1.182,.155,red)
      for(const x of [-9.221,-7.148,-5.075])m.box(x*side,.073,.086,1.01,5.782,.176,red)
      m.sign(.64,4.739,.195,5.421,1.196,kfcLetters)
      if(side<0) {
        pickup(m,-4.37,.138,1.739,gray,red)
        m.box(-6.928,.04,.11,1.235,2.788,.192,gray)
      }else{
        entrance(m,-2.803,.131,.092,2.026,2.85,white)
        for(const x of [.227,3.64,7.035])panes(m,x,.647,.107,3.142,2.589,3,iron,1,83)
        awning(m,-2.803,3.149,.103,3.643,1.266,.61,red)
      }
    }
    m.place(b)
    fence(m,-6.835,29.601,123.165,1.167,oak)
    return
  }
  // A center seam divides the two louvered red panels.
  for(let i=1;i<8;i++){
    const y=3.433+1.237*i/8,z=11.21-.937*i/8
    m.face([2.971,y,z+.036],[5.195,y,z+.036],[5.195,y+.043,z-.033],[2.971,y+.043,z-.033],0,0xe26159)
  }
  m.face([4.053,3.433,11.249],[4.113,3.433,11.249],[4.113,4.67,10.312],[4.053,4.67,10.312],0,0xf18a78)
  lampRow(m,-1.229,10.79,6.936,2.798,2)
  for(const z of [-6.259,2.293])vent(m,.677,6.091,z,2.073,2.294,.714)
  for(const x of [-4.912,-3.693,-2.423,-1.32,.046,1.546])shrub(m,x,11.429,.72,.785)
  orderStation(m,b,-1.181,-14.31,turn,red)
  clearance(m,b,9.116,-20.51,-turn)
  directionSign(m)
  for(const [x,z] of [[10.891,17.689],[-18.09,18.515],[10.77,-18.46]])lantern(m,x,z,7.698)
  for(const x of [-47.163,-30.328,-12.185,4.896,22.66,39.913])shrub(m,x,28.565,.77,1.013)
}
function directionSign(m){
  m.box(13.422,0,18.582,.171,.917,.171,black)
  board(m,13.422,1.082,18.582,1.896,.716,{text:'← DRIVE THRU',paper:'#b2262c'})
}
export const kfc={
  x:632.14,z:-280.67,angle:2.13407,draw:chicken,
  collide(solid,post){
    solid(-6.835,29.601,123.165,.145)
    solid(-1.229,10.475,7.793,.725)
    solid(-1.181,-14.31,1.074,2.46)
    for(const [x,z] of [[9.116,-20.51],[13.422,18.582],[10.891,17.689],[-18.09,18.515],[10.77,-18.46]])post(x,z,.26)
  },
  plan({area,walk,lawn,row,tree}){
    area(1.13,-1.25,40.751,55.16)
    walk(.55,.26,12.691,21.998)
    lawn(-7.355,33.698,121.537,8.189)
    row(11.219,2.154,8,turn,[0,3,5,7],2.913,2)
    row(-17.445,-10.458,6,turn,[1,2])
    for(const [x,h] of [[-43,9.55],[-26.43,9.45],[-11.957,7.66],[9.252,8.07],[25.096,8.872],[41.083,8.141],[53.4,8.712]])tree(x,31.161,h)
  }
}
