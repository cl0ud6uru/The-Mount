import * as T from 'three'
import {courtFrame} from './sissys.js'

// Walk around the rear lot and back past the outdoor tables.
const patioLoop=[[17,4.46],[23.5,4.46],[26.1,4.46],[26.1,10.65],[33.75,10.65],
  [33.75,-12],[35.2,-12],[35.2,11.2],[28,11.2],[25,10.65],[2.44,10.65],
  [2.44,5.6],[2,5.6],[2.1,11.5],[16,11.5],[25.6,11.3],[25.7,5.41],[24.2,4.91]]
const segments=patioLoop.map(([x,z],i)=>{
  const [nx,nz]=patioLoop[(i+1)%patioLoop.length],dx=nx-x,dz=nz-z
  return {x,z,dx,dz,length:Math.hypot(dx,dz)}
})
const loopLength=segments.reduce((n,s)=>n+s.length,0),speed=.84
const {x:cx,z:cz,angle}=courtFrame,c=Math.cos(angle),s=Math.sin(angle)
export const catLoopSeconds=loopLength/speed
export function sissyCatPose(seconds){
  let d=(seconds*speed%loopLength+loopLength)%loopLength
  let seg=segments[0]
  for(const next of segments){seg=next;if(d<seg.length)break;d-=seg.length}
  const x=seg.x+seg.dx*d/seg.length,z=seg.z+seg.dz*d/seg.length
  return {x:cx+x*c+z*s,z:cz-x*s+z*c,heading:angle+Math.atan2(seg.dx,seg.dz)}
}

export function addSissyCat(scene){
  const root=new T.Group()
  root.name="Sissy’s Orange Tabby"
  scene.add(root)
  const model=new T.Group()
  root.add(model)
  const orange=new T.MeshStandardMaterial({color:0xec883c,roughness:1})
  const dark=new T.MeshStandardMaterial({color:0xb45629,roughness:1})
  const cream=new T.MeshStandardMaterial({color:0xffe2b8,roughness:1})
  const nose=new T.MeshStandardMaterial({color:0xc46560,roughness:1})
  const eye=new T.MeshStandardMaterial({color:0x251b18,roughness:1})
  const sphere=new T.SphereGeometry(1,12,8),earGeo=new T.ConeGeometry(.052,.135,4)
  function ell(parent,mat,x,y,z,w,h,l){
    const m=new T.Mesh(sphere,mat);m.position.set(x,y,z);m.scale.set(w,h,l);parent.add(m);return m
  }
  ell(model,orange,0,.218,-.018,.105,.102,.237)
  ell(model,cream,0,.205,.152,.087,.088,.088)
  for(const z of [-.135,-.04,.055])for(const side of [-1,1]){
    const stripe=ell(model,dark,side*.077,.267,z,.024,.034,.023)
    stripe.rotation.z=side*-.42
  }
  const head=new T.Group();head.position.set(0,.287,.194);model.add(head)
  ell(head,orange,0,.028,.044,.091,.085,.085)
  ell(head,dark,0,.097,.081,.015,.022,.017)
  for(const side of [-1,1]){
    const ear=new T.Mesh(earGeo,orange)
    ear.position.set(side*.055,.111,.018);ear.rotation.z=-side*.23;head.add(ear)
    const inner=new T.Mesh(earGeo,nose)
    inner.position.set(side*.055,.107,.044);inner.scale.set(.62,.65,.55);inner.rotation.z=ear.rotation.z;head.add(inner)
    ell(head,eye,side*.046,.047,.114,.011,.014,.009)
    ell(head,cream,side*.022,-.003,.112,.037,.025,.027)
  }
  ell(head,nose,0,.012,.137,.014,.010,.009)
  const feet=[]
  for(const z of [-.158,.123])for(const side of [-1,1]){
    const leg=new T.Group();leg.position.set(side*.065,.174,z);model.add(leg);feet.push(leg)
    ell(leg,orange,0,-.065,0,.027,.074,.027)
    ell(leg,cream,0,-.142,.016,.031,.023,.038)
  }
  const tail=new T.Group();tail.position.set(0,.248,-.224);model.add(tail)
  const tailCurve=new T.CatmullRomCurve3([[0,0,0],[0,.10,-.086],[0,.197,-.138],[0,.258,-.12],[0,.273,-.077]].map(p=>new T.Vector3(...p)))
  const tailMesh=new T.Mesh(new T.TubeGeometry(tailCurve,12,.022,6),orange)
  tail.add(tailMesh);ell(tail,dark,0,.271,-.076,.025,.025,.028)
  const shadow=new T.Mesh(new T.CircleGeometry(1,16).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({color:0x22180e,transparent:true,opacity:.20,depthWrite:false}))
  shadow.position.y=.013;shadow.scale.set(.135,1,.29);root.add(shadow)
  let elapsed=0,heading=sissyCatPose(0).heading
  function update(dt,observer){
    elapsed=(elapsed+dt)%catLoopSeconds
    const p=sissyCatPose(elapsed)
    root.visible=!observer||Math.hypot(observer.x-p.x,observer.z-p.z)<65
    root.position.set(p.x,0,p.z)
    if(!root.visible)return
    const turn=Math.atan2(Math.sin(p.heading-heading),Math.cos(p.heading-heading))
    heading+=turn*(1-Math.exp(-dt*10));root.rotation.y=heading
    const phase=elapsed*Math.PI*4.8
    for(let i=0;i<feet.length;i++)feet[i].rotation.x=.38*Math.sin(phase+([0,3].includes(i)?0:Math.PI))
    model.position.y=.006*(1+Math.cos(2*phase))
    tail.rotation.y=.25*Math.sin(elapsed*3.1)
    head.rotation.y=.085*Math.sin(elapsed*2.4)
  }
  update(0)
  update.position=root.position
  return update
}
