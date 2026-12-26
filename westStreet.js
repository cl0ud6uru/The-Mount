// The block between Bardstown and Snapp, plus the two buildings across Snapp.
// All coordinates are local metres, +Z towards the entrance.
import {surface} from './pavement.js'
import {shift,courses} from './business/kit.js'

const dark=0x2d2b2b, ivory=0xeee9de, steel=2, shingle=1, pane=81, stone=4, whiteBrick=80
// The 2024 aerial shows a cleared lot. Bearings from three September
// panoramas put the west front corner at (287,82.39). Both sections have
// the same width. The rear edge of the metal wing is an estimate.
export const snappShop={x:299.835,z:83.506,angle:-.515,w:23.44,d:10.7,height:11.13}
export const snappWing={...shift(snappShop,0,-19.35),w:snappShop.w,d:28,height:7.65}
const salon={x:275.03,z:54.07,angle:-1.98332}
function panel(m,x,y,z,w,h,id,tint=0xffffff){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],id,tint)
}
function windowBay(m,x,y,z,w,h,trim=dark,divisions=1){
  m.box(x,y,z,w,h,.09,trim)
  const d=(w-.07)/divisions
  for(let i=0;i<divisions;i++)panel(m,x+(i+.5-divisions/2)*d,y+.068,z+.05,d-.058,h-.14,pane)
  m.box(x,y-.05,z,w+.1,.078,.18,trim)
}
function roof(m,x,z,w,d,y,rise,color,across=false){
  // Ridge runs into the site, or parallel to the frontage on the side wing.
  const point=(u,v,h)=>across?[x+v*w,y+h,z-u*d]:[x+u*w,y+h,z+v*d]
  for(const side of [-1,1]){
    const a=point(side*.5,.5,0),b=point(side*.5,-.5,0),c=point(0,-.5,rise),e=point(0,.5,rise)
    const up=p=>[p[0],p[1]+.15,p[2]]
    const face=(a,b,c,d,skin,tint)=>side===1?m.face(a,b,c,d,skin,tint):m.face(b,a,d,c,skin,tint)
    face(up(a),up(b),up(c),up(e),shingle,color)
    face(a,b,up(b),up(a),0,dark)
    face(e,a,up(a),up(e),0,dark)
    face(b,c,up(c),up(b),0,dark)
    face(b,a,e,c,0,ivory)
  }
  for(const s of [-1,1]){
    const z=s*.48
    m.face(point(-.48*s,z,0),point(.48*s,z,0),point(0,z,rise),null,0,ivory)
  }
}
// The Snapp elevation has a separate barber entrance under the side canopy.
// Keep the September 2024 window lettering independent of any tenant name.
function snappWindows(m,b,near){
  // In this frame the recessed wall is at 0, the bay face at 1.40.
  // Its end wall forms the second entrance at the end of the porch.
  const front=shift(b,9.9,0,Math.PI/2)
  m.place(front)
  if(!near){
    for(let i=0;i<4;i++)panel(m,-8.3+(i+.5)*2.79,0,0,2.79,3.09,whiteBrick,0xe4e5e6)
    m.box(5.58,-.055,.68,5.44,3.33,1.44,0xeeeae6,whiteBrick)
    for(const x of [4.22,6.94])panel(m,x,0,1.413,2.72,3.12,whiteBrick,0xe4e5e6)
    // West Avenue's landing joins the shaded porch at the left end.
    m.box(-2.705,-.05,.785,11.13,.25,1.67,0xbeb6a6)
    m.box(-2.735,2.96,.74,11.23,.33,1.55,dark,0,0,true)
    m.box(0,3.086,1.676,17.48,.151,.105,dark)
    for(const [x,z] of [[-5.25,0],[.09,0],[5.94,1.413]]){
      windowBay(m,x,.91,z+.035,2.18,1.83,dark,2)
      m.box(x,1.78,z+.094,2.18,.062,.044,dark)
      m.box(x,.8,z+.086,2.27,.116,.17,ivory,whiteBrick)
    }
    m.box(-2.02,.2,.04,1.07,2.53,.12,dark)
    panel(m,-2.02,1.54,.107,.65,.94,pane)
    m.box(-2.02,.21,.107,.84,.18,.025,ivory)

    // Continuous white masonry bed under the projected window.
    m.box(5.58,-.038,1.68,5.44,.276,.56,0xf4f0e8,whiteBrick)
    m.box(5.58,.238,1.687,5.24,.008,.332,0x544435)
    m.place(shift(b,10.58,-2.86))
    m.box(0,.2,.043,1.036,2.53,.115,dark)
    panel(m,0,1.49,.109,.69,1.03,pane)
    m.box(0,.21,.11,.854,.18,.025,ivory)
    return
  }
  for(const x of [-7.95,-4.13,-.94]){
    for(const dx of [-.09,.09])m.box(x+dx,.2,1.25,.033,2.78,.037,dark)
    for(const y of [.34,1.18,2.65])m.box(x,y,1.25,.18,.032,.031,dark)
  }
  for(const x of [-7.17,2.04]){
    m.box(x,1.64,.047,.91,.74,.112,dark)
    m.box(x,1.83,.158,.55,.38,.18,0xbcb8ae)
    panel(m,x,1.87,.253,.45,.3,5,0x847f76)
  }
  m.box(-1.62,1.18,.142,.055,.073,.1,0xb7a988)
  panel(m,-2.02,1.085,.112,.35,.35,0,ivory)
  for(let i=0;i<4;i++)panel(m,-2.02,1.15+.063*i,.118,.245,.022,0,i===3?0x9a4937:0x706963)
  // Diagonal red and blue bands on the pole between the door and glass.
  const x=-1.23
  m.box(x,1.84,.135,.149,.61,.174,ivory)
  for(let i=0;i<5;i++){
    const y=1.85+i*.112
    m.face([x-.074,y+.077,.226],[x+.074,y,.226],[x+.074,y+.055,.226],[x-.074,y+.132,.226],0,i%2?0x305584:0xb93932)
  }
  for(const y of [1.79,2.45])m.box(x,y,.135,.19,.061,.205,0xaaa599)
  m.sign(-.44,2.28,.1,.89,.5,{text:'WALK-INS',sub:'WELCOME',paper:'#151723',ink:'#ff655a',second:'#6f96ff'})
  m.sign(.61,2.21,.1,.58,.22,{text:'OPEN',ink:'#fb574c',paper:'#262128'})

  // A framed floral panel and light beside the right-hand window.
  m.box(3.77,.96,1.452,1.31,1.34,.069,0xc2bbab)
  panel(m,3.77,.997,1.495,1.237,1.265,0,0xf6f3eb)
  const dot=(r,t,y)=>[3.77+r*Math.cos(t),1.64+r*Math.sin(t),y]
  for(let i=0;i<7;i++){
    const a=i*2*Math.PI/7
    m.face(dot(.034,a,1.504),dot(.197,a-.39,1.505),dot(.37,a,1.505),
      dot(.197,a+.39,1.505),0,i%2?0xb0a28a:0x948368)
  }
  m.box(3.77,2.53,1.505,.103,.21,.122,0x514938)
  m.box(3.77,2.494,1.55,.091,.113,.11,0xffe8ad,0,0,true)
  m.box(8.26,.046,1.47,.078,3.073,.115,dark)
  m.box(8.26,3.06,1.575,.079,.075,.246,dark)
  // Low foliage leaves most of the planter edge and white brick visible.
  for(const [cx,r,h] of [[3.32,.25,.16],[3.82,.39,.24],[4.62,.37,.19],[6.95,.41,.23],[7.57,.31,.17]]){
    const rim=i=>[cx+r*Math.cos(i*Math.PI/3),.242,1.69+.182*Math.sin(i*Math.PI/3)]
    for(let i=0;i<6;i++)m.face(rim(i+1),rim(i),[cx-.046,.244+h,1.69],null,78,i%2?0xe5dfb0:0xc6ca96)
  }
  m.place(shift(b,10.58,-2.86))
  m.box(.391,1.18,.137,.048,.076,.086,0xaaa599)
  m.box(0,.202,.386,.84,.017,.49,0x463e34)

  // The gable end seen obliquely from the eastern approach.
  m.place(shift(b,11.3,-8.24,Math.PI))
  windowBay(m,3.49,1.19,.035,.83,1.26)
  m.box(3.49,1.82,.094,.83,.045,.038,ivory)
  for(const u of [1.01,1.42,1.83]){
    m.box(u,.79,.09,.374,.61,.195,0xb3b2ac)
    m.box(u,1.085,.221,.177,.175,.085,0x635f54)
    m.box(u,1.39,.043,.035,1.81,.095,0xb3b2ac)
  }
}

// White painted brick office and the attached storefront at 180 West.
// The cedar enclosure sits in the recess behind the shorter West Avenue
// wing. The long face is visible across the lawn from Snapp.
const cedarRuns=[
  [-6.30,-8.24,11.52,Math.PI],
  [-12.06,-5.64,5.20,-Math.PI/2],
  [-10.96,-3.04,2.20,0]
]
function enclosure(m,b,near){
  for(const [x,z,w,a] of cedarRuns){
    m.place(shift(b,x,z,a))
    if(!near){
      m.box(0,.013,0,w,1.846,.081,0xb96c43)
      const n=Math.ceil(w/2.35)
      for(let i=0;i<n;i++)m.box(w*(i/n-.5),-.03,-.022,.116,1.95,.144,0x9a5432)
    }else{
      const count=Math.round(w/.151)
      for(let i=1;i<count;i++)panel(m,w*(i/count-.5),.013,.046,.011,1.846,0,0x673d2b)
      m.box(0,1.853,0,w+.032,.044,.113,0xcd8b5a)
    }
  }
}

function offices(m,b,near){
  snappWindows(m,b,near)
  enclosure(m,b,near)
  m.place(b)
  if(!near){
    m.box(4.66,-.05,.03,10.46,3.24,16.54,0xf0efec,whiteBrick)
    m.box(-5.21,-.05,1.35,9.37,3.19,8.9,0xeeeae2,whiteBrick)
    roof(m,-5.23,1.38,10.12,9.91,3.12,1.13,0x515054,true)
    // The Snapp slope spans the open walk and the enclosed projecting bay.
    roof(m,5.31,0,12.64,17.59,3.17,1.74,0x49484a)
    for(let i=0;i<4;i++)panel(m,.73+i*2.62,0,8.312,2.62,3.17,whiteBrick,0xe4e5e6)
    for(let i=0;i<4;i++)panel(m,-8.72+i*2.33,0,5.81,2.33,3.12,whiteBrick,0xe4e5e6)
    windowBay(m,1.73,1.25,8.34,1.3,1.27,0x49494a)
    windowBay(m,6.71,.17,8.33,1.4,2.38)
    m.box(6.71,.17,8.391,1.34,1.26,.03,dark)
    windowBay(m,-8.1,.79,5.85,2.42,1.91,dark,2)
    windowBay(m,-2.19,.78,5.85,2.51,1.92,dark,2)
    windowBay(m,-5.44,.09,5.85,2.13,2.52,ivory,2)
    m.box(-5.44,.15,5.92,2.05,.59,.075,ivory)
    // The West Avenue gable and its low accessible landing.
    roof(m,6.69,9.21,3.65,2.43,2.68,.71,0x27272d)
    m.box(8.12,-.05,9.35,6.67,.25,2.16,0xbeb6a6)
    return
  }
  for(const x of [5.28,8.06])m.box(x,.2,10.13,.068,2.52,.068,dark)
  m.box(6.74,2.056,10.43,2.12,.62,.048,0x654030)
  for(const x of [5.91,7.56])m.box(x,2.62,10.43,.029,.443,.028,dark)
  for(const x of [5.5,7.87])m.box(x,.2,10.13,.031,2.52,.033,dark)
  for(let i=0;i<7;i++)m.box(8.52+i*.45,.21,10.39,.039,.96,.055,dark)
  for(const y of [.22,1.14])m.box(9.81,y,10.39,3.45,.035,.041,dark)
  for(let i=0;i<=21;i++)m.box(8.11+i*.161,.21,10.39,.025,.93,.025,dark)
  for(let i=-3;i<=2;i++){
    const x=1.64+i*3.09
    m.box(x,0,12.89,.087,.028,5.2,0xd6d0bf)
    if(i!==2)m.box(x+1.54,0,10.91,2.04,.121,.19,0xb4ac9c)
  }
  for(let i=0;i<7;i++)m.box(9.31,.002,10.84+i*.713,1.53,.028,.084,0xdbd5c8)
}

const jamb=0x202124,flashing=0x36373a,brick=0xaf947b,metalWall=0x49494d
const lowerBays=[-9.12,-6.38,6.38,9.12]

// The September survey caught the upper story in orange sheathing. Keep
// the joints visible without reproducing the contractor's printed wrap.
function snappParapet(m,b,near){
  const f=b.d/2
  for(const [x,w,z,y] of [[-7.86,7.72,f+.09,9.09],[7.86,7.72,f+.09,9.09],[0,8,f+.29,11.04]]){
    if(!near){
      const depth=x===0?.88:.68
      m.box(x,3.78,z-depth/2,w,y-3.78,depth,0xb3755c)
      m.box(x,y,z-depth/2,w+.04,.09,depth+.084,flashing)
      continue
    }
    const n=6
    for(let i=0;i<=n;i++)panel(m,x+w*(i/n-.5),3.8,z+.012,.044,y-3.8,0,0x704a3a)
    for(let j=0;j<3;j++)panel(m,x,4.02+j*2.38,z+.019,w,.052,0,0x744c3b)
    if(x===0)panel(m,0,9.19,z+.019,w,.047,0,0x744c3b)
  }
  if(!near){
    for(const x of lowerBays)windowBay(m,x,4.176,f+.138,2.4,1.856,jamb,3)
    windowBay(m,0,4.169,f+.334,6.46,1.93,jamb,7)
  }else{
    for(const x of lowerBays)m.box(x,5.51,f+.204,2.38,.061,.041,jamb)
    m.box(0,5.547,f+.4,6.434,.061,.041,jamb)
  }
}

function snappEntrance(m,f,near){
  const lip=f+.21,recess=f-.46,hood=lip+.86
  if(!near){
    for(const s of [-1,1])m.box(s*3.125,-.048,lip-.47,1.75,3.83,.94,brick,whiteBrick)
    panel(m,0,-.05,recess,4.5,3.84,whiteBrick,0x826959)
    const arc=(i,z,rise=0)=>{
      const t=i/6-1
      return [2.25*t,2.82+.564*(1-t*t)+rise,z]
    }
    for(let i=0;i<12;i++){
      const a=arc(i,lip),c=arc(i+1,lip)
      const u=arc(i,lip,.135),v=arc(i+1,lip,.135)
      m.face(a,arc(i,recess),arc(i+1,recess),c,0,0x6b5140)
      m.face(u,v,[v[0],3.78,lip],[u[0],3.78,lip],0,0x937a64)
      m.face(a,c,arc(i+1,hood),arc(i,hood),0,i%2?0x956c48:0x896245)
      m.face(u,arc(i,hood,.135),arc(i+1,hood,.135),v,0,0xb28c65)
      m.face(arc(i,hood),arc(i+1,hood),arc(i+1,hood,.135),arc(i,hood,.135),0,0xdbab79)
    }
    m.box(0,-.05,f-.054,4.5,.11,1.024,0xd8cec2,0,66)
    m.box(0,.06,recess+.04,4.5,2.738,.094,jamb)
    for(const s of [-1,1]){
      m.box(s*2.25,-.024,f+.95,.11,2.85,.12,0xc99665)
      m.box(s*2.25,2.821,lip+.473,.168,.137,1.03,0xd2a06d)
      panel(m,s*.57,.222,recess+.095,1.033,1.894,pane,0xbcb9b6)
      panel(m,s*1.67,.165,recess+.095,.986,1.955,pane,0xc3c0bc)
      panel(m,s*1.67,2.212,recess+.095,.986,.512,pane)
    }
    panel(m,0,2.212,recess+.095,2.176,.512,pane)
    return
  }
  for(const s of [-1,1]){
    m.box(s*.047,.15,recess+.105,.042,2.006,.027,0x353638)
    m.box(s*.57,1.012,recess+.11,1.033,.071,.03,jamb)
    m.box(s*.104,.912,recess+.183,.026,.233,.031,0xd1cfc9)
    for(const y of [.921,1.11])m.box(s*.104,y,recess+.137,.021,.025,.089,0xc6c2bb)
  }
}

function snappCorner(m,b,near){
  const {w,d}=b,f=d/2
  m.place(b)
  if(!near){
    m.box(0,3.78,-.295,w,3.777,d-.59,metalWall,steel)
    m.box(0,7.557,-.295,w+.59,.093,d-.59,flashing,0,3,true)
    for(const s of [-1,1])courses(m,s*7.86,-.05,f,7.72,3.83,brick)
    for(const x of lowerBays)windowBay(m,x,1.09,f+.031,2.419,1.885,jamb,2)
  }else for(const x of lowerBays)m.box(x,2.42,f+.092,2.41,.055,.042,jamb)
  snappEntrance(m,f,near)
  snappParapet(m,b,near)
  // Both end walls have paired windows under a white metal band. The
  // walk-through door and high service opening are only on West Avenue.
  for(const s of [-1,1]){
    m.place(shift(b,s*w/2,0,s*Math.PI/2))
    if(!near){
      courses(m,0,-.05,0,d,3.83,brick)
      m.box(-s*1.473,3.78,.061,7.755,3.712,.13,0xebe8e2,steel,0,true)
      for(const u of [2.86,-.33]){
        windowBay(m,-s*u,1.014,.035,2.192,1.88,jamb,2)
        for(const a of [-.68,.68])windowBay(m,-s*u+a,4.698,.162,.91,1.537,jamb)
      }
    }else for(const u of [2.86,-.33])m.box(-s*u,2.352,.097,2.173,.055,.043,jamb)
    if(s===1)continue
    if(!near){
      windowBay(m,-4.27,.063,.023,.98,2.835,jamb)
      windowBay(m,-4.27,3.78,.043,1.049,2.658,jamb)
      m.box(-4.27,.052,.087,.95,.154,.062,jamb)
    }else{
      m.box(-4.27,1.969,.088,.97,.071,.047,jamb)
      m.box(-3.92,.935,.125,.028,.31,.09,0xbab7ae)
    }
  }
  m.place(b)
}

// The full-width metal hall joins the brick returns. Its open loading
// bay is a short, shaded recess with red posts at the jambs.
function snappGarage(m,b,near){
  const {w,d}=b,west=shift(b,-w/2,0,-Math.PI/2)
  const back=-d/2,end=d/2,left=end-4.15,right=end-.05,head=4.09
  const center=(left+right)/2,door=end-8.22
  m.place(west)
  if(!near){
    const run=(a,c,n,y=-.05)=>{
      for(let i=0;i<n;i++)panel(m,a+(i+.5)*(c-a)/n,y,0,(c-a)/n,7.557-y,steel,metalWall)
    }
    run(back,left,7)
    run(left,right,1,head)
    run(right,end,1)
    m.place(shift(west,back,0,-Math.PI/2))
    run(-w,0,7)
    m.place(shift(west,end,-w,Math.PI))
    run(0,d,8)
    m.place(b)
    m.box(0,7.557,-.122,w+.59,.093,d+.244,flashing,0,3,true)
    m.place(west)
    const depth=-.43
    panel(m,center,.04,depth,right-left,head-.04,0,0x16171b)
    m.face([left,.04,0],[left,.04,depth],[left,head,depth],[left,head,0],0,0x37383b)
    m.face([right,.04,depth],[right,.04,0],[right,head,0],[right,head,depth],0,0x303135)
    m.face([left,head,depth],[right,head,depth],[right,head,0],[left,head,0],0,jamb)
    m.face([left,.04,0],[right,.04,0],[right,.04,depth],[left,.04,depth],66,0x89857f,[1,1,.27,.27])
    m.box(center,-.026,.49,right-left+.27,.066,.98,0x9b978e,0,66)
    m.box(door,.015,.016,1.03,2.21,.087,jamb)
    panel(m,door,.057,.064,.886,2.091,0,0x333437)
  }else{
    m.box(0,4.982,.029,d,.047,.066,flashing)
    m.box(back+.056,-.02,.022,.115,7.55,.076,flashing)
    m.box(center,head,.031,right-left+.11,.096,.094,jamb)
    for(const x of [left,right]){
      m.box(x,.04,.025,.1,head-.04,.081,jamb)
      m.box(x,.04,.132,.104,1.51,.104,0x873934)
    }
    m.box(door+.33,.98,.102,.137,.035,.081,0xa09d94)
    m.box(door,.001,.164,1.08,.056,.328,0x9c9993,0,66)
  }
  m.place(b)
}

export function buildWestStreet(m,{b},layer){
  let draw
  if(b.x===275.03&&b.z===54.07)draw=offices
  if(b.x===snappShop.x&&b.z===snappShop.z)draw=snappCorner
  if(b.x===snappWing.x&&b.z===snappWing.z)draw=snappGarage
  if(!draw)return false
  draw(m,b,layer==='details')
  return true
}

// The recessed walk behind the three canopy posts stays open to both doors.
export function addWestStreetColliders(b,rectangle){
  if(b.x===snappShop.x&&b.z===snappShop.z){
    for(const x of [-2.25,2.25])rectangle(b,x,b.d/2+.95,.11,.12)
    return
  }
  if(b.x!==275.03||b.z!==54.07)return
  rectangle(b,10.85,-5.58,2.02,5.44)
  for(const [x,z,w,a] of cedarRuns)rectangle(shift(b,x,z,a),0,0,w,.13)
  for(const z of [7.95,4.13,.94])rectangle(b,11.15,z,.04,.21)
}

export function westStreetPaving(tile,quad){
  function patch(b,points,y,color,finish){
    const vertices=points.map(([x,z])=>{
      const p=shift(b,x,z)
      return [p.x,p.z]
    })
    quad(...vertices,y,color,finish)
  }
  // Short dogleg from the West Avenue parking to the barber's door.
  tile(salon.x,salon.z)
  const front=shift(salon,9.9,0,Math.PI/2)
  patch(front,[[-9.97,2.36],[-1.42,2.36],[-1.42,3.42],[-10.14,3.42]],-.012,0xb0a18b,surface.stone)
  patch(front,[[-2.62,1.59],[-1.42,1.59],[-1.42,2.36],[-2.62,2.36]],-.012,0xb0a18b,surface.stone)
  // Five stalls fan out toward the curb beyond the striped access aisle.
  patch(salon,[[10.12,10.293],[24.66,9.87],[24.66,17.88],[10.12,14.96]],-.017,0x82807d,surface.old)
  for(let i=0;i<=5;i++){
    const x=10.27+i*2.852,v=10.438-i*.085,z=Math.min(v+5.25,12.81+.202*x)
    patch(salon,[[x-.041,v],[x+.041,v],[x+.041,z],[x-.041,z]],-.006,0xe3decf,surface.paint)
  }
  // The September views show an unfinished gravel apron continuing around
  // the corner to the service bay. Both edges taper into the lawn.
  tile(snappShop.x,snappShop.z)
  function skirt(edge,base,side=false){
    const at=(x,z)=>side?[z,x]:[x,z]
    for(let i=1;i<edge.length;i++){
      const [x,z]=edge[i-1],[u,v]=edge[i]
      patch(snappShop,[at(x,base),at(u,base),at(u,v),at(x,z)],-.013,0xa39179,surface.gravel)
    }
  }
  skirt([[-17.72,6.15],[-15.34,8.92],[-12.96,10.58],[-10.21,10.43],[-8.3,8.41],
    [-4.27,9.4],[-1.05,8.75],[2.18,9.16],[5.5,8.59],[9.8,9.19],[12.87,8.4],[14.06,6.73]],5.32)
  skirt([[-33.35,-14.82],[-25.9,-15.42],[-19.52,-15.68],[-12.3,-16.17],[-9.12,-17.92],
    [-5.62,-18.81],[-2.86,-17.38],[.27,-18.42],[3.41,-17.81],[5.32,-17.72]],-11.69,true)
  skirt([[-11.16,12.19],[-6.13,13.57],[-1.91,14.52],[2.44,13.66],[5.32,14.06]],11.69,true)
}
