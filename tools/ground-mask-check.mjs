import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {crc32} from 'node:zlib'
import {RedFormat,RGBAFormat,LinearFilter,LinearMipmapLinearFilter} from 'three'
import {decodeGroundMask} from '../groundMask.js'

// Checksums from independent unfiltered, unpacked, bottom-first 2×2 means.
for(const [file,format,channels,checksum] of [
  ['ground',RedFormat,1,0x088b2ef9],['downtown',RGBAFormat,4,0x81830de9]
]){
  const png=readFileSync(new URL('../data/'+file+'.png',import.meta.url))
  const texture=await decodeGroundMask('data:image/png;base64,'+png.toString('base64'),file==='downtown')
  const {data,width,height}=texture.image
  assert.equal(width,2048)
  assert.equal(height,2048)
  assert.equal(data.byteLength,width*height*channels)
  assert.equal(crc32(data),checksum,file+' mask colors or orientation changed')
  assert.equal(texture.format,format)
  assert.equal(texture.flipY,false)
  assert.equal(texture.generateMipmaps,true)
  assert.equal(texture.magFilter,LinearFilter)
  assert.equal(texture.minFilter,LinearMipmapLinearFilter)
}
console.log('Checked both mobile ground masks, 20 MiB of texture data.')
