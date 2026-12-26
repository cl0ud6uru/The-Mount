// The road generator inferred two continuous lines from street length.
// Match their original supports only, so adjacent routes and any surveyed
// distribution hardware remain in place.
const roadside = new Set([
  // Oak Creek Drive
  '2055.97,-33.88','2041.22,26.93','2053.63,88.63','2074.64,145.56',
  '2074.73,202.98','2064.62,263.14','2053.96,322.84','2017.86,360.34',
  '1958.63,366.54','1898.41,370.97','1847.09,352.16','1811.1,304.6',
  '1769.87,258.16','1723.12,218.62','1676.27,179.55','1633.53,137.92',
  '1592.75,83.86','1560.52,40.77','1545.09,-11.04','1554.07,-61.24',
  // Twelve Oaks Drive
  '810.43,-84.9','864.55,-101.84','912.55,-70.54','966.5,-41.42',
  '1022.16,-13.31','1079.68,3.44','1118.99,42.86','1124.51,98.27',
  '1121.22,168.22','1140.24,219.45','1146.34,277.34','1146.66,338.73',
  '1153.94,400.28','1172.84,458.92','1193.56,516.48','1218.33,572.94',
  '1255.74,622.88','1303.43,662.94','1350.06,700.29'
])

export function oaksPoles(source,omitted){
  const poles=[],remap=[]
  let crossing=false
  for(let i=0;i<source.length;i++){
    const [x,z,,prev,flags]=source[i]
    if(!flags&&(roadside.has(x+','+z)||omitted?.has(x+','+z))){
      if(x===912.55&&z===-70.54)crossing=true
      continue
    }
    const row=source[i].slice()
    row[3]=remap[prev]??-1
    // Preserve the renderer's original transformer spacing after compaction.
    if(!flags)row.original=source[i].original??i
    remap[i]=poles.length
    poles.push(row)
  }
  if(crossing){
    // One span crosses the entrance behind the paired walls. The far
    // support is estimated along the observed wires, beyond the north arch.
    const x=911.65,z=-66.4,u=942.17,v=-123.79
    const angle=Math.atan2(u-x,v-z)
    const near=[x,z,angle,-1],far=[u,v,angle,poles.length]
    near.original=far.original=-1
    poles.push(near,far)
  }
  return poles
}
