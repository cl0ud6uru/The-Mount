import {streetTrees} from './business/grounds.js'
import {oaksLamp,oaksTreeMoves} from './business/oaks/landscape.js'
import {oaksWoodland} from './business/oaks/woodland.js'
import {islands,cedarFork} from './business/oaks/islands.js'
import {oaksPoles} from './business/oaks/poles.js'
import {jasperSpans} from './business/jasper.js'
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
  ['-695.1,-1164.8',[-698.7,-1168.99,7.4,0]], // Lawn beyond the East Lakeview turnaround
  ['-449.22,-410.89',[-448,-408.88,12.5,0]], // Georgia Avenue, beside the long drive
  // Fairlane's gravel turnout and the strip between two garage drives.
  ['-85.45,-267.58',[-81.38,-267.68,8.3,0]],
  ['-97.41,-319.82',[-95.54,-321.55,9.7,0]],
  // The crowns hang over both Hilltop drives and the white garage.
  ['3.66,-111.57',[2.8,-109.5,11.4,0]],
  ['-3.42,-118.65',[-4.63,-113.3,10.5,1]],
  ['5.37,-136.72',[6.74,-138.44,7.8,0]],
  // Keep the Hilltop walk and the doors of the small sheds clear.
  ['-47.85,-200.68',[-52.6,-198.07,10.6,0]],
  ['-40.28,-209.47',[-40.03,-213.45,11.3,0]],
  ['9.03,-224.85',[12.33,-224.83,8.7,0]],
  // The tree beside the Clarks Drive house stands on the lawn by the drive.
  ['-474.9,-1813.6',[-481.87,-1806.42,9.8,0]],
  // North Bardstown. The Post Office shortcut, the rear of the shopping
  // center and the two drives at Snapp pass under the edges of these crowns.
  ['-293,-418',[-295.08,-414.55,9,0]],
  ['-432.86,-193.36',[-434.24,-194.04,6.8,0]],
  ['-358.15,-205.81',[-359.4,-203.52,9.7,0]],
  ['-288.33,-171.63',[-285.37,-176.66,10.9,0]],
  ['-284,-169',[-280.61,-174.57,11,0]],
  ['-126.75,-160',[-126.11,-161.54,9,0]],
  ['-93.26,-176.51',[-91.72,-176.13,9.8,0]],
  ['-99.85,-172.61',[-100.57,-172.94,9.8,0]],
  ['-102.78,-164.55',[-104.11,-165.33,10.7,0]],
  // At the library and First Harrison, keep the end of the aisle open.
  ['183.88,105.62',[183.49,107.07,6.9,0]],
  ['353.75,213.25',[352.23,213.91,11,0]],
  // Flatlick Road. The gravel loop is open to the rear of the house.
  ['-151.12,31.49',[-145.99,30.07,10.7,0]],
  ['-145.51,17.33',[-152.52,24.9,8.1,0]],
  ['-147.71,-0.98',[-158.08,33.57,7.5,0]],
  ['-152.83,10.01',[-143.18,18.29,5.1,0]],
  ['-162.11,-10.25',[-176.04,-5.32,9,0]],
  // West Avenue. The maple stands west of the concrete walk to the ramp.
  ['177.84,136.65',[174.202,134.26,9.9,0]],
  // The planted island sits in the parking row beside the tan metal shop.
  ['-199.5,-115.75',[-192.31,-124.15,4.69,0,.74]],
  // The Evans and Meadowview service yards and entrances.
  ['245.85,-396.24',[239.015,-398.551,5.7,0]],
  // Keep the Evans Lane and Lloyd Court driveways and paths open.
  ['129.88,-111.08',[131.35,-113.03,5.62,1]],
  ['148.19,-133.54',[151.37,-138.39,14.8,1]],
  ['105.96,-137.94',[105.52,-146.37,14.8,0]],
  ['161.13,-166.26',[160.31,-158.52,12.8,0]],
  ['133.06,-162.35',[131.67,-155.13,12.1,0]],
  ['167.48,-157.23',[158.17,-149.65,15.3,0]],
  ['170.17,-183.59',[175.04,-180.99,9.8,0]],
  ['277.34,-138.92',[280.7,-137.98,8.7,0]],
  ['214.36,-186.04',[213.45,-190.41,10,0]],
  ['212.4,-178.22',[208.84,-175.79,9.4,0]],
  ['198.97,-226.56',[196.48,-224.48,9.9,0]],
  // Give the Old Mill and Evans Lane approaches room beside the trees.
  ['229.98,460.45',[228.09,459.52,9.4,0,0.8]],
  ['248.54,458.74',[248.54,458.74,7,0,0.65]],
  ['245.85,472.41',[245.85,472.41,9.2,0,0.6]],
  // Keep trunks clear of the surveyed homes, porches and driveways.
  ['239.75,400.63',[236.87,399.31,7.7,0]],
  // Keep trunks clear of the surveyed homes, porches and driveways.
  ['69.82,303.96',[72.64,308.23,10.2,0]],
  ['73,335.94',[72.98,334.45,10.5,0,0.84]],
  ['88.62,347.66',[89.98,347.66,7.7,0,0.74]],
  ['81.54,341.55',[81.54,341.55,10,0,0.7]],
  ['85.45,354.49',[86.95,355.28,9.6,0,0.68]],
  ['448.97,206.79',[446.07,210.46,9.8,0]],
  // The Water Street school drive and the lawn beside the pool fence.
  ['-64.21,155.52',[-55.47,165.38,7.4,1]],
  ['-30,181.5',[-33.28,184.1,15,0]],
  ['-26.86,175.29',[-25.15,171.76,9.5,0]],
  ['489.5,205.32',[491.55,206.4,8.7,1]],
  ['142.4,502',[148.6,509.6,9.2,0]],
  ['157.47,-60.06',[157.47,-60.06,8.6,1,.8]],
  // Jasper Court, West Street and the cleared Evans lot.
  ['202.88,-114.75',[201.74,-115.96,9.3,0,0.65]],
  ['196.04,-114.01',[196.04,-114.01,11,0,0.68]],
  ['223.39,-56.4',[211.94,-62.74,11.3,0,0.68]],
  ['237.06,-73.97',[238.46,-78.11,9.3,0,0.69]],
  ['116.46,300.54',[111.17,304.83,9.5,0]],
  ['106.93,-28.08',[97,-31.1,8.1,0,0.77]],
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
  // Transplant the trunks out of the Jasper walks and drives.
  ['271.73,4.15',[271.52,15.87,8.4,0]],
  ['243.41,-50.05',[237.65,-52.33,7.2,0]],
  ['279.79,-36.87',[271.84,-38.88,8.7,0]],
  ['174.07,-48.83',[170.295,-49.213,3.8,0]],
  ['216.8,-41.99',[208,-45.67,5.52,0]],
  ['251.71,-22.95',[247.02,-25.92,7.2,0]],
  ['305.18,-31.49',[299.8,-31.62,9.6,0]],
  // Old Mill service lane and side porches.
  ['243.16,366.46',[241.02,367.5,9.8,0]],
  ['196.29,318.85',[192.73,322.98,6.4,0,.54]],
  ['182.13,344.73',[162.63,338.03,11.4,0,.72]],
  ['159.18,349.85',[156.62,348.19,9.2,0]],
  // The work yard between the barber shop and new brick hall is open.
  ['284.42,61.52',[306.39,5.72,7.9,0]],
  ['284.18,48.34',[315.6,10.15,9.3,0]],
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
// Unflagged poles inferred from road length across the East Street bend.
const omitted=new Set(['365.92,345.71','397.36,361.09','434.98,379.49','448.96,401.38'])
const poles=oaksPoles(base.poles,omitted),initialCount=poles.length
for(const p of poles){
  if(p[0]===424.08&&p[1]===173.82){p[0]=429.58;p[1]=173.64}
  if(p[0]===469.4&&p[1]===281){p[0]=468.36;p[1]=283.79}
  if(p[0]===277.93&&p[1]===8.06){p[0]=282.38;p[1]=2.54}
  if(p[0]===195.14&&p[1]===364.69){p[0]=196.8;p[1]=359.9}
  // The line at Station 1 crosses the entire apron in a single span,
  // from the lawn by AutoZone to the grass beyond the parking stops.
  if(p[0]===-317.67&&p[1]===-575.06){p[0]=-311.86;p[1]=-559.79}
  if(p[0]===-333.16&&p[1]===-620.48){p[0]=-334.58;p[1]=-623.83}
}
const stationNorth=poles.find(([x,z])=>x===-334.58&&z===-623.83)
if(stationNorth){
  const previous=stationNorth[3]
  stationNorth[3]=poles.length
  poles.push([-328.9,-605.14,-2.8128,previous])
}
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

// Timber supports running from Snapp along the Dooley drive.
const snappPole=poles.findIndex(p=>p[0]===429.58&&p[1]===173.64)
poles.push([434.33,193.48,-.586,snappPole,8])
poles.push([409.56,230.86,-.586,poles.length-1,8])
poles.push([271.55,86.38,1.125,poles.findIndex(p=>p[0]===236.65&&p[1]===70.13),8])
const spans=jasperSpans(poles)
export const additionalPoles=poles.slice(initialCount)
// Clear the estimated historic lamps from the surveyed lawns and drives
// on East, Old Mill, Snapp and Jasper Court.
const unlit=new Set(['359.46,326.41','349.27,359.12','361.88,89.32',
  '388.81,48.39','323.68,110.83','267.74,-25.62','279.02,90.09'])
export const furniture={
  ...base,poles,spans,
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
    if(x===337.45&&z===128.82)return [337.89,129.9,...stop.slice(2)]
    if(x===352.28&&z===125.98)return [353.17,125.65,...stop.slice(2)]
    if(x===296.67&&z===-16.38)return [294.35,-16.04,...stop.slice(2)]
    // Put the sign on the grass beyond both walks at the Lloyd Court corner.
    if(x===178.5&&z===-152.49)return [181.16,-153.28,...stop.slice(2)]
    return stop
  }),
  lamps:[
    ...base.lamps.filter(([x,z])=>!unlit.has(x+','+z) && !(x===260.6&&z===56.6) &&
      ![-644.28,-606.45,-565.62].includes(x) && !(x===31.43&&z===186.91) && !(x===413.39&&z===433.26))
      .map(p=>p[0]===-356.35&&p[1]===-1141.05?[-371.76,-1112.99,2.5007,0]:oaksLamp(p))
      .map(p=>{
        if(!p)return
        if(p[0]===-427.89&&p[1]===-393.13)return [-428.57,-394.74,...p.slice(2)]
        if(p[0]===-30.09&&p[1]===-308.99)return [-32.55,-308.32,...p.slice(2)]
        // Move the Stout corner lamp off the garage approach.
        if(p[0]===-253&&p[1]===-739.63)return [-248.86,-732.23,...p.slice(2)]
        if(p[0]===513.17&&p[1]===319.6)return [510.16,318.17,...p.slice(2)]
        if(p[0]===381.68&&p[1]===288.76)return [384.21,283.28,...p.slice(2)]
        if(p[0]===198.37&&p[1]===333.62)return [201.77,326.77,...p.slice(2)]
        return p
      }).filter(Boolean),
    [189.03,143.48,2.55,1],
    // The existing light at the southern end of Twelve Oaks Drive was
    // relocated onto its island by oaksLamp above.
    ...islands.filter(i=>i.lamp&&i.name!=='Twelve Oaks Drive').map(i=>[...i.lamp,0,0]),
    [...cedarFork.lamp,0,0]
  ]
}
