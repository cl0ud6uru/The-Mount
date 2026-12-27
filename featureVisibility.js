import {Frustum,Matrix4,Sphere} from 'three'

// Street furniture is batched by shape. A single visible post would normally
// draw every post near the player. Only the shadow-free mobile view can drop
// individual instances without affecting light on neighboring objects.
export function featureVisibility(meshes,upload){
  const view=new Frustum(),projection=new Matrix4(),last=new Matrix4()
  const pose=new Matrix4(),ball=new Sphere()
  const groups=meshes.map(mesh=>{
    const n=mesh.instanceMatrix.count
    mesh.geometry.computeBoundingSphere()
    return {mesh,n:0,matrices:new Float32Array(n*16),colors:new Float32Array(n*3),
      spheres:new Float32Array(n*4),visible:new Uint8Array(n)}
  })
  let filtered=false
  return function select(camera,rebuilt){
    // A distance refresh repopulates the full buffers. Save this order so
    // a turn in place can restore hidden objects without revisiting the map.
    if(rebuilt)for(const g of groups){
      const m=g.mesh,n=g.n=m.count
      if(!n)continue
      g.visible.fill(1,0,n)
      g.matrices.set(m.instanceMatrix.array.subarray(0,n*16))
      g.colors.set(m.instanceColor.array.subarray(0,n*3))
      for(let i=0;i<n;i++){
        pose.fromArray(g.matrices,i*16)
        ball.copy(m.geometry.boundingSphere).applyMatrix4(pose)
        ball.center.add(m.position).toArray(g.spheres,i*4)
        g.spheres[i*4+3]=ball.radius+.054
      }
    }
    if(camera){
      camera.updateMatrixWorld()
      projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      if(filtered&&!rebuilt&&last.equals(projection))return
      view.setFromProjectionMatrix(projection)
      last.copy(projection)
    }else if(!filtered)return
    filtered=!!camera
    for(const g of groups){
      const m=g.mesh
      if(!g.n)continue
      let changed=false
      for(let i=0;i<g.n;i++){
        let keep=1
        if(camera){
          ball.center.fromArray(g.spheres,i*4)
          ball.radius=g.spheres[i*4+3]
          if(!view.intersectsSphere(ball))keep=0
        }
        if(g.visible[i]!==keep){changed=true;g.visible[i]=keep}
      }
      if(!changed)continue
      const matrix=m.instanceMatrix.array,color=m.instanceColor.array
      let n=0
      for(let i=0;i<g.n;i++)if(g.visible[i]){
        for(let j=0;j<16;j++)matrix[n*16+j]=g.matrices[i*16+j]
        for(let j=0;j<3;j++)color[n*3+j]=g.colors[i*3+j]
        n++
      }
      m.visible=n>0
      m.count=n
      upload(m.instanceMatrix,n)
      upload(m.instanceColor,n)
    }
  }
}
