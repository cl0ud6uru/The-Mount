// 180 Landis Lane. +Z faces the public parking lot. The end gable
// and its four freestanding piers face North Bardstown Road (+X).
import {shift,turn,brick,metal,iron,steel,white,gable,panel,panes,courses,shrub,board,vent} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const clay=0x937158,sand=0xd7c8af,blue=0x537aa0,edge=0x234366,bronze=0x312d29,
  pier=15.11,columns=[-7.19,-2.36,2.36,7.19],flag=[24.93,.19]
const entry=-5.8,back=6.53,doorways=[[entry,1],[back,-1]]
const bushes=[-13.83,-11.97,-1.52,5.78,7.87,9.34]

function letters(c,w,h){
  for(const [t,y,width] of [['Mt. Washington',.27,.965],['Police Dept.',.746,.721]]){
    type(c,t,w*.509,h*(y+.047),w*width,h*.46,'#40362f','900 1em Georgia')
    type(c,t,w*.5,h*y,w*width,h*.46,'#123872','900 1em Georgia')
  }
}
function decal(c,w,h){
  type(c,'CITY OF MT. WASHINGTON',w*.5,h*.09,w*.98,h*.136)
  type(c,'DIVISION OF POLICE',w*.5,h*.907,w*.92,h*.136)
  c.save();c.translate(w/2,h/2);c.scale(h,h)
  c.fillStyle='#233b58';c.strokeStyle='#f8f1db';c.lineWidth=.03
  c.beginPath();c.arc(0,0,.285,0,Math.PI*2);c.fill();c.stroke()
  type(c,'POLICE',0,-.082,.39,.116)
  c.beginPath()
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?.05:.121
    c.lineTo(r*Math.sin(a),.084-r*Math.cos(a))
  }
  c.fillStyle='#f8f1db';c.fill();c.restore()
}
function reserved(c,w,h){
  c.fillStyle='#f7f5ed';c.fillRect(0,0,w,h)
  c.fillStyle='#225688';c.fillRect(w*.05,h*.044,w*.9,h*.675)
  c.save();c.scale(w,h*.72);c.lineWidth=.066;c.strokeStyle=c.fillStyle='white'
  c.beginPath();c.arc(.394,.217,.079,0,Math.PI*2);c.fill()
  c.beginPath();c.arc(.407,.616,.243,.093,4.166);c.stroke()
  c.beginPath();c.moveTo(.394,.307);c.lineTo(.446,.532);c.lineTo(.664,.532)
  c.lineTo(.773,.757);c.lineTo(.853,.721);c.stroke();c.restore()
  type(c,'RESERVED',w*.5,h*.851,w*.86,h*.158,'#225688')
}
function windowBay(m,x,z){
  panes(m,x,.683,z,.875,1.626,1,bronze)
  m.box(x,.603,z+.049,.962,.077,.202,0xbbab94)
}
function doubleDoor(m,z){
  panes(m,0,.064,z,1.868,2.263,2,bronze)
  for(const s of [-1,1]){
    m.box(.46*s,.105,z+.062,.869,.158,.036,bronze)
    m.box(.097*s,.923,z+.114,.045,.312,.06,steel)
  }
  m.sign(-.453,1.495,z+.077,.704,.622,decal)
  m.box(0,.074,z+.503,1.628,.021,.777,iron)
}

// The opposite gable faces the parking aisle. All three overhead doors
// stay closed on the existing solid wall.
function garageEnd(m,b,near){
  m.place(shift(b,-15.27,0,-turn))
  if(!near){
    courses(m,0,.012,0,16.235,3.316,clay)
    m.face([-8.135,3.368,.274],[8.135,3.368,.274],[0,6.827,.274],null,0,0x7c5e48)
    const {rod}=sculpture(m,0,0)
    rod([0,5.89,.271],[0,5.89,.342],.285,.285,0xd8c8ac,12)
  }
  for(const x of [-5.25,0,5.25]){
    if(!near){
      panel(m,x,.015,.018,3.23,2.737,0,0x202124)
      panel(m,x,.055,.035,3.112,2.641,58,0x404d5f)
      for(const s of [-1,1])m.box(x+s*1.652,.012,.059,.098,2.732,.138,white)
      m.box(x,2.744,.059,3.402,.107,.138,white,0,0,true)
    }else{
      panel(m,x,1.044,.049,3.112,.31,0,0x444d57)
      for(const y of [.562,1.016,1.358,1.82,2.267])
        panel(m,x,y,.057,3.112,.026,0,0x222831)
      m.box(x,.014,.08,3.21,.071,.142,iron)
    }
  }
}

// The long eave runs over the open covered walk. The blue standing
// seams follow both roof pitches down from the continuous ridge cap.
function shell(m,b,near){
  garageEnd(m,b,near)
  m.place(b)
  if(!near){
    m.box(-1.01,-.041,0,28.5,3.471,16.24,clay,brick)
    m.box(0,3.318,0,31.027,.141,16.591,sand,0,0,true)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,16.77,31.36,3.408,3.419,blue,sand,edge,0,metal)
    m.box(0,6.936,0,.216,.085,31.407,edge)
    m.sign(0,4.301,15.54,4.443,1.291,letters)
    const {rod}=sculpture(m,0,0)
    rod([0,5.925,15.51],[0,5.925,15.592],.313,.313,0xe9dcc3,16)
    rod([0,5.925,15.59],[0,5.925,15.603],.251,.25,0xc8b69a,16)
    courses(m,0,.008,13.257,16.232,3.308,clay)
    for(const u of [-4.92,4.92])windowBay(m,u,13.304)
    doubleDoor(m,13.31)
    for(const u of columns){
      m.box(u,.017,pier,.698,3.322,.712,clay,brick)
      m.box(u,3.197,pier,.737,.127,.759,0xad9277)
    }
    m.place(b)
    for(const z of [-8.36,8.36])m.box(0,3.329,z,31.389,.179,.128,edge)
    for(const z of [-7.12,-2.46,2.46,7.12])shrub(m,16.629,z,1.103,2.337)
    return
  }
  for(let i=-42;i<=42;i++){
    const x=.367*i
    for(const s of [-1,1]){
      const z=8.365*s
      m.face([x-.014*s,3.56,z],[x+.014*s,3.56,z],
        [x+.014*s,6.973,0],[x-.014*s,6.973,0],0,0x3e6385)
    }
  }
  for(const u of [-5.32,0,5.32])m.box(14.113,3.268,u,.352,.057,.343,0xf6ecd5)
  for(const x of [-4.472,-1.554,3.433,4.083]){
    const z=x>0?-2.074:-1.176
    m.box(x,6.957+.407*z,z,.125,.34,.13,steel)
    m.box(x,7.284+.407*z,z,.192,.077,.187,0xb5b5b5)
  }
}

function side(m,b,x,s,near){
  const f=shift(b,x,8.12*s,s<0?Math.PI:0)
  m.place(f)
  if(!near){
    courses(m,(-1.01-x)*s,.008,.015,28.49,3.305,clay)
    if(s>0){
      for(const u of [.77,4.49,8.02,11.546])windowBay(m,u-x,.079)
      m.box(-8.472-x,.055,.047,.995,2.269,.086,bronze)
      m.box(-8.842-x,1.062,.101,.087,.059,.062,steel)
      doubleDoor(m,.082)
    }else{
      for(const u of [8.759,11.429])windowBay(m,x-u,.079)
      panes(m,0,.048,.085,1.123,2.268,1,bronze)
    }
    gable(m,0,1.001,3.024,2.177,2.427,.671,blue,sand,edge,0,metal)
    m.box(0,2.372,1.066,2.771,.079,1.974,sand,0,0,true)
    for(const u of [-1.044,1.044])m.box(u,.034,1.854,.139,2.362,.146,white)
  }else{
    for(const u of s>0?[-14.944,-2.798,5.593]:[-12.043,.871,13.036]){
      const t=(u-x)*s
      m.box(t,.159,.096,.128,3.202,.163,edge)
      m.box(t,.11,.192,.128,.144,.318,edge)
      m.box(t,3.167,.189,.128,.165,.313,edge)
    }
    m.box(0,2.343,1.037,.274,.073,.295,0xffefcf)
    if(s>0)for(const u of [-12.305,-3.825]){
      m.box(u-x,2.917,.14,.268,.226,.271,iron)
      m.box(u-x,2.911,.211,.225,.132,.138,0xf7efd8)
    }
  }
  m.place(b)
}
function mast(m,b){
  m.place(shift(b,...flag,turn*.5))
  const {rod,round}=sculpture(m,0,0)
  rod([0,.013,0],[0,10.49,0],.09,.042,0xc2c1ba,8)
  round(0,10.514,0,.078,.078,.078,0xdbba83)
  for(const [y,skin,color] of [[10.274,75,white],[8.682,0,edge]]){
    const a=[.042,y-1.417,0],c=[1.381,y-.893,.334],
      d=[.042,y,0],p=[1.114,y-2.462,.513]
    m.face(a,p,c,d,skin,color);m.face(p,a,d,c,skin,color)
  }
  m.place(b)
}
const signX=7.148,signZ=9.129,binX=-20.84,binZ=-22.55
function station(m,b,near){
  shell(m,b,near)
  for(const [x,s] of doorways)side(m,b,x,s,near)
  if(!near){
    mast(m,b)
    for(const x of bushes)shrub(m,x,8.947,.641,.729)
    for(let i=0;i<6;i++)shrub(m,3.24-1.405*i,-9.113,.912,1.835)
    vent(m,8.823,.022,-9.036,1.134,.976,1.154)
    m.box(signX,0,signZ,.052,1.647,.049,steel)
    board(m,signX,1.433,signZ+.044,.346,.495,reserved,white,.05)
    // Low tan enclosure at the far edge of the service apron.
    for(const s of [-1,1])m.box(binX+s*1.83,-.026,binZ,.139,1.827,3.808,0xb29d81)
    m.box(binX,-.026,binZ-1.84,3.558,1.827,.136,0xaa9579)
    m.box(binX,.082,binZ,2.49,1.35,1.75,0x504d47)
    m.box(binX,1.416,binZ,2.57,.092,1.852,0x333332)
    for(const s of [-1,1])m.box(binX+s*.903,.014,binZ+1.862,1.759,1.669,.081,0xab9579)
  }else{
    for(const x of [-14.611,-11.762]){
      m.box(x,0,9.529,.046,1.826,.045,steel)
      board(m,x,1.596,9.578,.336,.464,{text:'PARKING',paper:'#eeeee9',ink:'#314d59'},steel,.056)
    }
    m.box(-2.778,.008,10.687,1.878,.126,.198,0xe7a544)
    for(const x of [-7.64,-4.18])m.box(x,.008,10.548,1.578,.112,.186,0xdfcd92)
    for(const z of [-6.32,-4.19,-1.069,1.069,4.19,6.32])
      m.box(-16.17,.005,z,.169,.118,1.855,0xbeb4a5)
    for(const x of [-1.771,0,1.771])m.box(binX+x,.012,binZ+1.904,.062,1.776,.067,iron)
    for(const z of [-19.161,-16.187,-13.213])
      m.box(-7.164,.003,z,.144,.129,1.883,0xb7aa92)
  }
}

export const policeStation=[{
  x:-689.37,z:-1478.85,angle:-.6782,open:true,draw:station,
  collide(solid,post){
    solid(-1.01,0,28.5,16.24)
    for(const z of columns)solid(pier,z,.712,.698)
    for(const z of [-7.12,-2.46,2.46,7.12])post(16.629,z,.893)
    for(const [x,s] of doorways)for(const u of [-1.044,1.044])solid(x+u,s*9.974,.139,.146)
    for(const x of [-14.611,-11.762])post(x,9.529,.044)
    post(signX,signZ,.047)
    post(...flag,.091)
    solid(8.823,-9.036,1.265,1.106)
    solid(-.273,-9.113,8.558,1.486)
    solid(binX,binZ,3.799,3.816)
  },
  plan({area,walk,row,tree}){
    // The pale apron wraps the garage. Striping continues past the
    // garage towards the back, leaving the Landis Lane access clear.
    // Adjoining slabs cover the generic service lanes below the parking lot.
    area(-.584,19.767,29.232,20.626,0,0xada79d,surface.stone,-.002)
    area(-22.445,4.67,14.49,50.82,0,0xada79d,surface.stone,-.002)
    area(-26.683,36.455,6.145,12.85,-.014,0xa69f93,surface.stone,-.003)
    area(-11.024,-14.427,8.352,12.626,0,0xada79d,surface.stone,-.002)
    area(binX,binZ,4.009,3.976,0,0xaaa69b,surface.stone,-.005)
    row(-26.962,-7.208,9,turn,[],2.975)
    row(-9.536,-16.187,3,turn,[],2.974)
    area(-22.239,-1.772,.14,26.779,.539,0xdcd6c5,surface.paint,.004)
    walk(-1.01,9.757,28.559,1.063)
    walk(entry,9.188,3.237,2.227)
    walk(back,-9.283,3.342,2.462)
    walk(.561,-11.013,14.808,1.189)
    walk(14.639,0,2.851,16.297)
    walk(14.638,9.452,1.286,2.646)
    walk(16.927,11.615,5.855,1.706)
    walk(19.012,4.927,1.685,11.674)
    walk(17.114,-.068,2.115,1.684)
    area(-1.002,8.656,28.543,1.1,0,0x705441,surface.old,.011)
    area(16.636,0,1.697,16.297,0,0x674836,surface.old,.01)
    // Keep the measured space at (-17.7,27.2) in the outer row.
    row(-2.8,13.103,11,0,[1,3,6,7],3,10)
    row(-1.304,27.21,10,0,[],3)
    tree(16.465,8.99,6.112)
    tree(29.893,-5.451,5.471)
  }
}]
