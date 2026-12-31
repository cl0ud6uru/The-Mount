// Site plans share the same coordinate system as the models. Keep an
// explicit list of occupied bays so the entrance and accessible aisles stay free.
import {rectangle,shift} from './kit.js'
import {surface} from '../pavement.js'
import {sites,siteFrame} from './index.js'
import {marketParking} from './plaza.js'
const {stone,grass,paint,old}=surface
const strip=[]
export const localParking=[...marketParking],streetTrees=[],streetLawns=[]
function layout(b){
  function patch(points,h,color,finish){
    const corners=points.map(([x,z])=>{
      const p=shift(b,x,z)
      return [p.x,p.z]
    })
    strip.push({corners,h,color,finish})
  }
  function area(x,z,w,d,a=0,color=0x777676,finish=old,h=-.012){
    const corners=rectangle(b,x,z,w,d,a)
    strip.push({corners,h,color,finish})
  }
  // A vehicle on a gravel drive has no painted bay to go with it.
  function park(x,z,angle=0,pitch=2.972){
    const p=shift(b,x,z,angle)
    localParking.push([p.x,p.z,p.angle,pitch])
  }
  function row(x,z,n,angle=0,occupied=[],pitch=2.972,accessible=-1){
    const ax=Math.cos(angle),az=-Math.sin(angle)
    for(let i=0;i<=n;i++){
      const t=(i-n/2)*pitch
      area(x+ax*t,z+az*t,.105,5.262,angle,(i===accessible||i===accessible+1&&accessible>=0)?0x639abe:0xe5e0d4,paint,.006)
    }
    for(const i of occupied){
      const t=(i+.5-n/2)*pitch
      park(x+ax*t,z+az*t,angle,pitch)
    }
    if(accessible>=0){
      const t=(accessible+.5-n/2)*pitch
      for(let k=-2;k<=2;k++)
        area(x+ax*t-az*k*.87,z+az*t+ax*k*.87,pitch,.095,angle+.39,0x6ca6d6,paint,.007)
    }
  }
  const walk=(x,z,w,d,a=0)=>area(x,z,w,d,a,0xc8bfae,stone,.018)
  const lawn=(x,z,w,d,a=0)=>{
    area(x,z,w+.34,d+.34,a,0xbab2a3,stone,.012)
    area(x,z,w,d,a,0x788849,grass,.021)
  }
  const tree=(x,z,h=7.44,kind=0,spread=1)=>{
    const u=shift(b,x,z)
    const point=[u.x,u.z,h,kind]
    if(spread!==1)point.push(spread)
    streetTrees.push(point)
  }
  const turf=(...rect)=>streetLawns.push(rectangle(b,...rect))
  return {area,row,walk,lawn,tree,patch,park,turf}
}
for(const site of sites)if(site.plan)site.plan(layout(siteFrame(site)))

export function sitePaving(tile,quad){
  for(const {corners,h,color,finish} of strip){
    tile(...corners[0])
    quad(...corners,h,color,finish)
  }
}
