import {streetTrees} from './business/grounds.js'
import {oaksLamp,oaksTreeMoves} from './business/oaks/landscape.js'
import {oaksWoodland} from './business/oaks/woodland.js'
import {islands,cedarFork} from './business/oaks/islands.js'
import {oaksPoles} from './business/oaks/poles.js'
// Keep the source extracts intact. Use the same corrected placements for
// rendering, collision tests, the map, and in-game data export.
import base from './data/features.json' with {type:'json'}
import mapped from './data/trees.json' with {type:'json'}
import {residentialTrees} from './residential.js'

// The former residential lots now contain Eastbrooke Station's shop row,
// drive-through, back access lane and front parking.
const oldYards=new Set(['1072.8,-530.3','1057.2,-552.7','1038.7,-567.6','1087.8,-535.8',
  '1123.2,-520.6','1101.8,-535.1','1120.7,-515.3',
  // Duplicate canopy points over the rebuilt front yards on Twelve
  // Oaks Drive and Cedar Point Court.
  '1477.2,323','1486.8,303.9','1099.5,-4','1014.7,-32.4'])
// Aerial crowns extend over the street. Put the trunks on the verge.
const verges=new Map([
  ...oaksTreeMoves,
  // The Village. Trunks are set back from the drives and the narrow walks.
  ['-325.5,-969.6',[-336.38,-972.54,10.8,0]],
  ['-226.6,-1041.9',[-229.34,-1043.12,9,0]],
  ['-257.4,-976.3',[-257.62,-980.23,6.2,0]],
  ['-220.1,-901',[-218.93,-897.13,6.7,0]],
  ['-125.4,-915.6',[-130.21,-913.93,11.4,0]],
  ['-309.9,-1160.2',[-312.37,-1163.13,8.1,0]],
  ['-280.6,-1102.5',[-288.9,-1102.91,9.2,0]],
  // Keep the trunks inside the lawn behind the PNC rail fence.
  ['647.5,-208.5',[644.74,-208.82,13.2,0]],
  ['663.6,-216.7',[662.53,-218.63,13,0]],
  // WesBanco's Water Street approach and the verge beside the exit lamp.
  ['24.5,157.12',[13.42,165.78,5.5,0]],
  ['26.88,161.75',[32.76,159.89,4.4,0]],
  ['50,99.25',[48.12,99.25,6.4,0]],
  ['105.22,458.74',[107.27,456.27,8.1,0]], // Bungalow beside Justin Trace
  ['-949.7,-357.6',[-952.4,-366.1,5.3,0]],
  ['341.25,401.25',[346.43,402.58,14,0]],
  ['415.5,231',[419.54,233.78,12,0]]
])
export const trees=[
  ...mapped.filter(([x,z])=>!oldYards.has(x+','+z))
    .map(t=>verges.get(t[0]+','+t[1])||t),
  ...residentialTrees,
  ...streetTrees,
  [-1117,-1705,8.35,0],[-1098,-1697.8,9.2,0], // Black Oak by Live Oak Drive
  [193.34,163.33,2.14,0], // West Street, beside the brewery mailbox
  [260.2,102.6,10.3,0],
  // Tree line behind The Jungle food court.
  [-183.9,-310.6,10.6,0],[-187.2,-317.7,8.5,0],[-190.1,-325.5,9.2,0],
  ...islands.filter(i=>i.tree).map(i=>i.tree),
  cedarFork.tree,
  ...oaksWoodland
]

// Additional utility runs on the far side of Water and Snapp. Cable spans
// refer to their previous support by index, as in the original street data.
const poles=oaksPoles(base.poles),initialCount=poles.length
for(const span of [
  [[18.9,180.72],[55.27,198.06],[89.93,214.55],[124.52,231.03]],
  [[154.93,31.055],[202.28,54.3],[236.65,70.13]],
  // Black Oak Drive, along the side opposite the mail shelter.
  [[-1108.5,-1711],[-1134.92,-1687.26],[-1167,-1652],[-1182.4,-1637]]
]){
  for(let i=0;i<span.length;i++){
    const [x,z]=span[i]
    poles.push([x,z,1.125,i?poles.length-1:-1,i===1?6:1])
  }
}

export const additionalPoles=poles.slice(initialCount)
export const furniture={
  ...base,poles,
  // The low 10 mph sign faces the inbound lane at the edge of the lawn.
  limits:base.limits.map(p=>{
    if(p[0]===-1136.39&&p[1]===-1673.09)return [-1151.5,-1671.3,2.39,10]
    if(p[0]===-170.46&&p[1]===-887.73)return [-174.04,-885.95,5.2124,25]
    return p
  }),
  stops:base.stops.map(stop=>{
    const [x,z]=stop
    // The two white street blades are modeled with the entrance walls.
    if(x===-448.47&&z===-947.84)return [x,z,stop[2],'','']
    // West stops at both through roads. Keep the north approach behind
    // the crossing and clear of the wooden distribution pole.
    if(x===187.62&&z===145.99)return [189.98,140.93,2.55,'','']
    if(x===188.61&&z===161.06)return [186.45,164.33,-.561,'','']
    if(x===232.34&&z===79.09)return [238.95,85.26,-.592,'','']
    if(x===245.99&&z===75.61)return [239.12,69.25,2.53,'','']
    return stop
  }),
  lamps:[
    ...base.lamps.filter(([x,z])=>!(x===260.6&&z===56.6) &&
      ![-644.28,-606.45,-565.62].includes(x) && !(x===31.43&&z===186.91))
      .map(p=>p[0]===-356.35&&p[1]===-1141.05?[-371.76,-1112.99,2.5007,0]:oaksLamp(p))
      .filter(Boolean),
    [189.03,143.48,2.55,1],
    // The existing light at the southern end of Twelve Oaks Drive was
    // relocated onto its island by oaksLamp above.
    ...islands.filter(i=>i.lamp&&i.name!=='Twelve Oaks Drive').map(i=>[...i.lamp,0,0]),
    [...cedarFork.lamp,0,0]
  ]
}
