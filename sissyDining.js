// Open dining shelter at the south end of Sissy's. Local X runs south,
// positive Z faces Bardstown. The concrete slab starts at the shop wall.
import * as THREE from 'three';
import {picnic,sculpture} from './sissyPatio.js';

const red=0xaf2834,iron=0x2c2726,board=0x48464e,wood=0xb7804b;
const cream=0xfff4d8,black=0x181719,stone=0x8d8b82;
const mid=-5.465,deck=.08;
const posts=[[26.74,-.17],[30.28,-.17],[30.28,mid],
  [30.28,-10.76],[26.74,-10.76]];
const tables=[25.12,28.42].flatMap(x=>[-1.87,-5.3,-8.68].map(z=>[x,z]));

function pavilion(m) {
  m.box(26.925,-.065,mid,7.05,.145,10.93,0xc4b9a7,62,62);
  const x=23.4,X=30.91,F=.52,B=-11.45;
  const a=[x,3.9,F],b=[X,3.9,F],c=[X,3.9,B],d=[x,3.9,B];
  const l=[x,5.5,mid],r=[X,5.5,mid];
  const down=p=>[p[0],p[1]-.18,p[2]];
  for(const [p,q,u,v] of [[a,b,r,l],[c,d,l,r]]) {
    m.face(p,q,u,v,1,0x59565d);
    m.face(down(v),down(u),down(q),down(p),63,0x6c5a4e);
    m.face(down(p),down(q),q,p,0,red);
  }
  for(const [p,q] of [[b,r],[r,c]])m.face(down(p),down(q),q,p,0,red);
  // Ribbed charcoal fascia above the open sides and under the end gable.
  for(const z of [-10.83,-.1]){
    m.box(26.925,3.1,z,7.05,.75,.15,board,63);
    m.box(26.925,3.055,z,7.06,.059,.19,0x803136);
    m.box(26.925,3.71,z+(z>mid?.58:-.58),7.87,.104,.12,red);
  }
  m.box(30.38,3.1,mid,.14,.68,10.92,board,63);
  m.box(30.38,3.04,mid,.19,.078,10.95,0x803136);
  m.face([30.45,3.76,.08],[30.45,3.76,-11.01],[30.45,5.36,mid],null,63,board);
  m.face([30.31,3.76,-11.01],[30.31,3.76,.08],[30.31,5.36,mid],null,63,board);
  m.box(30.482,3.073,mid,.065,1.875,3.69,0x493b29);
  for(const [u,v] of posts){
    m.box(u,deck,v,.34,.31,.34,stone,62);
    m.box(u,.38,v,.202,2.76,.202,wood);
    m.box(u,.36,v,.229,.081,.229,0x58524b);
  }
  for(const u of [23.55,26.74,30.23])m.box(u,3.061,mid,.153,.175,10.72,0x70442e,0,0,true);
  for(const z of [-.04,-10.89])m.box(30.43,3.04,z,.114,.88,.113,red);
  // The front gutter steps back to the corner post below the red trim.
  const {rod}=sculpture(m,0,0);
  const pipe=0x535257;
  m.box(30.37,.04,.02,.083,3.35,.087,pipe);
  rod([30.37,3.37,.02],[30.37,3.68,.48],.064,.064,pipe,4);
  m.box(30.37,3.65,.48,.097,.12,.099,pipe);
  rod([24.28,5.44,mid],[24.28,5.84,mid],.074,.074,iron,8);
  rod([24.28,5.81,mid],[24.28,5.94,mid],.081,.123,iron,8);
}

function lights(m,a,b,n) {
  const {rod,round}=sculpture(m,0,0);
  const pt=t=>[a[0]+(b[0]-a[0])*t,3.08-.92*t*(1-t),a[1]+(b[1]-a[1])*t];
  for(let i=1;i<=n;i++){
    const point=pt(i/n);
    rod(pt((i-1)/n),point,.011,.011,iron,4);
    if(i===n)continue;
    const [x,y,z]=point;
    m.box(x,y-.066,z,.042,.068,.042,iron);
    round(x,y-.102,z,.036,.049,.036,0xffde8a,6,3);
  }
}

function furnishing(m) {
  for(const [i,[x,z]] of tables.entries()){
    picnic(m,x,z,null,deck);
    m.box(x,.87,z,.19,.13,.16,0x3d4f5e);
    for(const s of [-1,1]){
      m.box(x+.151*s,.87,z,.066,.197,.066,s===1?0x99b431:0xcf4229);
      m.box(x+.151*s,1.063,z,.029,.064,.029,cream);
    }
    if(i>=3)continue;
    // The ceiling fans hang above the centre aisle.
    const {rod,round}=sculpture(m,26.74,z);
    rod([0,3.15,0],[0,2.61,0],.027,.027,black);
    round(0,2.6,0,.156,.084,.156,iron);
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2+i*.52,c=Math.cos(a),s=Math.sin(a);
      const p=(u,v)=>[26.74+c*u+s*v,2.59+v*.12,z-s*u+c*v];
      const blade=[p(.09,-.049),p(.8,-.09),p(.8,.09),p(.09,.049)];
      m.face(...blade,0,iron);
      m.face(...blade.reverse(),0,iron);
    }
  }
  for(const z of [-.37,-5.3,-10.57])lights(m,[23.51,z],[30.23,z],11);
  for(const z of [-.24,mid])lights(m,[30.22,z],[30.22,z-5.22],10);
  // Small direction boards and crossing signs on the front and end posts.
  for(const [x,z] of [[26.74,-.17],[30.28,mid],[30.28,-10.76]]){
    const u=z===-.17?1:0,v=1-u;
    m.box(x+v*.115,2.366,z+u*.115,.31*u+.033,.139,.31*v+.033,u?cream:0x397051);
    m.box(x+v*.136,2.42,z+u*.136,.233*u+.01,.033,.233*v+.01,u?red:cream);
    const corner=(a,y)=>[x+u*a+v*.12,2.09+y,z+v*a+u*.12];
    const r=u?.155:-.155;
    m.face(corner(0,-.155),corner(r,0),corner(0,.155),corner(-r,0),0,0xf0a62c);
  }
  // Rubbish bin tucked under the corner of the eave.
  m.box(29.56,deck,-.51,.62,.84,.58,iron);
  m.box(29.56,.92,-.51,.69,.12,.655,black);
}

// The small painted statues run along the road edge of the slab, from
// the open-jawed gator by the trailer to the pineapple at the downspout.
function alligator(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.13);
  const hide=0x439941,crest=0x247733;
  round(0,.03,0,.57,.066,.279,0x383e4d);
  rod([-.22,.21,0],[.29,.13,-.015],.187,.127,hide);
  rod([.27,.13,-.015],[.574,.151,-.12],.131,.023,crest);
  rod([-.33,.17,0],[-.116,.686,0],.21,.158,hide);
  round(-.09,.701,0,.188,.138,.171,hide);
  rod([-.106,.701,0],[.196,1.052,0],.129,.067,hide);
  rod([-.073,.654,0],[.364,.765,0],.083,.035,hide);
  for(let i=0;i<5;i++) {
    rod([-.487+i*.038,.32+i*.066,0],[-.542+i*.037,.362+i*.071,0],.043,0,crest,4);
  }
  for(const s of [-1,1]){
    rod([-.271,.408,s*.115],[-.269,.098,s*.23],.073,.038,crest);
    round(-.217,.107,s*.214,.111,.042,.065,hide,6,4);
    round(-.049,.802,s*.128,.047,.044,.043,0xe8bc4d,7,4);
    round(-.037,.807,s*.167,.019,.028,.011,black,6,3);
    for(let j=0;j<5;j++) {
      const u=.106+j*.054;
      rod([u,.72+.19*u,s*.04],[u,.775+.19*u,s*.04],.014,0,cream,4);
    }
  }
}

function pig(m,x,z) {
  const pink=0xeb8b94,pale=0xfaa1a5;
  const {round,rod}=sculpture(m,x,z,-.135);
  round(0,.017,0,.515,.044,.231,0x698739);
  round(-.037,.391,0,.403,.195,.189,pink,10,6);
  round(.338,.381,0,.187,.141,.151,pink);
  round(.511,.338,0,.093,.078,.091,pale);
  for(const s of [-1,1]){
    for(const end of [-1,1]){
      const u=end*.238-.035;
      rod([u,.361,s*.102],[u+.036,.073,s*.12],.072,.043,pink);
      round(u+.048,.075,s*.12,.052,.031,.052,0x8a4b43,6,3);
    }
    rod([.31,.48,s*.084],[.25,.626,s*.168],.066,.009,pink);
    round(.397,.42,s*.133,.022,.022,.017,black,6,3);
    round(.585,.34,s*.044,.014,.024,.017,0x984344,6,3);
  }
}

function bigfoot(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.27);
  const brown=0x58352b,face=0x94664d;
  const fur=(i,j)=>(i+j*3)%4===0?0x754938:brown;
  round(0,.044,0,.487,.068,.286,0x406340);
  round(-.068,.855,0,.218,.249,.211,fur);
  rod([-.074,.799,0],[.051,1.312,0],.182,.237,brown,9);
  round(.062,1.285,0,.235,.211,.326,fur,10,7);
  round(.186,1.535,0,.203,.215,.192,fur);
  round(.32,1.514,0,.103,.121,.144,face);
  round(.376,1.493,0,.07,.032,.066,brown);
  for(const s of [-1,1]){
    const knee=[.093+.15*s,.516,.12*s],foot=[.27*s,.173,.128*s];
    rod([-.08,.838,s*.093],knee,.143,.109,brown);
    round(...knee,.113,.117,.108,fur,7,4);
    rod(knee,foot,.099,.078,brown);
    round(foot[0]+.042,.15,foot[2],.166,.069,.084,face);
    const elbow=[.04-.152*s,.959,.295*s],wrist=[.189-.271*s,.737,.301*s];
    rod([.062,1.285,.238*s],elbow,.118,.091,brown);
    rod(elbow,wrist,.093,.068,brown);
    round(...wrist,.091,.112,.079,face,7,4);
    round(.39,1.56,s*.061,.018,.018,.017,black,6,3);
    rod([.376,1.593,0],[.318,1.61,s*.137],.042,.022,brown);
  }
}

function elephant(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.17);
  const gray=0x59616b;
  const mottled=(i,j)=>[gray,0x697883,0x424b57,0x808c97][(i*13+j*7+i*j)%11%4];
  round(0,.018,0,.582,.051,.283,0x404d42);
  round(-.049,.51,0,.394,.294,.241,mottled,11,7);
  round(.287,.715,0,.208,.229,.185,mottled);
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      const u=t*.24-.051;
      rod([u,.452,s*.145],[u+t*.089,.1,s*.174],.103,.072,gray);
      round(u+t*.089,.096,s*.174,.101,.056,.086,gray,7,4);
    }
    round(.193,.695,s*.177,.155,.198,.085,mottled);
    round(.388,.762,s*.156,.022,.023,.021,black,6,3);
    rod([.38,.632,s*.101],[.569,.714,s*.141],.041,0,cream);
  }
  // Upturned trunk and tapered tip.
  rod([.411,.669,0],[.581,.83,0],.101,.065,gray);
  rod([.58,.816,0],[.546,.964,0],.065,.051,gray);
  rod([.546,.954,0],[.419,1.064,0],.051,.038,gray);
}

function flamingo(m,x,z) {
  const {round,rod}=sculpture(m,x,z,.055);
  const rose=0xf781a7;
  round(0,.023,0,.361,.054,.211,0x656869);
  rod([.04,.065,-.042],[-.019,.77,-.017],.098,.128,0x2e8243);
  for(const s of [-1,1]){
    rod([.027,.833,s*.104],[.062*s,.087,s*.128],.021,.02,0xea8b34);
    round(.062*s-.052,.091,s*.13,.086,.025,.029,0xea8b34,6,3);
  }
  round(.016,.852,0,.306,.158,.163,rose);
  rod([.112,.859,0],[.476,.731,0],.138,.018,0xe5789a);
  const arc=[[-.21,.825],[-.315,.872],[-.33,.974],[-.248,1.087],[-.105,1.187],
    [-.053,1.296],[-.101,1.403],[-.186,1.434],[-.241,1.396]];
  for(let j=1;j<arc.length;j++){
    const [u,y]=arc[j];
    rod([...arc[j-1],0],[u,y,0],.059,.059,rose);
    round(u,y,0,.061,.061,.061,rose,6,4);
  }
  round(-.233,1.379,0,.112,.108,.089,rose);
  for(const s of [-1,1])round(-.29,1.404,.073*s,.02,.02,.016,black,5,3);
  rod([-.283,1.371,0],[-.369,1.296,0],.062,.049,0xffcd94);
  rod([-.369,1.296,0],[-.308,1.174,0],.049,.012,black);
}

function pineapple(m,x,z) {
  const {round,rod}=sculpture(m,x,z);
  round(0,.056,0,.324,.088,.321,0x236349);
  // Offset successive rings by half a segment for raised diamond scales.
  const point=(i,j,raised=0)=>{
    const t=j/5-1,a=i*Math.PI/5,r=.34*Math.sqrt(1-t*t)+raised;
    return [x+Math.sin(a)*r,.671+t*.5,z+Math.cos(a)*r];
  };
  for(let j=1;j<10;j++)for(let i=0;i<10;i++) {
    const u=i+(j%2)*.5,p=point(u,j,.024);
    const rim=[point(u,j-1),point(u+.5,j),point(u,j+1),point(u-.5,j)];
    const colors=j>7?[0xd38c3c,0xf5c65a,0xffdd78,0xbb7735]:[0x89532c,0xd48735,0xe2a442,0xa56631];
    for(let k=0;k<4;k++)m.face(rim[k],rim[(k+1)%4],p,null,0,colors[k]);
  }
  for(let i=0;i<12;i++) {
    const s=Math.sin(i*Math.PI/6),c=Math.cos(i*Math.PI/6);
    const tint=i%2?0x17614a:0x368651;
    rod([s*.19,.117,c*.19],[s*.345,.37,c*.345],.072,0,tint,5);
    rod([s*.128,1.087,c*.128],[s*.196,1.299+.117*(i%3),c*.196],.07,0,tint,5);
  }
  rod([0,1.07,0],[0,1.55,0],.129,0,0x19613d);
}

const sharkBase=[25.24,-.38],white=0xe6e2dc;

// Both the lettering and blue surf follow the twelve facets of the tilted body.
function sharkPaint(j,y) {
  const a=j*Math.PI/6,t=(y-deck)/(1.66-deck),r=.45-.203*t,dx=r*Math.sin(a);
  return [sharkBase[0]-.047*t+dx,y+.03*dx,sharkBase[1]+r*Math.cos(a)];
}

function shark(m,x,z) {
  const {round,rod}=sculpture(m,x,z);
  for(let j=0;j<12;j++){
    const p=sharkPaint(j,.168),q=sharkPaint(j+1,.168);
    m.face(sharkPaint(j,deck),sharkPaint(j+1,deck),q,p,0,0x276291);
    m.face(p,q,sharkPaint(j+1,.24+.038*(j%3)),null,0,0x4a99bd);
  }
  round(-.041,1.22,.245,.26,.311,.076,0xbea098);
  round(-.041,1.22,.268,.221,.26,.068,0x442c32);
  for(const s of [-1,1]){
    round(-.066+s*.431,1.68,.013,.107,.119,.115,white);
    round(-.066+s*.497,1.711,.087,.034,.037,.032,black,6,4);
    rod([s*.233,.49,0],[s*.574,.11,-.011],.166,.013,white);
    for(let i=-4;i<=4;i++) {
      const a=i*.292,dx=-.041+.216*Math.sin(a),y=1.22+s*.254*Math.cos(a);
      rod([dx,y,.309],[dx,y-.062*s,.324],.024,0,cream,4);
    }
  }
}

function gorilla(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.9);
  m.box(x,0,z,.535,.074,.492,0x287962);
  round(0,.284,0,.196,.216,.142,iron);
  round(0,.468,.077,.097,.135,.105,black);
  round(0,.426,.163,.077,.048,.051,0x594138);
  for(const s of [-1,1]){
    rod([s*.138,.397,.047],[s*.181,.106,.127],.079,.045,black);
    round(s*.104,.164,-.025,.098,.092,.133,black);
  }
}

const statues=[
  [alligator,24.03,.66,1.13,.48],[pig,25.26,.66,.99,.46],
  [bigfoot,27.25,.57,.89,.52],[elephant,28.52,.59,1.14,.53],
  [flamingo,29.77,.62,.69,.41],[pineapple,30.81,.65,.65,.65],
  [shark,...sharkBase,.88,.78],[gorilla,30.91,-1.79,.53,.47]
];

export function drawDining(m,layer) {
  if(layer==='shell'){
    pavilion(m);
    // Keep the silhouette behind the always-visible restaurant lettering.
    const {round,rod}=sculpture(m,...sharkBase);
    rod([0,deck,0],[-.047,1.66,0],.446,.243,white,12);
    round(-.066,1.737,0,.522,.209,.235,white,10,6);
  }
  if(layer==='details'){
    furnishing(m);
    for(const [draw,x,z] of statues)draw(m,x,z);
  }
}

export function addDiningColliders(add) {
  for(const [x,z] of posts)add(x,z,.34,.34);
  for(const [x,z] of tables)add(x,z,1.88,1.55);
  add(29.56,-.51,.66,.64);
  for(const [,x,z,w,d] of statues)add(x,z,w,d);
}

// The street pylon and south gable use the same tropical artwork with
// different lines of type framing the big red lettering.
export function paintJungle(c,x,y,w,h,wall=false) {
  c.save();
  c.translate(x,y);
  c.scale(w/1024,h/512);
  c.beginPath();
  c.rect(0,0,1024,512);
  c.clip();
  c.fillStyle='#f2f4ea';
  c.fillRect(0,0,1024,512);
  c.fillStyle='#174844';
  c.fillRect(0,392,1024,120);
  function foliage(x,y,rotation,size) {
    c.save();
    c.translate(x,y);
    c.rotate(rotation);
    c.scale(size,size);
    for(let j=-4;j<=4;j++){
      c.rotate(j===-4?-1.4:.35);
      const length=159-3.3*j*j;
      c.beginPath();
      c.moveTo(0,0);
      c.quadraticCurveTo(-51,-85,0,-length);
      c.quadraticCurveTo(36,-65,0,0);
      c.fillStyle=['#79ac3b','#146f59','#39955e','#214942','#94c777'][(j+5)%5];
      c.fill();
      c.strokeStyle='#baca5d';
      c.lineWidth=2;
      c.beginPath();
      c.moveTo(0,0);
      c.lineTo(0,-length*.93);
      c.stroke();
    }
    c.restore();
  }
  for(let i=0;i<=8;i++)foliage(i*125,523,i*.78,1.07);
  for(const u of [15,167,298,770,920,1008])foliage(u,-22,Math.PI,u===15||u===1008?1.52:.75);
  function flower(x,y,size) {
    c.save();
    c.translate(x,y);
    c.scale(size,size);
    c.lineWidth=3;
    c.strokeStyle='#fff1c7';
    c.fillStyle='#f36170';
    for(let i=0;i<5;i++) {
      c.rotate(Math.PI*.4);
      c.beginPath();
      c.ellipse(0,-31,33,44,0,0,Math.PI*2);
      c.stroke();
      c.fill();
    }
    c.fillStyle='#ffb535';
    c.beginPath();
    c.arc(0,0,16,0,Math.PI*2);
    c.fill();
    c.restore();
  }
  flower(194,46,.49);
  flower(724,16,.43);
  flower(50,381,.6);
  function letters(label,cy,width,size,color,border) {
    c.save();
    c.font='900 '+size+'px Impact, "Arial Black", sans-serif';
    c.textAlign='center';
    c.textBaseline='middle';
    c.lineJoin='round';
    c.translate(512,cy);
    c.scale(width/c.measureText(label).width,1);
    if(border){
      c.lineWidth=border;
      c.strokeStyle='#1b2029';
      c.strokeText(label,0,3);
      c.lineWidth=border*.34;
      c.strokeStyle='#fff9e4';
      c.strokeText(label,0,0);
    }
    c.fillStyle=color;
    c.fillText(label,0,0);
    c.restore();
  }
  letters(wall?'WELCOME TO THE':'THE',85,wall?878:190,89,'#ef8131',10);
  letters('JUNGLE',229,953,275,'#e33b43',23);
  c.fillStyle='#202228';
  c.fillRect(179,345,666,66);
  letters(wall?'MT. WASHINGTON':'FOOD TRUCK COURT',379,600,53,'#ffefd7',0);
  flower(911,358,1.11);
  c.restore();
}

export function addDiningArt(scene,frame) {
  const canvas=document.createElement('canvas');
  canvas.width=1024;
  canvas.height=640;
  const ctx=canvas.getContext('2d');
  paintJungle(ctx,0,0,1024,512,true);
  ctx.fillStyle='#e6e2dc';
  ctx.fillRect(0,512,1024,128);
  ctx.textBaseline='middle';
  ctx.textAlign='center';
  ctx.fillStyle='#252126';
  ctx.font='bold 118px Georgia, serif';
  ctx.fillText("SISSY'S TACOS",512,581,957);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=8;
  // Wrap the small restaurant label over the shark's four front facets.
  const positions=[],uv=[],indices=[];
  for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
    positions.push(30.53,4.01+(v-.5)*1.83,mid+(.5-u)*3.64);
    uv.push(u,.207+v*.793);
  }
  indices.push(0,1,2,0,2,3);
  for(let j=-2;j<=2;j++){
    for(const v of [0,1]){
      positions.push(...sharkPaint(j,.566+v*.166));
      uv.push(.5+j*.25,.006+v*.188);
    }
    const k=positions.length/3-2;
    if(j>-2)indices.push(k-2,k,k+1,k-2,k+1,k-1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  const panel=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map}));
  panel.name='The Jungle gable and shark lettering';
  panel.rotation.y=frame.angle;
  panel.position.set(frame.x,0,frame.z);
  scene.add(panel);
}
