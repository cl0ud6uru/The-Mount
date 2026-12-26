// Original, resolution independent lettering. Reuse each design across the
// wall, roadside sign and opposite face, even as blocks stream out and back in.
import * as T from 'three'

export function type(c,text,x,y,width,height,ink='#fff',font='900 1em Arial'){
  c.save()
  c.fillStyle=ink
  c.textBaseline='middle'
  c.textAlign='center'
  c.font=font.replace('1em','100px')
  const w=c.measureText(text).width
  c.translate(x,y)
  const sx=Math.min(width/Math.max(1,w),height*.021)
  c.scale(sx,Math.min(height*.013,sx*1.64))
  c.fillText(text,0,3)
  c.restore()
}

export function paint(c,w,h,{text,sub,ink='#fff',paper,font='900 1em Arial',border,second=ink,subFont}){
  if(paper){c.fillStyle=paper;c.fillRect(0,0,w,h)}
  if(border){c.lineWidth=Math.min(w,h)*.036;c.strokeStyle=border;c.strokeRect(h*.05,h*.05,w-h*.1,h*.9)}
  const room=border?.845:.94
  type(c,text,w/2,h*(sub?.36:.51),w*room,h*(sub?.43:.69),ink,font)
  if(sub)type(c,sub,w/2,h*.785,w*room,h*.2,second,subFont||'bold 1em Arial')
}

// Pack the generated art onto shared pages. Each visible block uses at most
// one draw per page. Texture memory depends on artwork, not the number of faces.
export function signShop(compact=false,stream=false){
  const size=2048,cache=new Map()
  // Keep the same layout, line wrapping and sign UVs on a smaller canvas.
  // A full-width shop sign still gets 320 pixels and a small plaque 140.
  const resolution=compact?5/8:1
  // A page may serve signs in several independently streamed blocks. Drop
  // its artwork and WebGL texture only when the last sign mesh is gone.
  const pagesInUse=new Map()
  let page
  function retain(geometry,material){
    const entry=pagesInUse.get(material)
    entry.users++
    function release(){
      geometry.removeEventListener('dispose',release)
      if(--entry.users)return
      if(page?.material===material)page=undefined
      for(const key of entry.keys)cache.delete(key)
      pagesInUse.delete(material)
      material.map.dispose()
      material.dispose()
      // Release backing pixels promptly on browsers with a canvas quota.
      material.map.image.width=material.map.image.height=1
    }
    geometry.addEventListener('dispose',release)
  }
  function tile(key,w,h,style){
    if(cache.has(key))return cache.get(key)
    const scale=Math.min(512/w,256/h,Math.max(90,224/w,64/h))
    const W=Math.ceil(w*scale),H=Math.ceil(h*scale),g=5
    if(page&&page.x+W+2*g>size){
      page.x=0;page.y+=page.line;page.line=0
    }
    if(!page||page.y+H+2*g>size){
      const canvas=document.createElement('canvas')
      canvas.width=canvas.height=size*resolution
      const map=new T.CanvasTexture(canvas)
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      const material=new T.MeshBasicMaterial({map,alphaTest:.28})
      page={x:0,y:0,line:0,c:canvas.getContext('2d'),material}
      if(compact)page.c.scale(resolution,resolution)
      if(stream)pagesInUse.set(material,{users:0,keys:[]})
    }
    const x=page.x+g,y=page.y+g,{c,material}=page
    c.save()
    c.translate(x,y);c.beginPath();c.rect(0,0,W,H);c.clip()
    if(typeof style==='function')style(c,W,H)
    else paint(c,W,H,style)
    c.restore()
    material.map.needsUpdate=true
    const rect={material,x:x/size,y:1-(y+H)/size,u:W/size,v:H/size}
    page.x+=W+2*g;page.line=Math.max(page.line,H+2*g)
    cache.set(key,rect)
    if(stream)pagesInUse.get(material).keys.push(key)
    return rect
  }
  return function batchSigns(m){
    const pages=new Map()
    m.sign=(x,y,z,w,h,style,slope=0)=>{
      const key=typeof style==='function'?style:JSON.stringify([style,Math.round(w/h*10)])
      const t=tile(key,w,h,style)
      if(!pages.has(t.material))pages.set(t.material,{p:[],uv:[],i:[]})
      const {p,uv,i}=pages.get(t.material),start=p.length/3
      for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
        const u=x+(a-.5)*w,r=z+slope*(b-.5)*h
        p.push(m.x+u*m.c+r*m.s,y+(b-.5)*h,m.z-u*m.s+r*m.c)
        uv.push(t.x+a*t.u,t.y+b*t.v)
      }
      i.push(start,start+1,start+2,start,start+2,start+3)
    }
    return parent=>{
      for(const [mat,{p,uv,i}] of pages){
        const geo=new T.BufferGeometry()
        geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
        geo.setIndex(i)
        if(stream)retain(geo,mat)
        const signs=new T.Mesh(geo,mat)
        signs.name='Storefront lettering'
        parent.add(signs)
      }
    }
  }
}
