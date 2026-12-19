import {white,black,iron,brick,shift,courses,panes,entrance,vent,flat,board} from './kit.js'
import {type} from './lettering.js'

// North to south, from the junction with the Kroger wall to the pizza shop.
const stucco=0xdcc9ac,trim=0xc3ab8f,clay=0x99604b,frame=0xbcb8b1
function elNopal(c,w,h){
  for(const [x,y,color] of [[.517,.367,'#472021'],[.489,.315,'#ca3747']])
    type(c,'El Nopal',w*x,h*y,w*.964,h*.572,color,'900 1em Georgia')
  type(c,'MEXICAN CUISINE',w*.5,h*.754,w*.784,h*.196,'#5a2821')
  type(c,'MEXICAN CUISINE',w*.49,h*.729,w*.784,h*.196,'#f4ad32')
}
function smoke(c,w,h) {
  c.fillStyle='#282525';c.fillRect(0,h*.65,w,h*.315)
  type(c,'Smoker’s Outlet',w*.516,h*.379,w*.962,h*.495,'#313036')
  type(c,'Smoker’s Outlet',w*.496,h*.332,w*.962,h*.495,'#b63644')
  type(c,'CBD  •  KRATOM  •  TOBACCO  •  HOOKAH  •  VAPE  •  CIGAR',w*.5,h*.815,w*.935,h*.152)
}
function tan(c,w,h){
  c.fillStyle='#242329';c.fillRect(0,0,w,h)
  for(const [text,x,width] of [['SUN',.164,.302],['TAN',.483,.311],['CITY',.825,.332]]){
    type(c,text,w*(x+.007),h*.574,w*width,h*.788,'#080913','1em Arial')
    type(c,text,w*x,h*.485,w*width,h*.788,text==='TAN'?'#e7c960':'#f6f9fc','1em Arial')
  }
}
function mobile(c,w,h){
  c.fillStyle='#d84678';c.fillRect(0,0,w,h)
  for(const [x,y,color] of [[.514,.576,'#633949'],[.493,.482,'#fcf9f4']])
    type(c,'·T··Mobile·',w*x,h*y,w*.935,h*.776,color,'bold 1em Georgia')
}
function wingstop(c,w,h){
  const green='#087748',cream='#faf8e9',edge='#16332a'
  c.save();c.scale(w/440,h/178);c.translate(220,89)
  // The wing tips rise above the inset stripe on the two sides of the roundel.
  for(const s of [-1,1]){
    c.save();c.scale(s,1)
    for(let i=2;i>=0;i--){
      const x=215-i*21,y=-65+i*31
      c.beginPath();c.moveTo(62,y+16);c.lineTo(x,y);c.lineTo(x-17,y+28);c.lineTo(62,y+41)
      c.closePath();c.lineWidth=6;c.strokeStyle=edge;c.stroke()
      c.fillStyle=cream;c.fill();c.lineWidth=3;c.strokeStyle=green;c.stroke()
    }
    c.restore()
  }
  for(const [r,color] of [[86,edge],[82,cream],[78,green],[69,cream],[65,green]]){
    c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle=color;c.fill()
  }
  type(c,'★',0,-48,30,29,cream)
  type(c,'1994',0,47,56,19,cream)
  c.rotate(-.064)
  c.fillStyle=edge;c.fillRect(-163,-32,326,66)
  c.fillStyle=cream;c.fillRect(-160,-30,320,60)
  c.fillStyle=green;c.fillRect(-156,-27,312,54)
  type(c,'WINGSTOP',0,1,293,45,cream,'900 1em Georgia')
  c.restore()
}
function salonWindow(c,w,h){
  c.save();c.scale(w/270,h/264)
  c.fillStyle='#da748b';c.fillRect(0,0,270,264)
  c.strokeStyle='#e7929f';c.lineWidth=2
  for(let j=0;j<35;j++){
    c.beginPath();c.arc(6+j*61%270,j*113%264,11,0,Math.PI*2);c.stroke()
  }
  const oval=(x,y,u,v,color,angle=0)=>{
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,u,v,angle,0,Math.PI*2);c.fill()
  }
  oval(218,111,61,94,'#452a30',.143)
  oval(214,258,63,53,'#c2896f')
  oval(214,259,61,31,'#f6f0ec')
  oval(216,173,21,55,'#c2896f')
  oval(213,94,44,62,'#daa488')
  oval(223,43,46,20,'#533538',.416)
  oval(181,66,13,38,'#533538',.519)
  for(const s of [-1,1]){
    oval(213+19*s,84,12,2,'#644344',s*.151)
    oval(213+19*s,94,9,4,'#f5eadd')
    oval(213+19*s,94,4,4,'#39272a')
  }
  oval(213,129,11,3,'#b45454')
  for(let i=0;i<6;i++)oval(261,100+i*29,18,28,i%2?'#644043':'#462734',i%2?.6:-.5)
  c.restore()
}
function nails(c,w,h){
  for(const [text,x,width] of [['Sun',.178,.332],['Nails',.607,.516],['2',.916,.139]]){
    const font=text==='Nails'?'bold 1em Georgia':'italic bold 1em Georgia'
    type(c,text,w*(x+.012),h*.606,w*width,h*.702,'#40322d',font)
    type(c,text,w*x,h*.534,w*width,h*.702,text==='Nails'?'#304a77':'#fce59f',font)
  }
  c.fillStyle='#f0d468';c.beginPath();c.arc(w*.54,h*.226,h*.117,Math.PI,Math.PI*2);c.fill()
}
function pie(c,x,y,r){
  c.save();c.translate(x,y)
  for(const [k,color] of [[1,'#b43c25'],[.907,'#f1c265'],[.776,'#f4a439']]){
    c.fillStyle=color;c.beginPath();c.arc(0,0,r*k,0,Math.PI*2);c.fill()
  }
  for(let j=0;j<16;j++){
    c.rotate(2.399)
    c.fillStyle='#a62c1b';c.beginPath();c.arc(r*.172*Math.sqrt(j),0,r*.137,0,Math.PI*2);c.fill()
  }
  c.restore()
}
function pizza(c,w,h){
  pie(c,w*.172,h*.45,Math.min(w*.156,h*.399))
  for(const [i,t] of ['Little','Caesars'].entries()){
    for(const [x,y,ink] of [[.682,.414,'#3b2522'],[.669,.371,'#fa6b25']])
      type(c,t,w*x,h*(y+.34*i),w*(i?.636:.534),h*.353,ink,'bold 1em Georgia')
  }
}
function poster(c,w,h) {
  c.fillStyle='#e77229';c.fillRect(0,0,w,h)
  type(c,'HOT-N-READY',w*.5,h*.148,w*.888,h*.105)
  pie(c,w*.5,h*.483,Math.min(w*.421,h*.257))
  type(c,'Little Caesars',w*.5,h*.862,w*.844,h*.089,'#40201f','bold 1em Georgia')
}

// Draw the shallow, arched lintel and the two pitched coping runs over the salon.
function salon(m){
  const edge=i=>.91+(i/16-.5)*12.701
  const arch=j=>6.244+1.022*Math.sqrt(Math.max(0,1-(j/8-1)**2))
  const line=j=>7.282+.932*(1-Math.abs(j/8-1))
  for(let i=0;i<16;i++){
    const a=edge(i),d=edge(i+1)
    m.face([a,6.188,9.024],[d,6.188,9.024],[d,line(i+1),9.024],[a,line(i),9.024],0,stucco)
    m.face([a,arch(i),9.189],[d,arch(i+1),9.189],[d,line(i+1),9.189],[a,line(i),9.189],0,trim)
    m.face([a,arch(i),9.024],[d,arch(i+1),9.024],[d,arch(i+1),9.189],[a,arch(i),9.189],0,trim)
    m.face([a,line(i),9.246],[d,line(i+1),9.246],[d,line(i+1)+.174,9.246],[a,line(i)+.174,9.246],0,stucco)
    m.face([a,line(i)+.174,9.246],[d,line(i+1)+.174,9.246],[d,line(i+1)+.174,8.74],[a,line(i)+.174,8.74],0,stucco)
    m.face([d,6.162,8.74],[a,6.162,8.74],[a,line(i)+.174,8.74],[d,line(i+1)+.174,8.74],0,trim)
  }
  board(m,1.112,5.477,9.218,8.269,1.221,tan,iron,.286)
}

function shop(m,left,right,door,tile,suite){
  const w=right-left,x=(left+right)/2
  panes(m,x,.087,9.045,w,3.131,Math.round(w/1.302),frame,1,tile)
  m.box(x,.876,9.115,w,.053,.069,frame)
  if(door===null)return
  entrance(m,door,.046,9.221,1.047,2.291,frame,false)
  panes(m,door,2.329,9.228,1.055,.904,1,frame)
  if(suite)m.sign(door,2.774,9.295,.756,.386,{text:'240',sub:'SUITE '+suite})
  m.box(door,3.541,9.093,.35,.117,.231,0xb4aa9b)
  for(const s of [-1,1])m.box(door+s*.085,3.519,9.205,.083,.119,.064,white)
}
function promoBoard(m,b){
  for(const s of [-1,1]){
    m.place(shift(b,-4.062,10.698,-.918+(s===1?0:Math.PI)))
    for(const x of [-.274,.274])m.box(x,.033,.074,.035,.816,.151,black)
    m.box(0,.016,.197,.638,.067,.127,black)
    m.box(0,.816,.027,.635,.063,.14,black)
    m.sign(0,.445,.142,.536,.738,{text:'SPRAY',sub:'T A N',paper:'#4f9cd4'},-.282)
  }
  m.place(b)
}
function outlets(m,b,near){
  m.place(b)
  if(!near){
    flat(m,.066,-.109,74.978,17.938,6.514,stucco,62,trim)
    m.box(0,3.17,8.896,74.763,3.376,.224,stucco,62)
    m.box(0,3.19,8.996,74.798,.649,.077,trim)
    for(const [x,w] of [[-21.616,31.921],[22.412,30.277]]){
      m.box(x,5.933,8.931,w,.642,.219,trim,62)
      m.box(x,6.447,9.023,w,.144,.264,stucco)
    }
    for(const x of [-37.027,-19.891,-5.203,7.06,21.431,37.117]){
      m.box(x,.098,9.031,.874,3.142,.381,clay,brick)
      courses(m,x,.082,9.24,.863,3.155,clay,brick,2.19)
      m.box(x,3.219,9.027,.881,3.369,.342,trim,62)
    }
    shop(m,-36.659,-20.319,-26.444,83)
    shop(m,-19.452,-12.51,-14.796,83)
    shop(m,-12.497,-5.621,-6.904,85,105)
    shop(m,-4.772,6.623,-2.109,84,106)
    shop(m,7.496,16,15.141,85,108)
    shop(m,16.012,20.994,19.118,83,109)
    shop(m,21.86,28.041,24.119,84,110)
    shop(m,28.055,36.681,32.467,83,111)
    m.sign(-28.57,4.917,9.166,10.373,2.287,elNopal)
    m.sign(-9.003,4.983,9.182,5.495,1.757,smoke)
    salon(m)
    board(m,14.168,5.102,9.123,3.632,.832,mobile,0xad3b63,.168)
    m.sign(18.501,5.044,9.182,4.341,1.756,wingstop)
    m.sign(24.896,4.989,9.128,3.595,.981,nails)
    m.sign(32.583,5.003,9.205,4.284,1.809,pizza)
    for(const x of [-29.094,-17.521,-8.126,1.579,13.767,25.134,33.568])vent(m,x,6.672,-1.174,2.164,1.466)
    m.place(shift(b,0,-9.095,Math.PI))
    for(const x of [29.091,15.418,8.104,-2.192,-14.679,-24.726,-32.922]){
      m.box(x,.026,.051,1.152,2.277,.117,0x9f988c,68)
      m.box(x,2.512,.14,.291,.154,.261,iron)
    }
    return
  }
  // The poster row follows the heads of the tables behind the storefront.
  for(const x of [28.763,29.983,33.661,34.879,36.103])
    m.sign(x,1.719,9.164,.786,1.192,poster)
  m.sign(-6.919,2.761,9.322,.817,.463,{text:'SMOKE',sub:'S H O P'})
  m.sign(-3.676,2.754,9.154,.898,.442,{text:'NOW',sub:'TANNING',ink:'#e26935',second:'#fff'})
  m.sign(2.891,1.941,9.172,.751,1.297,{text:'RED LIGHT',sub:'T H E R A P Y',ink:'#fd523f',second:'#fff',paper:'#2a2630'})
  m.sign(4.927,1.637,9.156,3.203,2.96,salonWindow)
  m.box(5.055,.155,9.177,.054,2.967,.043,frame)
  m.box(4.927,.875,9.174,3.233,.052,.046,frame)
  for(const x of [8.271,9.691,11.111,12.531,13.951])
    m.box(x,1.736,9.119,1.338,1.407-.09*Math.sin(x*3.25),.038,0xd2d1bb)
  m.sign(16.659,1.763,9.156,.95,.541,{text:'ORDER',sub:'P I C K U P',paper:'#116848',border:'#e4ebdb'})
  m.sign(20.347,1.788,9.156,.942,.381,wingstop)
  for(let i=0;i<25;i++)m.box(-14.796,.239+i*.071,9.318,.848,.058,.019,0x996947)
  promoBoard(m,b)
}
export const commons=[{
  x:736.72,z:-644.24,angle:-1.53476,draw:outlets,
  collide(solid){solid(-4.062,10.698,.674,.497,-.918)},
  plan({area,walk}){
    area(.04,15.156,76.828,13.874,0,0x8d8780,2,-.018)
    area(4.503,-13.618,68.151,10.39)
    walk(.012,10.684,75.14,3.171)
  }
}]
