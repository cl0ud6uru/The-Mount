// Unnamed survey footprints on West Avenue and Jasper Court. The independent
// open shelter is part of the court-end residence, outside the wall outline.
import {jasperWest} from './jasperWest.js'
import {jasperSouth} from './jasperSouth.js'
import {jasperNorth} from './jasperNorth.js'
import {jasperPairs} from './jasperPairs.js'
import {jasperGable} from './jasperGable.js'
import {jasperGarage} from './jasperGarage.js'
import {jasperCourt,courtSupport} from './jasperCourt.js'
import {withMail,mailSupport} from './jasperMail.js'

export const jasper=[
  jasperWest,jasperSouth,jasperNorth,jasperPairs,jasperGable,jasperGarage,jasperCourt
].map(withMail)

// The south verge carries the main line. The shorter pole behind the
// six mailboxes and the light at the turnaround are part of the models.
export function jasperSpans(poles){
  const west=poles.find(([x,z])=>x===301.52&&z===-27)
  const east=[278.27,-23.66,-.31,-1,4],middle=[250.91,-32.68,-.31,-1,1]
  const bend=[217.2,-43.73,-.31,-1,1]
  poles.push(east,middle,bend)
  const {x,z}=courtSupport(jasperCourt),{x:u,z:v}=mailSupport(jasperNorth)
  const wires=[]
  function span([a,b],[c,d],heights){
    const length=Math.hypot(c-a,d-b)
    for(const [start,end=start] of heights)
      wires.push([a,b,c,d,start,length*(start<8?.018:.012),end])
  }
  span(west,east,[[7.58,7.02],[9.61,11.13],[10.11,11.84]])
  for(const [a,b] of [[east,middle],[middle,bend]])span(a,b,[[6.44],[7.02],[11.13],[11.84]])
  span(bend,[x,z],[[6.44,7.53],[7.02,9.52],[11.13,12.33],[11.84,13.4]])
  span(west,[u,v],[[7.58,7.86],[6.61,6.61]])
  span([u,v],middle,[[6.61,6.44],[7.86,7.02]])
  return wires
}
