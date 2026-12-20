// Use the street batch's concrete finish. Driveways and private paths sit above it.
const mix=(a,b,t)=>a+(b-a)*t
const between=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const clamp=t=>Math.max(0,Math.min(1,t))
const setback=6.46, half=.6, corner=12.4
const concrete=[0xbcb4a7,0xb9b1a5,0xbdb6a9,0xbab3a7,0xb8b0a3]

// Cut on the cumulative length of each polyline. A crossing can consume an
// entire short segment and part of the next, especially on upper Shawnee.
function gaps(start,end,cuts,draw){
  for(const [a,b] of cuts.sort((u,v)=>u[0]-v[0])){
    if(a>=end)break
    if(a>start+.001)draw(start,a)
    start=Math.max(start,b)
  }
  if(end>start+.001)draw(start,end)
}

export function villageStreets(roads,tile,quad,homes){
  const lane='Village Lane',loops=roads.filter(r=>r.name==='Shawnee Circle'||r.name==='Cherokee Circle')
  const junctions=new Map(),mouths=[]
  for(const {p} of loops)for(const q of [p[0],p.at(-1)])junctions.set(q.join(),[])
  for(const home of homes){
    const c=Math.cos(home.angle),s=Math.sin(home.angle)
    for(const path of [home.drive,home.drive2])if(path?.length){
      const [x,z,w]=path.at(-1)
      mouths.push([home.x+x*c+z*s,home.z+z*c-x*s,w/2+.83])
    }
  }

  // Flush dark contraction joints replace narrow slices of the walk. No
  // decal faces sit on top of the slabs at a driveway or on a curved panel.
  let panel=0
  function walk([a,b],[c,d]){
    tile(...a)
    const n=Math.max(1,Math.round((distance(a,c)+distance(b,d))/2.72))
    let u=a,v=b
    for(let j=1;j<=n;j++){
      const t=(j-.015)/n,x=between(a,c,t),z=between(b,d,t)
      quad(u,x,z,v,.004,concrete[panel++%concrete.length])
      u=between(a,c,j/n);v=between(b,d,j/n)
      quad(x,u,v,z,.004,0x837c70)
    }
  }

  for(const r of [...loops,...roads.filter(r=>r.name===lane)]){
    const main=r.name===lane,p=main?r.p.slice().reverse():r.p,h=r.width/2
    const along=[0],norm=[],crossings=[]
    for(let i=1;i<p.length;i++){
      const [x,z]=p[i-1],[u,v]=p[i],l=Math.hypot(u-x,v-z)
      norm.push([(z-v)/l,(u-x)/l])
      along.push(along[i-1]+l)
    }
    // Match the asphalt's miter at every surveyed vertex.
    const join=p.map((q,i)=>{
      const a=norm[i-1]||norm[i],b=norm[i]||a,k=1/Math.max(.82,1+a[0]*b[0]+a[1]*b[1])
      const arms=junctions.get(q.join())
      if(arms)crossings.push(along[i])
      return [(a[0]+b[0])*k,(a[1]+b[1])*k]
    })
    function at(t,offset){
      let i=1
      while(i<p.length-1&&along[i]<t)i++
      const f=(t-along[i-1])/(along[i]-along[i-1])
      const [x,z]=between(p[i-1],p[i],f),[a,b]=between(join[i-1],join[i],f)
      return [x+a*offset,z+b*offset]
    }
    function station(x){
      const i=p.findIndex(q=>q[0]>=x)
      return mix(along[i-1],along[i],(x-p[i-1][0])/(p[i][0]-p[i-1][0]))
    }
    const start=main?8.08:0,end=main?station(-173):along.at(-1),verges={}
    if(main){
      // Keep the lip clear at both entrances to the office court.
      for(const t of [station(-417.84),station(-383.31)])mouths.push([...at(t,-h),4.78])
    }
    const [west,east]=crossings
    for(const side of [-1,1]){
      if(main){
        // Roll the gutter around each pier to meet North Bardstown. At
        // the north corner the short radius keeps the stop on the verge.
        const R=side>0?4.44:4.08
        const corner=(angle,offset)=>at(start-(R-offset)*Math.sin(angle),
          side*(h+R-(R-offset)*Math.cos(angle)))
        tile(...p[0])
        for(let i=0;i<12;i++){
          const a=i*Math.PI/24,b=(i+1)*Math.PI/24
          const inside=t=>at(start-(R+.028)*Math.sin(t),side*(h-.1))
          quad(inside(a),inside(b),corner(b,.012),corner(a,.012),-.007,0x89857c,2)
          quad(corner(a,0),corner(b,0),corner(b,.14),corner(a,.14),.002,0xaea599)
          quad(corner(a,.14),corner(b,.14),corner(b,.23),corner(a,.23),[.002,.002,.089,.089],0x9d9385)
          quad(corner(a,.23),corner(b,.23),corner(b,.36),corner(a,.36),.089,0xc6bdad)
          quad(corner(a,.36),corner(b,.36),corner(b,.39),corner(a,.39),[.089,.089,-.036,-.036],0x938878)
        }
      }
      const south=main&&side===1
      // The south path breaks at the gravel entrance and ends at the ditch.
      // Between the two junctions the walks follow the far banks of swales.
      const spans=!main?[[start,end]]:south?[[78.4,106.1],[121.6,east]]:[[81.4,end]]
      function edge(t){
        const bank=main?clamp(Math.min(t-west,east-t)/22)*(south?2.5:1.95):0
        const d=setback+bank+(main&&!south?2*clamp((109-t)/26):0)
        return [at(t,side*(d-half)),at(t,side*(d+half))]
      }
      verges[side]=t=>spans.some(([a,b])=>a<=t&&t<=b)?edge(t):null
      if(main&&!south){
        // The first public slab turns north to meet the east office wing.
        const elbow=d=>[at(81.4,-d),at(82.6,-d)]
        walk(elbow(setback+2+half),elbow(12))
      }
      for(const [lo,hi] of spans)gaps(lo,hi,crossings.map(t=>[t-corner,t+corner]),(a,b)=>{
        const stops=main?[...along,82.6,west+22,east-22]:along
        const nodes=[a,...stops.filter(t=>t>a+.001&&t<b-.001),b].sort((u,v)=>u-v)
        for(let i=1;i<nodes.length;i++)walk(edge(nodes[i-1]),edge(nodes[i]))
      })
      // The low gutter continues through each driveway. Measure the curb
      // opening along the actual mitered lip rather than the road center.
      gaps(start,end,crossings.map(t=>[t-9.6,t+9.6]),(a,b)=>{
        for(let i=1;i<p.length;i++){
          const lo=Math.max(a,along[i-1]),hi=Math.min(b,along[i])
          if(hi-lo<.001)continue
          const point=(t,d)=>at(t,side*(h+d))
          const A=point(lo,.25),B=point(hi,.25),l=distance(A,B)
          tile(...A)
          quad(point(lo,0),point(hi,0),point(hi,.14),point(lo,.14),.002,0xaea599)
          const cuts=[]
          for(const [x,z,radius] of mouths){
            const dx=x-A[0],dz=z-A[1],t=(dx*(B[0]-A[0])+dz*(B[1]-A[1]))/l
            const k=radius*radius-(dx*dx+dz*dz-t*t)
            if(k<=0)continue
            const m=(hi-lo)/l,d=Math.sqrt(k)
            cuts.push([lo+(t-d)*m,lo+(t+d)*m])
          }
          gaps(lo,hi,cuts,(u,v)=>{
            const ramp=Math.min(.46,(v-u)*.4)
            const left=u>lo+.001||u===a,right=v<hi-.001||v===b
            function lip(q,r,y,Y){
              const strip=(j,k,heights,col)=>quad(point(q,j),point(r,j),point(r,k),point(q,k),heights,col)
              strip(.14,.23,[.002,.002,Y,y],0x9d9385)
              strip(.23,.36,[y,Y,Y,y],0xc6bdad)
              strip(.36,.39,[y,Y,-.024,-.024],0x938878)
            }
            if(left)lip(u,u+ramp,.006,.089)
            lip(u+(left?ramp:0),v-(right?ramp:0),.089,.089)
            if(right)lip(v-ramp,v,.089,.006)
          })
        }
      })
    }
    // Pair adjacent arms in angular order at each four-way junction.
    for(let i=0;i<p.length;i++){
      const arms=junctions.get(p[i].join())
      if(!arms)continue
      for(const s of [-1,1]){
        const n=s===1?norm[i]:norm[i-1]
        if(!n)continue
        const t=along[i]+s*corner,dx=s*n[1],dz=-s*n[0]
        arms.push({dx,dz,h,origin:p[i],heading:Math.atan2(dz,dx),
          right:verges[s](t),left:verges[-s](t)})
      }
    }
  }
  for(const arms of junctions.values()){
    if(arms.length!==4)continue
    arms.sort((a,b)=>a.heading-b.heading)
    for(let i=0;i<arms.length;i++){
      const a=arms[i],b=arms[(i+1)%arms.length]
      const [x,z]=a.origin,k=a.dx*b.dz-a.dz*b.dx
      // Coordinates are perpendicular distances from the two streets.
      const at=(u,v)=>[x+(a.dx*v+b.dx*u)/k,z+(a.dz*v+b.dz*u)/k]
      const inner=setback-half,outer=setback+half
      const A=t=>[at(inner,t),at(outer,t)],B=t=>[at(t,inner),at(t,outer)]
      if(a.right)walk(A(outer),a.right)
      if(b.left)walk(B(outer),b.left)
      walk(A(inner),A(outer))
      walk(A(b.h),A(inner))
      walk(B(a.h),B(inner))
      // Clip the grass corner between the two flush curb approaches.
      const x0=inner-1.25
      quad(at(inner,inner),at(inner,x0),at(inner-.72,inner-.72),at(x0,inner),.004,0xbcb4a7)
    }
  }
}
