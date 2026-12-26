import {ky44Approach,paintKy44Approach} from './ky44Approach.js'
import {sitePaving} from './business/grounds.js'
import {villageLots} from './business/village/index.js'
import {villageStreets} from './villageStreets.js'
import {paintTurnarounds} from './business/oaks/islands.js'
import {oaksStreets} from './business/oaks/streets.js'
import {oaksLots} from './business/oaks/index.js'
import {washApproach,clubhouseApproach} from './business/occupancy.js'
import * as T from 'three'
import {mainStreet,approach,downtownRoad,millRoad} from './bardstown.js'
import paths from './data/paths.json' with {type:'json'}
import water from './data/water.json' with {type:'json'}

import {sissyPaving,isCourtStall} from './sissys.js'
import {sissyNeighborPaving} from './sissyNeighbors.js'
import {northPaving} from './northBlock.js'
import {westStreetPaving} from './westStreet.js'
import {streetMaterial,surface} from './pavement.js'

export function addRoads(scene,roads,parking){
  const material=streetMaterial()
  const tiles=new Map(),palette={}
  let batch
  function tile(x,z){
    const i=Math.floor(x/245),j=Math.floor(z/245),id=i*100+j
    if(!tiles.has(id))tiles.set(id,{x:(i+.5)*245,z:(j+.5)*245,p:[],uv:[],surface:[],color:[],idx:[]})
    batch=tiles.get(id)
  }
  function quad(a,b,c,d,y,color,finish=surface.stone){
    const i=batch.p.length/3
    const col=palette[color]??=new T.Color(color)
    let j=0
    for(let [x,z] of [a,b,c,d]){
      batch.p.push(x,Array.isArray(y)?y[j++]:y,z);batch.uv.push(x,z);batch.surface.push(finish);batch.color.push(col.r,col.g,col.b)
    }
    batch.idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  const junctions=new Map()
  for(const r of roads)if(r.type!=='service')for(let i=0;i<r.p.length;i++){
    const id=r.p[i].join(),k=junctions.get(id)||{n:0,w:0}
    k.n+=i===0||i===r.p.length-1?1:2;k.w=Math.max(k.w,r.width)
    junctions.set(id,k)
  }
  const asphalt=0x777675, edge=0x857d6c, cement=0xbcb5a8,yellow=0xefaa3e,white=0xebe7da
  for(const r of [...paths,...roads]){
    const {width:w,p,lanes,type,oneway}=r,h=w/2
    const major=/trunk|primary|secondary|tertiary/.test(type),service=type==='service',path=lanes===0
    const flatlick=r.name==='Flatlick Road'
    const perp=[],len=[]
    for(let i=1;i<p.length;i++){
      const dx=p[i][0]-p[i-1][0],dz=p[i][1]-p[i-1][1],l=Math.hypot(dx,dz)||.001
      len.push(l);perp.push([-dz/l,dx/l])
    }
    const join=p.map(([x,z],i)=>{
      const a=perp[i-1]||perp[i],b=perp[i]||a,k=1/Math.max(.82,1+a[0]*b[0]+a[1]*b[1])
      return [(a[0]+b[0])*k,(a[1]+b[1])*k]
    })
    let distance=0
    for(let i=0;i<len.length;i++){
      const [x,z]=p[i],l=len[i],n=perp[i],m=join[i],v=join[i+1]
      tile(x,z)
      function point(t,j){
        const s=t/l
        return [x+n[1]*t+(m[0]*(1-s)+v[0]*s)*j,z-n[0]*t+(m[1]*(1-s)+v[1]*s)*j]
      }
      function strip(j,k,y,col,a=0,b=l,finish=surface.stone){
        if(a+.001>=b)return
        quad(point(a,j),point(b,j),point(b,k),point(a,k),y,col,finish)
      }
      const [x1,z1]=p[i+1]
      if(ky44Approach(r)){
        paintKy44Approach(point,quad,p[i],p[i+1],l,surface)
        distance+=l
        continue
      }
      const downtown=mainStreet(r,(x+x1)*.5,(z+z1)*.5)
      const mill=approach(r,x,z)||approach(r,x1,z1)
      // The downtown mask breaks up under the trees on the annex approach.
      // Follow the mapped five-metre lane only as far as the fork.
      if(service&&x===210.88&&z===326.98){
        strip(-h,h,-.008,0x837e75,0,l,surface.old)
        continue
      }
      if(service&&Math.max(Math.abs(x),Math.abs(z),Math.abs(x1),Math.abs(z1))<448)continue
      if(downtown||mill){
        if(mill){
          const d=([x,z])=>Math.hypot(x-293.85,z-205.48)*Math.sign(x-293.85)
          millRoad(point,quad,d(p[i]),d(p[i+1]),l)
        }
        continue
      }
      const snapp=r.name==='Snapp Street', west=r.name==='West Street'
      const old=west||r.name==='Water Street'
      const side=!path&&!service&&r.name!=='Jasper Court'&&Math.hypot(x,z)<525
      if(!service&&!path)strip(-h-.22,h+.22,-.018,side?cement:edge)
      if(side)for(const s of [-1,1]){
        // On this block the shop drives and pump apron extend to the road.
        if(r.name==='North Bardstown Road'&&z > -206&&z < -119&&s*(z-z1)>0)continue
        if(snapp){
          // Snapp's flat gutter continues across the animal clinic ramp.
          // The raised lip and the brick walk break at the Dooley apron.
          const start=junctions.get(p[i].join()),end=junctions.get(p[i+1].join())
          const a=s>0&&x===440.43?2.94:start?.n>2?start.w*.5+1:0
          const b=s>0&&x===408.85?17.4:end?.n>2?l-end.w*.5-1:l
          strip((h-.04)*s,(h+.25)*s,.004,cement,a,b)
          const curb=(from,to)=>{
            strip((h+.24)*s,(h+.29)*s,[.004,.004,.083,.083],0x918b81,from,to)
            strip((h+.29)*s,(h+.44)*s,.083,0xc9bfb1,from,to)
            strip((h+.44)*s,(h+.46)*s,[.083,.083,-.04,-.04],0xa19786,from,to)
          }
          if(s<0&&x===301.14&&z===105.68){
            curb(a,6.95)
            curb(13.18,b)
          }else curb(a,b)
          if(s>0)strip(h+.92,h+2.48,-.02,0xad7560,a,b,surface.brick)
        }else if(!old){
          strip(h*s,(h+1.92)*s,-.022,cement)
          for(let t=(2-distance%2)%2;t<l;t+=2)strip((h+.34)*s,(h+1.92)*s,-.017,0x999488,t,t+.026)
        }
      }
      const color=path?cement:flatlick?0x918f86:service?0x716f69:old?0x948e83:snapp?0x817c79:major?asphalt:0x89857c
      strip(-h,h,path?-.026:service?-.008:0,color,0,l,path?surface.stone:major||snapp?surface.road:surface.old)
      if(flatlick&&x===-619.31){
        // Low concrete drain with a black guard rail on the residential side.
        const barrier=(offset,w,y,Y,a,b,col)=>{
          strip(offset,offset+w,Y,col,a,b)
          for(const j of [offset,offset+w])strip(j,j,[y,y,Y,Y],col,a,b)
        }
        barrier(h+.8,.42,-.05,.17,.12,l-.22,0xa69980)
        barrier(h+.98,.049,.68,.721,.12,l-.22,0x323337)
        for(let j=0;j<=6;j++){
          const t=.12+(l-.4)*j/6
          barrier(h+.986,.043,.14,.71,t,t+.05,0x292a2b)
          for(const v of [t,t+.05]){
            const a=point(v,h+.986),b=point(v,h+1.029)
            quad(a,b,b,a,[.14,.14,.71,.71],0x292a2b)
          }
        }
      }
      if(snapp){
        for(let t=-(distance%9);t<l;t+=9)strip(-.063,.063,.014,yellow,Math.max(t,0),Math.min(l,t+3),surface.paint)
      }
      if(west&&x1===188&&z1===153.53){
        // Worn bars across the north approach, visible from the cafe terrace.
        for(let t=-h+.28;t<h-.35;t+=1.18)
          strip(t,t+.56,.013,0xc9c2af,l-10.7,l-8.8,surface.paint)
        strip(.08,h-.08,.013,0xc9c2af,l-11.42,l-11.14,surface.paint)
      }
      if(major){
        const start=junctions.get(p[i].join()),end=junctions.get(p[i+1].join())
        const a=start?.n>2?start.w*.5+1:0,b=end?.n>2?l-end.w*.5-1:l
        const stripe=(o,wd,col,from=a,to=b)=>strip(o-wd/2,o+wd/2,.014,col,from,to,surface.paint)
        for(const s of [-1,1]){
          if(!flatlick)stripe(s*(h-.36),.135,white)
          if(lanes>1&&!oneway){
            const mid=lanes%2?((w-1)/lanes)*.5:0
            stripe(s*(mid+.105),.145,yellow)
            if(!mid&&!flatlick)stripe(s*.33,.035,0x373a40)
            else if(mid)for(let t=-(distance%9);t<b;t+=9)stripe(s*(mid-.135),.12,yellow,Math.max(a,t),Math.min(b,t+3.2))
          }
        }
        for(let k=1;k<lanes;k++){
          if(!oneway&&Math.abs(k-lanes*.5)<1)continue
          for(let t=-(distance%10);t<b;t+=10)stripe((k-lanes*.5)*(w-1)/lanes,.14,white,Math.max(t,a),Math.min(b,t+3.4))
        }
        if(end?.n>=4&&b>1)strip(0,h-.3,.016,white,b-.51,b-.1)
        if(!oneway&&start?.n>=4&&a+.55<l)strip(-h+.3,0,.016,white,a+.1,a+.51)
        if(end?.n>=4&&b>5&&side)for(let j=-h+.2;j<h-.28;j+=.77)strip(j,j+.33,.016,white,b-3.7,b-1.5)
      }
      distance+=l
    }
  }
  // Flatlick's open garage aprons follow the angle of each building, with
  // their opposite edges cut to the slope of the road.
  for(const [x,z,angle,left,right,depth,slope] of [
    [-590.71,-268.34,-.50762,-24,19,29,.13],[-632.7,-302.16,-.469,-24,24,30,.223]
  ]){
    const c=Math.cos(angle),s=Math.sin(angle)
    const point=(a,d)=>[x+c*a+s*d,z-s*a+c*d]
    tile(x,z)
    quad(point(left,0),point(right,0),point(right,depth+slope*right),point(left,depth+slope*left),-.019,0xa29786,surface.old)
  }
  sitePaving(tile,quad)
  westStreetPaving(tile,quad)
  villageStreets(roads,tile,quad,villageLots)
  paintTurnarounds(tile,quad,surface)
  oaksStreets(roads,tile,quad,oaksLots)
  northPaving(tile,quad)
  sissyPaving(tile,quad)
  sissyNeighborPaving(tile,quad)
  downtownRoad(tile,quad)
  for(const [x,z,theta,width=2.97,gold=0] of parking){
    if(isCourtStall(x,z,theta))continue // Yellow stripes in sissyPaving
    if(washApproach(x,z,theta)||clubhouseApproach(x,z))continue
    tile(x,z)
    const s=Math.sin(theta),c=Math.cos(theta),p=(a,b)=>[x+c*a+s*b,z-s*a+c*b]
    for(const sign of [-1,1]){
      const a=sign*(width*.5-.05),b=sign*(width*.5+.05)
      quad(p(a,-2.55),p(b,-2.55),p(b,2.55),p(a,2.55),-.015,gold?0xe7c266:white,surface.paint)
    }
  }
  for(const ring of water){
    tile(...ring[0])
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[]))
      quad(ring[a],ring[b],ring[c],ring[c],-.033,0x478d9e)
  }
  for(const b of tiles.values()){
    let g=new T.BufferGeometry()
    for(const [key,arr,n] of [['position',b.p,3],['color',b.color,3],['uv',b.uv,2],['surface',b.surface,1]])g.setAttribute(key,new T.Float32BufferAttribute(arr,n))
    g.setIndex(b.idx);g.computeVertexNormals()
    b.mesh=new T.Mesh(g,material);b.mesh.receiveShadow=true
    scene.add(b.mesh)
    delete b.p;delete b.idx;delete b.uv;delete b.surface;delete b.color
  }
  return (x,z)=>{for(const b of tiles.values())b.mesh.visible=(x-b.x)**2+(z-b.z)**2<930**2}
}
