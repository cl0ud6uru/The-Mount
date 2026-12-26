// Two separate service courts behind Old Mill. Distinct gable ends face
// the mapped service road and the end of the curving gravel lane.
import {shift,turn,panel,gable,metal,glass,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const chalk=0xe0dfd5,flashing=0x848886,shadow=0x3a4143,fog=0xbbbbb1
function envelope(m,b,near,cx,w,d,h,rise,color,roof){
  m.place(b)
  if(!near){
    m.box(cx,-.052,0,w,.378,d,0xbfb9ae,concrete)
    m.box(cx,.326,0,w,h-.312,d,color,metal)
    gable(m,cx,0,w+.579,d+.563,h,rise,roof,color,chalk,metal,metal)
    m.box(cx,h+rise+.104,0,.211,.047,d+.63,flashing,metal,metal)
    return
  }
  for(const s of [-1,1]){
    m.place(shift(b,cx+s*w/2,0,s*turn))
    m.box(0,h-.056,.284,d+.566,.157,.137,flashing)
    for(const end of [-1,1]){
      const x=end*(d/2-.109)
      m.box(x,.19,.052,.136,h-.168,.119,chalk)
      m.box(x,h-.308,.162,.118,.143,.302,flashing)
      m.box(x,.081,.159,.158,.146,.313,flashing)
    }
    // Rib seams read along the long walls at street height.
    const n=Math.round(d/2.042)
    for(let i=1;i<n;i++)m.box(d*(i/n-.5),.335,.011,.038,h-.39,.032,flashing)
    for(const u of d>20?[-8,-2,4,10]:[-1.707,1.707]){
      panel(m,u,h-.891,.04,1.364,.503,0,chalk)
      panel(m,u,h-.842,.053,1.255,.396,glass)
      m.box(u,h-.852,.074,.057,.443,.073,chalk)
    }
  }
  m.place(shift(b,cx,-d/2,Math.PI))
  for(const x of [-w*.284,w*.284]){
    panel(m,x,h-.881,.014,.976,.547,0,shadow)
    for(let j=0;j<5;j++)m.box(x,h-.843+j*.106,.045,1.013,.042,.089,flashing)
  }
}
function overhead(m,x,w,h,near,paint){
  if(!near){
    panel(m,x,-.007,.016,w+.265,h+.156,0,shadow)
    panel(m,x,.035,.032,w,h-.034,finish.panel,paint)
    return
  }
  for(const s of [-1,1])m.box(x+s*(w/2+.068),.006,.058,.139,h+.073,.133,chalk)
  m.box(x,h+.063,.148,w+.436,.137,.335,flashing,metal)
  const n=Math.round(h/.461)
  for(let i=1;i<n;i++)panel(m,x,h*i/n,.054,w,.021,0,flashing)
  for(let j=-1;j<=1;j++)panel(m,x+j*w*.311,h-h*.84/n,.072,w*.281,h*.649/n,glass)
  m.box(x,.863,.085,.327,.057,.071,shadow)
  for(const s of [-1,1])m.box(x+.141*s,.824,.065,.046,.143,.066,shadow)
}
function passage(m,x,near,paint){
  if(!near){
    panel(m,x,.078,.015,1.224,2.323,0,chalk)
    panel(m,x,.104,.027,1.032,2.201,finish.door,paint)
    return
  }
  m.box(x,.009,.292,1.409,.101,.662,fog,concrete)
  m.box(x+.342,1.043,.064,.088,.131,.079,flashing)
  panel(m,x,1.438,.045,.682,.565,glass)
  m.box(x,2.392,.108,1.359,.078,.231,chalk)
  m.box(x,2.646,.109,.447,.171,.217,shadow)
  m.box(x,2.63,.153,.382,.063,.194,0xffe3b1)
  winterWreath(m,x,1.519,.089,.245)
}

function grayGable(m,b,near){
  envelope(m,b,near,0,7.46,8.1,3.071,.831,0xbec1bf,0x8b8b87)
  m.place(shift(b,0,4.05))
  overhead(m,.763,4.609,2.617,near,0xc9ccc7)
  passage(m,-2.563,near,0x536462)
  if(near){
    m.place(shift(b,0,4.172))
    panel(m,0,3.193,.026,.883,.363,0,shadow)
    for(let i=0;i<4;i++)m.box(0,3.22+.092*i,.053,.926,.046,.061,chalk)
  }
}
function court({patch,area}){
  const paving=p=>patch(p,-.013,0x968f85,surface.old)
  paving([[-3.63,4.04],[3.88,4.04],[7.51,8.13],[-3.71,5.25]])
  paving([[-3.71,5.25],[7.51,8.13],[5.622,12.043],[-2.66,10.13]])
  paving([[-2.66,10.13],[5.622,12.043],[2.998,14.53],[-1.91,13.22]])
  area(.763,4.616,4.85,1.137,0,0xcdc5b4,surface.stone,.002)
  area(-2.563,4.78,1.476,1.473,0,0xc7c0b3,surface.stone,.002)
}

function graphite(m,b,near){
  envelope(m,b,near,-.83,12.58,24.45,4.164,1.117,0x999d9c,0x505761)
  m.place(shift(b,0,12.225))
  for(const x of [-2.631,2.308])overhead(m,x,4.256,3.619,near,0x879091)
  passage(m,-5.939,near,0x4b575c)
  if(!near)return
  m.place(shift(b,-.83,12.346))
  panel(m,0,4.344,.034,1.302,.444,0,shadow)
  for(let j=0;j<5;j++)m.box(0,4.382+j*.088,.053,1.37,.039,.072,chalk)
  for(const x of [-4.262,.672,5.633]){
    m.box(x,3.927,.045,.476,.117,.207,shadow)
    m.box(x,3.902,.117,.42,.055,.141,0xffe7bd)
  }
  m.place(shift(b,5.46,0,turn))
  m.box(-8.457,1.054,.099,.546,.909,.216,0xb6b6ae)
  panel(m,-8.457,1.215,.213,.397,.596,0,0x777d78)
  for(const x of [-8.62,-8.365])m.box(x,.014,.07,.066,1.067,.098,flashing)
}

// Surveyed cross sections, starting at the wide bare apron. The last
// section meets the existing drive serving the stepped house to the west.
const lane=[
  [-7.46,12.19,5.784,12.19],[-10.119,15.558,5.937,16.264],
  [-9.036,18.07,7.638,21.993],[-4.692,21.12,7.734,27.403],
  [-2.227,25.19,6.725,32.959],[.137,33.21,5.661,38.289],
  [-.34,40.62,4.322,43.042],[-1.393,48.707,4.739,48.812],
  [-.986,53.741,6.118,54.294],[-1.223,57.096,6.084,61.575],
  [-4.163,61.892,1.903,67.691],[-10.179,65.072,-7.029,68.016],
  [-17.383,64.241,-13.475,69.296],[-23.214,61.531,-19.642,67.354],
  [-27.234,58.567,-25.95,63.683],[-30.821,57.682,-31.113,63.533]
]
function limestone({patch,area}){
  for(let i=1;i<lane.length;i++){
    const [x,z,u,v]=lane[i-1],[a,b,c,d]=lane[i]
    patch([[x,z],[u,v],[c,d],[a,b]],-.014,0xc9c5b7,surface.gravel)
  }
  for(const x of [-2.631,2.308])area(x,12.904,4.702,1.383,0,0xb6b2a6,surface.stone,.003)
  area(-5.939,13.014,1.487,1.611,0,0xb6b2a6,surface.stone,.003)
}
export const millSpur=[
  {x:219.56,z:386.72,angle:-2.17321,rotation:Math.PI,draw:grayGable,plan:court},
  {x:236.42,z:469.38,angle:-2.02987,rotation:turn,outline:[-.83,0,12.58,24.45],draw:graphite,plan:limestone}
]
