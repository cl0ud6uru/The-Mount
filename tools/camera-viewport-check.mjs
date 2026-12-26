import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {cameraFraming,observeViewport} from '../cameraViewport.js'

// Project equal-length world axes at the same depth into CSS pixels.
for(const [width,height] of [[390,844],[844,390],[844,320],[393,688],[320,568],[768,1024],[1024,768]]){
  const aspect=width/height
  const lens=cameraFraming(aspect,true,height)
  assert.equal(lens.height,lens.distance)
  assert(lens.fov>=50&&lens.fov<=88)
  const camera=new PerspectiveCamera(lens.fov,aspect,.23,2400)
  const p=camera.projectionMatrix.elements
  assert(Math.abs(p[0]*width-p[5]*height)<1e-8,'Unequal horizontal and vertical camera scale')
  const horizontal=360/Math.PI*Math.atan(1/p[0])
  assert(horizontal>=47&&horizontal<=103,'Unexpected horizontal field of view '+horizontal)
  if(height<=390)assert(lens.tilt>0&&lens.tilt<=.12)
}
assert.deepEqual(cameraFraming(16/9,false,720),{fov:58,distance:1,height:1,tilt:0})
assert.deepEqual(cameraFraming(.5,false,900),{fov:73,distance:1.35,height:1.17,tilt:0})

// A CSS-only change needs another render after the window event, including
// while paused. The resize callback only marks the next render as dirty.
const win=new EventTarget(),surface={}
let invalidate,events=0
win.visualViewport=new EventTarget()
win.ResizeObserver=class{
  constructor(cb){invalidate=cb}
  observe(target){assert.equal(target,surface)}
}
observeViewport(surface,win,()=>events++)
win.dispatchEvent(new Event('orientationchange'))
win.dispatchEvent(new Event('resize'))
win.visualViewport.dispatchEvent(new Event('resize'))
assert.equal(events,3)
invalidate()
assert.equal(events,4)
observeViewport(surface,new EventTarget(),()=>{})
console.log('Checked camera scale, phone framing, rotation and delayed CSS resize notifications.')
