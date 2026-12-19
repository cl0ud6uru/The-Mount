import * as T from 'three'
import {mainStreet,approach,downtownRoad,millRoad} from './bardstown.js'
import paths from './data/paths.json' with {type:'json'}
import water from './data/water.json' with {type:'json'}

export function noise(){
  const c=document.createElement('canvas');c.width=c.height=512
  const g=c.getContext('2d'),im=g.createImageData(512,512)
  let seed=48
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<im.data.length;i+=4){
    const v=178+(rand()+rand()+rand()-1.5)*51
    im.data.set([v,v,v,255],i)
  }
  g.putImageData(im,0,0)
  for(let i=0;i<90;i++){
    let x=rand()*512,y=rand()*512
    g.beginPath();g.moveTo(x,y)
    for(let k=0;k<14;k++)g.lineTo(x+=(rand()-.4)*6,y+=(rand()-.5)*5)
    g.strokeStyle='rgba(12,8,6,.11)';g.stroke()
  }
  // Broad variations in sun-bleached pavement soften the high-frequency grit.
  for(let i=0;i<110;i++){
    const x=rand()*512,y=rand()*512,r=12+rand()*90
    for(const dx of [-512,0,512])for(const dy of [-512,0,512]){
      const a=x+dx,b=y+dy
      if(a+r<0||b+r<0||a-r>=512||b-r>=512)continue
      const gradient=g.createRadialGradient(a,b,0,a,b,r)
      const c=i%2?'27,22,16':'246,244,233'
      gradient.addColorStop(0,'rgba('+c+',.105)')
      gradient.addColorStop(1,'rgba('+c+',0)')
      g.fillStyle=gradient;g.fillRect(a-r,b-r,r*2,r*2)
    }
  }
  const texture=new T.CanvasTexture(c)
  texture.wrapT=texture.wrapS=T.RepeatWrapping;texture.anisotropy=8
  return texture
}
export function addRoads(scene,roads,parking){
  const material=new T.MeshLambertMaterial({map:noise(),vertexColors:true,side:T.DoubleSide})
  const tiles=new Map(),palette={}
  let batch
  function tile(x,z){
    const i=Math.floor(x/245),j=Math.floor(z/245),id=i*100+j
    if(!tiles.has(id))tiles.set(id,{x:(i+.5)*245,z:(j+.5)*245,p:[],uv:[],color:[],idx:[]})
    batch=tiles.get(id)
  }
  function quad(a,b,c,d,y,color){
    const i=batch.p.length/3
    const col=palette[color]??=new T.Color(color)
    let j=0
    for(let [x,z] of [a,b,c,d]){
      batch.p.push(x,Array.isArray(y)?y[j++]:y,z);batch.uv.push(x/9,z/9);batch.color.push(col.r,col.g,col.b)
    }
    batch.idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  const junctions=new Map()
  for(const r of roads)if(r.type!=='service')for(let i=0;i<r.p.length;i++){
    const id=r.p[i].join(),k=junctions.get(id)||{n:0,w:0}
    k.n+=i===0||i===r.p.length-1?1:2;k.w=Math.max(k.w,r.width)
    junctions.set(id,k)
  }
  const asphalt=0x747579, edge=0x9a9183, cement=0xd2cabe,yellow=0xffc539,white=0xf6f5e6
  for(const r of [...paths,...roads]){
    const {width:w,p,lanes,type,oneway}=r,h=w/2
    const major=/trunk|primary|secondary|tertiary/.test(type),service=type==='service',path=lanes===0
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
      function strip(j,k,y,col,a=0,b=l){
        if(a+.001>=b)return
        quad(point(a,j),point(b,j),point(b,k),point(a,k),y,col)
      }
      const [x1,z1]=p[i+1]
      const downtown=mainStreet(r,(x+x1)*.5,(z+z1)*.5)
      const mill=approach(r,x,z)||approach(r,x1,z1)
      if(service&&Math.max(Math.abs(x),Math.abs(z),Math.abs(x1),Math.abs(z1))<448)continue
      if(downtown||mill){
        if(mill){
          const d=([x,z])=>Math.hypot(x-293.85,z-205.48)*Math.sign(x-293.85)
          millRoad(point,quad,d(p[i]),d(p[i+1]),l)
        }
        continue
      }
      const side=!path&&!service&&Math.hypot(x,z)<525
      if(!service&&!path)strip(-h-.37,h+.37,-.018,side?cement:edge)
      if(side)for(const s of [-1,1]){
        strip(h*s,(h+1.92)*s,-.022,cement)
        for(let t=(2-distance%2)%2;t<l;t+=2)strip((h+.34)*s,(h+1.92)*s,-.017,0x999488,t,t+.026)
      }
      strip(-h,h,path?-.026:service?-.008:0,path?cement:service?0x747276:asphalt)
      if(major){
        const start=junctions.get(p[i].join()),end=junctions.get(p[i+1].join())
        const a=start?.n>2?start.w*.5+1:0,b=end?.n>2?l-end.w*.5-1:l
        const stripe=(o,wd,col,from=a,to=b)=>strip(o-wd/2,o+wd/2,.014,col,from,to)
        for(const s of [-1,1]){
          stripe(s*(h-.36),.135,white)
          if(lanes>1&&!oneway){
            const mid=lanes%2?((w-1)/lanes)*.5:0
            stripe(s*(mid+.105),.145,yellow)
            if(!mid)stripe(s*.33,.035,0x373a40)
            else for(let t=-(distance%9);t<b;t+=9)stripe(s*(mid-.135),.12,yellow,Math.max(a,t),Math.min(b,t+3.2))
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
  downtownRoad(tile,quad)
  for(const [x,z,theta,width=2.97,gold=0] of parking){
    tile(x,z)
    const s=Math.sin(theta),c=Math.cos(theta),p=(a,b)=>[x+c*a+s*b,z-s*a+c*b]
    for(const sign of [-1,1]){
      const a=sign*(width*.5-.05),b=sign*(width*.5+.05)
      quad(p(a,-2.55),p(b,-2.55),p(b,2.55),p(a,2.55),-.015,gold?0xe7c266:white)
    }
  }
  for(const ring of water){
    tile(...ring[0])
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[]))
      quad(ring[a],ring[b],ring[c],ring[c],-.033,0x478d9e)
  }
  for(const b of tiles.values()){
    let g=new T.BufferGeometry()
    for(const [key,arr,n] of [['position',b.p,3],['color',b.color,3],['uv',b.uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(arr,n))
    g.setIndex(b.idx);g.computeVertexNormals()
    b.mesh=new T.Mesh(g,material);b.mesh.receiveShadow=true
    scene.add(b.mesh)
    delete b.p;delete b.idx;delete b.uv;delete b.color
  }
  return (x,z)=>{for(const b of tiles.values())b.mesh.visible=(x-b.x)**2+(z-b.z)**2<930**2}
}
