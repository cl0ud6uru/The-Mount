// 279 North Bardstown Road. +Z runs from the Water Street queue through
// the canopy to the one-way exit. The four lanes remain open underneath.
import {shift,turn,brick,metal,white,iron,steel,panes,entrance,board,
  hip,gable,courses,shrub,lantern,bollard,pylon} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'

const red=0xad5642,stone=0xd7cdbb,ash=0xb5ac9c,trim=0xe7dfca,bronze=0x5c5c51,
  green=0x194f38,roof=0x648779,shadow=0x343531,mulch=0x654331
const islands=[-15.04,-18.68,-22.32,-25.96]
const wings=[
  [-2.96,-.25,17.16,19.6],
  [11.56,-.38,12.16,22.22],
  [21.29,-2.51,7.58,8.52]
]
const entries=[[-2.78,9.55,0],[-1.63,-10.05,Math.PI]]
const monument=[3.28,22.48,turn+.082]

function wordmark(c,w,h){
  c.fillStyle='#154635'
  c.fillRect(0,h*.072,w*.175,h*.858)
  c.strokeStyle='#b5d9c0'
  c.lineWidth=h*.034
  for(let i=0;i<3;i++){
    c.beginPath()
    c.moveTo(.01*w,(.16+.221*i)*h)
    for(let j=1;j<=4;j++)c.lineTo((.01+.038*j)*w,(.16+.221*i+j%2*.199)*h)
    c.stroke()
  }
  type(c,'WesBanco',.597*w,.521*h,.79*w,.85*h,'#fffdf1','bold 1em Georgia')
}
function directory(c,w,h){
  c.fillStyle='#145137'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#fcf9ea'
  c.lineWidth=h*.021
  c.beginPath()
  c.moveTo(w*.036,h*.889)
  c.lineTo(w*.036,h*.231)
  c.bezierCurveTo(w*.26,h*.249,w*.251,h*.09,w*.5,h*.09)
  c.bezierCurveTo(w*.744,h*.09,w*.75,h*.249,w*.964,h*.231)
  c.lineTo(w*.964,h*.889)
  c.closePath()
  c.stroke()
  // Three fine zigzags over the right side of the name.
  for(let i=0;i<3;i++){
    c.beginPath()
    for(let j=0;j<5;j++){
      const x=w*(.534+.054*j),y=h*(.213+.069*i+(j%2)*.067)
      if(j)c.lineTo(x,y)
      else c.moveTo(x,y)
    }
    c.stroke()
  }
  type(c,'WesBanco',w*.495,h*.6,w*.859,h*.312,'#fffdf1','bold 1em Georgia')
  type(c,'BANKING CENTER',.65*w,.794*h,.498*w,.1*h,'#fffdf1')
}

// At both doors a segmental fanlight projects in front of the hip roof.
// A shallow barrel roof runs all the way back to the sloping metal.
function fanlight(m){
  const point=(i,r,z)=>{
    const a=-1.046+i*2.092/20
    return [r*Math.sin(a),4.05+r*Math.cos(a),z]
  }
  const strip=(i,r,z,R,Z,color)=>{
    m.face(point(i,r,z),point(i+1,r,z),point(i+1,R,Z),point(i,R,Z),0,color)
  }
  for(let i=0;i<20;i++){
    m.face(point(i,2.43,2.896),[0,5.262,2.896],point(i+1,2.43,2.896),null,0,0x415455)
    strip(i,2.427,2.927,2.603,2.927,trim)
    strip(i,2.598,2.947,2.69,2.947,bronze)
    strip(i,2.689,2.947,2.689,-2.87,roof)
  }
  for(const x of [-1.05,0,1.05]){
    m.box(x,5.262,2.915,x===0?.052:.208,Math.sqrt(2.43**2-x*x)-1.213,.049,stone)
  }
  m.box(0,5.821,2.921,2.125,.057,.054,stone)
  m.box(0,5.206,2.893,4.597,.105,.126,trim)
}
function portico(m){
  panes(m,0,.063,.102,3.725,3.75,5,bronze,3)
  entrance(m,0,.076,.216,1.917,2.641,stone)
  m.box(0,-.028,1.74,6.46,.105,3.63,0x826452,0,brick)
  for(const side of [-1,1]){
    for(const dx of [1.985,3.13]){
      const x=side*dx
      m.box(x,.046,2.715,.596,3.984,.595,stone)
      m.box(x,.042,2.715,.667,.545,.664,ash)
      m.box(x,.568,2.715,.696,.082,.69,trim)
      m.box(x,3.89,2.715,.657,.146,.645,trim)
    }
  }
  m.box(0,3.99,1.385,6.86,.99,3.293,0xc1b69f,0,0,true)
  m.box(0,4,1.385,6.955,.097,3.349,ash)
  m.box(0,4.875,1.385,7.167,.212,3.594,trim)
  hip(m,0,1.155,7.71,4.135,5.149,.253,roof,metal,stone)
  m.box(0,5.213,.462,6.642,.784,4.585,stone)
  m.box(0,5.922,.462,6.78,.105,4.693,trim)
  m.box(0,6.022,.462,6.798,.081,4.71,roof)
  fanlight(m)
  m.sign(0,4.476,3.067,3.64,.68,wordmark)
}
function cupola(m,b){
  m.box(-2.89,6.413,-.27,4.396,2.998,4.396,stone)
  for(let side=0;side<4;side++){
    m.place(shift(b,-2.89,-.27,side*turn))
    panes(m,0,8.125,2.217,3.636,1.09,4,ash,2)
  }
  m.place(b)
  m.box(-2.89,9.269,-.27,4.513,.144,4.513,trim)
  hip(m,-2.89,-.27,4.941,4.921,9.517,.409,roof,metal,stone)
}

function bay(m,x,short=false){
  const y=short?.637:.621,h=short?2.659:3.203
  panes(m,x,y,.097,1.192,h,1,trim,3)
  m.box(x,y-.082,.112,1.247,.107,.221,stone)
}
function walls(m,b){
  for(const [x,z,w,d] of wings){
    m.box(x,-.055,z,w,4.424,d,red,brick)
    m.box(x,-.069,z,w+.069,.65,d+.067,stone)
    for(const y of [1.61,2.701])m.box(x,y,z,w+.058,.079,d+.071,0xd7ad85,brick)
  }
  for(const [x,z,angle,w,xs] of [
    [-2.96,9.55,0,17.16,[-7.133,-5.312,4.432,7.173]],
    [-2.96,-10.05,Math.PI,17.16,[-6.237,4.274,7.113]],
    [-11.54,-.25,-turn,19.6,[-8.165,6.83,8.486]],
    [11.56,10.73,0,12.16,[-4.251,-1.396,1.396,4.251]],
    [11.56,-11.49,Math.PI,12.16,[-3.71,-.341,3.94]],
    [17.64,6.24,turn,8.98,[-2.46,1.07]],
    [17.64,-9.13,turn,4.72,[]],
    [21.29,1.75,0,7.58,[-2.22,1.023]],
    [21.29,-6.77,Math.PI,7.58,[-1.749,.591,2.171]],
    [25.08,-2.51,turn,8.52,[-2.256,1.584]]
  ]){
    m.place(shift(b,x,z,angle))
    courses(m,0,.565,.016,w,3.407,red,brick,2.32)
    for(const u of xs)bay(m,u,x>5)
  }
  m.place(b)
  m.box(-2.96,3.922,-.25,17.321,.921,19.724,stone)
  hip(m,-2.96,-.25,19.132,21.2,4.996,2.918,roof,metal,trim)
  cupola(m,b)
  for(const args of entries){
    m.place(shift(b,...args))
    portico(m)
  }
  // Evans Lane wing. A lower cross-gable with a round attic light
  // adjoins a short hipped annex and the side staff entrance.
  m.place(b)
  gable(m,11.56,-.38,13.31,23.57,4.237,2.825,roof,red,trim,brick,metal)
  hip(m,21.396,-2.51,8.84,9.591,4.261,1.558,roof,metal,trim)
  m.place(shift(b,11.56,11.285))
  for(let j=0;j<24;j++){
    const point=(i,r)=>[Math.sin(i*Math.PI/12)*r,5.45+Math.cos(i*Math.PI/12)*r,.016]
    m.face(point(j+1,.465),point(j,.465),[0,5.45,.016],null,0,shadow)
    m.face(point(j,.467),point(j+1,.467),point(j+1,.549),point(j,.549),0,trim)
  }
  for(const v of [-.151,.151]){
    m.box(v,5.015,.025,.031,.871,.033,stone)
    m.box(0,5.45+v,.025,.872,.031,.033,stone)
  }
  m.place(shift(b,11.56,-11.49,Math.PI))
  entrance(m,1.782,.047,.094,1.212,2.457,trim,false)
  hip(m,1.782,.427,3.353,1.96,3.51,.368,roof,metal,trim)
  m.place(shift(b,25.08,-2.51,turn))
  entrance(m,-.363,.042,.126,1.135,2.426,trim,false)
}

function tellers(m,b,near){
  if(!near){
    m.place(b)
    hip(m,-18.191,-.962,17.514,11.964,4.855,1.885,roof,metal,trim)
    m.box(-18.453,3.708,-.962,15.78,1.01,10.472,ash,0,0,true)
    m.box(-18.453,3.676,-.962,15.965,.119,10.586,stone,0,0,true)
    m.place(shift(b,-11.54,-1.28,-turn))
    panes(m,0,1.009,.102,2.79,1.347,3,bronze)
    m.box(0,2.351,.167,2.936,.28,.486,green)
    m.box(0,.806,.208,2.877,.185,.504,steel)
    m.place(shift(b,-26.37,-.962,-turn))
    m.sign(0,4.227,.018,4.024,.683,wordmark)
  }
  for(const [i,x] of islands.entries()){
    const lane=x+1.82
    m.place(b)
    if(!near){
      m.box(x,-.03,-.954,.809,.193,10.651,stone)
      for(const z of [-5.53,3.623]){
        m.box(x,.148,z,.573,3.591,.577,red,brick)
        m.box(x,.135,z,.632,.886,.633,stone)
        m.box(x,.992,z,.643,.084,.655,trim)
      }
      if(i===3){
        m.box(x,.159,-.953,.844,1.647,1.194,0x838888)
      }else{
        m.box(x,.161,-.953,.449,1.433,.747,steel)
        m.box(x,1.536,-.955,.164,2.251,.249,stone)
      }
      continue
    }
    if(i===3){
      m.place(shift(b,x,-.953,-turn))
      m.box(0,.951,.428,1.081,.691,.087,shadow)
      m.box(.094,1.111,.478,.471,.372,.047,0x74989b)
      m.box(0,.841,.498,.847,.117,.179,steel)
      m.box(-.378,1.319,.495,.115,.042,.058,0xb3ea8d)
      m.place(b)
    }else{
      m.box(x,.875,-.953,.703,.637,.759,0x9b9c93)
      m.box(x,1.123,-.953,.723,.295,.409,shadow)
      m.box(x,1.517,-.953,.754,.106,.807,bronze)
    }
    for(const s of [-1,1]){
      bollard(m,x,-.953+s*(i===3?1.435:.937),trim,.164)
      m.box(lane,3.613,-.958+s*2.561,.376,.087,1.01,white,0,0,true)
    }
    m.place(shift(b,lane,-6.285,Math.PI))
    board(m,0,4.16,0,1.09,.304,{text:'OPEN',paper:'#182826',ink:'#8de18f'},iron)
    if(i===3){
      m.box(2.12,4.076,.02,.73,.094,.194,bronze)
      board(m,2.574,4.16,.119,.64,.324,{text:'ATM',paper:'#183826',ink:'#8de18f'},iron)
    }
    if(i%2===0){
      m.box(1.818,.157,.425,.063,1.572,.071,bronze)
      board(m,1.818,1.2,.451,.49,.698,{text:'DRIVE',sub:'THRU',paper:'#2c6747'},stone,.04)
    }
  }
}

// Widths change twice along the approach. The last channel runs outside
// the roof, alongside the cash machine on the fourth island.
const approach=[
  [-55.5,-21.27,-13.21],[-43,-20.02,-13.46],[-31,-21.73,-13.45],
  [-26,-22.75,-13.36],[-22,-26.92,-12.12],[-17,-30.3,-10.58],
  [-13,-30.69,-10.69],[-7,-30.347,-11.53],[4.46,-30.347,-11.54],
  [7.12,-30.13,-11.54],[10.46,-26.44,-11.2],[14.24,-20.75,-10.37],
  [16.92,-17.49,-9.926],[19.18,-15.796,-9.658],[22,-15.18,-9.42],[25.94,-14.62,-9.265]
]
function drive(m,b){
  m.place(b)
  for(let i=1;i<approach.length;i++){
    const [z,l,r]=approach[i-1],[Z,L,R]=approach[i]
    m.face([L,-.008,Z],[R,-.008,Z],[r,-.008,z],[l,-.008,z],3,0x656465)
    for(const [x,X] of [[l,L],[r,R]]){
      if(x===r&&((z< -42&&Z> -48)||(z< -13&&Z> -24)))continue
      const a=Math.atan2(X-x,Z-z),length=Math.hypot(Z-z,X-x)
      m.place(shift(b,(x+X)/2,(z+Z)/2,a))
      m.box(0,-.037,0,.164,.169,length+.04,0xbeb7a7)
      m.place(b)
    }
  }
  m.box(-18.736,-.034,-.913,15.254,.057,11.268,0xb2aba0)
}
function details(m,b){
  // The Water Street doors have a reserved bay on each side of the
  // striped aisle. Both placards are on the outer pillars.
  m.place(shift(b,...entries[1]))
  for(const x of [-3.13,3.13])
    board(m,x,1.248,3.03,.33,.437,{text:'♿',paper:'#215b94',border:'#fff'},white,.043)
  m.place(b)
  // Keep the downspouts on the brick piers, clear of the tall windows.
  for(const x of [-7.185,2.846]){
    m.box(x,.034,9.685,.107,4.55,.126,trim)
    m.box(x,4.517,10.026,.117,.127,.813,trim)
  }
  for(const i of [0,2])for(const end of [-1,1]){
    const x=islands[i],z=-.962+end*4.934
    m.box(x,.15,z,.122,4.571,.124,trim)
    m.box(x,.157,z+end*.128,.14,.13,.364,bronze)
  }
  for(const x of [-5.64,.07]){
    shrub(m,x,13.473,.809,2.889)
    for(const s of [-1,1]){
      const u=x+s*.33
      m.box(u,.039,14.685,.059,.23,.058,iron)
      m.box(u,.246,14.685,.237,.17,.277,bronze)
    }
  }
  for(const x of [-10.44,-9.18,-7.85,1.55,2.91,4.29,6.57,8.64,11.57,14.16,16.59]){
    shrub(m,x,x>5?11.704:10.493,x>5?.573:.416,x>5?.924:.599)
  }
  for(const x of [-.15,1.05,5.38,6.48,10.63,16.64])shrub(m,x,21.86-.072*x,.471,.67)
  for(const z of [-4.55,-2.78,.95])shrub(m,25.84,z,.65,1.021)
  m.box(5.722,.026,12.117,.298,.528,3.319,0xa38e75,4)
  m.box(5.722,.547,12.117,.347,.093,3.394,ash)
  // Pole luminaires and the low exit-direction notice on the lawn.
  lantern(m,-8.83,18.417,5.722)
  lantern(m,-31.558,-12.141,5.978)
  lantern(m,-5.445,-29.205,5.768)
  m.box(-8.926,.021,24.451,.051,.835,.05,iron)
  board(m,-8.926,.891,24.451,.42,.562,{text:'EXIT',sub:'ONLY',ink:'#a12626',paper:'#fff'},steel,.034)
  m.box(6.225,.018,24.02,.094,.999,.094,steel)
  m.box(6.225,.991,24.02,.421,.365,.568,0xbebdb5)
  m.box(6.225,1.332,24.02,.446,.043,.591,white)
  m.box(6.32,1.282,24.315,.185,.031,.035,0xa12d24)
  m.box(6.393,1.218,24.315,.046,.083,.035,0xa12d24)
  m.sign(6.225,1.186,24.314,.285,.158,{text:'279',ink:'#38393a'})
  // Grate in the concrete ramp where the brick sidewalk ends at the exit.
  m.place(shift(b,-10.064,26.454,.082))
  m.box(0,.006,0,.43,.008,1.477,shadow)
  for(let j=-6;j<=6;j++)m.box(0,.014,j*.106,.424,.006,.037,steel)
  // Slatted bench beside the brick walk southeast of the drive.
  m.place(shift(b,-27.972,25.249,.082))
  m.box(0,.012,0,2.566,.062,1.286,stone)
  for(const x of [-.863,.863]){
    m.box(x,.052,0,.064,.39,.468,iron)
    m.box(x,.433,-.233,.065,.551,.067,iron)
    m.box(x,.654,0,.067,.062,.559,iron)
    m.box(x,.418,.227,.064,.271,.063,iron)
  }
  for(let i=-14;i<=14;i++){
    m.box(i*.072,.392,0,.04,.043,.497,shadow)
    m.box(i*.072,.417,-.227,.04,.553,.047,shadow)
  }
  m.box(0,.937,-.232,2.167,.055,.063,iron)
}
function bank(m,b,near){
  if(!near){
    drive(m,b)
    walls(m,b)
    pylon(m,b,...monument,3.749,2.064,4.083,directory,green,.747)
  }else details(m,b)
  tellers(m,b,near)
}

export const wesbanco=[{
  x:30.43,z:114.97,angle:2.60798,open:true,draw:bank,
  collide(solid,post){
    for(const wing of wings)solid(...wing)
    for(const [x,z,a] of entries){
      const s=Math.cos(a)
      for(const dx of [-3.13,-1.985,1.985,3.13])solid(x+dx,z+2.715*s,.667,.664)
    }
    for(const x of islands)solid(x,-.954,.825,10.651)
    solid(-11.687,-1.28,.428,2.884)
    solid(5.722,12.117,.347,3.394)
    solid(-27.972,25.249,2.067,.553,.082)
    solid(monument[0],monument[1],.761,.761,monument[2])
    for(const [x,z,r] of [[-8.83,18.417,.274],[-31.558,-12.141,.274],[-5.445,-29.205,.274],
      [6.225,24.02,.227],[-8.926,24.451,.08],[-5.64,13.473,.598],[.07,13.473,.598]])post(x,z,r)
  },
  plan({area,walk}){
    // The surveyed rear bays retain their painted stripes and planted ends.
    area(9.947,-36.845,42.524,29.574,0,0x777575,surface.old,-.019)
    area(9.446,-19.47,40.714,9.826,0,0x777575,surface.old,-.02)
    area(32.855,-23.99,8.569,5.651,-.044,0x777575,surface.old,-.02)
    area(21.59,-54.211,6.573,8.797,0,0x777575,surface.old,-.019)
    area(-10.277,-45.445,15.781,5.478,.24,0x777575,surface.old,-.018)
    area(-1.633,-16.58,2.924,5.445,0,0x62686b,surface.old,-.012)
    for(let i=-3;i<=3;i++)area(-1.633,-16.58+i*.746,2.835,.091,.284,0x68a9dd,surface.paint,.012)
    for(const x of [-3.195,-.084])area(x,-16.58,.102,5.534,0,0x68a9dd,surface.paint,.013)
    for(const x of [-6.315,3.036])area(x,-16.58,.101,5.534,0,0xe5e0d4,surface.paint,.013)
    walk(-1.76,-13.635,7.628,1.304)
    walk(21.582,-12.211,24.076,1.717)
    walk(29.626,-2.146,9.592,1.18)
    // The path passes just to the west of the existing tree beside the sign.
    area(-6.3,19.3,8.5,14.5,.08,0x788849,surface.grass,-.016)
    walk(-2.018,19.8,1.48,13.814,.111)
    area(-2.785,13.186,7.738,2.101,0,mulch,surface.old,.008)
    for(const x of [-8.767,2.779])area(x,10.608,5.667,2.137,0,mulch,surface.old,.009)
    area(11.671,11.728,11.933,1.983,0,mulch,surface.old,.009)
    area(11.959,21.276,13.957,1.767,.066,mulch,surface.old,.009)
  }
}]
