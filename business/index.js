import {plaza} from './plaza.js'
import {mainStreet} from './mainStreet.js'
import {rectangle,shift} from './kit.js'

// Entries refer to the centers of the surveyed footprints. Sites that share
// an address or brand can have completely different geometry and approaches.
export const sites=[...mainStreet,...plaza]
const lookup=new Map(sites.map(s=>[s.x+','+s.z,s]))
export const siteFor=b=>lookup.get(b.x+','+b.z)

export function siteColliders(b,circle,polygon){
  const site=siteFor(b)
  if(!site)return false
  const solid=(x,z,w,d,a=0)=>polygon(rectangle(b,x,z,w,d,a))
  const post=(x,z,r)=>{
    const p=shift(b,x,z)
    circle(p.x,p.z,r)
  }
  if(site.collide)site.collide(solid,post,b)
  return site.open
}
