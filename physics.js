import {churchColliders} from './business/bardstown/baptist.js'
import {siteColliders} from './business/index.js'
import {addPizzeriaColliders,addSissyNeighborColliders} from './sissyNeighbors.js'
import {addSissyColliders} from './sissys.js'
import {addLocalColliders} from './local.js'
import {addPumpColliders} from './northBlock.js'
import {addDowntownColliders} from './downtown.js'
import {furniture as props} from './scenery.js'
import details from './data/details.json' with {type:'json'}
import {water} from './water.js'
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
export const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
const cell=x=>Math.floor(x/44),key=(x,z)=>x*1000+z
const sq=n=>n*n

export function worldIndex(roads,buildings,trees){
  const colliders=new Map(),streets=new Map(),all=[]
  function store(index,minX,minZ,maxX,maxZ,obj){
    for(let i=cell(minX);i<=cell(maxX);i++)for(let j=cell(minZ);j<=cell(maxZ);j++){
      const id=key(i,j)
      if(!index.has(id))index.set(id,[])
      index.get(id).push(obj)
    }
  }
  function polygon(p,water=false){
    const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
    store(colliders,Math.min(...xs)-2,Math.min(...zs)-2,Math.max(...xs)+2,Math.max(...zs)+2,{p,water})
  }
  function circle(x,z,r){
    store(colliders,x-r-2,z-r-2,x+r+2,z+r+2,{x,z,r})
  }
  for(const b of buildings){
    if(siteColliders(b,circle,polygon)||addPumpColliders(b,circle)||
       addSissyColliders(b,polygon)||addPizzeriaColliders(b,polygon))continue
    if(b.type!=='roof')polygon(b.p)
    if(b.x===24.6&&b.z===19.9)churchColliders(b,circle,polygon)
  }
  for(const ring of water)polygon(ring,true)
  for(const list of [props.poles,props.lamps,props.stops,props.limits,details.hydrants])
    for(const [x,z] of list)circle(x,z,.14)
  for(const [,,,x,z] of props.lights)circle(x,z,.21)
  for(const [,,,path] of details.fences){
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[u,v]=path[i]
      const a=Math.atan2(u-x,v-z),dx=Math.cos(a)*.07,dz=-Math.sin(a)*.07
      polygon([[x-dx,z-dz],[u-dx,v-dz],[u+dx,v+dz],[x+dx,z+dz]])
    }
  }
  for(const [x,z,h,kind] of trees)if(kind!==2&&h>4)circle(x,z,.22)
  // First Baptist entrance stairs project beyond the front wall.
  polygon([[-30.35,34.95],[-14.19,43.74],[-11.76,39.28],[-27.93,30.49]])
  // First Baptist's brick sign beside the public walk.
  polygon([[-2.82,45.36],[1.55,47.74],[1.18,48.42],[-3.19,46.05]])
  circle(118.84,97.5,3.6);circle(-2243.05,1760.75,8)
  circle(2589.62,-513.8,1.7)
  for(let i=0;i<8;i++)circle(2589.62+10.5*Math.sin(i*Math.PI/4),-513.8+10.5*Math.cos(i*Math.PI/4),.5)
  addLocalColliders(circle,polygon,buildings)
  addDowntownColliders(circle,polygon,buildings)
  addSissyNeighborColliders(circle)
  for(const r of roads){
    for(let i=1;i<r.p.length;i++){
      const [x,z]=r.p[i-1],[u,v]=r.p[i],dx=u-x,dz=v-z,l=Math.hypot(dx,dz)
      if(!l)continue
      const o={x,z,dx:dx/l,dz:dz/l,l,r}
      all.push(o)
      store(streets,Math.min(x,u)-65,Math.min(z,v)-65,Math.max(x,u)+65,Math.max(z,v)+65,o)
    }
  }
  function nearest(x,z,main=false){
    let dist=Infinity,h
    const search=list=>{
      for(const s of list){
        if(main&&s.r.type==='service')continue
        const t=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.l)
        const xx=s.x+s.dx*t,zz=s.z+s.dz*t,d=sq(xx-x)+sq(zz-z)
        if(d<dist){
          dist=d;h={x:xx,z:zz,dx:s.dx,dz:s.dz,r:s.r,d:Math.sqrt(d)}
        }
      }
    }
    search(streets.get(key(cell(x),cell(z)))||[])
    if(!h)search(all)
    return h
  }
  function hit(x,z,r=.8,camera=false){
    if(!camera&&(Math.abs(x)>2994||z>2994||z< -3294))return true
    const list=colliders.get(key(cell(x),cell(z)))
    if(!list)return false
    for(const o of list){
      if(o.r){
        if(sq(x-o.x)+sq(z-o.z)<sq(o.r+r))return true
        continue
      }
      if(camera&&o.water)continue
      const p=o.p
      let inside=false
      for(let i=0,j=p.length-1;i<p.length;j=i++){
        const [a,b]=p[i],[c,d]=p[j],u=c-a,v=d-b
        if((b>z)!==(d>z)&&x<a+(z-b)*u/v)inside=!inside
        const t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
        if(sq(a+u*t-x)+sq(b+v*t-z)<r*r)return true
      }
      if(inside)return true
    }
    return false
  }
  return {hit,nearest}
}
