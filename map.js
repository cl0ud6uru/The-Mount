import {siteFor} from './business/index.js'
import {createEncounterAchievements} from './achievements.js'
import {Vector3} from 'three'
import {createRouter} from './routing.js'
import {clamp} from './physics.js'
import {water} from './water.js'
import paths from './data/paths.json' with {type:'json'}
const $=id=>document.getElementById(id)
const gold='#ffbe31',cyan='#58e5ff',bg='#172b30',ink='#09171e'
function tile(roads,buildings,trees,mobile,c=document.createElement('canvas')){
  // Only the static background is sampled at half resolution on phones.
  // Repaint the same backing store after a 2D context restoration.
  const w=mobile?1800:3600,h=mobile?1890:3780
  if(c.width!==w)c.width=w
  if(c.height!==h)c.height=h
  const ctx=c.getContext('2d',{alpha:false})
  ctx.setTransform(1,0,0,1,0,0)
  ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
  ctx.scale(c.width/6000,c.width/6000);ctx.translate(3000,3300)
  ctx.fillStyle='#1a3a34'
  for(const [x,z,r] of trees){
    ctx.beginPath();ctx.arc(x,z,r*.94,0,Math.PI*2);ctx.fill()
  }
  function draw(p){
    ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i])
  }
  ctx.fillStyle='#256280'
  for(const p of water){ctx.beginPath();draw(p);ctx.fill()}
  for(const b of buildings){
    if(siteFor(b)?.cleared)continue
    ctx.beginPath()
    if(b.outlines)for(const p of b.outlines)draw(p)
    else draw(b.p)
    ctx.fillStyle=b.type==='house'?'#40545a':b.name?'#67787c':'#526268'
    ctx.fill()
  }
  ctx.lineCap=ctx.lineJoin='round'
  const lines=[...paths,...roads]
  for(let i=0;i<=3;i++)for(const r of lines){
    const kind=!r.lanes?0:r.type==='service'?1:/residential|living|unclassified/.test(r.type)?2:3
    if(i!==kind)continue
    ctx.lineWidth=Math.max(2.5,r.width)
    ctx.strokeStyle=['#466060','#607179','#adbbc1','#f6f6ee'][i]
    ctx.beginPath();draw(r.p);ctx.stroke()
  }
  return c
}
function arrow(ctx,x,z,theta,size){
  ctx.save();ctx.translate(x,z);ctx.rotate(-theta);ctx.scale(size,size)
  ctx.shadowColor='#000b';ctx.shadowBlur=6
  ctx.beginPath();ctx.moveTo(0,-1.4);ctx.lineTo(.91,.89);ctx.lineTo(0,.53);ctx.lineTo(-.91,.89);ctx.closePath()
  ctx.fillStyle=cyan;ctx.lineWidth=.22;ctx.strokeStyle='white';ctx.stroke();ctx.fill()
  ctx.restore()
}

const searchText=s=>s.toLowerCase().replace(/mt[.]? |mount /g,'').replace(/[^a-z0-9]/g,'')
// Addresses use the abbreviated street name. Accept the spelling on the map too.
const addressText=s=>searchText(s.replace(/\b(north|south)\b/gi,d=>d[0])
  .replace(/\b(suite|ste|unit)\b(?=\.?\s*#?\w)/gi,'')
  .replace(/\broad\b/gi,'Rd').replace(/\blane\b/gi,'Ln').replace(/\bstreet\b/gi,'St'))
export function searchPlaces(items,query,defaults=[]){
  const q=searchText(query.trim())
  if(!q)return defaults
  const address=/^\d/.test(q)?addressText(query):null
  // Enter selects the first button. Keep the original order within each group.
  const exact=[],prefix=[],other=[]
  for(const p of items){
    const name=searchText(p.name)
    if(name===q)exact.push(p)
    else if(name.startsWith(q))prefix.push(p)
    else if(name.includes(q)||[p.aliases,p.address].some(s=>s&&searchText(s).includes(q))||
      (address&&p.address&&addressText(p.address).includes(address)))other.push(p)
  }
  return [...exact,...prefix,...other]
}

// Keep the existing street order and representative road. A middle survey
// vertex can be shared by two streets or be the end of a two-point road.
// Slide it along this street far enough to leave room for lane retries.
export function streetTargets(roads){
  const seen=new Set(),junctions=new Set(),labels=new Set(),result=[]
  const streets=roads.filter(r=>r.type!=='service')
  for(const r of streets)for(const p of r.p){
    const key=p.join()
    if(seen.has(key))junctions.add(key)
    seen.add(key)
  }
  for(const {name,type,p} of streets.sort((a,b)=>b.p.length-a.p.length)){
    if(!name||labels.has(name))continue
    labels.add(name)
    const middle=Math.floor(p.length/2),distance=[0]
    for(let j=1;j<p.length;j++){
      distance[j]=distance[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1])
    }
    let a=middle-1,b=Math.min(middle+1,p.length-1)
    while(a>0&&!junctions.has(p[a].join()))a--
    while(b<p.length-1&&!junctions.has(p[b].join()))b++
    // At a junction use the longer adjacent block.
    if(junctions.has(p[middle].join())){
      if(distance[middle]-distance[a]>=distance[b]-distance[middle])b=middle
      else a=middle
    }
    // Up to 18 m of retries, plus clearance for a cross street.
    const margin=Math.min(24,(distance[b]-distance[a])/2)
    const at=clamp(distance[middle],distance[a]+margin,distance[b]-margin)
    let [x,z]=p[middle]
    if(at!==distance[middle]){
      const j=distance.findIndex(d=>d>=at)
      const t=(at-distance[j-1])/(distance[j]-distance[j-1])
      x=p[j-1][0]+t*(p[j][0]-p[j-1][0])
      z=p[j-1][1]+t*(p[j][1]-p[j-1][1])
    }
    // Keep labels for road fragments entirely outside the playable bounds.
    const mapOnly=Math.abs(x)>2990||z< -3290||z>2990
    result.push({x,z,name,major:/trunk|primary|secondary|tertiary/.test(type),mapOnly})
  }
  return result
}

export function navigatorUI({roads,buildings,trees,places,player,index,car,travel,screen,toast,audio,encounterLocations,mobile=false}){
  const layer=tile(roads,buildings,trees,mobile),route=createRouter(roads)
  const radar=$('radar').getContext('2d'),atlas=$('atlas'),full=atlas.getContext('2d')
  const stops=places.slice(0,35)
  const repeated=new Set(places.filter((p,i)=>places.some((q,j)=>i!==j&&p.name===q.name)).map(p=>p.name))
  const label=p=>p.address&&repeated.has(p.name)?p.name+' · '+p.address:p.name
  const visited=new Set(),achievements=createEncounterAchievements(encounterLocations)
  const roadNames=streetTargets(roads)
  try{for(const i of JSON.parse(localStorage.getItem('ky.drive.stops')||'[]'))visited.add(i)}catch{}
  let dest=null,line=[],mx=0,mz=0,zoom=1,ratio=1,timer=0,lastRouteX=Infinity,lastRouteZ=Infinity
  let showTimer,prevDist=Infinity,achievementUntil=0,deferredLandmark
  const queuedAchievements=[]
  const discoveryDuration=3100
  let trip=null
  // Discovery includes the nearest road outside large sites such as the stadium.
  const radius=new Map(stops.map(p=>[p,Math.max(36,Math.min(index.nearest(p.x,p.z).d+10,125))]))
  const reach=p=>radius.get(p)||14
  // An approach faces the public entrance where the closest lane is behind
  // a building. The map destination stays on the landmark itself.
  const arrived=(p,x,z)=>Math.hypot(p.x-x,p.z-z)<reach(p)||
    (p.front && Math.hypot(p.front[0]-x,p.front[1]-z)<9)
  function setDest(p,nextStop=false){
    if(!nextStop)trip=null
    dest=p;line=[];lastRouteX=Infinity;prevDist=Infinity
    $('target').hidden=!dest
    $('dest').hidden=!dest
    if(dest){
      $('targetName').textContent=label(p)
      calcRoute()
    }
    updateList()
    if(!$('map').hidden)drawMap()
  }
  function calcRoute(){
    if(!dest)return
    const [tx,tz]=dest.front||[dest.x,dest.z]
    line=route(player.x,player.z,tx,tz)
    lastRouteX=player.x;lastRouteZ=player.z
    let d=0,partial=false
    if(line.length){
      const last=line[line.length-1]
      const gap=Math.hypot(last[0]-tx,last[1]-tz)
      if(gap>20){d+=gap;partial=roadNames.includes(dest)}
    }
    // Some clipped streets connect only beyond the map boundary.
    const action=partial?'Drive partway':'Drive route'
    if($('go').textContent!==action)$('go').textContent=action
    for(let i=1;i<line.length;i++)d+=Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1])
    d=Math.max(d,Math.hypot(tx-player.x,tz-player.z))
    if(Math.abs(prevDist-d)>.3){
      prevDist=d
      const format=d>245?(d/1609.344).toFixed(1)+' mi':Math.ceil(d*3.28084)+' ft'
      const lead=line.find(([x,z])=>Math.hypot(player.x-x,player.z-z)>14)
      const facing=lead&&-(lead[0]-player.x)*Math.sin(player.a)-(lead[1]-player.z)*Math.cos(player.a)
      const hint=facing < -10?'↶  ':''
      $('dest').textContent=(trip?trip.current+'/'+trip.count+'  ·  ':'')+hint+dest.name.replace('Mt. Washington ','')
      const s=document.createElement('strong');s.textContent=format
      $('dest').append(s)
    }
  }
  const buttons=stops.map((s,i)=>{
    const b=document.createElement('button')
    b.innerHTML='<svg><use href="#pin"/></svg>'
    b.append(label(s))
    b.onclick=()=>{mx=s.x;mz=s.z;zoom=Math.max(zoom,.7);setDest(s);search.blur()}
    $('list').append(b)
    return b
  })
  const search=$('find')
  const searchable=[...places,...roadNames.filter(p=>!p.mapOnly)]
  function results(){
    const options=searchPlaces(searchable,search.value,stops)
    $('list').replaceChildren()
    for(const p of options){
      const i=stops.indexOf(p)
      if(i>=0){$('list').append(buttons[i]);continue}
      const el=document.createElement('button')
      el.innerHTML='<svg><use href="'+(p.type?'#pin':'#mapIcon')+'"/></svg>'
      el.append(label(p))
      el.onclick=()=>{mx=p.x;mz=p.z;zoom=Math.max(zoom,.84);setDest(p);search.blur()}
      $('list').append(el)
    }
    if(!options.length)$('list').textContent='No matching local streets or places'
    $('list').scrollTop=0
  }
  search.oninput=results
  search.onkeydown=e=>{if(e.key==='Enter'){$('list').querySelector('button')?.click();search.blur()}}
  function updateList(){
    $('visited').textContent=visited.size+' / '+stops.length+' DISCOVERED'
    buttons.forEach((b,i)=>{
      b.classList.toggle('done',visited.has(i));b.classList.toggle('selected',dest===stops[i])
    })
  }
  function draw(ctx,x,z,scale,big=false){
    const {width:w,height:h}=ctx.canvas,k=big?ratio:2.15
    ctx.setTransform(1,0,0,1,0,0)
    ctx.fillStyle=ink;ctx.fillRect(0,0,w,h)
    const px=n=>w/2+(n-x)*scale,pz=n=>h/2+(n-z)*scale
    ctx.drawImage(layer,px(-3000),pz(-3300),6000*scale,6300*scale)
    if(big){
      ctx.strokeStyle='#b8efff11';ctx.lineWidth=1
      ctx.beginPath()
      for(let i=-3000;i<=3000;i+=500){
        ctx.moveTo(px(i),pz(-3300));ctx.lineTo(px(i),pz(3000))
        ctx.moveTo(px(-3000),pz(i));ctx.lineTo(px(3000),pz(i))
      }
      ctx.stroke()
      ctx.textAlign='center';ctx.textBaseline='middle'
      const used=[]
      for(const {x:a,z:b,name,major} of roadNames){
        if(zoom<(major?.12:1.1))continue
        const u=px(a),v=pz(b)
        if(u<0||u>w||v<0||v>h||used.some(([xx,yy])=>Math.abs(xx-u)<130*k&&Math.abs(yy-v)<26*k))continue
        used.push([u,v])
        ctx.font=(major?14:12)*k+'px Barlow'
        ctx.fillStyle=major?'white':'#ccdae3';ctx.strokeStyle='#111d26df';ctx.lineWidth=3.5*k
        ctx.strokeText(name,u,v);ctx.fillText(name,u,v)
      }
    }
    if(line.length>1){
      ctx.lineJoin=ctx.lineCap='round'
      ctx.beginPath()
      for(const [a,b] of line)ctx.lineTo(px(a),pz(b))
      ctx.strokeStyle=ink;ctx.lineWidth=k*6;ctx.stroke()
      ctx.strokeStyle=gold;ctx.lineWidth=k*3.4;ctx.stroke()
      const end=line.at(-1)
      if(dest&&Math.hypot(end[0]-dest.x,end[1]-dest.z)>18){
        ctx.beginPath();ctx.moveTo(px(end[0]),pz(end[1]));ctx.lineTo(px(dest.x),pz(dest.z))
        ctx.setLineDash([3*k,5*k]);ctx.lineWidth=k*2;ctx.stroke();ctx.setLineDash([])
      }
    }
    function marker(a,b,color,r){
      ctx.beginPath();ctx.arc(px(a),pz(b),r*k,0,Math.PI*2)
      ctx.fillStyle=color;ctx.fill()
      ctx.strokeStyle=ink;ctx.lineWidth=k*1.5;ctx.stroke()
    }
    for(let i=0;i<stops.length;i++){
      const p=stops[i]
      marker(p.x,p.z,visited.has(i)?cyan:gold,big?5.6:3.9)
    }
    if(dest){
      marker(dest.x,dest.z,'white',9)
      marker(dest.x,dest.z,gold,5)
    }
    if(player.onFoot){
      marker(car.position.x,car.position.z,ink,7)
      ctx.fillStyle='white';ctx.textAlign='center';ctx.font=12*k+'px Tall';ctx.fillText('F',px(car.position.x),pz(car.position.z)+k*4)
    }
    arrow(ctx,px(player.x),pz(player.z),player.a,k*10)
  }
  function drawMap(){
    ratio=Math.min(2,devicePixelRatio)
    const w=Math.floor(atlas.clientWidth*ratio),h=Math.floor(atlas.clientHeight*ratio)
    if(!w||!h)return
    // Canvas dimension assignments reset the drawing state and can allocate
    // a new backing store even if the size did not change.
    if(atlas.width!==w)atlas.width=w
    if(atlas.height!==h)atlas.height=h
    full.save()
    draw(full,mx,mz,zoom*ratio,true)
    full.restore()
  }
  function open(){
    screen('map');search.value='';results();updateList()
    mx=player.x;mz=player.z;zoom=Math.max(.15,Math.min(atlas.clientWidth,atlas.clientHeight)/2650)
    drawMap()
  }
  function changeScale(factor,u=0,v=0){
    const old=zoom
    zoom=clamp(zoom*factor,.06,3.6)
    mx=clamp(mx+u*(1/old-1/zoom),-3000,3000);mz=clamp(mz+v*(1/old-1/zoom),-3300,3000)
    drawMap()
  }
  $('plus').onclick=()=>changeScale(1.7)
  $('minus').onclick=()=>changeScale(1/1.7)
  $('locate').onclick=()=>{mx=player.x;mz=player.z;drawMap()}
  $('mapBtn').onclick=$('nav').onclick=$('mini').onclick=open
  $('close').onclick=$('go').onclick=()=>screen('')
  $('clear').onclick=()=>setDest(null)
  $('fast').onclick=()=>{
    const p=dest
    if(!p)return
    if(!travel(p.x,p.z,true,p.front,p.inbound)){
      toast('Fast travel blocked. Follow the route or choose another stop.')
      return
    }
    if(!trip&&arrived(p,player.x,player.z))setDest(null)
    screen('');timer=0
    if(!stops.includes(p)||visited.has(stops.indexOf(p)))toast('Near '+p.name)
  }
  atlas.onwheel=e=>{
    e.preventDefault()
    changeScale(Math.exp(-.002*e.deltaY),e.offsetX-atlas.clientWidth/2,e.offsetY-atlas.clientHeight/2)
  }
  let pan=null
  atlas.onpointerdown=e=>{atlas.setPointerCapture(e.pointerId);pan={x:e.clientX,y:e.clientY,mx,mz}}
  atlas.onpointermove=e=>{
    if(!pan)return
    mx=clamp(pan.mx-(e.clientX-pan.x)/zoom,-3000,3000);mz=clamp(pan.mz-(e.clientY-pan.y)/zoom,-3300,3000);drawMap()
  }
  atlas.onpointercancel=()=>pan=null
  atlas.onpointerup=e=>{
    if(!pan)return
    const d=Math.hypot(e.clientX-pan.x,e.clientY-pan.y)
    pan=null
    if(d>7)return
    search.blur()
    const x=mx+(e.offsetX-atlas.clientWidth/2)/zoom,z=mz+(e.offsetY-atlas.clientHeight/2)/zoom
    if(Math.abs(x)>2995||z < -3295||z>2995)return
    let near=null,best=15/zoom
    for(const p of stops){
      const l=Math.hypot(x-p.x,z-p.z)
      if(l<best){best=l;near=p}
    }
    setDest(near||{x,z,name:'Waypoint'})
  }
  let radarView=null
  const invalidateRadar=()=>{radarView=null}
  radar.canvas.addEventListener('contextrestored',invalidateRadar)
  function refreshMaps(){
    invalidateRadar()
    if(!document.hidden&&!$('map').hidden)drawMap()
  }
  layer.addEventListener('contextrestored',()=>{
    tile(roads,buildings,trees,mobile,layer)
    refreshMaps()
  })
  atlas.addEventListener('contextrestored',refreshMaps)
  document.addEventListener('visibilitychange',refreshMaps)
  addEventListener('pageshow',refreshMaps)
  addEventListener('resize',refreshMaps)
  function advance(){
    if(!trip)return
    if(!trip.remaining.length){
      const name=trip.name
      setDest(null);toast(name+' complete!');audio.chime();return
    }
    trip.current++
    setDest(stops[trip.remaining.shift()],true)
  }
  function startTrip(name,order){
    trip={name,remaining:order,current:0,count:order.length}
    advance();screen('');toast(name+' · Follow the gold route')
  }
  $('tour').onclick=()=>startTrip('Downtown tour',[3,5,4,1,0])
  $('parks').onclick=()=>startTrip('Parks tour',[10,11,9,8,7])
  const point=new Vector3(),marker=$('marker')
  function pointTo(camera){
    if(dest)point.set(dest.x,6,dest.z).project(camera)
    if(!dest||point.z<0||point.z>1||Math.abs(point.x)>.94||Math.abs(point.y)>.68){
      if(!marker.hidden)marker.hidden=true
      return
    }
    if(marker.hidden)marker.hidden=false
    marker.style.left=(50+point.x*50)+'%';marker.style.top=(50-point.y*50)+'%'
  }
  function showAchievements(){
    const list=achievements.list()
    $('achievementCount').textContent=list.filter(a=>a.unlocked).length+' / '+list.length
    $('achievementList').replaceChildren(...list.map(({name,unlocked})=>{
      const item=document.createElement('li')
      item.textContent=name+' · '+(unlocked?'Unlocked':'Not yet found')
      return item
    }))
  }
  function showDiscovery(tag,name,detail=''){
    audio.chime()
    $('discoveryTag').textContent=tag
    $('discoverName').textContent=name
    $('discoveryDetail').textContent=detail
    $('discoveryDetail').hidden=!detail
    $('discovery').hidden=false
    clearTimeout(showTimer);showTimer=setTimeout(()=>$('discovery').hidden=true,discoveryDuration)
  }
  function canApproach(p,target){
    const steps=Math.ceil(Math.hypot(target.x-p.x,target.z-p.z)/.35)
    for(let i=1;i<steps;i++){
      const t=i/steps
      if(index.hit(p.x+(target.x-p.x)*t,p.z+(target.z-p.z)*t,.08,true))return false
    }
    return true
  }
  function tick(dt){
    timer-=dt;if(timer>0)return
    timer=.075
    const {x,z,a,speed}=player
    if(dest){
      if(Math.hypot(x-lastRouteX,z-lastRouteZ)>5)calcRoute()
      if(trip&&arrived(dest,x,z)){advance()}
      else if(!trip&&arrived(dest,x,z)){
        if(!stops.includes(dest)||visited.has(stops.indexOf(dest)))toast('Arrived near '+dest.name)
        setDest(null)
      }
    }
    const now=performance.now(),achievement=achievements.check(player,canApproach)
    if(achievement)queuedAchievements.push(achievement)
    if(queuedAchievements.length&&now>=achievementUntil){
      const next=queuedAchievements.shift()
      achievementUntil=now+discoveryDuration
      showDiscovery('ACHIEVEMENT UNLOCKED',next.name,next.detail)
    }
    if(deferredLandmark&&now>=achievementUntil){
      showDiscovery(...deferredLandmark)
      deferredLandmark=null
    }else for(let i=0;i<stops.length;i++){
      const p=stops[i]
      if(!visited.has(i)&&arrived(p,x,z)){
        visited.add(i)
        try{localStorage.setItem('ky.drive.stops',JSON.stringify([...visited]))}catch{}
        const notice=[visited.size===stops.length?'ALL LANDMARKS DISCOVERED':'DISCOVERED  ·  '+visited.size+' / '+stops.length,p.name]
        if(now<achievementUntil)deferredLandmark=notice
        else showDiscovery(...notice)
        break
      }
    }
    // A route edit always replaces line. Keep processing discoveries and
    // encounters above even when the player is waiting in one place.
    const prev=radarView,parked=player.onFoot?car.position:null
    if(prev&&prev.x===x&&prev.z===z&&prev.a===a&&prev.speed===speed&&
      prev.carX===parked?.x&&prev.carZ===parked?.z&&prev.line===line&&prev.count===visited.size)return
    draw(radar,x,z,1.29/(1+Math.abs(speed)*.018))
    if(!prev||prev.a!==a){
      const direction=['N','NW','W','SW','S','SE','E','NE'][(Math.round(a*4/Math.PI)%8+8)%8]
      if($('direction').textContent!==direction)$('direction').textContent=direction
    }
    if(!prev||prev.x!==x||prev.z!==z){
      const nearby=index.nearest(x,z,true)
      const street=nearby.d>80?'Bullitt County':(nearby.r.name||'Mt. Washington').replace('North ','N. ').replace('South ','S. ').replace(' Road',' Rd').replace(' Street',' St')
      if($('streetname').textContent!==street)$('streetname').textContent=street
    }
    radarView={x,z,a,speed,carX:parked?.x,carZ:parked?.z,line,count:visited.size}
  }
  return {open,tick,pointTo,showAchievements,clear:()=>setDest(null),progress:()=>visited.size+' of '+stops.length+' landmarks discovered',stops}
}
