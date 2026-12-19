import assert from 'node:assert/strict'
import fs from 'node:fs'
import {Box3,Vector3} from 'three'
import {worldIndex} from '../physics.js'
import {trees} from '../scenery.js'
import {carDiscsClear} from '../vehicleContact.js'
import {makePoliceCruiser} from '../policeCruiser.js'
import {dunkinPoliceParking,dunkinPoliceEncounter} from '../policeSites.js'
const read=n=>JSON.parse(fs.readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const index=worldIndex(read('roads'),read('town'),trees)
const cruiser=makePoliceCruiser(),second=makePoliceCruiser()
const box=new Box3().setFromObject(cruiser),size=box.getSize(new Vector3())
assert.notEqual(cruiser,second,'parked and moving cruisers need independent scene transforms')
assert(box.min.y>=-.05&&size.z<4.9&&size.x<2.2,'model fits within its surveyed parking bay')
assert.equal(dunkinPoliceParking.length,2)
for(const [x,z,a] of dunkinPoliceParking){
  assert(carDiscsClear(x,z,a,index.hit),'parked cruiser clears fixed scenery')
  const nearest=index.nearest(x,z)
  assert(nearest.d>nearest.r.width/2+1,'parked cruiser stays out of the traffic lane')
  assert(Math.hypot(x-dunkinPoliceEncounter.x,z-dunkinPoliceEncounter.z)<6,'award is beside both cruisers')
}
assert(!index.hit(dunkinPoliceEncounter.x,dunkinPoliceEncounter.z,.31),'player can approach donut duty')
console.log('Dunkin’ cruiser fit, two clear parking bays and walk-up checked.')
