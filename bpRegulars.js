import * as T from 'three'

// Forecourt coordinates relative to the BP storefront; clear of the door and pumps.
export const bpRegulars=[
  [-6.15,8.16,-.18,true,0xb88865,0xd8d8cb,0x3f5942,0x8e806c,'cap'],
  [-5.23,8.16,.24,true,0x855d48,0xc5c2b7,0x875049,0x424950,'glasses'],
  [-6.95,9.34,1.9,false,0xd8aa85,0xede3d2,0x426477,0x66594b,'cap'],
  [-4.04,9.68,-2.1,false,0xbd8c6d,0xb0aca1,0xb68b56,0x485d69,'cane'],
  [-5.49,10.12,3.03,false,0x9a684f,0xd7d4c8,0x783f50,0x63584e,'cup'],
]

export const dqRegulars=[
  [-6.15,8.16,-.14,true,0xd6a381,0xe7e4d8,0x345670,0x58483c,'glasses'],
  [-5.23,8.16,.27,true,0x936548,0xb8b4ac,0x786747,0x34424e,'cup'],
  [-6.95,9.34,1.75,false,0xb17b58,0xd6d3c9,0x693940,0x63564a,'cap'],
  [-4.04,9.68,-2.12,false,0xe1b38d,0xe2e0d7,0x527040,0x4a505a,'cane'],
  [-5.49,10.12,2.98,false,0xbc8d6c,0xbab6af,0x4f586e,0x626553,'mustache'],
]

export function addBPRegulars(scene,buildings){
  const b=buildings.find(b=>b.x===-133.81&&b.z===-144.33)
  if(b)return addBenchRegulars(scene,b,bpRegulars,'BP')
}

export function addDairyQueenRegulars(scene,buildings){
  const b=buildings.find(b=>b.name==='Dairy Queen'&&b.x===-154.96&&b.z===-36.46)
  if(!b)return
  // Front facade runs between these surveyed corners. Place the bench
  // toward the left end, far from the center entrance and drive lanes.
  const [ax,az]=b.p[3],[bx,bz]=b.p[2]
  const angle=Math.atan2(az-bz,bx-ax),c=Math.cos(angle),s=Math.sin(angle)
  const xOffset=5.69-4.7,zOffset=.85-8.1
  const frame={x:(ax+bx)/2+xOffset*c+zOffset*s,z:(az+bz)/2-xOffset*s+zOffset*c,angle}
  return addBenchRegulars(scene,frame,dqRegulars,'Dairy Queen')
}

function addBenchRegulars(scene,b,regulars,place){
  const group=new T.Group();group.name=place+' • Bench Regulars'
  group.position.set(b.x,.01,b.z);group.rotation.y=b.angle;scene.add(group)
  const ball=new T.SphereGeometry(1,9,6),box=new T.BoxGeometry(1,1,1),
    tube=new T.CylinderGeometry(1,1,1,7),palette=new Map()
  const color=n=>{if(!palette.has(n))palette.set(n,new T.MeshStandardMaterial({color:n,roughness:.88}));return palette.get(n)}
  function mesh(parent,geo,n,x,y,z,w,h,l){
    const m=new T.Mesh(geo,color(n));m.position.set(x,y,z);m.scale.set(w,h,l);parent.add(m);return m
  }
  const oval=(p,...a)=>mesh(p,ball,...a),block=(p,...a)=>mesh(p,box,...a)
  function rod(parent,n,a,b,r){
    const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v),mid=v.lerp(w,.5)
    const m=mesh(parent,tube,n,mid.x,mid.y,mid.z,r,d.length(),r)
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
  }
  const wood=0x795a3d,metal=0x282c2f
  for(const z of [7.95,8.10,8.25])block(group,wood,-5.69,.45,z,2.16,.063,.136)
  for(const y of [.69,.83])block(group,wood,-5.69,y,7.88,2.16,.125,.054)
  for(const x of [-6.57,-4.81]){
    block(group,metal,x,.224,8.10,.065,.44,.37)
    block(group,metal,x,.651,7.88,.065,.42,.067)
  }
  for(const [i,[x,z,yaw,sit,skin,hair,jacket,pants,detail]] of regulars.entries()){
    const p=new T.Group();p.name=place+' regular '+(i+1);p.position.set(x,0,z);p.rotation.y=yaw;group.add(p)
    const hip=sit ? .53 : .89, shoulder=hip+.46, head=shoulder+.16, shoe=0x37322f
    oval(p,pants,0,hip,0,.157,.125,.119)
    oval(p,jacket,0,hip+.25,.013,.19,.28,.119)
    block(p,jacket===0xb68b56 ? 0xdacca8 : 0xdbd2b9,0,shoulder-.145,.13,.031,.19,.018)
    oval(p,skin,0,shoulder+.082,.025,.058,.074,.057)
    oval(p,skin,0,head+.055,.048,.09,.122,.083)
    oval(p,hair,0,head+.116,.021,.093,.075,.079)
    oval(p,skin,0,head+.052,.13,.018,.018,.019)
    for(const side of [-1,1]){
      oval(p,hair,side*.072,head+.085,.026,.027,.059,.058)
      oval(p,skin,side*.09,head+.048,.05,.015,.031,.023)
      oval(p,0x3b2d23,side*.033,head+.079,.121,.009,.008,.008)
      if(detail==='glasses'){
        block(p,0x514b45,side*.034,head+.078,.129,.054,.021,.011)
        block(p,0xaaa69c,side*.034,head+.078,.137,.042,.012,.006)
      }
      const legX=side*.083,knee=[legX,sit ? .40 : .46,sit ? .30 : .035],foot=[legX,.082,sit ? .35 : .034]
      rod(p,pants,[legX,hip-.04,.012],knee,.065)
      oval(p,pants,...knee,.065,.066,.061)
      rod(p,pants,knee,foot,.054)
      oval(p,shoe,foot[0],.061,foot[2]+.047,.066,.055,.117)
      const armX=side*.184,elbow=[armX+side*.022,shoulder-.249,.028]
      const cup=side===1&&detail==='cup'
      const hand=[side*(sit ? .112 : .175),sit ? hip+.05 : shoulder-(cup ? .269 : .405),sit ? .28 : cup ? .25 : .093]
      rod(p,jacket,[armX,shoulder-.03,.014],elbow,.053)
      rod(p,jacket,elbow,hand,.044)
      oval(p,skin,...hand,.037,.047,.033)
    }
    if(detail==='mustache'){
      oval(p,hair,0,head+.025,.132,.042,.011,.009)
    }else if(detail==='cap'){
      const cap=i===0 ? 0x394b3a : 0x5f4334
      oval(p,cap,0,head+.145,.033,.101,.053,.087)
      oval(p,cap,0,head+.116,.111,.089,.011,.075)
    }else if(detail==='cane'){
      rod(p,0x6b4b33,[.21,.012,.128],[.21,shoulder-.399,.113],.016)
      rod(p,0x6b4b33,[.173,shoulder-.399,.113],[.228,shoulder-.399,.113],.018)
    }else if(detail==='cup'){
      mesh(p,tube,0xe8d4b3,.176,shoulder-.219,.250,.04,.114,.04)
      mesh(p,tube,0xf2e8db,.176,shoulder-.16,.250,.045,.014,.045)
    }
  }
  return group
}
