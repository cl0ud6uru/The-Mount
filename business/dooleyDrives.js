// Bardstown below Lloyd House. All stations are in the house's own frame.
// The two street edges follow the surveyed 7.9 m roadway, including its bend.
import {shift} from './kit.js'
import {surface} from '../pavement.js'

const mix=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)]
const asphalt=0x726f6c,cement=0xb9ae9d,grass=0x788748
const brickEdge=x=>26.758+.06319*x
const dormerEdge=x=>x<10.493?14.999+.04742*x:14.995+.04779*x
const mailbox=[-5.03,25.47]
const postFrame=b=>shift(b,...mailbox,-.062)

// The joints follow the two sides independently where the walk widens.
function panels(patch,a,b,c,d,n,h=.022,tint=cement){
  patch([a,b,c,d],h,tint,surface.stone)
  const half=.011/Math.hypot(b[0]-a[0],b[1]-a[1])
  for(let j=1;j<n;j++){
    const t=j/n
    patch([mix(a,b,t-half),mix(a,b,t+half),mix(d,c,t+half),mix(d,c,t-half)],
      h+.004,0x8c8175,surface.stone)
  }
}

function brickPlan({patch}){
  // The low grass fills the old square patches outside the garage slab.
  patch([[-16.85,7.12],[14.9118,7.12],[14.5885,brickEdge(14.5885)],[-16.85,brickEdge(-16.85)]],
    -.004,grass,surface.grass)
  // Two single-width drives open into a shared turning apron. Keep a wedge
  // of planted ground around the utility pole and another by the mailbox.
  const apron=(a,b,c,d,n)=>panels(patch,a,b,c,d,n,.01,0xbeb4a2)
  const crossing=[]
  for(const [l,r,z,L,R,x,u] of [
    [-11.76,-7.78,9.89,-12.07,-7.64,-12.82,-7.75],
    [-.2,3.71,10.49,-.43,3.91,-1.6,3.8]
  ]){
    apron([r,z],[R,17.26],[L,17.26],[l,z],2)
    apron([R,17.26],[R,22.41],[L,22.41],[L,17.26],1)
    apron([R,22.41],[u,brickEdge(u)+.046],[x,brickEdge(x)+.046],[L,22.41],2)
    const t=(11.21-z)/(17.26-z)
    crossing.push(x<-5?mix([r,z],[R,17.26],t):mix([l,z],[L,17.26],t))
  }
  // Continue the transverse bays right up to the recessed thresholds.
  apron(crossing[0],crossing[1],[-.43,17.26],[-7.64,17.26],2)
  panels(patch,[-4.72,6.18],[-4.72,11.3],[-6.03,11.3],[-6.03,6.18],3,.016)
  panels(patch,[6.27,5.47],[6.27,11.83],[4.81,11.83],[4.81,5.47],4,.016)
  patch([[3.74,11.83],[6.27,11.83],[5.78,13.36],[3.74,13.36]],.016,cement,surface.stone)
  // Start exactly on the museum walk, skirt the mapped pole, then meet the
  // gray house walk. Its angle differs by just under one degree.
  const walk=[
    [[-16.82826,20.57410],[-16.84734,21.97097]],
    [[-12.07,19.83],[-12.07,21.35]],
    [[-7.64,19.37],[-7.64,20.89]],
    [[-.43,20.01],[-.43,21.53]],
    [[3.91,20.63],[3.91,22.17]],
    [[14.6593,23.1809],[14.6307,25.0007]]
  ]
  for(let i=1;i<walk.length;i++){
    const [a,d]=walk[i-1],[b,c]=walk[i]
    panels(patch,a,b,c,d,Math.round((b[0]-a[0])/1.46))
  }
  // Worn grass inside the shallow, round-cornered post surround.
  const frame=postFrame({x:0,z:0,angle:0})
  const p=(u,v)=>{
    const {x,z}=shift(frame,u,v)
    return [x,z]
  }
  patch([p(-.42,-.30),p(.92,-.30),p(1.16,-.05),p(-.66,-.05)],.003,0x846e57,surface.grass)
  patch([p(-.66,-.05),p(1.16,-.05),p(1.16,.60),p(-.66,.60)],.003,0x846e57,surface.grass)
}

function dormerPlan({patch}){
  const curb=x=>10.5+.04742*x
  // The darker shoulder begins just before the porch. The private lane
  // curves in past the fence and opens into the existing rear hardstanding.
  patch([[-8.1,6.8],[5.19,6.8],[5.19,11.1],[-8.1,10.35]],-.003,grass,surface.grass)
  patch([[5.19,-2.76],[12.77,-2.76],[13.12,11.3],[5.19,11.1]],-.003,grass,surface.grass)
  const lane=(a,b,c,d)=>patch([a,b,c,d],.006,asphalt,surface.old)
  lane([11.59,-10.9],[17.03,-10.54],[15.46,-1.14],[11.57,-1.14])
  lane([11.57,-1.14],[15.46,-1.14],[16.17,7.27],[12.36,7.27])
  lane([12.36,7.27],[16.17,7.27],[17.15,curb(17.15)],[11.73,curb(11.73)])
  lane([-6.52,curb(-6.52)],[17.15,curb(17.15)],[17.15,dormerEdge(17.15)+.04],[-7.55,dormerEdge(-7.55)+.04])
  panels(patch,[1.025,7.78],[.575,curb(.575)],[-1.475,curb(-1.475)],[-1.025,7.78],2,.016,0xad9f8f)
  panels(patch,[7.11,-2.75],[7.27,curb(7.27)],[6.17,curb(6.17)],[6.01,-2.75],8,.016)
  for(const [l,r,n] of [[-8.1,11.73,13],[11.73,17.15,2]]){
    const a=curb(l),b=curb(r)
    panels(patch,[l,a],[r,b],[r,b+1.82],[l,a+1.82],n,.022,l<0?cement:0xafa794)
  }
  patch([[6.78,13.59],[7.22,13.54],[7.61,13.86],[7.16,14.12]],.012,0x575453,surface.old)
}

// The warning diamond is strapped to the existing timber utility pole.
// Face it toward drivers approaching the signals from the southeast.
function warning(m,b){
  m.place(shift(b,-5.393,21.391,1.39))
  for(const y of [2.77,3.39])m.box(0,y,.144,.128,.058,.13,0x564b3d)
  const point=(i,r,z)=>[[0,3.08-r,z],[r,3.08,z],[0,3.08+r,z],[-r,3.08,z]][i%4]
  for(let i=0;i<4;i++)m.face(point(i,.65,.209),point(i,.65,.181),
    point(i+1,.65,.181),point(i+1,.65,.209),0,0x7b776e)
  m.face(...[3,2,1,0].map(i=>point(i,.65,.181)),0,0x99968e)
  for(const [r,z,tint] of [[.65,.209,0x473c29],[.606,.216,0xe9a62f]])
    m.face(...[0,1,2,3].map(i=>point(i,r,z)),0,tint)
  m.box(0,2.785,.231,.22,.59,.025,0x252526)
  for(const [y,tint] of [[3.265,0xbf382a],[3.08,0xf5c74b],[2.895,0x328266]]){
    const p=i=>[.074*Math.cos(i*Math.PI/4),y+.074*Math.sin(i*Math.PI/4),.249]
    for(let i=1;i<7;i+=2)m.face(p(0),p(i),p(i+1),p(i+2),0,tint)
  }
}

function brickDraw(m,b,near){
  if(!near)return
  warning(m,b)
  const frame=postFrame(b)
  m.place(frame)
  const taupe=0x898174,cap=0xaaa292
  m.box(0,-.03,0,.133,1.1,.136,taupe)
  m.box(0,.91,.124,.175,.106,.68,taupe)
  m.box(0,1.014,.13,.269,.181,.591,0x665f57)
  // Rolled metal roof, rounded end caps and a small folded flag.
  const at=(i,z)=>[.136*Math.cos(i*Math.PI/8),1.194+.136*Math.sin(i*Math.PI/8),z]
  for(let i=0;i<8;i++){
    m.face(at(i,-.166),at(i+1,-.166),at(i+1,.426),at(i,.426),0,cap)
    m.face([0,1.194,.426],at(i,.426),at(i+1,.426),null,0,taupe)
    m.face([0,1.194,-.166],at(i+1,-.166),at(i,-.166),null,0,taupe)
  }
  m.box(0,1.027,.429,.24,.168,.016,taupe)
  m.box(0,1.212,.451,.083,.028,.056,0x564f43)
  m.box(.14,1.114,.173,.018,.033,.272,0x935446)
  m.box(.144,1.114,.085,.021,.077,.097,0xb24c3a)
  for(const s of [-1,1])for(let i=0;i<3;i++)
    m.box(.25+s*.916,.002,.046+.23*i,.078,.046,.221,0x968471)
  for(let i=0;i<6;i++)m.box(.25+(i-2.5)*.229,0,-.308,.218,.049,.088,0xa5917d)
  for(const s of [-1,1]){
    m.place(shift(frame,.25+s*.795,-.18,-s*.79))
    m.box(0,.002,0,.338,.047,.081,0xb09b89)
  }
  m.place(b)
}

export const brickDrives={
  plan:brickPlan,draw:brickDraw,
  collide(solid,post){post(...mailbox,.158)}
}
export const dormerDrives={plan:dormerPlan}
