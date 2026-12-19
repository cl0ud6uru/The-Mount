import * as T from 'three'

// Each pair of tire tracks shares one dynamic buffer. The oldest span is
// overwritten as the player brakes, so a long drive uses constant memory.
export function tireEffects(scene){
  const max=240,geo=new T.BufferGeometry(),data=new Float32Array(max*36)
  const attr=new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',attr)
  const tracks=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x17171d,side:T.DoubleSide,transparent:true,opacity:.45,depthWrite:false}))
  tracks.frustumCulled=false;geo.setDrawRange(0,0)
  scene.add(tracks)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=64
  const ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32)
  grad.addColorStop(0,'#fff');grad.addColorStop(.52,'#fffa');grad.addColorStop(1,'#fff0')
  ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
  const map=new T.CanvasTexture(canvas)
  const smoke=Array.from({length:24},()=>{
    const obj=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,transparent:true,color:0xd6d6da}))
    obj.visible=false;scene.add(obj);return obj
  })
  let prev,count=0,slot=0,t=0
  return (player,slide,dt)=>{
    const {x,z,a}=player
    for(const p of smoke)if(p.visible){
      p.material.opacity-=dt*.27
      p.position.y+=dt*.74;p.position.x+=dt*p.userData.v
      p.scale.addScalar(dt*1.62)
      if(p.material.opacity<=0)p.visible=false
    }
    if(player.onFoot||!slide||Math.abs(player.speed)<5){prev=null;return}
    const c=Math.cos(a),s=Math.sin(a)
    const point=w=>[x+1.433*s+w*c,.024,z+1.433*c-w*s]
    const next=[point(-.97),point(-.73),point(.73),point(.97)]
    t-=dt
    if(t<=0){
      t=.055
      for(const i of [0,3]){
        const puff=smoke[slot++%smoke.length]
        puff.position.set(...next[i]);puff.position.y=.2;puff.visible=true;puff.scale.setScalar(.4)
        puff.userData.v=(Math.random()-.5)*.9;puff.material.opacity=.16+Math.random()*.1
      }
    }
    if(prev){
      const d=Math.hypot(prev[0][0]-next[0][0],prev[0][2]-next[0][2])
      if(d<.12)return
      if(d<9){
        let off=count%max*36
        for(let i of [0,2])for(const p of [prev[i],prev[i+1],next[i],next[i],prev[i+1],next[i+1]]){
          data.set(p,off);off+=3
        }
        attr.needsUpdate=true;geo.setDrawRange(0,Math.min(++count,max)*12)
      }
    }
    prev=next
  }
}
