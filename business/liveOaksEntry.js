// The three buildings at the Black Oak entrance are absent from the roof
// survey. Local +Z follows Black Oak away from Landis. The low front steps
// and the long ramp reach different doors on the gray building.
import {shift,turn,white,iron,steel,metal,panes,panel,gable,rail,shrub} from './kit.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'
import {type} from './lettering.js'
import {blackOakMail} from './blackOakMail.js'

const angle=-.8153,roof=0x635e59,skirt=0xe2e2db,gray=0x9ea4aa,tan=0xceb799
const wood=0x9c8266,deck=0x86715a,cream=0xece8dc,black=0x292b2c,siding=16
const grass=0x808450,asphalt=0x817e78
const footprint=(w,d,height)=>({type:'house',w,d,height,roofColor:roof})

function shell(m,b,w,d,y,wall,near){
  m.place(b)
  if(!near){
    m.box(0,-.045,0,w-.08,y+.047,d-.08,skirt,63)
    m.box(0,y,0,w,2.57,d,wall,siding)
    m.box(0,y-.046,0,w+.028,.071,d+.028,cream)
    for(const s of [-1,1])for(const t of [-1,1])
      m.box(s*(w/2-.024),y,t*(d/2-.024),.095,2.57,.095,cream)
    return
  }
  // Ribbed vinyl skirting and small louvered crawl-space vents.
  for(const s of [-1,1]){
    m.place(shift(b,0,s*(d/2-.04),s>0?0:Math.PI))
    for(let x=-w/2+.18;x<w/2-.1;x+=.31)m.box(x,.047,.004,.014,y-.1,.019,0xbdbdb9)
    panel(m,-w*.332,.18,.018,.406,.163,5,steel)
    m.place(shift(b,s*(w/2-.04),0,s*turn))
    for(let x=-d/2+.18;x<d/2-.1;x+=.31)m.box(x,.047,.004,.014,y-.1,.019,0xbdbdb9)
  }
  m.place(b)
}

function sash(m,x,y,n=1,w=1.056){
  panes(m,x,y,.023,w,1.664,n,white,2)
}
function door(m,x,y,glass=false){
  m.box(x,y,.045,1.095,2.178,.133,cream)
  m.box(x,y+.034,.118,.959,2.067,.033,glass?0x615348:skirt,glass?0:68)
  if(glass)panel(m,x,y+.849,.141,.773,1.117,81)
  m.box(x+.398,y+.949,.173,.066,.108,.079,steel)
  m.box(x-.766,y+1.916,.096,.168,.23,.181,iron)
  m.box(x-.766,y+1.94,.196,.105,.159,.034,0xfff6ce)
}

// Each flight starts at its landing and descends toward local +Z.
function steps(m,b,x,z,a,y,n,w,trim,near){
  m.place(shift(b,x,z,a))
  const run=n*.29
  if(!near){
    for(let i=0;i<n;i++)m.box(0,.018,(i+.5)*.29,w,y*(n-i)/(n+1),.291,deck,0,72)
  }else{
    const {rod}=sculpture(m,0,0)
    for(const side of [-1,1]){
      const u=side*(w/2-.041)
      for(let i=0;i<=n*2;i++){
        const r=i/(2*n),p=i===0||i===n*2?.083:.032
        m.box(u,y*(1-r),r*run,p,.923,p,trim)
      }
      rod([u,y+.925,0],[u,.925,run],.061,.061,trim,4)
      rod([u,y+.069,0],[u,.069,run],.05,.05,trim,4)
    }
  }
  m.place(b)
}

function ramp(m,b,near){
  const left=-3.946,right=-2.456,start=-9.45,end=.41
  const y=t=>.054+.966*t,z=t=>start+(end-start)*t
  const p=(x,t,h=0)=>[x,y(t)+h,z(t)]
  if(!near){
    m.face(p(left,0),p(left,1),p(right,1),p(right,0),72,wood)
    m.face([left,.015,start],[left,.015,end],p(left,1),p(left,0),63,skirt)
    m.box(-3.197,-.01,1.248,1.536,1.03,1.676,skirt,63,72)
    return
  }
  const {rod}=sculpture(m,0,0)
  for(const x of [left,right]){
    for(let i=0;i<=60;i++){
      const t=i/60,w=i%10?.03:.09
      m.box(x,y(t)-.038,z(t),w,.959,w,wood)
    }
    for(const h of [.06,.917])rod(p(x,0,h),p(x,1,h),.054,.054,deck,4)
  }
  m.place(shift(b,left,1.248,-turn))
  rail(m,0,1.02,0,1.676,.944,wood)
  m.place(b)
  rail(m,-3.2,1.02,2.072,1.51,.944,wood)
}

// White roadside board on two short masonry piers. The smaller text in
// the blue footer is indistinct in the September 2024 view.
function liveOaks(c,w,h){
  c.fillStyle='#f6f4ed';c.fillRect(0,0,w,h)
  c.fillStyle='#456699';c.fillRect(w*.04,h*.682,w*.92,h*.24)
  type(c,'Live Oaks',w*.5,h*.424,w*.832,h*.282,'#28365a','bold 1em Georgia')
  c.fillStyle='#adb7ce'
  for(const v of [.766,.832])c.fillRect(w*.225,h*v,w*.55,.023*h)
  c.fillStyle='#808b63'
  for(const s of [-1,1]){
    c.beginPath();c.ellipse(w*(.5+s*.032),h*.128,.035*w,.036*h,-s*.45,0,Math.PI*2);c.fill()
  }
}
const sign=[-3.32,-13.55,-2.35]
function marker(m,b){
  m.place(shift(b,...sign))
  for(const s of [-1,1]){
    const x=s*1.277
    m.box(x,.013,0,.466,.372,.467,0xb6ad9d,4)
    m.box(x,.378,0,.494,.064,.5,cream)
    m.box(x,.411,0,.149,1.513,.156,white)
  }
  m.box(0,.55,0,2.451,1.269,.122,white,0,0,true)
  m.sign(0,1.183,.07,2.404,1.209,liveOaks)
  m.place(b)
}

const seatX=-8.66,seatZ=-9.67
function shelter(m,b,near){
  const base=shift(b,seatX,seatZ,Math.PI)
  m.place(base)
  if(!near){
    for(const s of [-1,1]){
      for(const x of [-1.754,1.754])m.box(x,.026,s*.737,.077,2.177,.079,black)
      m.box(0,2.121,s*.737,3.73,.114,.102,black)
      m.box(1.754*s,1.03,0,.058,.062,1.49,black)
    }
    m.box(0,1.033,-.737,3.49,.056,.065,black)
    m.box(0,.445,-.27,2.869,.076,.482,black)
    m.box(0,.688,-.515,2.869,.257,.055,black)
    for(const x of [-1.18,0,1.18])m.box(x,.038,-.414,.076,.824,.072,black)
    m.place(shift(base,0,0,turn))
    gable(m,0,0,1.89,3.954,2.18,.384,0x545454,iron,black,metal,metal)
  }else{
    for(const s of [-1,1]){
      m.box(1.75*s,.058,0,.047,2.063,.047,black)
      m.box(1.75*s,.262,0,.057,.054,1.49,black)
      m.box(.589*s,.06,-.737,.046,2.088,.051,black)
      const {rod}=sculpture(m,0,0)
      for(let i=-7;i<=7;i++)
        rod([i*.267,2.327,.946*s],[i*.267,2.705,0],.023,.023,iron,4)
    }
    for(let i=-2;i<=2;i++)m.box(0,.521,-.27+i*.09,2.875,.016,.019,iron)
  }
  m.place(b)
}

const entrance={
  x:-1076.03,z:-1708.63,angle,newFootprint:footprint(4.84,13.2,4.35),
  draw(m,b,near){
    shell(m,b,4.84,13.2,1.02,gray,near)
    if(!near){
      gable(m,0,-.811,5.262,15.323,3.56,.64,roof,gray,white,siding)
      m.box(0,.03,-7.435,4.844,.99,1.67,skirt,63,72)
      m.box(0,3.461,-7.435,4.991,.121,1.745,cream,0,0,true)
      for(const x of [-2.331,-1.312,.012,2.331])m.box(x,1.015,-8.192,.116,2.479,.117,white)
      m.place(shift(b,0,-6.6,Math.PI))
      door(m,.59,1.02,true);sash(m,-1.178,1.385)
      m.place(shift(b,-2.42,0,-turn))
      sash(m,-4.153,1.454);sash(m,-1.286,1.454)
      door(m,1.262,1.02)
      m.place(shift(b,2.42,0,turn))
      for(const x of [-4.21,.618,4.149])sash(m,x,1.454)
      m.place(b)
      marker(m,b)
    }else{
      rail(m,1.162,1.02,-8.194,2.296,.922,white)
      rail(m,-1.84,1.02,-8.194,.991,.922,white)
      for(const s of [-1,1]){
        m.place(shift(b,s*2.336,-7.421,s*turn))
        rail(m,0,1.02,0,1.58,.922,white)
      }
      m.place(b)
      m.box(-2.95,.015,4.097,1.038,.894,1.029,0x666661,5,6)
      shrub(m,-3.246,3.484,.706,2.34)
      shrub(m,2.629,-8.011,.824,1.824)
    }
    steps(m,b,-.65,-8.27,Math.PI,1.02,6,1.294,white,near)
    ramp(m,b,near)
    shelter(m,b,near)
  },
  collide(solid){
    solid(0,-7.435,4.844,1.67)
    solid(-.65,-9.14,1.294,1.74)
    solid(-3.197,-3.682,1.536,11.536)
    solid(-2.95,4.097,1.038,1.029)
    solid(sign[0],sign[1],3.022,.49,sign[2])
    for(const s of [-1,1])solid(seatX+1.754*s,seatZ,.085,1.549)
    solid(seatX,seatZ+.74,3.535,.089)
    solid(seatX,seatZ+.279,2.869,.524)
  },
  plan({area,row,walk}){
    area(-4.54,-3.55,21.57,25.066,0,grass,surface.grass,-.016)
    // The bays blend into the road with no painted dividing lines.
    row(-12.23,-5.82,1,turn,[0])
    area(-12.07,-.751,6.86,18.69,0,asphalt,surface.old,.009)
    walk(-8.813,-11.318,12.972,1.293)
    walk(-1.78,-10.855,4.037,1.801)
    walk(-3.199,-9.736,1.581,.746)
    walk(seatX,seatZ,4.281,2.173)
  }
}

function porch(m,b,x,z,w,h,near,side=1){
  if(!near){
    m.box(x,h-.144,z,w,.144,1.742,wood,0,72)
    for(const s of [-1,1])for(const t of [-1,1])m.box(x+s*(w/2-.09),0,z+t*.785,.135,h,.139,deck)
  }else{
    rail(m,x,h,z-.85,w,.943,wood,.141)
    m.place(shift(b,x-side*w/2,z,-side*turn))
    rail(m,0,h,0,1.713,.943,wood,.141)
    m.place(b)
  }
  steps(m,b,x+side*w/2,z,side*turn,h,5,1.264,wood,near)
}

// Opposite the shelter the broad tan home has a shallow cross gable and
// a projecting timber landing. Its steps descend toward Black Oak Drive.
const opposite={
  x:-1100.53,z:-1735.01,angle,newFootprint:footprint(15.9,7.7,4.53),
  draw(m,b,near){
    shell(m,b,15.9,7.7,.864,tan,near)
    if(!near){
      m.place(shift(b,0,0,turn))
      gable(m,0,0,8.147,16.407,3.398,.981,roof,tan,white,siding)
      sash(m,-1.163,1.314)
      m.place(b)
      gable(m,-.336,-2.304,6.18,3.918,3.402,.869,roof,tan,white,siding)
      m.place(shift(b,0,-3.85,Math.PI))
      sash(m,-4.236,1.27);sash(m,1.712,1.27,2,2.306)
      sash(m,4.047,1.587,1,.841);sash(m,6.261,1.27,2,2.153)
      door(m,-.858,.864,true)
      m.place(shift(b,0,3.85))
      for(const x of [-5.634,-.536,4.896])sash(m,x,1.3)
    }
    m.place(b)
    porch(m,b,.667,-4.72,3.29,.864,near)
  },
  collide(solid){
    solid(.667,-4.72,3.29,1.742)
    solid(3.037,-4.72,1.45,1.264)
  },
  plan({area,row,tree}){
    area(.339,.323,26.942,24.6,0,grass,surface.grass,-.015)
    row(10.779,-6.314,1,-turn,[0])
    area(10.958,-3.234,6.211,9.864,0,asphalt,surface.old,.009)
    area(5.879,-4.72,4.277,1.251,0,0xb5ab9c,surface.stone,.005)
    tree(-8.934,5.653,8.864)
  }
}

// The narrower home beyond the ramp presents a blank end to the drive.
const adjoining={
  x:-1085.24,z:-1702.22,angle,newFootprint:footprint(12.6,4,4.13),
  draw(m,b,near){
    shell(m,b,12.6,4,.817,0xd5c6af,near)
    if(!near){
      m.place(shift(b,0,0,turn))
      gable(m,0,0,4.42,13.07,3.358,.611,roof,0xd5c6af,white,siding)
      m.place(shift(b,0,-2,Math.PI))
      for(const x of [-4.517,3.659]){
        sash(m,x,1.217)
        for(const s of [-1,1])m.box(x+.711*s,1.21,.049,.317,1.686,.071,0x854c4c,5)
      }
      door(m,-.67,.817)
      m.place(shift(b,0,2))
      sash(m,-2.879,1.24);sash(m,2.359,1.24)
      m.place(b)
    }else shrub(m,2.478,-2.927,.764,3.353)
    porch(m,b,.743,-2.87,1.938,.817,near,-1)
  },
  collide(solid){
    solid(.743,-2.87,1.938,1.742)
    solid(-.951,-2.87,1.45,1.264)
  },
  plan({area}){
    area(-1.963,.053,18.122,4.943,0,grass,surface.grass,-.018)
    area(-10.489,.047,6.943,5.349,0,asphalt,surface.old,.008)
  }
}

// The September view from the bend shows lawn and a short run of white
// fence in place of the older house and shed outlines. Keep the through
// view to the field clear from the road.
const field={
  x:-1141.66,z:-1658.08,angle:-2.11374,cleared:true,open:true,
  draw(m,b,near){
    m.place(b)
    for(let i=0;i<=6;i++)m.box(-4.8,-.05,-10-i*2.5,.126,1.37,.126,white)
    for(const y of [.38,.72,1.06])m.box(-4.8,y,-17.5,.07,.119,15,white)
    if(near)for(const [x,z,r,h] of [[-12,-2,2,1.7],[-8,-5,2.3,2.4],[9,-7,1.7,1.6],[11,-6,1.6,1.3]])
      shrub(m,x,z,r,h)
  },
  plan({area,tree}){
    area(-.2,-6.2,34,25,-.18,grass,surface.grass,-.017)
    tree(-16.3,-.8,8.1)
    tree(-7.4,-3.9,6,1)
    tree(11,-7.2,4.7)
  },
  collide(solid){solid(-4.8,-17.5,.13,15.13)}
}
const formerShed={x:-1132.52,z:-1671.6,angle:-2.67175,cleared:true,open:true,draw(){}}

export const liveOaksEntry=[entrance,opposite,adjoining,field,formerShed,blackOakMail]
