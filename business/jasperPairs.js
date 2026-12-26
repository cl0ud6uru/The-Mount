// Four doors beneath two shallow cross gables. Each landing has its own
// stair rail between its doors, leaving two approaches from the common walk.
import {concrete,gable,iron,panel,shift} from './kit.js'
import {finish} from './village/finishes.js'
import {plantBeds} from './village/landscape.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'
import {masonry,ridge} from './jasperMasonry.js'

const clay=0xac7259,trim=0xe7dfca,roof=0x707176,base=0xb8afa2,dark=0x26292b
const front=4.51,back=-5.98,w=22.38,deck=.529,centers=[-6.04,5.19]
const shrubs=[
  [-10.83,5.86,.72,1.09],[-9.33,5.54,.55,.99],[-7.98,6.05,.51,.83],[-4.34,6.17,.66,1.04],
  [-2.15,5.61,.61,1.16],[-.98,5.76,.36,.57],[.59,5.73,.61,1.05],[3.41,6.14,.58,1.06],
  [7.12,6.09,.67,1.16],[8.4,5.21,.34,.72],[9.25,5.4,.45,.85],[10.69,5.73,.72,1.09]
]
function sash(m,x,z,blind,near,shutters=true){
  if(!near){
    m.box(x,.914,z+.033,1.129,1.675,.103,trim)
    panel(m,x,.984,z+.087,1.013,1.553,81)
    if(shutters)for(const s of [-1,1])panel(m,x+s*.753,.914,z+.029,.353,1.679,finish.shutter,dark)
    m.box(x,.856,z+.093,1.225,.084,.205,trim)
    return
  }
  panel(m,x,2.51-blind,z+.092,.994,blind,finish.blinds,0xc2c0b1)
  m.box(x,1.723,z+.099,1.04,.047,.034,trim)
}
function entry(m,x,side,near){
  if(!near){
    m.box(x,deck,front+.028,1.093,2.178,.12,trim)
    m.box(x,deck+.012,front+.101,.983,2.11,.047,dark)
    panel(m,x,deck+.214,front+.128,.821,1.793,finish.door,side>0?0xccc0a8:0xede9db)
    return
  }
  m.box(x+.345*side,1.426,front+.16,.057,.134,.073,0xb5a27b)
  m.box(x,deck+.005,front+.486,.784,.019,.433,0x55473e)
  const u=x+1.024*side
  m.box(u,1.993,front+.061,.154,.32,.114,dark)
  m.box(u,2.055,front+.124,.118,.187,.096,0xf2deb3)
  m.box(u,2.258,front+.105,.182,.067,.167,iron)
}
function porch(m,c,near){
  for(const s of [-1,1])entry(m,c+s*.625,s,near)
  if(!near){
    gable(m,c,3.899,4.978,4.95,3.067,1.136,roof,trim,trim,finish.siding,finish.shingle)
    m.box(c,.004,5.264,4.508,deck-.004,1.609,base,concrete)
    for(let i=0;i<3;i++)
      m.box(c,.006,6.209+i*.263,2.518,.392-i*.127,.263,0xbdb4a5,concrete)
    for(const s of [-1,1]){
      m.box(c+s*2.069,deck,5.88,.204,2.574,.209,trim)
      m.box(c+s*2.069,deck,5.88,.266,.161,.272,0xbdb49e)
    }
    return
  }
  for(const [z,y] of [[5.97,deck],[6.787,.119]])m.box(c,y,z,.039,.92,.042,dark)
  const {rod,round}=sculpture(m,c,0)
  rod([0,1.494,5.874],[0,.999,6.942],.026,.026,dark,5)
  for(const s of [-1,1]){
    m.box(c+s*2.069,2.936,5.88,.269,.121,.265,trim)
    const x=c+s*1.5
    for(const u of [-.207,.207]){
      m.box(x+u,deck,4.841,.044,.948,.051,0x6e533d)
      m.box(x+u,deck,5.254,.046,.422,.048,0x6e533d)
    }
    m.box(x,.901,5.047,.5,.063,.478,0x765440,72,72,true)
    for(let i=0;i<3;i++)m.box(x,1.086+i*.142,4.873,.51,.091,.053,0x907052)
  }
  // Wreath on the left-hand door of the east porch in the survey.
  if(c>0){
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5
      round(-.625+.169*Math.cos(a),1.92+.169*Math.sin(a),front+.159,.069,.063,.048,
        i%2?0x495929:0x596441,5,3)
    }
    m.box(c-.625,1.735,front+.205,.145,.068,.044,0x904231)
  }
}
function details(m,b){
  const {rod,round}=sculpture(m,0,0)
  for(const x of [-11.06,-.478,11.06]){
    m.box(x,.147,front+.058,.089,2.963,.081,trim)
    m.box(x,.097,front+.169,.104,.099,.302,0xb3af9d)
  }
  // Modest dish and bracket on the west half of the ridge.
  rod([-8.57,5.01,-.701],[-8.57,5.451,-.701],.031,.031,iron,6)
  round(-8.57,5.487,-.694,.297,.22,.092,0x85827a,8,4)
  for(const [x,z] of [[-10.02,6.3],[-3.143,5.55],[-.08,5.852],[2.04,5.411],[8.022,6.303]]){
    rod([x,.029,z],[x,.236,z],.106,.159,0x995d42,6)
    round(x,.31,z,.194,.176,.163,0x5c7036,5,3)
    for(const s of [-1,1])round(x+s*.081,.446,z,.079,.072,.08,s>0?0xf4c787:0xb86142,4,3)
  }
  plantBeds(m,b,{x:b.x,shrubs,walk:[[-12.38,7.437,1.074],[12.3,7.437,1.074]]})
}

export const jasperPairs={
  x:251.63,z:-59.48,angle:-.28556,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      masonry(m,b,0,(front+back)/2,w,front-back,.431,3.114,clay,base)
      ridge(m,0,(front+back)/2,w,front-back,3.097,2.04,roof,clay,trim)
    }
    for(const [x,blind] of [[-9.703,.702],[-1.872,1.017],[.864,.559],[9.21,.923]])sash(m,x,front,blind,near)
    for(const x of centers)porch(m,x,near)
    m.place(shift(b,0,back,Math.PI))
    for(const x of [-9.45,-6.66,-3.07,-.44,3.14,5.7,8.68])sash(m,x,0,.76,near,false)
    m.place(b)
    if(near)details(m,b)
  },
  collide(solid,post){
    solid(0,(front+back)/2,w,front-back)
    for(const c of centers){
      solid(c,6.371,.061,1.094)
      for(const s of [-1,1]){
        solid(c+s*2.069,5.88,.238,.238)
        solid(c+s*1.5,5.047,.507,.48)
      }
    }
    for(const [x,z,r,h] of shrubs)if(h>.61)post(x,z,r*.73)
  },
  plan({area,patch,walk}){
    // The east walkway meets the shared drive in jasperNorth at x 12.22.
    const drive=0x9d978d
    area(-15.833,.207,7.014,15.828,0,drive,surface.old,-.008)
    patch([[-19.34,8.121],[-12.326,8.121],[-13.409,11.918],[-18.548,11.918]],-.008,drive,surface.old)
    patch([[-18.548,11.918],[-13.409,11.918],[-13.193,17.835],[-18.786,17.619]],-.008,drive,surface.old)
    walk(-.041,7.437,24.685,1.074)
    for(let i=1;i<14;i++)area(-12.383+i*1.766,7.437,.018,1.054,0,0x988f7d,surface.stone,.022)
  }
}
