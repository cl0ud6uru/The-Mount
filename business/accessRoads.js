// The teller lane is split into three roads in the survey. Move both
// ends of each shared connection so routing follows the gap between piers.
const tellerEntry=[396.24,181.72],tellerExit=[392.32,171.65]

export function alignServiceRoads(road){
  if(road.type!=='service')return road
  const p=road.p,first=p[0].join(),last=p.at(-1).join()
  let path
  switch(first+' '+last){
    // Water Street. Keep the bank junction, then center the dead end
    // between both rows of perpendicular parking.
    case '72.51,152.57 100.29,200.69':
      path=[p[0],p[1],[113.31,181.59],[102.78,202.13]]
      break
    // ValuMarket. Thread the two diagonal aisles between the painted rows.
    case '535.19,-413.17 477.71,-312.46':
      path=[p[0],[510.17,-374.23],[480.89,-324.73],p[1]]
      break
    case '489.19,-294.04 553.19,-405.49':
      path=[p[0],[491.2,-305.2],[520.36,-354.92],p[1]]
      break
    // Crossroads Station. Keep the connections at both end shops.
    case '408.85,159.21 383.27,146.48':
      path=[...p.slice(0,6),[438.72,58.86],[432.61,69.19],[415.6,97.93],...p.slice(6)]
      break
    // KFC. The pickup windows project into the old centreline.
    case '601.46,-281.62 645.37,-300.84':
      path=[...p.slice(0,3),[621.24,-266.1],[628.3,-268.02],[644.92,-278.51],...p.slice(6)]
      break
    // Park Community Credit Union. Round the end of the four space row.
    case '691.32,-369.37 751.34,-382.96':
      path=[...p.slice(0,2),[724.87,-381.78],[730.52,-387.21],[731.84,-392.1],...p.slice(4)]
      break
    // First Harrison Bank. Align the approach before the covered lane.
    case '381.83,231.23 393.88,182.53':
      path=[...p.slice(0,-1),[399.07,188.99],tellerEntry]
      break
    case '393.88,182.53 391.15,172.1':
      path=[tellerEntry,tellerExit]
      break
    case '391.15,172.1 378.22,153.37':
      path=[tellerExit,...p.slice(1)]
      break
    default:return road
  }
  return {...road,p:path}
}
