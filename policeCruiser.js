// Original low-poly game asset. Palette/layout inspired by public MWPD fleet photos.
import * as THREE from 'three'
import {vehicleBatch} from './car.js'

const white=0xf0f2f3, light=0xf8faff, navy=0x173e68, navyDark=0x0d2b4f
const blue=0x3671a8, glass=0x203247, glassTop=0x3a5065, trim=0x1c2128, steel=0x7c8b93
const front=[0,0,-1], back=[0,0,1], up=[0,1,0]
const glyphs={
  A:['010','101','111','101','101'], C:['011','100','100','100','011'],
  E:['111','100','110','100','111'], G:['011','100','101','101','011'],
  H:['101','101','111','101','101'], I:['111','010','010','010','111'],
  L:['100','100','100','100','111'], M:['101','111','111','101','101'],
  N:['101','111','111','111','101'], O:['010','101','101','101','010'],
  P:['110','101','110','100','100'], S:['011','100','010','001','110'],
  T:['111','010','010','010','010'], W:['101','101','111','111','101'],
  '.':['000','000','000','000','010'],' ':['000','000','000','000','000']
}
function letter(b,label,cell,y,point,normal,color){
  const start=-(label.length*4-1)*cell/2
  for(let row=0;row<5;row++)for(let k=0;k<label.length;k++){
    const pattern=glyphs[label[k]][row]
    for(let col=0;col<3;){
      if(pattern[col]==='0'){col++;continue}
      let end=col+1;while(end<3&&pattern[end]==='1')end++
      const a=start+(k*4+col)*cell, z=start+(k*4+end)*cell
      const top=y+(2.5-row)*cell, bot=top-cell
      b.panel(point(a,bot),point(z,bot),point(z,top),point(a,top),color,normal)
      col=end
    }
  }
}
let geometry,material
function cruiserGeometry(){
  const b=vehicleBatch()
  const oct=(y,w,f,r,cut)=>[[-w+cut,y,f],[w-cut,y,f],[w,y,f+cut],[w,y,r-cut],
    [w-cut,y,r],[-w+cut,y,r],[-w,y,r-cut],[-w,y,f+cut]]
  const body=[
    oct(.30,.843,-2.225,2.24,.15), oct(.45,.936,-2.34,2.34,.15),
    oct(.81,.94,-2.34,2.34,.15), oct(1.01,.94,-2.20,2.29,.145)
  ]
  for(let j=0;j<8;j++){
    const k=(j+1)%8,p=body[1][j],q=body[1][k], n=[q[2]-p[2],0,p[0]-q[0]]
    for(let i=0;i<3;i++)b.panel(body[i][j],body[i][k],body[i+1][k],body[i+1][j],i===0?trim:white,n)
    b.tri(body[3][j],body[3][k],[0,1.01,0],white,up)
  }
  // Tall wagon cabin with a raked windshield and upright rear liftgate.
  const beltFront=-1.28,beltBack=2.19,capFront=-.55,capBack=1.85
  for(const s of [-1,1]){
    const normal=[s,0,0]
    const flank=(x,y,z)=>[s*x,y,z]
    b.panel(flank(.866,1.015,beltFront),flank(.866,1.015,beltBack),
      flank(.733,1.641,capBack),flank(.733,1.641,capFront),glass,normal)
    const sideWindow=(z,t,d=0)=>flank(.866-.133*t+d,1.015+.626*t,z)
    function pillar(bottom,top,w,color){
      b.panel(sideWindow(bottom,0,.007),sideWindow(bottom+w,0,.007),
        sideWindow(top+w,1,.007),sideWindow(top,1,.007),color,normal)
    }
    pillar(beltFront,capFront,.114,white);pillar(-.035,.20,.081,trim)
    pillar(.91,1.00,.083,trim);pillar(beltBack-.148,capBack-.148,.148,white)
    b.panel(sideWindow(beltFront+.88*(capFront-beltFront)+.123,.88,.009),
      sideWindow(beltBack+.88*(capBack-beltBack)-.12,.88,.009),
      sideWindow(capBack-.10,1,.009),sideWindow(capFront+.11,1,.009),glassTop,normal)
    b.box(s*.91,1.01,.42,.098,.037,3.29,white)
    b.box(s*.96,1.13,-.958,.21,.118,.176,trim)
    b.box(s*.942,.868,-.05,.022,.033,.166,trim)
    b.box(s*.942,.868,.86,.022,.033,.166,trim)

    // Two-tone diagonal quarter panel and door strip, independent of badge assets.
    const panel=(y,z)=>flank(.945,y,z)
    b.panel(panel(.475,-1.12),panel(.475,1.47),panel(.793,1.62),panel(.793,-.738),navy,normal)
    b.panel(panel(.475,1.47),panel(.475,2.115),panel(.845,2.14),panel(.793,1.62),navyDark,normal)
    b.panel(panel(.777,-.757),panel(.777,1.63),panel(.813,1.66),panel(.813,-.713),blue,normal)
    const sideLabel=(x,y)=>flank(.950,y,.10-s*x)
    letter(b,'POLICE',.062,.629,sideLabel,normal,light)
    letter(b,'MT. WASHINGTON',.023,.897,sideLabel,normal,navy)
    // Low-profile rims and tire sidewalls, tires land at y=0.
    for(const ax of [-1.43,1.46]){
      const radius=.353
      const wheel=(r,x,i)=>flank(x,radius+r*Math.cos(i*Math.PI/7),ax+r*Math.sin(i*Math.PI/7))
      for(let i=0;i<14;i++){
        b.panel(wheel(radius,.977,i),wheel(radius,.977,i+1),wheel(radius,.742,i+1),wheel(radius,.742,i),trim,[0,Math.cos(i*Math.PI/7),Math.sin(i*Math.PI/7)])
        b.panel(wheel(radius,.977,i),wheel(radius,.977,i+1),wheel(.218,.982,i+1),wheel(.218,.982,i),0x22272a,normal)
        b.tri(wheel(.218,.982,i),wheel(.218,.982,i+1),wheel(0,.99,i),i%2?steel:0x3a4349,normal)
      }
    }
    // Headlights and upright tail-light stacks.
    b.box(s*.68,.835,-2.308,.384,.104,.071,0xf3faff)
    b.box(s*.683,.753,-2.34,.369,.028,.014,0xc5d9e8)
    b.box(s*.777,.835,2.331,.162,.239,.04,0x9c262c)
    b.box(s*.777,.852,2.355,.133,.041,.012,0xe43e43)
    b.box(s*.68,.557,2.345,.17,.043,.020,0xc82b32)
  }
  b.panel([-.864,1.015,beltFront],[.864,1.015,beltFront],[.733,1.641,capFront],[-.733,1.641,capFront],glass,front)
  b.panel([-.864,1.015,beltBack],[.864,1.015,beltBack],[.733,1.641,capBack],[-.733,1.641,capBack],glass,back)
  b.box(0,1.651,.65,1.484,.043,2.403,white)
  b.box(0,.687,-2.34,1.08,.222,.050,trim)
  for(let i=0;i<3;i++)b.box(0,.619+i*.069,-2.366,.92,.015,.012,steel)
  b.box(0,.391,-2.337,1.74,.13,.091,trim)
  b.box(0,.40,2.335,1.72,.13,.088,trim)
  b.box(0,.687,2.349,.33,.118,.025,0xe1edef)
  b.box(0,.959,2.31,.80,.137,.045,navy)
  letter(b,'POLICE',.029,.958,(x,y)=>[x,y,2.338],back,light)
  // Lightbar is unlit, low profile and cool colored.
  for(const s of [-1,1])b.box(s*.414,1.687,.025,.144,.056,.118,trim)
  b.box(0,1.743,.025,1.312,.077,.208,trim)
  for(const s of [-1,1])b.box(s*.394,1.754,.025,.48,.072,.196,s<0?0x446e9a:0x557da8)
  b.box(0,1.751,.025,.235,.065,.198,0xc0c7cd)
  return b.geometry()
}

export function makePoliceCruiser(){
  geometry ||= cruiserGeometry()
  material ||= new THREE.MeshPhongMaterial({vertexColors:true,specular:0x33383e,shininess:28})
  const cruiser=new THREE.Group(), body=new THREE.Mesh(geometry,material)
  cruiser.name='Mt. Washington Police SUV'
  body.castShadow=true
  body.receiveShadow=true
  cruiser.add(body)
  return cruiser
}
