// Hand-built North Bardstown Road frontages. Dimensions in metres, with the
// original survey centre as origin and local +Z facing the street.
import * as THREE from 'three';
import {sculpture} from './sissyPatio.js';
import {addWestStreetColliders} from './westStreet.js';
import {courses} from './business/kit.js';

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
const funeralStone=0x747987;

// Mirrored iron scrolls between the rails and in the narrow porch uprights.
function scrollwork(c,w,h){
  c.translate(w*.5,h*.5);
  c.scale(w/40,h/68);
  c.strokeStyle='#191b20';c.lineWidth=2.7;
  for(let i=0;i<2;i++){
    c.scale(-1,1);
    for(let j=0;j<2;j++){
      c.scale(1,-1);
      c.beginPath();c.moveTo(0,0);c.lineTo(14,16);
      c.bezierCurveTo(26,34,0,36,6,22);
      c.bezierCurveTo(9,16,15,22,10,25);c.stroke();
    }
  }
}
function ovalGlass(c,w,h){
  c.translate(w/2,h/2);
  for(const [r,color] of [[1,'#ad8c59'],[.89,'#43525c'],[.67,'#6b4658'],[.47,'#50646f']]){
    c.fillStyle=color;c.beginPath();c.ellipse(0,0,w*r*.49,h*r*.49,0,0,Math.PI*2);c.fill();
  }
  c.strokeStyle='#b99c68';c.lineWidth=w*.038;c.beginPath();
  c.moveTo(0,-h*.42);c.lineTo(w*.27,0);c.lineTo(0,h*.42);c.lineTo(-w*.27,0);
  c.closePath();c.stroke();
}

// The Old Mill corner view shows matching balconies on both street faces.
function funeralElevation(m,b,side,near){
  const spread=side?6.31:4.68;
  m.place(side?shift(b,-11.22,.75,-halfPi):shift(b,-3.795,10.585));
  if(near){
    // The ornamental panels are shared atlas tiles, backed by solid rails.
    for(let i=-4;i<=4;i++)m.sign(i*.4,4.6,1.72,.395,.719,scrollwork);
    for(let i=-7;i<=7;i++)m.sign(i*.24,3.768,1.825,.238,.397,scrollwork);
    for(const s of [-1,1]){
      for(let j=0;j<7;j++)m.sign(s*1.8,.931+j*.456,1.699,.242,.454,scrollwork);
      for(let j=0;j<3;j++)m.box(s*.768,1.15+.605*j,.161,.269,.033,.021,white);
      for(const x of [-spread,spread])for(const [y,h] of [[1.176,2.576],[4.84,2.224]]){
        const u=x+s*.375;
        m.box(u,y+h*.497,.165,.026,h*.503-.101,.027,white);
        for(const t of [.66,.805])panel(m,u,y+h*t,.176,.547,.024,0,white);
      }
      const x=s*1.413;
      m.box(x,2.087,.167,.259,.56,.194,iron,0,0,true);
      panel(m,x,2.154,.27,.142,.409,0,0xd2bb85);
      m.box(x,2.618,.17,.309,.086,.239,iron);
    }
    m.sign(0,2.178,.243,.333,.873,ovalGlass);
    m.box(-.391,1.55,.254,.049,.23,.07,0xbd9856);
    for(const y of [.832,1.099])m.box(0,y,.216,.752,.191,.039,0x323137);
    return;
  }
  courses(m,0,0,.009,side?19.67:14.85,7.87,funeralStone,80,2.5);
  // Paired sashes. The first-floor windows are taller than the upper ones.
  for(const x of [-spread,spread]){
    for(const [y,h] of [[1.176,2.576],[4.84,2.224]]){
      m.box(x,y,.095,1.496,h,.105,white);
      m.box(x,y-.025,.144,1.631,.099,.219,white);
      for(const s of [-1,1]){
        const u=x+s*.375;
        panel(m,u,y+.122,.152,.56,h-.235,87);
        m.box(u,y+h*.488,.176,.588,.064,.041,white);
        m.box(x+s*1.121,y+.038,.062,.678,h-.047,.118,iron,5);
      }
      m.box(x,y+h+.008,.105,1.924,.239,.221,white);
      m.box(x,y+h+.247,.132,2.02,.076,.303,white);
    }
  }
  // Tall upper sash, flanking lights, molded heads and eave brackets.
  m.box(0,4.197,.089,2.179,2.885,.132,white);
  panel(m,0,4.326,.162,.798,2.172,87);
  panel(m,0,6.6,.162,.798,.346,87);
  m.box(0,5.669,.176,.822,.065,.056,white);
  for(const s of [-1,1])panel(m,.772*s,4.352,.162,.231,2.596,87);
  m.box(0,7.08,.124,2.334,.292,.249,white);
  m.box(0,7.37,.144,2.464,.085,.29,white);
  for(const x of [-spread,0,spread])for(const s of [-1,1]){
    const u=x+s*(x===0?1.102:.907);
    m.box(u,7.38,.176,.151,.494,.37,white);
    m.box(u,7.682,.295,.212,.172,.482,white);
  }
  // Single door, two sidelights and a separate transom below the iron balcony.
  m.box(0,.674,.074,3.258,3.285,.118,white);
  for(const s of [-1,1])panel(m,s*.768,.943,.139,.26,2.476,87);
  panel(m,0,3.334,.139,.957,.328,87);
  m.box(0,.69,.171,.982,2.512,.091,iron);
  panel(m,0,1.48,.223,.676,1.448,87);
  m.box(0,3.966,.901,4.277,.229,2.074,iron,0,0,true);
  for(const s of [-1,1]){
    const x=s*1.8;
    for(const dx of [-.119,.119])m.box(x+dx,.685,1.636,.046,3.313,.112,iron);
    for(const y of [.71,2.066,3.867])m.box(x,y,1.636,.296,.064,.158,iron);
    m.box(x,4.957,.939,.065,.067,1.579,iron);
    for(let j=0;j<8;j++)m.box(x,4.181,.184+j*.218,.036,.83,.041,iron);
  }
  for(const y of [4.206,4.936,5.042])m.box(0,y,1.691,3.681,.048,.063,iron);
  for(let j=-4.5;j<=4.5;j++)m.box(j*.4,4.188,1.686,.041,.927,.052,iron);
  if(side){
    m.box(0,-.06,.97,4.332,.75,2.079,0x65615f);
    for(let i=0;i<4;i++)m.box(0,-.04,2.147+i*.303,2.45,.594-.146*i,.306,0x65615f);
  }
}
// McFarland's bench, sloped historical marker and urn sit against the
// projecting chapel. The wall behind the three is uninterrupted brick.
const funeralBench=[7.58,16.73,2.56,.77];
function funeralFurniture(m,b,near){
  m.place(b);
  if(!near){
    // Clipped evergreens either side of the lawn sign. Offset the cuts
    // vertically around each crown so the tiers climb across its face.
    for(const [x,z] of [[-10.91,14.14],[-6.78,13.38]]){
      m.box(x,0,z,.15,.49,.15,0x4e4435);
      const cuts=[[.21,.48],[.38,.8],[.76,.73],[.81,.49],[1.02,.71],
        [1.34,.57],[1.39,.39],[1.6,.55],[1.91,.38],[1.96,.25],[2.11,.39]];
      const p=(i,j)=>{
        const a=i*Math.PI/4,[y,r]=cuts[j];
        return [x+r*Math.sin(a),y+.14*Math.sin(a+x),z+r*Math.cos(a)];
      };
      for(let i=0;i<8;i++){
        for(let j=1;j<cuts.length;j++)m.face(p(i,j-1),p(i+1,j-1),p(i+1,j),p(i,j),
          plants,j%3===1?0x77876d:0xc8deb5);
        m.face(p(i,10),p(i+1,10),[x,2.68,z],null,plants,0xb9d1a1);
      }
    }
    for(const [u,v,size] of [[-5.37,13.45,.51],[-1.87,13.47,.47],[-.79,12.13,.44],
      [.41,12.04,.46],[1.89,11.92,.64],[2.94,12.43,.78]])shrub(m,u,v,size);
  }

  // The white flowers sweep toward the wing, leaving the stair approach
  // open. Each station gives the crown position, half depth and height.
  const beds=[
    [[-11.2,15,.17,.15],[-10.57,15.11,.51,.36],[-9.32,15.19,.58,.43],
      [-8.28,15.1,.49,.37],[-7.21,14.8,.39,.33],[-6.85,14.53,.16,.19]],
    [[-.22,13.14,.14,.16],[.64,13.35,.44,.33],[1.5,13.75,.51,.39],
      [2.28,14.43,.51,.41],[3.05,15.31,.44,.35],[3.56,15.77,.21,.2]]
  ];
  for(const bed of beds)for(let i=1;i<bed.length;i++){
    const [x,z,r,h]=bed[i-1],[X,Z,R,H]=bed[i];
    if(!near){
      m.face([x,.033,z+r+.14],[X,.033,Z+R+.14],[X,.033,Z-R-.19],[x,.033,z-r-.19],73,0x715743);
      m.face([x,.035,z+r],[X,.035,Z+R],[X,H,Z],[x,h,z],plants);
      m.face([x,h,z],[X,H,Z],[X,.035,Z-R],[x,.035,z-r],plants);
      if(i===1)m.face([x,.035,z-r],[x,.035,z+r],[x,h,z],null,plants);
      if(i===bed.length-1)m.face([X,.035,Z+R],[X,.035,Z-R],[X,H,Z],null,plants);
      continue;
    }
    const n=Math.ceil(Math.hypot(X-x,Z-z)*11);
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,a=i*7+j*2.36,f=.4+.39*Math.cos(a);
      const u=x+(X-x)*t,v=z+(Z-z)*t+f*(r+(R-r)*t)+.017;
      const y=.059+(1-f)*(h+(H-h)*t-.035),s=.049+.012*Math.sin(a);
      m.face([u-s,y,v],[u-.011,y-s*.74,v+s],[u+s,y,v],
        [u+.017,y+s*.67,v-s],0,j%3?0xfffdf3:0xe0e7ce);
      if(j%2){
        const k=z+(Z-z)*t;
        m.face([u-.077,h+(H-h)*t+.009,k],[u-.006,h+(H-h)*t+.012,k+.061],
          [u+.038,h+(H-h)*t+.023,k],[u-.027,h+(H-h)*t+.038,k-.033],0,white);
      }
    }
  }
  if(!near)return;

  const [x,z,w,d]=funeralBench;
  m.box(x,-.019,z,w+.34,.075,d+.25,0x9f988b,0,66);
  const {rod}=sculpture(m,x,z);
  // Narrow vertical slats bend continuously from seat to backrest.
  const profile=[[.418,.301],[.501,.257],[.486,-.157],[.551,-.213],[1.03,-.321]];
  for(let i=-13;i<=13;i++){
    const u=x+i*.091;
    for(let j=1;j<profile.length;j++){
      const [y,v]=profile[j-1],[Y,V]=profile[j];
      m.face([u-.03,y,z+v],[u+.03,y,z+v],[u+.03,Y,z+V],[u-.03,Y,z+V],0,i%3?iron:0x2d2e32);
    }
  }
  for(const [y,v] of [[.4,.258],[.409,-.179],[.545,-.249],[1.005,-.336]])
    m.box(x,y,z+v,w-.04,.058,.064,0x14171c,0,0,true);
  for(const side of [-1,1]){
    const u=side*1.216;
    for(const s of [-1,1])rod([u,.056,s*.316],[u,.47,s*.173],.043,.037,iron,4);
    rod([u,.439,-.21],[u,1.06,-.337],.043,.043,iron,4);
    rod([u,.466,.207],[u,.758,.164],.028,.029,iron,4);
    m.box(x+u,.718,z-.043,.081,.052,.497,iron,0,0,true);
  }
  // The small metal dedication plate is visible but the wording is unreadable.
  m.box(x,.798,z-.242,.32,.076,.022,0xaa9469);
  for(const dx of [-.133,.133])panel(m,x+dx,.826,z-.228,.013,.013,0,iron);

  // Inclined cream display with a dark illustration and ochre footer.
  m.box(3.98,0,16.73,.089,1.136,.093,iron);
  m.box(3.98,1.046,16.73,.178,.064,.174,iron);
  const point=(u,t,lift)=>[3.98+u,1.129+t*.64+lift,16.73-t*.77];
  const edge=[[-.302,-.213],[.302,-.213],[.302,.213],[-.302,.213]];
  const upper=edge.map(([u,t])=>point(u,t,0)),lower=edge.map(([u,t])=>point(u,t,-.046));
  m.face(...upper,0,iron);
  m.face(...lower.slice().reverse(),0,iron);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    m.face(lower[i],lower[j],upper[j],upper[i],0,iron);
  }
  const card=(l,r,a,c,lift,tint)=>m.face(point(l,a,lift),point(r,a,lift),point(r,c,lift),point(l,c,lift),0,tint);
  card(-.286,.286,-.197,.197,.008,0xe8e5d8);
  card(-.286,.286,-.197,-.126,.014,0xd4a14c);
  for(const [u,h] of [[-.21,.1],[-.15,.16],[-.09,.12],[-.03,.076]])
    card(u-.03,u+.03,-.076,h-.076,.017,0x56616a);
  for(let j=0;j<4;j++)card(.036,j===3?.167:.236,.109-j*.05,.119-j*.05,.019,slate);

  // Tapered dark planter with long arching blades near the side drive.
  const pot=sculpture(m,10,16.73);
  pot.rod([0,.002,0],[0,.476,0],.254,.361,0x373231,10);
  pot.rod([0,.429,0],[0,.504,0],.383,.376,iron,10);
  for(let i=0;i<17;i++){
    const a=i*2.4,r=i%4?.423:.235,h=i%4?.83+.1*Math.sin(a):1.27;
    const p=(u,v,y)=>[10+u*Math.sin(a)+v*Math.cos(a),y,16.73+u*Math.cos(a)-v*Math.sin(a)];
    const l=p(r*.72,-.091,h),q=p(r*.72,.091,h);
    m.face(p(.08,-.046,.5),p(.08,.046,.5),q,l,0,0x637b3d);
    const tip=p(r+.098,0,i%4?.34+.19*Math.cos(a):1.48);
    m.face(q,l,tip,null,0,i%2?0x48632e:0x7e9248);
    m.face(l,q,tip,null,0,0x455b2b);
  }
}

function funeralDetails(m,b){
  for(const side of [false,true])funeralElevation(m,b,side,true);
  funeralFurniture(m,b,true);
  m.place(b);
}

function funeral(m,b) {
  const stone=funeralStone,steps=0x65615f;
  m.place(b);
  // Flat stepped cornices, with the unbroken chapel wall projecting toward Bardstown.
  for(const [x,z,w,d,h] of [[-3.795,.75,14.85,19.67,7.846],[7.425,3.55,7.59,25.27,8.824]]){
    m.box(x,-.07,z,w,h+.099,d,stone,wall);
    m.box(x,h,z,w+.813,.218,d+.818,white,0,0,true);
    m.box(x,h+.218,z,w+.94,.177,d+.93,0xe6e3da);
    m.box(x,h+.395,z,w+1,.066,d+1,0x969896,0,3);
  }
  courses(m,7.425,0,16.196,7.59,8.825,stone,80,2.4);
  for(const [x,z] of [[-4.65,8.96],[-9.68,-4.29]]){
    m.box(x,8.284,z,.538,1.079,.937,stone,80);
    m.box(x,9.343,z,.613,.117,1.016,0x999b97);
    m.box(x,9.456,z,.704,.163,1.106,0x737579);
  }
  m.box(2.77,3.88,-12.54,6.1,.28,7.33,0xaba499,0,steel,true);
  for (const x of [.02,5.5])m.box(x,0,-15.82,.33,3.95,.33,white);
  for(const x of [-7,-2.8])roofUnit(m,x,8.306,-6.1);
  for(const side of [false,true])funeralElevation(m,b,side,false);
  m.place(b);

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
  m.box(-3.79,-.06,11.576,4.61,.75,2.054,steps);
  for(let i=0;i<4;i++)m.box(-3.79,-.04,12.733+i*.319,2.17,.599-.147*i,.329,steps);
  m.box(-3.79,-.04,15.34,1.96,.058,2.997,0xb2a598);
  funeralFurniture(m,b,false);
  m.box(-8.04,.701,14.43,3.79,1.034,.126,iron);
  for(const x of [-9.883,-6.197])m.box(x,0,14.43,.104,1.85,.11,iron);

  m.place(shift(b,11.234,2.7,halfPi));
  for(const x of [-6.9,-3,1,5.3,8.7])windowPair(x,1.21,.054,1.49);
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
    addWestStreetColliders(b,rectangle);
    if(model===funeral){
      // The steps and paths between the iron supports stay traversable.
      for(const dx of [-1.8,1.8]){
        rectangle(b,-3.795+dx,12.221,.29,.158);
        rectangle(b,-12.856,.75+dx,.158,.29);
      }
      rectangle(b,...funeralBench);
      for(const [u,r] of [[3.98,.085],[10,.36]]){
        const {x,z}=shift(b,u,16.73);
        circle(x,z,r);
      }
    }else if(model===dairy){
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
  if(layer==='details'&&fn===funeral)funeralDetails(m,b);
  if(layer==='details'&&fn===brewery)breweryDetails(m,frame(b,fn));
  return true;
}

// The marquee sits on a thin canopy, with the siding visible between the
// letters. Draw the dark returns, warm enamel and rows of inset bulbs.
function marquee(c,scale) {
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
  // getImageData addresses backing pixels independently of the transform.
  const stride=1024*scale,ink=c.getImageData(0,804*scale,stride,192*scale);
  for(let y=12;y<184;y+=12)for(let x=6;x<1018;x+=12) {
    if(ink.data[(y*scale*stride+Math.floor(x*scale))*4]<210)continue;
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
export function addDowntownSigns(scene,buildings,compact=false) {
  const signs=[
    [funeral,-8.04,1.214,14.516,3.61,.897,'McFarland • Troutman • Proffitt','FUNERAL HOME','#f9f6ef','#1a2431'],
    [dairy,0,4.139,9.049,5.832,1.392,'Dairy Queen','GRILL  &  CHILL','#fbfaf3','#bc2131']
  ];
  const canvas=document.createElement('canvas');
  const scale=compact ? .75 : 1;
  canvas.width=1024*scale;canvas.height=2048*scale;
  const c=canvas.getContext('2d'),positions=[],uv=[],indices=[];
  if(compact)c.scale(scale,scale);
  function label(f,y,w,h,left,top,width,height){
    const first=positions.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      positions.push(f.x+(u-.5)*w*Math.cos(f.angle),y+(v-.5)*h,f.z-(u-.5)*w*Math.sin(f.angle));
      uv.push((left+u*width)/1024,1-(top+(1-v)*height)/2048);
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
    marquee(c,scale);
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
