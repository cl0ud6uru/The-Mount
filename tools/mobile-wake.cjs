// Optional Playwright check. Run node tools/mobile-wake.cjs [built HTML].
// Page transitions and visibility are synthetic. WebGL loss and touch are real.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const file=process.argv[2]||'dist/Mount-Washington.html'
const url=file.startsWith('https://')?file:pathToFileURL(file).href
;(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:3,hasTouch:true,isMobile:true})
  const cdp=await page.context().newCDPSession(page),errors=[]
  const fault='Injected wake draw failure'
  let caught=0
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
   if(m.type()!=='error'||m.text().includes('favicon'))return
   if(m.text().includes(fault))caught++
   else errors.push(m.text().slice(0,240))
  })
  const $=s=>page.locator(s),gas=$('[data-key="KeyW"]')
  const ready=async()=>{
   await $('#loading').waitFor({state:'hidden'})
   await gas.waitFor()
   assert.equal(await $('#game canvas').count(),1)
  }
  const touch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
  const drive=async()=>{
   await ready()
   await page.waitForFunction(()=>document.querySelector('#speed').textContent==='0')
   const {x,y,width,height}=await gas.boundingBox()
   await touch('touchStart',{id:1,x:x+width/2,y:y+height/2})
   await page.waitForFunction(()=>+document.querySelector('#speed').textContent>=3)
  }
  const paused=async()=>{
   await $('#pause').waitFor()
   assert.equal(await $('#touch button.active').count(),0,'Held pedal survived interruption')
   await touch('touchEnd')
  }
  const transition=type=>page.evaluate(type=>window.dispatchEvent(new PageTransitionEvent(type,{persisted:true})),type)
  const visible=show=>page.evaluate(show=>{
   if(show){delete document.hidden;delete document.visibilityState}
   else{
    Object.defineProperty(document,'hidden',{configurable:true,value:true})
    Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'})
   }
   document.dispatchEvent(new Event('visibilitychange'))
  },show)
  async function hiddenRestore(){
   await visible(false)
   await paused()
   await page.evaluate(async()=>{
    const canvas=document.querySelector('#game canvas'),gl=canvas.getContext('webgl2')
    const ext=gl.getExtension('WEBGL_lose_context')
    if(!ext)throw Error('WEBGL_lose_context unavailable')
    const cycle=(type,invoke)=>new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>reject(Error('Missing '+type)),20000)
     canvas.addEventListener(type,()=>{clearTimeout(timer);resolve()},{once:true})
     invoke()
    })
    await cycle('webglcontextlost',()=>ext.loseContext())
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
    if(!gl.isContextLost()||document.querySelector('#loading').hidden)throw Error('Missing graphics gate')
    await cycle('webglcontextrestored',()=>ext.restoreContext())
    if(gl.isContextLost())throw Error('Context still lost')
   })
   assert(await $('#loading').isVisible(),'Restored before foregrounding')
   assert(await $('#retryGame').isHidden())
  }
  await page.goto(url,{waitUntil:'domcontentloaded'})
  await drive()
  await transition('pagehide');await paused();await transition('pageshow')
  await $('#play').tap()
  await drive()
  console.log('Persisted page return passed')
  const height=value=>$('#game').evaluate((el,h)=>{el.style.height=h},value)
  const unlockBeforeLayout=async()=>{
   await height('0px')
   await visible(true)
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))))
   assert.equal(await $('#game canvas').evaluate(c=>c.getBoundingClientRect().height),0)
   assert(await $('#loading').isVisible(),'Graphics resumed before the canvas had a usable height')
   assert(await $('#retryGame').isHidden())
   await height('')
  }
  await hiddenRestore()
  await page.setViewportSize({width:844,height:390})
  await unlockBeforeLayout()
  await $('#loading').waitFor({state:'hidden'})
  assert(await $('#game canvas').evaluate(c=>c.width>c.height),'Stale portrait drawing buffer')
  await $('#play').tap()
  await drive()
  console.log('Hidden WebGL restore, delayed canvas layout, rotation and movement passed')
  await hiddenRestore()
  // A one-shot browser-side draw fault exercises the guarded first upload.
  await $('#game canvas').evaluate((canvas,message)=>{
   const gl=canvas.getContext('webgl2')
   gl.drawElements=function(){delete this.drawElements;throw Error(message)}
  },fault)
  await unlockBeforeLayout()
  await $('#retryGame').waitFor()
  assert.equal(caught,1,'A guarded redraw must report the injected error once')
  await Promise.all([page.waitForEvent('domcontentloaded'),$('#retryGame').tap()])
  await drive();await touch('touchEnd')
  assert.deepEqual(errors,[])
  console.log('Failed first redraw, manual reload and fresh movement passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
