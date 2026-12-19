// Keep the survey identifiers used by the architecture while applying
// verified land use, signage and corrected wall outlines to the game map.
import survey from './data/town.json' with {type:'json'}
import roadSurvey from './data/roads.json' with {type:'json'}
import {sites,siteFor,siteFrame} from './business/index.js'
import {rectangle,shift} from './business/kit.js'

const corrections=new Map([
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
export const roads=roadSurvey.map(road=>{
  const [[x,z]]=road.p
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
const replaced=new Set(['1092.42,-521.73','1077.92,-544.63','1075,-517.6'])
export const buildings=survey.filter(b=>!replaced.has(b.x+','+b.z)).map(b=>{
  const site=siteFor(b)
  if(!site)return b
  const [name,type]=corrections.get(site.x)||[b.name,b.type]
  const p=site.outline?rectangle(siteFrame(site,b),...site.outline):b.p
  return {...b,name,type,p}
})

for(const site of sites){
  if(!site.newFootprint)continue
  const {x,z,angle,newFootprint}=site
  buildings.push({...newFootprint,x,z,angle,p:rectangle(site,0,0,newFootprint.w,newFootprint.d)})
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
