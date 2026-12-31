import {ky44Approach,ky44LaneOffset} from './ky44Approach.js'
import {connectTurnarounds} from './business/oaks/turnarounds.js'
import {createRouter} from './routing.js'
import {localParking} from './business/grounds.js'
import {carDiscsClear,hitsTrafficCar,escapesTraffic} from './vehicleContact.js'
import {vacant} from './business/occupancy.js'
// Local traffic uses the same directed centerlines as the roads. Cars are batched by
// shape, with per-instance paint so 32 vehicles still take only three draw calls.
import * as THREE from 'three';
import { vehicleBatch } from './car.js';
import { mainStreet, approach, laneBias, curbParking } from './bardstown.js';
import { isCourtStall } from './sissys.js';
import { signalStop } from './features.js';

const PAINT = -1, TRIM = 0x202631, GLASS = 0x28394a, METAL = 0x9fa9af;
const UP = [0,1,0], FRONT = [0,0,-1], BACK = [0,0,1], RED = 0xee211d;
const palette = [0xd3d5d6,0x213962,0x3b4655,0x831e1a,0xe9ebea,0x272b2e,0xc4b49d,0x3c5553,0xdfe3df,0x8391a2];
const CAP = 32, RANGE = 220;
const lengths = {0:2.25,1:2.35,2:2.58,police:2.35,santa:2.35};
const MOVING_POLICE_CAP=2, PARKED_POLICE_CAP=2;

// Apply the slow-left behavior on divided Bardstown and bypass carriageways.
// A third lane on a two-way survey road is a center turn pocket.
const slowLeftCorridor=road=>road.oneway && road.lanes>=2 &&
  (road.name==='Mt Washington Bypass'||/^(?:North |South )?Bardstown Road$/.test(road.name));
const laneOffset=(edge,left)=>edge.slowLeft ?
  (left?-1:1)*(edge.road.width-1)*(edge.road.lanes-1)/(2*edge.road.lanes) : edge.offset;
const corridorPace=(v)=>v.leftLane ? .54+v.pace*.14 : v.quickPace || .88+v.pace*.15;

// A quick cruiser still yields to red lights, bends, and traffic.
const coastTo=(speed,gap,decay=5.5)=>Math.sqrt(speed*speed+2*decay*Math.max(0,gap));

function vehicleShape(kind) {
  const b = vehicleBatch();
  const truck = kind===2, sedan = kind===0;
  const width = sedan ? .895:truck ? .978:.94;
  const radius = sedan ? .324:truck ? .383:.362;
  const deck = sedan ? .875:truck?1.121:1.018;
  const roof = sedan?1.416:truck?1.827:1.702;
  const length = lengths[kind];
  const axle = sedan?1.37:truck?1.592:1.435;
  const nose = truck?-1.19:-1.31,back = truck ? .611:sedan?1.65:2.26;
  const cab = sedan?[-.52,.85]:truck?[-.567,.475]:[-.604,1.962];
  const belt = width-.064;
  b.box(0,.27,0,width*1.77,.13,2*length-.12,TRIM);
  const section = (y,w,l)=>[[-w+.121,y,-l],[w-.121,y,-l],[w,y,-l+.172],[w,y,l-.172],
    [w-.121,y,l],[-w+.121,y,l],[-w,y,l-.172],[-w,y,-l+.172]];
  const body = [section(.235,width*.91,length-.045),section(.331,width*.967,length),
    section(deck-.115,width*.98,length),section(deck+.021,width*.926,length-.097)];
  for (let i=0;i<8;i++){
    const j=(i+1)%8,dx=body[1][j][0]-body[1][i][0],dz=body[1][j][2]-body[1][i][2];
    for (let k=0;k<3;k++){
      b.panel(body[k][i],body[k][j],body[k+1][j],body[k+1][i],PAINT,[dz,0,-dx]);
    }
    b.tri(body[3][i],body[3][j],[0,deck+.044,0],PAINT,UP);
  }
  b.box(0,roof-.032,(cab[0]+cab[1])/2,width*1.58,.064,cab[1]-cab[0],PAINT);
  b.panel([-belt,deck,nose],[belt,deck,nose],[width*.79,roof-.051,cab[0]],[-width*.79,roof-.051,cab[0]],GLASS,FRONT);
  b.panel([-belt,deck,back],[belt,deck,back],[width*.79,roof-.051,cab[1]],[-width*.79,roof-.051,cab[1]],GLASS,BACK);
  if (truck) {
    b.box(0,deck+.015,(back+length)*.5,1.72,.057,1.68,TRIM);
    b.box(0,deck-.114,length+.021,.366,.082,.042,TRIM);
  }
  b.box(0,deck-.187,-length-.015,width*1.055,.216,.058,TRIM);
  b.box(0,deck-.16,length-.033,width*1.639,.169,.078,TRIM);
  b.box(0,deck-.146,length+.009,.118,.041,.022,METAL);
  b.box(0,.418,-length,.94,.116,.068,TRIM);
  for(let i=0;i<3;i++) b.box(0,deck-.245+.08*i,-length-.047,width,.022,.012,METAL);
  b.box(0,.482,length+.02,.412,.20,.049,TRIM);
  b.box(0,.482,length+.05,.34,.159,.021,0xcfdadf);
  b.box(0,.312,length+.018,width*1.86,.13,.079,truck?METAL:TRIM);
  b.box(0,.293,-length-.02,width*1.85,.104,.087,TRIM);
  for (const s of [-1,1]) {
    const side=[s,0,0];
    const point = (z,t,offset=0) => [s*(belt+(width*.79-belt)*t+offset),deck+(roof-deck-.051)*t,z];
    b.panel(point(nose,0),point(back,0),point(cab[1],1),point(cab[0],1),GLASS,side);
    for (const [i,z] of [nose,0,back].entries()) {
      const upper = i===1?-.065:cab[i/2], w=i===1 ? .074:i===0 ? .104:-.143;
      b.panel(point(z,0,.009),point(z+w,0,.009),point(upper+w,1,.009),point(upper,1,.009),i===1?TRIM:PAINT,side);
    }
    b.box(s*width*.932,deck-.111,0,.099,.062,2*length-.355,PAINT);
    b.box(s*width*.911,deck+.03,(nose+back)*.5,.042,.024,back-nose,TRIM);
    b.box(s*width*.952,.315,0,.078,.154,1.824,TRIM);
    b.box(s*width,deck+.071,nose+.246,.224,.112,.146,TRIM);
    b.box(s*width*.985,deck-.184,-.134,.032,.039,.174,METAL);
    b.box(s*width*.974,.57,0,.022,.46,.012,TRIM);
    if(!truck) b.box(s*width*.985,deck-.184,.859,.032,.039,.174,METAL);
    b.box(s*width*.706,deck-.166,-length+.003,width*.332,.123,.078,0xfff9d6);
    b.box(s*width*.706,deck-.178,length+.008,width*.323,sedan ? .112:.155,.063,RED);
    b.box(s*width*.642,deck-.196,length+.043,width*.148,.031,.014,METAL);
    b.box(s*width*.72,.416,-length-.016,.198,.043,.021,0xffdf97);
    if(!sedan && !truck) b.box(s*.579,roof+.034,.665,.067,.078,2.341,TRIM);
    for (const z of [-axle,axle]) {
      const rim = (r,x,i)=>[s*(width+x),radius+r*Math.cos(i*Math.PI/6),z+r*Math.sin(i*Math.PI/6)];
      const center = rim(0,.042,0);
      for(let i=0;i<12;i++) {
        b.panel(rim(radius,.031,i),rim(radius,.031,i+1),rim(radius,-.212,i+1),rim(radius,-.212,i),0x111318,
          [0,Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)]);
        b.panel(rim(radius,.031,i),rim(radius,.031,i+1),rim(radius*.68,.04,i+1),rim(radius*.68,.04,i),0x17181a,side);
        b.tri(rim(radius*.68,.04,i),rim(radius*.68,.04,i+1),center,i%2?METAL:0x46474a,side);
      }
    }
  }
  const g=b.geometry();
  const {color,position}=g.attributes;
  const glassColor=new THREE.Color(GLASS);
  for(let i=0;i<color.count;i++) if(color.getX(i)===Math.fround(glassColor.r)){
    const tint=(position.getY(i)-deck)/(roof-deck);
    color.setXYZ(i,.031+tint*.066,.051+tint*.095,.076+tint*.121);
  }
  return g;
}

function fleet(scene,makePoliceCruiser,sleigh) {
  const mat = new THREE.MeshPhongMaterial({vertexColors:true,specular:0x343638,shininess:32});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec2 finish;\n'+shader.vertexShader.replace('#include <color_vertex>',
      'vColor.rgb = color * mix(vec3(1.),instanceColor,finish.x);');
  };
  const meshes = [0,1,2].map(kind=>{
    const mesh = new THREE.InstancedMesh(vehicleShape(kind),mat,CAP);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled=false;
    mesh.name=['Sedans','SUVs','Pickups'][kind];
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    // Keep the instanced paint attribute available in empty regions too.
    mesh.setColorAt(0,new THREE.Color(0xffffff));
    mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    mesh.count=0;
    scene.add(mesh);return mesh;
  });
  const shade = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(2.75,5.96).rotateX(-Math.PI*.5),
    new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 coord;void main(){vec2 p=abs(coord*2.-1.);gl_FragColor=vec4(.017,.013,.021,.71*(1.-smoothstep(.42,1.,max(p.x,p.y))));}'
    }), CAP);
  shade.frustumCulled=false;
  shade.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(shade);
  const cruisers=makePoliceCruiser?Array.from({length:MOVING_POLICE_CAP+PARKED_POLICE_CAP},()=>{
    const model=makePoliceCruiser();model.visible=false;scene.add(model);return model;
  }):[];
  if(sleigh)scene.add(sleigh);
  const matrix = new THREE.Matrix4(),color = new THREE.Color();
  return (cars,player,dt)=>{
    for (const m of meshes) m.count=0;
    shade.count=0;
    let cruiserCount=0;
    for (const car of cars) {
      const y=(car.edge||car.curb) ? .006 : -.016;
      matrix.makeRotationY(car.angle).setPosition(car.x,y,car.z);
      if(car.kind==='police'||car.kind==='santa'){
        const model=car.kind==='santa'?sleigh:cruisers[cruiserCount++];
        model.position.set(car.x,y,car.z);model.rotation.y=car.angle;
        model.visible=model!==sleigh||distance2(car,player)<RANGE**2;
        if(!model.visible)continue;
        if(model===sleigh)model.userData.drive(car.speed*dt);
      }else{
        const m=meshes[car.kind];
        m.setMatrixAt(m.count,matrix);
        m.setColorAt(m.count++,color.setHex(car.paint));
      }
      matrix.setPosition(car.x,(car.edge || car.curb) ? .021 : .003,car.z);
      shade.setMatrixAt(shade.count++,matrix);
    }
    for(let i=cruiserCount;i<cruisers.length;i++)cruisers[i].visible=false;
    shade.instanceMatrix.needsUpdate=true;
    for (const m of meshes) {
      m.instanceMatrix.needsUpdate = true;
      if(m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  };
}

const distance2 = (a,b)=>(a.x-b.x)**2+(a.z-b.z)**2;
const key=(x,z)=>x+','+z;
const tile=x=>Math.floor(x/130);
function grid(){
  const cells=new Map();
  return {
    insert(value,x,z,x2=x,z2=z) {
      for(let i=tile(Math.min(x,x2));i<=tile(Math.max(x,x2));i++)
        for(let j=tile(Math.min(z,z2));j<=tile(Math.max(z,z2));j++){
          const k=key(i,j);
          if(!cells.has(k)) cells.set(k,[]);
          cells.get(k).push(value);
        }
    },
    nearby({x,z}){
      const values=new Set();
      for(let i=tile(x-RANGE);i<=tile(x+RANGE);i++)for(let j=tile(z-RANGE);j<=tile(z+RANGE);j++){
        const cell=cells.get(key(i,j));
        if(cell) for(const val of cell) values.add(val);
      }
      return [...values];
    }
  };
}

export function makeNetwork(roads){
  const edges=grid(),vertices=new Map();
  function vertex([x,z]){
    const k=key(x,z);
    if(!vertices.has(k))vertices.set(k,{x,z,exits:[]});
    return vertices.get(k);
  }
  function add(a,b,road){
    const len=Math.hypot(b.x-a.x,b.z-a.z);
    if(len<.15) return;
    const major=/^(motorway|trunk|primary|secondary|tertiary)/.test(road.type);
    const speed=major ? 14.45 : 9.32;
    // Keep to the outermost legal lane on divided and undivided roads.
    const offset=road.oneway && road.lanes<=1 ? 0 : Math.max(1.0,Math.min(5.5,(road.width||7)/2-1.86));
    const edge={a,b,len,dx:(b.x-a.x)/len,dz:(b.z-a.z)/len,offset,speed,road,major,slowLeft:slowLeftCorridor(road),oakbrooke:ky44Approach(road)};
    a.exits.push(edge);
    edges.insert(edge,a.x,a.z,b.x,b.z);
  }
  for (const road of roads) {
    if(road.type==='service' || road.width<3 || !road.p?.length) continue;
    let last=vertex(road.p[0]);
    for(let i=1;i<road.p.length;i++) {
      const next=vertex(road.p[i]);
      add(last,next,road);
      if(!road.oneway) add(next,last,road);
      last=next;
    }
  }
  connectTurnarounds(vertices);
  return {edges,vertices};
}

// Route between three public junctions on East Street, Fairway Drive and
// Meadowview Drive. Private copies keep Santa's turns out of ordinary traffic.
function santaDriver(roads,vertices,random){
  const route=createRouter(roads.filter(r=>r.type!=='service'&&r.width>=3));
  const stops=[[450.52,410.4],[-737.62,279.3],[72.59,-529.96]];
  const points=stops.flatMap((p,i)=>route(...p,...stops[(i+1)%stops.length]).slice(0,-1));
  const nodes=points.map(p=>vertices.get(key(...p)));
  const loop=nodes.map((a,i)=>{
    const b=nodes[(i+1)%nodes.length];
    return {...a.exits.find(e=>e.b===b)};
  });
  for(const [i,edge] of loop.entries())edge.via=loop[(i+1)%loop.length];

  // Skip the downtown end of the loop at launch, well out of sight of spawn.
  let dist=600+random()*2900,i=0;
  while(dist>=loop[i].len){
    dist-=loop[i].len;
    i++;
  }
  const edge=loop[i];
  const santa={kind:'santa',edge,prev:loop.at(i-1),next:edge.via,dist,speed:8,pace:.92};
  locate(santa);
  return santa;
}

// Smooth headings over node boundaries to keep cars aligned with curved streets.
export function locate(v){
  const {edge:e,dist:t,prev:p,next:n}=v;
  // The painted lanes downtown are shifted from the surveyed centerlines.
  // Carry one quadratic turn across the junction, tangent to both lanes.
  const reach=7,past=t<reach,other=past?p:t>e.len-reach?n:null;
  if(other && v.kind!=='santa' && e.road.name!==other.road.name){
    const a=past?p:e,b=past?e:n,{x,z}=a.b,cross=a.dx*b.dz-a.dz*b.dx;
    if(Math.abs(cross)>.8 && (mainStreet(a.road,x,z)||mainStreet(b.road,x,z))){
      const lane=(edge,d)=>mainStreet(edge.road,x,z)||approach(edge.road,x,z)
        ? laneBias(edge.road,x+d*edge.dx,z+d*edge.dz,edge.dx) : edge.offset;
      const from=lane(a,-reach),to=lane(b,reach);
      // The lane intersection is the control point, relative to the junction.
      const cx=(from*b.dx-to*a.dx)/cross,cz=(from*b.dz-to*a.dz)/cross;
      const u=.5+(past?t:t-e.len)/(2*reach),w=1-u;
      const incoming=(reach+cx*a.dx+cz*a.dz)*w,outgoing=(reach-cx*b.dx-cz*b.dz)*u;
      v.x=x+cx-w*incoming*a.dx+u*outgoing*b.dx;
      v.z=z+cz-w*incoming*a.dz+u*outgoing*b.dz;
      const dx=incoming*a.dx+outgoing*b.dx,dz=incoming*a.dz+outgoing*b.dz;
      const speed=Math.hypot(dx,dz)||1;
      v.dx=dx/speed;v.dz=dz/speed;v.angle=Math.atan2(-v.dx,-v.dz);
      return;
    }
  }
  // Use a wider arc for the sleigh's sharp left at the Flatlick fork.
  const look=v.kind==='santa'?4.6:2.8, fore=Math.max(0,t+look-e.len),aft=Math.max(0,look-t);
  function coord(axis,dir) {
    const mid=e.a[axis]+t*e[dir];
    const before=mid-look*e[dir]+(p?aft*(e[dir]-p[dir]):0);
    const after=mid+look*e[dir]+(n?fore*(n[dir]-e[dir]):0);
    return [before,after];
  }
  const [x0,x1]=coord('x','dx'),[z0,z1]=coord('z','dz');
  const scale=Math.hypot(x1-x0,z1-z0)||1;
  v.dx=(x1-x0)/scale;v.dz=(z1-z0)/scale;
  const middle=laneOffset(e,v.leftLane);
  const merge=(e.slowLeft||p?.slowLeft||n?.slowLeft)?7:look;
  const before=Math.max(0,Math.min(merge,merge-t));
  const after=Math.max(0,Math.min(merge,t+merge-e.len));
  const tX=(x0+x1)*.5,tZ=(z0+z1)*.5;
  let offset=e.oakbrooke ? ky44LaneOffset(tX,tZ,e.dx) : mainStreet(e.road,x0,z0)||approach(e.road,x0,z0)
    ? laneBias(e.road,(x0+x1)*.5,(z0+z1)*.5,e.dx)
    : middle+(before*((p?laneOffset(p,v.leftLane):middle)-middle)
      +after*((n?laneOffset(n,v.leftLane):middle)-middle))/(merge*2);
  // Blend into the surveyed lane at West Street instead of snapping sideways
  // when the leading end of the sleigh enters Bardstown.
  if(v.kind==='santa' && before>0 && p.road.name!==e.road.name){
    offset+=before/merge*((laneOffset(p)+middle)*.5-offset);
  }
  v.x=(x0+x1)/2-v.dz*offset;
  v.z=(z0+z1)/2+v.dx*offset;
  if(e.turn)e.turn(v);
  v.angle=Math.atan2(-v.dx,-v.dz);
}

// Parking strips give a stall axis only. Prefer the nearer mapped access lane.
// Without an aisle, face the gap between rows rather than the adjacent bumper.
function parkCars(roads,parking,spaces,style) {
  const aisles=grid(),stalls=grid();
  for(const r of roads) if(r.type==='service'){
    for(let i=1;i<r.p.length;i++){
      const [x,z]=r.p[i-1],[a,b]=r.p[i],dx=a-x,dz=b-z;
      aisles.insert({x,z,dx,dz,len2:dx*dx+dz*dz},x,z,a,b);
    }
  }
  for(const [x,z] of parking) stalls.insert({x,z},x,z);
  for(const [x,z,angle] of parking){
    let dx=-Math.sin(angle),dz=-Math.cos(angle),score=-.1;
    let distance=Infinity;
    for(const e of aisles.nearby({x,z})) {
      const t=Math.max(0,Math.min(1,((x-e.x)*e.dx+(z-e.z)*e.dz)/(e.len2||1)));
      const u=e.x+t*e.dx-x,v=e.z+t*e.dz-z;
      const along=u*dx+v*dz,across=Math.abs(u*dz-v*dx);
      const d=u*u+v*v;
      if(d<distance && d<11**2 && across<Math.abs(along)*.86){
        score=Math.sign(along)*2;
        distance=d;
      }
    }
    for(const p of stalls.nearby({x,z})){
      const u=p.x-x,v=p.z-z,along=u*dx+v*dz;
      if(Math.abs(u*dz-v*dx)>3.75 || Math.abs(along)>15 || Math.abs(along)<3)continue;
      score+=Math.sign(along)*(Math.abs(along)<7?-3:1);
    }
    if(score<0){dx=-dx;dz=-dz;}
    const vehicle=style();
    if(vacant(x,z,angle))continue;
    // Facing stalls on the narrow Snapp Street exit need shorter cars.
    // Keep the seeded paint and both random draws for every space.
    if(x>=160&&x<=181&&z>=-1&&z<=23&&(angle===1.1012||angle===1.07859))vehicle.kind=0;
    // One dark sedan at the Jungle fence, leaving both ends of the lot open.
    if(isCourtStall(x,z,angle)){
      if(x!==-210.01)continue;
      vehicle.kind=0;vehicle.paint=0x242529;dx=-Math.sin(angle);dz=-Math.cos(angle);
    }
    // Leave enough of the Flatlick forecourt open for its garage bays.
    if(Math.hypot(x+606,z+252)<72 && ![-612.6,-610,-607.4,-594.5,-591.9,-589.4,
        -655,-652.3,-619.5,-622.2].includes(x))continue;
    spaces.insert({x,z,angle:Math.atan2(-dx,-dz),dx,dz,...vehicle},x,z);
  }
}

export function addTraffic(scene,roads,parking=[],{makePoliceCruiser,policeParking=[],policeRandom=Math.random,sleigh,santaRandom=Math.random}={}) {
  const {edges,vertices}=makeNetwork(roads),spaces=grid(),draw=fleet(scene,makePoliceCruiser,sleigh);
  const santa=sleigh&&santaDriver(roads,vertices,santaRandom);
  const policeStalls=makePoliceCruiser?policeParking.slice(0,PARKED_POLICE_CAP):[];
  const markedStall=(x,z)=>policeStalls.some(([px,pz,angle])=>{
    const dx=x-px,dz=z-pz,s=Math.sin(angle),c=Math.cos(angle);
    return Math.abs(dx*c-dz*s)<2&&Math.abs(dx*s+dz*c)<4.5;
  });
  // Adding a parked car should never change a moving car's spawn or route.
  const sequence=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const parkingRoll=sequence(1331),random=sequence(1331);
  const style=(roll=random)=>({kind:Math.floor(roll()*3),paint:palette[Math.floor(roll()*palette.length)]});
  parkCars(roads,[...parking,...localParking].filter(([x,z])=>!markedStall(x,z)),spaces,()=>style(parkingRoll));
  for(const [x,z,angle] of policeStalls){
    spaces.insert({x,z,angle,dx:-Math.sin(angle),dz:-Math.cos(angle),kind:'police',curb:true},x,z);
  }
  for(const [x,z,angle] of curbParking){
    if(markedStall(x,z))continue;
    spaces.insert({x,z,angle,dx:-Math.sin(angle),dz:-Math.cos(angle),...style(parkingRoll),curb:true},x,z);
  }

  function follow(edge) {
    if(edge.via)return edge.via;
    let best=null,score=-Infinity;
    for(const e of edge.b.exits){
      const dot=e.dx*edge.dx+e.dz*edge.dz;
      if(e.b===edge.a||dot<-.62)continue;
      const sameName = edge.road.name && edge.road.name===e.road.name;
      const rank=dot+(sameName ? .33 : 0)+random()*1.58;
      if(rank>score) {best=e;score=rank;}
    }
    return best;
  }
  // Santa drives continuously, even when the local traffic pool is rebuilt.
  let moving=santa?[santa]:[],parked=[],visible=[],refreshTime=0;
  let movingLimit=8+moving.length;
  let corridorSpawns=0,otherSpawns=0;
  // Keep a stable lane preference along a route, including lane-count changes.
  const prefersLeft=slot=>slot%4!==2;
  let last={x:Infinity,z:Infinity};
  function addMoving(v){
    if(makePoliceCruiser&&moving.filter(o=>o.kind==='police').length<MOVING_POLICE_CAP&&policeRandom()<.18){
      v.kind='police';
      if(policeRandom()<.56)v.quickPace=1.46+policeRandom()*.17;
    }
    if(v.edge.slowLeft){
      corridorSpawns++;
      v.speed=Math.min(v.speed,v.edge.speed*corridorPace(v));
    }else otherSpawns++;
    moving.push(v);
  }
  function repopulate(player,initial,unattended){
    moving=moving.filter(v=>v===santa || (distance2(player,v)<RANGE**2 && !(v.arrived && distance2(player,v)>75**2)));
    // Weight each candidate by the actual length of road inside the spawn area.
    let weight=0,road=null,best=9**2;
    const choices=[];
    for(const e of edges.nearby(player)){
      const x=player.x-e.a.x,z=player.z-e.a.z;
      const t=x*e.dx+z*e.dz,perp=x*e.dz-z*e.dx;
      if(Math.abs(perp)>205) continue;
      const span=Math.sqrt(205**2-perp**2);
      const lo=Math.max(0,t-span),hi=Math.min(e.len,t+span);
      if(hi<=lo) continue;
      // In right-hand traffic the player's side of a two-way road implies
      // the forward direction even when the car has not moved yet.
      if(e.major && e.road.name && (e.road.oneway || perp<=0)){
        const d=perp*perp+(t-Math.min(hi,Math.max(lo,t)))**2;
        if(d<best){road=e;best=d;}
      }
      weight+=(hi-lo)*(e.slowLeft?4.5:e.major?2.8:1);
      choices.push({e,lo,hi,weight});
    }

    // Reserve a few places in the traffic pool for the current through road.
    // A random sample across all side streets often left the main road empty.
    if(road && !road.road.oneway) {
      const same=v=>v.edge.road.name===road.road.name && distance2(player,v)<RANGE**2;
      const ahead=v=>(v.x-player.x)*road.dx+(v.z-player.z)*road.dz;
      function supply(metres,dir) {
        const x=player.x+road.dx*metres,z=player.z+road.dz*metres;
        let edge,dist,nearest=22**2;
        for(const {e,lo,hi} of choices){
          if(e.road.name!==road.road.name || dir*(e.dx*road.dx+e.dz*road.dz)<.72)continue;
          const t=Math.min(hi,Math.max(lo,(x-e.a.x)*e.dx+(z-e.a.z)*e.dz));
          const d=(x-e.a.x-t*e.dx)**2+(z-e.a.z-t*e.dz)**2;
          if(d<nearest) {edge=e;dist=t;nearest=d;}
        }
        if(!edge) return;
        const v={...style(),edge,dist,next:follow(edge),speed:12.1,pace:dir>0?1:.84,leftLane:prefersLeft(otherSpawns)};
        if(dir>0) {v.kind=0;v.paint=0xe5dcc6;}
        locate(v);
        if(unattended&&distance2(v,unattended)<7**2)return;
        if(moving.some(o=>distance2(v,o)<26**2)||parked.some(o=>distance2(v,o)<6**2))return;
        if(moving.length>=movingLimit) {
          const i=moving.findIndex(o=>o!==santa && !same(o) && distance2(player,o)>133**2);
          if(i<0)return;
          moving.splice(i,1);
        }
        addMoving(v);
      }
      if(initial){
        supply(31,-1);
        supply(73,1);
        supply(121,-1);
      }else if(!moving.some(v=>same(v) && ahead(v)>58 && v.dx*road.dx+v.dz*road.dz<-.65)){
        supply(161,-1);
      }
    }
    for(let i=0;i<90 && choices.length && moving.length<movingLimit;i++){
      const target=random()*weight;
      const {e,lo,hi}=choices.find(c=>c.weight>=target);
      if(road && !road.road.oneway && e.road.name===road.road.name
          && moving.filter(v=>v.edge.road.name===road.road.name).length>=2) continue;
      const v={...style(),edge:e,dist:lo+random()*(hi-lo),next:follow(e),speed:e.speed*.78,pace:.75+random()*.25,
        leftLane:prefersLeft(e.slowLeft?corridorSpawns:otherSpawns)};
      locate(v);
      if(unattended&&distance2(v,unattended)<7**2)continue;
      if(distance2(player,v)<(initial?22:116)**2 || moving.some(o=>{
            const adjacent=e.slowLeft && o.edge.slowLeft && v.leftLane!==o.leftLane &&
              v.dx*o.dx+v.dz*o.dz>.85 && Math.abs((o.x-v.x)*v.dz-(o.z-v.z)*v.dx)>2.4;
            return distance2(v,o)<(adjacent?7:21)**2;
          })
          || parked.some(o=>distance2(v,o)<6**2)) continue;
      addMoving(v);
    }

    const old=new Set(parked);
    const distance = v=>Math.sqrt(distance2(v,player))-(old.has(v)?16:0)-(v.curb?24:0);
    parked=[];
    for (const car of spaces.nearby(player).filter(c=>distance2(c,player)<RANGE**2).sort((a,b)=>(b.kind==='police')-(a.kind==='police')||distance(a)-distance(b))){
      if (parked.length>=CAP-moving.length) break;
      // A long walk can make a parked bay eligible for streaming again.
      if(unattended&&!old.has(car)&&distance2(unattended,car)<6**2)continue;
      if(car.kind!=='police'){
        if(!old.has(car) && (distance2(player,car)<5**2 || moving.some(o=>distance2(car,o)<5**2))) continue;
        if(parked.some(o=>distance2(car,o)<2.44**2)) continue;
      }
      parked.push(car);
    }
    visible=[...moving,...parked];
  }

  function advance(v,player,dt,arriving,unattended){
    if(v.arrived) return;
    const {edge,next}=v,approachGap=edge.len-v.dist;
    const quick=edge.slowLeft && v.leftLane ? 0 : v.quickPace||0;
    let target=edge.speed*(edge.slowLeft ? corridorPace(v) :
      quick?(edge.major?quick:Math.min(quick,1.3)):v.pace);
    if(!next) target=Math.min(target,Math.max(0,approachGap-2.4)*1.4);
    else if(edge.dx*next.dx+edge.dz*next.dz<.7){
      if(quick)target=Math.min(target,coastTo(5.2,approachGap-15));
      else if(approachGap<15)target=Math.min(target,5.2);
    }
    // Check the next junction even if this road has short survey segments.
    // Cars already committed on amber finish crossing instead of reversing.
    let distance=approachGap, check=edge;
    for(let i=0;i<(quick?14:7) && distance<(quick?62:35);i++) {
      if(check.turnIn){
        target=Math.min(target,coastTo(check.via.speed,distance-check.turnIn-1));
        break;
      }
      if(signalStop(check.b.x,check.b.z,check.dx,check.dz)) {
        const gap=distance-9;
        if(gap>0 || v.speed<2) target=Math.min(target,Math.max(0,gap*.83),quick?coastTo(0,gap):Infinity);
        break;
      }
      const onward=check===edge?next:check.b.exits.find(e=>e.dx*check.dx+e.dz*check.dz>.88);
      if(!onward) break;
      // A queue can fall outside the straight braking cone on the bend
      // before the bypass. Anticipate traffic on this lane's next segments.
      if(onward.road.lanes===3 && !onward.road.oneway && onward.road.name==='North Bardstown Road'){
        for(const other of moving)if(other.edge===onward && other.speed<v.speed)
          target=Math.min(target,coastTo(other.speed,distance+other.dist-7));
        const x=player.x-onward.a.x,z=player.z-onward.a.z,t=x*onward.dx+z*onward.dz;
        if(t>=0 && t<=onward.len && Math.abs(z*onward.dx-x*onward.dz-onward.offset)<2.04)
          target=Math.min(target,coastTo(0,distance+t-7));
      }
      check=onward;
      distance+=check.len;
    }
    // The tight right onto North Bardstown sweeps back across the
    // approach. Wait for space in the receiving lane and behind the turn.
    const sideTurn=next && approachGap<16 && next.road.name==='North Bardstown Road' &&
      (edge.road.name==='Landis Lane'||edge.road.name==='Meadowview Drive'||edge.road.name==='Fairlane Drive');
    // A leader turning off a two-way main road also sweeps back across
    // its lane. Give it the same room as a tight right from a side road.
    const followRight=sideTurn || (approachGap<16 && edge.major && !edge.road.oneway && edge.road.lanes===2);
    const right=sideTurn && edge.dx*next.dz-edge.dz*next.dx>.9;
    const fairlane=sideTurn && edge.road.name==='Fairlane Drive';
    const merge=next && v.leftLane && edge.slowLeft && next.slowLeft && approachGap>5 && approachGap<16 &&
      edge.road.name==='Mt Washington Bypass' && next.road.name===edge.road.name;
    function avoid(o){
      // Yield across the near lane, including an opposing turn into
      // Fairlane. A fast cruiser can cover several short edges in two seconds.
      if(fairlane && approachGap>5 && o.speed>3 && o.edge?.road===next.road){
        const sameExit=o.next===next && (right || o.quickPace);
        const crossing=o.edge.b===edge.b && o.edge.a===next.b &&
          o.next?.road===(right?edge.road:next.road);
        const cruiser=!right && o.quickPace && o.next?.road===next.road && o.dx*next.dx+o.dz*next.dz>.95;
        const through=cruiser ? (edge.b.x-o.x)*o.dx+(edge.b.z-o.z)*o.dz : o.edge.len-o.dist;
        const eta=through/(crossing && right ? Math.min(5.2,o.speed) : o.speed);
        // At the 5.2 m/s turn speed, gap is the distance still to travel
        // when the other car arrives. Only expand the yield window when
        // full braking leaves at least 6.5 m clear of the junction.
        const braking=v.speed*v.speed/(2*9.1),gap=approachGap-5.2*eta;
        const margin=!right?0:approachGap>5.5+braking?1:3;
        if((sameExit && eta<1.25 && gap>margin) ||
           (approachGap>6.5+braking && eta>0 && eta<2 && gap>-3 &&
            (crossing || (right && sameExit) || (cruiser && gap<1))))
          target=Math.min(target,Math.max(0,(approachGap-8)*1.2));
      }
      // Yield in the inside bypass lane to a committed left turn already
      // across its stop line and at least half a queue space farther ahead.
      if(merge && o.next===next && o.leftLane && o.edge.road.name==='North Bardstown Road' &&
        o.edge.len-o.dist<8 && o.edge.len-o.dist+3.5<approachGap)
        target=Math.min(target,Math.max(0,(approachGap-7)*1.2));
      if((right && !fairlane && o.edge===next) || (followRight && o.edge===edge && o.dist>v.dist &&
        edge.len-o.dist<7 && o.next && (sideTurn || !o.next.major) &&
        edge.dx*o.next.dz-edge.dz*o.next.dx>.9)){
        const gap=(o.edge===next?edge.len:0)+o.dist-v.dist;
        target=Math.min(target,Math.max(0,(gap-10.5)*.95+o.speed));
      }
      // On a tight arc the leader can leave the forward braking cone.
      // Keep following it across the connector's edge boundaries.
      if(edge.turn && o.edge?.turn && (o.edge===edge || o.edge===next)){
        const gap=o.dist-v.dist+(o.edge===edge?0:edge.len);
        if(gap>0)target=Math.min(target,Math.max(0,(gap-7)*.76+o.speed));
      }
      const x=o.x-v.x,z=o.z-v.z;
      const ahead=x*v.dx+z*v.dz,lateral=Math.abs(x*v.dz-z*v.dx);
      // Cross traffic can miss the center of a newly arrived car yet
      // stop against its front corner. Allow space for it to pull out
      // without increasing the gap between cars in parallel lanes.
      const extra=arrival && o===(unattended||player) && next && approachGap<14 && next.road.name!==edge.road.name
        ? 2.8*Math.abs(v.dx*arrival.cos-v.dz*arrival.sin) : 0;
      if(ahead>0 && ahead<(quick?62:28) && lateral<2.04+extra) {
        // On a map jump, retained traffic had no chance to brake for
        // the new car in its lane. Start it at a safe approach speed.
        if(arriving && o===player)v.speed=Math.min(v.speed,coastTo(0,ahead-7));
        const closing=Math.max(0,(o.speed||0)*(v.dx*o.dx+v.dz*o.dz||0));
        // The leader may already have moved this frame. On long steps
        // keep room for both bodies and the distance it has just covered.
        const spacing=o.edge?.road===edge.road
          ? Math.max(6,lengths[v.kind]+lengths[o.kind]+.3+closing*dt) : 6;
        target=Math.min(target,Math.max(0,(ahead-spacing)*.76+closing),quick?coastTo(closing,ahead-7):Infinity);
      }
    }
    avoid(player);
    if(unattended)avoid(unattended);
    for (const other of visible) if(other!==v) avoid(other);
    v.speed=Math.max(0,v.speed+Math.min((quick?4.1:2.82)*dt,Math.max(-9.1*dt,target-v.speed)));
    v.dist+=dt*v.speed;
    if(!next && v.dist>=edge.len-2.43) {v.arrived=true;v.speed=0;v.dist=Math.max(0,edge.len-2.4);}
    while(v.dist>=v.edge.len && v.next) {
      v.dist-=v.edge.len;v.prev=v.edge;v.edge=v.next;v.next=follow(v.edge);
    }
    locate(v);
  }

  let arrival=null;
  const update=(x,z,dt=0,heading,unattended=null,arriving=false)=>{
    const player={x,z},jump=arriving||distance2(player,last)>100**2;
    if(arrival && distance2(arrival,unattended||player)>2**2)arrival=null;
    refreshTime-=dt;
    if (jump || refreshTime<=0) {repopulate(player,jump,unattended);refreshTime=.48;}
    last=player;
    const step=Math.max(0,Math.min(.10,dt));
    // At a bend, or after the player gets out and walks, a car can
    // approach from outside the braking cone. Test its next pose against
    // both the vehicle and the person. Keep protecting the vehicle after
    // re-entry, even when it is stationary on a straight road.
    const vehicle=unattended||player,angle=heading??arrival?.a;
    for(const car of moving){
      const nearCar=Number.isFinite(angle)&&distance2(vehicle,car)<10**2;
      const nearWalker=unattended&&distance2(player,car)<10**2;
      if(nearCar||nearWalker){
        const next={...car};
        advance(next,player,step,arriving,unattended);
        const hit=(u,v,r)=>hitsTrafficCar(next,u,v,r,lengths[next.kind]);
        if((nearWalker&&hit(x,z,.31))||(nearCar&&!carDiscsClear(vehicle.x,vehicle.z,angle,hit)))car.speed=0;
        else Object.assign(car,next);
      }else advance(car,player,step,arriving,unattended);
    }
    draw(visible,player,step);
  };
  update.retireSanta=()=>{
    if(!santa || !sleigh.parent)return;
    moving=moving.filter(v=>v!==santa);
    visible=visible.filter(v=>v!==santa);
    movingLimit=8;
    sleigh.visible=false;
    sleigh.removeFromParent();
  };
  update.arrive=({x,z,a})=>{
    arrival={x,z,a,sin:Math.sin(a),cos:Math.cos(a)};
    update(x,z,0,a,null,true);
  };
  update.hit=(x,z,radius=.8)=>visible.some(v=>hitsTrafficCar(v,x,z,radius,lengths[v.kind]));
  update.escapes=(from,to)=>escapesTraffic(visible,lengths,from,to);
  return update;
}
