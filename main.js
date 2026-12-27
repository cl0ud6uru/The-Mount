import * as T from 'three'
import {watchContext} from './contextRecovery.js'
import {roads,buildings,buildingData} from './town.js'
import {trees,furniture} from './scenery.js'
import parking from './data/parking.json' with {type:'json'}
import places from './data/places.json' with {type:'json'}
import {tireEffects} from './effects.js'
import {water} from './water.js'
import paths from './data/paths.json' with {type:'json'}
import details from './data/details.json' with {type:'json'}
import {createCar} from './car.js'
import {createAudio} from './audio.js'
import {navigatorUI} from './map.js'
import {roadHelp} from './roadHelp.js'
import {bindTouchControls} from './touchControls.js'
import {bindCameraOrbit} from './cameraOrbit.js'
import {observeViewport,cameraFraming} from './cameraViewport.js'
import {addSissyNeighborSigns} from './sissyNeighbors.js'
import {addSissySigns} from './sissys.js'
import {addSissyCat} from './sissyCat.js'
import {addBPRegulars,addDairyQueenRegulars} from './bpRegulars.js'
import {addDowntownSigns} from './downtown.js'
import {addLocal,plazaShrubs} from './local.js'
import {createWalker,addWalkers} from './pedestrian.js'
import {atmosphere} from './atmosphere.js'
import {addSnow} from './snow.js'
import {christmasEndsAt,winter} from './christmas.js'
import {addTrees} from './trees.js'
import {addTraffic} from './traffic.js'
import {makePoliceCruiser} from './policeCruiser.js'
import {makeSantaSleigh} from './santaSleigh.js'
import {dunkinPoliceParking,dunkinPoliceEncounter} from './policeSites.js'
import {addFlockCameras} from './flockCameras.js'
import {addFountains} from './business/oaks/fountains.js'
import {recoveryLanes} from './business/oaks/turnarounds.js'
import {tireVisit,tireDriveBy} from './tireVisit.js'
import {hometownPizzaEncounter} from './business/oldMillShops.js'
import {mcdonaldsManagerEncounter} from './business/mcdonalds.js'
import {addBuildings} from './buildings.js'
import {addFeatures} from './features.js'
import {laneBias} from './bardstown.js'
import {addRoads} from './streets.js'
import {worldIndex,clamp,delta} from './physics.js'
import {carDiscsClear,resolveCarMotion} from './vehicleContact.js'
import {touchSteer,touchSpeed,touchWalk} from './touchMotion.js'

const $=id=>document.getElementById(id)
$('retryGame').onclick=()=>location.reload()
let toastTimer,graphics
function toast(text){
  clearTimeout(toastTimer);$('toast').textContent=text;$('toast').hidden=false
  toastTimer=setTimeout(()=>$('toast').hidden=true,2200)
}
async function init(){
  let started=false,last
  async function step(n){
    $('progress').value=n
    await new Promise(resolve=>requestAnimationFrame(resolve))
    if(graphics?.lost)await graphics.wait()
  }
  await step(1)
  const mobile=matchMedia('(pointer:coarse)').matches
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.23,2400)
  const renderer=new T.WebGLRenderer({antialias:!mobile,powerPreference:mobile?'default':'high-performance'})
  $('game').appendChild(renderer.domElement)
  let scale=1,performanceMode=mobile,pendingResize=false,forceResize=false
  let framing
  graphics=watchContext(renderer.domElement,$('loading'),{
    onLost(){
      if(started){
        if(!state)screen('pause')
        if(mobile)setQuality(true)
      }
    },
    onRestore(){
      forceResize=true
      size()
      if(started){render(0);last=performance.now()}
    }
  })
  function size(){
    if(graphics.lost||document.hidden){pendingResize=true;return}
    // Read both axes from one layout. A zero-size transition is temporary.
    const canvas=renderer.domElement
    const {width:w,height:h}=canvas.getBoundingClientRect()
    if(!w||!h){pendingResize=true;return}
    pendingResize=false
    const ratio=Math.min(devicePixelRatio,1.6,Math.sqrt((mobile?900000:2300000)/w/h))*scale*(performanceMode?.74:1)
    if(framing&&!forceResize&&Math.floor(w*ratio)===canvas.width&&Math.floor(h*ratio)===canvas.height&&
      camera.aspect===w/h&&renderer.getPixelRatio()===ratio)return
    forceResize=false
    renderer.setDrawingBufferSize(w,h,ratio)
    camera.aspect=w/h
    framing=cameraFraming(camera.aspect,mobile,h)
  }
  // Resizing clears the drawing buffer. Apply it before the next frame
  // so an orientation change cannot erase a freshly rendered scene.
  function resize(){
    pendingResize=true
    // A restored context may still be waiting for a nonempty canvas.
    graphics.onVisible()
  }
  observeViewport(renderer.domElement,window,resize)
  size()
  function onVisible(){
    if(document.hidden)return
    last=performance.now()
    resize()
  }
  addEventListener('pageshow',event=>{if(event.persisted)onVisible()})
  document.addEventListener('visibilitychange',onVisible)
  const sky=atmosphere(scene,renderer)
  function setQuality(low){
    performanceMode=low
    $('quality').textContent=low?'Performance':'High detail'
    renderer.shadowMap.enabled=!low
    scene.fog.far=low?420:mobile?515:730
  }
  if(mobile)setQuality(true)
  const snow=winter.value?addSnow(scene):null
  const index=worldIndex(roads,buildings,trees)
  await step(2)
  const streets=addRoads(scene,roads,parking,mobile?camera:null)
  await step(3)
  const town=addBuildings(scene,buildings,index,{mobile})
  addDowntownSigns(scene,buildings,mobile)
  addSissySigns(scene,mobile)
  const updateTabby=addSissyCat(scene)
  addSissyNeighborSigns(scene,buildings,mobile)
  const bpRegularGroup=addBPRegulars(scene,buildings)
  const bpEncounter=bpRegularGroup?.localToWorld(new T.Vector3(-5.69,0,9))
  const dqRegularGroup=addDairyQueenRegulars(scene,buildings)
  const dqEncounter=dqRegularGroup?.localToWorld(new T.Vector3(-5.69,0,9))
  const regularGroups=[bpRegularGroup,dqRegularGroup].filter(Boolean)
  for(const group of regularGroups)group.visible=false
  await step(4)
  const forest=addTrees(scene,[...trees,...plazaShrubs],mobile)
  await step(6)
  const props=addFeatures(scene,roads,buildings,mobile)
  const updateFlockCameras=addFlockCameras(scene)
  const fountains=addFountains(scene,trees)
  const sleigh=winter.value?makeSantaSleigh():null
  const traffic=addTraffic(scene,roads,parking,{makePoliceCruiser,policeParking:dunkinPoliceParking,sleigh})
  const skid=tireEffects(scene)
  const car=createCar(),walker=createWalker(0)
  const paint=car.getObjectByName('Coachwork').material.userData.paint
  for(const [name,hex] of Object.entries({'Ember':'#f84216','Midnight':'#172239','Racing yellow':'#ffbd03','Glacier':'#dde5ef','Bluegrass':'#0874da','Mint':'#2cb693','Plum':'#8b449f'})){
    const b=document.createElement('button')
    b.title=name;b.style.background=hex;b.setAttribute('aria-label',name)
    b.setAttribute('aria-pressed',String(name==='Ember'))
    b.onclick=()=>{
      for(const other of $('swatches').querySelectorAll('button'))other.setAttribute('aria-pressed',String(b===other))
      paint.set(hex);render(0)
    }
    $('swatches').append(b)
  }
  scene.add(car,walker);walker.visible=false
  const shadow=new T.Mesh(new T.PlaneGeometry(2.6,5.6).rotateX(-Math.PI/2),new T.ShaderMaterial({
    transparent:true,depthWrite:false,vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 coord;void main(){vec2 p=abs(coord*2.-1.);gl_FragColor=vec4(.018,.012,.02,.74*(1.-smoothstep(.52,1.,max(p.x,p.y))));}'
  }))
  shadow.position.y=.017;car.add(shadow)
  const startingPose={x:166.58,z:140.38,a:1.119-Math.PI}
  const player={...startingPose,speed:0,onFoot:false}
  let camAngle=player.a,view=0,drag=.083,pitch=0,elapsed=0
  const locals=addLocal(scene,mobile),people=addWalkers(scene,roads,index),audio=createAudio()
  let state='',viewHidden=false,steering=0,slip=0,total=0,bumpTimer=0
  let lastDrag=0,brake=false,throttle=false
  const help=roadHelp($('roadHelp'))
  const keys=new Set()
  await step(8)
  function render(dt){
    if(graphics.lost||document.hidden)return
    if(pendingResize)size()
    if(pendingResize)return
    const {x,z,a,onFoot,speed}=player
    camera.fov=framing.fov+Math.min(Math.abs(speed)*.2,9)
    camera.updateProjectionMatrix()
    elapsed+=dt
    const model=onFoot?walker:car
    model.position.set(x,.03,z)
    model.rotation.y=a
    if(onFoot)walker.userData.walk(dt,Math.abs(speed))
    else car.userData.wheels.forEach((w,i)=>{
      w.rotation.order='YXZ';w.rotation.x-=dt*speed/.365
      if(i<2)w.rotation.y=steering*.34/(1+.033*Math.abs(speed))
    })
    skid(player,Math.abs(slip)>.13||brake&&Math.abs(speed)>11,dt)
    camAngle+=delta(a,camAngle)*(1-Math.exp(-dt*6.9))
    const yaw=(view===2?a:camAngle)+drag
    const sn=Math.sin(yaw),cs=Math.cos(yaw)
    let arm=onFoot?[4,6,0][view]:[7.8,11.8,-.86][view]
    let high=onFoot?[2.1,3.6,1.65][view]:[3.15,5.35,1.48][view]
    if(view!==2){
      arm*=framing.distance;high*=framing.height
      for(let d=.6;d<arm;d+=.42)if(index.hit(x+sn*d,z+cs*d,.23,true)){arm=d-.5;break}
    }
    camera.position.set(x+sn*arm,Math.max(.51,high+pitch*arm),z+cs*arm)
    camera.rotation.order='YXZ'
    camera.rotation.y=yaw;camera.rotation.x=-(view===2?.055:onFoot?.138:view===1?.265:.185)-pitch
    if(view!==2)camera.rotation.x-=framing.tilt
    sky(x,z,elapsed);streets(x,z);town(x,z)
    // Advance the signal clock before traffic reads it for this frame.
    props(x,z,elapsed,mobile&&performanceMode?camera:null)
    fountains(x,z,elapsed)
    traffic(x,z,dt,onFoot?car.rotation.y:a,onFoot?car.position:null);locals(x,z,elapsed);people(x,z,dt)
    forest(x,z,camera,performanceMode)
    walker.visible=onFoot&&view!==2
    car.visible=onFoot||view!==2
    snow?.(camera,elapsed,performanceMode)
    renderer.render(scene,camera);nav.pointTo(camera)
  }
  function screen(next){
    help.clear()
    state=next;keys.clear();touch.clear();orbit.clear();$('toast').hidden=true;$('discovery').hidden=true
    for(const name of ['pause','map'])$(name).hidden=name!==next
    if(next==='pause'){
      $('stats').textContent=nav.progress()+'  ·  '+(total/1609.344).toFixed(2)+' mi traveled'
      nav.showAchievements()
      // Standard Google Maps URL. No external request until the player follows the link.
      const lat=(38.05-camera.position.z/111010).toFixed(6),lon=(-85.545+camera.position.x/87770).toFixed(6)
      const heading=(((-camera.rotation.y*180/Math.PI)%360+360)%360).toFixed(1)
      $('streetView').href='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+','+lon+'&heading='+heading+'&pitch=0&fov=85'
    }
    viewHidden=false;$('hud').hidden=!!next;$('show').hidden=true
    audio.pause(!!next)
    document.activeElement?.blur()
  }
  function canPlace(x,z,a,foot=false){
    if(foot){
      const dx=x-car.position.x,dz=z-car.position.z,s=Math.sin(car.rotation.y),c=Math.cos(car.rotation.y)
      if(Math.abs(dx*c-dz*s)<1.27&&Math.abs(dx*s+dz*c)<2.56)return false
      return !index.hit(x,z,.31)&&!traffic.hit(x,z,.31)
    }
    return carDiscsClear(x,z,a,(u,v,r)=>index.hit(u,v,r)||traffic.hit(u,v,r))
  }
  function travel(x,z,look=false,front=null,inbound=false){
    const [nearX,nearZ,targetX,targetZ]=front||[x,z,x,z]
    // A neighborhood gateway has a preferred direction of travel. Arrive
    // between its piers facing into the neighborhood, even after a U-turn.
    const heading=inbound?Math.atan2(nearX-targetX,nearZ-targetZ):player.a
    let spot
    for(const main of [true,false]){
      const near=index.nearest(nearX,nearZ,main)
      if(main&&near.d>(look?Math.max(32,index.nearest(x,z).d+8):85))continue
      for(const h of recoveryLanes(near)){
        const dir=h.r.oneway||-h.dx*Math.sin(heading)-h.dz*Math.cos(heading)>=0?1:-1
        const angle=Math.atan2(-h.dx*dir,-h.dz*dir)
        const bias=h.r.oneway?0:laneBias(h.r,h.x,h.z,h.dx*dir)*dir
        const u=clamp(h.x-h.dz*bias,-2990,2990),v=clamp(h.z+h.dx*bias,-3290,2990)
        if(canPlace(u,v,angle)){
          spot={x:u,z:v,a:angle}
          break
        }
      }
      if(spot)break
    }
    Object.assign(player,spot||startingPose,{onFoot:false,speed:0})
    // Return to road can also put the car directly in front of traffic
    // with too little room to brake, even a few metres from the old pose.
    traffic.arrive(player)
    car.position.set(player.x,.03,player.z);car.rotation.set(0,player.a,0)
    drag=pitch=steering=slip=0;camAngle=player.a
    if(look&&Math.hypot(player.x-x,player.z-z)>8){
      const bearing=Math.atan2(player.x-targetX,player.z-targetZ)
      drag=delta(bearing,player.a);lastDrag=elapsed-1
      view=1
    }
    $('dash').hidden=false;$('mobileExit').textContent='Exit Car'
  }
  function foot(){
    if(player.onFoot){
      if(Math.hypot(player.x-car.position.x,player.z-car.position.z)>5)return mobile?help.offer('Move closer to your car'):toast('Move closer to the car or press R')
      player.x=car.position.x;player.z=car.position.z;player.a=car.rotation.y;player.onFoot=false
    }else{
      if(Math.abs(player.speed)>2.5)return toast('Stop the car to get out')
      let ok=false
      for(const d of [-1.8,1.8,-2.8,2.8]){
        const x=player.x+Math.cos(player.a)*d,z=player.z-Math.sin(player.a)*d
        if(canPlace(x,z,player.a,true)){player.x=x;player.z=z;ok=true;break}
      }
      if(!ok)return toast('Find space to open the door')
      player.onFoot=true
    }
    help.clear()
    view=drag=pitch=player.speed=steering=slip=0
    $('dash').hidden=player.onFoot;$('mobileExit').textContent=player.onFoot?'Enter Car':'Exit Car'
    if(!mobile)toast(player.onFoot?'Walk with WASD · Shift to run · F to enter':'Back in the car')
    $('hints').hidden=true
  }
  const nav=navigatorUI({roads,buildings,places,trees,player,index,car,travel,screen,toast,audio,mobile,
    encounterLocations:{
      'mr-whiskers':()=>updateTabby.position,'nice-old-dudes-bp':()=>bpEncounter,'biscuit-shift':()=>dqEncounter,
      'donut-duty':()=>dunkinPoliceEncounter,'tirelessly-waiting':()=>tireVisit,'best-pizza-in-town':()=>hometownPizzaEncounter,
      'tires-tomorrow':()=>tireDriveBy,'ice-cream-machine-down':()=>mcdonaldsManagerEncounter,
      'santa-spotter':()=>sleigh?.visible?sleigh.position:null,
    }})
  $('quality').onclick=()=>{
    setQuality(!performanceMode)
    size();render(0)
  }
  const reset=()=>{travel(player.x,player.z);screen('');toast('Back on the road')}
  const toggleSound=()=>{
    const active=audio.toggle()
    $('volume').setAttribute('href',active?'#soundIcon':'#muteIcon')
    toast(active?'Sound on':'Sound off')
  }
  const cycle=()=>{view=(view+1)%3;drag=pitch=0;camAngle=player.a;toast(['Chase camera','Wide camera','First person'][view])}
  const hide=()=>{viewHidden=!viewHidden;if(viewHidden){touch.clear();help.clear()};$('hud').hidden=viewHidden;$('show').hidden=!viewHidden}
  $('show').onclick=hide
  $('roadReturn').onclick=reset
  $('return').onclick=reset;$('mobileExit').onclick=foot
  $('pauseBtn').onclick=()=>screen('pause');$('play').onclick=()=>screen('')
  $('camBtn').onclick=cycle;$('soundBtn').onclick=toggleSound
  function unlockSound(e){
    if(e.isTrusted&&!e.target.closest?.('#soundBtn'))audio.unlock()
  }
  document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')unlockSound(e)},true)
  document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')unlockSound(e)},true)
  document.addEventListener('click',unlockSound,true)
  $('extract').onclick=()=>{
    const a=document.createElement('a')
    a.download='Mount-Washington-map.json'
    a.href=URL.createObjectURL(new Blob([JSON.stringify({license:'ODbL 1.0 © OpenStreetMap contributors, Overture Maps Foundation, Microsoft, FEMA / ORNL, KyFromAbove, USDA NAIP. Coordinates in meters x east from -85.545, z south from 38.05.',roads,buildings:buildingData(),places,trees,parking,water,paths,details,furniture})],{type:'application/json'}))
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
  addEventListener('keydown',e=>{
    if(graphics.lost||e.ctrlKey||e.metaKey||e.altKey||(e.target.tagName==="INPUT"&&e.code!=="Escape"))return
    const code=e.code
    if(code==='Space'||code.startsWith('Arrow'))e.preventDefault()
    if(e.repeat)return
    if(e.isTrusted&&code!=='KeyV'&&code!=='Escape')audio.unlock()
    if(code==='Escape'||code==='KeyP')return screen(state?'':'pause')
    if(code==='KeyM')return state==='map'?screen(''):nav.open()
    if(state)return
    keys.add(code)
    switch(code){
      case 'KeyF':foot();break
      case 'KeyR':reset();break
      case 'KeyV':toggleSound();break
      case 'KeyB':if(!player.onFoot)audio.horn();break
      case 'KeyC':cycle();break
      case 'KeyH':hide();break
    }
  })
  addEventListener('keyup',e=>keys.delete(e.code))
  const touch=bindTouchControls({
    doc:document,win:window,buttons:document.querySelectorAll('#touch [data-key]'),
    onInterrupt:()=>{keys.clear();orbit.clear()}
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!state)screen('pause')})
  addEventListener('pagehide',event=>{if(event.persisted&&!state)screen('pause')})
  const orbit=bindCameraOrbit(renderer.domElement,window,(x,y)=>{
    const dx=x*.006
    if(player.onFoot){player.a+=dx;camAngle+=dx}
    else drag+=dx
    pitch=clamp(pitch+y*.0035,-.21,.54)
    lastDrag=elapsed
  })
  const has=(a,b)=>Number(keys.has(a)||keys.has(b)||touch.has(a)||touch.has(b))
  let touchDriving=false
  function physics(dt){
    const turn=has('KeyA','ArrowLeft')-has('KeyD','ArrowRight')
    const gas=has('KeyW','ArrowUp')-has('KeyS','ArrowDown')
    const {x,z,a,speed:v,onFoot}=player
    const hand=keys.has('Space'),ab=Math.abs(v)
    // Remember touch through the coast after the last finger lifts.
    if(gas||turn||hand)touchDriving=!hand&&
      (touch.has('KeyW')||touch.has('KeyS')||touch.has('KeyA')||touch.has('KeyD'))
    let speed=v,heading=a
    bumpTimer-=dt;throttle=gas!==0;brake=hand||gas*v<0
    if(onFoot){
      speed=touchDriving?touchWalk(v,gas,dt):gas*(mobile||has('ShiftLeft','ShiftRight')?5.6:2.2)
      heading+=turn*(touchDriving?(gas?1.75:2.1):2.39)*dt
    }else{
      const h=index.nearest(x,z)
      const paved=h.d<h.r.width*.5+1.4
      const accel=(paved?8.5:5.7)/(1+ab*.019)
      const force=brake?0:gas*(gas<0?5:accel)
      const dragForce=(hand?16:brake?13:.68)+ab*ab*(paved?.00167:.021)
      speed=Math.sign(v)*Math.max(0,ab-dragForce*dt)+force*dt
      speed=clamp(speed,-12,52)
      if(touchDriving){
        steering=touchSteer(steering,turn,dt)
        speed=touchSpeed(v,speed,gas,steering,dt)
      }else steering+=(turn-steering)*(1-Math.exp(-dt*(turn?7:10)))
      const yaw=steering*Math.sign(speed)*Math.min(ab*.238,2.0/(1+ab*.033))*(hand?1.42:1)
      heading+=yaw*dt
      slip+=((hand&&ab>5?-.39:-.04)*yaw-slip)*(1-Math.exp(-dt*(hand?4:7)))
      car.rotation.z+=(clamp(yaw*v*.0025,-.045,.045)-car.rotation.z)*dt*7
      car.rotation.x+=((brake&&ab>2?-.018:gas*.008)-car.rotation.x)*dt*7
      car.userData.brakeLights.emissiveIntensity=brake?4.2:.45
    }
    const dx=-Math.sin(heading+slip)*speed*dt,dz=-Math.cos(heading+slip)*speed*dt
    const next=onFoot
      ? (canPlace(x+dx,z+dz,heading,true)?{x:x+dx,z:z+dz,a:heading}:null)
      : resolveCarMotion({from:player,to:{x:x+dx,z:z+dz,a:heading},gas,dt,
        clear:p=>canPlace(p.x,p.z,p.a),
        staticClear:p=>carDiscsClear(p.x,p.z,p.a,index.hit),escapes:traffic.escapes})
    if(next){
      player.x=next.x;player.z=next.z;player.a=next.a
      total+=next.escaping?Math.hypot(next.x-x,next.z-z):Math.abs(speed)*dt
      if(next.escaping){
        if(ab>2&&bumpTimer<=0){audio.bump();bumpTimer=.65}
        speed=gas*Math.min(Math.abs(speed),1.8);slip=0
      }
    }else if(onFoot){
      player.a=heading
      if(canPlace(x+dx,z,heading,true))player.x+=dx
      else if(canPlace(x,z+dz,heading,true))player.z+=dz
      else speed=0
    }else{
      if(ab>2&&bumpTimer<=0){
        audio.bump();bumpTimer=.65
        if(Math.abs(x)>2985||z>2985||z< -3285)toast(mobile?'Edge of the map · Turn around':'Edge of the map · Turn around or press R')
      }
      speed=-v*.18;slip=0
    }
    // Only a held touch pedal can offer help. Braking and ordinary
    // slow driving leave the HUD alone, even next to a wall.
    const pedal=Number(touch.has('KeyW'))-Number(touch.has('KeyS'))
    help.update(dt,gas===pedal?pedal:0,!next,onFoot,player.x-x,player.z-z)
    player.speed=speed
    if(total>13)$('hints').hidden=true
    if(!orbit.active&&elapsed-lastDrag>1.5&&ab>.5){
      drag=delta(drag,0)*Math.exp(-dt*3);pitch*=Math.exp(-dt*3)
    }
  }
  for(let i=0;i<=48;i++){
    const t=Math.PI*(-.62+i*1.24/48),s=Math.sin(t),c=Math.cos(t),r=i%4?98:102
    $('ticks').insertAdjacentHTML('beforeend','<line stroke="'+(i>=41?'#ffb92e':'#ffffffe0')+'" stroke-width="'+(i%4?1:2.3)+'" x1="'+(105+s*94)+'" y1="'+(114-c*94)+'" x2="'+(105+s*r)+'" y2="'+(114-c*r)+'"/>')
  }
  function dash(){
    const v=Math.abs(player.speed)
    $('speed').textContent=Math.round(v*2.23694)
    $('gear').textContent=v<.1?'N':player.speed<0?'R':1+[12.7,20.7,30.5,40.4].filter(n=>v>n).length
    $('arc').style.strokeDashoffset=100-Math.min(100,2+v*1.9)
  }
  await step(9)
  started=true
  render(0);nav.tick(0);dash()
  await step(10)
  $('loading').hidden=true
  last=performance.now()
  let frames=0,avg=.016
  function animate(now){
    requestAnimationFrame(animate)
    const raw=(now-last)/1000;last=now
    if(graphics.lost||document.hidden)return
    if(winter.value&&Date.now()>=christmasEndsAt){
      winter.value=false
      traffic.retireSanta()
      if(state==='pause')nav.showAchievements()
      if(state)render(0)
    }
    if(state){
      if(pendingResize)render(0)
      return
    }
    let dt=clamp(raw,0,.12)
    if(++frames>12){
      avg+=(dt-avg)*.05
      if(frames%60===0){
        const before=scale
        if(avg>.041)scale=Math.max(.66,scale-.12)
        else if(avg<.018)scale=Math.min(1,scale+.08)
        if(scale!==before)size()
      }
    }
    for(let rem=dt;rem>0;rem-=1/90)physics(Math.min(rem,1/90))
    audio.update(dt,player.speed,throttle,Math.abs(slip)>.13,player.onFoot)
    updateTabby(dt,player)
    updateFlockCameras(dt,player)
    for(const group of regularGroups)group.visible=Math.hypot(player.x-group.position.x,player.z-group.position.z)<90
    dash();nav.tick(dt);render(dt)
  }
  requestAnimationFrame(animate)
}
init().catch(e=>{
  console.error(e)
  // A late context restore cannot resume a rejected startup.
  graphics?.dispose()
  $('loading').hidden=false
  $('progress').hidden=true
  $('loading').querySelector('span').textContent=/WebGL/i.test(e.message)
    ?'Graphics unavailable. This game needs WebGL 2. Close other tabs and try again.'
    :'The game could not finish loading. Close other tabs and try again.'
  $('retryGame').hidden=false
})
