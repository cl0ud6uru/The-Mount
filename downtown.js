// Hand-built North Bardstown Road frontages. Dimensions in metres, with the
// original survey centre as origin and local +Z facing the street.
import * as THREE from 'three';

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

function brewery(m,b) {
  const orange=0xd36332,wood=0x94613c;
  m.place(b);
  m.box(0,-.075,0,18.79,4.64,23.24,orange,siding);
  pitched(m,0,0,19.08,23.58,4.53,.64,0xd6d8d9,iron);
  m.box(0,0,11.65,18.83,.367,.16,slate);
  for (const x of [-6.87,-3.48,3.48,6.87]){
    m.box(x,.556,11.67,2.93,2.508,.136,iron);
    panel(m,x,.656,11.744,2.737,2.33,darkGlass);
  }
  doors(m,0,.026,11.71,2.59,3.05);
  m.box(0,3.193,11.97,6.56,.143,.97,iron,0,0,true);
  m.box(0,3.331,11.81,6.41,1.171,.293,iron);
  // Orange standing-seam siding with glazed overhead doors facing the patio.
  m.place(shift(b,9.4,0,halfPi));
  for(const x of [-7.07,-.09]){
    m.box(x,.015,.027,5.354,3.502,.11,iron);
    for(let i=0;i<3;i++) {
      const u=x+(i-1)*1.718;
      panel(m,u,.072,.086,1.672,3.361,darkGlass);
    }
    for(let i=1;i<5;i++)m.box(x,.675*i,.095,5.353,.056,.04,iron);
  }
  doors(m,4.93,.024,.056,2.112,3.032);
  m.box(0,-.041,2.05,22.94,.082,4.212,0x999493);
  for(const z of [.35,3.82]){
    for(const x of [-10.62,-5.33,0,5.33,10.62])m.box(x,.025,z,.16,3.59,.16,wood);
    m.box(0,3.58,z,21.79,.213,.151,wood);
  }
  for(let i=0;i<35;i++)m.box(-10.74+.633*i,3.748,2.11,.154,.198,4.31,wood);
  for(let i=0;i<8;i++){
    const x=-9.4+i*2.69;
    m.box(x,.041,2.11,.16,.899,.16,iron);
    m.box(x,.91,2.11,1.409,.116,.73,wood);
    for(const z of [1.435,2.772]){
      m.box(x,.412,z,1.41,.079,.41,wood);
      for(const s of [-1,1])m.box(x+.521*s,.035,z,.07,.385,.171,iron);
    }
  }
}

function dairy(m,b) {
  const blue=0x194c8e,red=0xb52f36,cream=0xf3e8d2;
  m.place(b);
  // The street-facing entrance is opposite the short service yard.
  m.box(0,-.06,.19,16.19,4.366,17.05,cream,wall);
  m.box(0,.07,.19,16.28,.634,17.117,0xba9779);
  m.box(0,3.3,.19,16.41,1.274,17.192,blue,steel);
  m.box(0,4.501,.19,16.54,.163,17.286,white);
  m.box(0,3.258,.19,16.525,.138,17.302,white);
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
  m.box(-1.97,2.81,.397,3.463,.257,.926,blue,0,0,true);
  m.box(-1.97,2.83,.818,3.543,.195,.129,white);
  for(const x of [-3.68,-.25])m.box(x,0,.73,.158,1.133,.158,0xe6ad33);
  m.box(3.424,.007,.17,1.752,.626,.476,0x988f86,vent);
  // Back service enclosure.
  m.place(b);
  m.box(1.211,.012,-10.34,8.94,1.95,.182,0xbbae9b);
  for(const x of [-3.172,5.591])m.box(x,.012,-9.38,.166,1.95,2.04,0xbbae9b);
}

function hardware(m,b) {
  m.place(b);
  const ivory=0xe4d9cc,red=0xb02526;
  // The stepped warehouse and garden extension follow the individual survey jogs.
  for(const [x,z,w,d,h] of [[11.32,-2.676,30.69,51.15,5.811],[-12.25,5.878,16.45,34.16,5.795],
    [-23.57,20.39,6.212,15.66,4.32],[-15.3,25.62,10.43,5.22,4.33]]){
    m.box(x,-.061,z,w,h, d,ivory,wall);
    m.box(x,h-.079,z,w+.029,.184,d+.019,white);
  }
  m.box(8.32,4.24,22.94,36.86,1.612,.174,white);
  m.box(8.32,4.124,23.024,36.849,.166,.21,red);
  m.box(8.32,.056,22.983,36.919,.684,.159,0x9a5045);
  for(const x of [-4.392,-1.47,1.462,4.392])panel(m,x,.776,23.003,2.72,2.721,darkGlass);
  doors(m,7.771,.04,22.997,2.926,3.468);
  m.box(7.783,3.573,23.493,5.184,.313,1.737,red,0,0,true);
  for(const x of [12.05,15.3,18.55,21.8,25.05])panel(m,x,.781,22.972,3.05,2.719,darkGlass);
  m.box(7.77,4.279,23.071,12.143,1.53,.171,white);
  m.box(-18.38,3.491,28.241,16.648,.816,.256,red);
  panel(m,-21.718,.03,28.291,4.794,3.367,58);
  for(let i=0;i<4;i++){
    const x=-11.72-i*1.529;
    m.box(x,0,28.611,1.33,.68,.89,0xdbad54,siding);
    m.box(x,.681,28.611,1.264,.557,.825,0x79943d,plants,plants);
  }
  for (const x of [-24.212,-19.892,-15.7,-11.366])m.box(x,.01,29.371,.147,.961,.147,0xe9ad1e);
  m.place(shift(b,-20.527,0,-halfPi));
  for(const x of [-7.912,-1.12,5.671])panel(m,x,.025,.05,4.082,3.809,58);
}

function match(b) {
  if(Math.abs(b.x-255.65)<.25 && Math.abs(b.z-214.18)<.25)return funeral;
  if(Math.abs(b.x-194.85)<.25 && Math.abs(b.z-182.78)<.25)return brewery;
  if(b.name==='Dairy Queen')return dairy;
  if(b.name==='Ace Hardware')return hardware;
}
function frame(b,fn) {
  return shift(b,0,0,fn===dairy?Math.PI:fn===brewery?-halfPi:0);
}

export function buildDowntown(m,{b},layer) {
  const fn=match(b);
  if(!fn)return false;
  if(layer==='shell')fn(m,frame(b,fn));
  return true;
}

// Business names are plain text on original signboards. No source imagery is
// included, and a single atlas keeps all the lettering in one draw call.
export function addDowntownSigns(scene,buildings) {
  const signs=[
    [funeral,-8.04,1.214,14.516,3.61,.897,'McFarland • Troutman • Proffitt','FUNERAL HOME','#f9f6ef','#1a2431'],
    [brewery,0,3.914,11.979,6.214,1.069,'GALLANT FOX','BREWING COMPANY','#211f1d','#ffe4b3'],
    [dairy,0,4.139,9.049,5.832,1.392,'Dairy Queen','GRILL  &  CHILL','#fbfaf3','#bc2131'],
    [hardware,7.77,5.04,23.175,11.981,1.438,'ACE  HARDWARE','','#f6f3ee','#b8262a'],
    [hardware,-18.38,3.887,28.398,8.142,.72,'GARDEN CENTER','','#ac1f25','#fffaed']
  ];
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=1024;
  const c=canvas.getContext('2d'),positions=[],uv=[],indices=[];
  for(const [i,[model,x,y,z,w,h,title,subtitle,bg,ink]] of signs.entries()){
    const item=buildings.find(b=>match(b)===model);
    if(!item)continue;
    const f=shift(frame(item,model),x,z),theta=f.angle;
    const top=i*200+4;
    c.fillStyle=bg;c.fillRect(0,top-4,1024,200);
    c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center';
    c.font=subtitle?'bold 109px Georgia':'bold 131px Arial';
    c.fillText(title,512,top+(subtitle?66:102),967);
    if(subtitle){c.font='bold 45px Arial';c.fillText(subtitle,512,top+152,905);}
    const first=positions.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      positions.push(f.x+(u-.5)*w*Math.cos(theta),y+(v-.5)*h,f.z-(u-.5)*w*Math.sin(theta));
      uv.push(u,1-(top+(1-v)*192)/1024);
    }
    indices.push(first,first+1,first+2,first,first+2,first+3);
  }
  if(!indices.length)return;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);
  g.computeVertexNormals();
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const labels=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map}));
  labels.name='North Bardstown Road storefront signs';scene.add(labels);
}
