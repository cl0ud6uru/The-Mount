import {shift,turn,panel,courses,metal,concrete} from './kit.js'

// The long ridge follows the survey X axis. Stock extends from the west end.
const stock=[[31.93,-2.24,6.86,.52],[31.59,-.56,6.18,.74],[32.03,1.12,7.06,.46]]
const shell=0xe2e1d9,edge=0x969d9f,shadow=0x4b5458
function channels(m,near){
  for(const [x,z,w,h] of stock){
    if(!near){m.box(x,0,z,w-.126,h-.123,1.298,edge);continue}
    for(const side of [-1,1])m.box(x+side*w*.35,.006,z,.17,.119,1.38,0x806951)
    m.box(x,.13,z,w-.12,h-.24,1.32,0x858e90,metal)
    for(let i=0;i<4;i++){
      const u=z+(i-1.5)*.344
      m.box(x,h-.11,u,w-i*.05,.11,.316,i%2?0xd2d4d0:0xb8bfc1)
      m.box(x,h-.014,u,w-i*.05-.02,.022,.215,0x828d92)
    }
  }
}
function apronEnd(m,b,near){
  m.place(shift(b,-26.86,0,-turn))
  for(const x of [-3.45,4.3]){
    if(!near){
      panel(m,x,.025,.036,4.6,3.05,0,shadow)
      panel(m,x,.055,.052,4.39,2.93,metal,0xb4b8b8)
      continue
    }
    for(let i=1;i<7;i++)panel(m,x,.05+i*.42,.061,4.39,.023,0,0x747e80)
    for(const s of [-1,1])m.box(x+s*2.32,0,.068,.14,3.14,.155,edge)
    m.box(x,3.065,.084,4.82,.105,.21,0x757e81)
    m.box(x,.13,.092,.4,.05,.08,shadow)
  }
  if(!near){
    panel(m,7.83,0,.041,1.2,2.33,0,shadow)
    panel(m,7.83,.04,.055,1.04,2.19,0,0x68787f)
  }else{
    m.box(8.19,1,.087,.18,.044,.087,0xd3d3c9)
    m.box(7.83,2.59,.098,.4,.22,.2,shadow)
    panel(m,7.83,2.61,.203,.34,.113,0,0xffefcd)
  }
  m.place(b)
}
export const yardHall={
  x:280.61,z:491.82,angle:2.76956,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.05,0,53.72,3.35,19.48,shell,metal)
      // Tiled steel ribs run from each gutter to the long ridge.
      for(const s of [-1,1]){
        const z=s*9.945,u=s*27.02
        for(let i=0;i<9;i++){
          const x=u*(2*i/9-1),q=x+2*u/9
          m.face([x,3.413,z],[q,3.413,z],[q,3.837,0],[x,3.837,0],metal,0xf3f3ef)
        }
        m.box(0,3.259,z,54.04,.154,.111,edge)
        const A=[u,3.247,z],B=[u,3.247,-z],C=[u,3.705,0]
        m.face(A,B,C,null,metal,shell)
        m.face(A,C,[u,3.837,0],[u,3.413,z],0,edge)
        m.face(C,B,[u,3.413,-z],[u,3.837,0],0,edge)
      }
      m.box(0,3.817,0,54.04,.033,.21,0x82898b)
    }else{
      m.box(0,-.035,0,53.746,.33,19.506,0xada89e,concrete)
      for(const a of [0,Math.PI,turn,-turn]){
        m.place(shift(b,0,0,a))
        const end=Math.abs(a)===turn,w=end?19.48:53.72,z=end?26.86:9.74
        courses(m,0,.295,z+.017,w,3.005,shell,metal,3.4)
        if(end)continue
        m.box(0,3.21,z+.18,w+.31,.13,.16,edge)
        for(const x of [-26.72,-8.92,8.92,26.72])m.box(x,.07,z+.079,.12,3.18,.143,edge)
      }
    }
    apronEnd(m,b,near)
    channels(m,near)
  },
  // Keep the closed survey polygon for the hall itself.
  collide(solid){
    for(const [x,z,w] of stock)solid(x,z,w,1.38)
  }
}
