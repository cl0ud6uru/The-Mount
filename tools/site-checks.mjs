import assert from 'node:assert/strict'
import {sites,siteFor,siteFrame} from '../business/index.js'
import {localParking} from '../business/grounds.js'
import {vacant} from '../business/occupancy.js'
import {shift} from '../business/kit.js'
import spaces from '../data/parking.json' with {type:'json'}

// Local lane centerlines through the sites. Check the nose, middle and tail
// of the same vehicle used for fast travel, including parked vehicles.
const paths=[
  [-1626.05,[[-33,65],[-32,25],[-31,-31]]],
  [-1253.97,[[46,12],[31,-5],[13,-25],[10,-26],[-19,-25],[-28,-18],[-31,-8],[-31,5],[-35,10],[-44,16]]],
  [1681.78,[[44,0],[44,8],[23,8],[23,-33],[44,-33],[44,-19],[114,-19]]],
  [-2164.8,[[181,42],[149,27],[42,28],[42,-20],[38,-24],[0,-25],[-32,-25],[-37,-19],[-37,17],[-27,28],[0,28]]],
  [-314.38,[[12,71],[13,40],[-36,37]]],
  [-147.84,[[-14,23],[-13,8],[-14,-39],[-12,-46],[-6,-48],[11,-48],[13,-20],[16,6]]],
  [-307.54,[[-20,58],[-16,34],[52,34],[54,-66],[0,-65],[0,-50],[8,-37],[9,-32],[6,-24],[5,-22],[-5,-22],[-8,-26],[-11,-33],[-7,-40],[-4,-46],[-1,-65]]],
  ...[-4.32,-8.11,-11.905].map(x=>[406.61,[[x,-17],[x,20]]]),
  ...[-10.04,-14.18,-18.32].map(z=>[699.13,[[-13,z],[14,z]]]),
  ...[-9.082,-13.065,-17.046].map(z=>[529.81,[[-15,z],[15,z]]]),
  ...[-7.135,-10.79].map(x=>[-18.88,[[x,-13],[x,13]]]),
  [459.68,[[0,43],[0,32],[0,20]]],
  [459.68,[[12.4,42],[12.4,8]]],
  [129.87,[[22,35],[22,-35],[18,-41],[-4,-41],[-32,-39],[-38,-37],[-37,-20],[-33,16],[-28,34]]],
  [234.68,[[-38,25],[-27,25],[-23.5,21],[-23.5,-13],[-21,-16],[-15,-17]]],
  [-335.15,[[35,101],[35,61],[35,39],[35,23]]],
  [-335.15,[[35,60],[32,55],[18,55],[7,53],[-5,49],[-14,41],[-35,42]]],
  ...[-15.91,-11.66,-7.435].map(x=>[378.79,[[x,-18],[x,17]]]),
  ...[-4.18,-8.23,-12.18].map(z=>[459.85,[[-19,z],[15,z]]]),
  [-478.87,[[18,48],[18,30],[15,26],[-9,25],[-41,21]]],
  [518.63,[[2,59],[2,40],[1,30],[0,28]]],
  [-1797.54,[[-42,65],[-30,37],[-24,33],[13,32]]],
  [490.17,[[-19,30],[-14,20],[-5,16],[25,18],[37,13],[42,6],[42,0],[36,-8],[30,-8],[15,-8],[1,-8],[-13,-8],[-18,-5],[-20,3],[-18,10],[-14,20]]],
  [577.12,[[-45,-30],[-24,-30],[-24,-14],[-25,-2],[-25,11],[-20,16],[25,17],[29,11],[29,-10],[26,-14],[-24,-14]]],
  [641.49,[[-16,-29],[-16,6]]],[641.49,[[-20,-27],[-20,5]]],
  [632.14,[[17,-25],[1,-25],[-5,-17],[-8.6,-10],[-8.6,10],[-5,17],[-2,21],[16,22]]]
]
export function checkSites(index,town){
  const mapped=site=>town.find(b=>b.x===site.x&&b.z===site.z)
  const seen=new Set()
  for(const site of sites){
    const b=mapped(site)
    assert(b,'Missing site footprint '+site.x)
    assert(!seen.has(b),'Duplicate site '+site.x)
    seen.add(b)
    // Stream both layers without a browser. An invalid transform in even a
    // distant tile can otherwise surface only when the player drives there.
    const valid=(...v)=>assert(v.every(Number.isFinite),'Invalid geometry at '+b.x)
    const probe={
      place(o){valid(o.x,o.z,o.angle)},
      face(a,c,d,e){valid(...a,...c,...d,...(e||[]))},
      box(x,y,z,w,h,d){valid(x,y,z,w,h,d);assert(w>0&&h>0&&d>0,'Invalid box at '+b.x)},
      sign(x,y,z,w,h,style){
        valid(x,y,z,w,h)
        assert(w>0&&h>0&&(typeof style==='function'||style?.text),'Invalid lettering at '+b.x)
      }
    }
    for(const near of [false,true])site.draw(probe,siteFrame(site,b),near)
    if(site.plan)assert.equal(b.angle,site.angle,'Rotated lot '+site.x)
  }
  const stalls=[...localParking,...spaces.filter(p=>!vacant(...p))]
  function clear(x,z,a,ignore=-1){
    for(const l of [0,-1.43,1.43]){
      const u=x+l*Math.sin(a),v=z+l*Math.cos(a)
      if(index.hit(u,v,.92))return false
      for(let i=0;i<stalls.length;i++){
        const [r,s,theta]=stalls[i]
        if(ignore===i||Math.abs(u-r)>4||Math.abs(v-s)>4)continue
        const dx=(u-r)*Math.cos(theta)-(v-s)*Math.sin(theta)
        const dz=(u-r)*Math.sin(theta)+(v-s)*Math.cos(theta)
        if(Math.hypot(Math.max(0,Math.abs(dx)-.948),Math.max(0,Math.abs(dz)-2.37))<.92)return false
      }
    }
    return true
  }
  for(const [i,[x,z,a]] of localParking.entries()){
    assert([x,z,a].every(Number.isFinite))
    assert(clear(x,z,a,i),'Obstructed parking bay '+[x,z])
    const road=index.nearest(x,z,true)
    assert(!road||road.d>=road.r.width/2+2.2,'Parked in road '+[x,z])
  }
  for(const [key,path] of paths){
    const footprint=town.find(b=>b.x===key)
    const b=siteFrame(siteFor(footprint),footprint)
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[u,v]=path[i],a=Math.atan2(u-x,v-z)
      const n=Math.ceil(Math.hypot(x-u,z-v)*4)
      for(let j=0;j<=n;j++){
        const p=shift(b,x+(u-x)*j/n,z+(v-z)*j/n)
        assert(clear(p.x,p.z,b.angle+a),'Blocked '+b.name+' drive at '+[p.x,p.z])
      }
    }
  }
  for(const [id,points] of [
    [215.42,[[17.87,.49],[19.46,.49],[22.21,.49],[23.1,-.643]]],
    [-185.91,[[-18.25,26.61],[-1.164,26.61],[9.411,26.64],[20.114,26.64]]]
  ]){
    const b=town.find(o=>o.x===id)
    for(const [x,z] of points){
      const p=shift(b,x,z)
      assert(!index.hit(p.x,p.z,.31),'Blocked covered walk '+[id,x,z])
    }
  }
  console.log('Checked',sites.length,'site plans,',localParking.length,'new occupied spaces and',paths.length,'drive-through and parking paths.')
}
