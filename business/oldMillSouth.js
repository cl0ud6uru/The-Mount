import {shop} from './oldMillSouthShop.js'
import {terrace} from './oldMillSouthTerrace.js'
import {cottage} from './oldMillSouthCottage.js'
import {garden} from './oldMillSouthGarden.js'

// Neighbors on the west side of Old Mill. The cottage grounds include
// the shared drive. Both walks meet at the end of the shop's stone wall.
function frontage(x,z,angle,building,lot){
  return {
    x,z,angle,open:true,plan:lot.plan,
    draw(m,b,near){
      building.draw(m,b,near)
      lot.draw(m,b,near)
    },
    collide(solid,post){
      building.collide(solid,post)
      lot.collide(solid,post)
    }
  }
}

export const oldMillSouth=[
  frontage(183.68,327.46,1,shop,terrace),
  frontage(168.87,351.54,.99426,cottage,garden)
]
