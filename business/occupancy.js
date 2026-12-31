// The parking generator mistook the wash approaches for marked stalls.
// Suppress paint and cars while preserving the seeded order elsewhere.
export function washApproach(x,z,angle){
  // Two spurious spaces across the rear apron at 714 N Bardstown.
  if(angle===-1.2298&&((x===-231.5&&z===-565.1)||(x===-230.6&&z===-562.3)))return true
  return angle===.4423&&x>=-299.2&&x<=-272.5&&z>=735.1&&z<=747.7
}

// Aerial spaces are line markings. Some sites have many more stripes
// than cars. Keep these open in both the visual scene and the lane tests.
export function clubhouseApproach(x,z){
  return x===1823.4&&z===10||x===1822.9&&z===7.1
}

// Opposing rows on the shared drive behind the Flatlick apartments.
export function flatlickStall(x,z,angle){
  return (angle===-.44921||angle===-.44269)&&x>=-396&&x<=-311&&z>=-230&&z<=-188
}

// Duplicate rows over the same pavement, or stalls inside surveyed
// walls, fences or driveways. Keep the seeded draw for each old stall.
const oldStalls=new Set([
  '176.59,94.31','179.28,95.19', // library bays set back from the east gable walk
  '-182.47,-223.44','-181.91,-220.81','-181.34,-218.19','-180.78,-215.56', // parts store, replaced by fence-side bays
  '-486.4,-2490.8','-485.8,-2493.7','-485.2,-2496.6','-484.5,-2499.5', // portable display aisle
  '-441.5,-2170.3','-441.5,-2167.4','-441.6,-2164.4', // Ranch Road
  '-527.7,-1217.5','-488.1,-1162', // playground and Owen Road
  '-433.2,-1233.4','-422.8,-1225', // through lane to the Owen Road workshop
  // Replace the row over the Federick fence with the marked apartment spaces.
  '-832.8,-1610.3','-835.2,-1612','-837.6,-1613.7','-840.1,-1615.4',
  '-842.5,-1617','-844.9,-1618.7','-847.4,-1620.4',
  '-881,-1747.2','-883.3,-1748.9','-891.1,-1770.6','-889.3,-1773', // Meadows lawn and crosswise stalls
  '-425.2,-817.7','-424.2,-814.9', // Appollo corner
  '-408.2,-779.6','-411.5,-784.5', // garage approach
  '-402.6,-750.3','-398.7,-746.8','-397.9,-743.9', // gravel court
  '-336.4,-581.4','-335.5,-578.6','-334.6,-575.8', // gravel apron opposite Station 1
  '-178.86,-138.92','-176.45,-140.31' // through drive beside the tan shop
])
export function replacedRow(x,z,angle){
  // Two apparent parking rows on Ranch Road are horizontal tanks.
  // Cindy's stalls follow the canopy. Lions Club stalls are at the rear.
  return oldStalls.has(x+','+z)||
    angle===-2.0368&&x>=-433.4&&x<=-416.5&&z>=-2109.4&&z<=-2093||
    angle===-1.2227&&x>=-365.6&&x<=-357.5&&z>=-719.1&&z<=-696.9||
    angle===-.998&&x>=-350.4&&x<=-334.4&&z>=-685.3&&z<=-660.5
}

export function vacant(x,z,angle){
  if(replacedRow(x,z,angle))return true
  // Leave the approach to the twin roller doors and the central drive clear.
  if(angle===2.054&&x>=-419.8&&x<=-408.8&&z>=-803&&z<=-782.1)
    return ![-408.8,-415.6,-418.4].includes(x)
  if(angle===-1.2005&&x>=-402.3&&x<=-399.1&&z>=-753.8&&z<=-745.6)return true
  if(clubhouseApproach(x,z))return true
  // A long pickup in the end bay overhangs the turn beside the chapel.
  if(x===236&&z===228.1)return true
  // Preserve the Old Mill approach and the access lane behind Jasper Court.
  if(x===228.3&&z===314.52||x===177.91&&z===4.47)return true
  // Keep the central aisle and walk open in the Village Lane office court.
  if(angle===.2654&&x>=-419.7&&x<=-405.5&&z>=-990&&z<=-986.1)return true
  if(washApproach(x,z,angle))return true
  // Keep the bend in Mount Washington Center's north service loop clear.
  if(x===-300.59&&z===-344.55&&angle===-1.32728)return true
  // The March aerial shows open stalls on either side of the library
  // drive and at the top of the angled row behind the funeral home.
  if(angle===-2.0169&&x>=150.31&&x<=154.44&&z>97&&z<106)return x!==151.69
  if(x===144.1&&z===97.55||x===240.55&&z===230.82)return true
  // Keep most of the marked bays empty behind WesBanco, as on Water Street.
  if(x>=-15.4&&x<=25.6&&z>=119.6&&z<=154.3&&
    [-.54042,-.5586,-2.08994,-2.04991,-2.09407,-2.09086].includes(angle))
    return ![9.38,17.62,24.16,4.2].includes(x)
  // The west garages have open aprons in front of the service doors.
  if(x>=-1896&&x<=-1815&&z>=1348&&z<=1447){
    if(angle===.2018)return x!==-1841.9
    if(angle===.2092)return x!==-1895.6&&x!==-1884.1
    if(angle===-1.2756)return [-1819.6,-1817.9,-1817].includes(x)
    if((x===-1855&&z===1354.7)||(x===-1856.2&&z===1369.3))return true
  }
  // Leave the end spaces by two utility poles and the City Hall flagpole open.
  if((x===545.7&&z===316.5)||(x===-358.5&&z===-699.7)||(x===175.13&&z===9.64))return true
  // Stout's inventory display and central entrance need room between cars.
  if(angle===-.33693&&x>=-73.87&&x<=-32.38&&z>=51.48&&z<=66.02)return x!==-62.8&&x!==-46.21
  // The five spaces beside the west insurance office face the ramp.
  // Their perpendicular replacements are laid out in insurance.js.
  if(angle===.8591&&x>=-148.7&&x<=-141&&z>=645&&z<=653.9)return true
  // This former drugstore was vacant during the street survey. Retain the
  // stripes but leave the diamond windows and the drive lane unobstructed.
  if(x>=-260&&x<=-204&&z>=-475&&z<=-380&&[-1.22128,-1.21286,.33282].includes(angle))return true
  // Two overlapping rows at Speedy Mart cover the actual fuel forecourt.
  if(x>=-595&&x<=-558&&z>=-1260&&z<=-1225&&(angle===1.9052||angle===1.8504))return true
  // Keep the end bays open beside the diner and the Lakeview driveway.
  if(angle===1.9048&&x>=-555&&x<=-525&&z>=-1175&&z<=-1092)
    return ![-527.1,-531,-532.9,-535.8,-538.7,-540.6,-544.5,-548.4,-550.3].includes(x)
  // Keep the view of the Methodist portico and the Bethany walk open.
  if(x<-238&&x>-413&&z>-135&&z<51&&[-.44726,-.44668,-2.01671,-2.01179].includes(angle)){
    const u=(x+314.38)*Math.cos(2.76032)-(z+14.56)*Math.sin(2.76032)
    return Math.abs(u)<14||Math.abs(Math.round(x*11+z*3))%5!==0
  }
  if(angle===2.5699&&x<-1580&&x>-1610&&z<-920&&z>-940)return x!==-1597.9
  if(z>1326&&z<1338&&[-1802.5,-1793.9,-1791.1,-1788.2,-1782.5].includes(x))return true
  // The west El Nopal lot reuses these two rows with an open entrance aisle.
  if(angle===.9619&&x>=-1724&&x<=-1698&&z>=1318&&z<=1349)return true
  // Mount Washington Center. Leave an aisle at the salon and a clear
  // approach to the covered walk opposite the Meadowview signal.
  if(x>-348&&x<-231&&z>-378&&z<-228&&[-1.30028,-1.32728,-2.11521].includes(angle)){
    const u=(x+335.15)*Math.cos(1.89602)-(z+285.63)*Math.sin(1.89602)
    if(Math.abs(u-1)<4.85||Math.abs(u-35.5)<4||Math.abs(u+20)<1.9)return true
    const hash=Math.abs(Math.round(x*17+z*11))
    return hash%10>=(angle===-1.30028?4:2)
  }
  return false
}
