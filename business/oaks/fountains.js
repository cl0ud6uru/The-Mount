import * as T from 'three'
import {addPonds} from './ponds.js'

// Willow Wood Drive and Oakview Way. Both aerators sit out in open water.
const centers=[[1609.24,-194.88],[1623.8,228.2]]

export function addFountains(scene,trees){
  const ponds=addPonds(scene,trees,centers)
  // A narrow upright plume, a lower fan, then foam where the fan lands.
  // Each drop starts at a different point in its own ballistic flight.
  const count=640,flights=[],colors=[]
  let seed=3297
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<count;i++){
    const core=i<120,foam=i>=408,a=rand()*Math.PI*2
    const start=foam?1.75+.97*rand():.048
    const end=foam?start+.61*rand():core?.19+.54*rand():2.02+.81*rand()
    const height=foam?.012+.061*rand():core?.65+.5*rand():.29+.37*rand()
    const rate=foam?.85+.62*rand():Math.sqrt(9.81/(8*height))
    flights.push({dx:Math.sin(a),dz:Math.cos(a),start,span:end-start,height,rate,phase:rand()})
    colors.push(.87,.95,.96,(foam?.19:.41)*(.5+.5*rand()))
  }
  const geometry=new T.BufferGeometry()
  const points=new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',points)
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),3.5)
  const material=new T.PointsMaterial({size:.086,vertexColors:true,transparent:true,depthWrite:false})

  // The ponds are over 420 m apart. The visible ranges never overlap, so
  // the same particle buffer and material serve both with one draw at most.
  const sprays=centers.map(([x,z])=>{
    const spray=new T.Points(geometry,material)
    spray.position.set(x,-.022,z)
    spray.visible=false
    scene.add(spray)
    return spray
  })
  return function update(x,z,seconds){
    ponds(x,z,seconds)
    let active=false
    for(const spray of sprays){
      const d2=(x-spray.position.x)**2+(z-spray.position.z)**2
      spray.visible=d2<175**2
      if(spray.visible){
        material.opacity=1-T.MathUtils.smoothstep(d2,100**2,175**2)
        active=true
      }
    }
    if(!active)return
    for(let i=0;i<count;i++){
      const f=flights[i],t=(seconds*f.rate+f.phase)%1,r=f.start+t*f.span
      points.setXYZ(i,r*f.dx,4*f.height*t*(1-t),r*f.dz)
    }
    points.needsUpdate=true
  }
}
