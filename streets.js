import {packFaceNormals} from './packedFaces.js'
import {ky44Approach,paintKy44Approach} from './ky44Approach.js'
import {sitePaving} from './business/grounds.js'
import {villageLots} from './business/village/index.js'
import {villageStreets} from './villageStreets.js'
import {paintTurnarounds} from './business/oaks/islands.js'
import {oaksStreets} from './business/oaks/streets.js'
import {oaksLots} from './business/oaks/index.js'
import {washApproach,clubhouseApproach,replacedRow,flatlickStall} from './business/occupancy.js'
import * as T from 'three'
import {mainStreet,approach,downtownRoad,millRoad} from './bardstown.js'
import paths from './data/paths.json' with {type:'json'}
import water from './data/water.json' with {type:'json'}

import {sissyPaving,isCourtStall} from './sissys.js'
import {sissyNeighborPaving} from './sissyNeighbors.js'
import {northPaving} from './northBlock.js'
import {westStreetPaving} from './westStreet.js'
import {streetMaterial,surface} from './pavement.js'

// Through lanes continue past the two ends of the bypass slip road.
// Only the edge stripe on the ramp side opens up at these junctions.
const bypassSlip=(x,z)=>x===-389.93&&z===-2506.69||x===-424.98&&z===-2437.64

// Collect coordinates once, in short runs of 64 quads. Expanding each
// corner into five growing JS arrays used to keep the entire town's
// temporary positions, indices, UVs, finishes and colors alive together.
function append(batch,a,b,c,d,y,color,finish){
  let page=batch.pages.at(-1)
  if(!page||page.length===64){
    page={p:new Float32Array(64*12),style:new Uint32Array(64),length:0}
    batch.pages.push(page)
  }
  const p=page.p,start=page.length*12,sloped=Array.isArray(y)
  let k=start
  for(let j=0;j<4;j++){
    const pt=j===0?a:j===1?b:j===2?c:d
    const x=Math.fround(pt[0]),z=Math.fround(pt[1]),h=Math.fround(sloped?y[j]:y)
    // Water and curb fillets arrive as triangles with a repeated point.
    // Compare all three coordinates to keep the upright guardrail faces.
    if(k>start&&p[k-3]===x&&p[k-2]===h&&p[k-1]===z)continue
    if(j===3&&p[start]===x&&p[start+1]===h&&p[start+2]===z)continue
    p[k++]=x;p[k++]=h;p[k++]=z
  }
  if(k-start<9)return
  const triangle=k-start===9
  page.style[page.length++]=color|(finish<<24)|(triangle?0x80000000:0)
  batch.vertices+=triangle?3:4
  batch.indices+=triangle?3:6
}

function geometry(batch,palette,worldUV){
  const g=new T.BufferGeometry(),n=batch.vertices
  const p=new Float32Array(3*n),uv=worldUV?null:new Float32Array(2*n)
  const rgb=new Uint16Array(3*n),detail=new Int8Array(4*n)
  const index=n<65536?new Uint16Array(batch.indices):new Uint32Array(batch.indices)
  let i=0,j=0
  for(const page of batch.pages)for(let q=0;q<page.length;q++){
    const style=page.style[q],color=style&0xffffff,finish=(style>>>24)&127
    const col=palette[color]??=new T.Color(color)
    const red=Math.round(col.r*65535),green=Math.round(col.g*65535),blue=Math.round(col.b*65535)
    const count=style>>>31?3:4
    index[j++]=i;index[j++]=i+1;index[j++]=i+2
    if(count===4){index[j++]=i;index[j++]=i+2;index[j++]=i+3}
    for(let k=0;k<count;k++,i++){
      const u=q*12+k*3
      p[i*3]=page.p[u];p[i*3+1]=page.p[u+1];p[i*3+2]=page.p[u+2]
      if(uv){uv[i*2]=page.p[u];uv[i*2+1]=page.p[u+2]}
      rgb[i*3]=red;rgb[i*3+1]=green;rgb[i*3+2]=blue
      detail[i*4+3]=finish
    }
  }
  batch.pages.length=0
  g.setIndex(new T.BufferAttribute(index,1))
  g.setAttribute('position',new T.BufferAttribute(p,3))
  if(uv)g.setAttribute('uv',new T.BufferAttribute(uv,2))
  g.setAttribute('color',new T.BufferAttribute(rgb,3,true))
  // Keep the unscaled finish in the fourth byte of each packed normal.
  packFaceNormals(g,detail,4)
  const packed=new T.InterleavedBuffer(detail,4)
  g.setAttribute('normal',new T.InterleavedBufferAttribute(packed,3,0,true))
  g.setAttribute('surface',new T.InterleavedBufferAttribute(packed,1,3))
  return g
}

export function addRoads(scene,roads,parking,camera){
  const material=streetMaterial()
  const tiles=new Map(),palette={}
  let batch
  function tile(x,z){
    const i=Math.floor(x/245),j=Math.floor(z/245),id=i*100+j
    if(!tiles.has(id))tiles.set(id,{x:(i+.5)*245,z:(j+.5)*245,pages:[],vertices:0,indices:0})
    batch=tiles.get(id)
  }
  function quad(a,b,c,d,y,color,finish=surface.stone){
    append(batch,a,b,c,d,y,color,finish)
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
        const a=start?.n>2&&!bypassSlip(x,z)?start.w*.5+1:0
        const b=end?.n>2&&!bypassSlip(x1,z1)?l-end.w*.5-1:l
        const stripe=(o,wd,col,from=a,to=b)=>strip(o-wd/2,o+wd/2,.014,col,from,to,surface.paint)
        for(const s of [-1,1]){
          if(!flatlick){
            // Trim the edge stripes where the bypass slip road forks and
            // rejoins Bardstown. Distances are metres along each segment.
            const o=s*(h-.36)
            if(x===-389.93&&z===-2506.69&&type==='trunk_link')
              stripe(o,.135,white,s>0?9.5734:18.7567,b)
            else if(x===-389.93&&z===-2506.69&&s>0)stripe(o,.135,white,a,8.1695)
            else if(x===-385.85&&z===-2490.03&&s>0)stripe(o,.135,white,.9979,b)
            else if(x===-410.92&&z===-2450.08)stripe(o,.135,white,a,s>0?10.5999:3.104)
            else if(x===-424.98&&z===-2437.64&&s<0){
              stripe(o,.135,white,0,6.4709)
              stripe(o,.135,white,14.8156,b)
            }else stripe(o,.135,white)
          }
          if(lanes>1&&!oneway){
            const mid=lanes%2?((w-1)/lanes)*.5:0
            stripe(s*(mid+.105),.145,yellow)
            if(!mid&&!flatlick)stripe(s*.33,.035,0x373a40)
            else if(mid)for(let t=-(distance%9);t<b;t+=9)stripe(s*(mid-.135),.12,yellow,Math.max(a,t),Math.min(b,t+3.2))
          }
        }
        if(type==='trunk_link'&&x===-404.8&&z===-2455.42){
          // The yield triangles point back up the ramp toward the driver.
          for(let i=0;i<6;i++){
            const t=(i-2.5)*.56,tip=point(.25,t)
            quad(tip,point(1,t-.23),point(1,t+.23),tip,.014,white,surface.paint)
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
    if(washApproach(x,z,theta)||clubhouseApproach(x,z)||replacedRow(x,z,theta))continue
    tile(x,z)
    // At the west end of the Flatlick court the service lane at -.008
    // overlaps the stall ends by up to 25 cm. Keep the full lines visible.
    const paintHeight=flatlickStall(x,z,theta)?-.002:-.015
    const s=Math.sin(theta),c=Math.cos(theta),p=(a,b)=>[x+c*a+s*b,z-s*a+c*b]
    for(const sign of [-1,1]){
      const a=sign*(width*.5-.05),b=sign*(width*.5+.05)
      quad(p(a,-2.55),p(b,-2.55),p(b,2.55),p(a,2.55),paintHeight,gold?0xe7c266:white,surface.paint)
    }
  }
  for(const ring of water){
    tile(...ring[0])
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[]))
      quad(ring[a],ring[b],ring[c],ring[c],-.033,0x478d9e)
  }
  for(const b of tiles.values()){
    const g=geometry(b,palette,material.userData.worldUV)
    b.mesh=new T.Mesh(g,material);b.mesh.receiveShadow=true
    scene.add(b.mesh)
    if(camera)g.computeBoundingBox()
  }
  return (x,z)=>{
    // Fog is measured along the view axis. Include the furthest screen
    // corner at maximum zoom-out and the full chase arm before culling.
    let limit=Infinity
    if(camera&&scene.fog?.isFog){
      const fov=Math.max(camera.fov,camera.aspect<1?82:67)
      const tangent=Math.tan(fov*Math.PI/360)/camera.zoom
      limit=(18+scene.fog.far*Math.hypot(1,tangent,tangent*camera.aspect))**2
    }
    for(const b of tiles.values()){
      let visible=(x-b.x)**2+(z-b.z)**2<930**2
      if(visible&&limit<Infinity){
        const {min,max}=b.mesh.geometry.boundingBox
        const dx=Math.max(min.x-x,0,x-max.x),dz=Math.max(min.z-z,0,z-max.z)
        visible=dx*dx+dz*dz<=limit
      }
      b.mesh.visible=visible
    }
  }
}
