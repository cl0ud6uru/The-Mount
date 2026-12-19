// East Brooke Court looks east along Old Mill Road, with the bypass behind
// the camera. Everything here uses the regular neighborhood geometry batches.
const trim=0xeeeae1, black=0x282725, shingle=1, glass=71;
const islands=[-15.04,-5.83,4.65,14.21].flatMap(z=>[-3.72,3.72].map(x=>[x,z]));
const isOffice=b=>b.x===806.1 && b.z===-314.67;
const isStation=b=>b.x===853.74 && b.z===-260.33;
function offset(b,x,z,turn=0){
  const c=Math.cos(b.angle),s=Math.sin(b.angle);
  return {x:b.x+c*x+s*z,z:b.z-s*x+c*z,angle:b.angle+turn};
}
function windowBay(m,x,y,z,w,h,bays=1){
  m.box(x,y,z,w,h,.086,0xbab9b4);
  for(let i=0;i<bays;i++){
    const a=x-w/2+i*w/bays+.06,b=a+w/bays-.12;
    m.face([a,y+.08,z+.05],[b,y+.08,z+.05],[b,y+h-.08,z+.05],[a,y+h-.08,z+.05],glass);
  }
  m.box(x,y+h*.49,z+.064,w-.11,.044,.027,trim);
  m.box(x,y-.044,z,w+.09,.059,.16,trim);
}
function gable(m,x,z,w,d,h,rise){
  const left=x-w/2-.31,right=x+w/2+.31,F=z+d/2+.34,B=z-d/2-.34;
  const a=[left,h,F],b=[right,h,F],c=[right,h,B],e=[left,h,B];
  const peak=[x,h+rise,F],back=[x,h+rise,B],roof=0x545761;
  m.face(a,b,peak,null,0,trim);
  m.face(c,e,back,null,0,trim);
  m.face(a,peak,back,e,shingle,roof);
  m.face(peak,b,c,back,shingle,roof);
  m.face(e,c,b,a,0,trim);
  for(const u of [left,right])m.box(u,h-.13,z,.135,.16,d+.72,black);
  for(const [u,v] of [[a,peak],[peak,b]])
    m.face(u,v,[v[0],v[1]+.135,F],[u[0],u[1]+.135,F],0,black);
}

function office(m,b,near){
  m.place(b);
  if(!near){
    // Main cross gable and two shorter wings on the stepped survey outline.
    const wall=0xf4f3ef;
    m.box(-2.35,-.05,3.65,16.1,3.53,12.5,wall,16);
    m.box(-3.6,-.05,-6.2,9.4,3.32,7.2,wall,16);
    m.box(8.05,-.05,1.5,4.8,3.32,8.8,wall,16);
    gable(m,-3.6,-5.2,9.4,9.2,3.27,1.32);
    gable(m,8.05,1.5,4.8,8.8,3.27,.83);
    for(const x of [-7.6,-4.8,2.98])windowBay(m,x,.99,9.91,1.38,1.52);
    m.box(-1,.04,9.92,1.36,2.43,.14,black);
    m.box(-1,2.56,10.61,3.35,.27,1.92,0x505257,0,shingle,true);
    for(const x of [-2.48,.48])m.box(x,-.04,11.37,.125,2.64,.125,trim);
    m.place(offset(b,0,0,-Math.PI/2));
    gable(m,3.65,2.35,12.5,16.1,3.48,1.96);
    for(const x of [.57,6.62])windowBay(m,x,1.07,10.42,1.4,1.52);
    windowBay(m,-7,.97,8.32,3.64,1.66,3);
    m.box(-3.99,.36,8.35,1.25,2.25,.122,black);
    // Directory lettering is placed by the shared sign atlas.
    m.place(offset(b,-6.7,19.8,-Math.PI/2));
    m.box(0,-.05,0,1.18,3.59,.36,black);
    m.box(0,3.34,0,3.54,1.51,.38,0x853438);
    m.box(0,1.98,0,3.21,1.19,.29,black);
    m.box(0,2.05,0,3.06,1.05,.32,trim);
    return;
  }
  // The black four-board fence parallels Old Mill. End at the cut-through
  // to the insurance office and before the turn toward the bypass.
  m.place(offset(b,-45,21.4,.038));
  for(let i=0;i<=19;i++)m.box(-26.6+i*2.8,-.05,0,.155,1.36,.155,black);
  for(const y of [.14,.45,.76,1.07])m.box(0,y,0,53.31,.142,.079,black);
  m.box(0,-.05,-1.22,53.31,.16,.21,0x9d978d);
  // Standalone lot lamp on a low concrete foot.
  m.place(b);
  m.box(-20,-.05,2.3,.43,.68,.43,0x90877e);
  m.box(-20,.62,2.3,.116,5.78,.116,black);
  m.box(-20,6.37,2.3,.55,.15,.81,black);
  m.box(-20,6.32,2.3,.49,.062,.74,trim);
  m.place(offset(b,0,0,-Math.PI/2));
  m.box(-5.1,-.04,8.95,8,.38,1.42,0xaaa69b);
  for(const x of [-8.81,-6.52,-4.2,-1.55])m.box(x,.33,9.53,.045,.88,.045,black);
  for(const y of [.63,1.2])m.box(-5.18,y,9.53,7.32,.046,.046,black);
  m.box(2.7,-.05,11.16,11,.105,1.37,0x81664a);
  for(const x of [-2,-.1,2.9,5.8,7.41])m.box(x,.05,11.13,.74,.41,.69,trim,78,78);
}

// Green-trimmed filling station across the road. The islands sit between
// the three mapped lanes running through the canopy.
function station(m,b,near){
  m.place(b);
  const green=0x378c4e;
  if(!near){
    m.box(0,4.58,0,b.w,.79,b.d,trim,0,3,true);
    m.box(0,4.77,0,b.w+.08,.36,b.d+.08,green);
    m.box(0,5.14,0,b.w+.09,.049,b.d+.09,0x8bb33c);
  }
  for(const [x,z] of islands){
    if(!near){
      m.box(x,-.04,z,3.09,.21,1.58,0xb3b0aa);
      m.box(x+.85,.17,z,.46,4.43,.43,trim);
      m.box(x-.44,.17,z,1.25,1.76,.72,trim);
      m.box(x-.44,1.84,z,1.36,.36,.82,green);
    }else{
      for(const s of [-1,1]){
        m.box(x-.44,1.09,z+s*.37,.92,.57,.03,black);
        m.box(x-.44,1.24,z+s*.39,.35,.24,.02,0x82988d);
      }
      m.box(x-.44,.17,z,1.28,.69,.75,green);
    }
  }
}

// The cream block wall and red coping visible on the near side of the lot.
function shop(m,b,near){
  m.place(b);
  const {w,d}=b,red=0x973c3c;
  if(!near){
    m.box(0,-.05,0,w,2.97,d,0xe0d6c4,4);
    m.box(0,2.9,0,w+.025,.56,d+.025,0xc1a98a,4);
    m.box(0,3.46,0,w,1.96,d,0xf4f0e6,62,3);
    m.box(0,5.42,0,w+.16,.21,d+.16,red);
    m.box(0,5.63,0,w+.23,.057,d+.23,0xa34e41);
    for(const x of [-15,-11,-7,1,5,9,13])windowBay(m,x,.65,d/2+.005,3.46,2.31,2);
    m.box(-3,.01,d/2,2.83,2.88,.12,black);
    m.box(-3,2.88,d/2+.79,4,.19,1.91,red,0,0,true);
    m.place(offset(b,w/2,0,Math.PI/2));
    m.box(4.5,.73,.05,5.37,2.19,.12,0xc4ad91);
    m.box(4.5,.79,.13,5.08,1.99,.084,0xddd4c7);
    for(const x of [-5.07,-1.44])windowBay(m,x,.72,.02,3.17,2.15,2);
  }else{
    for(const z of [-8.87,8.87])m.box(w/2+.38,-.04,z,.19,1.03,.19,red);
    m.box(w/2+.61,-.04,0,1.32,.155,d+.35,0xb7ab9a);
    for(const x of [-14,-5,7]){
      m.box(x,5.42,-3.1,2.25,.81,1.92,0xbab7b0,5,6);
    }
  }
}

function outbuilding(m,b,near) {
  if(near)return;
  m.place(b);
  m.box(0,-.05,0,b.w,2.95,b.d,0xfcfaf6,16);
  m.box(0,.03,b.d/2,4.36,2.39,.12,0xfaf9f1,58);
  gable(m,0,0,b.w,b.d,2.9,1.18);
}

export function buildEastBrooke(m,{b},layer){
  let draw;
  if(isOffice(b))draw=office;
  if(isStation(b))draw=station;
  if(b.x===750.11 && b.z===-313.72)draw=shop;
  if(b.x===781.89 && b.z===-336.52)draw=outbuilding;
  if(!draw)return false;
  if(layer!=='signs')draw(m,b,layer==='details');
  return true;
}

// Only the pump islands obstruct the filling station. Keep the three mapped
// lanes under its roof open. The office retains its original survey hull.
export function addEastColliders(b,circle,polygon) {
  if(!isOffice(b)&&!isStation(b))return false;
  function rectangle(x,z,w,d,turn=0) {
    const f=offset(b,x,z,turn);
    polygon([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
      const p=offset(f,u*w/2,v*d/2);
      return [p.x,p.z];
    }));
  }
  if(isStation(b)){
    for(const [x,z] of islands)rectangle(x,z,3.09,1.58);
    return true;
  }
  rectangle(-45,21.4,53.31,.155,.038);
  rectangle(-6.7,19.8,.36,1.18);
  const lamp=offset(b,-20,2.3);
  circle(lamp.x,lamp.z,.215);
  return false;
}
