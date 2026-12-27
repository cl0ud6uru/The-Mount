import assert from 'node:assert/strict'
import {Scene,Group} from 'three'
import {addTraffic} from '../traffic.js'
import {carDiscsClear} from '../vehicleContact.js'

// Cross traffic comes from the left. The walker and the car are independent
// obstacles. The last trial waits in the car after getting back in.
const road={p:[[500,1000],[1600,1000]],type:'primary',lanes:1,oneway:true,width:6,name:'Crossing'}
for(const rate of [15,30,60])for(const patrol of [false,true]){
  for(const scenario of ['driver','foot','parked','reenter']){
    const traffic=addTraffic(new Scene(),[road],[],{makePoliceCruiser:()=>new Group(),policeRandom:()=>patrol?0:1})
    const car={x:1000,z:scenario==='foot'?1010:1002.5},a=0
    traffic(1000,1015)
    const walkerZ=scenario==='foot'?1000:1009
    let queued=false
    for(let frame=0;frame<rate*15;frame++){
      const outside=scenario!=='driver'&&(scenario!=='reenter'||frame<rate)
      if(outside)traffic(1000,walkerZ,1/rate,a,car)
      else traffic(car.x,car.z,1/rate,a)
      const where=scenario+' at '+rate+' Hz, frame '+frame
      assert(carDiscsClear(car.x,car.z,a,traffic.hit),'Vehicle overlap in '+where)
      if(outside)assert(!traffic.hit(1000,walkerZ,.31),'Pedestrian overlap in '+where)
      if(traffic.hit(996,1000))queued=true
    }
    assert(queued,'Expected a waiting car in '+scenario)
    let passed=false
    for(let i=0;i<rate*6;i++){
      traffic(1000,1015,1/rate,a)
      if(traffic.hit(1000,1000))passed=true
    }
    assert(passed,'Traffic stayed blocked after the player moved in '+scenario)
  }
}
console.log('Checked traffic around a driver, walker, parked car and re-entry, including resumption.')
