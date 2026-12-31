// Porter Street at North Bardstown. Survey anchors and roof lines checked
// against Kentucky's Phase 3 orthophoto. Street elevations are estimates.
import {concrete,gable,glass,metal,panel,panes,shift,turn} from './kit.js'
import {surface} from '../pavement.js'

const ivory=0xedeae1,zinc=0xd6d8d7,steel=0x5b6469,coal=0x34393d,stone=0xbcb4a5
function bay(m,near,x,z,w,h,paint){
  if(!near){
    m.box(x,.006,z+.041,w+.184,h+.161,.127,steel)
    panel(m,x,.034,z+.109,w,h,0,paint)
    return
  }
  for(let i=1;i<6;i++)panel(m,x,.026+h*i/6,z+.122,w,.031,0,0xa0a6a4)
  const panelWidth=w/4
  for(const u of [-1.5,-.5,.5,1.5]){
    const v=x+u*panelWidth
    panel(m,v,h*.69,z+.134,panelWidth*.82,h*.135,0,steel)
    panel(m,v,h*.69+.037,z+.142,panelWidth*.72,h*.135-.073,glass)
  }
  m.box(x,.263,z+.147,.257,.049,.08,coal)
  m.box(x,h+.136,z+.105,w+.347,.088,.229,ivory)
  m.box(x,.003,z+.188,w+.092,.027,.421,stone,concrete,concrete)
}
function entry(m,x,z,tint){
  m.box(x,.026,z+.05,1.123,2.177,.127,steel)
  panel(m,x,.067,z+.119,.985,2.04,0,tint)
  panel(m,x,1.022,z+.129,.712,.887,glass)
  m.box(x+.378,1.034,z+.16,.075,.077,.074,0xa9a39b)
  m.box(x,.002,z+.38,1.338,.067,.782,stone,concrete,concrete)
}
function lamp(m,x,y,z){
  m.box(x,y,z+.104,.412,.183,.24,coal)
  panel(m,x,y+.014,z+.231,.338,.103,0,0xfff1c6)
}

// A silver ridge runs nearly perpendicular to Porter. Two roof strips and
// the short, lower north return are distinct from the neighboring house.
function porter(m,b,near){
  m.place(b)
  const front=4.74
  if(!near){
    m.box(-1.02,-.046,.227,8.407,.346,9.065,stone,concrete)
    m.box(-1.02,.3,.227,8.367,2.725,9.025,zinc,metal)
    gable(m,-1.02,.227,8.973,9.659,3.004,1.004,0xe3e5e3,ivory,ivory,metal,metal)
    m.box(-1.02,4.081,.227,.189,.087,9.699,ivory)
    m.box(-6.419,-.046,-1.503,2.502,2.575,5.183,0xb4bcc0,metal)
    m.box(-6.442,2.518,-1.505,2.681,.138,5.478,steel,0,metal,true)
  }
  for(const x of [-3.041,1.019])bay(m,near,x,front,3.292,2.499,0xe6e5de)
  if(!near)return
  const height=x=>4.152+(x+1.02)*1.004/4.4865
  for(const [l,r,z,d,col] of [[-3.609,-1.713,2.099,1.03,0x9d9f9c],[-3.801,-1.545,-3.483,1.518,0xc1ccd1]]){
    m.face([l,height(l),z+d],[r,height(r),z+d],[r,height(r),z],[l,height(l),z],0,col)
  }
  lamp(m,-1.014,3.092,4.903)
  entry(m,-6.422,1.089,0x607078)
  for(const s of [-1,1]){
    m.box(-1.02+s*4.463,2.883,.227,.156,.174,9.641,ivory)
    m.box(-1.02+s*4.12,.061,4.834,.124,2.947,.131,ivory)
  }
  m.place(shift(b,0,0,turn))
  for(const x of [-2.737,.74])panes(m,x,1.638,3.185,1.43,.692,2,ivory)
  m.place(b)
}
const silver={x:532.55,z:261.26,angle:-2.12471,
  outline:[-1.02,.227,8.407,9.065],draw:porter,
  collide(solid){solid(-6.419,-1.503,2.502,5.183)},
  plan({patch,area}){
    patch([[-7.994,4.691],[3.61,4.691],[4.139,9.427],[-7.831,9.284]],-.008,0xa29d92,surface.old)
    patch([[-7.831,9.284],[4.139,9.427],[4.877,10.948],[-8.333,10.661]],-.009,0xaaa599,surface.gravel)
    area(-6.574,2.852,2.823,3.741,0,0xb4aea2,surface.stone,-.005)
  }}

// The flat white object beside the west wall is modeled as a parked
// trailer with a raised chassis and the two larger rooftop vents.
const trailer=[-12.673,-.37,2.418,10.257]
function wheel(m,x,z){
  for(const [r,d,col] of [[.345,0,0x282828],[.176,.011,0xb8b6af],[.068,.023,steel]]){
    const pt=i=>[x+Math.cos(i*Math.PI/5)*r,.352+Math.sin(i*Math.PI/5)*r,z+d]
    for(let i=0;i<10;i++)m.face([x,.352,z+d],pt(i),pt(i+1),null,0,col)
  }
}
export function parkedCamper(m,b,near,[x,z,w,d]){
  m.place(b)
  if(!near){
    m.box(x,.289,z,w-.177,.25,d-.253,coal,0,0,true)
    m.box(x,.49,z,w,2.391,d,ivory,0,0,true)
    m.box(x,2.867,z,w+.063,.109,d+.04,0xe8e7e1)
    return
  }
  for(const [u,k] of [[-2.29,.773],[-3.461,.393],[2.347,.917],[.35,.323]]){
    m.box(x,2.961,z+u,.65,.163,k,steel)
    m.box(x,3.106,z+u,.708,.064,k+.072,0x96978f)
  }
  for(const s of [-1,1]){
    m.place(shift(b,x,z,s*turn))
    panel(m,0,.877,w/2+.013,d-.031,.183,0,0x8f989a)
    m.box(0,.235,w/2-.122,1.595,.422,.198,coal,0,0,true)
    for(const x of [-.366,.366])wheel(m,x,w/2+.021)
    m.box(0,.681,w/2+.034,1.72,.089,.176,steel)
    for(const x of [-2.934,2.663])panes(m,x,1.447,w/2+.024,1.466,.716,2,steel)
  }
  m.place(b)
  for(const s of [-1,1])panel(m,x+s*.901,.763,z+d/2+.017,.227,.128,0,0x924e3e)
  m.box(x,.361,z+d/2+.089,w+.08,.158,.237,steel)
}
function bardstown(m,b,near){
  m.place(b)
  const front=4.674
  if(!near){
    m.box(-.071,-.053,-1.137,20.755,.526,11.622,0x9f9a91,concrete)
    m.box(-.071,.473,-1.137,20.712,2.958,11.583,0xc5bfb1,concrete)
    // Dark shallow roof with narrow perimeter flashing. Keep the top
    // broken into broad runs rather than stretching a single panel.
    m.box(-.071,3.402,-1.137,21.137,.126,12.079,0x8a8e8f,0,0,true)
    for(let i=0;i<5;i++){
      const l=-10.596+i*4.21
      m.face([l,3.541,4.863],[l+4.21,3.541,4.863],[l+4.21,3.541,-7.137],[l,3.541,-7.137],0,i%2?0x555861:0x595c63)
    }
    for(const s of [-1,1])m.box(-.071,3.29,-1.137+s*6.024,21.167,.26,.114,steel)
  }
  parkedCamper(m,b,near,trailer)
  for(const x of [-7.392,-2.112])bay(m,near,x,front,4.19,2.822,0xd4d1c8)
  if(!near)return
  for(const x of [-7.392,-2.112,4.163])lamp(m,x,3.119,front)
  entry(m,2.213,front,0x607174)
  for(const x of [5.483,8.18])panes(m,x,.927,front+.014,2.225,1.443,2,steel)
  m.box(5.781,2.652,front+.347,8.667,.176,.874,steel,0,metal,true)
  for(const x of [-10.092,-4.718,1.031,9.917])m.box(x,.055,front+.025,.118,3.241,.146,0x868885)
  for(const s of [-1,1]){
    m.place(shift(b,-.071,-1.137,s*turn))
    for(const u of [-3.91,-.059,3.7])panel(m,u,2.038,10.371,1.538,.562,5)
    m.box(0,3.291,10.525,12.071,.256,.132,steel)
  }
  m.place(shift(b,-.071,-1.137,Math.PI))
  entry(m,-5.862,5.813,0xa29e93)
  m.place(b)
}

function court({patch,area}){
  // Keep the west entrance open toward Porter. The worn concrete fans
  // out to meet the road beyond the utility pole at local (-6.39,16.78).
  const slab=(p,col,h=-.008)=>patch(p,h,col,surface.old)
  slab([[-14.58,-6.27],[-10.296,-6.893],[-10.296,4.66],[-16.889,4.66]],0x988f81)
  slab([[-16.889,4.66],[-10.296,4.66],[-10.296,14.222],[-17.764,15.101]],0xaaa298)
  slab([[-17.764,15.101],[-16.889,4.66],[-17.168,6.483],[-17.987,12.745]],0x958b7d)
  const edge=x=>13.911-.064*x
  const outer=x=>20.081-.04567*x
  const cuts=[-10.296,-5.522,-.024,5.29,10.559]
  for(let i=1;i<cuts.length;i++){
    const x=cuts[i-1],u=cuts[i]
    slab([[x,4.491],[u,4.491],[u,edge(u)],[x,edge(x)]],[0xa8a095,0xb5aea0,0xbfb6a5,0xc2b8a6][i-1])
    area(u,9.033,.049,8.742,0,0x938a7c,surface.stone,-.004)
  }
  slab([[10.559,5.53],[12.461,6.408],[13.92,12.899],[10.559,edge(10.559)]],0x9a948b)
  slab([[-16.218,14.905],[-10.296,14.222],[-10.296,edge(-10.296)],[-16.218,edge(-16.218)]],0xaba294,-.007)
  // Old slab ends a little short of the mapped road. Bridge that survey
  // offset with an apron below the lane and leave the corners unpaved.
  for(const [l,r,tint] of [[-16.218,-6.628,0xaaa394],[-6.628,4.892,0xbdb4a5],[4.892,10.559,0xaca596]]){
    slab([[l,edge(l)],[r,edge(r)],[r,outer(r)],[l,outer(l)]],tint,-.006)
  }
  slab([[10.559,edge(10.559)],[13.92,12.899],[12.628,outer(12.628)],[10.559,outer(10.559)]],0x9f988c,-.006)
  area(2.217,5.073,1.893,.883,0,0xc7bfae,surface.stone,.002)
}

const corner={x:520.82,z:289.43,angle:-1.9595,rotation:1.9595-.483,
  outline:[-.071,-1.137,20.755,11.622],draw:bardstown,plan:court,
  collide(solid){solid(...trailer)}}

export const porterCourt=[silver,corner]
