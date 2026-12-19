// Aerial spaces are line markings. Some sites have many more stripes
// than cars. Keep these open in both the visual scene and the lane tests.
export function vacant(x,z,angle){
  if(z>1326&&z<1338&&[-1802.5,-1793.9,-1791.1,-1788.2,-1782.5].includes(x))return true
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
