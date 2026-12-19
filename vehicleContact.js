// Use the same three discs for ordinary placement and traffic recovery.
const offsets=[0,-1.43,1.43]
export const playerCarRadius=.92
export function carDiscsClear(x,z,a,blocked){
  const s=Math.sin(a),c=Math.cos(a)
  return offsets.every(l=>!blocked(x+s*l,z+c*l,playerCarRadius))
}

// Signed distance to an AI car's oriented rectangle. Points strictly inside
// must still have a depth gradient so a buried bumper can pull back out.
function signedDistance(obstacle,x,z,length){
  const dx=x-obstacle.x,dz=z-obstacle.z
  const end=Math.abs(dx*obstacle.dx+dz*obstacle.dz)-length
  const side=Math.abs(dx*obstacle.dz-dz*obstacle.dx)-.946
  const u=Math.max(0,end),v=Math.max(0,side)
  return Math.sqrt(u*u+v*v)+Math.min(0,Math.max(end,side))
}
export function hitsTrafficCar(obstacle,x,z,radius,length){
  const dx=x-obstacle.x,dz=z-obstacle.z
  const end=Math.max(0,Math.abs(dx*obstacle.dx+dz*obstacle.dz)-length)
  const side=Math.max(0,Math.abs(dx*obstacle.dz-dz*obstacle.dx)-.946)
  return end*end+side*side<=radius*radius
}
function penetration(obstacle,pose,length){
  const dx=pose.x-obstacle.x,dz=pose.z-obstacle.z
  if(dx*dx+dz*dz>32)return 0
  const s=Math.sin(pose.a),c=Math.cos(pose.a)
  let depth=0
  for(const l of offsets)
    depth+=Math.max(0,playerCarRadius-signedDistance(obstacle,pose.x+s*l,pose.z+c*l,length))
  return depth
}
export function escapesTraffic(obstacles,lengths,from,to){
  let improving=false
  for(const car of obstacles){
    const length=lengths[car.kind]
    const before=penetration(car,from,length),after=penetration(car,to,length)
    if(after>before+1e-7)return false // never deepen or enter another contact
    if(after<before-1e-7)improving=true
  }
  return improving
}

export function resolveCarMotion({from,to,gas,dt,clear,staticClear,escapes}){
  if(clear(to))return to
  if(!gas||dt<=0)return null
  const step=Math.min(.025,dt*1.8)
  const dx=to.x-from.x,dz=to.z-from.z
  const ratio=Math.min(1,step/(Math.hypot(dx,dz)||step))
  const slow={x:from.x+dx*ratio,z:from.z+dz*ratio,a:from.a+(to.a-from.a)*ratio}
  if(staticClear(slow)&&escapes(from,slow))return {...slow,escaping:true}

  // A sideswipe may leave straight reverse unable to separate. With a
  // pedal held, try a substep toward that direction or sideways, never a
  // teleport. Every candidate must still clear all scenery and not push
  // deeper into any traffic rectangle.
  const direction=from.a+(gas<0?Math.PI:0)
  for(const bend of [0,Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2]){
    const angle=direction+bend
    const n={x:from.x-Math.sin(angle)*step,z:from.z-Math.cos(angle)*step,a:from.a}
    if(staticClear(n)&&escapes(from,n))return {...n,escaping:true}
  }
  return null
}
