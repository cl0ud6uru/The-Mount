import assert from 'node:assert/strict'
import {roadHelp} from '../roadHelp.js'

for(const rate of [10,15,30,60,90,120]){
  const label={textContent:''}
  const panel={hidden:true,querySelector:()=>label}
  const help=roadHelp(panel)
  const run=(seconds,dir,hit,foot=false,speed=0)=>{
    for(let i=0;i<Math.round(seconds*rate);i++)
      help.update(1/rate,dir,hit,foot,0,speed/rate)
  }
  run(2,0,true)
  run(2,1,false)
  run(2,1,true,false,.4)
  run(.8,1,true)
  assert(panel.hidden,'Waiting, ordinary driving and a bump should leave the road visible')
  run(.6,-1,true)
  assert(panel.hidden,'A change of direction starts a new attempt')
  run(.6,-1,true)
  assert(!panel.hidden&&label.textContent.includes('Gas'))
  run(.5,1,false,false,.6)
  assert(panel.hidden,'Moving away clears the prompt')
  run(1.2,1,true)
  assert(!panel.hidden&&label.textContent.includes('Brake'))
  run(1.5,0,false)
  assert(!panel.hidden,'Allow time to lift a finger to tap Return to road')
  run(4,0,false)
  assert(panel.hidden,'Do not leave a permanent message')
  run(1.2,1,true,true)
  assert(!panel.hidden&&label.textContent.includes('Back'))
  help.clear()
  assert(panel.hidden)
  help.offer('Move closer to your car')
  assert(!panel.hidden)
  help.clear()
  assert(panel.hidden,'A map, pause or control change clears the prompt')
}
console.log('Checked mobile collision hints and recovery across six frame rates.')
