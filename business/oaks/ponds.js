import * as T from 'three'
import {winterShader} from '../../christmas.js'
import {oaksPonds} from '../../water.js'
import {oaksHomes} from './index.js'

// A small cylindrical skyline for each pond. Project the actual tree crowns
// and roof masses once so the reflections need no second scene render.
function skyline(x,z,trees){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=96
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
  const sky=c.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#7899b5');sky.addColorStop(1,'#c9d4d5')
  c.fillStyle=sky;c.fillRect(0,0,w,h)
  c.fillStyle='#464f33';c.fillRect(0,h-7,w,7)
  const objects=[]
  function place(a,b,paint){
    const d=Math.hypot(a-x,b-z)
    if(d<1||d>95)return
    objects.push({d,u:w*(.5+Math.atan2(a-x,b-z)/(2*Math.PI)),paint})
  }
  for(const house of oaksHomes)place(house.x,house.z,()=>{
    const [,,width,depth,eave,pitch]=house.blocks[0],r=(width+depth)*.25
    c.fillStyle=house.wall;c.fillRect(-r,0,2*r,eave)
    c.fillStyle=house.roof;c.beginPath();c.moveTo(-r,eave);c.lineTo(0,eave+pitch);c.lineTo(r,eave);c.fill()
  })
  for(const [a,b,y,type,scale=1] of trees)place(a,b,()=>{
    c.fillStyle='#382f25';c.fillRect(-.016*y,0,.032*y,y*.6)
    c.fillStyle=type===1?'#263c2e':type===2?'#546332':'#394e31'
    c.beginPath();c.ellipse(0,.64*y,y*scale*(type===1?.21:.35),y*.36,0,0,2*Math.PI);c.fill()
  })
  for(const {d,u,paint} of objects.sort((a,b)=>b.d-a.d)){
    for(const k of [-1,0,1]){
      c.setTransform(w/(2*Math.PI*d),0,0,-h/d,u+w*k,h)
      paint()
    }
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.wrapS=T.RepeatWrapping
  return texture
}

export function addPonds(scene,trees,centers){
  const clock={value:0}
  const ponds=oaksPonds.map(ring=>{
    const points=ring.slice(0,-1).map(([x,z])=>new T.Vector2(x,z))
    const frame=new T.Box2().setFromPoints(points),middle=frame.getCenter(new T.Vector2())
    const radius=1+Math.max(...points.map(v=>v.distanceTo(middle)))
    const jet=centers.find(p=>frame.containsPoint(new T.Vector2(...p)))||[-100,-100]
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>[p.x,-.024,p.y]),3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap(p=>[p.x,p.y]),2))
    geometry.setIndex(T.ShapeUtils.triangulateShape(points,[]).flat())
    const map=skyline(middle.x,middle.y,trees)
    const material=new T.MeshBasicMaterial({map,side:T.DoubleSide})
    material.onBeforeCompile=shader=>{
      winterShader(shader)
      shader.uniforms.basin={value:new T.Vector3(middle.x,middle.y,radius)}
      shader.uniforms.jet={value:new T.Vector2(...jet)}
      shader.uniforms.pondTime=clock
      shader.fragmentShader='uniform vec3 basin; uniform vec2 jet; uniform float pondTime;\n'+
        shader.fragmentShader.replace('#include <map_fragment>',`
        // Project the reflected ray to the local shoreline cylinder.
        vec2 p=vMapUv-basin.xy, ray=vMapUv-cameraPosition.xz;
        float len=max(.01,length(ray));
        ray/=len;
        float b=dot(p,ray);
        float reach=sqrt(max(.01,b*b+basin.z*basin.z-dot(p,p)))-b;
        vec2 bank=p+ray*reach;
        float tilt=(cameraPosition.y+.024)*reach/(len*basin.z);
        // Break up the wave fronts, then fade out detail smaller than a pixel.
        float wind=pondTime*1.3;
        float gust=2.3*sin(p.x*1.7+p.y*.6+wind*.26)+.84*cos(p.y*3.9-wind*.34);
        float sharp=1.-smoothstep(.06,.52,length(fwidth(p)));
        float ripple=(sin(p.x*2.3+p.y*15.+wind+gust)+.6*sin(p.x*7.-p.y*23.+wind*1.4-2.*gust))*sharp;
        ripple+=.47*sin(p.x*1.6+p.y*5.8+gust*.6-wind*.74);
        float d=distance(vMapUv,jet);
        float spray=1.-smoothstep(.3,3.,abs(d-2.28));
        float wave=ripple*.011+spray*.038*sin(d*14.-pondTime*7.);
        vec2 uv=vec2(.5+atan(bank.x,bank.y)/6.2831853+.23*wave,tilt+wave);
        // The left and right sky edges meet at north. Keep this seam out of
        // the texture gradients so it doesn't select the coarsest mip level.
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x-=floor(dx.x+.5);
        dy.x-=floor(dy.x+.5);
        vec3 reflection=textureGrad(map,uv,dx,dy).rgb;
        vec3 depth=winter?vec3(.043,.081,.093):vec3(.056,.085,.049);
        if(winter) reflection=mix(reflection,vec3(.37,.45,.52),.22);
        vec3 water=mix(depth,reflection,.21+.43*exp(-tilt*4.));
        water+=vec3(.007,.009,.011)*(ripple+spray*3.);
        diffuseColor.rgb=max(water,vec3(.008));
      `)
    }
    const mesh=new T.Mesh(geometry,material)
    mesh.visible=false
    scene.add(mesh)
    return {mesh,middle}
  })
  return (x,z,seconds)=>{
    clock.value=seconds
    for(const {mesh,middle} of ponds)mesh.visible=(middle.x-x)**2+(middle.y-z)**2<820**2
  }
}
