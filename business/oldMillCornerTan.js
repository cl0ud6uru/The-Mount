// Old Mill Road. The short wall with the staggered windows faces traffic.
// The unseen long walls and approach from the rear paving are estimates.
import {shift,turn,panel,hip,glass,concrete,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const linen=0xe8e3d6,oak=0xc1a485,iron=0x373938,slate=0x303743
const side=5.22,end=12.66
const street=[[-2.11,1.31,1.45],[2.82,1.31,.98],[-.17,4.45,.98],[2.82,4.45,.98]]
const posts=[5.31,7.43,9.55]
const saplings=[[-3.61,13.54,-1],[3.05,13.32,1]]

function shell(m,b){
  m.box(0,-.06,0,10.43,.403,25.31,0xaca290,concrete)
  for(let i=0;i<3;i++)m.box(0,.343+i*2,0,side*2,2,end*2,oak,finish.siding)
  for(const s of [-1,1])for(const u of [-1,1])
    m.box(s*5.179,.294,u*12.62,.137,6.047,.133,linen)
  m.place(shift(b,0,0,turn))
  hip(m,0,0,25.94,11.08,6.467,1.733,b.roofColor??0x595f63,finish.hip,0xd2cbba,finish.hipEnd)
  m.place(b)
  for(const s of [-1,1]){
    m.box(0,6.374,s*13.018,11.223,.116,.121,0xb1ad9f,0,0,true)
    m.box(s*5.562,6.372,0,.113,.119,25.899,0xbbb7a8,0,0,true)
  }
  m.box(0,8.147,0,.187,.095,14.905,0x545559)
  m.box(1.61,6.995,10.67,.549,1.247,.71,0x9d6045,finish.pier)
  m.box(1.61,8.222,10.67,.635,.094,.79,0x685650,0,0,true)
  m.box(1.61,8.316,10.67,.42,.105,.54,0x743e30,0,3)
}

// The dark louvered shutters are separate from the pale double-hung sash.
function sash(m,x,y,w,h,near,shutters=false){
  if(!near){
    m.box(x,y,.022,w,h,.103,linen)
    panel(m,x,y+.102,.078,w-.199,h-.198,glass,0xaeb6b6)
    if(shutters)for(const s of [-1,1]){
      const u=x+s*(w/2+.195)
      m.box(u,y+.041,.017,.336,h-.078,.067,slate,finish.shutter)
    }
    return
  }
  m.box(x,y-.035,.077,w+.054,.068,.172,0xd6d2c4,0,0,true)
  panel(m,x,y+h*.49,.085,w-.173,.045,0,0xb7b6a9)
  for(const s of [-1,1]){
    panel(m,x+s*(w/2-.079),y+.069,.084,.026,h-.132,0,0xb4b3ab)
    if(shutters){
      const u=x+s*(w/2+.195)
      for(const f of [-1,1])panel(m,u+.144*f,y+.039,.056,.024,h-.073,0,0x20232c)
      for(const f of [.04,h*.5,h-.088])panel(m,u,y+f,.059,.318,.05,0,0x2d3441)
    }
  }
}

function utilities(m,near){
  // Through-wall cooler, folded metal brackets and the meter by the leader.
  if(!near){
    m.box(.22,2.629,.19,.867,.452,.437,0xc2c0b7,0,0,true)
    panel(m,.22,2.668,.414,.742,.368,5,0x666767)
    m.box(4.97,.077,.083,.088,6.068,.108,linen)
    return
  }
  const {rod,round}=sculpture(m,0,0)
  // Pale vent grille over the dark circular fan.
  rod([.22,2.85,.413],[.22,2.85,.419],.159,.159,0x3b4042,12)
  for(let i=-4;i<=4;i++)panel(m,.22,2.847+.036*i,.425,.667,.009,0,0x979991)
  for(const x of [.046,.394])panel(m,x,2.682,.428,.011,.34,0,0xb9b8b1)
  for(const s of [-1,1]){
    const x=.22+s*.335
    m.box(x,2.585,.217,.036,.047,.435,iron,0,0,true)
    rod([x,2.242,.024],[x,2.598,.39],.018,.018,0x888782,4)
    panel(m,.22+s*.344,2.709,.421,.024,.283,0,0x3b4040)
  }
  m.box(4.97,6.082,.222,.093,.09,.338,linen,0,0,true)
  m.box(4.97,6.132,.357,.096,.251,.089,linen)
  m.box(4.97,.032,.201,.104,.117,.311,0xb8b5ac)
  m.box(4.744,.176,.095,.237,.436,.158,0x82837d)
  rod([4.744,.463,.139],[4.744,.463,.267],.104,.093,0x484b4a,8)
  round(4.744,.463,.269,.074,.073,.035,0xaaa691,7,3)
  for(const x of [4.641,4.813])m.box(x,-.021,.107,.04,.305,.052,iron)
  m.box(4.641,.571,.103,.032,.192,.05,iron)
  m.box(4.711,.748,.095,.156,.032,.05,iron)
}

function rear(m,near){
  for(const [x,y,w] of [[-3.15,1.37,1.3],[1.92,1.36,1.23],[-3.15,4.48,1.3],[.49,4.48,.99],[3.32,4.48,.98]])
    sash(m,x,y,w,1.349,near)
  if(!near){
    m.box(-.53,.119,.042,1.142,2.241,.154,linen)
    panel(m,-.53,.155,.124,.956,2.104,finish.door,0x6f7a72)
    m.box(-.53,-.038,.297,1.397,.182,.678,0xbab2a3,concrete,concrete)
    return
  }
  m.box(-.53,.15,.409,.852,.02,.345,0x4c4136)
  m.box(-.132,1.065,.169,.073,.073,.099,0xb19863)
  m.box(-1.287,1.696,.128,.158,.283,.172,iron)
  panel(m,-1.287,1.732,.219,.115,.202,0,0xf4e9c8)
}

// The two fine trunks fork in front of the end wall. Keep the crowns
// above the shutters and out over the grass, clear of the soffit.
function sapling(m,x,z,s){
  const {rod}=sculpture(m,x,z),bark=0x655041
  const knee=[.06*s,.77,.03],fork=[-.067*s,3.15,.156]
  rod([0,-.04,0],knee,.108,.081,bark,6)
  rod(knee,fork,.084,.061,bark,5)
  const tips=[[-.67*s,6.73,.59],[.14*s,7.27,.76],[.831*s,6.92,.94]]
  for(const [i,p] of tips.entries()){
    const joint=[p[0]*.57,4.72+i*.39,p[2]*.54]
    rod(i===0?knee:fork,joint,.049,.035,bark,4)
    rod(joint,p,.034,.02,bark,4)
    const tip=[p[0]+(i-1)*.55,6.39,p[2]+.29]
    rod(joint,tip,.025,.008,bark,4)
    if(i!==1){
      const elbow=[joint[0]+(i-1)*.65,5.481,p[2]+.46]
      rod(joint,elbow,.021,.013,bark,4)
      rod(elbow,[elbow[0]+(i-1)*.84,5.95,p[2]+.74],.013,.005,bark,3)
      rod(elbow,[elbow[0]+(i-1)*.29,6.42,p[2]+.59],.012,.004,bark,3)
    }
    shrub(m,x+p[0],z+p[2],i===1?.91:.785,1.795,p[1]-.39)
  }
}

function screen(m,near){
  if(!near){
    m.box(7.43,-.025,11.531,4.24,1.885,.113,0x97836b,72)
    for(const x of posts)m.box(x,-.033,11.549,.128,1.97,.148,0x675842)
    return
  }
  for(const p of saplings)sapling(m,...p)
  // Uneven brush beside the fence. Leave the roadside walk open on
  // the far side of the grass strip.
  for(const [x,z,r,h] of [[11.57,11.76,1.14,2.93],[12.84,11.28,1.59,3.7],
    [14.38,10.95,1.28,2.88],[13.95,12.11,1.05,2.06],[11.13,12.17,.72,1.38]])
    shrub(m,x,z,r,h)
  const {rod}=sculpture(m,13.14,11.82)
  for(let i=0;i<8;i++){
    const dx=(i-3.5)*.456,y=1.84+Math.sin(i*3.79)*.621
    const branch=[dx*.71,y,1.029+.081*Math.sin(i)]
    const tip=[dx*1.21,y+1.51,.51+Math.sin(i*9)*.315]
    const twig=[dx*.98-.462,y+.724,1.087]
    rod([dx*.38,.02,.15],branch,.038,.017,0x62513c,4)
    rod(branch,tip,.017,.006,0x66533b,4)
    rod(branch,twig,.013,.005,0x695b40,4)
    rod(twig,[twig[0]-.26,twig[1]+.43,.906],.006,.003,0x695b40,3)
    if(i%2)shrub(m,13.14+tip[0],11.82+tip[2],.625,1.02,tip[1]-.782)
  }
  for(let i=1;i<28;i++)panel(m,5.31+i*4.24/28,.046,11.593,.014,1.805,0,0x564c3d)
  for(const y of [.333,1.449])m.box(7.43,y,11.458,4.186,.104,.082,0x78614a)
  for(const [x,z,r,h] of [[6.11,11.995,.716,1.27],[8.81,11.881,.765,1.48],
    [9.63,11.495,.706,1.08],[10.02,10.71,.952,1.84],[11.58,10.03,1.13,1.46]])
    shrub(m,x,z,r,h)
  const {round}=sculpture(m,0,0)
  for(let i=0;i<19;i++){
    const r=.062+.041*(1+Math.sin(i*5))
    const x=-5.16+i*.526+.255*Math.sin(i*2.98)
    round(x,.006,13.23-x*.045+.163*Math.sin(i*4.59),
      r,r*.395,r*.626,i%3?0x978673:0xb6a996,5,2)
  }
}

export const millTan={
  x:211.02,z:363.31,angle:-2.23444,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)shell(m,b)
    m.place(shift(b,0,end))
    for(const [x,y,w] of street)sash(m,x,y,w,1.628,near,true)
    utilities(m,near)
    for(const s of [-1,1]){
      m.place(shift(b,s*side,0,s*turn))
      for(const x of [-9.42,-4.74,.12,4.88,9.57]){
        sash(m,x,1.35,1.29,1.38,near)
        sash(m,x,4.466,1.162,1.411,near)
      }
    }
    m.place(shift(b,0,-end,Math.PI))
    rear(m,near)
    m.place(b)
    screen(m,near)
  },
  collide(solid,post){
    for(const [x,z] of saplings)post(x,z,.116)
    solid(0,0,side*2,end*2)
    solid(7.43,11.549,4.37,.149)
    solid(4.861,12.797,.389,.281)
  },
  plan({patch,area,tree}){
    // Restore the grass beneath the dark canopy in the survey mask.
    // The asphalt and the public walk continue uninterrupted above it.
    patch([[-6.12,12.58],[5.56,12.41],[5.56,14.07],[-6.12,15.1]],-.03,0x869056,surface.grass)
    patch([[5.18,7.37],[14.87,6.03],[15.31,13.16],[5.18,14.19]],-.029,0x788349,surface.grass)
    patch([[-5.78,12.59],[5.25,12.59],[5.25,13.12],[-5.78,13.73]],-.015,0x746644,surface.grass)
    area(.53,-13.843,1.45,2.31,0,0xbfb7a7,surface.stone,.008)
    tree(9.73,9.81,2.74,2,.9)
    tree(11.9,11.24,2.15,2,.84)
  }
}
