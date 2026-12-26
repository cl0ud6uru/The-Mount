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
    // Mt. Washington Middle School. Round the outside row's tight turn
    // between the two surveyed straights, keeping every junction in place.
    case '-102.14,306.72 -87.93,315.93':
      path=[...p.slice(0,6),[-53.44,271.38],[-55.58,270.71],[-57.92,271.23],[-59.58,272.74],p.at(-1)]
      break
    // Farmers Market and Library. Round the southeast end of the plaza
    // row while retaining the shortcut and both street connections.
    case '205.07,60.88 160.11,140.01':
      path=[...p.slice(0,7),[150.98,93.78],[146.82,102.32],[145.74,105.48],[146.48,107.94],...p.slice(11)]
      break
    // Keep the two-way approach in driving order through its junction
    // with the one-way aisle between City Hall and Community Ministries.
    case '176.94,-3.09 164.63,-6.62':
      path=[p[3],p[2],[172.26,-7.78],[173.75,-7.64],[175.11,-7],[176.17,-5.94],[176.8,-4.58],p[0]]
      break
    case '176.94,-3.09 157.2,37.73':
      path=[p[0],[175.78,.35],[164.75,21.48],[162.34,26.26],p[2]]
      break
    // Snapp Street loop. Follow the paved apron parallel to the house
    // and keep the eastern branch connection at the original survey point.
    case '-22.18,-48.19 20.83,-28.37':
      path=[...p.slice(0,5),[18.2,-96.5],[28.54,-93.27],...p.slice(6)]
      break
    // Wendy's. Round the one-way court inside its paved apron and keep
    // the full five-metre lane clear of the neighboring shop's east wall.
    case '722,-146.72 684.89,-115.53':
      path=[p[0],[704.14,-152.97],[701.76,-153.12],[699.63,-152.05],
        [698.32,-150.07],[695.54,-141.68],p.at(-1)]
      break
    // Stout’s Ace Hardware. Ease the bend past the first occupied stall.
    case '-63.61,30.13 -29.72,47.39':
      path=[...p.slice(0,4),[-63.3,50.1],...p.slice(5)]
      break
    // Snapp Street. Follow the concrete throat and paved spur west
    // of the cedar. The surveyed dead end has no connecting roads.
    case '-132.44,-101.8 -84.65,-192.37':
      path=[p[0],[-114.65,-135.33],[-95.35,-176.4],[-94,-183.25],[-89.56,-192.37]]
      break
    // Flatlick to North Bardstown. Stay between the plaza's parking
    // rows through the last market stall, then angle to the junction.
    case '-211.82,-41.84 -138.9,-76.77':
      path=[p[0],p[1],[-154.46,-66.68],p[2]]
      break
    default:return road
  }
  return {...road,p:path}
}
