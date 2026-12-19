// The source generator mistook the approaches to four wash bays for a
// parking row. Suppress the paint and cars but keep the seeded car order.
export function washApproach(x,z,angle){
  return angle===.4423&&x>=-299.2&&x<=-272.5&&z>=735.1&&z<=747.7
}

// Aerial spaces are line markings. Some sites have many more stripes
// than cars. Keep these open in both the visual scene and the lane tests.
export function vacant(x,z,angle){
  if(washApproach(x,z,angle))return true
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
