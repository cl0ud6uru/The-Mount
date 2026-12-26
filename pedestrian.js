// Original third-person walkers. Each rig is a single skinned draw with separate
// hips, spine, neck, elbows, wrists, knees and ankles.
import {sidewalkOffset,mainStreet} from './bardstown.js';
import * as THREE from 'three';
import { vehicleBatch } from './car.js';

const outfits = [
  // skin, hair, jacket, cuffs, denim, shoes, cap
  [0xb87856,0x251c1c,0xe75827,0x3c2930,0x23354c,0xb4b6b9,0x192333],
  [0x744531,0x1e1716,0x88a6b9,0x47546b,0x252731,0x383b40,null],
  [0xe0a177,0x703821,0x687141,0x384531,0xbb9374,0x422d29,0x97422d],
  [0xd08f74,0x392326,0x8d2640,0x481825,0x344351,0xe0d4ba,null],
  [0x9b5e43,0x251715,0xe2c992,0xaa8857,0x343842,0x926c50,0x4c6251],
  [0xd69e7f,0x9a7249,0x24536e,0x182c3b,0x947e67,0x282e32,null],
];
const ivory=0xe8ddcc,sole=0xf2ede4,black=0x181a21,silver=0x9ea4aa;
const tau=2*Math.PI, {sin,cos}=Math;
const material=new THREE.MeshPhongMaterial({vertexColors:true,shininess:9,specular:0x141414});
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=t=>Math.min(1,Math.max(0,t));
const shade=(hex,amount)=>new THREE.Color(hex).multiplyScalar(amount).getHex();

// Elliptical sections are [height, half width, half depth, fore/aft, lateral].
function form(b,rows,color,count=10) {
  const mats=Array.isArray(color)?color:rows.slice(1).map(()=>color);
  const point=([y,w,d,z=0,x=0],a)=>[x+sin(a)*w,y,z+cos(a)*d];
  const end=rows[rows.length-1];
  for(let i=0;i<count;i++){
    const a=tau*(i-.5)/count,c=tau*(i+.5)/count;
    const strip=rows.map(row=>[point(row,a),point(row,c)]);
    const dir=[sin(i*tau/count),0,cos(i*tau/count)];
    for(let j=0;j<strip.length-1;j++) {
      b.panel(...strip[j],strip[j+1][1],strip[j+1][0],mats[j],dir);
    }
    for (const [r,s,m] of [[rows[0],-1,mats[0]],[end,1,mats[mats.length-1]]])
      b.tri([r[4]||0,r[0],r[3]||0],point(r,a),point(r,c),m,[0,s,0]);
  }
}

function createRig(style) {
  const [skin,hair,jacket,cuff,denim,shoe,cap]=outfits[style];
  const hero=style===0,slim=style===1||style===3||style===5;
  const skinShadow=shade(skin,.7),pantsDark=shade(denim,.55),lining=shade(jacket,.64);
  const parts=[];
  function part(name,parent,x,y,z=0) {
    const bone=new THREE.Bone();
    bone.name=name;
    bone.position.set(x-(parent?.x||0),y-(parent?.y||0),z-(parent?.z||0));
    parent?.bone.add(bone);
    const item={bone,x,y,z,b:vehicleBatch(),index:parts.length};
    parts.push(item);return item;
  }

  const hips=part('hips',null,0,.955),chest=part('chest',hips,0,1.047),head=part('head',chest,0,1.555);
  form(hips.b,[[.889,.144,.088],[.963,.18,.128],[1.048,.167,.107],[1.092,.156,.095]],denim,12);
  form(chest.b,[
    [1.009,.177,.124],[1.067,.18,.124],[1.084,.195,.14],[1.141,.192,.136],
    [1.243,.178,.126],[1.387,.217,.146,-.009],[1.46,.22,.129],[1.5,.171,.104],[1.533,.086,.079]
  ],[cuff,lining,jacket,jacket,jacket,jacket,jacket,lining],12);
  form(chest.b,[[1.478,.1,.098],[1.526,.115,.101],[1.555,.101,.092]],hero?ivory:cuff,12);
  form(chest.b,[[1.514,.073,.069],[1.608,.065,.065,-.011],[1.657,.072,.071,-.017]],skinShadow);
  // Tee, open jacket, contrasting zipper and chest pocket.
  chest.b.panel([-.078,1.511,-.104],[.078,1.511,-.104],[.041,1.397,-.149],[-.041,1.397,-.149],ivory,[0,0,-1]);
  chest.b.tri([-.041,1.397,-.149],[.041,1.397,-.149],[0,1.346,-.148],ivory,[0,0,-1]);
  for(const s of [-1,1]){
    const line=[[1.51,.106,.078],[1.397,.152,.041],[1.347,.151,0],[1.239,.127,0],
      [1.141,.138,0],[1.084,.14,0],[1.012,.123,0]];
    chest.b.strip(line.map(([y,d,w])=>[[s*w,y,-d],[s*(w+.006),y,-d]]),[cuff],[0,0,-1]);
    chest.b.panel([s*.056,1.116,-.137],[s*.142,1.215,-.084],[s*.147,1.203,-.084],
      [s*.063,1.105,-.137],lining,[0,0,-1]);
  }
  chest.b.box(.109,1.375,-.132,.074,.036,.009,cuff);
  chest.b.box(.109,1.38,-.138,.061,.006,.005,ivory);
  if(hero){
    // Geometric sunset-and-ridge embroidery on the back of the riding jacket.
    const badge=(x,y,layer=0)=>[x,y,.142-.075*(1.39-y)-Math.abs(x)*.17+layer];
    for(let i=0;i<10;i++){
      const p=j=>badge(.071*cos(Math.PI*j/10),1.346+.071*sin(Math.PI*j/10),.008);
      chest.b.tri(badge(0,1.346,.008),p(i),p(i+1),0xffbc49,[0,0,1]);
    }
    for(const [x,y,w] of [[-.047,1.384,.06],[.012,1.403,.076],[.064,1.363,.048]]){
      chest.b.tri(badge(x-w,1.318,.011),badge(x,y,.011),badge(x+w,1.318,.011),cuff,[0,0,1]);
      chest.b.tri(badge(x-w*.42,mix(y,1.318,.42),.015),badge(x,y,.015),
        badge(x+w*.34,mix(y,1.318,.34),.015),ivory,[0,0,1]);
    }
    for (let j=0;j<2;j++){
      const y=1.304-j*.012,w=.085-.024*j;
      chest.b.panel(badge(-w,y,.012),badge(w,y,.012),badge(w-.008,y-.006,.012),
        badge(-w+.008,y-.006,.012),ivory,[0,0,1]);
    }
  }

  // Jaw, cheeks, brow, ears and hairline around a forward-tilted head.
  const h=head.b;
  form(h,[[1.581,.039,.048,-.065],[1.614,.076,.083,-.039],[1.668,.092,.109,-.021],
    [1.713,.095,.111,-.018],[1.774,.087,.098,-.011],[1.806,.071,.085,-.009],[1.824,.038,.044]],skin,12);
  form(h,[[1.653,.016,.018,-.13],[1.669,.019,.018,-.138],[1.703,.011,.009,-.127]],skin,6);
  h.box(0,1.628,-.123,.051,.006,.005,shade(skin,.41));
  for (const s of [-1,1]){
    form(h,[[1.641,.009,.011,-.002,s*.094],[1.669,.016,.022,-.009,s*.094],
      [1.691,.012,.018,-.012,s*.096]],skin,6);
    h.box(s*.038,1.703,-.123,.037,.008,.009,hair);
    h.box(s*.036,1.688,-.123,.027,.008,.008,black);
    h.box(s*.091,1.719,-.031,.013,.065,.052,hair);
    if(hero){
      h.box(s*.046,1.689,-.133,.076,.035,.026,0x1b252e);
      h.box(s*.047,1.702,-.147,.071,.005,.003,0x7e7f7a);
      h.box(s*.084,1.698,-.066,.009,.008,.13,black);
    }
  }
  if(hero) h.box(0,1.694,-.137,.031,.008,.011,black);
  form(h,[[1.625,.065,.036,.04],[1.711,.098,.078,.016],[1.76,.102,.119,-.013],
    [1.805,.088,.096,-.018],[1.835,.053,.068,-.016]],hair,12);
  if(cap!==null){
    form(h,[[1.735,.109,.127,-.018],[1.756,.11,.131,-.018],[1.799,.102,.124,-.016],
      [1.837,.072,.09,-.012],[1.853,.022,.026,-.012]],[shade(cap,.64),cap,cap,cap],12);
    form(h,[[1.725,.093,.072,-.13],[1.74,.096,.076,-.13]],cap,12);
    h.box(0,1.748,.111,.071,.021,.004,black);
    h.box(0,1.751,.115,.053,.008,.004,silver);
    h.tri([-.026,1.754,-.146],[.026,1.754,-.146],[0,1.793,-.144],ivory,[0,0,-1]);
  }else if(slim){
    form(h,[[1.487,.034,.028,.119],[1.563,.048,.053,.138],[1.696,.052,.058,.112],[1.774,.035,.036,.071]],hair);
  }

  const limbs=[];
  for(const s of [-1,1]){
    const x=s*.105,side=s>0?'right':'left';
    const thigh=part(side+'Thigh',hips,x,.955),shin=part(side+'Shin',thigh,x,.52);
    const foot=part(side+'Foot',shin,x,.095);
    const arm=part(side+'Arm',chest,s*.222,1.441),fore=part(side+'Elbow',arm,s*.254,1.13);
    const hand=part(side+'Hand',fore,s*.259,.866);
    limbs.push({thigh:thigh.bone,shin:shin.bone,foot:foot.bone,arm:arm.bone,fore:fore.bone,hand:hand.bone});

    form(thigh.b,[[.473,.054,.055,0,x],[.534,.071,.072,-.009,x],[.626,.071,.081,0,x],
      [.808,.096,.105,0,x],[.966,.102,.117,0,x]],denim);
    form(shin.b,[[.114,.064,.067,0,x],[.155,.07,.072,0,x],[.201,.061,.064,0,x],
      [.364,.073,.084,.014,x],[.46,.062,.07,.004,x],[.531,.068,.076,0,x],[.573,.048,.052,0,x]],
      [pantsDark,denim,denim,denim,denim,denim]);
    form(foot.b,[[.002,.061,.137,-.059,x],[.033,.066,.146,-.059,x],[.067,.065,.139,-.057,x],
      [.097,.063,.116,-.034,x],[.151,.058,.071,.004,x]],[sole,shoe,shoe,shoe],12);
    foot.b.box(x,.121,.064,.064,.037,.013,cuff);
    for(let k=0;k<3;k++)foot.b.box(x,.093+k*.012,-.129+k*.022,.079,.013,.013,sole);

    form(arm.b,[[1.093,.048,.051,0,s*.254],[1.142,.066,.069,0,s*.254],
      [1.249,.074,.077,0,s*.249],[1.361,.083,.087,0,s*.233],[1.44,.078,.088,0,s*.219],
      [1.481,.058,.063,0,s*.207],[1.491,.026,.028,0,s*.205]],jacket);
    if(hero) form(arm.b,[[1.291,.083,.084,0,s*.244],[1.306,.083,.085,0,s*.243],
      [1.319,.083,.086,0,s*.242],[1.335,.085,.088,0,s*.24]],[ivory,jacket,ivory]);
    form(fore.b,[[.872,.046,.046,0,s*.259],[.923,.05,.05,0,s*.259],[.939,.057,.061,0,s*.258],
      [1.061,.067,.066,0,s*.255],[1.143,.063,.065,0,s*.254],[1.178,.046,.052,0,s*.254]],
      [cuff,lining,jacket,jacket,jacket]);
    form(hand.b,[[.718,.017,.025,-.032,s*.254],[.747,.031,.041,-.016,s*.261],
      [.804,.028,.051,0,s*.261],[.862,.028,.037,0,s*.259],[.894,.029,.033,0,s*.259]],skin,8);
    form(hand.b,[[.763,.011,.009,-.049,s*.244],[.796,.017,.019,-.044,s*.241],
      [.825,.012,.015,-.029,s*.249]],skinShadow,6);
    if(hero && s===-1){
      form(hand.b,[[.839,.034,.046,0,s*.259],[.864,.034,.046,0,s*.259]],black,8);
      hand.b.box(s*.293,.851,0,.013,.037,.037,silver);
    }
  }

  const attrs={position:[],normal:[],color:[],skinIndex:[],skinWeight:[]};
  for(const {b,index} of parts) {
    const {position,normal,color}=b.geometry().attributes;
    attrs.position.push(...position.array);attrs.normal.push(...normal.array);attrs.color.push(...color.array);
    for(let i=0;i<position.count;i++) {
      attrs.skinIndex.push(index,0,0,0);attrs.skinWeight.push(1,0,0,0);
    }
  }
  const geometry=new THREE.BufferGeometry();
  for(const [name,array] of Object.entries(attrs)){
    const Attribute=name==='skinIndex'?THREE.Uint16BufferAttribute:THREE.Float32BufferAttribute;
    geometry.setAttribute(name,new Attribute(array,name.startsWith('skin')?4:3));
  }
  const mesh=new THREE.SkinnedMesh(geometry,material);
  mesh.castShadow=mesh.receiveShadow=true;
  mesh.add(hips.bone);
  mesh.bind(new THREE.Skeleton(parts.map(p=>p.bone)));
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0,.91,0),1.55);
  return {mesh,hips:hips.bone,chest:chest.bone,head:head.bone,limbs};
}

let serial=0;
export function createWalker(style=serial++ % outfits.length) {
  const group=new THREE.Group(),{mesh,hips,chest,head,limbs}=createRig(style);
  if(style!==0) mesh.scale.set(.936,.937+.014*(style%4),.958);
  group.add(mesh);
  let time=style*.97,cycle=style*.152,motion=0,gait=0;
  group.name='Walker';
  group.userData.walk=(dt,speedInMps=0)=>{
    const speed=Math.min(7,Math.abs(speedInMps)),blend=1-Math.exp(-13*dt);
    motion=mix(motion,clamp(speed/.85),blend);
    gait=mix(gait,clamp((speed-2.25)/2.45),blend);
    const cadence=mix(.665+speed*.267,1.306+speed*.067,gait);
    time+=dt;
    cycle=(cycle+dt*cadence*motion)%1;
    const stance=mix(.542,.282,gait),swing=cos(tau*cycle);
    const step=Math.min(.433,speed/mesh.scale.y/cadence*stance*.5);
    const bob=cos(tau*(cycle*2-stance));
    hips.position.y=mix(.948,mix(.905+.035*bob,.876-.038*bob,gait),motion);
    hips.position.x=.024*sin(tau*(cycle-.065))*motion;
    hips.rotation.y=-.09*swing*motion;
    chest.rotation.y=.232*swing*motion+.019*sin(time*.884);
    chest.rotation.x=-.032-.157*motion*gait+.007*sin(time*2.18);
    chest.rotation.z=.041*sin(tau*cycle)*motion;
    head.rotation.x=-chest.rotation.x*.78+.015*sin(time*1.64);
    head.rotation.y=-chest.rotation.y*.75+.095*sin(time*.85)*(1-motion);

    limbs.forEach(({thigh,shin,foot,arm,fore,hand},i)=>{
      const phase=(cycle+i*.5)%1;
      const contact=phase<stance;
      const t=contact?phase/stance:(phase-stance)/(1-stance);
      const pitch=motion*(contact ? .132*Math.max(0,1-t*6)-.409*clamp((t-.73)/.27):
        -.409+.541*t-(.26+gait*.47)*sin(Math.PI*t));
      const lift=contact?0:(.096+.222*gait)*sin(Math.PI*t)*(.52+.92*(1-t));
      const ankleY=.095+motion*lift+Math.max(-.193*sin(pitch),.078*sin(pitch));
      const reach=motion*(contact?step*(1-2*t):-step*cos(Math.PI*t)-(.093+gait*.19)*sin(Math.PI*t));
      const down=hips.position.y-ankleY;
      // Two-link inverse kinematics hold each sole steady throughout the plant.
      const bend=Math.acos(THREE.MathUtils.clamp((down*down+reach*reach-.435**2-.425**2)/(2*.435*.425),-1,1));
      thigh.rotation.x=Math.atan2(reach,down)+Math.atan2(.425*sin(bend),.435+.425*cos(bend));
      shin.rotation.x=-bend;
      foot.rotation.x=pitch+bend-thigh.rotation.x;
      const armSwing=cos(tau*phase-.11)*motion;
      arm.rotation.x=-.126-motion*(.105+.4*gait)-(.416+.36*gait)*armSwing;
      arm.rotation.z=(i?1:-1)*(.037+.032*motion+.012*sin(time*1.636));
      fore.rotation.x=.203+motion*(.239+.875*gait)-.09*armSwing;
      hand.rotation.x=.027-.06*armSwing;
    });
  };
  group.userData.walk(0);
  return group;
}

// Check the entire 35 cm half-width of the walk between samples. The
// farthest corner of each half-step is the worst case for a narrow post.
export function sidewalkSpans(roads,index) {
  const spans=[];
  const step=1.5,clearance=Math.hypot(step/2,.35);
  function open(x,z,road){
    if(Math.hypot(x,z)>=525 || index.hit(x,z,clearance)) return false;
    const nearest=index.nearest(x,z,true);
    return !nearest || nearest.r===road || nearest.d>nearest.r.width/2+.88;
  }
  for(const road of roads){
    if(road.type==='service' || /motorway|trunk/.test(road.type)) continue;
    for(let i=1;i<road.p.length;i++){
      const [a,c]=road.p[i-1],[b,d]=road.p[i];
      if(Math.hypot(a,c)>=525) continue;
      const len=Math.hypot(b-a,d-c);
      if(len<19) continue;
      const dx=(b-a)/len,dz=(d-c)/len;
      for(const side of [1,-1]){
        const offset=sidewalkOffset(road,a,c,dx,side);
        const startX=a-dz*offset,startZ=c+dx*offset;
        let start=null;
        for(let t=4;t<=len-2;t+=step){
          const x=startX+dx*t,z=startZ+dz*t;
          const clear=t<len-4 && open(x,z,road);
          if(clear && start===null) start=t;
          if(!clear && start!==null){
            const distance=t-step-start;
            if(distance>=10) spans.push({x:startX+dx*start,z:startZ+dz*start,dx,dz,distance,y:mainStreet(road,a,c)?.095:-.02});
            start=null;
          }
        }
      }
    }
  }
  return spans;
}

// A small persistent pool keeps rigs and skeleton textures out of the frame allocation path.
export function addWalkers(scene,roads,index) {
  const spans=sidewalkSpans(roads,index);
  const pool=[];
  for(let i=1;i<=5;i++){
    const model=createWalker(i);
    scene.add(model);model.visible=false;
    pool.push({model,span:null,speed:1.06+(i*3%5)*.123,seed:i*.234});
  }
  let timer=0,previousX=Infinity,previousZ=Infinity;
  const dist=(x,z,span)=>{
    const t=Math.min(span.distance,Math.max(0,(x-span.x)*span.dx+(z-span.z)*span.dz));
    return Math.hypot(x-span.x-t*span.dx,z-span.z-t*span.dz);
  };
  function refresh(x,z){
    const jump=Math.hypot(previousX-x,previousZ-z)>75;
    previousX=x;previousZ=z;
    const inUse=new Set();
    for(const actor of pool){
      const p=actor.model.position;
      if(jump || Math.hypot(x-p.x,z-p.z)>117) {
        actor.span=null;actor.model.visible=false;
      }
      if(actor.span) inUse.add(actor.span);
    }
    if(inUse.size===pool.length || Math.hypot(x,z)>660) return;
    const available=spans.map(span=>({span,d:dist(x,z,span)}))
      .filter(r=>r.d<99 && !inUse.has(r.span)).sort((a,b)=>a.d-b.d);
    for(const actor of pool){
      if(actor.span)continue;
      for(const {span} of available) {
        if(inUse.has(span))continue;
        const closest=clamp(((x-span.x)*span.dx+(z-span.z)*span.dz)/span.distance);
        const t=mix(closest,actor.seed%1,.58)*span.distance;
        const px=span.x+t*span.dx,pz=span.z+t*span.dz;
        const d=Math.hypot(x-px,z-pz);
        if(d>105 || d<(jump?8:26))continue;
        if(pool.some(other=>other.span && Math.hypot(other.model.position.x-px,other.model.position.z-pz)<9)) continue;
        inUse.add(span);
        actor.span=span;
        actor.model.visible=true;
        actor.model.position.set(px,span.y,pz);
        actor.dir=actor.seed%.5>.25?1:-1;
        actor.model.rotation.y=Math.atan2(-span.dx*actor.dir,-span.dz*actor.dir);
        actor.travel=t;
        actor.pause=0;
        break;
      }
    }
  }
  return (x,z,dt=0)=>{
    timer-=dt;
    if(timer<=0 || Math.hypot(previousX-x,previousZ-z)>75){refresh(x,z);timer=.64;}
    for(const actor of pool){
      const {span,model}=actor;
      if(!span) continue;
      actor.pause=Math.max(0,actor.pause-dt);
      const px=model.position.x,pz=model.position.z;
      const close=Math.hypot(x-px,z-pz)<2.5;
      const speed=actor.pause || close ? 0 : actor.speed;
      actor.travel+=actor.dir*dt*speed;
      if(actor.travel<=0 || actor.travel>=span.distance){
        actor.travel=Math.min(span.distance-.001,Math.max(.001,actor.travel));
        actor.dir*=-1;actor.pause=1.18+actor.seed;
      }
      const desired=Math.atan2(-span.dx*actor.dir,-span.dz*actor.dir);
      const delta=desired-model.rotation.y;
      model.rotation.y+=Math.atan2(sin(delta),cos(delta))*(1-Math.exp(-5.8*dt));
      model.position.set(span.x+actor.travel*span.dx,span.y,span.z+actor.travel*span.dz);
      model.userData.walk(dt,speed);
    }
  };
}
