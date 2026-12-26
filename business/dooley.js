import {cottage} from './dooleyCottage.js'
import {marker} from './dooleyMarker.js'
import {lowHip} from './dooleyHip.js'
import {brickHouse} from './dooleyBrick.js'
import {dormer} from './dooleyDormer.js'
import {brickDrives,dormerDrives} from './dooleyDrives.js'
import {officeLot,garageLot} from './dooleyLots.js'

// Architecture, walks and collision all use the same surveyed frame.
function frontage(site,...parts){
  return {
    ...site,
    draw(m,b,near){
      site.draw(m,b,near)
      for(const piece of parts)piece.draw?.(m,b,near)
    },
    plan(layout){
      for(const piece of parts)piece.plan?.(layout)
    },
    collide(solid,post,b){
      site.collide(solid,post,b)
      for(const piece of parts)piece.collide?.(solid,post,b)
    }
  }
}

export const dooley=[
  frontage(cottage,marker,officeLot),
  frontage(lowHip,garageLot),
  frontage(brickHouse,brickDrives),
  frontage(dormer,dormerDrives)
]
