// The one survey polygon wraps around the end of the old block building.
// Its numbered brick entrances face Bardstown (+X); the decks face East (+Z).
import {shift,turn,white,black,iron,steel,metal,concrete,stone,shingle,gable,
  panes,panel,courses,shrub} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const deck=0x625148,plank=0x917766,rail=0x52453e,doorGreen=0x274548,
  trim=0xeee9db,siding=0xa89a96,redRoof=0x8e6155,block=0xbcb49f,cream=0xdfdac7

function window(m,x,y,z,w,h,cols,lower,near){
  if(!near){
    panes(m,x,y,z,w,h,cols,trim,1)
    m.box(x,y-.047,z+.057,w+.08,.079,.156,cream)
    return
  }
  if(lower>0){
    const start=y+h*(1-lower)+.067
    for(let j=0;j<cols;j++){
      const u=x+(j+.5-cols/2)*(w-.064)/cols,W=(w-.064)/cols-.064
      panel(m,u,start,z+.064,W,h*lower-.132,0,0xbfc0b6)
      for(let k=.045;k<h*lower-.132;k+=.079)
        panel(m,u,start+k,z+.071,W,.011,0,0x919586)
    }
  }
  if(w<1.529||lower<.98)m.box(x,y+h*.482,z+.076,w-.054,.035,.046,trim)
}
function doorway(m,x,y,z,color,kind){
  m.box(x,y,z,1.048,2.151,.088,trim)
  m.box(x,y+.016,z+.058,.906,2.024,.065,color)
  if(kind==='lights'){
    panel(m,x,y+.724,z+.096,.696,1.162,81,0xc3d8ca)
    for(const u of [-.115,.115])m.box(x+u,y+.724,z+.101,.023,1.162,.023,color)
    for(let i=1;i<4;i++)m.box(x,y+.714+i*.291,z+.101,.696,.025,.023,color)
  }else if(kind==='screen'){
    m.box(x,y+.185,z+.096,.717,1.709,.034,0xb9bcb6)
    for(let i=1;i<23;i++)m.box(x,y+.186+i*.073,z+.116,.709,.008,.013,0x99998f)
  }else{
    for(const u of [-.198,.198])for(const [v,h] of [[.181,.564],[.941,.653],[1.674,.221]])
      m.box(x+u,y+v,z+.098,.332,h,.029,0x504039)
  }
  m.box(x+.357,y+.935,z+.146,.054,.077,.093,steel)
}
function sconce(m,x,y,z){
  m.box(x,y,z,.143,.273,.127,black)
  m.box(x,y+.046,z+.067,.092,.177,.102,0xe6d8ad)
  m.box(x,y+.218,z+.032,.174,.074,.174,iron)
}
function stair(m,x,z,w,h,n,paint=deck){
  const run=n*.243,{rod}=sculpture(m,x,z)
  for(let i=0;i<n;i++)m.box(x+.243*(i+.5),h*(1-i/n)-.067,z,.249,.067,w,paint,0,0,true)
  for(const s of [-1,1]){
    const v=s*(w*.5-.052)
    rod([0,h-.131,v],[run,.012,v],.079,.079,paint,4)
    rod([0,h+.884,v],[run,.939,v],.054,.054,paint,4)
    for(let i=0;i<=n;i+=n>10?2:3){
      const t=i/n
      m.box(x+run*t,h*(1-t)-.03,z+v,.068,.968,.068,paint)
    }
  }
}
const landings=[
  {x:-10.444,w:3.973,h:1.689,n:9},
  {x:5.173,w:4.381,h:1.131,n:6}
]
function landing(m,{x,w,h,n},near){
  if(!near){
    m.box(x,.009,3.093,w,h-.016,1.927,plank,72,72)
    for(const a of [-.489,0,.489])m.box(x+w*a,h-.043,4.022,.101,.974,.099,rail)
    for(const y of [.367,.846]){
      m.box(x,h+y,4.042,w,.092,.107,rail)
      m.box(x-w*.488,h+y,3.076,.107,.092,1.997,rail)
    }
    stair(m,x+w/2,3.378,1.304,h,n)
  }else{
    for(let y=.088;y<h;y+=.163)m.box(x,y,4.074,w,.148,.066,y%.32<.165?deck:0x706052)
    m.box(x,h-.046,3.082,w+.098,.065,2.054,rail,0,72)
  }
}

function endWall(m,b,near){
  m.place(shift(b,18.743,0,-turn))
  if(!near){
    // Stair to the upper end door between the two roof heights.
    doorway(m,2.258,3.227,.082,doorGreen,'plain')
    m.box(2.258,4.671,.183,.582,.538,.039,0xbec6bb)
    m.box(2.725,3.108,.698,2.325,.129,1.221,rail,0,0,true)
    stair(m,3.88,.719,1.118,3.231,16,rail)
    for(const u of [1.706,3.784])m.box(u,.012,1.241,.098,4.153,.098,rail)
    m.box(2.708,4.046,1.232,2.254,.091,.084,rail)
    for(const x of [-.293,4.362])panes(m,x,4.138,.089,.961,.697,1,trim,2)
  }
  m.place(b)
}

function garage(m,b,near){
  if(!near){
    // The low clapboard wing and the garage tucked under the higher deck.
    m.box(-25.832,-.014,-2.789,17.393,2.715,9.757,0xe1e0d4,16)
    m.box(-25.832,-.025,-2.789,17.446,.384,9.813,0xa4a093,concrete)
    m.place(shift(b,-25.832,-2.789,turn))
    gable(m,0,0,10.181,17.721,2.669,.863,redRoof,white,cream,16,metal)
    m.place(b)
    m.box(-14.469,.012,2.151,2.957,1.917,.108,0x676255)
    m.box(-14.469,.024,2.238,2.782,1.796,.078,0xe5e2d7,58)
    m.box(-14.471,1.947,2.784,3.812,.086,1.505,deck,0,72,true)
    for(const x of [-16.241,-12.727]){
      m.box(x,.017,4.44,.163,.467,4.569,0xa39a89,concrete)
      m.box(x,.466,4.44,.183,.078,4.57,0xc3bbaa)
      m.box(x,.361,3.297,.087,1.622,.081,steel)
    }
  }else{
    m.box(-14.466,1.455,2.296,.093,.04,.034,black)
    m.box(-16.757,1.628,2.218,.274,.378,.139,steel)
    m.box(-16.757,.018,2.157,.053,2.201,.069,steel)
    m.box(-17.203,.139,2.149,.084,2.61,.083,trim)
    m.box(-17.258,.118,2.338,.084,.098,.441,trim)
    shrub(m,-17.765,2.421,.488,.635)
  }
}

function eastWall(m,b,near){
  m.place(b)
  if(!near){
    m.box(-3.16,-.043,-2.795,27.983,4.279,9.766,block,stone)
    m.box(15.208,-.034,-2.813,8.926,3.688,9.751,block,stone)
    // Painted concrete block with a lower metal roof at the north end.
    courses(m,-3.154,.011,2.107,27.943,4.176,block,stone,1.637)
    courses(m,14.793,.011,2.089,7.913,3.625,block,stone,1.632)
    for(const x of [-12.792,-7.643,-3.269,1.377])
      m.box(x,.031,2.222,.399,4.099,.223,0xb1ab98,stone)
    for(const [x,w,h,r] of [[-3.16,28.255,4.178,1.284],[15.192,9.258,3.597,1.226]]){
      m.place(shift(b,x,-2.786,turn))
      gable(m,0,0,10.387,w,h,r,redRoof,block,cream,16,metal)
      m.place(b)
      m.box(x,h-.092,2.388,w,.149,.121,cream)
    }
    doorway(m,4.733,1.131,2.187,doorGreen,'lights')
    doorway(m,6.354,1.131,2.187,0x315049,'lights')
    m.box(-10.463,1.686,2.169,1.753,2.077,.109,trim)
    for(const s of [-1,1]){
      m.box(-10.463+s*.417,1.747,2.242,.787,1.947,.061,white)
      panel(m,-10.463+s*.417,2.101,2.279,.596,1.441,0,0xb7c4c1)
    }
    m.box(13.077,.061,2.144,1.482,2.469,.209,0x474336)
    doorway(m,13.077,.089,2.239,0x40514d,'lights')
    m.box(13.077,2.437,2.283,1.496,.179,.394,trim,0,0,true)
    for(const [i,x] of [-2.486,-1.355,.047].entries()){
      m.box(x,.018,2.743,.777,.824,.742,i===2?0xd9d7cd:0x525251,5,6)
      m.box(x,.824,2.743,.808,.053,.768,i===2?cream:steel,0,6)
    }
    m.place(shift(b,-3.16,-7.693,Math.PI))
    courses(m,0,.016,.004,27.923,4.17,block,stone,1.649)
    // Short clad return visible from the Circle K side of the yard.
    m.place(shift(b,19.70,-5.11,turn))
    courses(m,0,.01,0,5.09,3.6,0x82756a,16,2.55)
    panes(m,.85,.864,.046,1.278,1.445,2,trim,2)
    m.place(shift(b,15.20,-7.71,Math.PI))
    panes(m,-3,1.139,.021,.624,1.106,1,trim,2)
    m.place(b)
  }else{
    for(const x of [3.941,5.499])sconce(m,x,2.977,2.258)
    for(const x of [-10.467,5.605]){
      m.box(x,3.879,2.258,.209,.131,.184,steel)
      m.box(x,3.862,2.312,.104,.071,.137,white)
    }
    for(const [x,h] of [[10.624,4.193],[11.211,3.685],[16.036,3.664]]){
      m.box(x,.062,2.271,.08,h,.086,cream)
      m.box(x,.07,2.512,.086,.081,.579,cream)
    }
    m.box(10.938,1.086,2.196,.226,.321,.151,steel)
    m.box(10.941,.064,2.156,.045,3.437,.057,iron)
  }
  for(const [x,t] of [[-14.646,.864],[-5.474,.776],[-1.008,.853],[3.006,1]])
    window(m,x,2.917,2.179,.985,1.041,2,t,near)
  window(m,8.923,2.276,2.169,1.724,1.053,2,.739,near)
  window(m,15.178,.933,2.158,.946,1.082,2,.686,near)
  for(const d of landings)landing(m,d,near)
  garage(m,b,near)
}

// A short hipped shingle skirt follows the ground-floor brick bays.
// The inset central threshold stays open all the way up to the glass door.
function skirt(m){
  const half=5.26
  const a=[-half,2.421,1.231],d=[-half,2.421,.021],e=[half,2.421,1.231],f=[half,2.421,.021]
  const c=[4.122,3.479,.014],b=[-4.122,3.479,.014]
  m.face(a,e,c,b,shingle,0x924e37)
  m.face(d,a,b,null,shingle,0x8b523f)
  m.face(e,f,c,null,shingle,0x8b523f)
  m.box(0,2.327,.636,10.543,.137,1.286,trim,0,0,true)
  m.box(0,3.428,.044,10.171,.086,.089,trim)
}
function bardstown(m,b,near){
  if(!near){
    m.box(26.102,.006,2.574,14.729,5.391,10.226,siding,16)
    m.box(34.004,2.33,2.574,1.089,3.064,10.22,siding,16,0,true)
    m.place(shift(b,26.645,2.574,turn))
    gable(m,0,0,10.641,16.198,5.34,2.435,0x8a5a49,siding,trim,16)
    m.place(b)
    for(const s of [-1,1]){
      m.place(shift(b,26.645,2.574+s*5.119,s<0?Math.PI:0))
      courses(m,0,.018,.009,15.79,5.324,siding,16,2.731)
      m.box(7.799*s,.04,.064,.093,5.301,.087,trim)
      m.box(0,5.301,.134,16.189,.119,.121,white)
    }
  }
  m.place(shift(b,34.536,2.574,turn))
  if(!near){
    for(const [x,w] of [[-2.829,4.549],[3.026,4.152]]){
      m.box(x,-.018,-.521,w,2.421,1.077,0xf7ece2,67)
      courses(m,x,.025,.036,w,2.31,0xfff8ed,67,2.312)
    }
    skirt(m)
    doorway(m,-4.167,.099,.098,0x44312b,'plain')
    m.box(-4.167,.004,.178,1.079,.113,.344,0xdb9d84,67)
    doorway(m,.184,.034,-.986,0x172722,'screen')
    for(const s of [-1,1]){
      m.place(shift(b,34.073,2.574-(s<0?-.556:.95),s<0?Math.PI:0))
      panes(m,0,.505,0,.903,1.796,1,trim)
    }
    m.place(shift(b,34.536,2.574,turn))
    m.sign(-4.168,1.848,.217,.082,.131,{text:'1',ink:'#251f1f',paper:'#dfd9d2'})
    m.sign(.184,1.831,-.854,.088,.143,{text:'3',ink:'#251f1f',paper:'#dfd9d2'})
    for(const [i,n] of [...'149'].entries())
      m.sign(1.075+.071*i,1.785-.105*i,.049,.095,.121,{text:n,ink:'#251e1c'})
    for(const x of [-2.232,2.921])m.box(x,.386,.114,2.535,.097,.271,0xebc1af,67)
  }
  for(const [x,u] of [[-2.231,-2.559],[2.923,2.529]]){
    window(m,x,.489,.108,2.482,1.777,2,1,near)
    window(m,u,3.537,.061,1.974,1.422,2,.482,near)
  }
  m.place(shift(b,26.645,-2.568,Math.PI))
  for(const x of [-6.053,-2.441,1.584,5.591])
    window(m,x,3.719,.058,1.046,1.492,1,.487,near)
  for(const x of [-4.354,-1.362,1.542])window(m,x,1.619,.061,.987,.918,1,0,near)
  window(m,-6.301,.931,.064,1.943,1.433,2,.943,near)
  if(!near){
    for(const s of [-1,1])doorway(m,5.514+.412*s,.213,.061,0x35362d,'screen')
    m.box(5.514,.02,.297,2.103,.201,.653,deck)
    m.box(5.514,.01,.733,2.112,.112,.249,deck)
    m.box(5.514,2.345,.112,1.989,.178,.224,trim)
    sconce(m,4.438,2.123,.124)
  }else{
    for(const x of [-6.246,-4.325,-2.619,-.794,1.144,2.083,3.774])
      shrub(m,x,.533,.352,.472)
    m.box(-5.452,.434,.135,.278,.281,.119,steel)
    m.box(-5.45,.129,.057,.041,.358,.046,steel)
    m.box(7.316,.029,.119,.074,3.807,.076,steel)
    m.box(7.327,.551,.125,.317,.462,.187,steel)
  }
  m.place(b)
  endWall(m,b,near)
}

const eastBlock={
  x:351.61,z:282.15,angle:1.1837,open:true,
  draw(m,b,near){
    eastWall(m,b,near)
    bardstown(m,b,near)
  },
  collide(solid){
    solid(-7.419,-2.789,54.211,9.789)
    solid(26.102,2.574,14.729,10.227)
    solid(34.016,5.403,1.074,4.547)
    solid(34.016,-.452,1.074,4.154)
    solid(21.131,-2.948,2.104,.848)
    solid(18.017,4.711,1.294,6.289)
    solid(-1.206,2.726,3.441,.873)
    for(const x of [-16.241,-12.727])solid(x,4.437,.178,4.586)
    for(const {x,w,n} of landings){
      solid(x,3.089,w,1.971)
      solid(x+w/2+n*.1215,3.372,n*.243,1.307)
    }
  },
  plan({area,row,walk}){
    const gravel=0xaaa699
    area(-4.617,13.819,31.619,11.224,-.213,gravel,surface.old,-.011)
    area(-14.474,6.112,3.399,7.786,0,0x969183,surface.old,-.009)
    area(-25.751,8.989,16.483,11.518,0,0x838857,surface.grass,-.01)
    // The parking here is unstriped. Keep the gravel over the bay markings.
    row(-6.332,8.199,1,.092,[0])
    area(-6.332,8.199,3.257,5.719,.092,0x99946c,surface.grass,.009)
    row(6.377,8.206,2,-.042,[0,1],3.527)
    area(6.377,8.206,7.644,7.844,-.042,gravel,surface.old,.009)
    walk(13.121,8.129,1.064,11.612)
    walk(35.692,2.622,2.552,10.177)
    walk(34.03,2.386,1.105,1.397)
    walk(36.324,-8.043,1.114,12.153,-.065)
  }
}

export const eastStreet=[eastBlock]
