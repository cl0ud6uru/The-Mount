// Hand-built North Bardstown Road frontages. Dimensions in metres, with the
// original survey centre as origin and local +Z facing the street.
import * as THREE from 'three';
import {sculpture} from './sissyPatio.js';

const white=0xf6f2e7, iron=0x202126, slate=0x44464d, glass=64, darkGlass=71;
const steel=2, wall=62, siding=63, plants=78, flowers=79, vent=5, fan=6, door=68;
const halfPi=Math.PI/2;

function shift(b,x,z,angle=0) {
  const c=Math.cos(b.angle),s=Math.sin(b.angle);
  return {x:b.x+x*c+z*s,z:b.z+z*c-x*s,angle:b.angle+angle};
}
function panel(m,x,y,z,w,h,skin,col=0xffffff) {
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,col);
}
function roofUnit(m,x,y,z) {
  m.box(x,y,z,1.85,.17,1.76,slate);
  m.box(x,y+.16,z,1.69,.82,1.61,0xd6d6d2,vent,fan);
}
function doors(m,x,y,z,w,h) {
  m.box(x,y,z,w,h,.13,iron);
  for(const sign of [-1,1]) {
    panel(m,x+sign*w*.24,y+.1,z+.069,w*.45,h-.18,darkGlass);
    m.box(x+sign*.079,y+.81,z+.12,.033,.49,.042,white);
  }
}
function pitched(m,x,z,w,d,y,rise,col,trim=white){
  const a=[x-w/2,y,z+d/2],b=[x+w/2,y,z+d/2];
  const c=[x+w/2,y,z-d/2],e=[x-w/2,y,z-d/2];
  const f=[x,y+rise,z+d/2],g=[x,y+rise,z-d/2];
  m.face(a,b,f,null,0,trim);m.face(c,e,g,null,0,trim);
  m.face(e,c,b,a,0,trim);
  m.face(a,f,g,e,steel,col);m.face(f,b,c,g,steel,col);
  for (const s of [-1,1])m.box(x+s*w/2,y-.16,z,.13,.21,d,trim);
}
function shrub(m,x,z,size) {
  const n=8;
  for(const [y,r,h] of [[.03,.55,.47],[.45,.44,.44],[.86,.33,.36]]) {
    const p=(i,t)=>[x+Math.sin(i*2*Math.PI/n)*(r-.132*t)*size,(y+t*h)*size,z+Math.cos(i*2*Math.PI/n)*(r-.132*t)*size];
    for(let i=0;i<n;i++) {
      m.face(p(i,0),p(i+1,0),p(i+1,1),p(i,1),plants);
      m.face(p(i,1),p(i+1,1),[x,(y+h+.04)*size,z],null,plants);
    }
  }
}
function funeral(m,b) {
  const stone=0x808582,steps=0x65615f;
  m.place(b);
  // Main house, projecting east chapel, rear loading canopy.
  m.box(-3.795,-.07,.75,14.85,7.73,19.67,stone,wall,0);
  m.box(7.425,-.07,3.55,7.59,7.88,25.27,stone,wall,0);
  m.box(-3.795,7.62,.75,15.23,.22,20.07,white);
  m.box(-3.795,7.84,.75,14.89,.21,19.8,0xdcd5c8);
  pitched(m,7.425,3.55,7.9,25.67,7.79,1.36,0xdedbd2,stone);
  for(const s of [-1,1]){
    const x=7.425+s*1.965;
    m.face([x-1.988,8.41+s*.69,16.411],[x+1.988,8.41-s*.69,16.411],
      [x+1.988,8.63-s*.69,16.411],[x-1.988,8.63+s*.69,16.411],0,white);
  }
  m.box(2.77,3.88,-12.54,6.1,.28,7.33,0xaba499,0,steel,true);
  for (const x of [.02,5.5])m.box(x,0,-15.82,.33,3.95,.33,white);
  for(const x of [-7,-2.8])roofUnit(m,x,8.05,-6.1);

  // White paired sashes and layered cornices.
  const windowPair=(x,y,z,w=1.83)=>{
    m.box(x,y,z,w,.068,.31,white);
    m.box(x,y+.08,z,w-.12,2.07,.173,white);
    for(const s of [-1,1]) {
      const u=x+s*w*.211;
      panel(m,u,y+.191,z+.091,w*.365,1.84,glass,0xc1cbd1);
      m.box(u,y+1.04,z+.104,w*.37,.064,.075,white);
      m.box(u,y+.182,z+.106,.022,1.84,.024,white);
    }
    m.box(x,y+2.119,z,w+.16,.162,.26,white);
    m.box(x,y+2.282,z,w+.28,.065,.316,white);
  };
  for(const x of [-8.47,.875])for(const y of [1.27,4.993])windowPair(x,y,10.659);
  windowPair(-3.79,4.496,10.659,2.29);
  for(let i=0;i<11;i++)m.box(-10.81+i*1.4,7.35,10.67,.13,.34,.34,white);
  // Wrought-iron balcony, posts, pickets and scroll-like cross bars.
  m.box(-3.79,.68,10.69,2.13,2.94,.178,white);
  doors(m,-3.79,.692,10.79,1.416,2.75);
  m.box(-3.79,3.97,11.45,4.31,.229,2.12,iron,0,0,true);
  for(const x of [-5.62,-1.96]){
    m.box(x,.69,12.22,.11,3.32,.11,iron);
    m.box(x-.091,.69,12.22,.039,3.32,.039,iron);
    for(let y=.71;y<4;y+=.43)m.box(x-.038,y,12.22,.221,.036,.11,iron);
    m.box(x,4.199,11.47,.067,.825,.05,iron);
    m.box(x,4.986,11.47,.069,.061,1.86,iron);
    for(let j=0;j<=8;j++)m.box(x,4.19,10.67+j*.215,.038,.826,.038,iron);
  }
  for(const y of [4.26,4.925,5.054])m.box(-3.79,y,12.278,3.926,.045,.063,iron);
  for(let i=0;i<=19;i++){
    const x=-5.634+i*.194;
    m.box(x,4.16,12.28,.029,.926,.037,iron);
    m.box(x,4.55,12.28,.077,.08,.057,iron);
  }
  m.box(-3.79,-.06,11.576,4.61,.75,2.054,steps);
  for(let i=0;i<4;i++)m.box(-3.79,-.04,12.733+i*.319,2.17,.599-.147*i,.329,steps);
  m.box(-3.79,-.04,15.34,1.96,.058,2.997,0xb2a598);
  for(const x of [-9.84,-6.16,.398,2.71])shrub(m,x,11.83,x===.398?1.8:1.18);
  for(const x of [-7.9,.019])m.box(x,.02,12.683,4.6,.36,.69,0xf2dfcd,flowers,flowers);
  m.box(-8.04,.701,14.43,3.79,1.034,.126,iron);
  for(const x of [-9.883,-6.197])m.box(x,0,14.43,.104,1.85,.11,iron);

  m.place(shift(b,11.234,2.7,halfPi));
  for(const x of [-6.9,-3,1,5.3,8.7])windowPair(x,1.21,.054,1.49);
  m.place(shift(b,-11.231,.36,-halfPi));
  for(const x of [-7.1,-2.61,3.05,7.2])for(const h of [1.27,4.95])windowPair(x,h,.034,1.53);
}

// On the West Street side the positive X axis runs toward the back lot.
const patio=b=>shift(b,9.4,0,halfPi);
const tableLength=1.67, timber=0x392e28;
const tables=[-9.67,-6.24,-2.81,.62,4.05].flatMap(x=>[[x,1.99],[x,4.42]]);
const plaque=[11.25,13.56,.46,.27];
const rails=[[-2.87,5.62,17.06,.05],[-11.4,2.81,.05,5.62],[5.66,3.41,.05,4.42]];
const posts=[.24,5.49].flatMap(z=>[-8.4,-3.82,.76,5.34].map(x=>[x,z]));
const serviceFence=[[7.69,-19.56,8.1,.14],[11.67,-15.54,.14,8.04],[3.71,-15.54,.14,8.04]];
const pylon=b=>shift(b,-30.48,16.17,-1.19);

function planter(m,x,y,z) {
  const point=(angle,r,h)=>[x+Math.sin(angle)*r,y+h,z+Math.cos(angle)*r];
  for(let j=0;j<16;j++){
    const a=j*Math.PI/8,b=a+Math.PI/8;
    m.face(point(a,.17,0),point(b,.17,0),point(b,.32,.35),point(a,.32,.35),0,iron);
    m.face(point(a,.17,0),[x,y,z],point(b,.17,0),null,0,iron);
    m.face(point(a,.32,.35),point(b,.32,.35),[x,y+.68,z],null,plants);
    // Overlapping leaves spill over the lip, alternating long and short tips.
    const r=.42+.053*Math.cos(7*a),tip=.18+.19*Math.sin(5*a);
    const l=point(a-.12,r,.42),h=point(b+.12,r,.42);
    m.face(l,h,point(b,.12,.69),point(a,.12,.69),j%3===0?flowers:plants);
    m.face(point(a+.22,r-.08,tip),h,l,null,plants);
  }
}

function wingWalk(m) {
  // The brick path flares against the mural, then bends into the narrow alley.
  // Each cross section gives the depth and the two edges between the walls.
  const walk=[[14.4,-11.33,-9.78],[13.35,-11.32,-9.71],[12.55,-11.28,-9.54],
    [10.55,-11.28,-9.47],[8.46,-11.31,-9.54],[6.53,-11.12,-9.49],
    [4.24,-11.04,-9.49],[1.73,-11.16,-9.61],[-.78,-11.25,-9.7],
    [-3.29,-11.19,-9.64],[-5.8,-11.09,-9.54],[-8.31,-11.09,-9.54],
    [-10.82,-11.24,-9.69],[-13.25,-11.36,-9.81]];
  for(let i=1;i<walk.length;i++){
    const [z,l,r]=walk[i-1],[Z,L,R]=walk[i];
    m.face([l,.085,z],[r,.085,z],[R,.085,Z],[L,.085,Z],67,white);
    m.face([l,.085,z],[L,.085,Z],[L,0,Z],[l,0,z],0,0x8b4632);
    m.face([r,0,z],[R,0,Z],[R,.085,Z],[r,.085,z],0,0x8b4632);
  }
}

function brewery(m,b) {
  const orange=0xe27644,cap=0x8b4632,block=0xb9a289,stone=4;
  m.place(b);
  m.box(0,-.075,0,18.79,3.91,23.24,orange,siding);
  m.box(0,3.83,0,18.89,.13,23.36,slate);
  m.box(0,3.96,0,18.8,.05,23.21,0xbcbdbb,0,steel);
  roofUnit(m,5.6,4.01,-8.7);
  roofUnit(m,-3.3,4.01,-6);
  for(const [x,z,w,d] of serviceFence) {
    m.box(x,-.04,z,w,.38,d,0x91877d);
    m.box(x,.34,z,w,1.61,d,0x3f3634,siding);
  }

  // Three storefront bays below a continuous, ribbed orange parapet.
  for(let i=-2;i<=2;i++){
    const x=i*3.76;
    m.box(x,2.72,10.52,3.76,1.8,2.68,orange,steel);
    m.box(x,.02,11.68,3.76,2.7,.16,block,stone);
  }
  m.box(0,4.52,10.52,18.94,.07,2.78,cap);
  for(const x of [-9.09,-3.04,3.04,9.09])m.box(x,0,11.81,.45,2.72,.29,0x66615e,stone);
  // Aligned transoms above the broad picture window and paired doors.
  const pane=81;
  m.box(-6.1,.75,11.81,3.56,2,.1,iron);
  panel(m,-6.1,.82,11.87,3.4,1.89,pane);
  m.box(0,.104,11.88,3.4,2.61,.13,iron);
  panel(m,0,.21,11.95,3.25,2.43,pane);
  for(const s of [-1,1]){
    m.box(-6.1+s*.97,.8,11.89,.065,1.92,.06,iron);
    m.box(s*.91,.1,11.97,.074,2.55,.08,iron);
    m.box(s*.079,.91,12,.033,.49,.042,white);
  }
  m.box(-6.1,2.13,11.89,3.48,.06,.06,iron);
  m.box(0,2.13,11.97,3.37,.06,.08,iron);
  m.box(0,.1,11.97,.067,2.03,.08,iron);
  m.box(2.04,2.75,12.34,13.72,.19,1.32,0x37383a,0,0,true);
  m.box(2.09,2.94,12.07,8.55,.11,.075,iron);
  for(const x of [-4.48,8.55]){
    m.face([x,3.47,11.87],[x,2.94,12.93],[x,2.97,12.93],[x,3.50,11.87],0,slate);
    m.face([x,3.50,11.87],[x,2.97,12.93],[x,2.94,12.93],[x,3.47,11.87],0,slate);
  }
  function overhead(x,z,w) {
    m.box(x,.06,z,w,2.68,.14,iron);
    panel(m,x,.14,z+.079,w-.17,2.52,pane);
    for(let j=1;j<5;j++)m.box(x,.12+.51*j,z+.09,w-.05,.065,.055,iron);
    for(const dx of [-1,1])m.box(x+dx*w/6,.1,z+.09,.06,2.56,.048,iron);
  }
  overhead(6.1,11.83,3.53);

  // Red brick paths meet the existing sidewalk and leave the curb bay open.
  wingWalk(m);
  for(const [x,w] of [[-.68,5.94],[10.22,1.24]]){
    m.box(x,-.04,13,w,.125,2.88,white,0,67);
  }
  // Repeat the fine-grain texture instead of stretching it across the lawn.
  function verge(left,right,near,far,end=far) {
    const n=Math.ceil((right-left)/.78);
    const p=(i,j)=>[left+(right-left)*i/n,.026,near+(far+(end-far)*i/n-near)*j/4];
    for(let i=0;i<n;i++)for(let j=0;j<4;j++)
      m.face(p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j),73,0xa3c268);
  }
  verge(2.28,9.62,11.58,14.4);
  verge(10.82,15.17,11.49,14.42);
  m.box(7.62,.01,18.36,.08,1.04,.08,iron);
  m.box(7.62,1.05,18.36,.29,.31,.54,iron);
  m.box(7.77,1.21,18.37,.022,.088,.23,0xd34034);

  m.place(patio(b));
  m.box(-10.48,.01,.01,2.52,2.71,.12,block,stone);
  m.box(-10.52,2.72,.016,2.68,1.8,.16,orange,steel);
  m.box(-10.52,4.52,.04,2.78,.07,.2,cap);
  for(const x of [-6.48,-.92])overhead(x,.04,4.54);
  doors(m,3.51,.06,.08,2.11,2.68);
  doors(m,7.13,.03,.08,2.5,2.69);
  m.box(7.13,2.77,.54,3.96,.16,1.19,iron,0,0,true);
  m.box(7.13,-.04,5.51,2.41,.08,11.1,0xc0b3a0);
  // Black-stained pergola and twin rows of picnic tables.
  m.box(-2.87,-.04,2.85,17.27,.11,5.83,0xba9c7a);
  verge(-11.49,5.94,5.73,6.96,9.16);
  for(const [x,z] of posts)m.box(x,.07,z,.16,2.65,.16,timber);
  for(const z of [.24,5.49])m.box(-1.53,2.72,z,14.55,.19,.18,timber);
  for(let i=0;i<32;i++)m.box(-8.78+i*.47,2.91,2.85,.13,.17,5.9,timber);
}

function breweryDetails(m,b) {
  m.place(b);
  for(const x of [-8.28,-3.93,-2.24,2.24,3.93,8.28]){
    m.box(x,1.82,11.84,.12,.27,.18,iron);
    m.box(x,1.81,11.88,.105,.02,.1,0xffe3a9);
  }
  planter(m,7.93,.1,16.92);
  // A hanging basket on the utility pole between the patio and the corner.
  m.box(15.24,3.77,15.68,.063,.06,.85,iron);
  m.box(15.24,3.01,16.07,.042,.79,.04,iron);
  planter(m,15.24,2.51,16.07);

  // The angled information plaque is in the grass, clear of the brick path.
  const [px,pz,w,d]=plaque;
  m.box(px,.02,pz,.075,.84,.075,iron);
  const plate=(x,z,h)=>[px+x,.86-.75*z+h,pz+z];
  const inset=(l,r,D,h,col)=>m.face(plate(l,D,h),plate(r,D,h),plate(r,-D,h),plate(l,-D,h),0,col);
  inset(-w/2,w/2,d/2,0,0xc6a276);
  inset(-.21,.21,.119,.004,slate);
  inset(.092,.19,.09,.008,white);
  m.face(plate(-w/2,-d/2,0),plate(w/2,-d/2,0),plate(w/2,d/2,0),plate(-w/2,d/2,0),0,iron);
  m.box(11.5,.77,11.435,.29,.21,.03,white);
  m.box(11.5,.86,11.454,.29,.032,.015,slate);

  m.place(patio(b));
  m.box(8.65,1.16,.09,.38,.83,.19,0xca6037);
  for(const x of [8.56,8.75])m.box(x,.02,.068,.048,1.14,.058,0xad5230);
  const {rod}=sculpture(m,0,0);
  for(const [x,z] of posts){
    // The end braces span the patio. Interior braces meet the long beams.
    const end=x===-8.4||x===5.34;
    const top=end?[x,2.98,z+(z<1?.72:-.72)]:[x+.65,2.8,z];
    rod([x,2.18,z],top,.075,.075,timber,4);
  }
  for(const z of [1.93,4.29]){
    m.box(-1.53,2.89,z,14.55,.03,.03,iron);
    for(let i=0;i<19;i++){
      const x=-8.31+i*.75;
      m.box(x,2.76,z,.038,.14,.038,iron);
      m.box(x,2.68,z,.082,.09,.082,0xffe6a8,0,0,true);
    }
  }
  for(const [x,z,w,d] of rails) {
    for(let j=0;j<5;j++)m.box(x,.21+j*.22,z,w,.035,d,iron);
    const n=Math.ceil(Math.max(w,d)/1.8);
    for(let j=0;j<=n;j++)m.box(x+w*(j/n-.5),.07,z+d*(j/n-.5),.055,1.05,.055,iron);
  }
  for(const [x,z] of tables) {
    m.box(x,.84,z,.78,.076,tableLength,0x53504d);
    for(const s of [-1,1]) {
      m.box(x+s*.66,.47,z,.32,.074,tableLength,0x53504d);
      m.box(x,.41,z+s*.61,1.59,.11,.085,iron);
      for(const k of [-1,1])m.box(x+s*.33,.07,z+k*.61,.08,.77,.09,iron);
    }
  }
}

// Use the same local measurements for posts, rails and benches as for the
// render mesh, leaving the entrance at the back of the patio open to walkers.
export function addDowntownColliders(circle,polygon,buildings) {
  const rectangle=(f,x,z,w,d)=>{
    polygon([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
      const p=shift(f,x+u*w/2,z+v*d/2);
      return [p.x,p.z];
    }));
  };
  for(const b of buildings) {
    const model=match(b);
    if(model===dairy){
      const {x,z}=pylon(frame(b,model));
      circle(x,z,.54);
    } else if(model===brewery) {
      const front=frame(b,model),side=patio(front);
      for(const fence of serviceFence)rectangle(front,...fence);
      for(const rail of rails)rectangle(side,...rail);
      for(const [x,z] of posts)rectangle(side,x,z,.16,.16);
      for(const [x,z] of tables)rectangle(side,x,z,1.64,tableLength);
      rectangle(front,...plaque);
      rectangle(front,7.62,18.36,.29,.54);
    }
  }
}

function dairy(m,b) {
  const terracotta=0xd86c45,red=0xb52f36,cream=0xe2c9af;
  m.place(b);
  // The street-facing entrance is opposite the short service yard.
  m.box(0,-.06,.19,16.19,4.366,17.05,cream,wall);
  m.box(0,.07,.19,16.28,.634,17.117,0xba9779);
  m.box(0,3.3,.19,16.41,1.274,17.192,terracotta,steel);
  m.box(0,4.501,.19,16.54,.163,17.286,slate);
  m.box(0,3.258,.19,16.525,.138,17.302,iron);
  for(const x of [-5.92,-3.29,3.29,5.92]){
    m.box(x,.737,8.765,2.41,2.26,.172,white);
    panel(m,x,.846,8.857,2.234,2.051,darkGlass);
  }
  doors(m,0,.039,8.756,2.381,2.92);
  m.box(0,3.382,8.87,5.977,1.512,.32,white);
  m.box(0,3.018,9.115,7.05,.274,1.22,red,0,0,true);
  for (const x of [-3.258,3.258])m.box(x,.021,9.532,.119,3.046,.121,white);
  for (const [x,z] of [[3.27,-4.638],[3.39,1.859],[-2.85,4.44],[-4.76,-3.7]])roofUnit(m,x,4.664,z);
  m.place(shift(b,8.103,.1,halfPi));
  for(const x of [-6.61,-4.07,-1.53]){
    m.box(x,.699,.062,2.351,2.356,.101,white);
    panel(m,x,.798,.121,2.211,2.146,darkGlass);
  }
  panel(m,5.55,0,.028,1.23,2.388,door);
  m.place(shift(b,-8.15,0,-halfPi));
  panel(m,-1.97,1.05,.054,2.38,1.646,glass);
  m.box(-1.97,1,.161,2.501,.07,.473,slate);
  m.box(-1.97,2.81,.397,3.463,.257,.926,slate,0,0,true);
  m.box(-1.97,2.83,.818,3.543,.195,.129,white);
  for(const x of [-3.68,-.25])m.box(x,0,.73,.158,1.133,.158,0xe6ad33);
  m.box(3.424,.007,.17,1.752,.626,.476,0x988f86,vent);
  // Back service enclosure.
  m.place(b);
  m.box(1.211,.012,-10.34,8.94,1.95,.182,0xbbae9b);
  for(const x of [-3.172,5.591])m.box(x,.012,-9.38,.166,1.95,2.04,0xbbae9b);

  // The pylon stands on the grass triangle at the Flatlick Road fork.
  m.place(pylon(b));
  for(const x of [-.43,0,.43])m.box(x,-.06,0,.19,3.48,.22,iron);
  m.box(0,3.16,0,2.88,1.11,.54,0x29282a);
  m.box(0,4.25,0,.32,2.62,.34,slate);
  m.box(0,4.77,0,3.61,.95,.49,0xcf9f65);
  m.box(0,6.32,0,1.86,1.06,.38,slate);
}

function match(b) {
  if(Math.abs(b.x-255.65)<.25 && Math.abs(b.z-214.18)<.25)return funeral;
  if(Math.abs(b.x-194.85)<.25 && Math.abs(b.z-182.78)<.25)return brewery;
  if(b.name==='Dairy Queen')return dairy;
}
function frame(b,fn) {
  return shift(b,0,0,fn===dairy?Math.PI:fn===brewery?-halfPi:0);
}

export function buildDowntown(m,{b},layer) {
  const fn=match(b);
  if(!fn)return false;
  if(layer==='shell')fn(m,frame(b,fn));
  if(layer==='details'&&fn===brewery)breweryDetails(m,frame(b,fn));
  return true;
}

// The marquee sits on a thin canopy, with the siding visible between the
// letters. Draw the dark returns, warm enamel and rows of inset bulbs.
function marquee(c) {
  c.save();
  c.textAlign='center';c.textBaseline='alphabetic';
  c.font='900 168px Arial, sans-serif';
  const letters='GALLANT FOX';
  for(let i=0;i<letters.length;i++) {
    const x=503+(i-5)*91;
    c.fillStyle='#222022';
    for(let j=12;j>=0;j-=2)c.fillText(letters[i],x+j,963+j*.28,78);
    c.fillStyle='#f4e6cc';
    c.fillText(letters[i],x,963,78);
  }
  const ink=c.getImageData(0,804,1024,192);
  for(let y=12;y<184;y+=12)for(let x=6;x<1018;x+=12) {
    if(ink.data[(y*1024+x)*4]<210)continue;
    c.fillStyle='#bf9355';c.beginPath();c.arc(x,804+y,3.7,0,2*Math.PI);c.fill();
    c.fillStyle='#fffcd8';c.beginPath();c.arc(x,803+y,2.85,0,2*Math.PI);c.fill();
  }
  c.restore();
}

// Original geometric fox crest for the round signs on West Street.
function foxBadge(c) {
  c.save();
  c.translate(224,1260);
  const disk=(r,fill)=>{
    c.fillStyle=fill;c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.fill();
  };
  const patch=(fill,...points)=>{
    c.fillStyle=fill;c.beginPath();
    for(const [x,y] of points)c.lineTo(x,y);
    c.closePath();c.fill();
  };
  const dark='#292830',rust='#de672d',cream='#fcf1da';
  disk(203,dark);disk(197,rust);disk(189,cream);
  patch(dark,[-51,-62],[-63,-155],[63,-155],[51,-62],[97,-60],[75,-42],[-75,-42],[-97,-60]);
  patch(rust,[-52,-84],[52,-84],[51,-67],[-51,-67]);
  for(let i=0;i<2;i++){
    c.scale(-1,1);
    patch(dark,[-1,-40],[49,-48],[106,-86],[92,1],[137,59],[70,58],[97,90],[-1,150]);
    patch(rust,[-1,-28],[46,-35],[94,-68],[78,2],[118,46],[58,42],[-1,117]);
    patch(dark,[15,19],[62,4],[38,31]);
    patch(cream,[7,95],[47,50],[75,52],[4,110]);
  }
  patch(dark,[-26,94],[26,94],[0,123]);
  c.restore();
}

// All the storefronts and roadside signs share one draw call.
export function addDowntownSigns(scene,buildings) {
  const signs=[
    [funeral,-8.04,1.214,14.516,3.61,.897,'McFarland • Troutman • Proffitt','FUNERAL HOME','#f9f6ef','#1a2431'],
    [dairy,0,4.139,9.049,5.832,1.392,'Dairy Queen','GRILL  &  CHILL','#fbfaf3','#bc2131']
  ];
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=2048;
  const c=canvas.getContext('2d'),positions=[],uv=[],indices=[];
  function label(f,y,w,h,left,top,width,height){
    const first=positions.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      positions.push(f.x+(u-.5)*w*Math.cos(f.angle),y+(v-.5)*h,f.z-(u-.5)*w*Math.sin(f.angle));
      uv.push((left+u*width)/canvas.width,1-(top+(1-v)*height)/canvas.height);
    }
    indices.push(first,first+1,first+2,first,first+2,first+3);
  }
  for(const [i,[model,x,y,z,w,h,title,subtitle,bg,ink]] of signs.entries()){
    const item=buildings.find(b=>match(b)===model);
    if(!item)continue;
    const top=i*200+4;
    c.fillStyle=bg;c.fillRect(0,top-4,1024,200);
    c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';
    c.font=subtitle?'bold 109px Georgia':'bold 131px Arial';
    c.fillText(title,512,top+(subtitle?66:102),967);
    if(subtitle){c.font='bold 45px Arial';c.fillText(subtitle,512,top+152,905);}
    label(shift(frame(item,model),x,z),y,w,h,0,top,1024,192);
  }
  const fox=buildings.find(b=>match(b)===brewery);
  if(fox) {
    const front=frame(fox,brewery),side=patio(front);
    marquee(c);
    label(shift(front,2.09,12.12),3.55,8.55,1.56,0,804,1024,192);
    foxBadge(c);
    label(shift(front,-.45,11.966),1.51,.4,.4,16,1052,416,416);
    label(shift(side,6.83,.163),1.5,.4,.4,16,1052,416,416);
    label(shift(side,-10.42,.134),3.59,1.95,1.95,16,1052,416,416);
    label(shift(side,9.93,.081),2.31,2.05,2.05,16,1052,416,416);
  }
  const dq=buildings.find(b=>match(b)===dairy);
  if(dq) {
    const pole=pylon(frame(dq,dairy));
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#eab974';c.beginPath();c.ellipse(738,1170,233,134,-.12,0,Math.PI*2);c.fill();
    c.fillStyle='#c83837';c.beginPath();c.ellipse(738,1170,232,116,-.12,0,Math.PI*2);c.fill();
    c.fillStyle='#fff6e7';c.font='italic bold 182px Georgia';c.fillText('DQ',734,1170);
    c.fillStyle='#363338';c.fillRect(470,1340,536,125);
    c.fillStyle='#fff6e7';c.font='italic bold 88px Arial';c.fillText('Grill & Chill',738,1411,510);
    for(const dir of [-1,1]){
      label(shift(pole,0,.22*dir,dir<0?Math.PI:0),6.85,3.16,1.87,488,1020,500,300);
      label(shift(pole,0,.26*dir,dir<0?Math.PI:0),5.25,3.49,.85,470,1340,536,125);
    }
  }
  // The two smaller boards sit on the north block's portico and porch.
  c.textAlign='center';c.textBaseline='middle';
  const office=buildings.find(b=>b.x===-153.04&&b.z===-165.8);
  if(office) {
    c.fillStyle='#fffbed';c.fillRect(8,1488,324,160);
    c.fillStyle='#292832';c.font='bold 30px Georgia';
    c.fillText('MT. WASHINGTON',170,1521,302);
    c.fillText('GARAGE DOOR CO.',170,1557,302);
    c.fillRect(20,1581,300,3);
    c.font='bold 20px Arial';c.fillText('SALES, SERVICE & INSTALLATION',170,1614,300);
    label(shift(office,-2.09,7.19),1.81,1.37,.7,8,1488,324,160);
  }
  const shop=buildings.find(b=>b.x===-160.75&&b.z===-186.87);
  if(shop) {
    c.fillStyle='#ffffff';c.fillRect(350,1492,374,148);
    c.fillStyle='#263b7c';c.font='900 66px Arial';c.fillText('ALLSTAR',537,1540,355);
    c.font='bold 36px Arial';c.fillText('CONSTRUCTION',537,1601,340);
    label(shift(shop,0,8.71),3.46,1.26,.47,350,1492,374,148);
  }
  const row=buildings.find(b=>b.x===222.1&&b.z===194.13);
  if(row){
    c.save();c.translate(877,1619);c.fillStyle='#f5f0ec';
    for(let i=0;i<2;i++) {
      c.scale(-1,1);
      c.beginPath();c.moveTo(6,9);
      c.bezierCurveTo(1,-81,83,-48,135,-121);
      c.quadraticCurveTo(115,-62,71,-53);
      c.lineTo(132,-82);c.quadraticCurveTo(115,-45,59,-37);
      c.lineTo(117,-50);c.quadraticCurveTo(92,-19,48,-22);
      c.lineTo(91,-16);c.quadraticCurveTo(70,-5,38,-10);
      c.quadraticCurveTo(19,-3,6,9);c.fill();
    }
    c.restore();
    label(shift(row,18.126,9.94,halfPi),1.56,4.21,2.3,738,1490,278,149);
  }
  const lounge=buildings.find(b=>b.x===275.03&&b.z===54.07);
  if(lounge){
    c.fillStyle='#54372d';c.fillRect(5,1656,428,132);
    c.fillStyle='#fff6e7';c.font='bold 40px Georgia';c.fillText('BEAUTY LOUNGE',219,1692,400);
    c.font='22px Georgia';c.fillText('Mount Washington',219,1730);
    c.fillRect(112,1755,212,2);
    label(shift(lounge,6.74,10.47),2.37,2.08,.59,7,1659,424,128);
  }
  const garage=buildings.find(b=>b.x===-590.71&&b.z===-268.34);
  if(garage){
    c.fillStyle='#eee7d2';c.fillRect(0,1810,1024,230);
    c.fillStyle='#254538';c.font='italic bold 49px Georgia';
    c.fillText("Britt's Collision 2000",236,1876,438);
    c.font='bold 41px Arial';c.fillText('INSPECTION',236,1992,438);
    c.font='bold 77px Georgia';c.fillText("BRITT'S",750,1884,407);
    c.font='bold 67px Arial';c.fillText('AUTO SALES',750,1974,437);
    label(shift(garage,-16.3,17.842),3.31,3.03,.76,8,1820,456,110);
    label(shift(garage,-11.546,14.12,halfPi),3.17,2.09,.949,512,1822,476,211);
    label(shift(garage,-11.529,8.23,halfPi),3.46,3.06,.353,8,1962,456,59);
  }
  if(!indices.length)return;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);
  g.computeVertexNormals();
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const labels=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map,alphaTest:.36}));
  labels.name='North Bardstown Road storefront signs';scene.add(labels);
}
