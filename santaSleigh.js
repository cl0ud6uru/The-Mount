import * as T from 'three'

const gold=0xffbc38,brass=0xb96a14,red=0xea1126,lacquer=0xb80621,wine=0x680f22
const pine=0x08704a,fur=0xfff9eb,black=0x1c1720,skin=0xffb186,rose=0xea6352
const sides=[-1,1],radius=.28

// Batch the ornaments, driver and cargo together. Both axles reuse one mesh.
function batch(){
  const positions=[],normals=[],colors=[],indices=[],tint=new T.Color()
  function part(geometry,color,x=0,y=0,z=0){
    const {position,normal}=geometry.attributes,start=positions.length/3
    tint.setHex(color)
    for(let i=0;i<position.count;i++){
      positions.push(position.getX(i)+x,position.getY(i)+y,position.getZ(i)+z)
      normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
      colors.push(tint.r,tint.g,tint.b)
    }
    if(geometry.index)for(const i of geometry.index.array)indices.push(start+i)
    else for(let i=0;i<position.count;i++)indices.push(start+i)
  }
  const box=(color,x,y,z,w,h,d)=>part(new T.BoxGeometry(w,h,d),color,x,y,z)
  function oval(color,x,y,z,w,h=w,d=w,tilt=0){
    part(new T.SphereGeometry(1,10,6).scale(w,h,d).rotateZ(tilt),color,x,y,z)
  }
  function rod(color,r,a,b,tip=r){
    const from=new T.Vector3(...a),axis=new T.Vector3(...b).sub(from)
    const cylinder=new T.CylinderGeometry(tip,r,axis.length(),10)
    const center=from.addScaledVector(axis,.5)
    cylinder.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
    part(cylinder,color,center.x,center.y,center.z)
  }
  function curve(color,r,points){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    part(new T.TubeGeometry(path,points.length*3,r,6),color)
  }
  function geometry(){
    const g=new T.BufferGeometry()
    for(const [name,data] of [['position',positions],['normal',normals],['color',colors]])
      g.setAttribute(name,new T.Float32BufferAttribute(data,3))
    g.setIndex(indices)
    return g
  }
  return {part,box,oval,rod,curve,geometry}
}

function driver({part,box,oval,rod,curve}){
  // Padded seat, steering column and tilted wheel.
  box(pine,0,.93,0,1.13,.2,.71)
  box(pine,0,1.24,.32,1.13,.67,.18)
  rod(black,.047,[0,.68,-1.06],[0,1.42,-.68])
  part(new T.TorusGeometry(.253,.027,6,20).rotateX(-.56),black,0,1.42,-.68)
  rod(brass,.022,[-.25,1.42,-.68],[.25,1.42,-.68])
  oval(gold,0,1.42,-.68,.068)
  oval(red,0,1.365,-.04,.404,.473,.347)
  part(new T.CylinderGeometry(.405,.405,.123,16).scale(1,1,.86),black,0,1.275,-.04)
  box(gold,0,1.275,-.392,.166,.143,.025)
  box(black,0,1.275,-.408,.102,.081,.012)
  for(const s of sides){
    rod(red,.125,[s*.18,1.13,-.13],[s*.203,1.04,-.57])
    rod(black,.106,[s*.203,1.04,-.57],[s*.209,.76,-.726])
    oval(black,s*.21,.77,-.79,.125,.108,.2)
    const shoulder=[s*.293,1.59,-.038],elbow=[s*.432,1.37,-.259]
    oval(red,...shoulder,.14)
    rod(red,.14,shoulder,elbow,.12)
    oval(red,...elbow,.121)
    rod(red,.12,elbow,[s*.293,1.45,-.584],.099)
    rod(fur,.124,[s*.339,1.432,-.483],[s*.293,1.45,-.584])
    oval(black,s*.255,1.46,-.681,.093,.093,.118)
    oval(black,s*.187,1.493,-.647,.049,.048,.084)
  }

  // Layer the beard down the front of the coat, leaving a smile below the moustache.
  oval(fur,0,1.899,.025,.269,.258,.24)
  oval(skin,0,1.964,-.092,.23,.237,.213)
  oval(fur,0,1.697,-.229,.237,.264,.172)
  oval(fur,0,1.572,-.33,.157,.161,.109)
  curve(wine,.011,[[-.062,1.804,-.377],[-.036,1.781,-.39],[0,1.772,-.394],
    [.036,1.781,-.39],[.062,1.804,-.377]])
  for(const s of sides){
    oval(skin,s*.227,1.943,-.073,.046,.065,.045)
    oval(fur,s*.168,1.804,-.192,.089,.173,.107,-s*.45)
    oval(0xff8363,s*.139,1.925,-.246,.061,.047,.026)
    oval(black,s*.087,1.994,-.286,.023,.034,.017)
    oval(fur,s*.094,2.049,-.274,.061,.017,.024,-s*.17)
    oval(fur,s*.088,1.854,-.354,.118,.056,.067,-s*.31)
  }
  oval(rose,0,1.919,-.32,.065,.056,.069)

  // The red stocking cap folds over one ear, visible from behind the gifts.
  rod(red,.267,[0,2.166,-.052],[.045,2.393,.005],.168)
  oval(red,.045,2.393,.005,.168,.137,.168)
  rod(red,.145,[.056,2.394,.019],[.299,2.435,.112],.084)
  oval(red,.295,2.432,.111,.086)
  rod(red,.085,[.291,2.434,.109],[.397,2.255,.153],.032)
  oval(fur,0,2.14,-.054,.324,.104,.309)
  oval(fur,.398,2.248,.156,.118)
}

function parcels({box,oval}){
  function gift(x,y,z,w,h,d,paper,ribbon){
    const top=y+h
    box(paper,x,y+h/2,z,w,h,d)
    box(paper,x,top-.044,z,w+.022,.088,d+.022)
    box(ribbon,x,y+h/2,z,w+.027,h+.01,.084)
    box(ribbon,x,y+h/2,z,.084,h+.016,d+.027)
    for(const s of sides)oval(ribbon,x+s*.077,top+.051,z,.098,.043,.054,s*.44)
  }
  gift(-.405,.66,.852,.734,.934,.719,pine,gold)
  gift(.375,.66,.852,.741,.785,.70,gold,red)
  gift(-.405,.66,1.573,.737,.781,.638,red,fur)
  gift(.383,.66,1.573,.735,1.12,.626,0x008d87,gold)
  gift(-.391,1.441,1.567,.551,.459,.503,fur,red)
  gift(.324,1.445,.863,.493,.539,.508,lacquer,gold)
}

function carriage({part,box,oval,rod,curve}){
  box(wine,0,.596,.1,1.724,.128,3.7)
  box(lacquer,0,.947,-1.732,1.74,.683,.121)
  box(lacquer,0,.964,1.931,1.74,.711,.113)
  box(gold,0,1.288,-1.751,1.836,.083,.129)
  box(gold,0,1.317,1.963,1.836,.084,.133)
  const profile=[[-1.79,1.29],[-1.6,1.275],[-1.34,1.183],[-1.06,1.057],
    [-.72,.97],[-.32,.94],[.057,.97],[.38,1.074],[.71,1.23],
    [1.09,1.332],[1.45,1.368],[1.971,1.318]]
  const panel=new T.Shape([...profile,[1.971,.575],[-1.79,.575]].map(p=>new T.Vector2(...p)))
  for(const s of sides){
    const x=s*.868
    part(new T.ExtrudeGeometry(panel,{depth:.076,bevelEnabled:false}).rotateY(-Math.PI/2),red,x+.038)
    curve(gold,.044,profile.map(([z,y])=>[x,y,z]))
    curve(gold,.012,profile.map(([z,y])=>[s*.91,y-.093,z]))
    box(gold,x,.61,.096,.113,.079,3.804)
    // Scrolled runners outside the road wheels.
    curve(gold,.057,[[2.222,.389],[1.86,.195],[1.43,.161],[-1.544,.161],
      [-2.024,.261],[-2.294,.624],[-2.208,.926],[-1.986,.959],[-1.891,.807]].map(([z,y])=>[s*.945,y,z]))
    oval(brass,s*.945,.807,-1.891,.091)
    oval(gold,s*.945,.389,2.222,.067)
    for(const z of [-1.65,-.53,.53,1.65])rod(brass,.048,[s*.94,.162,z],[x,.61,z*.814])
    // Gilt starbursts, cab lamps and tail lights.
    for(const z of [-1.42,1.342]){
      for(let i=0;i<4;i++)part(new T.BoxGeometry(.018,.338,.04).rotateX(i*Math.PI/4),fur,s*.916,.91,z)
      oval(gold,s*.932,.91,z,.043,.071,.071)
    }
    rod(brass,.138,[s*.604,.961,-1.786],[s*.604,.961,-1.94])
    oval(0xfff8cf,s*.604,.961,-1.94,.11,.11,.052)
    box(gold,s*.671,.935,2.009,.263,.23,.068)
    box(red,s*.671,.935,2.049,.202,.168,.041)
  }
  // Wreath on the nose and the HO HO HO plate on the tailgate.
  part(new T.TorusGeometry(.209,.076,7,18),pine,0,.952,-1.833)
  for(const s of sides){
    oval(red,s*.076,1.156,-1.926,.095,.056,.041,s*.24)
    for(const h of [-.096,.048])oval(red,s*.19,.952+h,-1.904,.035)
  }
  box(gold,0,.936,2.007,.95,.288,.056)
  box(pine,0,.936,2.036,.891,.245,.017)
  for(const x of [-.299,0,.299]){
    for(const s of sides)box(fur,x-.066+s*.04,.936,2.052,.024,.149,.014)
    box(fur,x-.066,.936,2.053,.086,.024,.014)
    part(new T.TorusGeometry(.056,.015,5,10).scale(.79,1.11,1),fur,x+.069,.936,2.051)
  }
}

function axleGeometry(){
  const b=batch()
  b.rod(black,.066,[-.794,0,0],[.794,0,0])
  for(const s of sides){
    b.part(new T.CylinderGeometry(radius,radius,.183,16).rotateZ(Math.PI/2),black,s*.758)
    b.part(new T.TorusGeometry(.179,.022,6,16).rotateY(Math.PI/2),gold,s*.851)
    for(let i=0;i<4;i++)b.part(new T.BoxGeometry(.02,.35,.034).rotateX(i*Math.PI/4),gold,s*.857)
    b.oval(red,s*.867,0,0,.039,.073,.073)
  }
  return b.geometry()
}

export function makeSantaSleigh(){
  const sleigh=new T.Group(),body=batch()
  carriage(body)
  driver(body)
  parcels(body)
  sleigh.name='Santa’s sleigh'
  const material=new T.MeshPhongMaterial({vertexColors:true,specular:0x292127,shininess:27})
  const axle=axleGeometry()
  sleigh.add(new T.Mesh(body.geometry(),material))
  const wheels=sides.map(s=>{
    const pair=new T.Mesh(axle,material)
    pair.position.set(0,radius,s*1.216)
    sleigh.add(pair)
    return pair
  })
  for(const mesh of sleigh.children)mesh.castShadow=mesh.receiveShadow=true
  sleigh.userData.drive=distance=>{for(const pair of wheels)pair.rotation.x-=distance/radius}
  return sleigh
}
