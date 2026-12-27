// A held pedal against an obstacle can feel like a dead button. Give the
// player a way back without moving them until they choose it.
export function roadHelp(panel){
  const hint=panel.querySelector('span')
  let pushing=0,direction=0,remaining=0,travel=0
  function clear(){
    pushing=direction=remaining=travel=0
    if(!panel.hidden)panel.hidden=true
  }
  function offer(text){
    if(panel.hidden||hint.textContent!==text){
      hint.textContent=text
      panel.hidden=false
    }
    remaining=5
    travel=0
  }
  function update(dt,dir,blocked,onFoot,dx,dz){
    if(!dir&&!remaining&&!direction)return
    const distance=Math.hypot(dx,dz)
    if(remaining){
      remaining-=dt
      travel+=distance
      if(remaining<=0||travel>.24)clear()
    }
    if(!dir||distance>dt*.16){
      pushing=direction=0
      return
    }
    if(dir!==direction){direction=dir;pushing=0}
    if(blocked)pushing+=dt
    else pushing=Math.max(0,pushing-2*dt)
    if(pushing<1.05)return
    if(onFoot)offer(dir>0?'Try Back or turn away':'Try Walk or turn away')
    else offer(dir>0?'Hold Brake to reverse':'Hold Gas to pull forward')
  }
  return {clear,offer,update}
}
