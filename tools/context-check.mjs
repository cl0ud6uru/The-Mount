import assert from 'node:assert/strict'
import {watchContext} from '../contextRecovery.js'

// EventTarget, the loader, and a controlled timer. No GPU or real-time waits.
const canvas=new EventTarget(),label={textContent:'Loading'},progress={value:4,hidden:false}
const button={hidden:true},loading={hidden:false,querySelector:key=>({span:label,progress,button})[key]}
let width=390,height=844
canvas.getBoundingClientRect=()=>({width,height})
const original={setTimeout,clearTimeout},timers=new Map()
let next=0,lost=0,resized=0,drawn=0,started=false,state='',held=true,relapse=false,fail=false
function lose(){
  const e=new Event('webglcontextlost',{cancelable:true})
  canvas.dispatchEvent(e)
  assert(e.defaultPrevented)
  assert(graphics.lost)
}
const restore=()=>canvas.dispatchEvent(new Event('webglcontextrestored'))
const graphics=watchContext(canvas,loading,{
  onLost(){
    lost++
    if(started&&!state){state='pause';held=false}
  },
  onRestore(){
    assert(!graphics.lost)
    resized++
    if(fail)throw Error('GPU unavailable')
    if(started)drawn++
    if(relapse){relapse=false;lose()}
  }
})
globalThis.setTimeout=(fn,ms)=>{timers.set(++next,{fn,ms});return next}
globalThis.clearTimeout=id=>timers.delete(id)
try{
  // Early startup. Waiters stay suspended even if the first restore is lost again.
  restore()
  assert.equal(resized,0)
  lose();lose()
  assert.equal(lost,1)
  assert.equal(timers.size,1)
  assert(progress.hidden&&!loading.hidden)
  let passed=0
  const wait=graphics.wait().then(()=>passed++)
  await Promise.resolve()
  assert.equal(passed,0)
  relapse=true
  restore()
  await Promise.resolve()
  assert.equal(passed,0)
  assert(graphics.lost)
  restore();restore()
  await wait
  assert.equal(passed,1)
  assert.deepEqual([state,resized,drawn],['',2,0])
  assert.deepEqual([loading.hidden,progress.value,progress.hidden,label.textContent],[false,4,false,'Loading'])
  assert.equal(timers.size,0)

  // Running, already paused, then map. Each restore resizes and draws exactly once.
  started=true;loading.hidden=true
  for(const screen of ['','pause','map']){
    state=screen
    const prior=drawn
    lose();lose()
    assert(!loading.hidden&&progress.hidden&&!held)
    assert.equal(state,screen||'pause')
    assert.equal(drawn,prior)
    assert.equal(timers.size,1)
    const [{fn,ms}]=timers.values()
    assert.equal(ms,12000)
    fn()
    assert.match(label.textContent,/reload/i)
    assert(!button.hidden)
    assert(graphics.lost)
    restore();restore()
    assert.equal(state,screen||'pause')
    assert(loading.hidden&&!graphics.lost)
    assert(button.hidden)
    assert.equal(drawn,prior+1)
    assert.equal(timers.size,0)
  }
  assert.deepEqual([lost,resized,drawn],[5,5,3])

  // A failed upload keeps the loader visible, without scheduling any reload.
  lose()
  fail=true
  const log=console.error
  let reported
  console.error=error=>{reported=error}
  try{restore()}finally{console.error=log}
  assert.match(reported.message,/GPU unavailable/)
  assert(graphics.lost&&!loading.hidden)
  assert.match(label.textContent,/reload/i)
  assert.equal(timers.size,0)
  fail=false
  restore()
  assert(loading.hidden&&!graphics.lost)

  // Unlock must exercise the guarded upload, even across repeated losses.
  canvas.ownerDocument={hidden:true}
  const before=drawn
  lose();restore()
  assert(graphics.lost&&!loading.hidden&&drawn===before)
  canvas.ownerDocument.hidden=false
  graphics.onVisible();graphics.onVisible()
  assert(!graphics.lost&&loading.hidden&&drawn===before+1)
  canvas.ownerDocument.hidden=true
  lose();restore()
  lose()
  canvas.ownerDocument.hidden=false
  graphics.onVisible()
  assert(graphics.lost&&drawn===before+1&&timers.size===1)
  restore()
  assert(!graphics.lost&&drawn===before+2)

  // A phone can unlock before the canvas has a usable CSS box. Duplicate
  // viewport events do not restart the timer or bypass the first upload.
  const prior=drawn
  canvas.ownerDocument.hidden=true
  lose();restore()
  width=0
  canvas.ownerDocument.hidden=false
  graphics.onVisible()
  width=844;height=0
  const deadline=next
  for(let i=0;i<20;i++)graphics.onVisible()
  assert(graphics.lost&&!loading.hidden&&drawn===prior)
  assert.equal(timers.size,1)
  assert.equal(next,deadline)
  height=390
  fail=true
  reported=null
  console.error=error=>{reported=error}
  try{graphics.onVisible()}finally{console.error=log}
  assert.match(reported.message,/GPU unavailable/)
  assert(graphics.lost&&!loading.hidden&&!button.hidden&&drawn===prior)
  assert.equal(timers.size,0)
  fail=false
  restore();graphics.onVisible()
  assert(!graphics.lost&&loading.hidden&&drawn===prior+1)

  // No layout event. Try once at the deadline, then offer manual retry
  // if still empty. A later valid layout must still unlock exactly once.
  for(const positive of [true,false]){
    const count=drawn
    width=0
    lose();restore()
    assert(graphics.lost&&drawn===count)
    const [[id,{fn,ms}]]=timers
    assert.equal(ms,12000)
    if(positive)width=844
    timers.delete(id);fn()
    assert.equal(timers.size,0)
    if(!positive){
      assert(graphics.lost&&!button.hidden&&!loading.hidden&&drawn===count)
      graphics.onVisible()
      assert.equal(timers.size,0)
      width=844
      graphics.onVisible()
    }
    assert(!graphics.lost&&loading.hidden&&drawn===count+1)
  }

  // A startup exception has already shown its final retry button.
  lose()
  graphics.dispose()
  button.hidden=false;label.textContent='Startup failed'
  restore();graphics.onVisible()
  assert(!button.hidden&&!loading.hidden&&label.textContent==='Startup failed')
  assert.equal(timers.size,0)
  console.log('WebGL recovery passed startup, repeated loss, pause, map, unlock and failed restore')
}finally{
  Object.assign(globalThis,original)
}
