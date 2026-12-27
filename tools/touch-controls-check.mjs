import assert from 'node:assert/strict'
import fs from 'node:fs'
import {bindTouchControls} from '../touchControls.js'

export function checkTouchControls(){
  const win=new EventTarget(),doc=new EventTarget()
  win.visualViewport=new EventTarget()
  win.screen={orientation:new EventTarget()}
  let interruptions=0
  let reads=0
  function button(key,x){
    const b=new EventTarget(),captures=new Set(),classes=new Set()
    return Object.assign(b,{dataset:{key},classes,x,
      getBoundingClientRect(){reads++;return {left:b.x,right:b.x+64,top:700,bottom:760}},
      contains:target=>target?.parent===b,
      classList:{toggle:(name,on)=>on?classes.add(name):classes.delete(name)},
      setPointerCapture:id=>captures.add(id),hasPointerCapture:id=>captures.has(id),
      releasePointerCapture:id=>captures.delete(id)
    })
  }
  const gas=button('KeyW',310),left=button('KeyA',12),right=button('KeyD',82),brake=button('KeyS',240)
  const buttons=[gas,left,right,brake]
  const touch=bindTouchControls({doc,win,buttons,onInterrupt:()=>interruptions++})
  const dispatch=(target,type,props={})=>{
    const e=Object.assign(new Event(type,{cancelable:true}),props)
    target.dispatchEvent(e)
    return e
  }
  const hold=(b,pointerId,pointerType='touch')=>
    dispatch(b,'pointerdown',{pointerId,pointerType,button:0})
  const hasGas=()=>touch.has('KeyW')
  assert.equal(hold(gas,1).defaultPrevented,true)
  assert.equal(hasGas(),true)
  hold(left,2);hold(gas,3)
  dispatch(win,'pointerup',{pointerId:1})
  assert.equal(hasGas(),true,'second finger can still hold the same button')
  assert(gas.classes.has('active'))
  dispatch(gas,'lostpointercapture',{pointerId:3})
  assert.equal(hasGas(),false,'lost capture releases the owning pointer')
  assert(!gas.classes.has('active'))
  assert(touch.has('KeyA'),'another finger keeps steering')
  dispatch(win,'pointercancel',{pointerId:2})
  assert(!touch.has('KeyA'));assert(!left.classes.has('active'))

  gas.setPointerCapture=()=>{throw new Error('capture unavailable')}
  hold(gas,4)
  dispatch(win,'pointerup',{pointerId:4})
  assert(!hasGas(),'release outside the button works without capture')
  hold(gas,5)
  dispatch(win,'touchend',{touches:[{}]})
  assert(hasGas(),'lifting one finger does not clear remaining touches')
  dispatch(win,'touchend',{touches:[]})
  assert(!hasGas(),'final finger releases a missed pointerup')

  hold(gas,6);hold(left,7,'mouse')
  dispatch(win,'touchcancel')
  assert(!hasGas());assert(touch.has('KeyA'),'touch cancellation leaves mouse ownership alone')
  dispatch(win,'pagehide')
  assert(!touch.has('KeyA'));assert(!left.classes.has('active'))
  hold(gas,8);doc.hidden=true
  dispatch(doc,'visibilitychange')
  assert(!hasGas());assert(!gas.classes.has('active'))
  hold(gas,9)
  dispatch(win,'blur')
  assert(!hasGas());assert.equal(interruptions,3)
  hold(gas,10);touch.clear()
  assert(!hasGas());assert(!gas.classes.has('active'))
  const move=(pointerId,clientX,clientY=730,buttons=1)=>
    dispatch(win,'pointermove',{pointerId,clientX,clientY,buttons})
  function held(...pressed){
    for(const b of buttons){
      assert.equal(touch.has(b.dataset.key),pressed.includes(b),b.dataset.key+' state')
      assert.equal(b.classes.has('active'),pressed.includes(b),b.dataset.key+' highlight')
    }
  }
  // Each finger slides across its own pad, even if capture was refused.
  hold(gas,11);hold(left,12)
  move(12,79);held(gas,left)
  move(12,90);held(gas,right)
  assert(left.hasPointerCapture(12),'capture stays on the initial button')
  move(11,266);held(brake,right)
  for(let i=0;i<80;i++)move(12,i%2?45:120)
  assert.equal(reads,4,'layout is cached while dragging')
  move(12,340);held(brake)
  move(12,90);held(brake,right)
  move(12,90,692);held(brake,right)
  move(12,90,640);held(brake)
  move(12,90);held(brake,right)
  dispatch(right,'lostpointercapture',{pointerId:12});held(brake,right)
  dispatch(left,'lostpointercapture',{pointerId:12});held(brake)
  dispatch(win,'pointerup',{pointerId:11});held()
  // A missed pointer release in WebKit may arrive as a native touch event
  // with a different identifier and the original button's child icon.
  for(const event of ['touchcancel','touchend']){
    hold(gas,13);hold(right,14)
    move(14,40);held(gas,left)
    dispatch(win,event,{touches:[{target:gas}],changedTouches:[{target:{parent:right},identifier:36}]})
    held(gas)
    dispatch(win,'touchend',{touches:[]});held()
  }
  // The two controls may temporarily share a button.
  hold(left,15);hold(right,16)
  move(15,120);held(right)
  dispatch(win,'pointercancel',{pointerId:16});held(right)
  right.x=168
  dispatch(win,'resize');move(15,110);held()
  move(15,188);held(right)
  touch.clear();held()
  assert(!left.hasPointerCapture(15))
  move(15,40);held()
  hold(gas,17,'mouse');move(17,340,720,0);held()
  hold(gas,18);doc.closest=()=>gas
  assert(dispatch(doc,'contextmenu').defaultPrevented)
  held(gas)
  doc.closest=()=>null
  assert(!dispatch(doc,'contextmenu').defaultPrevented,'map callouts still work')
  assert.equal(interruptions,3)
  touch.clear()
  right.x=76
  hold(left,19)
  for(const x of [75,77,74,78]){move(19,x);held(left)}
  move(19,100,692);held(right)
  for(const x of [77,75,78,74]){move(19,x);held(right)}
  move(19,50);held(left)
  dispatch(win,'pointerup',{pointerId:19});held()
  // If a pointer id is reused, late capture loss on its old owner is harmless.
  hold(left,20);hold(gas,20)
  dispatch(left,'lostpointercapture',{pointerId:20});held(gas)
  dispatch(win,'pointercancel',{pointerId:20});held()
  // A native touch list can outlive one missed pointerup, even when both
  // fingers began on Gas and one moved to Brake. IDs differ by API.
  for(const event of ['touchend','touchcancel']){
    const first={target:gas,clientX:320,clientY:720,identifier:0}
    const second={target:gas,clientX:358,clientY:722,identifier:15}
    for(const t of [first,second]){
      dispatch(gas,'pointerdown',{pointerId:30+t.identifier,button:0,pointerType:'touch',clientX:t.clientX,clientY:t.clientY})
      dispatch(win,'touchstart',{changedTouches:{0:t,length:1}})
    }
    move(30,255);held(gas,brake)
    dispatch(win,event,{changedTouches:[second],touches:[first]});held(brake)
    dispatch(win,event,{changedTouches:[first],touches:[]});held()
  }
  // Only the visual viewport changed. Keep the touch but re-read its pad.
  hold(left,51);move(51,100);held(right)
  right.x=198
  dispatch(win.visualViewport,'resize');held(right)
  move(51,215);held(right)
  let count=interruptions
  for(const [target,event] of [[win,'orientationchange'],[win.screen.orientation,'change']]){
    hold(gas,50);hold(left,51)
    dispatch(target,event);dispatch(win,'resize');held()
    assert.equal(interruptions,++count)
    assert(!gas.hasPointerCapture(50)&&!left.hasPointerCapture(51))
    move(50,330);move(51,205);held()
  }
  assert.match(fs.readFileSync(new URL('../style.css',import.meta.url),'utf8'),
    /#hud,\s*#hud \*[^{}]*\{[^{}]*-webkit-user-select:none;[^{}]*-webkit-touch-callout:none/,
    'WebKit selection suppression covers the speedometer and all other HUD text')
}
checkTouchControls()
