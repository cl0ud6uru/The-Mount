// On Old Mill Road and Delaina Drive both brick sanctuaries had been
// classified as homes. The churches keep the axes of the measured roofs.
import {shift,turn,white,black,iron,steel,brick,concrete,metal,shingle,panes,rail,
  courses,entrance,gable,board,shrub,flagpole} from './kit.js'
import {cross,steps,reservedBay} from './sanctuary.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'

const ivory=0xf9f7ec,mortar=0xc8bcaa,basement=0xd8d0bd,cedar=0x977451
const red=0xb5644a,pine=0x446b48,oxide=0xa45341,poppy=0x994c41
const umber=0xad8368,clay=0x685348,garden=0x59412f

// Square louvered belfries are solid below the ridge. The spire rises on
// four facets, with a flared skirt immediately above the cornice.
function spire(m,b,z,y,w,h){
  const W=w*.5,H=y+w*.83
  m.box(0,y-w*.741,z,w*.962,w*.762,w*.962,white,16)
  m.box(0,y,z,w,w*.821,w,ivory)
  for(const a of [y,H]){
    m.box(0,a-.075,z,w+.119,.115,w+.119,0xd7d8d6)
    m.box(0,a+.023,z,w+.23,.092,w+.23,ivory)
  }
  for(let j=0;j<4;j++){
    m.place(shift(b,0,z,j*turn))
    m.box(0,y+w*.128,W+.012,w*.708,w*.567,.038,0x6e6e66)
    for(let k=0;k<7;k++)m.box(0,y+w*(.129+.078*k),W+.038,w*.722,w*.05,.065,white)
    const f=(a,v)=>[a,v,a===0?0:Math.abs(a)]
    m.face(f(-W,H+.099),f(W,H+.099),f(W*.713,H+.318),f(-W*.713,H+.318),0,ivory)
    m.face(f(-W*.713,H+.318),f(W*.713,H+.318),f(0,H+h),null,0,white)
  }
  m.place(b)
  m.box(0,H+h-.247,z,.061,.404,.061,0xe6e1cc)
}
function nave(m,b,w,rear,front,base,h,rise,color,roof,tile=shingle){
  const d=front-rear,z=(rear+front)/2
  m.box(0,-.056,z,w,base+.071,d,basement,concrete)
  m.box(0,base,z,w,h-base,d,color,brick)
  gable(m,0,z,w+.731,d+.732,h,rise,roof,color,white,brick,tile)
  for(const side of [-1,1]){
    m.place(shift(b,0,side>0?front:rear,side>0?0:Math.PI))
    courses(m,0,base,.021,w,h-base,color)
    m.place(shift(b,w*side*.5,z,side*turn))
    courses(m,0,base,.022,d,h-base,color)
    m.box(0,h-.129,.365,d+.715,.131,.124,white)
    for(const u of [d*.5-.059,-d*.5+.059]){
      m.box(u,.09,.071,.103,h-.138,.088,white)
      m.box(u,h-.178,.174,.105,.129,.395,white)
    }
  }
  m.place(b)
}
function portico(m,x,z,w,d,y,h,rise,roof,tile){
  const front=z+d
  m.box(x,h-.144,z+d*.5,w,.165,d+.22,white)
  gable(m,x,z+d*.5,w+.645,d+.476,h,rise,roof,ivory,white,16,tile)
  for(const n of [-3,-1,1,3]){
    const u=x+n*(w-.359)/6
    m.box(u,y,front-.161,.195,h-y,.196,ivory)
    for(const t of [y,h-.277])m.box(u,t,front-.161,.236,.136,.24,white)
  }
}
function gardenLamp(m,x,y,z){
  const {rod,round}=sculpture(m,x,z)
  rod([0,y,0],[0,y+.177,0],.091,.052,black,6)
  rod([0,y+.134,0],[0,y+.358,0],.084,.137,0xffedca,6)
  for(let k=0;k<4;k++){
    const a=Math.PI/2*k
    rod([.088*Math.cos(a),y+.127,.088*Math.sin(a)],[.139*Math.cos(a),y+.362,.139*Math.sin(a)],.009,.009,black,4)
  }
  rod([0,y+.355,0],[0,y+.427,0],.173,.032,black,6)
  round(0,y+.438,0,.039,.064,.039,black,6,3)
}

// The red access ramp folds back along the east wall. Only the inclined
// run carries a slope. The return and the door landing sit on timber posts.
function walkway(m,b,near,x,z,a,w,d,start,end,edges=[-1,1]){
  m.place(shift(b,x,z,a))
  const l=w/2,n=Math.ceil(d/1.47)
  const p=(u,v,offset=0)=>[u,start+(end-start)*v/d+offset,v]
  if(!near)m.face(p(-l,d),p(l,d),p(l,0),p(-l,0),16,oxide)
  for(const s of [-1,1]){
    const u=s*l
    const railing=edges.includes(s)
    if(near){
      if(!railing)continue
      // Timber knee braces on the exposed, high end of the descending run.
      if(start>end&&s===1){
        const {rod}=sculpture(m,0,0)
        for(let j=0;j<n;j++){
          const v=d*j/n,h=p(u,v)[1]
          if(h<.76)break
          rod([u,h-.17,v],[u,.087,v+d/n],.063,.063,0x8b4132,4)
        }
      }
      const bars=Math.ceil(d/.17)
      for(let j=0;j<bars;j++){
        const v=d*(j+.5)/bars
        m.box(u,p(u,v,.115)[1],v,.039,.77,.04,oxide)
      }
      continue
    }
    m.face(p(u,0),p(u,d),p(u,d,-.153),p(u,0,-.153),0,0x87432c)
    m.face(p(u,d),p(u,0),p(u,0,-.153),p(u,d,-.153),0,0x87432c)
    for(let j=0;j<=n;j++){
      const v=d*j/n,h=p(u,v)[1]
      m.box(u,.018,v,.123,h+(railing?.918:.018),.117,oxide)
    }
    if(!railing)continue
    const {rod}=sculpture(m,0,0)
    for(const h of [.135,.89])rod(p(u,0,h),p(u,d,h),.063,.063,oxide,4)
  }
  m.place(b)
}
function accessRamp(m,b,near){
  walkway(m,b,near,4.629,9.712,turn,1.871,7.041,1.448,1.448,[-1])
  walkway(m,b,near,10.722,2.911,0,1.841,5.863,1.448,1.448,[1])
  walkway(m,b,near,12.682,2.91,0,1.815,15.293,1.448,.117)
  walkway(m,b,near,9.697,2.045,turn,1.79,3.892,1.448,1.448,[1])
  if(near)return
  rail(m,7.204,1.449,8.786,4.991,.916,oxide)
  m.place(shift(b,13.562,2.04,turn))
  rail(m,0,1.448,0,1.823,.913,oxide)
  m.place(b)
}


function assembly(m,b,near){
  m.place(b)
  accessRamp(m,b,near)
  if(!near){
    nave(m,b,19.367,-11.312,8.061,.221,5.548,4.284,red,pine,metal)
    // Covered stair landing, green treads and a wider timber ramp to the
    // right of the columns. The raised floor continues to the side door.
    m.box(-.113,.008,9.669,9.778,1.436,3.419,0x638373,concrete)
    for(let j=0;j<9;j++){
      const h=1.446*(1-j/9)
      m.box(-.163,.008,11.505+j*.307,4.661,h,.311,0x37675e)
      m.box(-.163,h,11.52+j*.307,4.717,.043,.342,0x4f8172)
    }
    entrance(m,-.11,1.448,8.159,2.26,2.688,0x42362f)
    panes(m,-.11,4.141,8.156,2.295,.473,2,0x42362f)
    for(const s of [-1,1]){
      panes(m,s*6.163,2.229,8.144,.613,2.598,1,mortar,1,83)
      m.box(s*6.163,2.147,8.171,.769,.093,.196,0xae8873)
    }
    portico(m,-.105,8.001,9.64,3.264,1.445,5.539,2.312,pine,metal)
    sculpture(m,0,8.233).rod([0,8.461,0],[0,8.461,.108],.29,.283,ivory,12)
    spire(m,b,6.339,10.405,1.568,5.073)
    for(const s of [-1,1]){
      m.place(shift(b,s*9.684,0,s*turn))
      for(const z of [-9.317,-5.484,-1.699,2.024,5.777]){
        if(z===2.024&&s===1)continue
        panes(m,-s*z,2.366,.103,.593,2.494,1,mortar,1,83)
        m.box(-s*z,2.291,.13,.69,.092,.204,0x9d725f)
      }
    }
    m.box(-2.06,1.455,.079,1.095,2.944,.119,poppy)
    m.box(-2.06,4.31,.176,1.228,.158,.296,0x7d342f)
    m.box(-2.06,4.227,.326,.21,.132,.134,ivory)
    m.box(-1.684,2.488,.16,.077,.083,.097,0xc4b390)
    m.place(shift(b,0,-11.327,Math.PI))
    entrance(m,1.363,.089,.071,1.294,2.486,brownDoor,false)
    m.place(b)
    m.box(8.883,4.845,-8.057,.336,2.359,.356,aluminum)
    m.box(8.88,7.174,-8.053,.499,.098,.479,white)
    flagpole(m,b,-7.41,33.912,9.842,-.677)
    assemblyMarker(m,b)
    return
  }
  // Dark balustrades between the porch columns leave the stairs open.
  for(const s of [-1,1])rail(m,-.105+s*3.094,1.448,11.1,2.967,.961,iron)
  // A curved gooseneck light and the utility pad stand clear of the ramp.
  const {rod}=sculpture(m,16.213,6.806)
  rod([0,.012,0],[0,5.305,0],.066,.05,steel,8)
  rod([0,5.279,0],[-.667,5.495,.034],.036,.026,steel,6)
  rod([-.666,5.49,.035],[-.663,5.273,.035],.042,.114,white)
  m.box(10.451,.003,-8.581,1.423,.239,1.332,mortar,concrete)
  m.box(10.456,.25,-8.575,1.15,.764,1.098,steel,5,6)
  m.place(shift(b,9.723,-8.521,turn))
  m.box(0,1.276,.081,.065,1.09,.053,steel)
  sculpture(m,0,.104).rod([0,2.814,0],[0,2.675,.175],.441,.369,white,12)
  m.place(b)
  shrub(m,-7.772,9.269,.911,.596)
  shrub(m,-6.338,9.188,.812,.541)
  for(let x=-2;x<=2;x++)shrub(m,-8.391+1.239*x,38.045,.799,.931)
  shrub(m,-1.813,32.794,.921,1.065)
  shrub(m,-2.624,28.687,.885,1.002)
}
const brownDoor=0x46372f,aluminum=0xc3c3bd
const firstAssembly={
  x:2139.67,z:-994.26,angle:-.90594,open:true,draw:assembly,
  collide(solid,post){
    solid(0,-1.626,19.368,19.374)
    solid(-.113,9.669,9.778,3.419)
    solid(-.163,12.735,4.682,2.79)
    solid(8.157,9.712,7.042,1.873)
    solid(10.722,5.841,1.847,5.867)
    solid(12.682,10.557,1.817,15.293)
    solid(11.644,2.045,3.892,1.79)
    solid(10.451,-8.581,1.423,1.332)
    post(16.213,6.806,.081)
    post(-7.41,33.912,.081)
    solid(assemblyBoard[0],assemblyBoard[1],3.752,.558,assemblyBoard[2])
  },
  plan({area,walk,row,tree}){
    // Retain the mapped loop and the fork which continues past the site.
    area(11.899,68.002,7.383,48.446,.782,0x85817b)
    area(-13.453,42.06,7.208,29.485,.765,0x85817b)
    area(-8.62,21.178,32.891,11.566,0,0x85817b)
    area(4.18,31.318,7.714,15.512,.111,0x85817b)
    area(-.331,44.143,7.524,21.368,-.448,0x85817b)
    area(-20.216,27.948,7.165,14.168,-.8,0x85817b)
    area(-24.811,3.25,29.018,33.652,0,0x85817b)
    area(-36.193,-12.329,21.345,20.707,-.806,0x85817b)
    row(-13.386,-.073,9,turn,[2,4,7],2.933,1)
    row(-27.129,2.045,9,-turn,[2,6],2.966)
    walk(-.175,14.707,4.763,1.961)
    walk(-7.716,13.718,11.111,1.457)
    tree(-11.884,-22.066,9.632)
    tree(12.682,-23.368,8.113)
  }
}


// 530 Delania Drive. An exposed pale foundation, a four-post front porch,
// and the small outbuilding beyond the right-hand lot identify this site.
const ac=[7.684,6.532]
function condensers(m,b){
  const [x,z]=ac
  m.box(x,.012,z,2.024,.11,3.112,mortar,concrete)
  for(const v of [-.706,.706]){
    m.box(x,.115,z+v,1.07,1.11,1.048,iron,5,6)
    m.box(x,1.19,z+v,1.093,.069,1.092,black,0,6)
  }
  m.place(shift(b,x,z,turn))
  for(const s of [-1,1]){
    for(const y of [.389,1.781])m.box(s*1.641,y,.047,.053,.057,2.057,black)
    for(const t of [-.959,1.053])m.box(s*1.641,0,t,.071,1.936,.075,black)
  }
  m.box(0,1.781,1.047,3.334,.056,.055,iron)
  m.box(0,.389,1.047,3.334,.053,.054,iron)
  m.box(.369,.016,1.042,.073,1.865,.078,iron)
  m.place(b)
}
function myrtle(m,x,z){
  const {rod,round}=sculpture(m,x,z)
  rod([0,.015,0],[0,.087,0],1.395,1.392,0x966e55,16)
  rod([0,.087,0],[0,.097,0],1.287,1.278,garden,16)
  for(let i=0;i<8;i++){
    const a=i*2.391,p=Math.sin(a),q=Math.cos(a),y=2.425+.551*Math.sin(i*1.413)
    rod([p*.131,.072,q*.135],[p*.819,y,q*.819],.046,.021,0x674832)
    round(p*.801,y,q*.801,.621,.761,.57,(r,s)=>s<2?0x4a6229:0x608338,6,4)
    round(p*.918,y+.603,q*.929,.275,.301,.262,i%2?0xd25a7d:0xca4767,5,3)
  }
}
function delaina(m,b,near){
  m.place(b)
  if(!near){
    nave(m,b,12.982,-10.974,10.976,1.211,4.299,2.845,umber,clay)
    m.box(0,.008,12.439,8.133,1.138,3.036,basement,concrete,concrete)
    portico(m,0,10.965,8.103,3.113,1.143,4.282,1.856,clay,shingle)
    entrance(m,0,1.154,11.064,2.174,2.392,brownDoor)
    for(const s of [-1,1]){
      rail(m,s*2.557,1.151,13.916,2.56,.987,cedar)
      m.box(s*1.277,.029,15.923,.098,1.085,.093,cedar)
    }
    steps(m,0,1.142,13.949,2.581,7,.302,[-1.247,1.247],cedar)
    m.box(0,5.019,14.216,.252,.281,.104,white)
    m.sign(2.193,3.371,11.054,.526,.168,{text:'530',ink:'#e8dcc6'})
    spire(m,b,8.856,7.163,1.171,4.825)
    for(const s of [-1,1]){
      m.place(shift(b,s*6.497,0,s*turn))
      for(const u of [-4.172,0,4.172]){
        panes(m,u,2.414,.093,.693,1.697,1,white,2)
        m.box(u,2.352,.147,.767,.078,.127,white)
      }
      for(const u of [-4.42,-.803])m.box(u,.723,.042,.648,.298,.058,mortar,5)
    }
    m.place(shift(b,0,-11.001,Math.PI))
    entrance(m,1.479,.065,.062,1.047,2.173,white,false)
    for(const u of [-4.019,4.019])panes(m,u,2.674,.091,.648,1.376,1,white,2)
    m.place(b)
    condensers(m,b)
    delainaMarker(m,b)
    return
  }
  // Four roof vents, the fall pipe and wire on the lot side.
  for(const z of [-7.171,-2.581,2.061,6.631])m.box(1.87,6.292,z,.556,.345,.474,iron)
  m.box(6.551,.063,9.784,.051,5.889,.05,iron)
  m.box(6.599,5.297,9.784,.141,.089,.086,steel)
  for(const s of [-1,1]){
    m.box(s*3.27,.02,14.553,3.917,.085,1.676,garden)
    for(let j=0;j<4;j++)shrub(m,s*(1.823+j*.631),14.746,.516,.736,.075)
    shrub(m,s*5.221,12.353,.747,1.412)
    cross(m,s*4.21,2.558,11.12,.657,0xd9af3f,.126)
    m.box(s*2.972,2.963,11.034,.445,.646,.034,brownDoor)
    m.box(s*2.972,3.047,11.065,.367,.491,.021,mortar)
  }
  myrtle(m,1.575,26.54)
  gardenLamp(m,delainaBoard[0],1.742,delainaBoard[1]-1.605)
  gardenLamp(m,delainaBoard[0],1.742,delainaBoard[1]+1.605)
}
const missionary={
  x:-988.57,z:433.18,angle:-.38736,open:true,draw:delaina,
  collide(solid,post){
    solid(0,0,12.982,21.952)
    solid(0,12.439,8.133,3.036)
    solid(0,14.998,2.581,2.115)
    solid(...ac,2.113,3.372)
    solid(delainaBoard[0],delainaBoard[1],3.807,.576,delainaBoard[2])
    post(1.575,26.54,.265)
  },
  plan({area,walk,tree,row}){
    const pavement=0x56565b
    area(29.044,1.219,37.604,37.456,0,pavement)
    area(22.531,26.217,8.73,15.837,-.058,pavement)
    area(-19.417,6.116,21.317,24.618,0,pavement)
    area(-20.281,25.563,7.166,16.835,-.09,pavement)
    walk(.026,16.82,2.803,1.689)
    walk(5.614,16.703,10.461,1.256)
    walk(-5.129,16.711,9.267,1.248)
    walk(9.836,.813,1.277,33.218)
    const pitch=2.886
    row(13.299,1.096,11,-turn,[1],pitch,9)
    for(const i of [3,5])reservedBay(area,14.29,1.096+i*pitch,-1)
    row(26.122,1.174,8,turn,[2,6],2.855)
    row(32.241,1.149,8,-turn,[3],2.855)
    row(44.321,1.047,11,turn,[4,5],2.886)
    row(-26.691,5.603,7,-turn,[1,5],2.886)
    row(-12.035,5.753,7,turn,[0],2.868)
    tree(-15.211,-13.763,7.421)
    tree(1.924,-18.281,8.473)
  }
}
const delainaAnnex={
  x:-979.63,z:403.16,angle:-1.9167,rotation:turn,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.043,0,6.863,2.697,9.832,0xe7dfc5,16)
      gable(m,0,0,7.481,10.444,2.617,1.378,clay,0xf5edda,white,16)
      m.box(-.936,.074,4.974,1.133,2.251,.111,white)
      panes(m,-.922,1.184,5.046,.791,.951,1,mortar)
      m.place(shift(b,3.446,0,turn))
      panes(m,1.513,1.396,.08,.682,.781,1,white)
      m.place(b)
      return
    }
    m.box(4.12,.012,2.621,.676,.879,.701,iron)
    m.box(4.12,.854,2.621,.781,.089,.786,black)
    for(const s of [-1,1])rail(m,s*2.227,.117,5.994,1.908,1.156,cedar)
  },
  collide(solid){
    solid(0,0,6.863,9.832)
    solid(4.12,2.621,.733,.751)
    for(const s of [-1,1])solid(s*2.227,5.994,1.908,.104)
  },
  plan({walk}){walk(-.074,12.451,1.591,15.398,.114)}
}


// Each monument has two message faces, perpendicular to the street.
const assemblyBoard=[40.987,48.258,2.361],delainaBoard=[4.906,24.528,turn]
function assemblyText(c,w,h){
  c.fillStyle='#dfd4aa';c.fillRect(0,0,w,h)
  c.fillStyle='#4d5b4c';c.fillRect(0,0,w,h*.221)
  type(c,'First Assembly of God',w*.5,h*.111,w*.961,h*.171,'#efe0ae','bold 1em Georgia')
  for(const [j,text] of ['PASTOR  PHIL','SUNDAY  10 AM','WEDNESDAY  7'].entries()){
    c.fillStyle='#c7bc96';c.fillRect(0,h*(.436+.224*j),w,1)
    type(c,text,w*.453,h*(.355+.224*j),w*.827,h*.169,'#4e4931')
  }
}
function missionaryText(c,w,h){
  c.fillStyle='#efece0';c.fillRect(0,0,w,h)
  c.fillStyle='#777168';c.fillRect(0,h*.245,w,h*.044)
  c.fillRect(w*.159,h*.281,w*.012,h*.714)
  type(c,'Mt. Washington Missionary Baptist Church',w*.5,h*.129,w*.981,h*.143,'#424961','bold 1em Georgia')
  for(const [j,text] of ['SUNDAY SCHOOL   10 AM','SUNDAY WORSHIP   11 AM   6 PM','WEDNESDAY   6:30 PM'].entries())
    type(c,text,w*.567,h*(.501+.161*j),w*.691,h*.096,'#505366')
  c.fillStyle='#eea142';c.beginPath();c.arc(w*.079,h*.63,w*.059,0,2*Math.PI);c.fill()
  c.fillStyle='#1f597b';c.fillRect(0,h*.652,w*.154,h*.077)
  c.fillStyle='#7c382c';c.fillRect(w*.069,h*.523,w*.017,h*.254)
  c.fillRect(w*.048,h*.587,w*.058,h*.036)
}
function assemblyMarker(m,b){
  const [x,z,a]=assemblyBoard
  m.place(shift(b,x,z,a))
  m.box(0,.024,0,3.771,.366,1.009,red,brick)
  m.box(0,.394,0,3.58,.037,.852,garden)
  for(const s of [-1,1]){
    const u=s*1.617
    m.box(u,.333,0,.514,1.473,.543,red,brick)
    m.box(u,1.774,0,.597,.101,.619,mortar)
    sculpture(m,u,0).round(0,2.022,0,.127,.181,.127,0xe2d6b1,7,4)
    shrub(m,s*2.018,0,.513,.696)
  }
  m.box(0,.685,0,2.77,1.083,.184,steel)
  for(const angle of [a,a+Math.PI]){
    m.place(shift(b,x,z,angle))
    m.sign(0,1.23,.101,2.649,.998,assemblyText)
  }
  m.place(b)
}
function delainaMarker(m,b){
  const [x,z,a]=delainaBoard
  m.place(shift(b,x,z,a))
  m.box(0,.002,0,4.738,.064,1.582,mortar,brick)
  m.box(0,.066,0,4.538,.017,1.373,garden)
  // A low brick sill leaves daylight under the message panel.
  m.box(0,.031,0,3.562,.253,.433,umber,brick)
  for(const s of [-1,1]){
    const u=s*1.605
    m.box(u,.029,0,.531,1.568,.574,umber,brick)
    m.box(u,1.574,0,.602,.161,.636,umber,brick)
    m.box(u,1.726,0,.631,.058,.658,mortar)
    m.box(s*1.899,.444,0,.076,.817,.097,umber,brick)
    m.box(s*1.899,.97,0,.076,.099,.417,umber,brick)
  }
  for(const angle of [a,a+Math.PI]){
    m.place(shift(b,x,z,angle))
    board(m,0,1.13,.067,2.691,1.168,missionaryText,brownDoor,.168)
  }
  m.place(b)
}
export const outlyingChurches=[firstAssembly,missionary,delainaAnnex]
