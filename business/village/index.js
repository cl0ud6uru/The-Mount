// Street-facing frames in metres. +Z is out of the front door. Retain
// the original survey center and turn the whole plan for corner lots.
import lane from './lane.json' with {type:'json'}
import shawnee from './shawnee.json' with {type:'json'}
import cherokee from './cherokee.json' with {type:'json'}
import neighbors from './neighbors.json' with {type:'json'}
import {houseSite} from './site.js'
import {gateway} from './gateway.js'
import {court} from './court.js'
import {yard} from './villageYards.js'

export const villageHomes=[...lane,...shawnee,...cherokee]
export const villageLots=[...villageHomes,...neighbors]

export const village=villageLots.map(h=>houseSite(h,{
  garden:yard(h),
  entry:h.x===-445.17?gateway:h.x===-408.66?court:null
}))
