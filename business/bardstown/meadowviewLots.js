// Keep the original survey coordinates as search and routing keys. The local
// frames place each set of walls, entrances and signs on its measured roof.
import {shift,turn} from '../kit.js'

function lot(x,z,angle,u,v,height,color,outline){
  const frame=shift({x,z,angle},u,v)
  return {...frame,height,roofColor:color,outline,at:b=>b.x===x&&b.z===z}
}

export const pizza=lot(-255.49,-298.77,2.56413,-1.013,-.231,4.321,0x706763,[
  [-4.88,-12.385],[4.88,-12.385],[4.88,5.07],[1.66,5.07],[1.66,12.385],[-4.88,12.385]
])
export const studio=lot(-219.03,-349.31,-2.66375+turn,.191,-.824,6.446,0x484952,[
  [-5.787,-6.89],[2.385,-6.89],[2.385,-4.791],[7.61,-4.791],
  [7.61,6.438],[4.181,6.438],[4.181,7.405],[-5.787,7.405]
])
export const smallOffice=lot(-250.2,-275.21,2.43602,-1.091,.006,5.342,0x747477,[
  [-5.488,-9.77],[5.465,-9.77],[5.465,7.83],[-2.245,7.83],[-2.245,-2.47],[-5.488,-2.47]
])

export const taxOffice=lot(-242.08,-259.15,2.49066,-.927,-.374,5.65,0x565b5b,[
  [-4.61,-6.74],[4.61,-6.74],[4.61,6.74],[-4.61,6.74]
])
export const pizzaShelter=lot(-265.32,-284.85,2.54305,-.913,.273,4.75,0xb55642,[
  [-4.811,-4.07],[4.099,-4.07],[4.099,3.402],[-4.811,3.402]
])

const lots=[pizza,studio,smallOffice,taxOffice,pizzaShelter]
export function meadowviewPlan(b){
  const frame=lots.find(lot=>lot.at(b))
  if(!frame)return
  const p=frame.outline.map(([u,v])=>{
    const {x,z}=shift(frame,u,v)
    return [x,z]
  })
  return {p,type:'shop',height:frame.height,roofColor:frame.roofColor}
}
