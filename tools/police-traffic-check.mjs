import assert from 'node:assert/strict';
import { Scene, Group, Matrix4, Vector3 } from 'three';
import { addTraffic } from '../traffic.js';
import { signalStop } from '../features.js';

// Exercise the live traffic entry point with repeatable rolls, not a stubbed
// speed function. Keep synthetic roads well away from real parked traffic.
const road={p:[[500,1000],[1600,1000]],type:'primary',lanes:1,oneway:true,width:6,name:'Test road'};
const fixed=[[1000,1021,0],[1003,1021,0]],ordinary=[...fixed,[1005.8,1021,0]];
const scene=new Scene(),groups=[];
const traffic=addTraffic(scene,[road],ordinary,{makePoliceCruiser(){
  const node=new Group();groups.push(node);return node;
},policeRandom:()=>0,policeParking:fixed});
traffic(1000,1004);
assert.equal(groups.length,4);
const drawn=()=>groups.filter(g=>g.visible);
const parked=()=>drawn().filter(g=>g.position.z===1021);
assert.equal(parked().length,2);
assert.deepEqual(parked().map(g=>g.position.x).sort((a,b)=>a-b),[1000,1003]);
for(const [x,z] of fixed) assert(traffic.hit(x,z),'Reserved cruisers must be solid');
const m=new Matrix4(),p=new Vector3();
for (const fleet of scene.children.filter(m=>m.isInstancedMesh&&m.name)){
  for(let i=0;i<fleet.count;i++){
    fleet.getMatrixAt(i,m);p.setFromMatrixPosition(m);
    assert(!fixed.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<.1),'Normal parked paint cannot double-book a police stall');
  }
}
const active=()=>drawn().filter(g=>g.position.z===1000);
assert.equal(active().length,2,'Moving police stay capped independently of parked police');
// Extra stalls at a different business must not change the simulation.
{
  const other=[];
  const withExtraParking=addTraffic(new Scene(),[road],[...ordinary,[550,1021,0]],{
    makePoliceCruiser(){const g=new Group();other.push(g);return g},
    policeRandom:()=>0,policeParking:fixed
  });
  withExtraParking(1000,1004);
  const movingX=groups=>groups.filter(g=>g.visible&&g.position.z===1000).map(g=>g.position.x);
  assert.deepEqual(movingX(other),movingX(groups),'Parking count must not reroll the patrol route');
}
let topSpeed=0;
for(let i=0;i<55;i++){
  const before=active().map(g=>g.position.x);
  traffic(1000,1010,.1);
  const after=active().map(g=>g.position.x);
  for(let j=0;j<Math.min(before.length,after.length);j++){
    const step=after[j]-before[j];
    if(step>=0&&step<2.5)topSpeed=Math.max(topSpeed,step/.1);
  }
}
assert(topSpeed>15,'An unobstructed quick cruiser should exceed ordinary 14.45 m/s traffic');
assert.equal(parked().length,2);
traffic(2000,2000,.1);
assert.equal(drawn().length,0,'Cruiser pool hides vehicles outside the active range');

// Feed the actual Old Mill signal with a clean, one-way synthetic approach.
// The clock's initial phase is red northbound throughout this fixture.
{
  const x=-2299.5,z=1439.6;
  assert(signalStop(x,z,0,1));
  const fixture={...road,p:[[x,z-950],[x,z],[x,z+950]]};
  const seen=[];
  const stop=addTraffic(new Scene(),[fixture],[],{makePoliceCruiser(){
    const g=new Group();seen.push(g);return g;
  },policeRandom:()=>0});
  let held=false,passes=0,near=[];
  for(let i=0;i<380;i++){
    const previous=seen.map(g=>g.visible?g.position.z:null);
    stop(x+15,z-150,.1);
    for(const [j,g] of seen.entries())if(g.visible&&previous[j]!==null){
      const d=g.position.z-previous[j];
      if(g.position.z<z-7&&g.position.z>z-15&&Math.abs(d)<.04)held=true;
      if(previous[j]<z&&g.position.z>=z&&d>0&&d<2.6)passes++;
    }
  }
  assert(held,'A cruiser pauses at the red signal or its queue');
  assert.equal(passes,0,'No moving cruiser runs the red signal');
}
console.log('Checked reserved police parking, random quick cruisers and red-light braking.');

// Bardstown favors the slow left lane in both travel directions, without
// treating the middle lane on an undivided road as a through lane.
for(const name of ['Bardstown Road','Mt Washington Bypass'])for(const dir of [-1,1]){
  const laneScene=new Scene(), x=1000,z=2000;
  const main={...road,name,width:7.9,lanes:2,
    p:[[x-dir*650,z],[x+dir*650,z]]};
  const run=addTraffic(laneScene,[main]);
  function cars(){
    const points=[];
    for(const fleet of laneScene.children.filter(f=>f.isInstancedMesh&&f.name)){
      for(let i=0;i<fleet.count;i++){
        fleet.getMatrixAt(i,m);p.setFromMatrixPosition(m);
        points.push({x:p.x,z:p.z});
      }
    }
    return points;
  }
  const left=(car)=>(car.z-z)*dir<0;
  run(x,z+15);
  const start=cars();
  assert.equal(start.length,8,'Both lanes draw from the existing eight-car pool');
  assert.equal(start.filter(left).length,6,'Three of four cars favor the left lane');
  const center=(main.width-1)/4;
  assert(start.every(car=>Math.abs(Math.abs(car.z-z)-center)<.001),
    'Cars drive in the marked lane centers');
  const lead=(vehicles,inLeft)=>Math.max(...vehicles.filter(v=>left(v)===inLeft).map(v=>dir*v.x));
  for(let i=0;i<24;i++)run(x,z+15,.1);
  const end=cars();
  assert(lead(end,false)-lead(start,false)>lead(end,true)-lead(start,true)+5,
    'The clear right lane travels faster than the clear left lane');

  const plain=new Scene(),local={...main,oneway:false,lanes:3,width:11.35};
  addTraffic(plain,[local])(x,z+15);
  for(const fleet of plain.children.filter(f=>f.isInstancedMesh&&f.name)){
    for(let i=0;i<fleet.count;i++){
      fleet.getMatrixAt(i,m);p.setFromMatrixPosition(m);
      assert(Math.abs(p.z-z)>2.5,'The two-way road still avoids the center turn lane');
    }
  }
}
console.log('Checked Bardstown and bypass left-lane density, speeds, both directions and turn-lane exclusion.');
