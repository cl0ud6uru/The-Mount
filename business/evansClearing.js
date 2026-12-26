import {surface} from '../pavement.js'

// Evans Lane at Snapp. KyFromAbove Phase 3 shows lawn in place of the
// FEMA rectangle. The concrete ends in the grass short of the street.
export const evansClearing=[{
  x:105.44,z:-17.08,angle:-1.67261,rotation:1.1413,
  cleared:true,open:true,draw(){},
  plan({patch,tree}){
    // Left and right edges of the surviving slab, north to south.
    const edges=[
      [[-9.77,-1.92],[-7.4,-2.03]],
      [[-10.49,.54],[-7.03,.38]],
      [[-10.56,4.69],[-7.19,4.82]],
      [[-10.69,8.5],[-7.33,8.37]],
      [[-10.71,12.78],[-7.42,12.63]],
      [[-10.75,18.61],[-7.46,18.03]]
    ]
    const colors=[0xb6aa92,0xc5bca8,0xbdb4a0,0xc7bda8,0xbeb29b]
    for(const [i,tint] of colors.entries()){
      const [a,b]=edges[i],[c,d]=edges[i+1]
      patch([a,b,d,c],-.011,tint,surface.old)
    }
    // Short cross strip toward the open yard and the worn south edge.
    patch([[-7.4,11.6],[-3.18,11.67],[-3.13,12.68],[-7.42,12.63]],-.011,0xb5ab97,surface.old)
    patch([...edges.at(-1),[-7.78,19.43],[-10.47,19.66]],-.016,0x9c9077,surface.gravel)
    // The two large crowns beside the slab are already in the survey.
    tree(14.35,1.4,6.4,0,.7)
  }
}]
