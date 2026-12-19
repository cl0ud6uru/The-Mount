import assert from 'node:assert/strict'
import fs from 'node:fs'
import { Scene } from 'three'
import { addFlockCameras, flockCameraSites, flockLookDistance } from '../flockCameras.js'
import { worldIndex } from '../physics.js'
import { trees } from '../scenery.js'
const read=name=>JSON.parse(fs.readFileSync(new URL('../data/'+name+'.json',import.meta.url)))
const index=worldIndex(read('roads'),read('town'),trees)
const scene=new Scene(),update=addFlockCameras(scene,()=>null)
assert.equal(scene.children.length,flockCameraSites.length)
for(const [i,[x,z]] of flockCameraSites.entries()){
  const near=index.nearest(x,z)
  assert(near.d>near.r.width/2+1.2,'fictional pole stays clear of the roadway')
  assert(!index.hit(x,z,1.25),'fictional pole avoids existing hard scenery')
  const group=scene.children[i],badge=group.children.find(o=>o.isSprite)
  assert(badge.position.y>3.5,'eye floats above camera and panel')
  update(.016,{x,z});assert(group.visible&&badge.visible,'camera and eye visible from nearby')
  update(.016,{x:x+flockLookDistance+1,z});assert(!group.visible,'remote camera distance culls')
}
console.log('Fictional plate readers: roadsides, culling, and Big Brother badges passed.')
