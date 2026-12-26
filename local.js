import * as T from 'three';
import {winterShader} from './christmas.js';
import {addEastColliders} from './eastBrooke.js';
import {siteFor} from './business/index.js';
import {shift,rectangle as siteRectangle} from './business/kit.js';

// Local landmarks. Site coordinates are east and south from the game origin.
// Each site's opaque parts share one vertex-coloured batch.
const TAU = Math.PI * 2, V = (x, y, z) => new T.Vector3(x, y, z);
const ivory=0xece8da, steel=0x81919b, iron=0x283538, roof=0x2d625e;
const unitBox = new T.BoxGeometry();
const up=V(0,1,0), yRotation=a=>new T.Quaternion().setFromAxisAngle(up,-a);
function site(scene, x, z, yaw=0) {
  const root=new T.Group(), positions=[], normals=[], colors=[], indices=[];
  root.position.set(x,0,z);
  root.rotation.y=-yaw;
  scene.add(root);
  const p=new T.Vector3(), n=new T.Vector3(), c=new T.Color();
  function part(g,color,x,y,z,q=null,sx=1,sy=1,sz=1) {
    c.set(color);
    const base=positions.length/3;
    for(let i=0;i<g.attributes.position.count;i++){
      p.fromBufferAttribute(g.attributes.position,i);
      n.fromBufferAttribute(g.attributes.normal,i);
      p.set(p.x*sx,p.y*sy,p.z*sz);
      if(q){p.applyQuaternion(q);n.applyQuaternion(q)}
      positions.push(p.x+x,p.y+y,p.z+z);
      normals.push(n.x,n.y,n.z);
      colors.push(c.r,c.g,c.b);
    }
    if(g.index)for(const i of g.index.array)indices.push(base+i);
    else for(let i=0;i<g.attributes.position.count;i++)indices.push(base+i);
  }
  function box(color,x,y,z,w,h,d,a=0) {
    part(unitBox,color,x,y,z,a?yRotation(a):null,w,h,d);
  }
  function cyl(color,x,y,z,r,h,top=r,sides=16) {
    part(new T.CylinderGeometry(top,r,h,sides),color,x,y,z);
  }
  function beam(color,a,b,r,sides=6) {
    const dir=V(...b).sub(V(...a)), mid=V(...a).add(V(...b)).multiplyScalar(.5);
    part(new T.CylinderGeometry(r,r,dir.length(),sides),color,mid.x,mid.y,mid.z,
      new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
  }
  function ring(color,x,y,z,r,tube,steps=44) {
    part(new T.TorusGeometry(r,tube,6,steps).rotateX(-Math.PI/2),color,x,y,z);
  }
  function finish(){
    const geo=new T.BufferGeometry();
    for(const [key,data] of [['position',positions],['normal',normals],['color',colors]])
      geo.setAttribute(key,new T.Float32BufferAttribute(data,3));
    geo.setIndex(indices);
    const m=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true}));
    m.castShadow=m.receiveShadow=true;
    root.add(m);
    return root;
  }
  return {root,box,part,cyl,beam,ring,finish};
}

function texture(w,h,draw,scale=1){
  const canvas=document.createElement('canvas');
  canvas.width=w*scale;canvas.height=h*scale;
  const ctx=canvas.getContext('2d');
  if(scale!==1)ctx.scale(scale,scale);
  draw(ctx);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  return new T.MeshLambertMaterial({map});
}

function waterTower(scene,x,z,elevated,band) {
  const s=site(scene,x,z), {cyl,ring,beam}=s;
  const r=elevated?11.7:14.7, y=elevated?36.5:26.5, wall=0xe8eeec;
  cyl(0xb4ada0,0,.1,0,r+.9,.2,r+.9,40);
  if(elevated){
    cyl(0xb9c8c8,0,15,0,1.7,30,1.45);
    const at=(i,y)=>[Math.sin(TAU*i/8)*(10.5-y*.045),y,Math.cos(TAU*i/8)*(10.5-y*.045)];
    for(let i=0;i<8;i++){
      const [a,,b]=at(i,0);
      cyl(0xbdbeb7,a,.63,b,.93,1.22);
      beam(wall,at(i,.5),at(i,31.2),.34,10);
      for(let h=1;h<30;h+=10){
        beam(0xb0bfc0,at(i,h+9.8),at(i+1,h+9.8),.12);
        beam(steel,at(i,h),at(i+1,h+9.8),.075);
        beam(steel,at(i+1,h),at(i,h+9.8),.075);
      }
    }
  }else{
    cyl(0xbac6c6,0,10,0,7.8,20,7.5,42);
    cyl(0x98a9ac,0,1,0,8.2,2,8,42);
  }
  cyl(0xc6d3d2,0,y-7.15,0,elevated?2:7.5,6.3,r-1.1,48);
  cyl(wall,0,y-4,0,r-1.1,1.75,r,48);
  const shell=new T.Mesh(new T.CylinderGeometry(r,r,6.4,64,1,true),band);
  shell.position.y=y; shell.receiveShadow=shell.castShadow=true;
  s.root.add(shell);
  cyl(wall,0,y+3.9,0,r,1.5,r-1.8,48);
  cyl(0xd0d9d8,0,y+5.9,0,r-1.8,2.5,1.6,48);
  cyl(wall,0,y+7.4,0,1.7,.62);
  cyl(steel,0,y+8.45,0,.115,2.1);
  cyl(0xd03921,0,y+9.55,0,.21,.34);
  ring(0xb7c5c6,0,y-3,0,r,.2);
  ring(steel,0,y-2,0,r+.3,.057);
  for(let i=0;i<28;i++) {
    const a=i*TAU/28;
    cyl(steel,(r+.29)*Math.cos(a),y-2.5,(r+.29)*Math.sin(a),.048,1,.048,5);
  }
  for(let i=0;i<2;i++)cyl(steel,1.88,14.7,(i-.5)*.57,.05,29,.05,5);
  if(elevated)for(let i=1;i<77;i++)beam(steel,[1.88,i*.37,-.28],[1.88,i*.37,.28],.038,5);
  return s.finish();
}

// Plaza geometry measured against Kentucky's 3-inch orthophoto. Local +Z
// runs from Snapp Street to the fountain and on to North Bardstown Road.
const plazaFrame=[118.84,97.5,.46], gazeboCenter=[9.31,-59.87];
const seats=[[-4.23,-5.39,-.58],[5.57,-3.48,.95],[6.01,.56,1.61],[4.22,6.22,2.5],
  [3.3,-30.65,-.82],[8.34,-47.26,1.28],[9.35,-41.7,1.57]];
const acorns=[[-7.59,.79],[4.56,7.96],[7.99,-27.85]];
const libraryLights=[[19.11,-6.11],[18.48,-25.07],[35.23,-17.2],[68.52,-40.57],[88.72,-57.72],[48.71,1.31]];
const hallFront=[175.8,14.4,-1.204];
// The survey stops at the precast wall. The seven glass bays bow out
// toward North Bardstown, with a narrow stone bed on either side.
export const peoplesEntry={
  glass:[[-5.36,0],[-4.05,1.51],[-2.59,2.45],[-.97,2.91],
         [.97,2.91],[2.59,2.45],[4.05,1.51],[5.36,0]],
  urns:[[-1.78,3.06],[1.78,3.06]],jockey:[-4.05,2.64],
  sign:[-14.1,1.61,-1.29]
};
const flowerBeds=[[-8,4.6,2.4],[7.48,5.39,4.45],[3.65,-22.4,2.45],[13,-25,3]];
// Share the town's broadleaf instances and their texture atlas.
export const plazaShrubs=(()=>{
  const [x0,z0,angle]=plazaFrame,c=Math.cos(angle),s=Math.sin(angle);
  const points=[],plant=(x,z,h)=>points.push([x0+c*x-s*z,z0+s*x+c*z,h,2]);
  for(let i=0;i<30;i++)plant(-4.95+i*.164,-10-i*1.5,i%7===0?.74:1.04+.13*Math.sin(i*1.46));
  for(let i=0;i<14;i++)plant(10.2+(i%2)*1.52,-49+(i%7)*1.4,.8+.11*Math.cos(i*5));
  for(let i=0;i<9;i++)plant(8.2+i*1.24,8.15,.67+.14*Math.sin(i*4));
  for(let i=0;i<12;i++)plant(1.45+.06*i,-49-.52*i,.61+.09*Math.cos(i*6));
  for(const [x,z,length] of flowerBeds)for(let i=0;i<length*2;i++)
    plant(x+.08*Math.sin(i),z-length*.45+i*.49,.59+.05*Math.cos(i*3));
  return points;
})();
function postLight(s,x,z){
  s.cyl(iron,x,.18,z,.218,.34,.18,8);
  s.cyl(iron,x,.67,z,.165,.65,.123,8);
  s.cyl(iron,x,2.53,z,.095,3.15,.062,8);
  for(const h of [.35,.97,3.86,4.06])s.cyl(iron,x,h,z,h<1?.19:.114,.09,undefined,8);
  s.cyl(iron,x,4.15,z,.08,.19,.185,8);
  s.part(new T.SphereGeometry(.22,9,6),0xfff8e8,x,4.45,z,null,1,1.46,1);
  s.cyl(iron,x,4.79,z,.079,.1,.015,8);
}

function plazaFurniture(s){
  for(const [x,z,angle] of seats){
    const c=Math.cos(angle),a=Math.sin(angle);
    const at=(u,h,v)=>[x+c*u-a*v,h,z+a*u+c*v];
    for(let j=0;j<6;j++){
      s.box(iron,...at(0,.49,j*.09-.22),1.94,.052,.072,angle);
      s.box(iron,...at(0,.57+j*.074,-.24-j*.018),1.94,.059,.045,angle);
    }
    for(const k of [-.83,.83]){
      for(const v of [-.2,.2])s.beam(iron,at(k,.03,v),at(k,.5,v*.68),.047);
      s.beam(iron,at(k,.46,-.23),at(k,1,-.35),.049);
      s.beam(iron,at(k,.48,.19),at(k,.7,.13),.033);
      s.beam(iron,at(k,.7,.13),at(k,.7,-.29),.033);
    }
  }
  for(const [x,z] of acorns)postLight(s,x,z);
  for(const [x,z] of libraryLights){
    s.box(0xbeb9ad,x,.34,z,.53,.68,.53);
    s.box(iron,x,3.79,z,.136,6.3,.136);
    s.box(iron,x+.21,6.82,z,.49,.092,.096);
    s.box(iron,x+.61,6.82,z,.63,.17,.41);
    s.box(0xf6f4df,x+.61,6.72,z,.52,.038,.32);
  }
  for(const [x,z] of [[6.96,-2.78],[11.5,-54.5]]){
    s.cyl(iron,x,.5,z,.31,.9,.35,12);
    s.cyl(0x455559,x,.95,z,.36,.1,.36,12);
    s.cyl(0x111819,x,1.01,z,.24,.03,.24,12);
  }
}

// White open-sided gazebo by Snapp Street, with a stair and ramp.
function gazebo(s){
  const [x,z]=gazeboCenter, trim=0xf3f0e6;
  const radial=(i,r,h)=>[x+Math.sin(i*TAU/8)*r,h,z+Math.cos(i*TAU/8)*r];
  const oct=(color,r,t,y,h)=>s.part(new T.CylinderGeometry(t,r,h,8),color,x,y,z,yRotation(Math.PI/8));
  oct(0xaca592,4.12,4.12,.19,.38);
  oct(0xc3bdad,4.2,4.2,.395,.08);
  oct(trim,4.47,4.47,3.27,.19);
  oct(roof,4.58,.04,4.26,1.85);
  for(let i=0;i<8;i++){
    const [ax,,az]=radial(i-.5,3.8,0);
    s.box(trim,ax,1.81,az,.17,2.83,.17,-i*TAU/8);
    s.box(trim,ax,.47,az,.23,.16,.23,-i*TAU/8);
    const a=-i*TAU/8;
    if(i!==0&&i!==6){
      for(const h of [.59,1.39])s.box(trim,...radial(i,3.51,h),2.96,.09,.09,a);
      for(let j=-8;j<=8;j++){
        const [u,h,v]=radial(i,3.51,.98);
        s.box(trim,u+j*.159*Math.cos(a),h,v+j*.159*Math.sin(a),.04,.79,.04,a);
      }
    }
    const [bx,,bz]=radial(i-.5,4.58,0),[cx,,cz]=radial(i+.5,4.58,0);
    for(let j=0;j<6;j++)s.beam(0x427168,[bx+(cx-bx)*j/6,3.36,bz+(cz-bz)*j/6],[x,5.2,z],.035,4);
  }
  for(let j=0;j<2;j++)s.box(0xb3ac99,x,.09+j*.062,z+4.37-j*.34,2.86,.17+j*.123,.36);
  for(const side of [-1,1]){
    const ax=x+side*1.34;
    s.beam(trim,[ax,1.39,z+3.55],[ax,.98,z+4.64],.045);
    s.cyl(trim,ax,.52,z+4.64,.045,.96,.045,6);
    s.beam(trim,[x-3.7,1.39,z+side*1.25],[x-7.7,.98,z+side*1.25],.045);
    s.cyl(trim,x-7.7,.53,z+side*1.25,.045,.95,.045,6);
  }
  s.part(unitBox,0xbdb8ae,x-5.69,.197,z,new T.Quaternion().setFromAxisAngle(V(0,0,1),.094),4.1,.103,2.6);
}

// The parking apron wraps around planted islands. Keep the lawn and
// concrete edging on their own island outlines clear of the drives.
function lawnMaterial(){
  const material=texture(512,512,c=>{
    let seed=431;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    c.fillStyle='#7f8d4f';c.fillRect(0,0,512,512);
    for(let i=0;i<2100;i++){
      c.fillStyle=i%3?'rgba(194,187,110,.12)':'rgba(28,52,20,.13)';
      const r=random()*18;
      c.beginPath();c.arc(random()*512,random()*512,r,0,TAU);c.fill();
    }
    c.globalAlpha=.51;
    const shades=['#87934f','#364920','#5c7234','#96994f','#aeaf70','#46552b'];
    for(let i=0;i<66000;i++){
      c.fillStyle=shades[i%6];
      c.fillRect(random()*512,random()*512,1+random()*3,1+random()*4);
    }
  });
  // Snow on the raised plaza and City Hall lawns.
  material.onBeforeCompile=shader=>{
    winterShader(shader);
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if(winter)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.70,.81,.92),.80);
    `);
  };
  material.map.wrapS=material.map.wrapT=T.RepeatWrapping;
  return material;
}

function lawn(s,material,islands){
  const shapes=[];
  for(const [points,edging=[]] of islands){
    shapes.push(new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z))));
    for(const i of edging){
      const [x,z]=points[i],[u,v]=points[(i+1)%points.length];
      s.box(0xbeb5a2,(x+u)/2,.064,(z+v)/2,Math.hypot(x-u,z-v)+.07,.109,.147,Math.atan2(v-z,u-x));
    }
  }
  const geo=new T.ShapeGeometry(shapes);
  geo.rotateX(-Math.PI/2);
  const {position:p,uv}=geo.attributes;
  for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/8,p.getZ(i)/8);
  const m=new T.Mesh(geo,material);
  m.position.y=.037;m.receiveShadow=true;s.root.add(m);
}

function plazaGround(s,grass){
  lawn(s,grass,[
    [[[-9.5,10.3],[-9.5,1.2],[-5.9,-8.6],[-.7,-54.9],[2.3,-60.8],[14,-59.3],
      [17.6,-43],[19.35,-24.5],[19.8,-6],[19.3,-4.8],[17.9,-4.6],[16.2,-3.5],
      [15.4,1],[15.8,6.5],[33.58,5.29],[33.9,1.18],[35.3,1.15],[35.12,6.65],
      [34.57,7.34],[17.5,8.15],[10.65,9.35],[5.9,10.51]], [6,7,8,13,14,15,16,17,18]],
    [[[36.15,.5],[37.52,.49],[37.99,5.81],[47.9,5.56],[47.65,1.14],[49.28,1.13],
      [49.62,5.41],[52.55,5.56],[52.73,7.1],[37.84,7.49],[36.67,7]], [0,1,2,3,4,5,6,7,8,9,10]],
    [[[34.15,-18.82],[36.52,-18.82],[36.52,-13.83],[34.15,-13.83]], [0,1,2,3]]
  ]);
  s.box(0x71543a,-2.59,.052,-31.95,1.54,.049,44.7,.112);
  s.box(0x76563f,11.08,.048,-44.8,3.58,.048,11.06);
  // Continue the paving on the library side and connect the garden.
  s.box(0xbeb7a5,17.82,.043,-29.07,5.08,.07,1.86,-.15);
  s.box(0xbdb3a1,7.77,.056,-26.86,1.87,.064,4.68,-.38);
}

function plazaGarden(s){
  const {box,part,beam}=s, gx=6.68,gz=-20.52;
  // Locally drawn paving texture, shared across the square, round walk
  // and narrow paths to avoid abrupt pattern changes at the joins.
  const paving=texture(512,512,c=>{
    c.fillStyle='#8b7363';c.fillRect(0,0,512,512);
    const brick=['#c49678','#c89f83','#c8a289','#d1aa8a','#c1967d','#d8b597'];
    for(let j=0;j<32;j++)for(let i=-1;i<16;i++){
      c.fillStyle=brick[Math.floor(2.99*(1+Math.sin(i*71+j*328+i*j*24)))];
      c.fillRect((j%2)*16+i*32+1,j*16+1,31,15);
    }
  });
  paving.map.wrapS=paving.map.wrapT=T.RepeatWrapping;
  const draw=(g,y)=>{
    g.rotateX(-Math.PI/2);
    const {position:p,uv}=g.attributes;
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/3.52,p.getZ(i)/3.52);
    const m=new T.Mesh(g,paving);
    m.position.y=y;m.receiveShadow=true;s.root.add(m);
  };
  const pave=(points,y)=>draw(new T.ShapeGeometry(new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))),y);
  pave([[-7,11.2],[-6.5,6.7],[-8.8,.5],[-6.1,-6.1],[-4.85,-7.3],[-3.1,-18],
    [.45,-16.2],[4.2,-11],[3.1,-6.7],[5,-5.5],[6.3,-3],[6.48,3.8],[5.2,6.7],[4.4,11.2]],.061);
  draw(new T.RingGeometry(8.38,10.73,64).translate(gx,-gz,0),.066);
  pave([[-3,-21],[-1,-38],[.7,-55],[.6,-64],[16,-64],[17,-55],[12,-54],
    [7,-51],[5,-53],[3,-55],[1.65,-53],[.1,-37],[.5,-28],[4,-29],[4,-28],
    [1.1,-26.5],[-.9,-24],[-1.7,-21]],.055);
  pave([[6,-28],[3.8,-30],[5.4,-34],[6.85,-38],[7.4,-44],[7.1,-48],[5.96,-52],
    [5.1,-53],[5.7,-56],[7.6,-54],[9.4,-49],[9.8,-44],[9.25,-38],[8.4,-35]],.056);

  box(0x79513a,9.71,.067,-21.76,4.49,.055,6.42);
  s.cyl(0x694a38,3.69,.055,-19.32,1.22,.07,1.22,24);
  // Low curved seating wall on the western side of the walk.
  for(let i=0;i<19;i++){
    const a=1.96+i*.119,x=gx+8.22*Math.cos(a),z=gz+8.22*Math.sin(a);
    box(0xbda588,x,.31,z,.4,.56,1,a);
    box(0xd7c7ac,x,.614,z,.5,.09,.99,a);
  }
  // Smaller rectangular pitched cover in the middle garden.
  for(const k of [-1,1]){
    for(const l of [-1,1])box(ivory,9.71+k*1.47,1.38,-21.76+l*2.29,.15,2.66,.15);
    box(ivory,9.71+k*1.48,2.67,-21.76,.18,.23,5.22);
    part(unitBox,roof,9.71+k*.94,3.05,-21.76,
      new T.Quaternion().setFromAxisAngle(V(0,0,1),-.36*k),2.04,.15,5.6);
    for(const j of [-1,1])box(0x78634f,9.71+k*.74+j*.093,.51,-21.76,.166,.1,2.59);
    for(const l of [-1,1])beam(iron,[9.71,.87,-21.76+l*.88],[9.71+k*.82,.07,-21.76+l*.88],.083);
  }
  for(let i=-2;i<=2;i++)box(0x9a7856,9.71+i*.178,.88,-21.76,.163,.12,2.59);
  const bloom=new T.IcosahedronGeometry(1,0);
  const flowers=[0xe4a85b,0xc3494e,0xe3acb6,0xe1d6c2];
  for(const [x,z,h] of flowerBeds){
    box(0x634b37,x,.058,z,1.42,.113,h);
    for(let i=0;i<Math.round(h*10);i++){
      const a=i*2.39996,u=x+.34*Math.sin(a),v=z-h*.44+.09*i;
      part(bloom,flowers[i%4],u,.46+.092*Math.cos(i*4.3),v,yRotation(a),.09,.059,.092);
    }
  }
}

// Pale limestone basin with a central turned pedestal, jets and spray.
function plaza(scene,grass){
  const s=site(scene,...plazaFrame),{part,ring,cyl}=s;
  plazaGround(s,grass);gazebo(s);plazaGarden(s);plazaFurniture(s);
  const limestone=0xd7c8b0;
  const profile=(points,color)=>part(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),48),color,0,0,0);
  profile([[3.76,.065],[3.76,.19],[3.62,.24],[3.62,.55],[3.71,.59],[3.71,.7],
    [3.62,.75],[3.32,.75],[3.26,.71],[3.26,.51]],limestone);
  ring(ivory,0,.674,0,3.66,.056,60);
  ring(0xa0917c,0,.255,0,3.61,.033,60);
  profile([[1.03,.56],[1,.76],[.7,.84],[.67,.97],[.43,1.22],[.42,1.36],
    [1.03,1.55],[1.18,1.73],[1.16,1.85],[.98,1.85],[.93,1.75],[.32,1.75],
    [.26,1.92],[.19,2.2],[.21,2.32],[.59,2.48],[.64,2.62],[.54,2.67],[.49,2.62],[.01,2.61]],limestone);
  for(const [r,y] of [[.72,.88],[.42,1.28],[1.165,1.8],[.29,1.95],[.625,2.61]])ring(ivory,0,y,0,r,.045);
  for(let j=0;j<16;j++){
    const a=j*TAU/16;
    s.beam(ivory,[.55*Math.cos(a),.94,.55*Math.sin(a)],[.405*Math.cos(a),1.23,.405*Math.sin(a)],.074);
  }
  const water=texture(512,512,c=>{
    c.fillStyle='#8dc4d8';c.fillRect(0,0,512,512);
    for(let j=0;j<320;j++){
      const x=(j*285)%512,y=(j*97)%512;
      c.strokeStyle=j%2?'rgba(255,255,255,.36)':'rgba(88,163,183,.4)';
      c.lineWidth=1+(j%3)*.41;
      c.beginPath();c.arc(x,y,5+j%16,j,j+.68+j%3);c.stroke();
    }
  });
  water.map.wrapS=water.map.wrapT=T.RepeatWrapping;
  const pool=new T.Mesh(new T.CircleGeometry(3.32,60).rotateX(-Math.PI/2),water);
  pool.position.y=.597;pool.receiveShadow=true;s.root.add(pool);
  for(const [r,y] of [[1.07,1.81],[.59,2.65]])cyl(0xabdae4,0,y,0,r,.027,r,32);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    const path=new T.CatmullRomCurve3([1.13,1.37,1.66,1.95,2.24].map((d,j)=>
      V(Math.sin(a)*d,[1.83,1.94,1.81,1.38,.6][j],Math.cos(a)*d)));
    part(new T.TubeGeometry(path,8,.034,4,false),0xbce4e6,0,0,0);
    ring(0xd8f2f4,2.24*Math.sin(a),.603,2.24*Math.cos(a),.21,.013,10);
  }
  cyl(0xd0f4fa,0,2.86,0,.084,.5,.046,8);
  const root=s.finish(),pts=new T.BufferGeometry();
  const pos=new T.BufferAttribute(new Float32Array(3*420),3).setUsage(T.DynamicDrawUsage);
  pts.setAttribute('position',pos);
  pts.boundingSphere=new T.Sphere(V(0,2,0),4);
  root.add(new T.Points(pts,new T.PointsMaterial({size:.053,color:0xe2fbff,transparent:true,opacity:.85,depthWrite:false})));
  function update(t){
    water.map.offset.set(Math.sin(t)*.006,t*.012);
    for(let i=0;i<pos.count;i++){
      const phase=(t*1.19+i*.618034)%1, angle=i*2.4, top=i%4===0;
      const d=top?phase*.89:1.12+phase*(1.02+.17*Math.cos(i));
      const y=top?3.05+2.87*phase-4.08*phase*phase:1.84+1.03*phase-2.27*phase*phase;
      pos.setXYZ(i,d*Math.sin(angle),y,d*Math.cos(angle));
    }
    pos.needsUpdate=true;
  }
  return {root,update};
}

// The three poles stand between City Hall and the angled parking spaces.
function cityHallGrounds(scene,grass){
  const s=site(scene,...hallFront);
  lawn(s,grass,[
    [[[-8.35,-.46],[13.84,-.46],[14.7,.25],[14.7,8.1],[-8.35,8.1]], [0,1,2,4]],
    [[[-21.5,.75],[-20.4,-.42],[-12.65,-.42],[-12.65,7],[-21.5,7]], [0,1,2]]
  ]);
  s.box(0xc6bda8,-10.5,.038,3.32,4.3,.095,7.71);
  for(let z=.62;z<7;z+=1.52)s.box(0xa79e8b,-10.5,.089,z,4.32,.012,.024);
  s.box(0x685340,2.35,.047,5.82,21,.046,1.08);
  s.cyl(0x70563e,-15.44,.069,6.8,1.85,.068,1.85,18);
  for(const x of [-18,-8,8])postLight(s,x,0);
  const flags=[];
  for(let i=-1;i<=1;i++){
    const x=i*3.45,h=i===0?9.6:8.72;
    s.cyl(steel,x,.13,0,.25,.26,.15,10);
    s.cyl(ivory,x,h*.5,0,.083,h,.041,10);
    s.part(new T.SphereGeometry(.095,8,5),0xd2ad54,x,h+.05,0);
    const material=texture(384,208,c=>{
      c.fillStyle=i===1?'#1a3156':'#f6f3ee';c.fillRect(0,0,384,208);
      if(i===0){
        c.fillStyle='#b63c46';
        for(let j=0;j<13;j+=2)c.fillRect(0,j*16,384,16);
        c.fillStyle='#293755';c.fillRect(0,0,152,112);
        c.fillStyle='#fff';
        for(let j=0;j<9;j++)for(let k=0;k<6-j%2;k++){
          c.beginPath();c.arc(13+k*25+(j%2)*12,10+j*11.5,3.1,0,TAU);c.fill();
        }
      }else{
        if(i===-1){c.fillStyle='#b8342e';c.fillRect(0,0,384,98)}
        for(const [r,col] of [[57,'#d1ad56'],[51,'#23365c'],[38,'#fcf5e9']]){
          c.fillStyle=col;c.beginPath();c.arc(192,104,r,0,TAU);c.fill();
        }
        c.fillStyle='#23365c';c.textAlign='center';c.font='bold 26px serif';
        c.fillText(i===1?'KY':'MW',192,114);
      }
    });
    material.side=T.DoubleSide;
    const cloth=new T.Mesh(new T.PlaneGeometry(2.45,1.32,14,4),material);
    cloth.rotation.y=-.45;cloth.position.set(x,h-.9,0);
    cloth.castShadow=true;s.root.add(cloth);flags.push(cloth.geometry.attributes.position);
  }
  const mast=(i,y)=>[21+Math.cos(i*TAU/3)*.57,y,21.6+Math.sin(i*TAU/3)*.57];
  for(let j=0;j<3;j++){
    s.beam(steel,mast(j,0),mast(j,19.4),.065);
    for(let i=0;i<13;i++){
      s.beam(steel,mast(j,i*1.45),mast(j+1,i*1.45),.038,4);
      s.beam(steel,mast(j,i*1.45),mast(j+1,(i+1)*1.45),.032,4);
    }
  }
  s.cyl(steel,21,20.6,21.6,.047,4);
  function update(t){
    for(const [id,p] of flags.entries()){
      for(let i=0;i<p.count;i++){
        const q=(i%15)/14,phase=q*9-t*4.6+id*1.7;
        p.setXYZ(i,q*2.35,.66-Math.floor(i/15)*.33+q*(.09*Math.cos(phase)-.26),.24*q*Math.sin(phase));
      }
      p.needsUpdate=true;
    }
  }
  update(0);
  return {root:s.finish(),update};
}

function floodlight(s,x,z,angle,h=19) {
  s.cyl(steel,x,h/2,z,.235,h,.118,8);
  s.box(iron,x,h,z,4.13,1.45,.26,angle);
  for(let i=-2;i<3;i++)for(let j=-1;j<=1;j+=2) {
    s.box(0xf3efe3,x+i*.79*Math.cos(angle)-.19*Math.sin(angle),h+j*.35,z+i*.79*Math.sin(angle)+.19*Math.cos(angle),.66,.54,.15,angle);
  }
}

function stadium(scene,compact) {
  // Aligned to the two long sidelines mapped at Bullitt East.
  const s=site(scene,987.6,-631.2,.262), {box,cyl,beam}=s;
  const turf=texture(2048,1024,ctx=>{
    ctx.fillStyle='#284e38';ctx.fillRect(0,0,2048,1024);
    const red='#b73032',white='#f8f7ea';
    for(let i=0;i<24;i++){
      ctx.fillStyle=(i<2||i>21)?red:(i%2?'#3b7149':'#377049');
      ctx.fillRect(64+80*i,58,80,908);
    }
    ctx.strokeStyle=white;ctx.lineWidth=6;
    ctx.strokeRect(64,58,1920,908);
    ctx.fillStyle=white;
    ctx.textAlign='center';ctx.textBaseline='middle';
    for(const side of [-1,1]) {
      ctx.save();ctx.translate(1024+side*880,512);ctx.rotate(side*Math.PI/2);
      ctx.font='900 95px sans-serif';ctx.fillText('C H A R G E R S',0,4,796);ctx.restore();
    }
    for(let i=0;i<=100;i++){
      const x=224+i*16;
      if(i%5===0)ctx.fillRect(x-1.75,58,3.5,908);
      else for(const y of [70,381,625,936])ctx.fillRect(x-1,y,2,18);
      if(i&&i<100&&i%10===0){
        for(let side of [-1,1]){
          ctx.save();ctx.translate(x,512+side*296);if(side<0)ctx.rotate(Math.PI);
          ctx.font='bold 40px sans-serif';ctx.fillText(''+Math.min(i,100-i),0,0);ctx.restore();
        }
      }
    }
    ctx.fillStyle=red;ctx.strokeStyle=white;ctx.lineWidth=8;
    ctx.font='italic 900 176px serif';ctx.strokeText('BE',1024,516);ctx.fillText('BE',1024,516);
  },compact ? .75 : 1);
  const pitch=new T.Mesh(new T.PlaneGeometry(117.05,55.04),turf);
  turf.polygonOffset=true;
  turf.polygonOffsetFactor=-1;
  turf.polygonOffsetUnits=-3;
  pitch.rotation.x=-Math.PI/2;
  pitch.receiveShadow=true;
  pitch.position.y=.078;
  s.root.add(pitch);
  box(0xc3c0b2,-12,.01,0,147,.06,66);
  box(0x325a42,-12,.02,0,141,.06,61);
  for(let i=0;i<=5;i++)box(ivory,-81+i*4,.055,0,.11,.01,44);
  box(ivory,-71,.056,22,20,.01,.13);
  box(ivory,-71,.056,-22,20,.01,.13);
  for(const side of [-1,1]) {
    const x=side*56;
    cyl(0xecc247,x,1.59,0,.109,3.18,.109,8);
    beam(0xecc247,[x,3.1,-3.08],[x,3.1,3.08],.088);
    for(const z of [-3.08,3.08])cyl(0xecc247,x,6.44,z,.072,6.77,.072,8);
    const rows=side<0?11:18,w=side<0?58:87;
    for(let j=0;j<rows;j++){
      const d=(33+j*.72)*side,y=.42+j*.31;
      box(0x8d999c,0,y-.09,d,w,.15,.74);
      box(j%5?0xc4ccce:0x9e2729,0,y+.11,d,w,.13,.34);
    }
    for(let i=-w/2;i<w/2+.1;i+=w/8){
      const d=side*(32+.72*rows);
      box(steel,i,rows*.16,d,.18,rows*.33,.18);
      beam(steel,[i,.09,side*32],[i,rows*.31,d],.09);
      cyl(steel,i,.31*rows+.67,d,.055,1.5,.055,5);
    }
    const d=side*(32+.72*rows);
    beam(steel,[-w/2,.31*rows+1.33,d],[w/2,.31*rows+1.33,d],.063);
    for(const x of [-48,-20,20,48])floodlight(s,x,side*35,side>0?Math.PI:0,23);
  }
  box(0x99392d,0,6.7,45,14,3.8,4.1);
  box(0x263943,0,7.2,42.9,13,1.72,.17);
  box(0x3e4851,0,8.74,45,15,.35,4.7);
  for(let x=-6;x<=6;x+=2)box(ivory,x,7.2,42.77,.12,1.86,.07);
  diamond(s,28.5,-70.2,-2.352,88);
  return s.finish();
}

export function addLocal(scene,compact=false) {
  const band=texture(2048,184,c=>{
    c.fillStyle='#e8eeec';c.fillRect(0,0,2048,184);
    for(let off=0;off<2048;off+=1024) {
      c.fillStyle='#234d63';c.fillRect(off,0,1024,8);c.fillRect(off,176,1024,8);
      c.textAlign='center'; c.font='bold 69px serif';
      c.fillText('MT. WASHINGTON',off+512,95,800);
      c.font='bold 35px sans-serif';c.fillStyle='#3b665d';
      c.fillText('K E N T U C K Y',off+512,148);
    }
  });
  const grass=lawnMaterial(),fountain=plaza(scene,grass),hall=cityHallGrounds(scene,grass);
  const sites=[fountain.root,hall.root,waterTower(scene,2589.62,-513.8,true,band),
    waterTower(scene,-2243.05,1760.75,false,band),stadium(scene,compact),sportsComplex(scene),cityPark(scene),
    pool(scene),flyingField(scene),memorials(scene),cemetery(scene)];
  return function update(x,z,seconds=0){
    for(const item of sites)item.visible=(item.position.x-x)**2+(item.position.z-z)**2<845**2;
    if((plazaFrame[0]-x)**2+(plazaFrame[1]-z)**2<120**2)fountain.update(seconds);
    if((hallFront[0]-x)**2+(hallFront[1]-z)**2<240**2)hall.update(seconds);
  };
}

// Field locations and sizes are estimated from OSM outlines and Kentucky
// orthophotos. Distances to the bases use standard 90 ft or 60 ft paths.
function diamond(s,x,z,yaw,r,small=false) {
  const {part,cyl,box,beam}=s;
  const clay=0xc19471,grass=0x436536;
  const quarter=Math.PI/4;
  const base=Math.min(r*.34,small?18.3:27.43);
  const point=(ang,d,h=0)=>[x+d*Math.cos(ang),h,z+d*Math.sin(ang)];
  // Split the outfield radially so the three surfaces never overlap.
  const fan=(inner,outer,col)=>part(
    new T.RingGeometry(inner,outer,24,1,-yaw-quarter,quarter*2).rotateX(-Math.PI/2),
    col,x,.032,z);
  fan(r-1.7,r+.8,clay);
  fan(base*1.68,r-1.7,grass);
  fan(0,base*1.68,clay);
  const [a,,b]=point(yaw,base*.705);
  box(grass,a,.052,b,base*.82,.074,base*.82,yaw+quarter);
  cyl(clay,a,.099,b,Math.max(1,base*.09),.056);
  for(const delta of [-quarter,0,quarter]) {
    const [u,,v]=point(yaw+delta,delta?base:base*Math.SQRT2);
    box(ivory,u,.106,v,.55,.046,.55,yaw+quarter);
  }
  for(const angle of [yaw-quarter,yaw+quarter]){
    const [u,,v]=point(angle,r*.5);
    box(ivory,u,.092,v,r,.017,.103,angle);
    const [cx,,cz]=point(angle,r);
    cyl(0xf3c64c,cx,3.5,cz,.087,7,.087,6);
  }
  const count=small?12:18;
  for(let i=0;i<count;i++){
    const lo=yaw-quarter+2*quarter*i/count;
    const hi=yaw-quarter+2*quarter*(i+1)/count;
    const [fx,,fz]=point(lo,r);
    cyl(steel,fx,1.25,fz,.066,2.5,.066,6);
    beam(0xd2a330,point(lo,r,2.45),point(hi,r,2.45),.089);
    if(!small){
      const [sx,,sz]=point((lo+hi)*.5,r*Math.cos((hi-lo)*.5));
      box(0x284737,sx,1.015,sz,r*Math.sin((hi-lo)*.5)*2.01,2.03,.18,(lo+hi)*.5+Math.PI/2);
    }
  }
  const rear=yaw+Math.PI;
  for(let i=0;i<=4;i++){
    const az=rear+(i-2)*.53;
    const [u,,v]=point(az,4.6);
    cyl(steel,u,2.78,v,.074,5.6,.074,6);
    if(i)for(let h of [1,5.42])beam(steel,point(az-.53,4.6,h),point(az,4.6,h),.065);
  }
  if(r>56)for(const side of [-1,1]){
    const [u,,v]=point(yaw+(quarter+.03)*side,r*.58);
    floodlight(s,u,v,yaw+(side>0?Math.PI:0),small?14:21);
  }
}

function soccer(s,x,z,yaw){
  const {box,beam,ring}=s;
  const at=(u,v,y=0)=>[x+Math.cos(yaw)*u-Math.sin(yaw)*v,y,z+Math.cos(yaw)*v+Math.sin(yaw)*u];
  for(let i=0;i<10;i++)
    box(i%2?0x557841:0x5f8248,...at((i-4.5)*10,0,.008),10, .035,63,yaw);
  for(const k of [-1,1]){
    box(ivory,...at(k*48,0,.03),.18,.021,59,yaw);
    box(ivory,...at(0,k*29.5,.03),96,.021,.18,yaw);
    box(ivory,...at(k*32.5,0,.03),.18,.021,37,yaw);
    for(const side of [-1,1]){
      box(ivory,...at(k*40.25,side*18.5,.03),15.5,.021,.18,yaw);
      beam(ivory,at(k*48,side*3.66),at(k*48,side*3.66,2.44),.08);
      beam(steel,at(k*50,side*3.66),at(k*48,side*3.66,2.44),.058);
    }
    beam(ivory,at(k*48,-3.66,2.44),at(k*48,3.66,2.44),.08);
  }
  box(ivory,...at(0,0,.03),.18,.021,59,yaw);
  ring(ivory,x,.035,z,9.15,.078,40);
}

function courts(s,x,z,yaw,tennis){
  const {box,cyl,ring}=s;
  const at=(u,v,y=0)=>[x+Math.cos(yaw)*u-Math.sin(yaw)*v,y,z+Math.cos(yaw)*v+Math.sin(yaw)*u];
  const w=tennis?23.77:28,d=tennis?10.97:15;
  box(tennis?0x517358:0x566774,x,.005,z,w+2,.035,d+2,yaw);
  box(tennis?0x54759b:0x607e94,x,.024,z,w,.02,d,yaw);
  for(const k of [-1,1]){
    box(ivory,...at(0,k*d/2,.04),w,.015,.08,yaw);
    box(ivory,...at(k*w/2,0,.04),.08,.015,d,yaw);
    if(tennis){
      box(ivory,...at(0,k*4.115,.04),w,.015,.08,yaw);
      box(ivory,...at(k*6.4,0,.04),.08,.015,8.23,yaw);
      cyl(steel,...at(0,k*5.92,.57),.058,1.12);
    }else{
      box(0x3a6284,...at(k*11.1,0,.04),5.75,.017,4.6,yaw);
      const [px,,pz]=at(k*8.2,0);
      ring(ivory,px,.055,pz,1.8,.062,18);
      cyl(steel,...at(k*14.4,0,1.8),.073,3.6);
      box(steel,...at(k*13.7,0,3.6),1.5,.13,.15,yaw);
      box(ivory,...at(k*13,0,3.54),.09,1.06,1.82,yaw);
      ring(0xb8391d,...at(k*12.69,0,3.05),.23,.024,12);
    }
  }
  if(tennis){
    box(ivory,...at(0,0,.04),12.8,.017,.08,yaw);
    box(0x495259,...at(0,0,.52),.05,.89,11.8,yaw);
    box(ivory,...at(0,0,1),.082,.08,11.8,yaw);
  }else{
    box(ivory,...at(0,0,.04),.08,.016,d,yaw);
    ring(ivory,x,.055,z,1.8,.062,18);
  }
}

function sportsComplex(scene) {
  const s=site(scene,-1879,-1487),{box,cyl,part,beam}=s;
  // Four diamonds share a central pavilion. Two youth fields lie to the east.
  for(const [x,z,yaw,r] of [[-1950,-1609,-.14,97],[-1991,-1634,-1.68,68],
    [-2013,-1603,3.02,68],[-1984,-1573,1.46,60],[-1736,-1579,-2.23,27],[-1722,-1577,-.66,27]])
    diamond(s,x+1879,z+1487,yaw,r,r<90);
  soccer(s,187,-225,.72);
  soccer(s,94,-315,.74);
  courts(s,116,-67,.33,false);
  courts(s,108,-45,.33,false);
  courts(s,42,141,-.96,true);
  courts(s,27,130,-.96,true);
  box(0xdecaa6,140,.025,-46,14,.05,26,.33);
  box(0x3d484f,140,1.76,-46,12,.9,.05,.33);
  for(let k of [-1,1])cyl(ivory,140+5.7*k,1.24,-46+1.95*k,.053,2.45);

  // Waterside stage, fan of terraces and light trusses.
  box(0x9d8067,0,.55,0,12,1.13,17);
  box(0x32352f,-5.93,3.25,0,.34,4.69,17);
  for(const side of [-1,1]){
    for(let x of [-5.4,5.4])box(iron,x,3.41,side*7.93,.31,5.95,.31);
    box(iron,4.75,2.72,side*6.99,1.46,3,1.13);
    beam(iron,[-5.4,6,side*7.93],[5.4,6,side*7.93],.19);
    const q=new T.Quaternion().setFromAxisAngle(V(0,0,1),side*-.32);
    part(unitBox,roof,side*3.35,7.1,0,q,7.25,.34,18.4);
  }
  for(let i=0;i<8;i++)box(0xdbac68,3.42,5.84,2*i-7,.71,.41,.41);
  for(let r=14;r<=38;r+=6)for(let i=0;i<21;i++) {
    if(i===5||i===15)continue;
    const a=(i-10)*.081;
    box(0xc9c2a8,r*Math.cos(a),.08+(r-14)*.013,r*Math.sin(a),1.33,.16+(r-14)*.026,.082*r,a);
  }
  return s.finish();
}

function cityPark(scene) {
  const s=site(scene,-1756,1033), {box,part,beam}=s;
  // PLG's concrete skate area and south-facing ball fields.
  const yaw=-.31;
  const at=(u,v,y=0)=>[u*Math.cos(yaw)-v*Math.sin(yaw),y,u*Math.sin(yaw)+v*Math.cos(yaw)];
  box(0xc6b8a2,0,.025,0,26,.065,37,yaw);
  for(const side of [-1,1]){
    box(0xa28b75,...at(side*6,side*16,1.14),10,2.24,4,yaw);
    for(let i=0;i<6;i++){
      const d=10+i;
      const h=.56+(d-10)*.305;
      const a=at(side*6,d*side,h);
      const q=yRotation(yaw).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.3*side));
      part(unitBox,0xb09f85,...a,q,10,.28,1.07);
    }
    beam(steel,at(side,side*14,2.25),at(side*11,side*14,2.25),.09);
    for(let i=0;i<5;i++)box(0x9f917c,...at(-side*6,side*(3+i*.54),.11+i*.088),6,.22+i*.176,.54,yaw);
    beam(steel,at(-side*6,side*2,.68),at(-side*6,side*6,1.66),.073);
    beam(steel,at(-side*6,side*2,.68),at(-side*6,side*2,.03),.064);
    beam(steel,at(-side*6,side*6,1.66),at(-side*6,side*6,.03),.064);
  }
  diamond(s,39,114,-1.76,85,true);
  diamond(s,10,127,2.95,74,true);
  diamond(s,80,145,-1.77,59,true);
  diamond(s,116,52,-.19,55,true);
  return s.finish();
}

function pool(scene) {
  const s=site(scene,-69.6,160.8,.58),{box,beam,cyl}=s;
  box(0xcec7b6,0,.014,0,20,.08,30);
  box(0x57727b,0,.06,0,13.05,.073,25.4);
  box(0x49a7b4,0,.091,0,12.5,.065,25.05);
  for(const side of [-1,1]) {
    box(ivory,0,.157,side*12.7,13.4,.23,.33);
    box(ivory,side*6.43,.157,0,.33,.23,25.38);
    for(let i=0;i<=10;i++){
      cyl(steel,side*9.44,.92,i*2.82-14.1,.053,1.77,.052,6);
    }
    for(const y of [.4,1.7])beam(steel,[side*9.44,y,-14.1],[side*9.44,y,14.1],.043);
  }
  for(const z of [-8,8]){
    for(let i=0;i<2;i++){
      beam(steel,[7.3,.15,z+i*.5],[7.3,.96,z+i*.5],.048);
      beam(steel,[7.3,.96,z+i*.5],[5.9,.96,z+i*.5],.048);
      beam(steel,[5.9,.96,z+i*.5],[5.9,.13,z+i*.5],.048);
    }
  }
  for(const x of [-3.125,0,3.125])for(let i=0;i<25;i++){
    beam(i%2?ivory:0xb1473f,[x,.15,i-12.5],[x,.15,i-11.5],.057);
  }
  return s.finish();
}

function flyingField(scene) {
  const s=site(scene,2484,-2130,.246),{box,cyl,part,beam}=s;
  // Frank Cornell Park's mown model-aircraft strip and roadside play area.
  for(let i=0;i<10;i++)box(i%2?0x748742:0x6e8240,(i-4.5)*4.7,.007,0,4.71,.027,91);
  cyl(steel,24,3.6,-40,.074,7.2);
  const q=new T.Quaternion().setFromUnitVectors(up,V(.925,-.38,0).normalize());
  for(let i=0;i<6;i++)
    part(new T.CylinderGeometry(.3-.023*i,.33-.023*i,.5,12),i%2?ivory:0xe4522d,
      24+.46*i,7.16-.19*i,-40,q);
  box(0xa88b58,0,.03,-58,20,.09,12);
  box(0x244d7c,0,1.7,-58,3.4,.24,3.4);
  for(const x of [-1.55,1.55])for(const z of [-59.55,-56.45])cyl(0x245079,x,1.85,z,.114,3.7);
  cyl(0x396096,0,4.21,-58,3,1.35,.02,4);
  for(let i=0;i<6;i++)beam(0xe7ac44,[-1.55,i*.27,-58.45],[-1.55,i*.27,-57.57],.075);
  part(unitBox,0xd9ab3d,3.08,.93,-58,new T.Quaternion().setFromAxisAngle(V(0,0,1),-.48),3.47,.15,1.16);
  return s.finish();
}

function memorials(scene){
  const s=site(scene,-900.2,-1372.95),{box,cyl}=s;
  for(const [x,z,angle,dist] of [[0,0,-.06,59],[-111.27,-73.28,-.86,34]]){
    cyl(0xbdb7a6,x,.04,z,5,.12,5,16);
    box(0x8a8a7f,x,.25,z,3.3,.42,3.3,angle);
    box(0x3d4240,x,.58,z,2.47,.27,2.47,angle);
    box(0x4a4c45,x,1.47,z,1.87,1.74,1.22,angle);
    box(0x9f885c,x-.63*Math.sin(angle),1.46,z+.63*Math.cos(angle),1.26,.91,.05,angle);
    box(0x393933,x,2.35,z,2.13,.25,1.47,angle);
    cyl(steel,x,6.46,z,.083,8,.057,8);
    cyl(0xd6b966,x,10.49,z,.092,.17);
    for(let i=0;i<13;i++)box(i%2?ivory:0xb52e32,x+1.37,10.27-.112*i,z,2.74,.113,.034);
    box(0x293854,x+.566,9.938,z,1.13,.79,.049);
    for(let j=0;j<4;j++)for(let k=0;k<6;k++)
      box(ivory,x+.107+k*.186,10.2-j*.171,z,.054,.054,.065);
    box(0xc3beaa,x-dist*.5*Math.sin(angle),.022,z+dist*.5*Math.cos(angle),1.6,.047,dist,angle);
  }
  for(let i=0;i<21;i++)for(let side of [-1,1])for(let j=0;j<12;j++){
    const x=side*(7+i*2.12),z=(j-6)*4.9;
    box((i+j)%3?0x828076:0x968057,x,.058,z,.94,.15,.6,-.053);
  }
  return s.finish();
}

function cemetery(scene){
  const s=site(scene,550,-67),{box}=s;
  // Weathered stone and low bronze markers in irregular rows between drives.
  function rows(cx,cz,cols,rows) {
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      if((j*11+i*23)%13<2)continue;
      const u=(i-cols*.5)*2.4,v=(j-rows*.5)*5.1;
      const x=cx+u*.957-v*.29, z=cz+u*.29+v*.957;
      const h=.13+.128*((i*17+j)%5);
      const col=[0x979184,0x88837b,0xbdb6a6,0xa8a59c,0x706f67][(i+2*j)%5];
      box(col,x,h/2,z,.95,h,.35,.29);
    }
  }
  rows(4,-4,31,9);
  rows(-55,41,22,5);
  rows(-3,51,13,5);
  rows(59,7,7,6);
  rows(65,-67,12,10);
  return s.finish();
}

// Walkable covered sites have discrete obstacles rather than full walls.
// Fountain basin and tower supports are registered by the world index.
export function addLocalColliders(circle,polygon,buildings=[]) {
  const frame=(x,z,yaw)=>{
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const at=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
    function rectangle(u,v,w,d,water=false,angle=0){
      const a=w/2,b=d/2,c=Math.cos(angle),s=Math.sin(angle);
      const corner=(i,j)=>at(u+i*a*c-j*b*s,v+i*a*s+j*b*c);
      polygon([corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)],water);
    }
    const post=(u,v,r)=>circle(...at(u,v),r);
    return {rectangle,post};
  };
  const roofs=buildings.length?buildings:[{x:124,z:64,angle:-.574,w:13.5,d:46,type:'roof',name:'Farmers Market'}];
  for(const b of roofs) {
    if(b.x===129.56&&b.z===155.84){
      // The first edge of this footprint is the street wall, right to left.
      const [[x,z],[u,v]]=b.p;
      const front={x:(x+u)/2,z:(z+v)/2,angle:Math.atan2(v-z,x-u)};
      const {glass,urns,jockey,sign}=peoplesEntry;
      polygon(glass.map(([a,d])=>{
        const p=shift(front,a,d);
        return [p.x,p.z];
      }));
      for(const point of [...urns,jockey]){
        const p=shift(front,...point);
        circle(p.x,p.z,.24);
      }
      polygon(siteRectangle(shift(front,...sign),0,0,2.76,.36));
    }
    // A custom open site already placed its real pumps and posts in
    // siteColliders. A second set of generic posts would block its lanes.
    if(siteFor(b)?.open)continue;
    if(addEastColliders(b,circle,polygon)||b.type!=='roof')continue;
    if(/market/i.test(b.name)){
      const {post}=frame(b.x,b.z,-b.angle);
      const end=b.d*.5-1.2,side=b.w*.5-.9;
      for(let i=0;i<=6;i++){
        const z=(i/3-1)*end;
        post(-side+(i<2?3.25:0),z,.35);
        post(side,z,.35);
      }
      for(const x of [-side/2,0,side/2])post(x,end,.35);
      post(1.625,-end,.35);
      continue;
    }
    const w=Math.max(b.w,b.d),d=Math.min(b.w,b.d);
    const {post,rectangle}=frame(b.x,b.z,-b.angle-(b.w<b.d?Math.PI*.5:0));
    const count=Math.max(1,Math.round(w/9));
    for(let i=0;i<=count;i++){
      const u=(w-2.4)*(i/count-.5);
      for(const k of [-1,1])post(u,k*(d/2-.9),.31);
      if(i<count)rectangle(u+(w-2.4)/count*.5,0,1.56,.81);
    }
  }
  const plaza=frame(...plazaFrame);
  for(const [x,z] of [...acorns,...libraryLights,[6.96,-2.78],[11.5,-54.5]])plaza.post(x,z,.26);
  for(const [x,z,angle] of seats)plaza.rectangle(x,z,1.97,.53,false,angle);
  for(const x of [-18,-8,-3.45,0,3.45,8])frame(...hallFront).post(x,0,.17);
  frame(...hallFront).post(21,21.6,.59);
  for(let i=0;i<19;i++){
    const a=1.96+i*.119;
    plaza.rectangle(6.68+8.22*Math.cos(a),-20.52+8.22*Math.sin(a),.4,1,false,a);
  }
  for(const k of [-1,1])for(const l of [-1,1])plaza.post(9.71+k*1.47,-21.76+l*2.29,.11);
  plaza.rectangle(9.71,-21.76,1.72,2.6);
  for(let i=0;i<8;i++){
    const [x,z]=gazeboCenter,a=i*TAU/8;
    plaza.post(x+3.8*Math.sin(a-Math.PI/8),z+3.8*Math.cos(a-Math.PI/8),.12);
    if(i!==0&&i!==6)plaza.rectangle(x+3.51*Math.sin(a),z+3.51*Math.cos(a),2.96,.11,false,-a);
  }
  frame(-69.6,160.8,.58).rectangle(0,0,13.2,25.6,true);
  const stadium=frame(987.6,-631.2,.262);
  stadium.rectangle(0,-36.6,58,8.1);
  stadium.rectangle(0,39,87,13.1);
  for(const k of [-1,1]){
    stadium.post(56*k,0,.11);
    for(const x of [-48,-20,20,48])stadium.post(x,k*35,.22);
  }
  const skate=frame(-1756,1033,-.31);
  for(const k of [-1,1]){
    skate.rectangle(6*k,13.75*k,10,8.6);
    skate.rectangle(-6*k,4*k,6,3.6);
  }
  frame(-1879,-1487,0).rectangle(0,0,12,17);
  frame(2484,-2130,.246).rectangle(1,-58,5,3.4);
  circle(-900.2,-1372.95,1.65);
  circle(-1011.47,-1446.23,1.65);
}
