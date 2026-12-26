import {surface} from '../pavement.js'

// The mapped row behind the building already has paint and parked cars.
// Keep the side aisle west of the bend in the Snapp Street drive.
export function ministryLot({patch,area,walk}){
  const {old,paint}=surface,white=0xe1dfd2,blue=0x5085aa
  // The survey mask reads the tree's crown as concrete. Fill the bay
  // and the short missing stretch of asphalt at the mouth of the drive.
  patch([[3.95,1.32],[13.2,1.32],[15,6.68],[4.45,6.68]],-.012,0x727171,old)
  patch([[9.35,6.68],[15,6.68],[13.12,10.95],[8.13,10.95]],-.012,0x727171,old)
  patch([[8.13,10.95],[13.12,10.95],[13.57,16.48],[8.28,17.16]],-.012,0x727171,old)

  // The island wraps the existing tree. Leave a strip below the walk
  // and the full width of the entrance beside the marked space.
  patch([[-3.21,1.31],[3.95,1.31],[4.45,6.68],[-3.21,6.68]],-.014,0x818b51,surface.grass)
  patch([[-3.21,6.68],[8.02,6.68],[7.97,15.72],[-3.21,17.19]],-.014,0x818b51,surface.grass)
  const ring=i=>[5.85+1.32*Math.sin(i*Math.PI/6),8.57+1.32*Math.cos(i*Math.PI/6)]
  for(let i=0;i<12;i+=2)
    patch([[5.85,8.57],ring(i),ring(i+1),ring(i+2)],-.002,0x68513d,surface.gravel)
  area(-7.88,10.29,9.48,1.14,0,0x705541,surface.gravel,-.002)

  // Flush concrete under the canopy and around the corner to both doors.
  walk(9.05,-3.775,7.2,6.99)
  walk(6.525,.52,12.25,1.6)

  // One open bay with a shared, striped route to the walk. The stencil
  // reads upright when approaching the bay from the east.
  const mark=(x,z,w,d,a=0,color=white,y=.006)=>area(x,z,w,d,a,color,paint,y)
  for(const z of [1.44,3.16,6.36])mark(7.36,z,5.36,.105,0,z===1.44?white:blue)
  mark(4.68,3.9,.105,4.81,0,blue)
  mark(10.04,2.3,.105,1.61)
  for(let i=0;i<6;i++)mark(5.34+i*.8,2.3,.092,1.82,.48)
  mark(8.36,4.76,1.34,1.34,0,blue)
  const wheel=(a,r)=>[8.55+r*Math.sin(a),4.93+r*Math.cos(a)]
  for(let i=-3;i<6;i++){
    const a=i*Math.PI/6,b=(i+1)*Math.PI/6
    patch([wheel(a,.29),wheel(b,.29),wheel(b,.385),wheel(a,.385)],.011,white,paint)
  }
  mark(7.91,4.87,.19,.19,.22,white,.011)
  mark(8.24,4.85,.38,.105,-.07,white,.011)
  mark(8.21,4.66,.092,.31,0,white,.011)
  mark(8.4,4.64,.104,.39,0,white,.011)
  mark(8.55,4.39,.36,.105,.38,white,.011)
  mark(8.7,4.27,.095,.14,0,white,.011)
}
