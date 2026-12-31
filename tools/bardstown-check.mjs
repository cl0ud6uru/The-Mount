import assert from 'node:assert/strict'
import {Scene,Group} from 'three'
import {roads} from '../town.js'
import {laneBias} from '../bardstown.js'
import {addTraffic,makeNetwork,locate} from '../traffic.js'
import {carDiscsClear} from '../vehicleContact.js'
import {dunkinPoliceParking} from '../policeSites.js'
import parking from '../data/parking.json' with {type:'json'}
import {northBardstown} from '../business/bardstown/index.js'
import {siteFrame,siteFor} from '../business/index.js'
import {shift,rectangle} from '../business/kit.js'
import {streetLawns} from '../business/grounds.js'
import {lawnMask} from '../business/bardstown/lawns.js'

// The two directed edges must describe the same pose as a vehicle crosses
// a node. Test the painted lanes at Old Mill, West Street and Evans Lane.
{
  const {vertices}=makeNetwork(roads)
  const edges=[...vertices.values()].flatMap(v=>v.exits)
  for(const [key,count] of [['293.85,205.48',8],['188,153.53',8],['14.48,69.38',4]]){
    const crossing=vertices.get(key)
    let checked=0
    for(const a of edges.filter(e=>e.b===crossing))for(const b of crossing.exits){
      if(a.road.name===b.road.name||Math.abs(a.dx*b.dz-a.dz*b.dx)<=.8)continue
      function pose(d){
        const v=d<0?{edge:a,next:b,dist:a.len+d}:{prev:a,edge:b,dist:d}
        locate(v)
        return v
      }
      for(const d of [-7,0,7]){
        const p=pose(d-.0001),q=pose(d+.0001)
        assert(Math.hypot(p.x-q.x,p.z-q.z)<.001,'Traffic jumped at '+key)
        assert(p.dx*q.dx+p.dz*q.dz>.999,'Traffic heading snapped at '+key)
      }
      checked++
    }
    assert.equal(checked,count)
  }
}

// The original survey point identifies the building even when the walls
// move. The player map, on the other hand, must show the revised walls.
export function checkBardstown(index,town,models){
  checkBend(index)
  checkBypass(index)
  checkLandis(index)
  checkFairlane(index)
  checkLawns()
  const sites=new Map(northBardstown.map(s=>[s.ref,s]))
  assert.equal(sites.size,northBardstown.length,'Duplicate North Bardstown reference')
  assert.equal(northBardstown.filter(s=>s.revision).length,305)
  assert.equal(northBardstown.filter(s=>s.newFootprint).length,12)
  const display=['001','003'].flatMap(id=>sites.get(id).revision.outlines)
  assert.equal(display.length,88,'Missing display sheds on the map')
  const visible=new Map(models.map(b=>[b.p,b]))
  for(const [id,s] of sites){
    const b=town.find(b=>b.x===s.x&&b.z===s.z)
    assert(b&&siteFor(b)===s,'Lost North Bardstown site '+id)
    const map=visible.get(b.p)
    if(s.cleared){
      assert(!map&&!index.hit(b.x,b.z,.31),'Old footprint on open site '+id)
      continue
    }
    assert(map,'Missing North Bardstown map outline '+id)
    if(map.outlines)for(const ring of map.outlines){
      assert.equal(ring.length,4)
      for(const [x,z] of ring)assert(Math.hypot(x-s.x,z-s.z)<100,'Misplaced roof at '+id)
    }
    for(const [key,value] of Object.entries(s.revision||{}))
      assert.equal(map[key],value,'Mismatched '+key+' at '+id)
    if(s.outline){
      const expected=rectangle(map,0,0,map.w,map.d)
      map.p.forEach(([x,z],i)=>assert(Math.hypot(x-expected[i][0],z-expected[i][1])<.001,
        'Map outline offset from walls at '+id))
    }
    if(!s.open)assert(index.hit(map.x,map.z,.15),'Missing wall collision at '+id)
    if(id==='137'||id==='151a')checkFuelSigns(s,siteFrame(s,b))
  }
  // Two pairs of survey centers have identical X values. Neither of the
  // homes in The Village should pick up its namesake's new architecture.
  for(const [id,z] of [['100',-1013.2],['133',-940.47]]){
    const other=town.find(b=>b.x===sites.get(id).x&&b.z===z)
    assert(other&&siteFor(other)&&siteFor(other)!==sites.get(id),'Wrong Village house for '+id)
  }
  const occupied=(id,u,v)=>{
    const {x,z}=shift(siteFrame(sites.get(id)),u,v)
    return !!index.hit(x,z,.15)
  }
  for(const [x,z] of [[.66,.84],[3.74,1.28],[-6,.78]])
    assert(occupied('011',x,z),'Missing portable office steps or platform')
  for(const z of [-5.78,-1.84,1.57,4.71])assert(occupied('012',-8,z),'Missing delivery truck')
  for(let i=0;i<5;i++)assert(occupied('012',0,10.05+i*4.12),'Missing storage tank')
  assert(!occupied('012',-14,2),'Blocked truck apron')
  assert(occupied('017a',0,4.4)&&!occupied('017a',0,5.37),'Storage office sidewalk')
  assert(!occupied('023',0,0)&&occupied('023',-3.99,-1.93),'Carport opening and posts')
  assert(occupied('035',9.22,-9.84)&&occupied('036',-12.611,-6.386),'Landis garden sheds')
  assert(occupied('042',-8.66,0)&&!occupied('042',0,-2.74),'Sheltered memorial approach')
  assert(occupied('043',-.64,10.54)&&!occupied('043',-.64,15.8),'Memorial stepping stones')
  assert(!occupied('089',0,0)&&occupied('089',11.38,-7.4),'Offset garage walls')
  assert(!occupied('367',.372,12.692)&&occupied('367',2.921,12.692),'Hilltop shelter walls and lane')
  assert(occupied('371',.156,-4.661)&&!occupied('371',.156,-1.13),'Rear of the metal bay')
  assert(occupied('372',-6.304,5.967)&&!occupied('372',8.41,-.298),'Flatlick workshop apron')
  assert(occupied('373',2.111,-11.87)&&!occupied('373',2.111,-17.96),'Supply yard bins and drive')
  assert(occupied('374',0,0)&&!occupied('374',0,7.147),'Pool building and deck')
  assert(occupied('375',52,10)&&!occupied('375',27.916,26),'School wing and covered walk')
  assert(!occupied('375',-23,19)&&!occupied('375',-33,-7),'School courtyards')
  console.log('North Bardstown Road, '+sites.size+' site plans from the bypass to KY 44.')
}

// Both sides of the price board must clear the pole and sign cabinet.
// Check the centerline at three heights, including the low Sunoco panel.
function checkFuelSigns(site,b){
  let frame=b
  const boxes=[],panels=[]
  site.draw({
    place(p){frame=p},
    face(){},
    box(x,y,z,w,h,d){boxes.push({p:shift(frame,x,z),y,w,h,d})},
    sign(x,y,z,w,h){
      if(h>1)panels.push({p:shift(frame,x,z),y,h})
    }
  },b,false)
  assert.equal(panels.length,site.ref==='137'?4:2,'Missing price board faces at '+site.ref)
  for(const panel of panels)for(const {p,y,w,h,d} of boxes){
    const dx=panel.p.x-p.x,dz=panel.p.z-p.z,c=Math.cos(p.angle),s=Math.sin(p.angle)
    if(Math.abs(dx*c-dz*s)>w/2||Math.abs(dx*s+dz*c)>d/2+.002)continue
    for(const fraction of [-.43,0,.43]){
      const level=panel.y+fraction*panel.h
      assert(level<y||level>y+h,'Obstructed price board at '+site.ref)
    }
  }
}

// Measure the fleet's rendered positions without exposing simulator state.
function closestPair(groups,x,z,within){
  let gap=Infinity
  const cars=[]
  for(const group of groups)for(let k=0;k<group.count;k++){
    const m=group.instanceMatrix.array,u=m[k*16+12]-x,v=m[k*16+14]-z
    if(!within(u,v))continue
    for(const [a,b] of cars)gap=Math.min(gap,Math.hypot(a-u,b-v))
    cars.push([u,v])
  }
  return gap
}
// With a long physics step the leading car may have advanced over a
// metre before the follower decides how close it is safe to drive.
{
  const road={p:[[450,1000],[1550,1000]],type:'primary',lanes:1,oneway:true,width:8,name:'Highway'}
  const scene=new Scene(),traffic=addTraffic(scene,[road])
  const groups=['Sedans','SUVs','Pickups'].map(name=>scene.getObjectByName(name))
  const inside=x=>Math.abs(x)<=160
  traffic(1000,1015,0,0)
  let gap=Infinity
  for(let i=0;i<360;i++){
    traffic(1000,1015,.1,0)
    gap=Math.min(gap,closestPair(groups,1000,1000,inside))
  }
  assert(gap>5&&gap<7,'Expected a clear following gap on the one-way road')
}

// A sharp right from a two-lane highway into a residential street, like
// the turn at Meadowview. The follower must leave space for the rear
// corner of the lead car as it crosses the end of the approach.
{
  const main={p:[[790,1000],[1000,1000]],type:'primary',lanes:2,width:8,name:'Highway'}
  const side={p:[[1000,1000],[1000,1500]],type:'residential',lanes:2,width:6,name:'Side street'}
  const scene=new Scene(),traffic=addTraffic(scene,[main,side])
  const groups=['Sedans','SUVs','Pickups'].map(name=>scene.getObjectByName(name))
  const inside=(u,v)=>u>=-15&&u<=4&&v>=0&&v<=8
  traffic(970,1009,0,0)
  let closest=Infinity
  for(let i=0;i<36*30;i++){
    traffic(970,1009,1/30,0)
    closest=Math.min(closest,closestPair(groups,1000,1000,inside))
  }
  assert(closest>5.3&&closest<8,'Expected two vehicles with a safe gap on the right turn')
}

// The two arrival histories produce a pair following the same turn and a
// crossing with a pickup already travelling on North Bardstown Road.
function checkLawns(){
  assert(streetLawns.length>0)
  const {lawnLots,lawnBounds}=lawnMask(streetLawns)
  const {width,height,data}=lawnLots.value.image
  const [x,z,w,d]=lawnBounds.value.toArray()
  const at=(u,v)=>data[Math.floor((u-x)*width/w)+width*Math.floor((v-z)*height/d)]
  for(const corners of streetLawns){
    assert.equal(corners.length,4)
    const [u,v]=corners.reduce(([x,z],[a,b])=>[x+a/4,z+b/4],[0,0])
    assert.equal(at(u,v),255,'Missing lawn at '+[u,v])
  }
  for(let col=0;col<width;col++){
    assert.equal(data[col],0)
    assert.equal(data[(height-1)*width+col],0)
  }
  for(let i=0;i<data.length;i+=width){
    assert.equal(data[i],0)
    assert.equal(data[i+width-1],0)
  }
  lawnLots.value.dispose()
}

function checkFairlane(index){
  const h=index.nearest(-231,-301,true),a=Math.atan2(h.dx,h.dz)
  const b=laneBias(h.r,h.x,h.z,-h.dx),x=h.x+h.dz*b,z=h.z-h.dx*b
  // This arrival brings a turning vehicle and through traffic together
  // at the edge of the junction. Exercise two different frame rates.
  for(const hz of [10,30]){
    const scene=new Scene()
    let seed=29,gap=Infinity
    const traffic=addTraffic(scene,roads,parking,{
      makePoliceCruiser:()=>new Group(),policeParking:dunkinPoliceParking,
      policeRandom:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    })
    const groups=['Sedans','SUVs','Pickups'].map(name=>scene.getObjectByName(name))
    const inside=(u,v)=>u*u+v*v<=15*15
    traffic(166.58,140.38,0,1.119-Math.PI)
    traffic.arrive({x,z,a})
    for(let i=1;i<=38*hz;i++){
      traffic(x,z,1/hz,a)
      assert(carDiscsClear(x,z,a,traffic.hit),'A turning vehicle hit the player')
      gap=Math.min(gap,closestPair(groups,-213.46,-258.65,inside))
    }
    assert(gap>5.2&&gap<8,'Expected a clear Fairlane approach at '+hz+' Hz')
  }
  for(const fromTown of [true,false]){
    const scene=new Scene(),traffic=addTraffic(scene,roads,[])
    const trucks=scene.getObjectByName('Pickups')
    if(fromTown)traffic(166.58,140.38,0,1.119-Math.PI)
    traffic.arrive({x,z,a})
    let closest=Infinity
    for(let frame=0;frame<46*30;frame++){
      traffic(x,z,1/30,a)
      assert(carDiscsClear(x,z,a,traffic.hit),'Fairlane traffic crossed the player')
      const m=trucks.instanceMatrix.array,turn=[]
      for(let i=0;i<trucks.count;i++){
        const u=m[16*i+12]+213.46,v=m[16*i+14]+258.65
        if(u<1||u>13||v< -7||v>-.5||m[16*i+8]<.35)continue
        for(const [p,q] of turn)closest=Math.min(closest,Math.hypot(u-p,v-q))
        turn.push([u,v])
      }
    }
    assert(closest>5&&closest<8,'Expected a clear Fairlane '+(fromTown?'following gap':'merge'))
  }
  // Three seconds at spawn puts a sedan beside a late right turn. In
  // the opposite lane a fast cruiser reaches the pickup turning left.
  for(const patrol of [false,true]){
    const scene=new Scene(),groups=[],dir=patrol?1:-1
    const offset=dir*laneBias(h.r,h.x,h.z,dir*h.dx)
    const x=h.x-h.dz*offset,z=h.z+h.dx*offset,a=Math.atan2(-dir*h.dx,-dir*h.dz)
    let seed=9,closest=Infinity
    const traffic=addTraffic(scene,roads,parking,patrol?{
      makePoliceCruiser(){const car=new Group();groups.push(car);return car},
      policeRandom:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    }:{})
    const models=(patrol?['Pickups']:['SUVs','Sedans']).map(name=>scene.getObjectByName(name))
    traffic(166.58,140.38,0,1.119-Math.PI)
    if(!patrol)for(let i=0;i<30;i++)traffic(166.58,140.38,.1,1.119-Math.PI)
    traffic.arrive({x,z,a})
    for(let frame=0;frame<300;frame++){
      traffic(x,z,patrol?1/30:.1,a)
      assert(carDiscsClear(x,z,a,traffic.hit),'Fairlane traffic crossed the player')
      const near=groups.filter(g=>g.visible).map(g=>[g.position.x,g.position.z])
      for(const model of models)for(let i=0;i<model.count;i++){
        const m=model.instanceMatrix.array,u=m[16*i+12],v=m[16*i+14]
        if(Math.hypot(u+213.46,v+258.65)>9)continue
        for(const [p,q] of near)closest=Math.min(closest,Math.hypot(u-p,v-q))
        near.push([u,v])
      }
    }
    assert(closest>4.8&&closest<7,'Expected a clear Fairlane '+(patrol?'patrol crossing':'late merge'))
  }
}

// Roll a metre beyond the recovery position. A car turning out of
// Landis Lane can straighten its wheels before it reaches the bumper.
function checkLandis(index){
  const h=index.nearest(-627.6793,-1443.0233,true),a=Math.atan2(h.dx,h.dz)
  const bias=laneBias(h.r,h.x,h.z,-h.dx)
  let x=h.x+h.dz*bias,z=h.z-h.dx*bias,seed=1
  const traffic=addTraffic(new Scene(),roads,parking,{
    makePoliceCruiser:()=>new Group(),policeParking:dunkinPoliceParking,
    policeRandom:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  })
  traffic(166.58,140.38,0,1.119-Math.PI)
  traffic.arrive({x,z,a})
  for(let i=1;i<=20*30;i++){
    if(i<=30){x-=h.dx/30;z-=h.dz/30}
    traffic(x,z,1/30,a)
    assert(carDiscsClear(x,z,a,traffic.hit),'Landis turn crossed a stopped car at frame '+i)
  }
}

// The bypass bend hides a stopped player and a queue from a straight
// line of sight. Watch the actual cruisers, then clear the lane.
function checkBend(index){
  const h=index.nearest(-501.16,-2390.2,true),a=Math.atan2(h.dx,h.dz)
  const bias=laneBias(h.r,h.x,h.z,-h.dx),x=h.x+h.dz*bias,z=h.z-h.dx*bias
  for(const [roll,advance,minimum] of [[2,1,5.5],[4,0,16]]){
    let seed=roll,nearest=Infinity,passed=false
    const groups=[]
    const traffic=addTraffic(new Scene(),roads,[],{
      makePoliceCruiser(){const g=new Group();groups.push(g);return g},
      policeRandom:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    })
    traffic(166.58,140.38,0,1.119-Math.PI)
    traffic.arrive({x,z,a})
    for(let i=1;i<=31*30;i++){
      const d=Math.min(advance,i/30),px=x-h.dx*d,pz=z-h.dz*d
      if(i<25*30){
        traffic(px,pz,1/30,a)
        assert(carDiscsClear(px,pz,a,traffic.hit),'Patrol crossed the stopped driver')
      }else traffic(px+h.dz*10,pz-h.dx*10,1/30,a)
      for(const g of groups)if(g.visible){
        const u=g.position.x-px,v=g.position.z-pz,behind=u*h.dx+v*h.dz
        if(Math.abs(v*h.dx-u*h.dz)>2.04)continue
        if(i<25*30&&behind>0)nearest=Math.min(nearest,behind)
        if(i>=25*30&&Math.abs(behind)<1)passed=true
      }
    }
    assert(nearest>=minimum&&nearest<minimum+6,'Patrol failed to brake for the bypass queue')
    assert(passed,'Patrol failed to resume after the bypass lane cleared')
  }
}

// Observe actual fleet positions. Two successive arrivals on the approach
// bring an ordinary pair of sedans around the bend without a long wait.
function checkBypass(index){
  for(const bend of [false,true]){
    const scene=new Scene(),traffic=addTraffic(scene,roads,[])
    const models=['Sedans','SUVs','Pickups'].map(name=>scene.getObjectByName(name))
    function arrive(u,v,dir=1){
      const h=index.nearest(u,v,true),b=dir*laneBias(h.r,h.x,h.z,dir*h.dx)
      const pose={x:h.x-h.dz*b,z:h.z+h.dx*b,a:Math.atan2(-dir*h.dx,-dir*h.dz)}
      traffic.arrive(pose)
      return pose
    }
    if(bend){arrive(-569.4,-2200);arrive(-543.1,-2310)}
    else traffic(166.58,140.38,0,1.119-Math.PI)
    const {x,z,a}=bend?arrive(-501.16,-2390.2):arrive(-368.5,-2452.13,-1)
    const [cx,cz]=bend?[x,z]:[-359.9,-2454.2]
    let closest=Infinity
    for(let frame=0;frame<(bend?12:6)*30;frame++){
      traffic(x,z,1/30,a)
      assert(carDiscsClear(x,z,a,traffic.hit),'Bypass traffic crossed the player')
      const nearby=[]
      for(const model of models)for(let i=0;i<model.count;i++){
        const m=model.instanceMatrix.array,u=m[16*i+12]-cx,v=m[16*i+14]-cz
        if(u*u+v*v>15**2)continue
        for(const [p,q] of nearby)closest=Math.min(closest,Math.hypot(u-p,v-q))
        nearby.push([u,v])
      }
    }
    assert(closest>4.5&&closest<8,'Expected a close, clear pair at the bypass '+(bend?'bend':'merge'))
  }
}
