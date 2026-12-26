import * as T from 'three'
import {paintJungle} from './sissyDining.js'
import {paintSissyLogo} from './sissyPatio.js'

// Printed wraps and menus share one texture. No photographs are embedded.
export function addCourtArt(scene,frame,marquee,pylon,compact=false){
  const sheet=document.createElement('canvas')
  // Keep the menu art and UV layout in their original 2048-unit frame.
  sheet.width=sheet.height=compact?1536:2048
  const c=sheet.getContext('2d'),pos=[],uv=[],indices=[]
  if(compact)c.scale(.75,.75)
  c.textAlign='center';c.textBaseline='middle'
  function panel([sx,sy,sw,sh],x,y,z,w,h,a=0){
    const n=pos.length/3
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      pos.push(x+(u-.5)*w*Math.cos(a),y+v*h,z-(u-.5)*w*Math.sin(a))
      uv.push((sx+1+u*(sw-2))/2048,1-(sy+1+(1-v)*(sh-2))/2048)
    }
    indices.push(n,n+1,n+2,n,n+2,n+3)
  }
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  function text(str,x,y,w,size,color,font='Arial, sans-serif',edge){
    c.font='bold '+size+'px '+font
    if(edge){c.strokeStyle=edge;c.lineWidth=size*.064;c.strokeText(str,x,y,w)}
    c.fillStyle=color;c.fillText(str,x,y,w)
  }
  const white='#fff8e6',black='#211c24',red='#ad1e34'
  const arrow=(x,y,width,dir)=>{
    c.save();c.translate(x,y);c.scale(dir*width,width)
    rect(-.48,-.08,.62,.16,red);c.beginPath();c.moveTo(.5,0);c.lineTo(.1,-.24);c.lineTo(.1,.24);c.fill();c.restore()
  }
  function doubleFace({x,z,angle},region,y,w,h,depth){
    for(const dir of [1,-1]){
      panel(typeof region[0]==='number'?region:region[dir===1?0:1],
        x+dir*depth*Math.sin(angle),y,z+dir*depth*Math.cos(angle),w,h,angle+(dir<0?Math.PI:0))
    }
  }
  paintJungle(c,0,0,640,368)
  doubleFace(pylon,[0,0,640,368],3.08,2.59,1.488,.203)
  paintJungle(c,650,0,562,341,true)
  panel([650,0,562,341],16.9,.583,.134,2.49,1.54)
  panel([650,0,562,341],-0.025,1.264,-1.49,2.67,1.64,-Math.PI/2)
  for(let i=0;i<2;i++){
    const y=382+i*247
    rect(0,y,608,234,white)
    const lines=i?['SISSY’S TACOS + ZOE’S ICE CREAM','BURRITOS    CHEESESTEAKS','BURGERS   GYROS   DOGS','OPEN  7  DAYS      12 - 8 PM']:
      ['WWW.SISSYSTACOS.COM','CARRYOUT       DELIVERY','NEW INDOOR SEATING W/ A/C','GOD LOVES U !']
    for(let j=0;j<4;j++){
      rect(0,y+57*j,608,2,'#d2cbb9')
      text(lines[j],304,y+33+j*56,569,59,black,'Impact, Arial, sans-serif')
    }
  }
  doubleFace(marquee,[[0,382,608,234],[0,629,608,234]],.371,3.12,1.213,.069)
  paintSissyLogo(c,1230,0,810,352)
  panel([1230,0,810,352],22.987,1.507,7.49,1.58,.94,Math.PI/2)
  rect(644,377,236,282,white);text('ORDER',762,446,211,81,red);arrow(762,567,198,1)
  panel([644,377,236,282],15.145,1.24,8.273,.454,.713,-Math.PI/2)

  const serif='Georgia, serif', condensed='Impact, Arial, sans-serif',
    pink='#c83777',cream='#f5e7d1',orange='#e98b33',green='#306444'
  function oval(x,y,w,h,fill){
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fill()
  }
  function sundae(x,y,r){
    c.save();c.translate(x,y);c.scale(r,r)
    oval(0,.38,.77,.14,'#258f9d')
    for(const [u,v,k] of [[.28,-.12,'#fff2c8'],[-.31,-.15,'#f58098'],[0,-.56,'#ffc5bf']]){
      oval(u,v,.41,.39,k)
      for(let i=0;i<7;i++)rect(u+.32*Math.sin(i*5),v+.26*Math.cos(i*3),.048,.056,i%2?red:cream)
    }
    oval(.05,-.94,.13,.13,red)
    oval(0,.18,.71,.29,white);oval(0,.246,.653,.231,pink)
    rect(-.081,.42,.162,.204,pink);oval(0,.67,.36,.06,pink)
    c.restore()
  }
  function sandwich(x,y,r){
    c.save();c.translate(x,y);c.scale(r,r)
    oval(0,.26,.98,.29,'#80381b');oval(0,.203,.98,.261,'#f5aa39')
    for(let i=0;i<18;i++)oval(-.89+.105*i,.065+Math.sin(i*5)*.054,.124,.135,[green,'#87341e',red,'#ffdf65'][i%4])
    c.beginPath();c.arc(0,0,.979,Math.PI,2*Math.PI);c.fillStyle='#f8bc4d';c.fill()
    for(let i=0;i<19;i++)oval(.724*Math.sin(i*3.5),-.078-(i%5)*.126,.057,.022,white)
    c.restore()
  }
  // Sunset and thatched stall on the orange banner next to the pylon.
  function fruitShack(x,y,name,bottom){
    const sky=c.createLinearGradient(0,y,0,y+205)
    sky.addColorStop(0,'#ffdf85');sky.addColorStop(.65,'#ec8150');sky.addColorStop(1,'#77362d')
    rect(x+3,y+3,354,217,sky)
    oval(x+68,y+96,45,45,'#fff4ab')
    for(let k=0;k<9;k++)rect(x+3,y+137+k*9,354,3,k%2?'#fda142':'#582d21')
    for(const u of [x+110,x+241])rect(u,y+62,10,143,'#693923')
    for(let k=-9;k<=9;k++){
      c.beginPath();c.moveTo(x+180,y+8);c.lineTo(x+175+k*11,y+76)
      c.lineTo(x+187+k*11,y+76);c.fillStyle=k%2?'#d29342':'#f5bf62';c.fill()
    }
    rect(x+30,y+79,300,103,'#975132')
    text(name,x+180,y+107,285,49,red,condensed,cream)
    text(bottom,x+180,y+157,262,44,white,condensed,black)
  }
  const vendors=[
    ['COLTDADDY’S','CHEESE STEAKS','#f3ad4b',red],
    ['MADELEINE’S','FRUIT SHACK','#e75439',white],
    ['SISSY’S','TACOS',black,white],
    ['Zoe’s','Ice Cream','#74c5c6',pink],
    ['Tyson’s','KNOCKOUT SUBS','#83b64e',red]
  ]
  const banners=vendors.map(([name,bottom,bg,ink],i)=>{
    const x=912+376*(i%3),y=380+245*Math.floor(i/3)
    rect(x,y,360,223,cream);rect(x+3,y+3,354,217,bg)
    if(i===1)fruitShack(x,y,name,bottom)
    else if(i===2)paintSissyLogo(c,x+2,y+2,356,219,black)
    else if(i===3){
      sundae(x+65,y+94,70)
      text(name,x+222,y+73,228,95,ink,serif,white)
      text(bottom,x+212,y+161,265,55,pink,serif,white)
    }else{
      text(name,x+180,y+49,330,59,ink,serif,white)
      text(bottom,x+180,y+102,319,37,white,condensed,black)
      sandwich(x+180,y+177,53)
    }
    return [x,y,360,223]
  })
  for(let i=0;i<12;i++)panel(banners[i%5],42.109,.237,10.893-i*3.432,3.19,1.366,-Math.PI/2)
  for(let i=0;i<4;i++)panel(banners[4-i],22.98+i*3.494,.169,-24.926,3.28,1.381)
  panel(banners[3],22.989,.548,7.54,1.64,.89,Math.PI/2)
  rect(1664,628,360,217,white);text('ORDER',1844,686,318,88,red);arrow(1844,771,215,-1)
  for(const z of [6.476,8.494])panel([1664,628,360,217],22.992,1.646,z,.314,.432,Math.PI/2)
  rect(651,681,216,166,white)
  text('580',759,764,194,143,black,condensed)
  panel([651,681,216,166],21.003,1.122,14.708,.186,.143)

  // The large white trailer menu. Keep the same two-column split and the
  // distinct ice cream and taco lettering without inventing small print.
  const lines=(x,y,w,rows,col,step=11)=>{
    for(let i=0;i<rows;i++){
      rect(x,y+i*step,w*(.45+((i*79+x)%133)/335),step*.37,col)
      rect(x+w*.927,y+i*step,w*.07,step*.37,col)
    }
  }
  rect(0,880,984,627,'#f3ede5')
  rect(477,903,2,575,'#c1afa4')
  sundae(78,977,71)
  text('Zoe’s',279,950,323,103,pink,serif)
  text('Ice-Cream',294,1024,294,49,'#ac6995',serif)
  text('SISSY’S TACOS',733,931,476,75,red,serif)
  for(let i=0;i<6;i++){
    const x=524+83*i
    rect(x-35,976,74,71,['#f7d38d','#9fca78','#d88341'][i%3])
    sandwich(x,1021,32)
  }
  const groups=[
    ['BY THE SCOOP','SHAKES','SUNDAES','FLOATS'],
    ['ICE CREAM','SPECIALTIES','FLIGHTS','BANANA SPLIT'],
    ['STREET TACOS','SALADS','NACHOS','QUESADILLAS'],
    ['BIG BURRITOS','TACO DINNER','BURRITO BOWLS','KIDS MENU']
  ]
  groups.forEach((group,i)=>group.forEach((name,j)=>{
    const x=[11,249,492,737][i],y=1084+j*91
    text(name,x+110,y,202,26,i<2?pink:red,serif)
    lines(x+5,y+20,207,5,'#847875',10)
  }))
  rect(492,1448,483,51,black)
  text('SISSYSTACOS.COM     •     WE CATER',733,1475,456,29,white,condensed)
  panel([0,880,984,627],17.245,.611,8.75,2.665,1.622)
  // The center strip is about half as wide as either menu beside it.
  rect(1000,880,1038,649,'#744134')
  rect(1000,880,410,649,'#f1b26d')
  const specials=['THE CLASSIC','THE PHILLY SPECIAL','THE MIRANDA','THE MADELEINE','THE BIG CHARGER']
  specials.forEach((name,j)=>{
    const top=912+j*98
    text(name,1174,top,302,34,black,condensed)
    lines(1020,top+25,365,4,'#976e4d',11)
  })
  sandwich(1294,1461,72)
  text('COLTDADDY’S',1294,1507,205,25,red,serif)
  lines(1020,1402,150,8,'#976e4d',12)
  rect(1416,880,206,649,cream)
  rect(1416,880,206,106,'#94bf5e')
  text('Tyson’s',1519,912,179,51,red,serif,white)
  text('KNOCKOUT SUBS',1519,964,189,23,white,condensed,red)
  sandwich(1519,1084,82)
  text('CHEESESTEAK',1519,1115,193,43,'#fed759',condensed,black)
  text('NACHOS',1519,1161,190,49,red,condensed)
  for(const [j,label] of ['BREAKFAST BURRITOS','GREEK GYROS','ITALIAN SUB'].entries()){
    text(label,1519,1217+j*106,186,29,red,condensed)
    lines(1427,1241+j*106,182,5,'#847875',10)
  }
  rect(1628,880,410,649,'#d74937')
  text('MADELEINE’S',1833,925,386,69,'#80b94f',condensed,white)
  for(const [j,label] of ['Half Pound Burgers','All Beef Dogs','Specialty Burgers'].entries()){
    text(label,1833,999+j*178,377,42,'#a9cf60',serif,'#77362d')
    lines(1650,1034+j*178,361,8,'#fadaa9',15)
  }
  panel([1000,880,1038,649],21.24,.081,9.455,2.211,1.474)
  const board=(x,bg,fg,rows)=>{
    rect(x,1554,251,456,bg)
    rows.forEach((str,i)=>text(str,x+125,1594+i*74,223,55,i===5?red:fg,condensed))
    return [x,1554,251,456]
  }
  const letterBoard=board(0,'#e6e1d9',black,['TACOS','SERVING','ZOE’S','ICE CREAM','OPEN','12 - 8 PM'])
  panel(letterBoard,18.939,.1,9.201,.6,.92)
  const chalk=board(264,'#37343a',white,['ICE CREAM','FLIGHTS'])
  for(let j=0;j<3;j++)lines(285,1715+94*j,203,6,'#d4d1bf',12)
  panel(chalk,15.863,.111,9.335,.58,.915)
  rect(528,1554,251,456,'#49b3c7');sundae(652,1687,112)
  text('Zoe’s',653,1855,224,87,pink,serif,white)
  text('Ice Cream',653,1937,221,46,pink,serif,white)
  panel([528,1554,251,456],23.89,.126,8.115,.6,.957)
  rect(790,1554,112,432,'#201f2c')
  for(let j=0;j<4;j++)text('OPEN'[j],846,1605+108*j,102,105,'#f73930','Arial','#ff7966')
  panel([790,1554,112,432],19.99,1.243,8.981,.183,.708)
  for(let j=0;j<2;j++){
    const x=1036+218*j
    rect(x-106,1554,212,286,red)
    for(const k of [-1,1])rect(x-30+52*k,1719,60,114,'#f5bc4c')
    oval(x,1663,98,103,orange);oval(x,1663,83,88,white)
    text('VOTED',x,1625,121,32,black)
    text(j?'BEST':'#1',x,1665,92,39,red)
    text(j?'BURRITOS':'TACOS',x,1705,138,28,black)
    panel([x-106,1554,212,286],20.91+.72*j,1.769,8.744,.473,.65)
  }
  for(const [i,label] of ['DETROIT','CHICAGO','ORDER HERE'].entries()){
    const x=1485+218*i
    rect(x-101,1554,204,245,red)
    sandwich(x,1683,64)
    text(label,x,1592,188,40,white,condensed,black)
    text(['CONEY DOG','HOT DOG','TACOS'][i],x,1755,187,42,'#f2c143',condensed,black)
    panel([x-101,1554,204,245],i===2?20.4:15.566,i===1?1.068:1.81,8.753,.446,.524)
  }
  rect(989,1885,545,87,'#cf4a32')
  text('DOGS & BURGERS',1261,1931,516,67,black,serif,white)
  panel([989,1885,545,87],17.853,2.307,8.75,1.312,.159)
  panel(banners[0],15.14,1.403,7.077,.61,.368,-Math.PI/2)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const signs=new T.Mesh(g,new T.MeshLambertMaterial({map}))
  signs.name='The Jungle • menu boards, fence and marquee'
  signs.position.set(frame.x,0,frame.z);signs.rotation.y=frame.angle
  scene.add(signs)
}
