import {shift,turn} from '../kit.js'
import {grounds} from './paths.js'
import {houseModel,entrancePosts} from './house.js'
import {bayWalls} from './bow.js'

// Use the same frame for the roof, the driveway and the collision model,
// even when the measured frontage faces a side street.
export function houseSite(h,{garden,entry}={}){
  const {x,z,angle:front,surveyAngle:angle=front}=h
  const drawHouse=houseModel(h)
  const result={
    x,z,angle,rotation:front-angle,open:true,
    draw(m,b,near){
      drawHouse(m,b,near)
      garden?.draw(m,b,near)
      entry?.draw(m,b,near)
    },
    plan(layout){
      grounds(layout,h)
      entry?.plan(layout)
    },
    collide(solid,post){
      for(const block of h.blocks){
        const [x,z,w,d]=block
        if(block[6]==='bow')bayWalls(solid,block)
        else solid(x,z,w,d)
      }
      for(const [x,z,w,d] of h.chimneys??[])solid(x,z,w,d)
      for(const porch of h.porches??[]){
        const [x,z,,,,,,,,,face=0]=porch
        const frame={x,z,angle:face*turn}
        for(const u of entrancePosts(porch)){
          const p=shift(frame,u,porch[3]-.15)
          post(p.x,p.z,porch[9].includes('brick')?.185:.085)
        }
      }
      for(const cover of h.covers??[]){
        for(const [x,z,size=.2] of cover[7])post(x,z,size/2)
      }
      garden?.collide(solid,post)
      entry?.collide(solid,post)
    }
  }
  if(h.new){
    // Include infill that was missing from the original outline survey.
    const w=2*Math.max(...h.blocks.map(([x,,w])=>Math.abs(x)+w/2))
    const d=2*Math.max(...h.blocks.map(([,z,,d])=>Math.abs(z)+d/2))
    result.newFootprint={type:h.type??'house',w,d,height:h.blocks[0][4],roofColor:parseInt(h.roof.slice(1),16)}
  }
  return result
}
