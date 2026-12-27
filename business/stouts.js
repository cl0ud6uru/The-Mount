import {turn,shift,black,iron,steel,white,concrete,metal,brick,courses,panes,entrance,board,gable,vent,panel} from './kit.js'
import {type} from './lettering.js'
import {mower,enclosure} from './tractorSupply.js'
import {carts} from './generalStores.js'
import {surface} from '../pavement.js'

const clay=0xc78d67,bronze=0x403533,sand=0xdbd0b9,taupe=0xafa591,
  sage=0xadae93,red=0xbd3534,orange=0xe35921,cream=0xe8dfc8,
  door=9.79,piers=[-6.29,6.55,13.03,26.39],bold='italic 900 1em Arial Black, Arial'

// The two oversize red S's hang below the other letters. The letters sit
// directly on the ribbed metal, with the dealer's light box well below.
function title(c,w,h){
  c.save()
  c.scale(w/400,h/200)
  for(const shadow of [true,false]){
    c.save()
    if(shadow)c.translate(-3,5)
    const ink=shadow?'#4e3d35':'#cc3232'
    for(const x of [41,359])type(c,'S',x,49,80,90,ink,bold)
    type(c,'TOUT’',201,30,233,57,ink,bold)
    type(c,'BUILDING',200,114,273,46,shadow?'#716051':'#201f22',bold)
    type(c,'CENTER',200,169,249,46,shadow?'#716051':'#201f22',bold)
    c.restore()
  }
  c.restore()
}
function signFace(c,w,h){
  c.fillStyle='#fff5d9';c.fillRect(0,0,w,h)
  title(c,w,h)
}
function ace(c,w,h){
  const ink='#bf202b'
  c.save()
  c.scale(w/420,h/90)
  c.fillStyle='#fbf0cf';c.fillRect(0,0,420,90)
  c.fillStyle=ink
  for(const [[x,y],...points] of [[[27,73],[53,34],[57,73]],[[56,29],[70,9],[81,73],[62,73]]]){
    c.beginPath();c.moveTo(x,y)
    for(const p of points)c.lineTo(...p)
    c.fill()
  }
  type(c,'CE',126,45,95,68,ink,bold)
  type(c,'Hardware',279,57,217,38,'#211f20',bold)
  c.restore()
}
function dealer(c,w,h){
  c.save();c.scale(w/110,h/180)
  c.fillStyle='#f3efdf';c.fillRect(0,0,110,180)
  for(const [r,ink] of [[45,'#33302c'],[42,'#f9f6ed'],[28,'#8f2630']]){
    c.fillStyle=ink;c.beginPath();c.arc(55,50,r,0,2*Math.PI);c.fill()
  }
  type(c,'Case',55,51,53,19,'#fff',bold)
  for(const [i,s] of ['BLUEGRASS','MOUNTAIN','KNIVES'].entries())
    type(c,s,55,111+25*i,100,20,'#252222','bold 1em Georgia')
  c.restore()
}
function equipment(c,w,h){
  c.fillStyle='#fffef7';c.fillRect(0,0,w,h)
  type(c,'STIHL',w*.5,h*.33,w*.88,h*.51,'#ed5924',bold)
  type(c,'ZERO TURN MOWERS',w*.5,h*.78,w*.93,h*.17,'#192539')
}

// Break the long canopy at the four masonry piers. The projecting apron
// has a closed underside and pitched ends even when seen from the side.
function apron(m,l,r,z,y,h,depth){
  const n=Math.ceil((r-l)/4.5),w=(r-l)/n,x=(l+r)/2,a=z+depth
  for(let i=0;i<n;i++){
    const u=l+i*w
    m.face([u,y,a],[u+w,y,a],[u+w,h,z],[u,h,z],metal,sand)
  }
  m.face([r,y,a],[r,y,z],[r,h,z],null,metal,sand)
  m.face([l,y,z],[l,y,a],[l,h,z],null,metal,sand)
  m.box(x,y-.102,z+depth/2,r-l,.102,depth,taupe,0,0,true)
  m.box(x,h-.04,z,r-l,.084,.135,taupe)
}
function front(m){
  courses(m,10.19,0,22.975,32.98,3.235,clay,brick,2.42)
  courses(m,-18.37,0,28.283,16.59,3.065,clay,brick,2.42)
  apron(m,-7.87,6.55,22.994,3.22,6.207,1.42)
  apron(m,6.55,13.03,22.994,3.22,6.736,1.42)
  apron(m,13.03,27.43,22.994,3.22,6.207,1.42)
  apron(m,-26.86,-9.91,28.294,3.084,4.847,.712)
  m.box(9.79,5.747,22.624,6.48,1.004,.752,taupe,metal)
  for(const x of piers){
    const h=x===6.55||x===13.03?7.145:6.622
    for(let i=0;i<3;i++)m.box(x,h*i/3,23.78,.513,h/3,1.512,clay,brick)
    m.box(x,h,23.78,.537,.057,1.545,0x96745a)
  }
  const slope=-1.42/(6.736-3.22)
  m.sign(door,5.544,24.414+slope*(5.544-3.22)+.082,4.27,1.974,title,slope)
  board(m,door,3.69,24.465,4.393,.969,ace,bronze,.188)
  // Separate orange cabinet on the low wing, above the three windows.
  board(m,-19.203,4.045,29.067,2.804,1.279,
    {text:'STIHL',paper:'#e95218',font:bold},bronze,.228)
  board(m,-19.203,3.204,29.191,2.637,.327,
    {text:'AUTHORIZED DEALER',ink:'#292d34',paper:'#ebe8db'},white,.092)
  for(let i=0;i<3;i++)panes(m,1.181+1.945*i,1.04,23.056,1.922,2.078,1,bronze,1,85)
  for(const s of [-1,1])panes(m,door+s*1.895,1.04,23.056,1.689,2.078,1,bronze,1,85)
  panes(m,door,2.301,23.049,2.068,.817,2,bronze)
  entrance(m,door,.035,23.101,2.068,2.307,bronze)
  for(const x of [14.624,16.422,20.064,24.219])panes(m,x,.955,23.051,1.031,1.579,1,bronze,2)
  entrance(m,-24.518,.054,28.363,1.085,2.286,bronze,false)
  for(const x of [-22.989,-20.493,-14.146])panes(m,x,.969,28.362,x<-22?1.151:1.877,1.481,1,bronze,1,85)
}
function shell(m,b){
  // Each jog of the footprint has a different roof line. The low wing
  // runs forward past the principal entrance on the Evans Lane side.
  for(const [x,z,w,d,h] of [[11.32,-2.676,30.69,51.15,5.81],[-12.25,5.878,16.45,34.16,5.789],
    [-23.57,20.39,6.212,15.66,4.325],[-15.3,25.62,10.43,5.22,4.346]]){
    m.box(x,-.061,z,w,h,d,sage,metal)
    m.box(x,h-.063,z,w+.138,.137,d+.026,0xe1dbc9,0,3)
  }
  front(m)
  for(const x of [-14.8,-.65,6.14,17.79])vent(m,x,5.885,12.54)
  m.place(shift(b,-26.677,20.39,-turn))
  courses(m,0,0,.016,15.658,3.057,clay,brick,2.42)
  apron(m,-7.986,7.974,.056,3.049,4.54,.612)
  entrance(m,-6.058,.034,.105,1.138,2.345,bronze,false)
  for(const u of [-4.336,-2.176,-.016,2.144,4.304,6.464])panes(m,u,1.046,.103,1.515,1.303,1,bronze,1,85)
  m.place(shift(b,-10.085,25.62,turn))
  courses(m,0,0,.018,5.22,3.038,clay,brick,2.42)
  apron(m,-2.661,2.604,.037,3.075,4.733,.187)
  for(const x of [-1.415,1.386]){
    m.box(x,.022,.081,.067,2.37,.063,bronze)
    m.box(x,2.342,.177,.181,.27,.191,iron)
    m.box(x,2.31,.222,.147,.044,.157,cream)
  }
  m.place(shift(b,-20.48,0,-turn))
  courses(m,.742,.015,.019,23.808,5.686,sage,metal,4.71)
  for(const u of [-7.847,-1.236,5.365])panel(m,u,.029,.076,4.17,3.856,58)
  m.place(shift(b,26.667,0,turn))
  courses(m,2.678,.013,.014,51.142,5.689,sage,metal,4.096)
  m.box(2.678,0,.085,51.142,.672,.143,0xc5b79e,concrete)
  m.box(-9.19,5.346,.714,27.48,.143,1.41,taupe,metal,metal,true)
  panes(m,-20.911,1.064,.118,1.939,1.337,3,cream)
  panel(m,-3.062,.034,.176,4.188,4.317,58)
  m.place(shift(b,11.32,-28.25,Math.PI))
  courses(m,0,0,.017,30.69,5.684,sage,metal,4.498)
  for(const x of [-9.66,1.37,9.67])panel(m,x,.026,.055,4.283,3.922,58)
  m.place(b)
}

const pylon=[6.71,42.69],rack=[-31.59,40.913]
function signs(m,b){
  // The sign beside the street faces passing traffic. The narrow dealer
  // placard hangs between the footing and the illuminated message panel.
  const sign=shift(b,...pylon,1.365)
  m.place(sign)
  m.box(0,-.038,0,1.207,.574,.931,0x998d7a,concrete)
  m.box(0,.528,0,.279,5.584,.329,bronze)
  m.box(.196,.532,0,.062,3.939,.165,steel)
  m.box(0,3.993,0,2.918,1.569,.535,black)
  m.box(0,5.582,0,3.253,2.128,.487,bronze,0,0,true)
  for(const a of [0,Math.PI]){
    m.place(shift(sign,0,0,a))
    board(m,0,2.788,.203,.795,1.31,dealer,steel,.075)
    m.sign(0,4.777,.281,2.771,1.403,equipment)
    board(m,0,6.979,.244,3.081,1.324,signFace,cream,.047)
    m.sign(0,5.994,.267,3.07,.672,ace)
  }
  const frame=shift(b,...rack,turn+.048)
  m.place(frame)
  m.box(0,-.059,0,.622,.24,.698,0xaa9e89,concrete)
  m.box(0,.098,0,.227,6.584,.204,bronze)
  for(const y of [4.594,5.657,6.633])m.box(0,y,0,3.39,.064,.099,bronze)
  m.box(1.671,4.594,0,.059,2.093,.087,bronze)
  for(const y of [4.791,5.087,5.393])m.box(.875,y,0,1.527,.025,.035,steel)
  m.box(.884,5.747,0,1.512,.856,.103,orange)
  for(const a of [0,Math.PI]){
    m.place(shift(frame,.884,0,a))
    m.sign(0,6.175,.058,1.497,.82,{text:'STIHL',paper:'#ec6126',font:bold})
  }
  m.place(b)
}

// Keep the two rails of the service gate drawn back off the loop road.
// The curbside row of mowers is on the inside of the Evans Lane fence.
const fences=[
  [-40.28,40.45,26.14,-.058,1.53],[-53.324,30.389,18.614,turn,1.53],
  [28.04,10.95,2.634,0,2.09],[45.87,10.95,16.484,0,2.09],
  [-8.294,25.098,3.502,0,1.512],[-6.539,24.129,1.928,turn,1.512]
]
const whiteMowers=[-47.65,-43.18,-41.413,-39.646,-37.879,-36.112,-34.345,-32.578]
const redMowers=[14.33,16.295,18.26,20.225,22.19]
const mowerRow=-29.051
function garden(m,b){
  for(const fence of fences)enclosure(m,b,...fence)
  board(m,-7.964,.898,25.176,1.677,.85,{text:'Big Green',sub:'EGG',paper:'#244134',font:'bold 1em Georgia'},iron,.044)
  for(const x of [38.777,40.218,41.659,43.1,44.541]){
    const h=x===40.218?1.817:1.435
    m.box(x,.016,9.812,1.324,.167,1.306,0xae8766,72)
    m.box(x,.18,9.812,1.29,h,1.275,x===40.218?0x5283ad:white,63)
    m.box(x,h+.181,9.812,1.019,.142,1.037,white)
    for(const z of [8.521,7.418])m.box(x,.023,z,1.341,h*.884,1.093,cream,4)
  }
}
function machines(m,b){
  for(const x of whiteMowers){
    const z=39.357+(x+40.28)*.058
    mower(m,b,x,z,-.108,orange)
    m.box(x+.066,.52,z-.599,.766,.533,.376,0xf3f0e7)
  }
  for(const z of redMowers)mower(m,b,mowerRow,z,-1.171,z===16.295?orange:red)
}

// Stagger the bags by course and vary the height of the stacks. Small
// folded ends form the light and shadow line between successive layers.
const bags=[
  [-1.534,23.947,0x448143,5],[-.396,23.947,white,5],[.742,23.947,0x6a4989,3],
  [1.88,23.947,0x376dad,4],[3.018,23.947,0x469cd2,4],[4.156,23.947,0xedb841,3],[5.294,23.947,0xdc9839,3],
  [-9.42,28.076,0x94ba98,4],[-9.42,29.174,0xc5b67a,2],[-8.295,28.076,0x4c9d9f,2],
  [-11.422,28.956,white,1],[-12.56,28.956,white,1],[-13.698,28.956,0xa8967e,2]
]
function mulch(m,x,z,tint,n){
  m.box(x,.022,z,1.119,.108,1.074,0x77563e,72)
  for(const dx of [-.415,.415])m.box(x+dx,.033,z+.53,.14,.074,.027,0x423428)
  for(let i=0;i<n;i++){
    const u=x+.031*Math.sin(i*5+x),y=.13+i*.13,v=z+.019*Math.cos(x*i+1)
    m.box(u,y,v,1.074,.116,.89,tint)
    for(const s of [-1,1]){
      const a=v+s*.445,b=a+s*.084,l=u-s*.537,r=u+s*.537
      m.face([l,y,a],[r,y,a],[r,y+.067,b],[l,y+.067,b],0,tint)
      m.face([l,y+.067,b],[r,y+.067,b],[r,y+.135,a],[l,y+.135,a],0,tint)
    }
    m.box(u+.25*(i%2?1:-1),y+.03,v+.523,.236,.043,.022,0xf3e7c9)
  }
}
function displays(m,b){
  for(const bag of bags)mulch(m,...bag)
  carts(m,8.223,23.785,2,red)
  for(const x of [7.042,12.525]){
    m.box(x,.019,24.138,.478,.775,.461,0x977b52,63)
    m.box(x,.791,24.138,.536,.106,.515,black)
    m.box(x,.593,24.376,.389,.163,.024,bronze)
  }
  for(const x of [6.55,13.03]){
    board(m,x,1.779,24.596,.372,.495,{text:'P',sub:'ACCESS',paper:'#306598',border:'#fff'},white,.04)
    for(const s of [-1,1]){
      m.box(x+.243*s,5.836,24.554,.323,.05,.135,iron)
      m.box(x+.376*s,5.756,24.647,.176,.177,.181,bronze)
      m.box(x+.376*s,5.744,24.72,.145,.076,.129,cream)
    }
  }
  for(const x of [1.02,2.965,4.91])m.box(x,1.788,23.123,.328,.348,.013,white)
  m.sign(7.845,1.624,23.125,1.206,.387,ace)
  board(m,9.368,1.845,23.204,.583,.222,{text:'OPEN',paper:'#aa2725'},black,.042)
  for(const x of [7.26,9.327,10.282,11.742])m.box(x,1.144,Math.abs(x-door)>1?23.119:23.167,.204,.223,.029,cream)
  m.box(-4.927,.024,23.767,1.153,1.858,.874,cream)
  m.box(-4.927,.157,24.215,1.058,1.591,.041,steel,5)
  board(m,-4.927,1.257,24.259,1.064,.652,{text:'PROPANE',sub:'EXCHANGE',paper:'#285080'},white,.037)
  for(const x of [-7.4,-4.4,-1.5,1.4,4.3,13.1,16,19,21.9,24.8])
    m.box(x,.017,26.571-x*.052,1.919,.119,.212,0xdaa858)
  for(const x of [-22,-19.1,-16.2,-13.2,-10.3])m.box(x,.014,29.985,1.91,.121,.185,0xd7a450)
  m.place(shift(b,26.667,0,turn))
  for(const x of [-18.648,-12.628,-6.608,1.222]){
    m.box(x,.026,1.195,.114,5.321,.133,cream)
    m.box(x,4.93,1.234,.432,.122,.25,bronze)
  }
  for(const x of [-5.666,-.592])m.box(x,.008,.461,.166,1.226,.162,bronze)
  for(const z of [6.301,8.046,9.791]){
    m.box(z,.004,.723,1.631,.766,1.086,iron,5)
    m.box(z,.77,.723,1.504,.262,.929,black,5)
  }
  m.place(b)
}

const store={
  x:-65.46,z:88.58,angle:2.75139,
  draw(m,b,near){
    m.place(b)
    if(near){
      machines(m,b)
      displays(m,b)
    }else{
      shell(m,b)
      signs(m,b)
      garden(m,b)
    }
  },
  plan({area,walk}){
    // The sixteen existing forecourt spaces and the shared parking row
    // beside the repair garage already carry their own markings.
    area(2.827,32.884,59.126,19.801,0,0x7b7876,surface.old,-.018)
    area(-39.911,21.607,26.747,37.36,0,0xada89a,surface.old,-.019)
    area(38.62,-13.12,24.771,46.98,0,0x9d9585,surface.old,-.016)
    walk(8.24,24.175,36.81,2.525)
    walk(-18.417,28.871,16.503,1.28)
    walk(-27.671,20.391,2.071,15.67)
    for(let i=0;i<6;i++)area(7.248,29.849+i*.802,2.873,.079,.407,0xede7dc,surface.paint,.008)
  },
  collide(solid){
    for(const x of piers)solid(x,23.78,.513,1.512)
    solid(...pylon,1.207,.931,1.365)
    solid(...rack,.698,.622)
    for(const [x,z,w,a] of fences)solid(x,z,w,.088,a)
    solid(41.659,8.863,7.041,3.224)
    for(const x of whiteMowers)solid(x,39.357+(x+40.28)*.058,1.49,1.557,-.108)
    for(const z of redMowers)solid(mowerRow,z,1.49,1.557,-1.171)
    for(const [x,z] of bags)solid(x,z,1.119,1.074)
    solid(8.107,23.785,1.304,.529)
    solid(-4.927,23.767,1.153,.874)
    for(const x of [7.042,12.525])solid(x,24.138,.52,.511)
    for(const z of [18.648,12.628,6.608,-1.222])solid(27.862,z,.133,.114)
    for(const z of [5.666,.592])solid(27.128,z,.162,.166)
    solid(27.39,-8.046,1.086,5.121)
  }
}

// The long white warehouse is seen through the service gate from the
// shared lot. The open end bay extends back to an internal partition.
const warehouse={
  x:-147.04,z:138.15,angle:.98103,rotation:turn,open:true,
  draw(m,b,near){
    m.place(b)
    if(near){
      for(const x of [-3.98,3.98])m.box(x,.012,30.865,.146,1.287,.132,red)
      for(const x of [-5.739,5.739]){
        for(let j=0;j<5;j++){
          m.box(x,.038+j*.322,26.018,1.879,.198,5.433,0xbd9867,72)
          for(const z of [24.188,27.848])m.box(x,.236+j*.322,z,1.584,.124,.109,0x76593f)
        }
      }
      return
    }
    m.box(0,-.061,-4.274,17.13,5.008,52.882,white,metal)
    m.box(0,-.041,26.437,17.119,.062,8.563,0x776e66,concrete,concrete)
    m.box(0,4.047,26.437,17.13,.9,8.563,white,metal,0,true)
    panel(m,0,0,22.189,16.816,4.2,metal,0x544d47)
    gable(m,0,0,17.293,61.598,5.132,1.297,0xc1bcb0,white,red,metal)
    for(const s of [-1,1]){
      m.box(s*8.441,.014,26.439,.248,4.112,8.562,white,metal)
      m.box(s*6.173,0,30.562,4.735,4.065,.331,white,metal)
      m.box(s*8.486,0,30.799,.148,5.243,.146,red)
      m.box(s*3.751,.014,30.769,.106,4.09,.108,steel)
      m.place(shift(b,s*8.565,0,s*turn))
      courses(m,0,.063,.025,61.43,4.91,white,metal,4.75)
      m.place(b)
    }
    m.box(0,4.022,30.773,7.599,.113,.145,steel)
    m.box(0,4.94,0,17.138,.209,61.435,white,metal)
  },
  collide(solid){
    solid(0,-4.274,17.13,52.882)
    for(const s of [-1,1]){
      solid(s*8.441,26.439,.248,8.562)
      solid(s*6.173,30.562,4.735,.331)
      solid(s*3.858,30.814,.381,.267)
      solid(s*5.739,26.018,1.879,5.433)
    }
  }
}
const shop={
  x:-34.79,z:98.44,angle:1.15661,rotation:turn,
  draw(m,b,near){
    if(near)return
    m.place(b)
    m.box(0,-.056,0,9.06,3.232,8.59,sand,metal)
    gable(m,0,0,9.359,8.969,3.149,.587,0xa9a196,sand,taupe,metal)
    panel(m,-2.332,.045,4.349,3.503,2.675,58)
    entrance(m,.774,.038,4.367,1.064,2.361,cream,false)
    m.box(.776,2.594,4.467,.365,.171,.231,bronze)
    m.box(3.102,.153,4.578,1.836,.601,.513,0x92765d,72)
  },
  collide(solid){solid(3.102,4.578,1.836,.513)}
}
export const stouts=[store,warehouse,shop]
