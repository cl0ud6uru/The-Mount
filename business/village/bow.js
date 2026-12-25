// The front of a rounded bay has three separate windows with masonry
// between them. Share the same seven facets for the wall, sashes and eave.
export function bow([x,z,w,d,y,rise]){
  const r=w/2,depth=Math.min(w*.42,d*.47),base=z+d/2-depth,back=z-d/2
  function arc(i,extra=0){
    const a=(i/7-.5)*Math.PI
    return [x+(r+extra)*Math.sin(a),base+(depth+extra)*Math.cos(a)/Math.cos(Math.PI/14)]
  }
  const spans=[]
  for(let i=0;i<7;i++){
    const [a,b]=arc(i),[u,v]=arc(i+1)
    spans.push({x:(a+u)/2,z:(b+v)/2,angle:Math.atan2(b-v,u-a),width:Math.hypot(u-a,v-b)})
  }
  return {x,y,rise,r,base,back,arc,spans}
}

export function bayWalls(solid,block){
  const {x,r,base,back,arc}=bow(block)
  solid(x,(base+back)/2,r*2,base-back)
  // Follow the two curved shoulders with shallow horizontal slices.
  for(let i=0;i<3;i++){
    const [a,b]=arc(i),[c,d]=arc(i+1)
    for(let j=0;j<3;j++){
      const t=(j+.5)/3
      solid(x,b+(d-b)*t,2*(x-a-(c-a)*t),(d-b)/3)
    }
  }
}
