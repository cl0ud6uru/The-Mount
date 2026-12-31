// North Bardstown, north of Snapp Street. Local +Z faces the street.
// Reuse the building atlas and the existing distance-based detail batches.
import {surface} from './pavement.js';
import {rectangle,shedRoof} from './business/kit.js';

const shingle=1, louver=5, siding=48, loading=58, stucco=62, glass=64,
  brick=67, shopGlass=71, leaves=78, block=4;
const ivory=0xf4f0dc, white=0xfafafa, dark=0x28282a, concrete=0xb2aba2;
const pumpXs=[-2.75,2.75];
const office={x:-153.04,z:-165.8,angle:-1.2077};
const shop={x:-160.75,z:-186.87,angle:-1.41641};

function offset(b,x,z,turn=0) {
  const c=Math.cos(b.angle),s=Math.sin(b.angle);
  return {x:b.x+x*c+z*s,z:b.z+z*c-x*s,angle:b.angle+turn};
}

// Retain the survey key while centering the wall, roof and stair runs
// on the ridge behind the two roadside offices.
export const officeCenter=offset(office,1.189,-.815);
export const officeWalls={...office,w:10.18,d:14.11,height:7.723,roofColor:0x79675b,
  p:rectangle(officeCenter,0,0,10.18,14.11)};
const apartmentKey={x:-103.89,z:-186.36};
const rowFrame=offset({...apartmentKey,angle:-1.97884},.424,-1.195);
const rowWidth=41.815,rowDepth=9.72;
export const apartmentRow={...apartmentKey,angle:rowFrame.angle,w:rowWidth,d:rowDepth,
  p:rectangle(rowFrame,0,0,rowWidth,rowDepth),type:'house',roofColor:0x826d60,height:7.138};

// The asphalt loop and forecourt are classified partly as grass in the
// overhead survey. End each apron at Bardstown's slanted pavement edge.
export function northPaving(tile,quad) {
  tile(office.x,office.z);
  function strip(a,b,c,d,color,finish=surface.old,y=-.012,base=office) {
    const points=[a,b,c,d].map(([u,v])=>{
      const {x,z}=offset(base,u,v);
      return [x,z];
    });
    quad(...points,y,color,finish);
  }
  const asphalt=0x8a8277;
  strip([-10,-12],[-5,-12],[-5.17,7.16],[-10,7.16],asphalt);
  strip([-10,7.16],[-5.17,7.16],[-5.8,14],[-10,14],asphalt);
  strip([-10,14],[-5.8,14],[-4.37,17.6],[-11.3,17.8],asphalt);
  strip([5,-12],[9.65,-12],[9.28,7.16],[5.17,7.16],0x8b8173);
  strip([5.17,7.16],[9.28,7.16],[9.11,14],[4.36,14],0x908678);
  strip([4.36,14],[9.11,14],[10.5,17.2],[2.95,17.4],0x95897a);
  strip([-10,-13],[9.65,-13],[9.65,-7.2],[-10,-7.2],0x756f6b,surface.old,-.023);
  strip([-17,5],[-12.37,10.8],[-12.28,17.9],[-14.5,17.9],0xa89c83,surface.grass);
  strip([-17,5],[-16,-6],[-12.32,-8],[-12.37,10.8],0x928561,surface.grass);
  strip([10.52,-12],[39,-12],[39,16.4],[10.52,17.2],0x585856,surface.road);
  strip([9.65,-12],[10.52,-12],[10.52,12.3],[9.21,12.3],0x76814b,surface.grass);
  strip([9.21,12.3],[10.52,12.3],[10.52,14.63],[9.13,14],0x827f52,surface.grass);
  strip([-12.32,-8],[-10.08,-9],[-10.08,12.2],[-12.37,10.8],0x77814f,surface.grass);
  for(let i=0;i<6;i++) {
    const z=-5+i*2.81;
    strip([10.9,z],[16.04,z],[16.04,z+.095],[10.9,z+.095],0xdeb366,surface.paint,.004);
  }
  // 496 has a paved apron and a narrower gravel track around the south side.
  tile(shop.x,shop.z);
  strip([-10.8,8.8],[3.82,8.8],[5.6,17.5],[-10.66,21.43],0xaaa297,surface.old,-.006,shop);
  strip([-10.4,-5.69],[-5,-7.19],[-4.8,8.8],[-10.8,8.8],0x918a81,surface.old,-.006,shop);
  strip([3.82,8.8],[8.21,8.29],[9.71,16.51],[5.6,17.5],0xb9b2a2,surface.gravel,-.004,shop);
  strip([5.5,-8],[8.12,-7.89],[8.21,8.29],[4.96,8.667],0xa9a191,surface.gravel,-.004,shop);
}

function panel(m,x,y,z,w,h,skin,color=white) {
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,color);
}

// Stagger the masonry texture by whole bricks each storey. Clip the outer
// bays and the top courses to the roofline without stretching the pattern.
function brickCourses(m,z,w,y,phase,rise=0) {
  const height=x=>rise?Math.max(0,rise*(1-Math.abs(2*x/w))):1.851;
  const span=w/(rise?6:Math.round(w/2));
  for(let left=-w/2-phase*span;left<w/2-.001;left+=span) {
    const a=Math.max(-w/2,left),b=Math.min(w/2,left+span);
    const A=[a,y,z],B=[b,y,z],C=[b,y+height(b),z],D=[a,y+height(a),z];
    const uv=m.uv,n=uv.length;
    // End courses at the gable tips are triangles, with brick rows
    // aligned to the courses below them.
    const leftEnd=height(a)<.00001,rightEnd=height(b)<.00001;
    m.face(A,B,rightEnd?D:C,leftEnd||rightEnd?null:D,brick,0xc4cac1);
    const u=uv[n],v=uv[n+1],du=uv[n+2]-u,dv=uv[n+5]-v;
    const U=x=>u+du*(x-left)/span;
    uv[n]=U(a);uv[n+2]=U(b);
    uv[n+4]=U(rightEnd?a:b);
    uv[n+5]=v+dv*height(rightEnd?a:b)/1.851;
    if(!leftEnd&&!rightEnd){
      uv[n+6]=U(a);
      uv[n+7]=v+dv*height(a)/1.851;
    }
  }
}

function gable(m,x,y,z,w,d,rise,roof,skin,color) {
  const a=[x-w/2,y,z+d/2],b=[x+w/2,y,z+d/2],c=[x+w/2,y,z-d/2],e=[x-w/2,y,z-d/2];
  const f=[x,y+rise,z+d/2],g=[x,y+rise,z-d/2];
  if(skin!==brick){
    m.face(a,b,f,null,skin,color);
    m.face(c,e,g,null,skin,color);
    m.face(e,c,b,a,0,ivory);
  }
  const lift=([X,Y,Z],h=.16)=>[X,Y+h,Z];
  for(const [p,q,r,t] of [[a,f,g,e],[f,b,c,g]]) {
    m.face(t,r,q,p,0,ivory);
    m.face(p,q,lift(q),lift(p),0,ivory);
    m.face(r,t,lift(t),lift(r),0,ivory);
    m.face(lift(p),lift(q),lift(q,.201),lift(p,.201),0,0x443c37);
    m.face(lift(r),lift(t),lift(t,.201),lift(r,.201),0,0x443c37);
  }
  // Courses follow the eaves, including the long roof behind the offices.
  const bays=Math.max(1,Math.round(d/3.28)),rows=Math.max(1,Math.round(Math.hypot(w/2,rise)/3.2));
  for(const s of [-1,1]){
    const at=(i,j)=>[x+s*w/2*(1-j/rows),y+.201+rise*j/rows,z+s*d*(.5-i/bays)];
    for(let i=0;i<bays;i++)for(let j=0;j<rows;j++)
      m.face(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),shingle,roof);
  }
  m.box(x,y+rise+.17,z,.134,.084,d+.04,0x49423d);
  for(const sign of [-1,1]) {
    m.box(x+sign*w/2,y-.06,z,.12,.22,d,ivory);
    m.box(x+sign*(w/2+.07),y+.068,z,.135,.11,d,skin===brick?0x48392d:0xc8c1ad);
  }
}

function windowSash(m,x,y,z,w,h,shutters=false) {
  m.box(x,y,z+.044,w,h,.11,white);
  panel(m,x,y+.073,z+.105,w-.145,h-.146,glass);
  m.box(x,y+h*.48,z+.115,w-.09,.055,.045,white);
  m.box(x,y-.046,z+.075,w+.091,.062,.19,ivory);
  if(shutters)for(const s of [-1,1]){
    const cx=x+s*(w/2+.197);
    m.box(cx,y,z+.04,.37,h,.1,0x888177);
    for(const yy of [y+.05,y+h*.5+.025])panel(m,cx,yy,z+.105,.282,h/2-.08,louver,0xaca399);
  }
}

function bush(m,x,z) {
  const p=(i,y,r)=>[x+Math.sin(i*Math.PI/4)*r,y,z+Math.cos(i*Math.PI/4)*r];
  for(let i=0;i<8;i++) {
    m.face(p(i,0,.72),p(i+1,0,.72),p(i+1,.68,.9),p(i,.68,.9),leaves,0xa4b287);
    m.face(p(i,.68,.9),p(i+1,.68,.9),p(i+1,1.25,.61),p(i,1.25,.61),leaves,0xb8cb9f);
    m.face(p(i,1.25,.61),p(i+1,1.25,.61),[x,1.5,z],null,leaves,0xc2d0b9);
  }
}

function garageOffice(m,b,detail) {
  const front=b.d/2;
  m.place(officeCenter);
  if(!detail) {
    // Break the long faces into bays so individual bricks stay the same scale.
    for(let i=0;i<4;i++){
      const width=i%2?b.d:b.w,depth=i%2?b.w:b.d;
      m.place(offset(officeCenter,0,0,i*Math.PI/2));
      for(let row=0;row<3;row++)
        brickCourses(m,depth/2,width,row*1.851-.06,row*3/8);
      if(i%2===0)brickCourses(m,depth/2,width+.63,5.493,0,1.976);
      if(i%2)for(const x of [-3.9,2.1])for(const y of [.561,3.138])
        windowSash(m,x,y,depth/2,.92,1.976);
    }
    m.place(officeCenter);
    gable(m,0,5.493,0,b.w+.63,b.d+.62,1.976,0x79675b,brick,white);
    for(const x of [-3.2,3.2])windowSash(m,x,3.138,front,1.04,1.976,true);
    windowSash(m,3.2,.561,front,1.04,1.976,true);
    // Off-centre door beneath the short cream portico.
    m.box(-.43,.19,front+.03,1.21,2.37,.13,ivory);
    m.box(-.43,.21,front+.116,1.04,2.26,.06,0x433129);
    panel(m,-.43,1.18,front+.152,.78,1.08,shopGlass);
    m.box(-2.09,1.44,front+.06,1.41,.74,.078,ivory);
    m.box(-1.33,-.05,8.22,3.89,.27,2.37,concrete);
    for(const s of [-1,1])m.box(-1.33+1.76*s,.22,9.22,.28,2.414,.28,ivory);
    gable(m,-1.33,2.634,8.39,4.65,2.83,.86,0x794d38,siding,0x999c83);
    // Rear landing and open timber flight above the asphalt service loop.
    m.place(offset(officeCenter,0,-front,Math.PI));
    const timber=0x885a43;
    for(const y of [.12,3.245]){
      panel(m,.66,y,.026,1.17,2.23,0,ivory);
      panel(m,.66,y,.034,1.02,2.154,0,0x503e37);
    }
    m.box(.66,5.418,.342,1.324,.127,.731,0x907f6f,0,shingle,true);
    m.box(.65,3.026,.854,1.74,.174,1.701,timber,72,72,true);
    for(const x of [-.158,1.458])m.box(x,0,1.643,.114,4.116,.115,timber);
    m.box(.65,4.076,1.643,1.763,.087,.112,timber);
    m.box(1.458,4.076,.847,.115,.087,1.691,timber);
    for(let i=0;i<16;i++){
      const u=-4.54+.27*i,y=.2*i;
      m.face([u,y,.426],[u,y,1.669],[u,y+.2,1.669],[u,y+.2,.426],0,timber);
      m.face([u,y+.2,1.669],[u+.27,y+.2,1.669],[u+.27,y+.2,.426],[u,y+.2,.426],72,0xb48a67);
    }
    for(const v of [.43,1.665]){
      for(const h of [-.147,1.03]){
        const p=(i,t)=>[-4.54+.27*i,h+.2*i+t,v];
        m.face(p(0,0),p(16,0),p(16,h<0?.31:.096),p(0,h<0?.31:.096),0,timber);
        m.face(p(0,h<0?.31:.096),p(16,h<0?.31:.096),p(16,0),p(0,0),0,timber);
      }
      for(let i=0;i<16;i+=4)m.box(-4.51+.27*i,.2*i,v,.078,1.109,.076,timber);
    }
    return;
  }
  m.box(.006,1.12,front+.18,.081,.071,.11,0xb5a172);
  m.box(-.43,.224,front+.19,1.45,.12,.373,0x907963);
  m.box(0,7.281,front+.031,.125,.143,.216,white);
  for(const s of [-1,1]) {
    bush(m,-1.33+s*2.65,8.17);
    m.box(s*5.046,0,front+.06,.1,5.517,.1,0x503a30);
    m.box(s*5.226,5.409,front+.06,.438,.108,.109,0x503a30);
    m.box(-1.33+s*1.76,2.496,9.22,.37,.14,.36,ivory);
    m.box(-1.33+s*1.76,.22,9.22,.37,.12,.36,ivory);
  }
  m.box(-1.33,-.05,9.93,1.49,.09,1.13,concrete);
  m.box(-3.32,-.05,11.21,5.46,.09,1.44,concrete);
  m.place(office);
  // Low timber rack of individual metal mailboxes on the grass verge.
  for(const x of [-3.96,-1.16])m.box(x,-.05,14.18,.126,1.11,.126,0x765536);
  m.box(-2.56,1.03,14.18,3.23,.086,.18,0x765536);
  for(let i=0;i<9;i++){
    const x=-4+i*.36;
    const gray=i===4?0x72767d:0x8d9093;
    m.box(x,1.11,14.18,.305,.22,.53,gray);
    for(let j=0;j<5;j++){
      const p=(k,z)=>[x-.1525*Math.cos(k*Math.PI/5),1.33+.109*Math.sin(k*Math.PI/5),z];
      m.face(p(j,14.445),p(j+1,14.445),p(j+1,13.915),p(j,13.915),0,gray);
      m.face(p(j+1,14.445),p(j,14.445),[x,1.33,14.445],null,0,gray);
      m.face(p(j,13.915),p(j+1,13.915),[x,1.33,13.915],null,0,gray);
    }
    m.box(x,1.28,14.46,.093,.047,.036,dark);
    m.box(x+.154,1.227,14.281,.018,.042,.201,0x9b4134);
  }
  // Fence and painted parking bays along the adjoining fuel forecourt.
  for(let z=-16;z<=11;z+=3)m.box(10.48,-.04,z,.068,1.27,.068,dark);
  for(const y of [.12,1.14])m.box(10.48,y,-2.5,.061,.062,27,dark);
  // Crossed wires are visible from the drive and from the fuel pumps.
  for(let i=0;i<105;i++)for(const s of [-1,1]){
    const z=-15.55+i*.25,w=z+s*.44;
    const a=[10.48,.12,z],c=[10.48,1.14,w+.017],d=[10.48,1.14,w],p=[10.48,.12,z+.017];
    m.face(a,p,c,d,0,0x5a605c);
    m.face(d,c,p,a,0,0x5a605c);
  }
  m.box(-10.09,-.05,.18,.165,.193,24.76,0x908672);
  m.box(8.89,-.05,16.23,1.23,.076,1.1,concrete);
  m.box(8.89,.025,16.23,.76,.018,.67,0x3e3530);
  for(let k=0;k<6;k++)m.box(8.89,.043,15.98+.1*k,.77,.022,.03,0x90816e);
  // Wood screen and hedge beside the far end of the drive.
  m.box(10.47,-.05,-18.09,.137,1.79,4.12,0x845339,72);
  m.box(12.23,-.05,-20.09,3.56,1.79,.137,0x78452c,72);
  bush(m,11.63,-20.86);bush(m,13.35,-20.94);
}

function gableShop(m,b,detail) {
  const front=b.d/2;
  if(!detail) {
    // Painted brick under the low canopy, with a white windowed attic.
    for(let side=0;side<4;side++){
      const width=side%2?b.d:b.w,depth=side%2?b.w:b.d,n=Math.round(width/1.1);
      m.place(offset(b,0,0,side*Math.PI/2));
      for(let i=0;i<n;i++)for(let row=0;row<4;row++)
        panel(m,width*((i+.5)/n-.5),row*.78-.06,depth/2,width/n,.78,block,0xeaf3ff);
    }
    m.place(b);
    gable(m,0,3.06,0,b.w+.66,b.d+.57,2.71,0x636572,stucco,0xeaf3ff);
    for(const x of [-2.04,2.53])for(const s of [-1,1])
      windowSash(m,x+s*.47,.83,front,.91,1.47);
    m.box(-.18,.07,front+.058,1.07,2.21,.135,0x224480);
    panel(m,-.18,.93,front+.14,.81,1.19,shopGlass);
    m.box(0,-.05,7.57,9.32,.14,2.69,concrete);
    shedRoof(m,-4.945,4.945,9.18,6.16,2.664,3.177,shingle,0x55565b,white);
    m.box(0,2.69,8.54,2.61,1.16,.24,white);
    panel(m,0,2.91,8.675,2.59,.2,0,0x224480);
    for(const x of [-.88,.88])panel(m,x,3.25,8.675,.38,.4,0,0xad3d3a);
    for(const x of [-4.18,4.18]){
      for(let row=0;row<3;row++)m.box(x,.09+.84*row,8.56,.5,.84,.51,0xeaf3ff,block);
      m.box(x,2.42,8.56,.65,.13,.62,white);
    }
    m.place(offset(b,b.w/2,0,Math.PI/2));
    for(const x of [-3.48,.2,3.82])windowSash(m,x,.85,0,.97,1.4);
    // Narrow shed dormer on the north roof pitch.
    m.place(offset(b,0,-.66,-Math.PI/2));
    shedRoof(m,-1.47,1.47,5.11,.124,5.024,5.926,shingle,0x61616a,white);
    panel(m,0,3.292,4.982,2.792,1.673,siding,white);
    for(const s of [-1,1]){
      const u=s*1.395;
      m.face([u,3.296,4.982],[u,4.962,4.982],[u,5.885,.153],null,siding,white);
      m.face([u,5.885,.153],[u,4.962,4.982],[u,3.296,4.982],null,siding,white);
    }
    m.box(.403,5.596,2.071,.124,.629,.124,0x868585);
    // Twin rails flank the short ramp from the drive up to the porch.
    m.place(b);
    m.face([-3.91,.004,11.59],[-2.53,.004,11.59],[-2.53,.094,8.91],[-3.91,.094,8.91],0,0x858987);
    for(const x of [-3.91,-2.53])m.box(x,1.014,10.25,.089,.086,2.68,0x666d6d);
    return;
  }
  windowSash(m,0,4.05,front+.34,.82,1);
  m.face([-.61,5.24,front+.31],[.61,5.24,front+.31],[0,5.57,front+.31],null,louver,0x6b6d70);
  m.box(0,3.6,front+.56,.98,.45,.49,0x646467,louver);
  m.box(4.43,-.04,front+.07,.09,3.14,.085,white);
  m.box(-.18,.094,front+.484,1.19,.022,.715,0x615349);
  for(const x of [-3.91,-2.53])for(let i=0;i<7;i++)
    m.box(x,.074-.012*i,8.95+.432*i,.052,.953+.012*i,.054,0x7e8581);
  m.box(5.47,-.04,2.78,.73,1.1,.76,0x28463d);
  m.box(5.47,1.052,2.78,.81,.11,.84,dark);
}

const apartmentLandings=[-rowWidth/3,0,rowWidth/3];
function apartments(m,b,detail) {
  const front=b.d/2,timber=0x804539,deck=2.808,eave=5.12;
  m.place(rowFrame);
  if(!detail) {
    m.box(0,-.06,0,b.w,deck+.06,b.d,0xa9a698,stucco);
    m.box(0,deck,0,b.w,eave-deck,b.d,0xb7b699,siding);
    m.place(offset(rowFrame,0,0,Math.PI/2));
    gable(m,0,eave,0,10.612,42.545,1.764,0x826d60,siding,0xb7b699);
    m.place(rowFrame);
  }
  for(const x of apartmentLandings) {
    if(!detail) {
      for(const s of [-1,1]){
        panel(m,x+s*4.89,.01,front+.036,2.97,2.442,loading,0x5a493e);
        m.box(x+s*.81,deck,front+.05,1.06,2.036,.1,0x4a3729);
        for(const dx of [3.61,5.52])windowSash(m,x+s*dx,3.38,front,1.06,1.253);
        m.box(x+s*1.96,-.04,front+1.285,.173,5.195,.173,timber);
      }
      m.box(x,deck-.18,front+.742,4.29,.18,1.539,timber,0,0,true);
      m.box(x,5.023,front+.942,4.63,.237,1.975,ivory,0,shingle,true);
      continue;
    }
    m.place(offset(rowFrame,0,0,Math.PI));
    for(const dx of [-4.37,4.37]){
      windowSash(m,-x+dx,3.426,front,1.184,1.199);
      windowSash(m,-x+dx,1.035,front,1.184,1.133);
    }
    m.place(rowFrame);
    // Open stairs descend across the building face into the garage court.
    for(const s of [-1,1]){
      const cx=x+s*.81;
      m.box(cx,deck,front+.117,1.17,2.113,.107,ivory);
      m.box(cx,deck,front+.17,1.03,2.04,.09,0x463328);
      m.box(cx+s*.33,deck+.974,front+.23,.068,.072,.062,ivory);
      m.box(x+s*1.96,deck+.913,front+.754,.083,.091,1.512,timber);
    }
    m.box(x+.56,deck+.908,front+1.462,2.85,.095,.09,timber);
    for(let k=0;k<13;k++)m.box(x-.84+k*.217,deck,front+1.463,.044,.94,.046,timber);
    m.box(x-2.14,-.01,front+2.65,.105,deck+1.064,.11,timber);
    for(let k=0;k<16;k++){
      const u=x-2.01+k*.263,y=deck*(1-k/16);
      m.box(u,y-.18,front+2.11,.264,.18,1.16,timber);
      m.box(u,y,front+2.65,.05,.91,.05,timber);
    }
    for(const z of [front+1.58,front+2.65]) {
      for(const y of [-.18,.875]) {
        const a=x-2.14,c=a+4.208;
        const p=[a,deck+.1+y,z],q=[c,.10+y,z],r=[c,.2+y,z],t=[a,deck+.2+y,z];
        m.face(p,q,r,t,0,timber);
        m.face(t,r,q,p,0,timber);
      }
    }
  }
}

function fuelShop(m,b,detail) {
  const front=b.d/2,strip=0x227c69;
  if(!detail) {
    // The narrower stockroom fills only the back left of the L-shaped lot.
    m.box(0,-.06,3,b.w,4.61,9.18,ivory,stucco);
    m.box(-5.76,-.06,-4.59,3.72,4.57,6,ivory,stucco);
    for(let row=0;row<3;row++)for(let i=0;i<10;i++){
      const q=(i-4.5)*1.525;
      panel(m,q,-.05+row*1.51,front+.008,1.525,1.51,block,ivory);
      m.face([-7.637,-.05+row*1.51,q-.7625],[-7.637,-.05+row*1.51,q+.7625],
        [-7.637,1.46+row*1.51,q+.7625],[-7.637,1.46+row*1.51,q-.7625],block,ivory);
    }
    for(const y of [.48,2.86,4.47]){
      m.box(0,y,3,b.w+.08,.16,9.25,strip);
      m.box(-5.76,y,-4.6,3.76,.16,6.02,strip);
    }
    for(const x of [-5.59,-2.31,1.01,6.17])panel(m,x,.73,front+.05,2.65,1.63,shopGlass);
    m.box(3.77,.025,front+.06,2.26,2.41,.158,white);
    panel(m,3.77,.035,front+.154,2.16,2.34,shopGlass);
    m.box(3.77,.035,front+.17,.079,2.34,.096,white);
    return;
  }
  // Ice chest, printed window cards and two yellow bollards flanking the doors.
  m.box(-2.12,-.04,front+.57,2.31,1.32,1.06,white);
  panel(m,-2.12,.19,front+1.11,2.15,.48,0,0x447bad);
  for(const s of [-1,1])m.box(-2.12+s*.51,.76,front+1.12,.95,.427,.04,0xadb7c2);
  for(const x of [-5.91,-4.98,-.14,.68,5.57,6.72]){
    const tint=x>0?0x389384:0xac4831;
    panel(m,x,1.14,front+.076,.62,.92,0,ivory);
    panel(m,x,1.37,front+.088,.533,.62,0,tint);
  }
  for(const x of [-6.58,-2.59,1.55,5.7]){
    m.box(x,3.97,front+.142,.34,.208,.32,dark);
    m.box(x,3.924,front+.22,.284,.086,.238,white);
  }
  for(const x of [1.96,5.18])m.box(x,0,front+1.16,.14,.91,.14,0xe9af26);
  m.place(offset(b,-b.w/2,0,-Math.PI/2));
  for(const x of [-4.32,-2.72,-1.51,1.53,3.68]){
    m.box(x,0,.103,.069,3.79,.071,0x787569);
    m.box(x,3.61,.159,.27,.22,.261,dark);
    m.box(x,.86,.14,.239,.39,.23,0x878781);
  }
  m.box(-1.4,2.1,.064,.8,1.03,.091,0xb5b4ac);
}

// A small, original sunburst on the green fascia. No bitmap or logo asset.
function roundel(m,y,z) {
  const point=(i,r)=>[Math.sin(i*Math.PI/12)*r,y+Math.cos(i*Math.PI/12)*r,z];
  for(let i=0;i<24;i++){
    const r=i%2?.271:.408,s=i%2?.408:.271;
    m.face(point(i+1,.51),point(i,.51),point(i,r),point(i+1,s),0,white);
    m.face(point(i+1,s),point(i,r),point(i,.19),point(i+1,.19),0,0x7eb535);
    m.face(point(i+1,.19),point(i,.19),[0,y,z],null,0,0xf6ca37);
  }
}

export function canopy(m,b,detail) {
  const green=0x007345;
  if(!detail) {
    m.box(0,4.153,0,b.w,.708,b.d,ivory,0,0,true);
    m.box(0,4.319,0,b.w+.05,.373,b.d+.05,green);
    m.box(0,4.621,0,b.w+.08,.063,b.d+.08,0xb0cd41);
    m.box(0,4.093,0,b.w+.024,.077,b.d+.024,0x777a75);
    for(let i=0;i<4;i++){
      m.place(offset(b,0,0,i*Math.PI/2));
      roundel(m,4.514,(i%2?b.w:b.d)/2+.079);
    }
    m.place(b);
  }else {
    for(const t of [-.391,-.132,.132,.391])for(const z of [-2.59,2.59])
      m.box(t*b.w,4.044,z,.45,.12,.59,0xfff7dc,0,0,true);
  }
  for(const x of pumpXs) {
    if(!detail) {
      m.box(x,-.05,0,.96,.23,2.8,concrete);
      m.box(x,.18,-.71,.49,4.27,.42,ivory);
      m.box(x,3.1,-.71,.56,1.36,.51,green);
      m.box(x,.18,.24,.78,1.94,1.07,white);
      m.box(x,.21,.24,.8,.38,1.1,green);
      m.box(x,2.07,.24,.95,.29,1.23,ivory);
      m.box(x,2.12,.24,.97,.12,1.26,green);
      continue;
    }
    for(const sign of [-1,1]) {
      m.place(offset(b,x+sign*.4,.24,sign*Math.PI/2));
      panel(m,0,1.26,.02,.76,.51,0,dark);
      panel(m,0,1.36,.032,.52,.27,0,0x7b999a);
      for(let i=0;i<3;i++)m.box(-.25+i*.25,.93,.034,.18,.13,.074,i===2?green:0xebe283);
      m.box(.468,.52,.07,.05,1.24,.068,dark);
      m.box(.76,.51,.08,.049,1.51,.068,dark);
      m.box(.61,.481,.08,.36,.052,.068,dark);
      m.box(.61,1.96,.08,.36,.062,.068,dark);
    }
    m.place(b);
    m.box(x,1.89,.794,.46,.043,.05,green);
    m.box(x,.71,.796,.51,.68,.05,0xe7ebe5);
    m.box(x,.81,.836,.39,.21,.03,0x77ad75);
    for(const s of [-1,1])m.box(x+s*.37,.14,1.25,.064,.57,.064,0xf1bb35);
    m.box(x,.67,1.25,.81,.072,.068,0xf1bb35);
  }
}

// Match by survey centre since these five footprints have no place names.
const sites=new Map([
  [office.x,[office.z,garageOffice]],[shop.x,[shop.z,gableShop]],
  [apartmentKey.x,[apartmentKey.z,apartments]],[-133.81,[-144.33,fuelShop]],[-147.67,[-134.32,canopy]]
]);
function model(b) {
  const site=sites.get(b.x);
  return site?.[0]===b.z && site[1];
}

export function buildNorthBlock(m,{b},layer) {
  const draw=model(b);
  if(!draw)return false;
  if(layer==='shell'||layer==='details'){
    m.place(b);
    draw(m,b,layer==='details');
  }
  return true;
}

// Add exterior steps and posts without replacing the shop walls. Only the
// pump canopy needs its original survey polygon suppressed.
export function addPumpColliders(b,circle,polygon) {
  const draw=model(b);
  if(!draw)return false;
  function post(x,z,r){const p=offset(b,x,z);circle(p.x,p.z,r);}
  if(draw===apartments){
    for(const x of apartmentLandings){
      polygon(rectangle(rowFrame,x,b.d/2+2.095,4.314,1.218));
      for(const dx of [-1.96,1.96]){
        const p=offset(rowFrame,x+dx,b.d/2+1.285);
        circle(p.x,p.z,.12);
      }
    }
  }
  if(draw===garageOffice){
    for(const x of [-3.09,.43]){
      const p=offset(officeCenter,x,9.22);
      circle(p.x,p.z,.161);
    }
    polygon(rectangle(officeCenter,1.54,-8.095,6.093,1.349));
  }
  if(draw===gableShop){
    for(const x of [-4.18,4.18])post(x,8.56,.305);
    for(const x of [-3.91,-2.53])for(let j=0;j<8;j++)post(x,8.954+j*.371,.085);
  }
  if(draw!==canopy)return false;
  for(const x of pumpXs)for(const z of [-.9,0,.9]){
    const p=offset(b,x,z);
    circle(p.x,p.z,.48);
  }
  return true;
}
