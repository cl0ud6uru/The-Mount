// The teller lane is split into three roads in the survey. Move both
// ends of each shared connection so routing follows the gap between piers.
const tellerEntry=[396.24,181.72],tellerExit=[392.32,171.65]
const pizzaBend=[-256.86,-281.34]

export function alignServiceRoads(road){
  if(road.type!=='service')return road
  const p=road.p,first=p[0].join(),last=p.at(-1).join()
  let path
  switch(first+' '+last){
    // At Snapp, leave room between the BP corner and the brick office.
    // The two drives share pavement with the front cross aisle.
    case '-167.57,-145.5 -123.53,-142.78':
      path=[p[0],[-127.47,-158.03],p[2]]
      break
    case '-170.99,-153.77 -176.08,-166.16':
      path=[p[0],[-162.45,-155.11],[-155.83,-156.16],[-144.37,-159.12],[-139.55,-164.13],
        [-142.97,-177.59],[-168.25,-170.32],p.at(-1)]
      break
    // The two Post Office branches meet on the north side of the island.
    case '-340.95,-397.3 -276.12,-430.94':
      path=[p[0],[-323.14,-407.21],...p.slice(1)]
      break
    case '-294.71,-423.2 -264.64,-397.6':
      path=[p[0],[-282.31,-396.18],[-278.48,-394.31],[-271.23,-394.38],p.at(-1)]
      break
    // Mount Washington Center. Pass outside the light standard and
    // align the southern approach with the back of the parking row.
    case '-389.92,-260.35 -271.96,-344.19':
      path=[...p.slice(0,7),[-284.54,-266.47],[-289.75,-285.55],...p.slice(9)]
      break
    case '-451.04,-158.31 -260,-159.99':
      path=[...p.slice(0,4),[-345.34,-202.16],[-327.23,-193.54],p.at(-1)]
      break
    // First Baptist's annex entrance and the short drive to WesBanco
    // on the opposite side of North Bardstown.
    case '14.48,69.38 59.17,72.17':
      path=[...p.slice(0,3),[34.87,57.99],...p.slice(4)]
      break
    case '56.7,89.87 46.76,110.84':
      path=[p[0],[52.43,101.06],[48.21,109.47]]
      break
    // Keep the turn clear of the chapel's rear wall and angled parking rows.
    case '210.1,263.82 216.69,251.77':
      path=[p[0],p[1],[220.1,244.55],[225.36,236.1],p[2],p[3],
        [245.14,230.51],[246.91,231.73],[247.64,232.72],[247.61,233.78],...p.slice(5)]
      break
    // The front cross aisle turns on the road side of the last two
    // marked stalls, in front of the shop and its bench.
    case '-170.99,-153.77 -176.18,-127.23':
      path=[p[0],[-178.36,-150.73],[-181.14,-147.53],[-180.38,-145.31],
        [-178.16,-140.8],[-176.68,-136.88],[-175.6,-131.22],p[2]]
      break
    // Pass the parts store's side parking and return to the same yard
    // entrance. The old straight line cut through the occupied row.
    case '-192.11,-205.56 -120.3,-217.42':
      path=[p[0],[-183.29,-204.49],[-174.36,-204.53],[-147.14,-206.5],
        [-143.03,-207.4],[-138.15,-209.47],[-130.3,-213.91],p[1]]
      break
    // Center the shared Fairlane approach between the two office walls.
    case '-234.94,-277.23 -257.1,-250.48':
      path=[p[0],[-239.84,-274.37],[-243.97,-269.61],[-251.86,-259.54],[-255.08,-254.37],p[1]]
      break
    // Todd Drive to the back of the clinic block. Bend around the brick
    // ranch's west corner before passing the two garages on the south.
    case '-420.67,-583.8 -323.75,-569.81':
      path=[p[0],[-414.98,-573.83],[-406.26,-560.37],[-398.69,-551.75],...p.slice(1)]
      break
    // The gravel drive terminates at the garage apron by the stone ranch.
    // The old isolated endpoint lay beyond the garage in the back yard.
    case '-374.4,-716.4 -446.21,-679.11':
      path=[p[0],[-398.16,-706.72],[-409.96,-700.86]]
      break
    // Carry both lanes through the bend between Cindy's covered walk
    // and the end wall of the Lions Club, then head to the rear stalls.
    case '-364.46,-687.93 -293.14,-669.68':
      path=[p[0],[-352.2,-694.05],[-338.92,-702.4],[-330.09,-705.88],
        [-323.78,-708.09],p[1],p[2]]
      break
    // Return from the rear garages through the gap south of the bungalow.
    case '-390.4,-762.21 -380.86,-734.9':
      path=[...p.slice(0,6),[-333.81,-774.81],...p.slice(7,12),[-343.11,-749.55],[-350.83,-745.3],
        [-361.45,-741.75],...p.slice(15)]
      break
    // Shared gravel drive between the tan cottage and Dawson ITP.
    case '-414.7,-831.8 -354.22,-855.83':
      path=[p[0],[-400.2,-837.61],[-385.78,-842.68],p.at(-1)]
      break
    // Stay parallel to the south side of the block shop before angling
    // back toward the parking behind the cottages.
    case '-401.21,-793.16 -341.81,-819.04':
      path=[p[0],[-385.94,-799.88],[-362.35,-807.56],p.at(-1)]
      break
    // The service drive wraps around the eastern end of the Owen Road
    // courtyard. Keep the inbound lane outside the corner of the arcade.
    case '-472.47,-1188.88 -419,-1147.99':
      path=[p[0],p[1],[-457.23,-1161.54],[-447.73,-1147.39],
        [-441.83,-1139.98],p[5],p[6]]
      break
    case '-508.79,-2004.56 -475.49,-2068.73':
      // Stay outside the end bay of the Ranch Road workshops.
      path=[p[0],[-502.25,-2021.33],...p.slice(2)]
      break
    // Ranch Road. Follow the staggered backs of the middle storage
    // buildings and loop around the south end of the aisle.
    case '-624.83,-1832.3 -614.48,-1847.91':
      path=[p[0],[-628.73,-1812.73],[-634.81,-1791.57],[-641.26,-1770.54],
        [-643.24,-1761.61],[-642.46,-1757.57],[-640.4,-1754.71],[-636.52,-1754.3],
        [-632.48,-1756.46],[-629.26,-1760.26],[-625.83,-1769.77],[-619.4,-1786.6],
        [-612.71,-1804.41],[-609.27,-1813.28],[-607.33,-1819.59],[-606.35,-1822.74],
        [-604.3,-1826.1],[-601.38,-1832.03],[-602.86,-1838.01],p.at(-2),p.at(-1)]
      break
    // The east edge of the metal shop and the new brick shop both
    // extend into the original service road survey. Keep the branches.
    case '-524.79,-2430.16 -489.27,-2531.74':
      path=[...p.slice(0,3),[-524.3,-2479.69],[-516.42,-2482.48],[-511.02,-2486.93],
        [-505.34,-2511.23],[-505.6,-2516.55],...p.slice(9)]
      break
    case '-521.18,-2427.59 -523.07,-2362.13':
      path=[...p.slice(0,12),[-537.37,-2380.46],[-535.57,-2375.51],[-531.76,-2368.74],p.at(-1)]
      break
    // Follow the paved drive past the pizzeria lamp and the terrace.
    case '-234.96,-312.83 -259.02,-282.71':
      path=[p[0],[-238.66,-307.02],[-245.92,-299.16],pizzaBend]
      break
    case '-259.02,-282.71 -279.98,-249.26':
      path=[pizzaBend,[-262.58,-273.19],[-267.41,-263.51],[-277.35,-247.61]]
      break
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
      path=[...p.slice(0,7),[150.35,93.4],[146.96,102.34],[146.02,105.47],[146.99,108],...p.slice(11)]
      break
    // Keep the two-way approach in driving order through its junction
    // with the one-way aisle between City Hall and Community Ministries.
    case '176.94,-3.09 164.63,-6.62':
      path=[p[3],p[2],[172.26,-7.78],[173.75,-7.64],[175.11,-7],[176.17,-5.94],[176.8,-4.58],p[0]]
      break
    case '176.94,-3.09 157.2,37.73':
      path=[p[0],[175.78,.35],[164.75,21.48],[162.34,26.26],p[2]]
      break
    // Turn outside the fenced rear yard on the church-side return.
    case '-24.67,3.29 1.45,-37.67':
      path=[p[0],[-17,-8.38],[-13.49,-13.66],[-9.38,-18.7],[-5.81,-22.68],[-3.83,-25.95],p.at(-1)]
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
      path=[...p.slice(0,4),[-62.98,49.39],[-57.5,53.16],[-49.9,55.27],...p.slice(7)]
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
