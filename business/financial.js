// Bank branches measured in the axes of their individual sites. The lobby
// and each teller island have independent footprints beneath the roof.
import {turn,shift,white,black,iron,steel,brick,metal,shingle,glass,
  courses,panes,entrance,hip,gable,board,shrub,fence,lantern,bollard,flagpole,flat,vent,stone} from './kit.js'
import {type} from './lettering.js'
import {reservedPair} from './banking.js'
import {surface} from '../pavement.js'

const sand=0xe3d1b3, putty=0xd2c7b4, ash=0xbcb7ad, bronze=0x332e2a,
  pearl=0xf5f1e8, slate=0x51525b, wheat=0xdaa379

// Each island has a full-depth curb, a pair of canopy supports and a
// pneumatic tube console. Rotate this same layout for a rear drive.
function tellerIslands(m,b,layout,near){
  const {frame:f,dividers,wall,half,beam,trim,base,guards}=layout
  m.place(shift(b,f.x,f.z,f.angle))
  let last=wall
  for(const x of dividers){
    const lane=(x+last)*.5
    if(!near){
      m.box(x,-.017,0,.756,.181,2*half+.83,ash)
      for(const s of [-1,1]){
        const z=s*half
        m.box(x,.147,z,.363,beam-.146,.379,trim)
        m.box(x,.141,z,.774,.876,.789,base,brick)
        m.box(x,1.02,z,.817,.096,.842,putty)
        m.box(x,beam-.198,z,.554,.226,.565,trim)
      }
      m.box(x,.144,0,.484,1.604,.837,trim)
      m.box(x,1.668,0,.227,beam-1.66,.241,steel)
    }else{
      m.box(x,.889,0,.746,.834,.786,0x848784)
      m.box(x,1.247,0,.761,.342,.618,black)
      m.box(x,1.652,0,.809,.115,.937,trim)
      for(const s of [-1,1]){
        if(guards)bollard(m,x,s*(half-.908),guards,.159)
        m.box(x+.383*s,1.038,.1,.048,.074,.171,0xa6beb2)
        m.box(x+.383*s,1.052,-.14,.048,.053,.089,0x71b26a)
        m.box(lane,beam-.101,s*half*.61,.407,.091,.928,0xf7ebca,0,0,true)
      }
      if(guards){
        const sign=shift(shift(b,f.x,f.z,f.angle),lane,half+.147)
        m.place(sign)
        board(m,0,beam-.223,0,1.018,.316,{text:'OPEN',ink:'#7ee38c',paper:'#182224'},iron)
        m.place(shift(b,f.x,f.z,f.angle))
      }
    }
    last=x
  }
  m.place(b)
}
function islandCollisions(solid,{frame,dividers,half}){
  for(const x of dividers){
    const p=shift(frame,x,0)
    solid(p.x,p.z,.817,2*half+.833,p.angle)
  }
}

function peoplesMark(c,w,h){
  c.fillStyle='#e5e4df';c.fillRect(0,0,w,h)
  c.strokeStyle='#bd3030';c.lineWidth=w*.024;c.lineCap='round'
  for(const i of [0,1]){
    c.save()
    c.translate(w*.183,h*.49);c.rotate(Math.PI*i)
    c.beginPath();c.moveTo(-w*.087,h*.128);c.lineTo(-w*.087,-h*.211)
    c.bezierCurveTo(-w*.087,-h*.454,w*.075,-h*.459,w*.075,-h*.212)
    c.quadraticCurveTo(w*.075,-h*.119,w*.039,-h*.106);c.stroke();c.restore()
  }
  c.beginPath();c.moveTo(w*.18,h*.25);c.lineTo(w*.18,h*.727);c.stroke()
  type(c,'Peoples',w*.625,h*.331,w*.622,h*.352,'#153c74')
  type(c,'Bank',w*.517,h*.712,w*.413,h*.323,'#153c74')
}
const peoplesLanes={frame:{x:0,z:-.16,angle:0},wall:-2.424,dividers:[-6.215,-10.009,-13.802],
  half:3.754,beam:3.241,trim:pearl,base:putty}
const oakSign={x:3.244,z:29.564,angle:-.976}
function peoples(m,b,near){
  m.place(b)
  const upper=0xf0ece2,lower=0xcfc3ae,roof=0x555560
  if(!near){
    // Two-tone architectural panels and full-height dark curtain glass.
    m.box(5.771,-.056,.092,16.39,4.187,16.307,upper)
    m.box(5.771,.018,.092,16.475,1.048,16.386,lower)
    m.box(5.771,1.049,.092,16.5,.069,16.407,0xbbb29f)
    m.box(5.771,3.914,.092,16.599,.276,16.508,putty)
    hip(m,5.771,.092,17.647,17.471,4.284,2.758,roof,metal,bronze)
    panes(m,5.46,.167,8.356,4.553,3.739,3,black,3)
    panes(m,10.928,.072,8.356,3.986,3.824,4,black,3)
    entrance(m,10.928,.063,8.47,2.043,2.56,black)
    board(m,.263,2.274,8.391,3.475,1.728,peoplesMark,0x8e8a82,.167)
    m.place(shift(b,13.971,.092,turn))
    for(const x of [-5.028,0,5.028])panes(m,x,.158,.09,4.417,3.738,3,black,3)
    m.place(shift(b,5.772,-8.066,Math.PI))
    panes(m,-4,.722,.093,4.436,2.869,3,black,2)
    panes(m,1.107,.722,.093,3.699,2.869,3,black,2)
    entrance(m,6.156,.041,.087,1.131,2.478,bronze,false)
    m.place(shift(b,-2.432,-.167,-turn))
    panes(m,.391,.946,.113,3.069,1.205,3,bronze)
    m.box(.391,.875,.177,3.226,.113,.406,ash)
    // The canopy is a separate cross ridge with a smooth dark cornice.
    m.place(shift(b,-8.219,-.16,turn))
    gable(m,0,0,10.437,13.145,3.782,1.636,roof,putty,bronze,0,metal)
    m.box(0,3.246,0,10.359,.539,13.091,putty,0,0,true)
    for(const x of [-5.154,5.154])m.box(x,3.577,0,.169,.226,13.226,bronze)
    m.place(shift(b,oakSign.x,oakSign.z,oakSign.angle))
    m.box(0,-.043,0,.758,3.846,.815,0xd6d6ca)
    m.box(0,3.627,0,3.222,.766,.505,black,0,0,true)
    m.box(0,4.438,0,3.368,1.788,.579,ash,0,0,true)
    for(const x of [-.97,.97])m.box(x,4.38,0,.118,.08,.242,iron)
    for(const s of [-1,1]){
      m.place(shift(b,oakSign.x,oakSign.z,oakSign.angle+(s<0?Math.PI:0)))
      m.sign(0,5.33,.301,3.304,1.739,peoplesMark)
      m.sign(0,4.006,.263,3.03,.57,{text:'DRIVE THRU',ink:'#ff5347',paper:'#171517'})
    }
    flagpole(m,b,16.337,9.333,8.496,.37)
  }else{
    for(const x of [-2.37,13.933]){
      for(const z of [-8.18,8.357])m.box(x,.014,z,.117,4.162,.136,bronze)
    }
    for(const x of [-1.655,-.325,1.005,2.335,8.331])
      m.box(x,1.116,8.247,.024,2.791,.014,0xbeb8ac)
    for(const x of [-1.016,1.178,3.387,8.414,13.812])
      shrub(m,x,8.894,.326,.374)
    for(const z of [-6.244,-3.025,1.481,4.185,7.334])shrub(m,14.926,z,.567,.481)
    for(const x of [-12.39,-7.01,-3.18])m.box(x,3.179,4.102,.164,.178,.185,0x79736b)
    for(const x of [7.719,13.97]){
      m.box(x,.005,10.408,.077,1.403,.082,steel)
      board(m,x,1.516,10.442,.346,.472,{text:'♿',paper:'#275992',border:'#fff'},steel,.051)
    }
    lantern(m,22.43,9.651,6.883,true)
    // The west drive exits toward Oakbrooke, to the left of the reader board.
    m.place(shift(b,-4.01,36.31,.042))
    m.face([-.147,.014,.23],[.147,.014,.23],[.147,.014,-1.028],[-.147,.014,-1.028],0,white)
    m.face([0,.014,1.061],[.623,.014,.23],[-.623,.014,.23],null,0,white)
  }
  tellerIslands(m,b,peoplesLanes,near)
}
const peoplesOakbrooke={
  x:406.61,z:-531.99,angle:.93963,rotation:turn,draw:peoples,open:true,
  collide(solid,post){
    solid(5.771,.092,16.489,16.412)
    islandCollisions(solid,peoplesLanes)
    solid(oakSign.x,oakSign.z,.773,.837,oakSign.angle)
    post(16.337,9.333,.088);post(22.43,9.651,.294)
    for(const x of [7.719,13.97])post(x,10.408,.066)
  },
  plan({area,row,walk,lawn,tree}){
    area(-10.54,.56,17.761,47.806,0,0x696768)
    area(6.024,-22.543,49.19,18.213,0,0x6b6a69)
    area(9.258,18.077,48.008,14.551,0,0x676568)
    area(27.213,-.242,13.85,42.317,0,0x6b696a)
    area(-2.284,34.323,7.846,19.313,.042,0x6b6a69)
    area(32.785,31.808,7.279,23.617,0,0x686666)
    walk(6.065,9.989,17.024,1.467)
    walk(10.919,8.777,3.775,1.565)
    lawn(2.998,8.754,11.667,.85)
    lawn(15.642,1.067,2.873,17.926)
    lawn(-1.914,13.627,1.823,6.282)
    lawn(20.286,10.759,5.865,3.671)
    // The yellow curb cut connects the marked aisle to the entrance walk.
    row(8.463,13.621,6,0,[5],2.984)
    reservedPair(area,9.955,13.621,2.984)
    area(9.955,10.48,1.64,.484,0,0xe7ae41,surface.paint,.028)
    row(6.067,-28.328,10,0,[1,4,8])
    row(30.485,-1.487,6,turn,[0,3])
    tree(10.411,31.338,5.576);tree(-19.777,32.164,6.967)
  }
}

// The steel-framed porch is open underneath. The glazed gable behind
// it has its own triangular panes, mullions and sloping white trim.
function rake(m,x,y,z,w,d,rise,tint,trim=pearl,skin=shingle){
  const l=[x-w/2,y,z],p=[x,y+rise,z],r=[x+w/2,y,z]
  const back=([u,v,t])=>[u,v,t-d],down=([u,v,t])=>[u,v-.128,t]
  for(const [a,b] of [[l,p],[p,r]]){
    m.face(a,b,back(b),back(a),skin,tint)
    m.face(down(back(a)),down(back(b)),down(b),down(a),0,trim)
    m.face(down(a),down(b),b,a,0,trim)
  }
  for(const s of [-1,1])m.box(x+s*w/2,y-.143,z-d/2,.119,.174,d+.042,trim)
}
function glassGable(m,x,y,z,w,rise,trim=pearl){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x,y+rise,z],null,glass,0xc8ebe8)
  m.box(x,y-.024,z,w,.062,.077,trim)
  for(const i of [-1,0,1])m.box(x+i*w*.248,y,z,.056,rise*(1-Math.abs(i)*.496),.065,trim)
  for(const s of [-1,1]){
    const a=[x+s*w/2,y,z+.031],b=[x,y+rise,z+.031],u=s>0?b:a,v=s>0?a:b
    m.face(u,v,[v[0],v[1]+.084,v[2]],[u[0],u[1]+.084,u[2]],0,trim)
  }
}
const parkLanes={frame:{x:-.327,z:-7.964,angle:turn},wall:0,
  dividers:[4.149,8.293,12.419],half:4.141,beam:3.541,trim:sand,base:wheat,guards:0xe8a527}
const bypassFence={x:-30.516,z:-.35,angle:turn+.098}
function parkCommunity(m,b,near){
  m.place(b)
  const buff=0xebbb87,clay=0x8c5140,cap=0x656a72,sill=0xf1ddbc
  if(!near){
    // The pale brick lobby steps back on both ends, leaving a tall
    // glazed corner and a lower, offset gable facing the bypass.
    for(const [x,z,w,d] of [[.96,-.027,15.167,15.85],[-9.182,-2.272,5.135,11.401],[10.143,-1.757,3.214,12.408]]){
      m.box(x,-.044,z,w,4.129,d,buff,brick)
      m.box(x,.016,z,w+.043,.694,d+.04,clay,brick)
      m.box(x,.712,z,w+.137,.108,d+.122,sill)
      m.box(x,3.768,z,w+.179,.286,d+.167,sill)
    }
    m.place(shift(b,.96,-.034,turn))
    gable(m,0,0,16.315,15.757,4.115,2.341,cap,buff,sill,brick)
    m.place(shift(b,0,-2.265,turn))
    gable(m,0,0,11.86,24.165,4.068,2.143,cap,buff,sill,brick)
    m.place(b)
    courses(m,.961,.826,7.906,15.117,2.925,buff)
    for(const x of [-6.424,-1.048,8.31]){
      m.box(x,.051,7.99,.342,3.938,.338,buff,brick)
      m.box(x,.05,8.014,.423,.713,.399,clay,brick)
      m.box(x,3.638,8.01,.447,.235,.418,sill)
    }
    panes(m,-5.705,2.055,7.977,.745,.739,1,sand)
    // Narrow lights flank the larger panes along the Eastbrooke frontage.
    panes(m,3.588,.949,7.984,8.372,1.967,3,pearl)
    for(const x of [.798,3.588,6.378])for(const s of [-1,1])
      m.box(x+s*.668,.958,8.048,.057,1.944,.062,pearl)
    m.box(3.588,2.246,8.051,8.339,.053,.045,white)
    for(const x of [2.193,4.983])m.box(x,.923,8.062,.124,2.008,.127,pearl)
    m.box(3.588,2.919,8.017,8.577,.154,.221,sill)
    // White double doors, exposed metal brackets and a high fan of glass.
    const door=-3.324
    m.box(door,.021,8.201,3.607,4.642,.714,buff,brick)
    gable(m,door,6.932,4.085,3.603,4.579,.957,cap,buff,white,brick)
    panes(m,door,.091,8.608,3.044,4.437,4,white,4)
    glassGable(m,door,4.524,8.68,3.207,.81)
    entrance(m,door,.058,8.738,1.939,2.364,white)
    // White door leaves with deep kick panels and a narrow meeting stile.
    for(const s of [-1,1]){
      m.box(door+s*.484,.079,8.817,.952,.349,.066,white)
      m.box(door+s*.895,.414,8.809,.151,1.856,.072,white)
    }
    m.box(door,.411,8.808,.159,1.862,.061,white)
    m.box(door,1.986,8.813,1.957,.423,.078,white)
    rake(m,door,2.938,9.905,3.967,1.459,.772,slate,white,metal)
    for(const s of [-1,1]){
      m.box(door+s*1.588,.722,8.644,.291,2.311,.318,sill)
      m.box(door+s*1.574,2.751,9.148,.102,.112,1.4,iron)
    }
    // The reference shows bare brick above the window band. Keep the
    // branch name on the small visitor plaque beside the doorway.
    board(m,-1.713,1.641,8.821,.558,.396,{text:'Park Community',sub:'CREDIT UNION',paper:'#224c52'},iron,.055)
    m.place(shift(b,-6.649,0,-turn))
    // The bypass sees a two-column corner window with closely spaced transoms.
    panes(m,5.799,.728,.094,3.786,3.056,2,white,7)
    m.place(shift(b,-11.766,-2.269,-turn))
    courses(m,0,.831,.01,11.386,2.922,buff)
    for(const u of [1.55,3.488]){
      panes(m,u,1.854,.095,1.066,1.023,1,sill)
      m.box(u,2.906,.117,1.415,.159,.267,sill)
      m.box(u,1.778,.141,1.174,.093,.253,sill)
    }
    for(const x of [.082,5.208]){
      m.box(x,.061,.144,.827,3.766,.405,buff,brick)
      m.box(x,.016,.154,.896,.728,.442,clay,brick)
      m.box(x,3.656,.171,.956,.313,.51,sill)
    }
    m.box(-2.647,.683,.362,5.142,2.437,.589,buff,brick)
    panes(m,-2.647,3.074,.728,4.918,.804,4,sill)
    glassGable(m,-2.647,3.879,.792,4.918,1.091,sill)
    rake(m,-2.647,4.041,.955,5.478,1.047,1.221,cap,sill)
    m.place(shift(b,11.766,-1.747,turn))
    courses(m,0,.837,.009,12.269,2.889,buff)
    for(const x of [-4.427,-1.681,1.062,3.804])panes(m,x,1.143,.094,1.594,1.833,2,sill,2)
    m.place(shift(b,-.327,-7.986,Math.PI))
    panes(m,0,.946,.094,3.109,1.558,3,sill)
    m.box(0,.849,.217,3.223,.116,.432,ash)
    entrance(m,-8.217,.033,.073,1.061,2.375,sill,false)
    m.place(shift(b,-.327,-14.031,turn))
    hip(m,0,0,14.624,10.727,4.003,1.868,cap,shingle,sill)
    m.box(0,3.541,0,14.518,.331,10.532,sand,0,0,true)
    m.place(shift(b,bypassFence.x,bypassFence.z,bypassFence.angle))
    fence(m,0,0,78.117,1.242,0x242321,4)
  }else{
    for(const x of [-5.968,-5.167,-.738,.55,1.417,2.271,3.172,4.214,5.282,6.443,7.907])
      shrub(m,x,8.581,.552,.711+.151*Math.cos(x*1.329))
    for(const [x,z] of [[-7.381,7.652],[-8.224,5.427],[-9.678,4.779],[-11.604,4.819],
      [-12.781,3.394],[-12.978,1.895],[-13.092,.493],[-13.106,-1.691],[-13.145,-3.162],[-13.221,-4.719]])
      shrub(m,x,z,.839,.922)
    for(const x of [-5.647,.716,6.428]){
      m.box(x,3.104,8.068,.183,.171,.288,bronze)
      m.box(x,3.067,8.178,.151,.059,.193,0xfff4da,0,0,true)
    }
    for(const x of [-4.914,-1.773]){
      for(let i=0;i<2;i++){
        const u=x+(i?-.041:.041)
        const a=[u,1.786,8.73],p=[u,2.761,9.761],q=[u,2.833,9.691],r=[u,1.909,8.71]
        if(i)m.face(a,p,q,r,0,iron);else m.face(r,q,p,a,0,iron)
      }
    }
    lantern(m,2.655,27.487,7.678,true)
    lantern(m,22.308,-5.034,7.328)
    m.place(shift(b,-11.766,-2.269,-turn))
    m.box(2.519,3.076,.141,.394,.126,.316,bronze)
    m.box(2.519,3.032,.186,.342,.046,.219,0xfff4da,0,0,true)
    m.place(shift(b,0,0,turn))
    for(const x of [-3.213,3.207])fence(m,x,-27.428,3.451,1.124,0xd5caba,3)
  }
  tellerIslands(m,b,parkLanes,near)
}
const park={
  x:699.13,z:-392.33,angle:-1.17581,rotation:turn,draw:parkCommunity,open:true,
  collide(solid,post){
    solid(.96,-.027,15.21,15.89)
    solid(-9.182,-2.272,5.183,11.453)
    solid(10.143,-1.757,3.261,12.464)
    solid(-3.324,8.308,3.613,.937)
    solid(-12.11,-4.916,.626,5.135)
    solid(bypassFence.x,bypassFence.z,78.161,.157,bypassFence.angle)
    for(const z of [3.213,-3.207])solid(-27.428,z,.157,3.451)
    post(2.655,27.487,.289);post(22.308,-5.034,.29)
    islandCollisions(solid,parkLanes)
  },
  plan({area,row,walk,lawn,tree}){
    area(-.825,-18.022,38.278,19.958,0,0x696866)
    area(-20.89,-2.468,7.524,34.872,0,0x676561)
    area(-18.375,13.137,7.758,12.969,-.415,0x676561)
    area(18.908,-6.028,8.036,20.077,-.419,0x676561)
    area(12.674,16.653,40.235,20.351,0,0x686564)
    area(1.813,18.672,34.562,11.266,0,0x686564)
    walk(1.021,10.144,16.982,1.638)
    walk(-3.246,9.112,2.475,1.228)
    lawn(-10.897,7.513,6.49,6.852)
    lawn(3.295,8.666,10.118,1.187)
    lawn(12.329,11.785,4.194,7.364)
    row(1.214,13.782,6,0,[],2.969,1)
    row(1.561,24.736,9,Math.PI,[0,3,7])
    row(20.185,12.93,4,0,[0,3])
    tree(12.406,12.527,4.684);tree(-10.88,10.37,4.165)
    for(let i=-4;i<=4;i++){
      const p=shift(bypassFence,8.754*i+3.2,-3.865)
      tree(p.x,p.z,5.2+.45*Math.sin(1.5*i))
    }
  }
}

// Davis Drive. The two awnings turn the corner above a continuous
// limestone course. Their sides are open steel trusses, visible from below.
const lnLanes={frame:{x:1.826,z:-7.094,angle:turn},wall:0,
  dividers:[3.983,7.959,11.944],half:4.304,beam:3.695,trim:0xb4afaa,base:0xb3694c,guards:0xe4b83c}
function silverShade(m,x,y,z,w,d=1.566,rise=1.437){
  const l=x-w/2,r=x+w/2
  const a=[l,y,z+d],p=[r,y,z+d],q=[r,y+rise,z],b=[l,y+rise,z]
  m.face(a,p,q,b,metal,0xc7c4bf)
  m.face(b,q,p,a,metal,steel)
  m.box(x,y-.098,z+d,w+.103,.12,.125,0x948e86,0,0,true)
  m.box(x,y+rise-.057,z,w+.122,.123,.131,ash)
  for(const t of [l,r]){
    m.box(t,y-.102,z+d*.5,.072,.073,d,steel)
    // Folded edge of the sheet and the open triangular end frame.
    const A=[t,y,z+d],B=[t,y+rise,z],C=[t,y+rise-.101,z],D=[t,y-.101,z+d]
    m.face(A,B,C,D,0,ash);m.face(D,C,B,A,0,ash)
    for(const k of [.297,.977]){
      const u=t+(t===l?.038:-.038)
      const L=[u,y,z+d*k],R=[u,y+.094,z+d*k],U=[u,y+rise-.126,z],V=[u,y+rise-.221,z]
      m.face(L,R,U,V,0,steel);m.face(V,U,R,L,0,steel)
    }
  }
}
function federalName(c,w,h){
  for(const [offset,fill] of [[.045,'#292720'],[0,'#f4f2ef']]){
    type(c,'L&N',w*.501,h*(.319+offset),w*.543,h*.437,fill,'bold 1em Georgia')
    type(c,'FEDERAL CREDIT UNION',w*.501,h*(.778+offset),w*.975,h*.235,fill)
  }
}
// A shallow segmental arch spans each of the two piers. Its raised
// parapet and the lower silver entrance canopy follow different arcs.
function barrel(m,x,y,z,w,d,rise,thickness,fill){
  const p=(u,t,v)=>[x+u*w/2,y+rise*(1-u*u)+t,z+v]
  for(let i=-10;i<10;i++){
    const a=i/10,b=(i+1)/10
    m.face(p(a,0,0),p(b,0,0),p(b,thickness,0),p(a,thickness,0),0,0xaaa398)
    m.face(p(a,thickness,0),p(b,thickness,0),p(b,thickness,-d),p(a,thickness,-d),metal,ash)
    m.face(p(a,0,-d),p(b,0,-d),p(b,0,0),p(a,0,0),0,putty)
    if(fill){
      m.face([x+a*w/2,y-.013,z],[x+b*w/2,y-.013,z],p(b,0,0),p(a,0,0),0,fill)
      m.face([x+b*w/2,y-.013,z-d],[x+a*w/2,y-.013,z-d],p(a,0,-d),p(b,0,-d),0,fill)
    }
  }
}
function lnEntry(m,x,red,limestone){
  m.box(x,3.442,.497,6.453,2.678,1.054,red,brick)
  courses(m,x,3.471,1.036,6.437,2.626,red)
  barrel(m,x,6.11,1.052,6.484,1.101,1.026,.197,red)
  m.sign(x,5.11,1.062,4.608,1.377,federalName)
  for(const s of [-1,1]){
    const u=x+s*2.74
    m.box(u,.019,1.487,.663,3.623,.684,red,brick)
    m.box(u,.013,1.487,.754,1.264,.79,limestone,stone)
    m.box(u,1.26,1.487,.788,.079,.823,putty)
    m.box(u,3.454,1.487,.762,.184,.766,putty)
    m.box(u,1.586,1.846,.207,.804,.094,bronze)
    m.box(u,1.624,1.91,.147,.726,.076,pearl,0,0,true)
  }
  barrel(m,x,3.585,2.223,6.354,2.141,.508,.236)
  m.box(x,3.282,2.041,3.342,.413,.217,iron)
  m.sign(x,3.487,2.168,2.967,.336,{text:'129 DAVIS DRIVE',font:'bold 1em Georgia'})
  m.sign(x,6.267,1.075,.854,.766,{text:'✦',ink:'#f3f1eb'})
}
function lnFederal(m,b,near){
  const red=0xbf785d,limestone=0xf0dec2,edge=0x89857a,shadow=0x382f2f
  m.place(b)
  if(!near){
    flat(m,0,9.353,20.248,19.52,6.014,red,brick,edge)
    flat(m,.729,-1.91,18.754,3.08,5.973,red,brick,edge)
    flat(m,-.779,-5.245,15.614,3.73,5.278,red,brick,edge)
    m.box(0,.012,9.353,20.355,1.101,19.661,limestone,stone)
    m.box(.733,.017,-1.93,18.831,1.075,3.069,limestone,stone)
    for(const s of [-1,1]){
      m.place(shift(b,s*10.124,9.353,s*turn))
      courses(m,0,1.119,.014,19.503,4.875,red)
      courses(m,0,.025,.073,19.517,1.083,limestone,stone,4.165)
      const door=s<0?.642:.242
      for(const u of [-6.126,5.829]){
        panes(m,u,1.151,.097,4.319,2.133,3,bronze)
        silverShade(m,u,3.242,.181,4.967)
      }
      panes(m,door,.095,.112,4.011,3.659,4,bronze)
      entrance(m,door,.058,.231,2.166,2.827,black)
      if(s<0)lnEntry(m,door,red,limestone)
      else silverShade(m,door,3.536,.186,4.524,2.291,1.337)
    }
    m.place(b)
    courses(m,0,1.119,19.124,20.241,4.879,red)
    courses(m,0,.011,19.191,20.325,1.093,limestone,stone,4.151)
    for(const s of [-1,1]){
      for(const t of [4.767,9.383]){
        m.box(s*t,.04,19.435,1.196,5.966,.674,red,brick)
        m.box(s*t,.021,19.457,1.26,1.095,.744,limestone,stone)
        m.box(s*t,5.976,19.444,1.264,.149,.763,edge)
      }
      // The metal shades fit between the projecting brick piers.
      panes(m,s*7.075,1.176,19.206,3.385,2.165,3,steel)
      silverShade(m,s*7.075,3.214,19.259,3.35)
    }
    m.box(0,1.111,19.333,8.277,4.913,.391,red,brick)
    courses(m,0,1.135,19.537,8.251,4.853,red)
    m.box(0,.017,19.453,8.264,1.101,.665,limestone,stone)
    m.box(0,5.997,19.333,8.393,.119,.474,edge)
    m.sign(0,4.082,19.576,4.479,1.34,federalName)
    m.place(shift(b,-.778,-7.114,Math.PI))
    courses(m,0,1.024,.011,15.517,4.202,red)
    panes(m,-2.591,.927,.101,3.807,1.679,3,shadow)
    m.box(-2.591,.818,.158,4.026,.123,.497,putty)
    entrance(m,5.291,.045,.069,1.023,2.297,bronze,false)
    m.place(b)
    m.box(1.826,3.695,-13.011,10.686,1.023,12.653,red,brick,3,true)
    m.box(1.826,4.694,-13.011,10.854,.133,12.836,edge,0,3)
    m.box(1.826,3.691,-13.011,10.799,.179,12.751,limestone,0,0,true)
  }else{
    for(const s of [-1,1]){
      vent(m,s*4.127,6.155,3.742,2.331,1.657,1.02)
      vent(m,s*4.851,6.155,12.277,1.69,1.807,.903)
      for(const z of [.722,1.712,3.164,4.893,14.271,15.726,18.441])
        shrub(m,s*11.206,z,.598,.469+.278*Math.cos(z*3.6)**2)
      for(const x of [1.126,2.065,3.164,4.127,5.166,6.194,8.008,9.463])
        shrub(m,s*x,20.942,x>5?.357:.627,x>5?.447:1.112)
      lantern(m,s*19.842,-17.307,6.873,true)
    }
    m.box(2.548,1.447,19.717,.589,.788,.241,0xb3b4ad)
    m.box(2.578,.074,19.718,.058,1.442,.06,steel)
    m.box(2.441,1.69,19.843,.166,.071,.055,iron)
    for(const t of [-1,1]){
      const z=27.366+t*1.646
      m.box(0,.003,z,2.475,.006,.542,pearl)
      m.face([t*1.161,.009,z+t*.883],[t*2.794,.009,z],[t*1.161,.009,z-t*.883],null,0,pearl)
    }
    for(let i=0;i<6;i++)m.box(8.448,.004,24.288+i*1.087,2.298,.006,.515,pearl)
  }
  tellerIslands(m,b,lnLanes,near)
}
const federal={
  x:529.81,z:-780.73,angle:1.16564,draw:lnFederal,open:true,
  collide(solid,post){
    solid(0,9.355,20.343,19.64)
    solid(.731,-1.929,18.832,3.117)
    solid(-.778,-5.245,15.611,3.781)
    solid(0,19.462,20.101,.674)
    for(const s of [-1,1])solid(-11.611,9.995+s*2.74,.792,.754)
    for(const s of [-1,1])post(s*19.842,-17.307,.279)
    islandCollisions(solid,lnLanes)
  },
  plan({area,walk,row,tree}){
    area(.513,-17.816,41.808,22.282)
    area(1.486,-25.894,39.227,6.544)
    area(-21.183,.077,17.883,29.462)
    area(21.487,1.063,17.834,31.816)
    area(-18.546,-16.892,18.338,11.912,-.906)
    area(20.781,-16.953,9.764,17.583,-.694)
    area(-18.873,18.413,24.977,8.086,.87)
    area(18.426,19.217,26.559,7.744,-.907)
    area(.237,27.171,22.127,7.883)
    area(-8.686,34.175,32.316,6.474,-.434)
    area(-16.74,27.994,7.069,12.813,.552)
    area(.111,34.53,7.166,12.338,-.388)
    // Keep the mulch below the entry walks. The two corner trees sit
    // inside the planting beds, clear of the parking stalls and doors.
    const mulch=0x876b55
    for(const s of [-1,1]){
      area(s*11.102,9.288,2.047,19.728,0,mulch,surface.old,.009)
      walk(s*12.936,9.188,1.598,20.193)
      walk(s*11.485,s<0?9.995:9.111,3.018,3.596)
      walk(s*11.594,21.336,1.547,5.718,-s*.551)
      row(s*16.703,3.177,7,turn,s<0?[0,4,6]:[1,5],2.956,2)
      tree(s*11.329,17.091,3.226)
      tree(s*24.236,-22.031,6.831)
    }
    area(0,20.475,24.249,2.646,0,mulch,surface.old,.009)
    area(0,22.378,22.374,1.16,0,mulch,surface.old,.009)
    walk(.029,23.597,20.544,1.274)
  }
}

// Dakota Court. The bypass sees a window under the stepped gable while
// the same stone surround shelters the double doors on the parking side.
const blue=0x365b95,navy=0x223d60,redBrick=0xb65f47
const stockLanes={frame:{x:0,z:-.815,angle:0},wall:-5.302,dividers:[-8.959,-12.624],
  half:3.835,beam:3.469,trim:0xcfb399,base:redBrick}
const railLine={x:.08,z:36.612,angle:.246}
const stockDrive={x:14.285,z:-14.663,angle:Math.PI}
function stockName(c,w,h){
  const face='bold 1em Georgia'
  for(const [i,t] of ['Stock','Yards','Bank & Trust'].entries()){
    const y=h*(.207+i*.325)
    type(c,t,w*.504,y+.017*h,w*(i===2?.966:.77),h*(i===2?.204:.303),'#b6aa97',face)
    type(c,t,w*.5,y,w*(i===2?.966:.77),h*(i===2?.204:.303),'#132f59',face)
  }
}
function stockPortal(m,door){
  for(const s of [-1,1]){
    const x=s*2.651
    m.box(x,-.067,.209,1.596,5.941,1.056,redBrick,brick)
    m.box(x,.022,.223,1.631,.879,1.122,sand,stone)
    m.box(x,3.169,.224,1.637,.164,1.118,sand)
    m.box(x,5.775,.205,1.67,.165,1.171,navy)
  }
  m.box(0,3.174,.237,4.238,2.681,1.046,redBrick,brick)
  gable(m,0,-1.645,7.175,5.576,5.783,2.218,blue,redBrick,navy,brick,metal)
  m.box(0,3.147,.814,4.247,1.979,.459,sand)
  m.face([-2.124,5.113,1.043],[2.124,5.113,1.043],[0,6.671,1.043],null,0,sand)
  rake(m,0,5.263,1.139,4.492,.388,1.627,putty,sand,0)
  m.sign(0,4.512,1.067,3.498,1.995,stockName)
  if(door){
    panes(m,0,.048,.052,3.757,3.034,4,bronze)
    entrance(m,0,.066,.156,2.017,2.479,black)
    m.box(0,2.896,.388,3.782,.264,.852,sand)
    board(m,0,3.026,.839,1.118,.28,{text:'160',ink:'#fff4df',paper:'#544034'},bronze,.056)
  }else{
    panes(m,0,.968,.076,3.755,2.162,3,bronze,2)
    // The upper lights are shaded behind the bypass window mullions.
    for(const x of [-1.23,0,1.23])
      m.box(x,2.085,.141,1.167,.973,.013,0x75817b)
    m.box(0,.849,.119,3.857,.115,.367,sand)
  }
}
function stockYards(m,b,near){
  m.place(b)
  if(!near){
    // Three connected wings follow the setbacks of the FEMA outline.
    for(const [x,z,w,d] of [[3.509,3.714,12.23,14.804],[2.142,-7.409,14.89,7.422],
      [-3.956,.198,2.701,7.943],[11.162,3.713,3.085,14.806]]){
      m.box(x,-.029,z,w,4.681,d,redBrick,brick)
      m.box(x,.009,z,w+.053,.849,d+.062,0x964735,brick)
      m.box(x,.842,z,w+.121,.169,d+.136,sand)
      m.box(x,3.162,z,w+.113,.202,d+.134,sand)
    }
    m.place(shift(b,2.168,-.08,turn))
    hip(m,0,0,22.943,15.931,4.794,3.507,blue,metal,navy)
    m.place(b)
    hip(m,5.133,3.74,16.067,15.511,4.798,2.622,blue,metal,navy)
    // The bank name also faces northbound traffic on the bypass.
    m.place(shift(b,4.976,11.173))
    courses(m,0,1.027,.008,15.223,2.128,redBrick)
    for(const x of [-5.248,5.219]){
      panes(m,x,1.772,.064,1.183,1.231,2,bronze)
      m.box(x,1.699,.092,1.356,.099,.231,sand)
      m.box(x,2.996,.092,1.287,.167,.186,sand)
    }
    stockPortal(m,false)
    m.place(shift(b,12.751,2.159,turn))
    for(const x of [-7.044,-4.964,4.696]){
      panes(m,x,.976,.049,1.581,1.914,2,bronze,2)
      m.box(x,.866,.119,1.794,.118,.261,sand)
      m.box(x,2.866,.078,1.867,.143,.252,0x99543e)
    }
    stockPortal(m,true)
    m.place(shift(b,2.141,-11.187,Math.PI))
    courses(m,0,1.007,.01,14.898,2.147,redBrick)
    for(const x of [-5.233,-.854,3.484]){
      panes(m,x,.999,.078,2.138,1.875,3,bronze,2)
      m.box(x,.873,.099,2.32,.131,.188,sand)
      m.box(x,2.874,.087,2.538,.171,.152,0x834534)
    }
    m.place(shift(b,-5.351,-.668,-turn))
    panes(m,0,.887,.064,2.963,1.478,3,bronze)
    m.box(0,.791,.149,3.138,.105,.437,putty)
    entrance(m,-7.855,.068,.059,1.143,2.392,bronze,false)
    m.place(b)
    hip(m,-8.456,-.805,10.916,10.741,4.034,1.938,blue,metal,navy)
    m.box(-8.49,3.47,-.799,10.844,.392,10.637,0xccb89f,0,0,true)
    flagpole(m,b,17.333,13.421,10.411,.584)
    m.place(shift(b,railLine.x,railLine.z,railLine.angle))
    fence(m,0,0,64.887,1.291,0x252422,3)
  }else{
    for(let i=0;i<10;i++)shrub(m,-1.691+i*1.463,12.857,.634,.746)
    for(const z of [-3.981,-2.892,-1.856,6.164,7.026,8.843,10.261])
      shrub(m,13.77,z,.528,.654)
    for(const x of [-2.483,1.537,6.569])shrub(m,x,-12.121,.641,.611)
    lantern(m,12.807,-14.122,7.332)
    lantern(m,-14.713,22.65,6.776)
    m.place(shift(b,12.751,2.159,turn))
    for(const x of [-2.642,2.642]){
      m.box(x,1.378,.795,.184,.554,.179,navy)
      m.box(x,1.435,.861,.134,.439,.136,pearl)
    }
    // The sign stands on the right of the Dakota Court approach.
    // Turning right here leads toward the two teller lanes at local -X.
    m.place(shift(b,stockDrive.x,stockDrive.z,stockDrive.angle))
    for(const u of [-.652,.652])m.box(u,-.017,0,.069,1.143,.065,iron)
    board(m,0,.816,0,1.63,.714,{text:'DRIVE THRU  →',sub:'ATM  →',paper:'#20345a'},navy)
  }
  tellerIslands(m,b,stockLanes,near)
}
const stock={
  x:-18.88,z:-1058.23,angle:1.98806,draw:stockYards,open:true,
  collide(solid,post){
    solid(5.044,3.703,15.416,14.924)
    solid(2.142,-7.41,15.007,7.56)
    solid(-3.957,.201,2.822,8.019)
    solid(4.976,11.539,6.976,.739)
    for(const z of [-.492,4.81])solid(12.96,z,1.123,1.637)
    islandCollisions(solid,stockLanes)
    post(17.333,13.421,.085)
    post(12.807,-14.122,.29);post(-14.713,22.65,.29)
    solid(stockDrive.x,stockDrive.z,1.63,.145,stockDrive.angle)
    solid(railLine.x,railLine.z,64.986,.172,railLine.angle)
  },
  plan({area,walk,lawn,row,tree}){
    area(-9.975,-.259,10.937,30.121)
    area(2.585,-18.873,32.184,9.279,-.114)
    area(4.448,-26.217,21.602,6.109,.066)
    area(-5.322,16.212,10.521,18.751,-.871)
    area(7.617,20.298,27.393,8.391,.161)
    area(21.245,-1.074,9.951,44.053,.079)
    area(29.771,-1.454,8.251,31.87)
    area(21.838,-27.104,9.041,20.283,-.152)
    walk(15.32,3.387,2.317,15.428)
    walk(13.811,2.13,3.581,3.553)
    lawn(5.335,13.222,15.711,3.617)
    lawn(17.651,13.473,6.512,4.214)
    lawn(2.174,-12.717,13.728,2.513)
    lawn(12.59,-13.616,6.948,4.862)
    row(29.184,.432,8,turn,[0,5,7],2.94,3)
    row(4.448,-26.418,7,.066,[2,6])
    tree(15.271,13.174,5.142);tree(11.521,-12.435,5.535)
    for(let i=-3;i<=3;i++){
      if(i===1)continue // Sightline from the bypass to the bank gable
      const p=shift(railLine,8.443*i,3.351)
      tree(p.x,p.z,5.124+.476*Math.cos(i*3))
    }
  }
}
export const financial=[peoplesOakbrooke,park,federal,stock]
