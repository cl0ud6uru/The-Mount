import {surface} from '../../pavement.js'

// A different width at each station lets a double drive narrow on the
// approach to a curb. Adjacent pieces share their cut across each bend.
function pave(patch,path,y,material,walk=false,paint){
  if(!path)return
  const concrete=material==='concrete'
  const finish=paint?surface.brick:concrete?surface.stone:material==='gravel'?surface.old:surface.road
  const color=paint?parseInt(paint.slice(1),16):concrete?(walk?0xc6bdae:0xbdb6ab):material==='gravel'?0xa19789:0x666361
  const normals=path.slice(1).map(([u,v],i)=>{
    const [x,z]=path[i],len=Math.hypot(u-x,v-z)
    return [(v-z)/len,(x-u)/len]
  })
  const edges=path.map(([x,z,w=1.1],i)=>{
    const a=normals[i-1]??normals[i],b=normals[i]??a
    const k=w*.5/Math.max(.65,1+a[0]*b[0]+a[1]*b[1])
    const u=k*(a[0]+b[0]),v=k*(a[1]+b[1])
    return [[x-u,z-v],[x+u,z+v]]
  })
  const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
  for(let i=1;i<path.length;i++){
    const [a,b]=edges[i-1],[c,d]=edges[i]
    const length=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1])
    const n=concrete?Math.max(1,Math.round(length/(walk?1.55:3.03))):1
    let l=a,r=b
    for(let j=1;j<=n;j++){
      const stop=j/n,gap=concrete&&length>.35&&!(i===path.length-1&&j===n)?.018/length:0
      const u=mix(a,c,stop-gap),v=mix(b,d,stop-gap)
      patch([l,r,v,u],y,color,finish)
      l=mix(a,c,stop);r=mix(b,d,stop)
      if(gap)patch([u,v,r,l],y,0x776f63,surface.stone)
    }
  }
}

export function grounds({tree,patch},h){
  if(h.x===-401.16){
    // Shared apron south of the gateway, between the bungalow and Bardstown.
    patch([[17.6,8.8],[44.5,8.8],[44.5,-6],[17.6,-6]],-.006,0x797570,surface.old)
  }
  for(const data of h.trees??[])tree(...data)
  pave(patch,h.drive,.011,h.paving??'concrete')
  pave(patch,h.drive2,.013,h.paving??'concrete')
  pave(patch,h.walk,.016,'concrete',true,h.walkColor)
}
