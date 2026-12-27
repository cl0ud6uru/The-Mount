// Optional browser regression. Install Playwright with Chromium, build, then
// run node tools/mobile-smoke.cjs. An alternate HTML path may be supplied.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const path=require('node:path'),fs=require('node:fs')
const file=process.argv[2]||'dist/Mount-Washington.html'
const url=file.startsWith('https://')?file:pathToFileURL(path.resolve(file)).href
const out='scratch/'+(process.env.SHOT_DIR||'mobile-check')
fs.mkdirSync(out,{recursive:true})
;(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,hasTouch:true,isMobile:true})
  const client=await page.context().newCDPSession(page),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))errors.push(m.text().slice(0,300))})
  page.setDefaultTimeout(60000)
  const $=s=>page.locator(s),tap=s=>$(s).tap()
  const shot=id=>page.screenshot({path:out+'/'+id+'.jpg',quality:89,scale:'css'})
  const frames=n=>page.evaluate(n=>new Promise(done=>{
   function tick(){if(--n>0)requestAnimationFrame(tick);else done()}
   requestAnimationFrame(tick)
  }),n)
  const press=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints})
  const center=async(key,id)=>{
   const b=await $('[data-key="Key'+key+'"]').boundingBox()
   assert.ok(b&&b.width>=44&&b.height>=44,'small touch target '+key)
   return {id,x:b.x+b.width/2,y:b.y+b.height/2}
  }
  const held=async keys=>{
   const actual=await page.evaluate(()=>Array.from(document.querySelectorAll('#touch button.active'),el=>el.dataset.key.slice(-1)).sort().join(''))
   assert.equal(actual,keys)
  }
  const speed=async()=>Number(await $('#speed').textContent())
  const ready=async()=>{
   await $('#loading').waitFor({state:'hidden'})
   await $('#mobileExit').waitFor()
   assert.equal(await $('#quality').textContent(),'Performance')
   await frames(4)
  }
  await page.clock.setFixedTime(new Date('2026-12-29T10:00:00-05:00'))
  await page.goto(url,{waitUntil:'domcontentloaded'})
  await ready()
  console.log('Loaded',await page.title())
  // A parked car with no waypoint should not keep rewriting its dashboard
  // or toggling the marker. Keep the animation loop running during the check.
  const writes=await page.evaluate(async()=>{
   let count=0
   const watch=new MutationObserver(items=>count+=items.length)
   for(const id of ['marker','hints','speed','gear','arc','streetname','direction'])
    watch.observe(document.getElementById(id),{attributes:true,childList:true,characterData:true,subtree:true})
   for(let i=0;i<6;i++)await new Promise(requestAnimationFrame)
   watch.disconnect()
   return count
  })
  assert.equal(writes,0,'Repeated dashboard updates while stationary')
  const gas=await center('W',1),brake=await center('S',1)
  const left=await center('A',2),right=await center('D',2)
  await shot('start')
  await press('touchStart',gas)
  await page.waitForFunction(()=>+document.querySelector('#speed').textContent>=3)
  assert.equal(await $('#gear').textContent(),'1')
  await press('touchStart',gas,left);await frames(2);await held('AW')
  await press('touchMove',gas,right);await frames(2);await held('DW')
  await press('touchMove',brake,right);await frames(2);await held('DS')
  await press('touchCancel');await frames(2);await held('')
  await page.waitForFunction(()=>document.querySelector('#speed').textContent==='0')
  // A screenshot can take hundreds of milliseconds on a phone. Capture
  // steering at a stop so a slow capture cannot drive into a parked car
  // while we are setting up the graphics restoration check.
  await press('touchStart',right);await held('D')
  await shot('steering')
  await press('touchEnd');await held('')
  await tap('#mobileExit')
  assert.equal(await $('#mobileExit').textContent(),'Enter Car')
  assert.equal(await $('[data-key="KeyW"] .walk').innerText(),'Walk')
  await shot('walking')
  await press('touchStart',gas,left);await frames(2);await held('AW')
  await press('touchEnd');await frames(2);await held('')
  await tap('#mobileExit');assert.equal(await $('#mobileExit').textContent(),'Exit Car')
  await tap('#pauseBtn');await tap('#return');await frames(4)
  await held('')
  console.log('Pedals, steering, cancellation and walking passed')
  // Use the browser-provided extension to interrupt graphics in different
  // screens. No production debug controls or private game state are needed.
  const interrupt=async()=>{
   const supported=await page.evaluate(()=>{
    const gl=document.querySelector('#game canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_lose_context')
    if(!ext)return false
    window.resumeGL=()=>ext.restoreContext()
    ext.loseContext()
    return true
   })
   assert(supported,'WEBGL_lose_context unavailable')
   await $('#loading').waitFor()
   await held('')
   await frames(4)
   await page.evaluate(()=>window.resumeGL())
   await $('#loading').waitFor({state:'hidden'})
   assert.equal(await page.locator('#game canvas').count(),1)
   assert.equal(await page.evaluate(()=>document.querySelector('#game canvas').getContext('webgl2').isContextLost()),false)
  }
  await press('touchStart',gas);await held('W')
  await interrupt()
  await press('touchEnd')
  await $('#pause').waitFor()
  await shot('restored')
  await tap('#play')
  await frames(4);await held('')
  await press('touchStart',gas)
  await page.waitForFunction(()=>+document.querySelector('#speed').textContent>=4)
  await press('touchEnd')
  console.log('Moved after restoration',await speed())
  await tap('#pauseBtn');await tap('#quality')
  assert.equal(await $('#quality').textContent(),'High detail')
  await tap('#return');await frames(4)
  await shot('high')
  await tap('#mapBtn')
  await $('#find').fill('Shelter Insurance')
  await $('#list button').first().tap()
  // Losing just the static 2D layer used to leave both maps blank even
  // though the WebGL scene and the selected destination were intact.
  const repainted=await $('#atlas').evaluate(canvas=>{
   const atlas=canvas.getContext('2d'),draw=atlas.drawImage
   let layer,paints=0
   atlas.drawImage=function(source,...rest){
    if(!layer)layer=source
    if(source===layer)paints++
    return draw.call(this,source,...rest)
   }
   try{
    canvas.dispatchEvent(new Event('contextrestored'))
    const ctx=layer.getContext('2d')
    const sample=()=>[...ctx.getImageData(layer.width/2,layer.height/2,4,4).data].join()
    const expected=sample()
    ctx.save()
    ctx.resetTransform()
    ctx.clearRect(0,0,layer.width,layer.height)
    ctx.restore()
    const cleared=sample()!==expected
    layer.dispatchEvent(new Event('contextrestored'))
    return cleared&&sample()===expected&&paints===2
   }finally{delete atlas.drawImage}
  })
  assert(repainted,'Static map did not repaint the open atlas on the same canvas')
  assert.equal(await $('#targetName').textContent(),'Shelter Insurance')
  await interrupt()
  await $('#map').waitFor()
  assert.equal(await $('#targetName').textContent(),'Shelter Insurance')
  await tap('#fast');await ready()
  await shot('insurance')
  assert.match(await $('#streetname').innerText(),/Snapp/)
  // Simulate the orientation notification preceding any native touch
  // cancellation. Both contacts are still held when the event arrives.
  await press('touchStart',gas,left);await held('AW')
  await page.evaluate(()=>window.dispatchEvent(new Event('orientationchange')))
  await held('')
  await page.setViewportSize({width:844,height:390})
  await press('touchEnd');await held('')
  await frames(6);await shot('landscape')
  await tap('#pauseBtn');await shot('landscape-help')
  await tap('#play')
  await press('touchStart',await center('W',1))
  await page.waitForFunction(()=>+document.querySelector('#speed').textContent>=3)
  await press('touchEnd');await held('')
  for(const [width,height] of [[320,568],[768,1024],[390,844]]){
   await page.setViewportSize({width,height});await frames(4)
   for(const key of 'ADSW')await center(key,1)
   await shot('size-'+width)
  }
  assert.deepEqual(errors,[])
  console.log('Restored map destination, rotated layout, movement and controls passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
