import assert from 'node:assert/strict'
import fs from 'node:fs'
import {bindTouchControls} from '../touchControls.js'

export function checkTouchControls(){
  const win=new EventTarget(),doc=new EventTarget()
  let interruptions=0
  function button(key){
    const b=new EventTarget(),captures=new Set(),classes=new Set()
    return Object.assign(b,{dataset:{key},classes,
      classList:{toggle:(name,on)=>on?classes.add(name):classes.delete(name)},
      setPointerCapture:id=>captures.add(id),hasPointerCapture:id=>captures.has(id),
      releasePointerCapture:id=>captures.delete(id)
    })
  }
  const gas=button('KeyW'),left=button('KeyA')
  const touch=bindTouchControls({doc,win,buttons:[gas,left],onInterrupt:()=>interruptions++})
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
  assert.match(fs.readFileSync(new URL('../style.css',import.meta.url),'utf8'),
    /#hud,\s*#hud \*[^{}]*\{[^{}]*-webkit-user-select:none;[^{}]*-webkit-touch-callout:none/,
    'WebKit selection suppression covers the speedometer and all other HUD text')
}
checkTouchControls()
