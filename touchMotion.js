// Keep a brief tap small, unwind promptly on release, and let a held
// button reach full lock. Reversing direction should respond immediately.
export function touchSteer(steering,turn,dt){
  const rate=!turn?24:turn*steering<0?18:6
  return steering+(turn-steering)*(1-Math.exp(-rate*dt))
}

// Start from the ordinary surface traction, drag and braking result.
// Lifting off slows the car. Leave some coast for one-thumb turns.
export function touchSpeed(v,speed,gas,steering,dt){
  if(!gas)return Math.sign(v)*Math.max(0,Math.abs(speed)-(3.4-2*Math.abs(steering))*dt)
  if(gas*v<0)return speed
  const target=gas<0?5:23-16*steering*steering
  const accel=Math.min(6,Math.max(-5,(target-Math.abs(v))*1.25))
  return gas*Math.min(Math.abs(speed),Math.abs(v)+accel*dt)
}

// Start at walking pace. Holding either direction builds to a run.
export function touchWalk(v,gas,dt){
  return gas*Math.min(5.6,Math.max(2.2,gas*v)+2.5*dt)
}
