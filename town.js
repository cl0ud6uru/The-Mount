// Keep the survey identifiers used by the architecture while applying
// verified land use, signage and corrected wall outlines to the game map.
import survey from './data/town.json' with {type:'json'}
import roadSurvey from './data/roads.json' with {type:'json'}
import {alignServiceRoads} from './business/accessRoads.js'
import {sites,siteFor,siteFrame} from './business/index.js'
import {rectangle,shift} from './business/kit.js'
import {apartmentRow,officeWalls} from './northBlock.js'
import {snappShop,snappWing} from './westStreet.js'
import {isPeoplesBank,bankOutlines} from './business/bardstown/peoples.js'
import {isFirstBaptist,churchOutlines} from './business/bardstown/baptist.js'
import {isMcFarland,funeralPlan} from './business/bardstown/mcfarland.js'
import {meadowviewPlan} from './business/bardstown/meadowviewLots.js'
import {laundryFrame,laundryWalls} from './business/bardstown/fairlaneLot.js'

const corrections=new Map([
  [133.79,['Mount Washington Community Ministries','civic']],
  [340.55,['East Bullitt Animal Clinic','civic']],
  [428.83,['Shelter Insurance','shop']],
  [246.65,[undefined,'shop']],
  [1808.6,['Club at Twelve Oaks','civic']],
  [373.68,[undefined,'house']],
  [351.61,[undefined,'house']],
  [1814.67,['Schoppenhorst Underwood & Brooks Funeral Home','civic']],
  [-109.01,['Allure Aesthetic Associates','shop']],
  [-1804.42,['Critter Connection','shop']],
  [-1683.65,['Bullitt Automotive Care','shop']],
  [-1619.29,['Spalding Mattress Plus','shop']],
  [-1854.28,['Lambright’s Body Shop','shop']],
  [-1893.17,['Tellennium Building A','shop']],
  [32.95,['The Council Cigar Lounge','shop']],
  [-232.96,['Pearl’s Food Mart','shop']],
  [-253.88,['Valero','roof']],
  [-290.22,['Self-service car wash','shop']],
  [-125.86,['Crossroads Cuts and The Zen Zone','shop']],
  [-175.91,['Joseph Geraci Family Dentistry','civic']],
  [-144.86,['Insurance Options Inc.','shop']],
  [644.01,['209 High Point Court','civic']],
  [636.55,['211 High Point Court','civic']],
  [215.42,['Mt. Washington Florist & Coffee Bar','shop']],
  [222.85,['Grace on Main Boutique','shop']],
  [487.58,['Goodwill','shop']],
  [610.09,['James’ Jewel Box','shop']],
  [449.02,['Louisville Gymnastics','shop']],
  [-335.15,['Mount Washington Center','shop']],
  [234.68,['Dollar Tree','shop']],
  [529.81,['L&N Federal Credit Union','shop']],
  [-18.88,['Stock Yards Bank & Trust','shop']],
  [437.07,['Crossroads Station','shop']],
  [-116.07,['Precision Auto Body','shop']],
  [411.05,['Church of the Crossroads','church']],
  [-2669.17,['Church on Wales Run','church']],
  [105.92,[undefined,'house']],
  [81.44,[undefined,'house']],
  [72.64,[undefined,'house']],
  [147.59,[undefined,'house']],
  [-1731.64,['El Nopal and Dale’s Pools','shop']],
  [-1748.18,[undefined,'shop']],
  [570.61,['7 Brew Coffee','shop']],
  [727.74,["Flipdaddy's",'shop']],
  [-252.72,['AutoZone','shop']],
  [848.98,['Fast Pace Health','civic']],
  [806.25,['138 East Brooke Court','shop']],
  [-339.09,['Early Intervention and Consultation Services','civic']],
  [-379.96,['LifeLine Community Fellowship','church']],
  [-325.28,[undefined,'church']],
  [143.34,['First Christian Church','church']],
  [129.87,['First Christian Church Hall','church']],
  [459.85,['German American Bank','shop']],
  [1681.78,['Calvary Christian Center','church']],
  [-988.57,['Mt. Washington Missionary Baptist Church','church']],
  [-979.63,['Fellowship Hall','church']],
  [2139.67,['First Assembly of God','church']],
  [727.24,["Wendy's",'shop']],
  [734.13,["Zaxby's",'shop']],
  [278.83,['44 CrossFit','shop']],
  [-583.94,['Valero','roof']],
  [-593.48,['Speedy Mart','shop']]
])

// The Station parking aisles connect at two separate points on Eastbrooke
// Pointe Drive. Share those exact points with the street graph for routing.
const west=[1016.25,-514.84],east=[1071.9,-498.13]
const westAisle=[1020.51,-531.62],eastAisle=[1076.78,-517.31]
export const roads=roadSurvey.map(alignServiceRoads).map(road=>{
  const [[x,z]]=road.p
  // The rear aisles at 209 and 211 High Point follow the ends of the
  // striped parking rows. Keep the shared drive and adjoining roads joined.
  if(x===670.5&&z===-579.77&&road.type==='service'){
    const p=road.p
    if(p.at(-1)[0]===621.47)return {...road,p:[...p.slice(0,3),[670.72,-549.15],[667.83,-543.88],[635.99,-491.85],...p.slice(3)]}
    if(p.at(-1)[0]===621.01)return {...road,p:[p[0],[668.27,-582.8],[650.75,-591.29],[638.1,-595.33],p[1]]}
  }
  // Follow the bend around the chapel's north corner. Retain the shared
  // junctions between the parking rows and the side street.
  if(road.type==='service'&&x===235.88&&z===224.23&&road.p[1][0]===254.45)
    return {...road,p:[road.p[0],[250.63,190.83],...road.p.slice(1)]}
  if(road.name==='West Street'){
    // Follow the bend alongside the coffee patio between Snapp and Bardstown.
    const p=road.p.flatMap(point=>point[0]===239.17&&point[1]===77.37?[point,[216.37,108.88]]:[point])
    return {...road,p}
  }
  if(x===1107.42&&z===-475.77&&road.type==='service'){
    const p=road.p.flatMap(point=>{
      if(point[0]===1073.94)return [point,east]
      if(point[0]===1043.44)return [point,west]
      return [point]
    })
    return {...road,name:'Eastbrooke Pointe Drive',p}
  }
  // The return lane runs around the end of the Valvoline shop. Keep the
  // original junctions at both ends and the through lane in the middle bay.
  if(x!==-35.84||z!==-1118.09||road.p.at(-1)[0]!==-58.9)return road
  return {...road,p:[road.p[0],[-40.03,-1119.09],[-57.38,-1110.11],[-59.93,-1107.86],
    [-60.79,-1104.83],[-60.07,-1101.52],[-59.32,-1097.88],road.p.at(-1)]}
})
for(const p of [[west,westAisle],[east,eastAisle],[[1009.89,-534.32],westAisle,eastAisle,[1104.74,-510.2]]]){
  roads.push({type:'service',service:'parking_aisle',name:'',width:5,lanes:2,oneway:false,p})
}

// The 156 Eastbrooke Pointe center replaced three houses in the older
// survey. The strip and service aisles are visible in December 2024.
const replaced=new Set(['1092.42,-521.73','1077.92,-544.63','1075,-517.6',
  // Twelve Oaks. An open driveway on Springview, the cleared Woodside
  // site, two attached projections and a second outline across a drive.
  '994.62,142.58','1051,382.59','1381.38,440.41','1377.52,-57.23','1253.78,129.36'])
// Three roof polygons overlapped a vehicle lane. Shift each model and its
// collision boundary together, preserving the roof outline and orientation.
const setbacks=new Map([
  ['2751.08,-1201.14',[-1.9,-1.6]],
  ['-896.87,1412.86',[2.6,-.5]],
  ['-1872.23,1514.86',[.3,1.8]]
])
export const buildings=survey.filter(b=>!replaced.has(b.x+','+b.z)).map(b=>{
  const offset=setbacks.get(b.x+','+b.z)
  if(offset){
    const [dx,dz]=offset
    return {...b,x:b.x+dx,z:b.z+dz,p:b.p.map(([x,z])=>[x+dx,z+dz])}
  }
  // Replace both pre-construction outlines. The map, collision index and
  // drawing batches all use the new front and rear wall positions.
  const snapp=b.x===301.81&&b.z===70.21?snappShop:b.x===304.57&&b.z===56.77?snappWing:null
  if(snapp)return {...b,...snapp,type:'shop',p:rectangle(snapp,0,0,snapp.w,snapp.d)}
  // The brewery is built by downtown.js, outside the site registry.
  if(b.x===194.85&&b.z===182.78)return {...b,type:'shop',name:'Gallant Fox Brewing'}
  const meadowview=meadowviewPlan(b)
  if(meadowview)return {...b,...meadowview}
  if(b.x===officeWalls.x&&b.z===officeWalls.z)return {...b,...officeWalls}
  if(b.x===apartmentRow.x&&b.z===apartmentRow.z)return {...b,...apartmentRow}
  if(isMcFarland(b))return {...b,...funeralPlan(b)}
  if(isPeoplesBank(b))return {...b,height:9.227,outlines:bankOutlines(b)}
  if(isFirstBaptist(b))return {...b,height:17.05,outlines:churchOutlines(b)}
  // Keep the Fairlane key for the two storefronts and their lettering.
  // The metal parts store next door now has its own independent footprint.
  if(b.x===laundryFrame.x&&b.z===laundryFrame.z){
    const p=laundryWalls.map(([u,v])=>{const {x,z}=shift(laundryFrame,u,v);return [x,z]})
    return {...b,...laundryFrame,p,w:47.56,d:24.74,roofColor:0xe3dac6,height:5}
  }
  const site=siteFor(b)
  if(!site)return b
  // A North Bardstown house and a Village house can share an easting.
  // Edits on a registered site use its full survey key.
  const [name,type]=site.revision?[b.name,b.type]:corrections.get(site.x)||[b.name,b.type]
  const p=site.outline?rectangle(siteFrame(site,b),...site.outline):b.p
  return {...b,name,type,p,...site.revision}
})

for(const site of sites){
  if(!site.newFootprint)continue
  const {x,z,angle,newFootprint}=site
  const p=site.outline?rectangle(siteFrame(site),...site.outline):rectangle(site,0,0,newFootprint.w,newFootprint.d)
  buildings.push({...newFootprint,x,z,angle,p})
}

// Survey anchors may sit at the corner of a larger replacement building.
// Export the rectangle's actual centre and orientation along with its outline.
export function buildingData(){
  return buildings.filter(b=>!siteFor(b)?.cleared).map(b=>{
    const site=siteFor(b)
    if(!site?.outline)return b
    const [u,v,w,d,rotation=0]=site.outline
    return {...b,...shift(siteFrame(site,b),u,v,rotation),w,d}
  })
}
