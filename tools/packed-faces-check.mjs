import assert from 'node:assert/strict'
import {BufferGeometry,Float32BufferAttribute,Uint32BufferAttribute} from 'three'
import {packFaceNormals} from '../packedFaces.js'

// Private faces, including a folded quad with unequal triangle areas, a
// zero-area triangle and winter indices appended out of vertex order.
const g=new BufferGeometry()
g.setAttribute('position',new Float32BufferAttribute([
  2,0,4, 5,0,4, 6,.12,1, 1,2,1,
  4,2,1, 3,1,1, 4,2,1,
  1,2,3, 3,2,3, 5,2,4, 4,2,9,
  -271.15,.02,114, -272.22,6,194, -271.72,3.12,158,
],3))
const index=[0,1,2,0,2,3,11,12,13,4,5,6,7,8,9,7,9,10]
for(const indices of [index,new Uint32BufferAttribute(index,1)]){
  g.setIndex(indices)
  g.computeVertexNormals()
  const normal=g.attributes.normal.array
  for(const stride of [3,4]){
    const actual=new Int8Array(normal.length/3*stride).fill(6)
    const expected=actual.slice()
    for(let i=0;i<normal.length;i++)expected[Math.floor(i/3)*stride+i%3]=Math.round(normal[i]*127)
    packFaceNormals(g,actual,stride)
    assert.deepEqual(actual,expected)
  }
}
