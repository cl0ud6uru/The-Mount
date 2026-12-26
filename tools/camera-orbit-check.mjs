import assert from 'node:assert/strict'
import {bindCameraOrbit} from '../cameraOrbit.js'
import {bindTouchControls} from '../touchControls.js'

const win=new EventTarget(),doc=new EventTarget()
const dispatch=(target,type,props={})=>target.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),props))
const surface=(key,fail=false)=>{
  const captures=new Set()
  return Object.assign(new EventTarget(),{
    dataset:{key},classList:{toggle(){}},
    setPointerCapture(id){if(fail)throw Error('capture unavailable');captures.add(id)},
    hasPointerCapture:id=>captures.has(id),releasePointerCapture:id=>captures.delete(id)
  })
}
const gas=surface('KeyW'),left=surface('KeyA',true),canvas=surface()
const right=surface('KeyD'),brake=surface('KeyS')
for(const [i,b] of [left,right,brake,gas].entries())
  b.getBoundingClientRect=()=>({left:70*i,right:70*i+60,top:550,bottom:605})
const moves=[]
const orbit=bindCameraOrbit(canvas,win,(x,y)=>moves.push([x,y]))
const touch=bindTouchControls({doc,win,buttons:[gas,left,right,brake],onInterrupt:orbit.clear})
const down=(target,pointerId,pointerType='touch')=>dispatch(target,'pointerdown',{
  pointerId,pointerType,button:0,clientX:150,clientY:200
})
const move=(pointerId,clientX,clientY,buttons=1)=>dispatch(win,'pointermove',{pointerId,clientX,clientY,buttons})

// A steering thumb with unavailable capture can slide back over the scene.
// Neither that thumb nor a second canvas contact may steal or end the orbit.
down(gas,1);down(left,2);down(canvas,3)
assert(touch.has('KeyW')&&touch.has('KeyA')&&orbit.active)
move(2,10,590);down(canvas,4);move(4,123,456)
dispatch(canvas,'lostpointercapture',{pointerId:4})
dispatch(win,'pointerup',{pointerId:4})
dispatch(win,'touchend',{touches:[{},{},{}]})
assert(orbit.active)
move(3,130,215)
assert.deepEqual(moves,[[20,15]])
dispatch(win,'pointerup',{pointerId:2})
assert(orbit.active&&touch.has('KeyW')&&!touch.has('KeyA'))
move(3,137,207)
assert.deepEqual(moves.at(-1),[-7,-8])
dispatch(canvas,'lostpointercapture',{pointerId:3})
assert(!orbit.active&&touch.has('KeyW'))
move(3,180,300)
assert.equal(moves.length,2)
// Native touch identifiers differ from pointer IDs. A release on a second
// canvas touch should be ignored until the last canvas contact ends.
down(canvas,11)
dispatch(win,'touchend',{changedTouches:[{target:canvas}],touches:[{target:canvas},{target:gas}]})
assert(orbit.active)
dispatch(win,'touchend',{changedTouches:[{target:canvas}],touches:[{target:gas}]})
assert(!orbit.active&&touch.has('KeyW'))
dispatch(win,'pointerup',{pointerId:1})

// Capture denied or unsupported. Window end events and final touch cleanup
// still enable recentering, including when a pointerup is lost entirely.
for(const mode of ['throws','missing']){
  canvas.setPointerCapture=mode==='throws'?()=>{throw Error('denied')}:undefined
  for(const type of ['pointerup','pointercancel','touchend','touchcancel']){
    const count=moves.length
    down(canvas,5);move(5,142,194)
    assert.equal(moves.length,count+1)
    assert.deepEqual(moves.at(-1),[8,-6])
    dispatch(win,type,{pointerId:5,touches:[]})
    assert(!orbit.active,type+' ends uncaptured drag')
  }
}
down(canvas,6,'mouse');dispatch(win,'touchend',{touches:[]})
assert(orbit.active)
move(6,140,201);assert.deepEqual(moves.at(-1),[10,1])
const n=moves.length
move(6,500,420,0)
assert(!orbit.active&&moves.length===n,'mouse reentry after missed release')
const captured=surface()
const fresh=bindCameraOrbit(captured,new EventTarget(),()=>{})
down(captured,22);fresh.clear()
assert(!fresh.active&&!captured.hasPointerCapture(22),'opening a menu releases capture')
for(const type of ['blur','pagehide','visibilitychange']){
  down(gas,7);down(canvas,8)
  doc.hidden=true
  dispatch(type==='visibilitychange'?doc:win,type)
  assert(!orbit.active&&!touch.has('KeyW'),type+' clears both owners')
}
