// Detached garage beside the brick house at the end of Jasper Court.
// The double bay stays open beneath the wall-mounted basketball goal.
import {shift,turn,gable,panel,concrete} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const siding=0xf5f5ef,trim=0xe7e8e4,iron=0x292a2f,shadow=0x424043
const front=5.9,entry=.17,opening=4.84,head=2.145,half=3.46,inner=3.28
const left=entry-opening/2,right=entry+opening/2
const windows=[2.65,-.47]
const walls=[
  [-3.37,0,.18,11.8],[3.37,0,.18,11.8],[0,-5.81,6.56,.18],
  [(left-inner)/2,5.81,inner+left,.18],[(right+inner)/2,5.81,inner-right,.18]
]

function shell(m,b){
  for(const [x,z,w,d] of walls)m.box(x,-.04,z,w,2.475,d,siding,finish.siding)
  m.box(entry,head,5.81,opening,2.435-head,.18,trim,0,0,true)
  gable(m,0,0,7.2,12.17,2.38,1.07,0x656567,siding,trim,finish.siding,finish.shingle)
  // Soft daylight at the sill falls off toward the back of the bay.
  const a=inner-.008
  m.face([-inner,.012,front],[inner,.012,front],[inner,.012,-5.72],[-inner,.012,-5.72],
    concrete,0xa69d91,[1,1,.18,.18])
  m.face([-inner,2.37,-5.72],[inner,2.37,-5.72],[inner,2.37,5.72],[-inner,2.37,5.72],0,shadow)
  panel(m,0,0,-5.713,2*inner,2.37,0,0x343336)
  for(const s of [-1,1]){
    m.face([s*a,0,-s*5.72],[s*a,0,s*5.72],[s*a,2.37,s*5.72],[s*a,2.37,-s*5.72],
      0,shadow,s>0?[.64,1.5,1.3,.5]:[1.5,.64,.5,1.3])
    m.box(s*3.585,2.348,0,.116,.119,12.19,trim,0,0,true)
  }
  // Both of the dark sashes overlook the strip beside the neighboring drive.
  m.place(shift(b,half,0,turn))
  for(const z of windows){
    m.box(-z,.914,.022,1.07,1.286,.088,trim)
    panel(m,-z,.986,.071,.934,1.142,87,0xa7b6b9)
  }
  m.place(b)
  // Keep the backboard and its mounting plate together in the distant layer.
  m.box(entry,2.407,6.013,.535,.411,.253,iron,0,0,true)
  m.box(entry,2.303,6.159,1.137,.745,.073,iron,0,0,true)
  panel(m,entry,2.357,6.201,1.029,.637,0,0x849399)
}

function goal(m){
  panel(m,entry,2.406,6.207,.506,.344,0,iron)
  panel(m,entry,2.438,6.213,.444,.279,0,0x9ba6a6)
  m.box(entry,2.381,6.272,.158,.072,.167,iron,0,0,true)
  // Hollow rolled rim with an open, tapered mesh below.
  const point=(i,r,y)=>[entry+Math.cos(i*Math.PI/6)*r,y,6.583+Math.sin(i*Math.PI/6)*r]
  for(let i=0;i<12;i++){
    const rim=j=>[point(j,.245,2.451),point(j,.245,2.426),point(j,.22,2.426),point(j,.22,2.451)]
    const a=rim(i),b=rim(i+1)
    for(let k=0;k<4;k++){
      const t=(k+1)%4
      m.face(a[k],b[k],b[t],a[t],0,0x9f492f)
    }
    for(const s of [-1,1]){
      const x=i+s*.032
      m.face(point(x,.233,2.432),point(x+.079,.233,2.432),
        point(x+s+.116,.138,2.122),point(x+s,.138,2.122),0,0xc4bdb0)
    }
  }
}

function details(m,b){
  goal(m)
  for(const s of [-1,1]){
    const x=entry+s*2.903
    // Black carriage lights flank the bay.
    m.box(x,1.948,5.963,.103,.246,.129,iron)
    m.box(x,1.96,6.071,.142,.161,.131,0xbfae91,0,0,true)
    for(const y of [1.918,2.117])m.box(x,y,6.071,.192,.048,.177,iron,0,0,true)
    m.box(entry+s*2.477,.025,5.928,.112,2.187,.098,trim)
    for(const z of [-5.847,5.847])m.box(s*3.426,.006,z,.122,2.424,.145,trim)
    // Track and raised overhead door leave the full opening clear.
    m.box(entry+s*2.45,2.173,4.572,.062,.062,2.309,0x646662,0,0,true)
    m.box(s*3.534,.058,-5.792,.083,2.318,.092,trim)
    m.box(s*3.61,.025,-5.792,.245,.089,.107,0xbabbb7)
  }
  m.box(entry,2.186,4.656,opening,.061,2.112,0x777773,0,0,true)
  for(const z of [4.128,4.656,5.184])m.box(entry,2.156,z,4.79,.032,.043,0x65635f,0,0,true)
  m.box(entry,2.151,5.951,5.064,.082,.062,trim)
  m.place(shift(b,half,0,turn))
  for(const z of windows){
    m.box(-z,1.524,.082,.94,.046,.028,trim)
    m.box(-z,.871,.044,1.131,.064,.16,trim)
  }
  m.place(shift(b,inner-.014,0,-turn))
  for(const z of windows){
    panel(m,z,.914,0,1.07,1.286,0,0x71706d)
    panel(m,z,.986,.006,.934,1.142,87,0xc2c9ce)
    m.box(z,1.524,.016,.94,.046,.024,0x787775)
    m.box(z,.875,.045,1.131,.062,.108,0x777570)
  }
  m.place(b)
}

// The white gate runs diagonally from the rear corner of the house to the
// garage's east wall. Use the same line for the panels and collision.
const gate=[-4.0645,7.09175,Math.hypot(1.209,2.8235),.115,Math.atan2(2.8235,1.209)]
function privacyGate(m,b,near){
  const [x,z,w,,a]=gate
  m.place(shift(b,x,z,a))
  const posts=[-w/2,-.459,w/2]
  if(!near){
    m.box(0,.061,0,w,1.512,.077,0xf0efec)
    for(const y of [.084,1.503])m.box(0,y,0,w-.085,.093,.099,trim)
    for(const u of posts)m.box(u,-.031,0,.125,1.719,.123,trim)
  }else{
    for(const u of posts)m.box(u,1.682,0,.163,.06,.162,siding)
    for(let i=1;i<17;i++)panel(m,w*(i/17-.5),.184,.044,.01,1.313,0,0xd2d1cb)
    for(const y of [.332,1.256])m.box(-w/2+.112,y,.062,.202,.034,.024,iron)
    m.box(-.54,1.109,.062,.22,.055,.031,iron)
  }
  m.place(b)
}

function driveway({patch}){
  // The long edge follows x=11.24 in the house frame so both paths join.
  const edge=z=>-3.13552+.03381288*z
  const slab=(l,r,h,c)=>patch([l[0],l[1],r[1],r[0]],h,c,surface.stone)
  const station=(z,x)=>[[edge(z),z],[x,z]]
  const end=x=>[x,29.673+.016239*x]
  const rows=[station(front,3.301),station(10.67,3.67),station(15.17,3.869),
    station(19.95,3.79),station(24.42,3.38),station(28.08,2.982),[end(-2.616),end(3.259)]]
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i]
    slab(a,b,.012,i%2?0xbeb4a4:0xc0b6a7)
    if(i>1)slab(a,a.map(([u,v])=>[u,v+.021]),.016,0x94897a)
  }
}

export const jasperGarage={
  x:185.70,z:-24.42,angle:2.81609,open:true,plan:driveway,
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else shell(m,b)
    privacyGate(m,b,near)
  },
  collide(solid){
    for(const wall of walls)solid(...wall)
    solid(...gate)
  }
}
