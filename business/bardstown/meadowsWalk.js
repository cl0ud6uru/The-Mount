import {turn} from '../kit.js'
import {grounds} from '../village/paths.js'
import {surface} from '../../pavement.js'
import {brickApartments} from './meadowsClarks.js'
import {parcel} from './survey.js'

// Recessed entrance to the center walk, then across the old rectangular
// slab and around the corner to the opposite stair in block 255.
const center=1.226
const brick=brickApartments(center,-.014,1)
const apartment=parcel(365,{
  turns:1-.026/turn,type:'apartments',...brick,
  plan(layout){
    const {area,walk,turf,tree,park}=layout
    brick.plan(layout)
    turf(3.21,-2.166,35.027,36.145)
    turf(4.866,18.033,33.128,11.74)
    turf(-10.805,5.648,12.121,25.187)
    area(-23.875,-.332,14.849,19.565,.013,0x878480,surface.old,-.005)
    for(const x of [-28.309,-25.449,-22.589,-19.729])park(x,6.434,.026,2.86)
    walk(center,9.337,1.262,7.342)
    grounds(layout,{
      walk:[[-17.41,6.946,1.194],[-16.544,10.042,1.18],[-14.853,12.951,1.212],
        [5.183,12.993,1.208],[18.797,22.098,1.188],[22.446,22.163,1.193]]
    })
    area(11.91,18.566,10.836,5.753,-.57,0xb7ab97,surface.stone,.019)
    area(6.31,22.432,1.153,7.677,-.68,0xb3a992,surface.gravel,.013)
    area(3.49,9.374,4.484,.988,-.348,0xc1b9aa,surface.stone,.011)
    tree(-13.291,-3.712,13.151,0,1.263)
    tree(-6.842,16.837,11.427,0,1.058)
    tree(20.312,-14.87,13.975,0,1.074)
  }
})

export const meadowsWalk=[apartment]
