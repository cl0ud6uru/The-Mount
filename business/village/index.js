// Street-facing frames in metres. +Z is out of the front door. Retain
// the original survey center and turn the whole plan for corner lots.
import lane from './lane.json' with {type:'json'}
import shawnee from './shawnee.json' with {type:'json'}
import cherokee from './cherokee.json' with {type:'json'}
import neighbors from './neighbors.json' with {type:'json'}
import {grounds} from './paths.js'
import {houseModel,entrancePosts} from './house.js'
import {gateway} from './gateway.js'
import {court} from './court.js'
import {yard} from './villageYards.js'
import {shift,turn} from '../kit.js'

export const villageHomes=[...lane,...shawnee,...cherokee]
export const villageLots=[...villageHomes,...neighbors]

function site(h){
  const {x,z,angle:front,surveyAngle:angle=front}=h
  const garden=yard(h),entry=x===-445.17?gateway:x===-408.66?court:null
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
      for(const [x,z,w,d] of h.blocks)solid(x,z,w,d)
      for(const [x,z,w,d] of h.chimneys??[])solid(x,z,w,d)
      for(const porch of h.porches??[]){
        const [x,z,,,,,,,,,face=0]=porch
        const frame={x,z,angle:face*turn}
        for(const u of entrancePosts(porch)){
          const p=shift(frame,u,porch[3]-.15)
          post(p.x,p.z,porch[9].includes('brick')?.185:.085)
        }
      }
      garden?.collide(solid,post)
      entry?.collide(solid,post)
    }
  }
  if(h.new){
    // This ranch on the south side of the lane is absent from the extract.
    const w=2*Math.max(...h.blocks.map(([x,,w])=>Math.abs(x)+w/2))
    const d=2*Math.max(...h.blocks.map(([,z,,d])=>Math.abs(z)+d/2))
    result.newFootprint={type:'house',w,d,height:h.blocks[0][4],roofColor:parseInt(h.roof.slice(1),16)}
  }
  return result
}

export const village=villageLots.map(site)
