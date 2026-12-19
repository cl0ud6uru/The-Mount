// Keep the survey identifiers used by the architecture while applying
// verified land use, signage and corrected wall outlines to the game map.
import survey from './data/town.json' with {type:'json'}
import {sites,siteFor,siteFrame} from './business/index.js'
import {rectangle,shift} from './business/kit.js'

const corrections=new Map([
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

export const buildings=survey.map(b=>{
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
