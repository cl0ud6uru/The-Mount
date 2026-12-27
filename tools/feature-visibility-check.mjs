import assert from 'node:assert/strict'
import {BoxGeometry,Color,InstancedMesh,Matrix4,MeshBasicMaterial,PerspectiveCamera} from 'three'
import {featureVisibility} from '../featureVisibility.js'

// A fixed player rotates, switches graphics quality, then moves to another
// block. Each post carries its source index as a color so that the order of
// the retained instance data is checked independently of the position.
const posts=new InstancedMesh(new BoxGeometry(),new MeshBasicMaterial(),5)
posts.position.y=-.04
const camera=new PerspectiveCamera(60,390/844,.23,2400)
const matrix=new Matrix4(),color=new Color(),uploads=[]
const select=featureVisibility([posts],(attr,n)=>uploads.push(n*attr.itemSize))
const positions=[[0,0,-8],[0,0,8],[6,0,-8],[2.5,0,-8],[0,0,-2500]]
function rebuild(ids){
  posts.count=ids.length
  posts.visible=!!posts.count
  ids.forEach((id,i)=>{
    posts.setMatrixAt(i,matrix.makeTranslation(...positions[id]))
    posts.setColorAt(i,color.setRGB(id/8,.5,.25))
  })
}
function expect(ids){
  assert.equal(posts.count,ids.length)
  assert.equal(posts.visible,!!ids.length)
  ids.forEach((id,i)=>{
    posts.getMatrixAt(i,matrix)
    posts.getColorAt(i,color)
    assert.deepEqual(matrix.elements.slice(12,15),positions[id])
    assert.deepEqual(color.toArray(),[id/8,.5,.25])
  })
}
const all=[0,1,2,3,4]
rebuild(all)
select(null,true)
expect(all)
select(camera,false)
expect([0,3]) // The fourth box straddles the right edge in portrait.
assert.deepEqual(uploads.splice(0),[32,6])
select(camera,false)
camera.position.y=.01
select(camera,false)
assert.deepEqual(uploads,[]) // No uploads when the selection is unchanged.
camera.aspect=844/390
camera.updateProjectionMatrix()
select(camera,false)
expect([0,2,3])
camera.rotation.y=Math.PI
select(camera,false)
expect([1])
select(null,false)
expect(all) // Offscreen geometry can cast shadows in High detail.
select(camera,false)
expect([1])
rebuild([2,3])
select(camera,true)
expect([])
camera.rotation.y=0
select(camera,false)
expect([2,3])
rebuild([])
select(camera,true)
expect([])
rebuild([1,2,3])
select(null,true)
expect([1,2,3])
select(camera,false)
expect([2,3])
posts.geometry.dispose()
posts.material.dispose()
posts.dispose()
