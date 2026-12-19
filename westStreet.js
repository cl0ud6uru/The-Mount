// The block between Bardstown and Snapp, plus the two buildings across Snapp.
// All coordinates are local metres, +Z towards the entrance.
const dark=0x2d2b2b, ivory=0xeee9de, steel=2, shingle=1, pane=81, stone=4, whiteBrick=80
function shift(b,x,z,turn=0){
  const s=Math.sin(b.angle),c=Math.cos(b.angle)
  return {x:b.x+c*x+s*z,z:b.z-s*x+c*z,angle:b.angle+turn}
}
function panel(m,x,y,z,w,h,id,tint=0xffffff){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],id,tint)
}
function windowBay(m,x,y,z,w,h,trim=dark,divisions=1){
  m.box(x,y,z,w,h,.09,trim)
  const d=(w-.07)/divisions
  for(let i=0;i<divisions;i++)panel(m,x+(i+.5-divisions/2)*d,y+.068,z+.05,d-.058,h-.14,pane)
  m.box(x,y-.05,z,w+.1,.078,.18,trim)
}
function roof(m,x,z,w,d,y,rise,color,across=false){
  // Ridge runs into the site, or parallel to the frontage on the side wing.
  const point=(u,v,h)=>across?[x+v*w,y+h,z-u*d]:[x+u*w,y+h,z+v*d]
  for(const side of [-1,1]){
    const a=point(side*.5,.5,0),b=point(side*.5,-.5,0),c=point(0,-.5,rise),e=point(0,.5,rise)
    const up=p=>[p[0],p[1]+.15,p[2]]
    const face=(a,b,c,d,skin,tint)=>side===1?m.face(a,b,c,d,skin,tint):m.face(b,a,d,c,skin,tint)
    face(up(a),up(b),up(c),up(e),shingle,color)
    face(a,b,up(b),up(a),0,dark)
    face(e,a,up(a),up(e),0,dark)
    face(b,c,up(c),up(b),0,dark)
    face(b,a,e,c,0,ivory)
  }
  for(const s of [-1,1]){
    const z=s*.48
    m.face(point(-.48*s,z,0),point(.48*s,z,0),point(0,z,rise),null,0,ivory)
  }
}
// The Snapp elevation has a separate barber entrance under the side canopy.
// Keep the September 2024 window lettering independent of any tenant name.
function snappWindows(m,b,near){
  m.place(shift(b,9.9,0,Math.PI/2))
  if(!near){
    for(let i=0;i<6;i++)panel(m,-8.3+(i+.5)*2.75,0,0,2.75,2.98,whiteBrick,0xe4e5e6)
    for(const x of [-5.25,.09,5.69]){
      windowBay(m,x,.91,.035,2.18,1.83,dark,2)
      m.box(x,1.78,.094,2.18,.062,.044,dark)
      m.box(x,.8,.086,2.27,.116,.17,ivory,whiteBrick)
    }
    m.box(-2.02,.2,.04,1.07,2.53,.12,dark)
    panel(m,-2.02,1.54,.107,.65,.94,pane)
    m.box(-2.02,.21,.107,.84,.18,.025,ivory)
    return
  }
  for(const x of [-7.95,-4.13,-.94,2.99,8.18]){
    for(const dx of [-.09,.09])m.box(x+dx,.17,1.25,.033,2.81,.037,dark)
    for(const y of [.34,1.18,2.65])m.box(x,y,1.25,.18,.032,.031,dark)
  }
  for(const x of [-7.17,2.04]){
    m.box(x,1.64,.047,.91,.74,.112,dark)
    m.box(x,1.83,.158,.55,.38,.18,0xbcb8ae)
    panel(m,x,1.87,.253,.45,.3,5,0x847f76)
  }
  m.box(-1.62,1.18,.142,.055,.073,.1,0xb7a988)
  // Diagonal red and blue bands on the pole between the door and glass.
  const x=-1.23
  m.box(x,1.84,.135,.149,.61,.174,ivory)
  for(let i=0;i<5;i++){
    const y=1.85+i*.112
    m.face([x-.074,y+.077,.226],[x+.074,y,.226],[x+.074,y+.055,.226],[x-.074,y+.132,.226],0,i%2?0x305584:0xb93932)
  }
  for(const y of [1.79,2.45])m.box(x,y,.135,.19,.061,.205,0xaaa599)
  m.sign(-.44,2.28,.1,.89,.5,{text:'WALK-INS',sub:'WELCOME',paper:'#151723',ink:'#ff655a',second:'#6f96ff'})
  m.sign(.61,2.21,.1,.58,.22,{text:'OPEN',ink:'#fb574c',paper:'#262128'})
}

// White painted brick office and the attached storefront at 180 West.
function offices(m,b,near){
  snappWindows(m,b,near)
  m.place(b)
  if(!near){
    m.box(4.66,-.05,.03,10.46,3.24,16.54,0xf0efec,whiteBrick)
    m.box(-5.21,-.05,1.35,9.37,3.19,8.9,0xeeeae2,whiteBrick)
    roof(m,-5.23,1.38,10.12,9.91,3.12,1.13,0x515054,true)
    roof(m,4.66,0,11.34,17.59,3.17,1.74,0x49484a)
    for(let i=0;i<4;i++)panel(m,.73+i*2.62,0,8.312,2.62,3.17,whiteBrick,0xe4e5e6)
    for(let i=0;i<4;i++)panel(m,-8.72+i*2.33,0,5.81,2.33,3.12,whiteBrick,0xe4e5e6)
    windowBay(m,1.73,1.25,8.34,1.3,1.27,0x49494a)
    windowBay(m,6.71,.17,8.33,1.4,2.38)
    m.box(6.71,.17,8.391,1.34,1.26,.03,dark)
    windowBay(m,-8.1,.79,5.85,2.42,1.91,dark,2)
    windowBay(m,-2.19,.78,5.85,2.51,1.92,dark,2)
    windowBay(m,-5.44,.09,5.85,2.13,2.52,ivory,2)
    m.box(-5.44,.15,5.92,2.05,.59,.075,ivory)
    // Two connected canopies and the low accessible landing.
    roof(m,6.69,9.21,3.65,2.43,2.68,.71,0x27272d)
    m.box(10.57,2.96,0,1.48,.19,16.89,dark,0,shingle,true)
    m.box(8.12,-.05,9.35,6.67,.25,2.16,0xbeb6a6)
    m.box(10.69,-.05,0,1.72,.25,16.69,0xbeb6a6)
    return
  }
  for(const x of [5.28,8.06])m.box(x,.2,10.13,.068,2.52,.068,dark)
  m.box(6.74,2.056,10.43,2.12,.62,.048,0x654030)
  for(const x of [5.91,7.56])m.box(x,2.62,10.43,.029,.443,.028,dark)
  for(const x of [5.5,7.87])m.box(x,.2,10.13,.031,2.52,.033,dark)
  for(let i=0;i<7;i++)m.box(8.52+i*.45,.21,10.39,.039,.96,.055,dark)
  for(const y of [.22,1.14])m.box(9.81,y,10.39,3.45,.035,.041,dark)
  for(let i=0;i<=21;i++)m.box(8.11+i*.161,.21,10.39,.025,.93,.025,dark)
  for(let i=-3;i<=2;i++){
    const x=1.64+i*3.09
    m.box(x,0,12.89,.087,.028,5.2,0xd6d0bf)
    if(i!==2)m.box(x+1.54,0,10.91,2.04,.121,.19,0xb4ac9c)
  }
  for(let i=0;i<7;i++)m.box(9.31,.002,10.84+i*.713,1.53,.028,.084,0xdbd5c8)
}

// Two-storey elevations visible behind the office in the later Snapp views.
// Keep the older survey outline where the new rear wall is hidden.
function snappCorner(m,b,near){
  m.place(b)
  if(!near){
    const w=b.w,d=b.d
    m.box(0,-.05,0,w,3.65,d,0x9d8369,stone)
    m.box(0,3.58,0,w,3.11,d,0x494949,steel)
    m.box(0,6.66,0,w+.18,.17,d+.15,0x343639)
    for(const side of [-1,1]){
      const width=side===1?w:d
      m.place(side===1?shift(b,0,d/2):shift(b,-w/2,0,-Math.PI/2))
      m.box(0,3.62,.066,width,3.68,.178,side===1?0xb5603e:0xebeae4,steel)
      m.box(0,7.28,.069,width+.1,.094,.206,dark)
      for(const i of side===1?[-2,-1,0,1,2]:[-1,0,1]){
        const x=i*width/(side===1?5:3)
        windowBay(m,x,4.16,.192,2.16,1.78,dark,2)
        if(i||side!==1)windowBay(m,x,1.12,.02,2.45,1.62,dark,2)
      }
    }
    m.place(b)
    m.box(0,3.61,d/2+.24,5.4,4.77,.26,0xb9603d,steel)
    m.box(0,8.36,d/2+.24,5.52,.12,.32,dark)
    windowBay(m,0,4.15,d/2+.39,3.72,1.79,dark,3)
    windowBay(m,0,.02,d/2+.09,2.7,2.98,dark,2)
  }else{
    m.box(0,2.97,5.45,3.89,.225,1.62,0x46362c,0,0,true)
    for(const x of [-1.74,1.74])m.box(x,.02,6.11,.152,2.96,.152,0x614432)
  }
}

export function buildWestStreet(m,{b},layer){
  let draw
  if(b.x===275.03&&b.z===54.07)draw=offices
  if(b.x===301.81&&b.z===70.21)draw=snappCorner
  if(!draw)return false
  draw(m,b,layer==='details')
  return true
}
