import assert from 'node:assert/strict'
import {touchSteer,touchSpeed,touchWalk} from '../touchMotion.js'

for(const hz of [30,60,90,120]){
  let speed=0,steering=0,distance=0
  function drive(seconds,gas,turn=0){
    for(let i=0;i<Math.round(seconds*hz);i++)for(let remaining=1/hz;remaining>0;remaining-=1/90){
      const dt=Math.min(remaining,1/90),v=speed
      steering=touchSteer(steering,turn,dt)
      speed=touchSpeed(v,v+gas*8*dt,gas,steering,dt)
      distance+=Math.abs(speed)*dt
    }
  }
  drive(.3,1)
  drive(.7,0)
  assert(speed===0&&distance>.5&&distance<1,'Touch parking tap must move and stop')
  drive(.1,1,1)
  assert(steering>.3&&steering<.6,'Small touch steering correction')
  drive(.15,1)
  assert(steering<.02,'Steering should unwind when released')
  drive(3,1,-1)
  assert(steering<-.99&&speed>6&&speed<8,'Held corner at neighborhood speed')
  drive(4,1)
  assert(speed>20&&speed<=23,'Accelerate out of a corner')
  assert.equal(touchSpeed(10,9.8,-1,steering,1/hz),9.8,'Keep ordinary brake force')
  speed=0
  drive(4,-1)
  assert(speed< -4&&speed>=-5,'Controlled reverse')
  let walking=0
  for(let i=0;i<hz*2;i++){
    walking=touchWalk(walking,1,1/hz)
    if(!i)assert(walking>=2.2&&walking<2.3)
  }
  assert.equal(walking,5.6)
  assert(touchWalk(walking,-1,1/hz)>-2.3,'Start walking after changing direction')
  assert.equal(touchWalk(walking,0,1/hz),0)
}
console.log('Checked touch parking, steering, braking, reverse and walk-to-run controls.')
