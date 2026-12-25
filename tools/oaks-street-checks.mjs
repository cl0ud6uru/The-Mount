import assert from 'node:assert/strict'
import {oaksStreets} from '../business/oaks/streets.js'
import {islands,paintTurnarounds} from '../business/oaks/islands.js'
import {oaksLots} from '../business/oaks/index.js'
import {oaksMail,oldOaksMail} from '../business/oaks/mail.js'
import {grounds} from '../business/village/paths.js'
import {siteFor,siteFrame} from '../business/index.js'
import {rectangle,shift} from '../business/kit.js'
import {surface} from '../pavement.js'
import {furniture} from '../scenery.js'
import details from '../data/details.json' with {type:'json'}

const mid=([x,z],[u,v])=>[(x+u)/2,(z+v)/2]
const distance=([x,z],[u,v])=>Math.hypot(x-u,z-v)
const cross=([x,z],[u,v],[a,b])=>(u-x)*(b-z)-(v-z)*(a-x)
const local=(frame,points)=>points.map(([x,z])=>{
  const q=shift(frame,x,z)
  return [q.x,q.z]
})

// Test entire flared aprons against the emitted faces. The centerline
// can pass a dropped curb while a corner still clips a raised return.
function outside(p,q){
  const sign=Math.sign(cross(...p))
  return p.some((b,i)=>q.every(v=>sign*cross(p.at(i-1),b,v)<-1e-8))
}
function streetGrid(){
  const cells=new Map()
  function visit(p,fn){
    const xs=p.map(q=>q[0]/16),zs=p.map(q=>q[1]/16)
    const x=Math.floor(Math.min(...xs)),u=Math.max(...xs),z=Math.floor(Math.min(...zs)),v=Math.max(...zs)
    for(let i=x;i<=u;i++)for(let j=z;j<=v;j++)fn(i*1000+j)
  }
  function add(p,kind){
    visit(p,id=>{
      if(!cells.has(id))cells.set(id,[])
      cells.get(id).push({p,kind})
    })
  }
  function overlaps(q,kind){
    let hit=false
    visit(q,id=>{
      if(hit)return
      for(const f of cells.get(id)??[]){
        if(f.kind===kind&&!outside(f.p,q)&&(q.length===1||!outside(q,f.p))){hit=true;break}
      }
    })
    return hit
  }
  return {add,overlaps}
}

export function checkOaksStreets(index,roads){
  const {add,overlaps}=streetGrid(),seams=new Map(),raisedEnds=new Map()
  let walk=0,curb=0,ramps=0,drives=0,services=0,parking=0
  function join(ends,a,b){
    const key=[...a,...b].map(n=>n.toFixed(4)).join()
    if(!ends.delete(key))ends.set(key,mid(a,b))
  }
  oaksStreets(roads,()=>{},(a,b,c,d,y)=>{
    // Inside a bend the small infill has just the first triangle.
    assert(cross(a,b,c)<0&&(c===d||cross(a,c,d)<0),'Folded Twelve Oaks paving near '+a)
    const p=[a,b,c,d]
    if(y===.002)add(p,'gutter')
    if(Array.isArray(y)){
      add(p,'lip')
      if(Math.min(...y)>.003){
        curb+=distance(a,b)
        if(y[0]>.01)join(raisedEnds,a,d)
        if(y[1]>.01)join(raisedEnds,b,c)
        if(y[0]!==y[1])ramps++
      }
    }
    if(y!==.004)return
    add(p,'walk')
    join(seams,a,d)
    join(seams,b,c)
    const start=mid(a,d),end=mid(b,c),len=distance(start,end),n=Math.ceil(len*5)
    assert(len>0&&distance(a,d)>1.19&&distance(b,c)>1.19,'Narrow sidewalk near '+a)
    walk+=len
    // A 60 cm radius covers both sides of the slab, including lamp
    // bases and other solid posts that a centered player would miss.
    for(let j=0;j<=n;j++){
      const x=start[0]+(end[0]-start[0])*j/n,z=start[1]+(end[1]-start[1])*j/n
      if(index.hit(x,z,.6))assert.fail('Obstructed Twelve Oaks sidewalk near '+[x,z])
    }
  },oaksLots)
  assert(walk>13400&&curb>12000&&ramps>540,'Missing sidewalks, raised curbs or driveway ramps')
  // Between the entry paving and Walter Road every open curb end
  // should taper to grade. A full-height end leaves a step at a cut.
  for(const [x,z] of raisedEnds.values())assert(x<925||x>2135,'Abrupt curb end near '+[x,z])

  // The only open ends belong to the existing stone arches, the two
  // wooded gaps and the eastern boundary beyond the last Walter drive.
  function endpoint(point,tolerance){
    const match=[...seams].find(([,p])=>distance(p,point)<tolerance)
    assert(match,'Missing sidewalk end at '+point)
    seams.delete(match[0])
  }
  const gate=siteFor({x:921.66,z:-32.61})
  gate.plan({patch(){},area(){},tree(){},walk(x,z,w,d,a){
    const end=shift(shift(siteFrame(gate),x,z,a),0,-d/2)
    endpoint([end.x,end.z],.35)
  }})
  for(const p of [[1989,-149],[1996,-158],[1696,379],[1726,396]])endpoint(p,2)
  for(const p of [[2142,-99],[2140,-85]])endpoint(p,3)
  assert.equal(seams.size,0,'Unexpected sidewalk break near '+[...seams.values()][0])

  function entrance(p,label){
    assert(!overlaps(p,'lip'),'Raised curb across '+label)
    return overlaps(p,'gutter')
  }
  for(const h of oaksLots)for(const drive of [h.drive,h.drive2])if(drive){
    let mouth=false
    grounds({tree(){},patch(points){
      const p=local(h,points)
      add(p,'drive')
      if(entrance(p,'driveway at '+[h.x,h.z]))mouth=true
    }},{drive,paving:h.paving})
    if(mouth)drives++
  }
  for(const {type,p,width} of roads)if(type==='service'){
    let mouth=false
    for(let i=1;i<p.length;i++){
      const [x,z]=p[i-1],[u,v]=p[i],len=distance(p[i-1],p[i])
      if(!len)continue
      const frame={x:(x+u)/2,z:(z+v)/2,angle:Math.atan2(u-x,v-z)}
      if(entrance(rectangle(frame,0,0,width,len),'service lane near '+[x,z]))mouth=true
    }
    if(mouth)services++
  }
  for(const pos of [{x:1293,z:246},{x:1808.6,z:9.49}]){
    const site=siteFor(pos),frame=siteFrame(site)
    site.plan({tree(){},walk(){},patch(points,y){
      if(y!==.009&&y!==-.005)return
      if(entrance(local(frame,points),'parking access at '+[pos.x,pos.z]))parking++
    },area(x,z,w,d,a,color,finish){
      if(finish!==surface.paint||pos.x!==1808.6)return
      const stripe=rectangle(frame,x,z,w,d,a)
      assert(!overlaps(stripe,'walk'),'Clubhouse stall crosses the public walk near '+stripe[0])
    }})
  }
  assert(drives>=262&&services>=14&&parking===3,'Missing curb cuts for drives, service lanes or parking')

  // Check the verge fixtures against the full width of the concrete.
  // Decorative mailboxes are absent from the world collision index.
  const boxes=details.boxes.filter(([x,z])=>!oldOaksMail.has(x+','+z))
  function fixture(label,[x,z,angle],w,d){
    const p=rectangle({x,z,angle},0,0,w,d)
    for(const kind of ['walk','drive','gutter'])
      assert(!overlaps(p,kind),label+' in Twelve Oaks '+kind+' at '+[x,z])
  }
  for(const box of [...boxes,...oaksMail])fixture('Mailbox',box,box[4]===2?.92:.3,.7)
  for(const lamp of furniture.lamps)fixture('Lamp',lamp,.28,.28)

  // Walk and gutter coverage around every return, including the two
  // surveyed loops. A forest gap interrupts the walk but leaves the rim.
  paintTurnarounds(()=>{},(a,b,c,d,y)=>{
    if(y===.001||y===.079)add([a,b,c],y===.001?'paving':'bed')
  },surface)
  for(const {name,center:[x,z]} of islands){
    let gutter=0,slabs=0
    for(let j=0;j<36;j++){
      const a=j*Math.PI/18,at=r=>[[x+r*Math.cos(a),z+r*Math.sin(a)]]
      assert(overlaps(at(10.8),'paving')&&overlaps(at(1),'bed'),'Unfinished turnaround on '+name)
      if(overlaps(at(11.2),'gutter'))gutter++
      if(overlaps(at(14.78),'walk'))slabs++
    }
    const minimum=name==='Oak Leaf Court'?9:name==='Oak Hill Court'?24:28
    assert(gutter>=30&&slabs>=minimum,'Incomplete curb or walk around '+name)
  }
  for(const [x,z,kind] of [[1448.67,358.17,'bed'],[1457,359,'paving'],
    [1459.63,359,'gutter'],[1463,360,'walk'],[1453.64,366.96,'paving']])
    assert(overlaps([[x,z]],kind),'Missing Cedar Point fork '+kind)
  console.log('Twelve Oaks streets,',(walk/1000).toFixed(2),'km of sidewalks,',drives,'driveway crossings,',
    services,'service lanes and',parking,'parking approaches')
}
