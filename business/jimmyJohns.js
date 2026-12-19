import {turn,shift,white,black,steel,brick,concrete,flat,courses,
  panes,entrance,shrub,lantern,bollard,vent,board} from './kit.js'
import {direction,pickup,lampRow} from './driveThrough.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'

// 11186 KY 44. Reconstruct the 5,000 square foot building on the former
// vacant lot using the NAI Isaac plan. The frontage and unit widths are
// estimates. Local -X is the Brookeway end, +Z is the highway.
const w=24.384,d=19.05,front=d*.5,edge=w*.5
const pearl=0xf8f4ea,ink=0x252524,cream=0xe3dccc,beige=0xb7aea3,stone=0xc9bba5,
  charcoal=0x363534,frame=0x222124,red=0xbc242c,scarlet=0xd23436,
  brown=0x402719,gold=0xf5b431,tar=0x686667

function sandwichName(c,w,h){
  type(c,"JIMMY JOHN’S",w*.507,h*.396,w*.963,h*.578,'#60262a')
  type(c,"JIMMY JOHN’S",w*.5,h*.346,w*.963,h*.578,'#fffdf8')
  type(c,'S A N D W I C H E S',w*.5,h*.832,w*.676,h*.204,'#fffdf8')
}
function roundel(c,w,h){
  for(const [r,ink] of [[.492,'#1c1b1b'],[.46,'#fffdf5'],[.432,'#c42b35'],[.35,'#161515']]){
    c.fillStyle=ink;c.beginPath();c.arc(w*.5,h*.5,h*r,0,Math.PI*2);c.fill()
  }
  type(c,'JJ',w*.46,h*.462,w*.499,h*.399,'#fff','italic 900 1em Arial')
  type(c,'★',w*.5,h*.734,w*.127,h*.112,'#fff')
}
function ups(c,w,h){
  c.fillStyle='#38251e';c.fillRect(0,0,w,h)
  c.fillStyle='#ffb83a';c.beginPath()
  c.moveTo(.054*w,.224*h);c.lineTo(.192*w,.224*h)
  c.lineTo(.192*w,.639*h);c.lineTo(.124*w,.814*h)
  c.lineTo(.054*w,.639*h);c.fill()
  type(c,'ups',w*.123,h*.474,w*.123,h*.216,'#45281a','bold 1em Arial')
  type(c,'The UPS Store',w*.593,h*.517,w*.731,h*.432,'#fffdf6')
}
function menu(c,w,h){
  c.fillStyle='#f5ead7';c.fillRect(0,0,w,h)
  c.fillStyle='#b8242c';c.fillRect(0,0,w,.164*h)
  type(c,'SANDWICHES',.5*w,.079*h,.84*w,.111*h)
  for(let i=0;i<4;i++){
    const y=(.268+.197*i)*h
    for(const [k,tint] of ['#c98944','#6f963f','#a64e39','#e2ad61'].entries()){
      c.fillStyle=tint;c.beginPath();c.ellipse(w*.242,y+(k-1)*h*.023,.163*w,.029*h,0,0,Math.PI*2);c.fill()
    }
    for(let j=-1;j<=1;j++){
      c.fillStyle=j<0?'#342826':'#bdb4a3'
      c.fillRect(w*.486,y+h*(.041*j-.003),w*(.349+.068*j),h*.017)
    }
  }
}
function visor(m,x,z,w,d,y,paint){
  m.box(x,y,z+d*.5,w,.137,d,charcoal,0,3,true)
  m.box(x,y-.083,z+d,w+.048,.289,.119,paint)
  const {rod}=sculpture(m,x,z)
  const n=Math.ceil(w/2.54)
  for(let i=0;i<n;i++){
    const u=((i+.5)/n-.5)*w
    rod([u,y+.879,.048],[u,y+.139,d*.927],.022,.022,steel,5)
    m.box(x+u,y-.041,z+d*.587,.272,.044,.219,0xfff4d9,0,0,true)
  }
}
function bay(m,x,width,h,trim,name,door,skin){
  // Projecting folded metal on raised sign panels. Each glazed section has
  // an upper transom and a separate street number above the pull handles.
  m.box(x,.031,front+.061,width-.043,h,.144,cream,62)
  m.box(x,3.427,front+.173,width-.234,h-3.397,.418,trim)
  m.box(x,h-.045,front+.112,width+.019,.178,.742,charcoal)
  for(const s of [-1,1]){
    const u=x+s*(width*.5-.264)
    m.box(u,.015,front+.206,.487,3.607,.511,stone,brick)
    m.box(u,.016,front+.241,.532,.735,.648,beige,brick)
    m.box(u,2.143,front+.527,.152,.428,.128,black)
    m.box(u,2.211,front+.599,.087,.294,.033,0xfff8d6)
  }
  const inside=width-1.061
  panes(m,x,.176,front+.239,inside,3.102,Math.round(inside/1.183),frame,1,skin)
  m.box(x,2.468,front+.322,inside,.073,.056,frame)
  m.box(x,.731,front+.326,inside,.052,.053,frame)
  entrance(m,x+door,.045,front+.37,1.937,2.426,black)
  visor(m,x,front+.204,width-.403,1.418,3.265,trim===red?charcoal:trim)
  if(name)m.sign(x,4.991,front+.404,width-.991,1.404,name)
  m.sign(x+door,2.683,front+.341,1.17,.247,{text:'11186 '+(x<0?'A':x>4?'C':'B')})
}
function kitchen(m,b,near){
  m.place(shift(b,-edge,0,-turn))
  if(!near){
    courses(m,0,.041,.017,d,5.126,cream)
    m.box(0,4.734,.069,d+.064,.628,.187,charcoal)
    m.box(5.369,.013,.195,7.907,6.106,.464,red)
    m.box(5.353,6.063,.186,8.132,.156,.659,charcoal)
    panes(m,7.481,.659,.49,3.263,2.411,3,frame,1,83)
    m.box(7.483,2.504,.561,3.265,.064,.042,ink)
    visor(m,7.565,.473,3.418,1.003,3.205,charcoal)
    m.sign(5.314,4.996,.464,6.389,1.304,sandwichName)
    m.box(2.681,.024,.416,3.384,3.195,.922,charcoal)
    pickup(m,2.687,.926,1.844,frame,scarlet)
    board(m,2.677,3.376,.971,3.097,.586,{text:'DRIVE THRU',paper:'#292627'},frame)
    m.sign(-3.493,3.121,.056,2.098,2.098,roundel)
  }else{
    for(const z of [-8.036,-6.414]){
      m.box(z,.029,.473,1.342,1.031,.824,0x8d8f8c,5,6)
      m.box(z,.042,.459,1.462,.122,.988,beige,concrete)
    }
    m.box(2.681,1.165,1.046,1.765,.062,.259,steel)
    for(const x of [1.296,4.201])m.box(x,2.151,.898,.128,.221,.152,steel)
  }
  m.place(b)
}
function shell(m,b){
  m.place(b)
  flat(m,0,0,w,d,5.229,cream,brick,charcoal)
  // The end suites have raised parapets above a lower central bay.
  for(const [x,width,h,tint] of [[-7.712,8.96,6.134,red],[.323,7.11,5.603,charcoal],[8.035,8.314,6.126,brown]]){
    m.box(x,5.248,7.051,width,h-5.248,5.108,tint,0,3)
    m.box(x,h-.036,7.104,width+.113,.15,5.147,charcoal,0,3)
  }
  bay(m,-7.712,8.96,6.134,red,sandwichName,.529,83)
  bay(m,.323,7.11,5.603,charcoal,null,0,84)
  bay(m,8.035,8.314,6.126,brown,ups,-.258,82)
  m.place(shift(b,edge,0,turn))
  courses(m,0,.031,.013,d,5.126,cream)
  m.box(0,4.819,.117,d+.137,.444,.276,charcoal)
  m.box(-7.152,3.443,.112,4.913,2.649,.397,brown)
  m.box(-7.132,6.051,.097,5.156,.167,.503,charcoal)
  m.sign(-7.123,4.973,.333,4.428,1.223,ups)
  panes(m,-7.107,.355,.088,3.742,2.881,3,frame,1,82)
  visor(m,-7.112,.129,4.043,1.057,3.348,brown)
  m.place(shift(b,0,-front,Math.PI))
  courses(m,0,.033,.016,w,5.198,cream)
  m.box(0,4.829,.127,w+.078,.444,.262,charcoal)
  for(const x of [-6.469,-.413,7.615]){
    m.box(x,.017,.085,1.245,2.497,.125,ink)
    m.box(x,.061,.177,1.126,2.353,.069,0x948a82)
    m.box(x+.411,1.083,.226,.191,.052,.091,steel)
  }
  m.place(b)
  for(const x of [-8.024,-4.542,2.307,8.864])vent(m,x,5.367,-2.588,2.364,1.653,.96)
  kitchen(m,b,false)
}


// White stencil markings lie just above the asphalt. Keep the arrows
// in the same ground mesh as the painted ONE WAY lettering.
const glyphs={
  O:['111','101','101','101','111'],
  N:['1001','1101','1111','1011','1001'],
  E:['111','100','110','100','111'],
  W:['10001','10001','10101','10101','01010'],
  A:['010','101','111','101','101'],
  Y:['101','101','010','010','010']
}
function stencil(m,text,z){
  const pitch=.117
  let x=-text.split('').reduce((sum,c)=>sum+glyphs[c][0].length+1,-1)*pitch*.5
  for(const c of text){
    const letter=glyphs[c]
    for(let j=0;j<5;j++){
      const line=letter[j],v=z+.187*j
      for(let i=0;i<line.length;){
        if(line[i]==='0'){i++;continue}
        const start=i
        while(line[i]==='1')i++
        const l=x+start*pitch,r=x+i*pitch
        m.face([l,.017,v+.187],[r,.017,v+.187],[r,.017,v],[l,.017,v],0,white)
      }
    }
    x+=pitch*(letter[0].length+1)
  }
}
function stripe(m,b,x,z,a=0,words=false){
  m.place(shift(b,x,z,a))
  m.face([-.128,.017,.991],[.128,.017,.991],[.128,.017,-.302],[-.128,.017,-.302],0,white)
  m.face([-.54,.017,-.272],[.54,.017,-.272],[0,.017,-1.174],null,0,white)
  if(words){stencil(m,'ONE',1.608);stencil(m,'WAY',2.819)}
  m.place(b)
}
const lamps=[[-27.953,14.971],[-25.523,-22.842],[27.413,-6.831],[13.963,26.19]]
function pavement(m,b){
  stripe(m,b,16.034,1.863,0,true)
  stripe(m,b,3.79,-15.416,turn)
  stripe(m,b,-14.987,-3.416,Math.PI,true)
  stripe(m,b,-6.234,15.821,-turn)
  stripe(m,b,3.047,30.13,Math.PI)
  stripe(m,b,6.461,28.739)
  for(let i=0;i<6;i++)m.box(-17.877,.011,-7.147+2.591*i,.096,.012,1.367,white)
  // Stop blocks and a clear striped access aisle across from the entry.
  for(const x of [-26.08,-23.239,-20.398,-17.557,-14.716,-11.875,-9.034,-6.193,-.511,9.641,12.472,15.303,20.94,23.771])
    m.box(x,.022,24.933,1.717,.115,.184,stone,concrete)
  for(let i=0;i<4;i++){
    const x=-9.786+3.217*i
    m.box(x,.014,13.076,.133,.012,1.497,white)
  }
}
function utilities(m,b){
  kitchen(m,b,true)
  m.place(shift(b,0,-front,Math.PI))
  lampRow(m,0,.192,3.512,21.009,4)
  for(const x of [-10.648,-3.031,3.722,10.671]){
    m.box(x,.023,.179,.105,4.841,.099,steel)
    m.box(x,.011,.293,.124,.136,.321,steel)
  }
  m.place(b)
  // The service enclosure is at the northeast corner of the parcel.
  m.box(24.887,.015,-24.319,6.089,2.337,.235,beige,brick)
  for(const s of [-1,1]){
    m.box(24.901+s*2.925,.013,-22.399,.243,2.336,4.016,beige,brick)
    m.box(24.908+s*1.365,.103,-20.394,2.712,2.178,.133,charcoal,63)
    m.box(24.897+s*1.331,.163,-22.293,2.085,1.697,1.676,0x375048,5)
    m.box(24.904+s*1.331,1.846,-22.279,2.181,.151,1.759,black)
  }
  for(const x of [21.78,28.048])bollard(m,x,-20.021,gold)
}
function drive(m,b){
  // The ordering station faces the rear approach. The serving window
  // projects towards the driver's side of the southbound pickup lane.
  m.place(shift(b,-6.891,-11.172,Math.PI))
  m.box(0,.019,0,3.725,.171,1.254,stone,concrete)
  for(const x of [-.957,.339]){
    m.box(x,.126,0,.197,2.161,.173,black)
    board(m,x,1.689,.068,1.298,1.723,menu,charcoal,.137)
  }
  m.box(1.336,.166,.145,.491,1.532,.441,black)
  m.box(1.336,1.148,.373,.393,.217,.074,steel,5)
  m.box(1.336,1.642,.159,.509,.089,.473,red)
  m.box(-.301,2.534,.027,2.745,.11,.417,charcoal)
  direction(m,b,-10.764,-11.136,2.662,"JIMMY JOHN’S",'#b1252c')
  m.place(b)
  for(const z of [-8.715,8.564])bollard(m,-17.665,z,gold)
  m.box(-17.665,.007,-.073,.358,.148,17.578,stone,concrete)
  for(const x of [-11.877,-3.207,3.885,11.765])bollard(m,x,11.251,black)
}
function details(m,b){
  pavement(m,b)
  utilities(m,b)
  for(const [x,z] of lamps)lantern(m,x,z,7.266,true)
  for(const x of [-11.247,-10.21,-9.173,5.254,6.302,9.914,10.962])shrub(m,x,10.523,.503,.686)
  for(const x of [-25.189,-22.435,-19.719,-17.039,10.648,12.548,21.363,23.886])shrub(m,x,26.709,.713,.657)
  // Two handles, a paper notice on the unsigned center unit, package
  // cartons and a collection bin distinguish the three bays at close range.
  m.box(.759,1.269,10.002,.304,.383,.032,pearl)
  m.sign(.76,1.527,10.032,.273,.135,{text:'SUITE B',ink:'#403e3a'})
  m.box(9.403,.046,10.462,.793,1.349,.661,brown)
  m.box(9.403,1.086,10.815,.592,.126,.058,ink)
  m.box(9.402,.844,10.839,.173,.102,.022,gold)
  for(let i=0;i<3;i++){
    m.box(5.543+i*.548,.302,9.921,.501,.428,.224,0xb4824d)
    m.box(5.543+i*.548,.369,10.046,.134,.234,.032,white)
  }
  for(const x of [-10.721,-4.847])m.sign(x,1.473,9.846,.884,.884,roundel)
}
function lot({area,row,walk,lawn,tree}){
  // The east edge narrows beside the existing house. The highway row
  // breaks around the driveway and the mature tree at (18.3,20.5).
  area(-.187,-16.554,57.603,19.919,0,tar)
  area(-19.957,2.315,17.248,38.741,0,tar)
  area(15.809,.062,6.401,32.338,0,tar)
  area(23.174,-3.265,9.032,8.414,0,tar)
  area(-4.423,13.882,48.039,8.612,0,tar)
  area(-1.248,21.557,54.341,8.838,0,tar)
  area(4.741,31.071,7.387,16.609,0,tar)
  // 36 stalls in the four groups shown on the lease plan.
  row(-25.984,.413,8,-turn,[1,3,6],2.787)
  row(-5.831,-22.371,6,0,[1,4],2.887)
  row(24.134,-9.613,7,turn,[2,5],2.744)
  row(-13.297,22.445,10,Math.PI,[0,3,5,8],2.841,1)
  row(12.472,22.445,3,Math.PI,[1],2.831)
  row(22.356,22.445,2,Math.PI,[0],2.831)
  walk(0,10.671,24.706,2.227)
  walk(12.865,-.25,1.465,20.433)
  // Old Mill's jointed sidewalk predates the shops. Leave the new
  // driveway open between the two runs, with a grass strip at the road.
  for(const [left,right] of [[-34.75,1.048],[8.435,26.75]]){
    walk((left+right)/2,33.94,right-left,1.312)
    for(let x=left+1.56;x<right-.4;x+=1.56)
      area(x,33.94,.026,1.312,0,0x958b80,surface.stone,.023)
  }
  lawn(-13.49,26.674,28.964,1.175)
  lawn(17.362,26.662,17.473,1.171)
  lawn(18.293,22.09,2.464,6.105)
  lawn(-17.664,-.121,.456,17.736)
  lawn(-22.677,-22.392,10.229,5.986)
  tree(-20.612,-22.122,5.082)
  tree(-26.828,26.688,4.975)
}
const center={
  x:915.49,z:-382.44,angle:.4925,
  newFootprint:{name:"Jimmy John's",type:'shop',w,d,height:6.249,roofColor:0x99928c},
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else{shell(m,b);drive(m,b)}
  },
  plan:lot,
  collide(solid,post){
    solid(-12.604,2.681,.948,3.426)
    solid(-12.69,-7.213,.965,2.96)
    solid(-6.891,-11.172,3.725,1.254)
    solid(-10.764,-11.136,1.59,.229,2.662)
    solid(-17.665,-.073,.395,17.618)
    solid(24.901,-22.366,6.185,4.227)
    solid(9.403,10.462,.793,.716)
    for(const z of [1.524,3.85])post(-13.458,z,.111)
    for(const x of [21.78,28.048])post(x,-20.021,.108)
    for(const x of [-11.877,-3.207,3.885,11.765])post(x,11.251,.106)
    for(const [x,z] of lamps)post(x,z,.306)
  }
}

export const jimmyJohns=[center]
