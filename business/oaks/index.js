import entrance from './entrance.json' with {type:'json'}
import south from './south.json' with {type:'json'}
import ashford from './ashford.json' with {type:'json'}
import cedar from './cedarPoint.json' with {type:'json'}
import willow from './willowWood.json' with {type:'json'}
import creek from './oakCreek.json' with {type:'json'}
import park from './oakPark.json' with {type:'json'}
import other from './otherBuildings.json' with {type:'json'}
import {houseSite} from '../village/site.js'
import {twelveOaksEntry} from './entry.js'
import {clubhouse} from './clubhouse.js'
import {recreation} from './recreation.js'
import {yard} from './yards.js'

export const oaksHomes=[...entrance,...south,...ashford,...cedar,...willow,...creek,...park]
export const oaksLots=[...oaksHomes,...other]

function lot(h){
  const entry=h.x===921.66&&h.z===-32.61?twelveOaksEntry(h):
    h.x===1808.6&&h.z===9.49?clubhouse:null
  return houseSite(h,{entry,garden:yard(h)})
}

// The courts are open land. Give them their own batch and collision frame
// without exporting a fictitious building or painting a roof on the map.
const courts={
  x:1293,z:246,angle:0,open:true,cleared:true,
  newFootprint:{type:'park',w:37,d:33,height:0},
  ...recreation
}
export const twelveOaks=[...oaksLots.map(lot),courts]
