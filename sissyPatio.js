// Patio facing North Bardstown. The batch is in the restaurant's wall frame.
import * as THREE from 'three';

const tau=2*Math.PI, ink=0x22191a, white=0xfff8e5, iron=0x282325;
const timber=0x785139, darkWood=0x5a3827;

// Faceted ellipsoids and tapering limbs use the same vertex colors and
// distance-culling batch as the building. All statue coordinates are local.
export function sculpture(m,x,z,yaw=0) {
  const c=Math.cos(yaw),s=Math.sin(yaw);
  const local=(u,v,w)=>[x+u*c+w*s,v,z-u*s+w*c];
  function round(cx,cy,cz,rx,ry,rz,tint,n=8,rows=5) {
    const point=(i,j)=>{
      const a=tau*i/n,b=Math.PI*(j/rows-.5),r=Math.cos(b);
      return local(cx+rx*r*Math.sin(a),cy+ry*Math.sin(b),cz+rz*r*Math.cos(a));
    };
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      const color=typeof tint==='function'?tint(i,j):tint;
      const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
      if(!j)m.face(a,c,d,null,0,color);
      else m.face(a,b,c,j===rows-1?null:d,0,color);
    }
  }
  function rod(a,b,r,R,tint,n=6){
    const axis=new THREE.Vector3().fromArray(b).sub(new THREE.Vector3().fromArray(a)).normalize();
    const side=axis.clone().cross(Math.abs(axis.y)<.9?new THREE.Vector3(0,1,0):new THREE.Vector3(1,0,0)).normalize();
    const up=axis.clone().cross(side);
    const point=(p,i,k)=>{
      const s=k*Math.cos(tau*i/n),t=k*Math.sin(tau*i/n);
      return local(p[0]+s*side.x+t*up.x,p[1]+s*side.y+t*up.y,p[2]+s*side.z+t*up.z);
    };
    for(let i=0;i<n;i++){
      const A=point(a,i,r),B=point(a,i+1,r),C=point(b,i+1,R),D=point(b,i,R);
      m.face(A,B,C,R?D:null,0,tint);
      m.face(B,A,point(a,0,0),null,0,tint);
      if(R)m.face(D,C,point(b,0,0),null,0,tint);
    }
  }
  return {round,rod};
}

export function picnic(m,x,z,cloth,elevation=0,flare=.32){
  const {rod,round}=sculpture(m,x,z);
  // A-frame trestles and through-bolted wooden planks.
  for(const dx of [-.65,.65]){
    m.box(x+dx,elevation+.347,z,.091,.096,1.55,darkWood);
    for(const s of [-1,1]){
      rod([dx,elevation+.025,s*.52],[dx,elevation+.737,s*.18],.066,.066,timber,4);
      m.box(x+dx,elevation+.377,z+s*.66,.04,.038,.25,iron);
    }
  }
  for(const dz of [-.634,.634])m.box(x,elevation+.445,z+dz,1.88,.062,.285,timber,0,0,true);
  for(let i=-1;i<=1;i++)m.box(x,elevation+.737,z+i*.234,1.88,.057,.223,i?timber:darkWood,0,0,true);
  if(!cloth)return;
  // The folded umbrellas sit in heavy round stands under the tables.
  rod([0,elevation+.009,0],[0,elevation+.059,0],.246,.183,iron,8);
  rod([0,elevation+.01,0],[0,elevation+2.69,0],.023,.023,iron);
  round(0,elevation+2.68,0,.055,.045,.055,iron,6,3);
  // A short, pleated cap overlaps the long folds. The back row includes
  // one umbrella that hangs much looser than the others.
  const fold=(i,j)=>{
    const a=tau*i/16,r=[flare,flare*.5+.052,.105,.18,.05][j]*(i%2?.69:1);
    return [x+r*Math.sin(a),elevation+[1.33+.052*Math.cos(3*a),1.92,2.51,2.436+.014*(i%2),2.66][j],z+r*Math.cos(a)];
  };
  for(let i=0;i<16;i++)for(let j=0;j<4;j++)
    m.face(fold(i,j),fold(i+1,j),fold(i+1,j+1),fold(i,j+1),0,cloth);
}

function giraffe(m,x,z) {
  const {round,rod}=sculpture(m,x,z,.73);
  const hide=0xad845f,spot=0x63432f,mane=0x372622;
  round(0,.042,0,.635,.048,.255,0x50524b);
  for(const s of [-1,1]){
    // Knees, hocks and fetlocks of a standing giraffe.
    const dz=s*.111;
    for(const end of [-1,1]){
      const knee=[end*.35+s*.043,.48,dz],ankle=[end*.37+s*.074,.145,dz];
      rod([end*.28,1,dz],knee,.108,.042,spot);
      round(...knee,.054,.065,.054,hide,6,3);
      rod(knee,ankle,.04,.033,hide);
      round(ankle[0]-.023,.112,dz,.072,.054,.051,mane,6,4);
    }
  }
  const pattern=(i,j)=>(i+3*j)%5===0?hide:(i*j)%3?spot:0x75543b;
  round(0,.979,0,.47,.236,.213,pattern,15,8);
  round(-.28,1.04,0,.235,.246,.217,pattern,10,6);
  rod([.37,1.04,0],[.557,.609,0],.021,.015,hide);
  round(.554,.56,0,.028,.099,.036,mane,6,4);
  rod([-.17,1.193,0],[-.486,1.983,0],.054,.03,mane);
  rod([-.327,1.135,0],[-.554,1.955,0],.152,.077,hide,9);
  for(const s of [-1,1]){
    for(let j=0;j<6;j++){
      const r=.136-j*.011;
      round(-.35-j*.036+.026*(j%2),1.23+.115*j,s*r,.055,.052,.019,spot,6,3);
      // Stagger the two rows of chest markings around the narrowing neck.
      const t=.14+.122*j+.031*s,rad=.152-.075*t;
      round(-.327-.227*t-.77*rad,1.135+.82*t,s*rad*.54,.032,.043,.042,spot,6,3);
    }
    rod([-.546,2.01,s*.054],[-.516,2.135,s*.069],.023,.018,hide);
    round(-.516,2.138,s*.069,.027,.032,.028,spot,6,3);
    rod([-.505,1.999,s*.046],[-.434,2.069,s*.185],.042,.019,spot);
  }
  round(-.601,1.974,0,.146,.116,.109,hide);
  round(-.731,1.921,0,.145,.085,.087,0xc19a78);
  for(const s of [-1,1]){
    round(-.61,2.006,s*.102,.027,.027,.019,ink,6,4);
    round(-.83,1.942,s*.061,.018,.014,.012,mane,6,3);
  }
}

function tiger(m,x,z) {
  const {round,rod}=sculpture(m,x,z,.64);
  const gold=0xec8735,cream=0xffefd2;
  round(0,.046,0,.485,.055,.315,0x54803f);
  round(0,.422,0,.284,.347,.237,gold);
  round(0,.438,.151,.181,.298,.125,cream);
  round(-.106,.201,-.221,.221,.132,.192,gold);
  rod([.01,.133,-.33],[-.334,.137,-.282],.046,.037,gold);
  rod([-.33,.137,-.285],[-.389,.145,.049],.037,.029,gold);
  for(let i=0;i<4;i++)
    round(-.333-i*.016,.139,-.261+i*.088,.044,.044,.02,ink,6,3);
  for(const s of [-1,1]){
    round(s*.228,.27,-.059,.161,.21,.176,gold);
    rod([s*.166,.57,.181],[s*.217,.157,.222],.092,.078,gold);
    round(s*.229,.149,.25,.117,.071,.104,cream);
    round(s*.19,.956,.025,.081,.081,.067,ink);
    round(s*.19,.958,.074,.058,.056,.042,0xd29979,6,4);
    for(const y of [.265,.378,.491])
      rod([s*.271,y,.226],[s*.173,y-.053,.301],.017,0,ink);
    for(const y of [.196,.277,.353]){
      const r=Math.sqrt(1-((y-.27)/.21)**2);
      rod([s*(.228+.156*r),y,-.059],[s*.309,y-.032,.096],.022,0,ink);
    }
    rod([s*.254,.541,-.072],[s*.208,.464,.161],.026,0,ink);
  }
  round(0,.787,.024,.302,.265,.245,gold,12,8);
  for(const s of [-1,1]){
    round(s*.19,.75,.163,.119,.123,.098,cream);
    round(s*.099,.843,.244,.048,.057,.029,white);
    round(s*.093,.848,.269,.023,.033,.018,ink,6,4);
    round(s*.069,.759,.257,.09,.067,.054,cream);
    for(const y of [.826,.886])
      rod([s*.257,y,.147],[s*.149,y-.041,.243],.026,0,ink);
    rod([s*.088,1.018,.124],[s*.058,.917,.244],.024,0,ink);
  }
  round(0,.788,.311,.045,.027,.023,ink);
  round(0,.678,.215,.082,.039,.043,ink);
  round(0,.668,.248,.044,.027,.02,0xe48575,6,3);
}

function turtle(m,x,z) {
  const {round,rod}=sculpture(m,x,z,.32);
  const green=0x39834e;
  round(0,.051,0,.65,.068,.323,0x336843);
  for(const s of [-1,1])for(const k of [-1,1]){
    rod([k*.204,.366,s*.118],[k*.335,.128,s*.207],.097,.079,green);
    round(k*.335,.139,s*.215,.11,.057,.098,green);
  }
  rod([-.231,.31,0],[-.528,.48,0],.099,.072,green);
  round(-.581,.493,0,.139,.088,.086,green);
  for(const s of [-1,1]){
    round(-.614,.52,s*.081,.021,.026,.01,ink,6,3);
    round(-.617,.527,s*.091,.009,.01,.005,white,5,3);
  }
  round(0,.302,0,.397,.11,.275,0xafa16d);
  round(0,.392,0,.452,.235,.304,(i,j)=>(i+j)%3===0?0x765641:0x976a49,12,6);
  round(0,.344,0,.491,.063,.337,0x563d32,12,4);
  rod([.307,.283,0],[.577,.2,0],.059,0,green);
}

function ram(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.26);
  const fleece=0x624b39,horn=0xb2a38a;
  round(0,.032,0,.531,.044,.201,0x364735);
  round(-.062,.463,0,.363,.19,.155,fleece,10,6);
  rod([.169,.463,0],[.324,.714,0],.132,.092,fleece);
  round(.347,.721,0,.146,.129,.097,0x554334);
  round(.447,.67,0,.099,.067,.067,0x90785d);
  round(.524,.656,0,.036,.031,.046,ink,6,3);
  for(const s of [-1,1]){
    for(const k of [-1,1]){
      const hoof=[.23*k-.05+.03*s,.107,.101*s];
      rod([.229*k-.047,.439,.071*s],hoof,.063,.031,fleece);
      round(...hoof,.055,.049,.043,ink,6,4);
    }
    round(.421,.734,.074*s,.018,.021,.014,ink,6,3);
    // Curl each horn behind its ear and back up under the cheek.
    const curl=t=>{
      const a=t*5.42,r=.113-.051*t;
      return [.288+r*Math.cos(a),.74+r*Math.sin(a),s*(.086+t*.064)];
    };
    for(let j=0;j<9;j++)
      rod(curl(j/9),curl((j+1)/9),.044-.003*j,.041-.003*j,horn,5);
  }
  rod([-.36,.49,0],[-.46,.353,0],.05,.025,fleece);
}

function skunk(m,x,z) {
  const {round,rod}=sculpture(m,x,z,-.62);
  round(0,.029,0,.189,.042,.176,0x3c5245);
  round(0,.171,0,.098,.127,.157,ink);
  round(0,.212,.147,.091,.078,.085,ink);
  round(0,.269,.138,.021,.033,.077,white,6,4);
  rod([0,.167,-.139],[0,.462,-.151],.061,.085,ink);
  round(0,.438,-.123,.093,.103,.107,ink);
  round(0,.482,-.12,.075,.068,.092,white);
  for(const s of [-1,1]) {
    round(.041*s,.219,.216,.013,.014,.01,white,5,3);
    round(.061*s,.093,.121,.027,.036,.064,ink,5,3);
    rod([.027*s,.282,.086],[.051*s,.29,-.09],.013,.02,white);
    rod([.051*s,.29,-.09],[.064*s,.484,-.095],.02,.025,white);
  }
}

// Alternating directions of the animals on the little welcome totem.
export function drawWelcomeStack(m,x,z) {
  const {round,rod}=sculpture(m,x,z);
  const pink=0xe36f83,red=0xdb342d,gold=0xf0ae3a;
  round(0,.041,0,.309,.048,.236,0x385347);
  round(.025,.324,0,.248,.167,.149,(i,j)=>(i+2*j)%5<2?ink:white,12,6);
  round(-.182,.405,.05,.138,.125,.121,ink);
  round(-.24,.364,.133,.117,.067,.074,0xe3adbd);
  round(.004,.729,0,.208,.139,.143,pink);
  round(.182,.745,.04,.105,.103,.105,pink);
  round(.253,.726,.104,.068,.05,.058,0xf696a8);
  for(const s of [-1,1]){
    for(const k of [-1,1]){
      round(s*.136,.157,k*.085,.045,.099,.045,ink,6,4);
      round(s*.118,.57,k*.073,.041,.087,.039,pink,6,4);
      round(s*.118,.506,k*.073,.041,.035,.04,ink,6,3);
    }
    rod([-.183+s*.085,.472,.055],[-.183+s*.137,.559,.064],.029,0,white);
    round(-.24+s*.053,.378,.195,.018,.013,.01,ink,6,3);
    round(-.185+s*.049,.447,.149,.017,.02,.018,white,6,3);
    round(-.188+s*.049,.446,.164,.01,.012,.007,ink,6,3);
    rod([.151+s*.048,.799,.061],[.151+s*.072,.869,.033],.037,0,pink);
    round(.183+s*.057,.772,.128,.013,.013,.01,ink,6,3);
    round(.253+s*.028,.727,.153,.01,.012,.009,ink,5,3);
    rod([s*.04,.85,0],[s*.04,.954,0],.013,.013,gold);
  }
  round(-.028,1.011,0,.141,.106,.094,white);
  round(-.117,1.114,0,.059,.097,.058,white);
  round(-.117,1.213,0,.056,.035,.026,red);
  round(-.13,1.096,.038,.016,.039,.027,red);
  round(-.136,1.159,.049,.009,.011,.009,ink,6,3);
  rod([-.166,1.148,0],[-.226,1.138,0],.024,0,gold);
  for(let j=0;j<3;j++)rod([.044,1.006,0],[.144+j*.04,1.167-j*.042,0],.046,.018,white);
  m.box(x+.078,.066,z+.173,.023,.22,.021,timber);
  m.box(x+.078,.17,z+.174,.298,.116,.022,darkWood);
  // Tiny raised capitals on the cow's plaque, in the same batch.
  const strokes={
    W:[[0,5,1,0],[1,0,2,2],[2,2,3,0],[3,0,4,5]],
    E:[[0,0,0,5],[0,5,4,5],[0,2.5,3,2.5],[0,0,4,0]],
    L:[[0,5,0,0],[0,0,4,0]],C:[[4,5,0,5],[0,5,0,0],[0,0,4,0]],
    O:[[0,5,4,5],[4,5,4,0],[4,0,0,0],[0,0,0,5]],
    M:[[0,0,0,5],[0,5,2,2],[2,2,4,5],[4,5,4,0]]
  };
  for(const [i,glyph] of [...'WELCOME'].entries()){
    for(const [a,b,c,d] of strokes[glyph]){
      const norm=Math.hypot(c-a,d-b),dx=(b-d)*.41/norm,dy=(c-a)*.41/norm;
      const p=(u,v)=>[x-.058+i*.04+.007*u,.201+.01*v,z+.19];
      m.face(p(a-dx,b-dy),p(c-dx,d-dy),p(c+dx,d+dy),p(a+dx,b+dy),0,white);
    }
  }
}

const burgundy=0x972337;
const tables=[
  [.97,1.18,burgundy],[4.35,1.21,0xd43b42,0,.27],[7.22,1.21,burgundy,0,.23],
  [10.55,1.21,burgundy,0,.465],[14.9,1.14,0xee815c,0,.26],
  [4.27,3.16,burgundy],[7.24,3.16],[10.61,3.16,burgundy]
];
const planters=[[.26,4.4],[4.15,4.43],[9.91,4.32],[12.84,2.92]];
const cactusBase=[13.3,3.04],bin=[13.91,2.96];
const animals=[
  [tiger,3.39,4.43,.96,.78],[giraffe,5.76,4.21,1.01,.95],[turtle,8.74,4.28,1.31,.68],
  [ram,14.57,2.37,1.05,.51],[skunk,15.4,2.37,.41,.45]
];

function lights(m) {
  const {rod,round}=sculpture(m,0,0);
  for(const [x,z] of planters){
    m.box(x,.005,z,.484,.409,.484,darkWood);
    for(let j=0;j<4;j++)m.box(x,.03+.102*j,z,.509,.093,.509,timber);
    m.box(x,.437,z,.56,.037,.56,0x9a6946);
    m.box(x,.474,z,.446,.005,.446,0x352219);
    m.box(x,.47,z,.105,2.29,.105,timber);
    m.box(x,2.75,z,.119,.048,.119,iron);
  }
  const cable=[[.055,.08],...planters,[14.81,.12]];
  for(let i=1;i<cable.length;i++){
    const [x,z]=cable[i-1],[u,v]=cable[i],length=Math.hypot(u-x,v-z);
    const n=Math.ceil(length/.7);
    const point=t=>[x+(u-x)*t,2.713-.224*length*t*(1-t),z+(v-z)*t];
    for(let j=0;j<n;j++){
      rod(point(j/n),point((j+1)/n),.009,.009,iron,3);
      const [a,y,b]=point((j+.5)/n);
      m.box(a,y-.095,b,.032,.111,.032,iron);
      round(a,y-.116,b,.027,.041,.027,0xffdf99,6,3);
    }
  }
}

function cactus(m) {
  const {round,rod}=sculpture(m,...cactusBase);
  const green=0x307448;
  round(0,.079,0,.168,.106,.154,0xc2ae93);
  rod([0,.1,0],[0,.892,0],.069,.062,green,8);
  round(0,.886,0,.062,.101,.062,green);
  for(const s of [-1,1]){
    const y=.462+s*.112;
    rod([0,y,0],[s*.141,y+.023,0],.042,.039,green);
    rod([s*.141,y,0],[s*.141,y+.218,0],.043,.038,green);
    round(s*.141,y+.218,0,.038,.052,.038,green,6,4);
  }
  const [x,z]=bin;
  m.box(x,-.02,z,.57,1.01,.6,0x302e30);
  m.box(x,.983,z,.633,.099,.672,iron);
  m.box(x,1.076,z+.03,.307,.052,.098,iron);
}

const signs=[[3.63,3.124,6.63,.698],[8.526,2.87,2.91,1.21]];

function patioWall(m){
  const {rod}=sculpture(m,0,0);
  // Gray downspouts step out to meet the red gutter above the signs.
  const pipe=0x3a3b40;
  for(const x of [.073,10.26]){
    m.box(x,.028,.064,.094,3.45,.09,pipe);
    rod([x,3.444,.063],[x,3.742,.519],.061,.061,pipe,4);
  }
  // The short yellow loop hangs from a tap below the right-hand board.
  const hose=0xc8a24b;
  rod([9.78,.89,0],[9.78,.89,.154],.034,.034,iron,5);
  for(const x of [9.75,9.81])rod([x,.91,.132],[x,.172,.133],.013,.013,hose,4);
  rod([9.75,.172,.133],[9.81,.172,.133],.013,.013,hose,4);
}

export function drawPatio(m,layer) {
  if(layer==='shell'){
    for(const [x,y,w,h] of signs)m.box(x,y-h/2,.046,w,h,.103,0x302623);
  } else if(layer==='details') {
    patioWall(m);
    for(const table of tables)picnic(m,...table);
    lights(m);
    for(const [draw,x,z] of animals)draw(m,x,z);
    cactus(m);
  }
}

export function addPatioColliders(add){
  for(const [x,z] of tables)add(x,z,1.88,1.55);
  for(const [x,z] of planters)add(x,z,.54,.54);
  for(const [,x,z,w,d] of animals)add(x,z,w,d);
  add(...cactusBase,.33,.31);
  add(...bin,.61,.64);
}

// Hand-painted panels. Both share a single 1280 x 512 atlas.
function jungle(c){
  c.fillStyle='#325730';c.fillRect(0,0,1280,144);
  c.save();c.beginPath();c.rect(0,0,1280,144);c.clip();
  for(let i=0;i<128;i++){
    const x=(i*123)%1280,y=i%2?147:-3;
    c.save();c.translate(x,y);c.rotate((i%2?Math.PI:0)+Math.sin(i)*.83);
    c.fillStyle=['#193827','#497341','#a7b147','#287343','#093b34'][i%5];
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-41,49,0,93);
    c.quadraticCurveTo(34,49,0,0);c.fill();
    c.fillStyle='#efe98566';c.fillRect(-1,0,2,86);c.restore();
  }
  for(let i=0;i<32;i++){
    const x=i*179%1280,y=i*53%144;
    c.fillStyle='#ed7644';c.beginPath();c.arc(x,y,9,0,tau);c.fill();
    c.fillStyle='#ffdc55';c.beginPath();c.arc(x,y,4,0,tau);c.fill();
  }
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  function letters(text,x,y,w,size){
    c.font='900 '+size+'px Impact, Arial, sans-serif';
    c.strokeStyle='#301d22';c.lineWidth=14;c.strokeText(text,x+6,y+5,w);
    c.strokeStyle='#f6d986';c.lineWidth=6;c.strokeText(text,x,y,w);
    c.fillStyle='#e53e48';c.fillText(text,x,y,w);
  }
  letters('WELCOME',340,79,640,146);
  letters('TO',746,48,108,64);letters('THE',746,102,126,64);
  letters('JUNGLE',1046,79,431,146);
  c.restore();
}

// Original cartoon portrait, sombrero and taco for the red sign.
export function paintSissyLogo(c,x,y,w,h,bg='#b41f37') {
  const ivory='#fff3ce',dark='#47202c',gold='#f9be38',skin='#ffc88c';
  function oval(x,y,w,h,fill,angle=0) {
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fill();
  }
  c.save();c.translate(x,y);c.scale(w/830,h/360);c.beginPath();c.rect(0,0,830,360);c.clip();
  c.fillStyle=ivory;c.fillRect(0,0,830,360);
  c.fillStyle=bg;c.fillRect(8,8,814,344);
  c.textAlign='center';c.textBaseline='middle';
  function label(text,x,y,width,size) {
    c.font='bold '+size+'px Georgia, serif';
    c.lineWidth=8;c.strokeStyle=dark;c.strokeText(text,x+3,y+2,width);
    c.fillStyle=ivory;c.fillText(text,x,y,width);
  }
  label('SISSY’S',234,72,420,102);
  label('TACOS',232,278,410,109);
  label('MT. WASHINGTON',232,336,379,29);
  function taco(x,y,r) {
    c.save();c.translate(x,y);c.rotate(-.102);
    c.fillStyle=ivory;c.beginPath();c.arc(0,0,r,Math.PI,tau);c.fill();
    for(let i=0;i<35;i++) {
      const a=Math.PI*(1+(i+.5)/35);
      oval(r*.83*Math.cos(a),r*.85*Math.sin(a),r*.114,r*.091,['#333a23','#87ac41','#ce3d33'][i%3]);
    }
    c.fillStyle=gold;c.beginPath();c.arc(0,0,r*.77,Math.PI,tau);c.fill();
    for(let i=0;i<18;i++)
      oval(r*.62*Math.cos(i*2.74),-r*(.24+.12*Math.sin(i*3.6)),r*.022,r*.025,'#c96b2a');
    c.restore();
  }
  taco(234,220,111);
  oval(645,363,165,137,'#191c27');
  oval(650,342,27,34,ivory,-.68);oval(681,342,27,34,ivory,.68);
  for(const s of [-1,1])for(let j=0;j<10;j++){
    const x=627+s*(88+Math.sin(j*4)*19),y=125+j*14;
    oval(x,y,29,24,'#c58136');oval(x+3,y,23,21,'#ffde86');oval(x+3,y,13,11,'#e49f41');
  }
  oval(628,192,76,83,skin);
  c.lineWidth=7;c.strokeStyle=dark;
  for(const x of [595,666]){
    c.beginPath();c.arc(x,182,15,3.45,5.95);c.stroke();
  }
  oval(578,208,13,7,'#e89776');oval(680,208,13,7,'#e89776');
  c.beginPath();c.arc(629,199,31,.25,2.87);c.stroke();
  c.save();c.translate(623,126);c.rotate(-.157);
  oval(0,-23,55,90,gold);oval(0,1,166,36,gold);
  for(let i=-9;i<=9;i++){
    const y=9-.0012*i*i*220;
    c.fillStyle=i%2?'#b34430':'#627527';
    c.beginPath();c.moveTo(i*16-6,y-10);c.lineTo(i*16+6,y-10);c.lineTo(i*16,y+8);c.fill();
  }
  c.restore();
  taco(518,315,74);
  oval(512,327,54,17,skin,.24);
  c.fillStyle=ivory;c.fillRect(0,352,830,8);
  c.restore();
}

export function addPatioArt(scene,frame){
  const canvas=document.createElement('canvas');
  canvas.width=1280;canvas.height=512;
  const c=canvas.getContext('2d');
  jungle(c);paintSissyLogo(c,0,152,830,360);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const positions=[],uv=[],indices=[];
  for(const [i,[x,y,w,h]] of signs.entries()){
    const first=positions.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      positions.push(x+(u-.5)*w,y+(v-.5)*h,.112);
      uv.push((4+u*(i?822:1272))/1280,1-((i?156:4)+(1-v)*(i?352:136))/512);
    }
    indices.push(first,first+1,first+2,first,first+2,first+3);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();
  const art=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map}));
  art.name='Sissy’s Tacos patio artwork';
  art.position.set(frame.x,0,frame.z);art.rotation.y=frame.angle;
  scene.add(art);
}
