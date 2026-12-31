import * as THREE from 'three';
import {featureVisibility} from './featureVisibility.js'
import {furniture} from './scenery.js'
import detail from './data/details.json' with {type:'json'}
import {oldVillageMail,villageMail} from './business/village/mail.js'
import {oldOaksMail,oaksMail} from './business/oaks/mail.js'
import {islands,cedarFork} from './business/oaks/islands.js'

// The older bin estimates fall on the garage aprons, Allure's gravel
// bed and the cleared lot at Snapp. Leave the mapped extract intact.
const removedBins=new Set(['-1879.52,1349.25','-110.11,-101.72','71.27,447.9','96.38,454.27','252.24,103.41','1817.08,-0.1',
  // The front lawn at China Cafe runs clear to the glass dining room.
  '-273.12,-471.97',
  // Keep the East walk, office windows and Dooley aprons clear.
  '353.55,336.16','385.2,46.55','428.47,176.39','414.06,192.23'])
const bins=detail.bins.filter(([x,z])=>!removedBins.has(x+','+z))
  // The chapel bin belongs in the service lane, clear of the porch bench.
  .map(p=>p[0]===254.96&&p[1]===194.65?[235.61,210.9,1.1672,1]:p)
// These lots use the shared cabinets on Black Oak and the three-box
// stand on Woodpointe in place of single roadside mailboxes.
const singleMailboxes=detail.boxes.filter(([x,z])=>!(x===-1149.27&&z===-1659.11||x===-630.81&&z===822.96))
  .map(p=>p[0]===294.72&&p[1]===96.88?[279.66,89.93,-.44]:p)

// Existing poles on Shawnee, Cherokee and the residential stretch of Village
// Lane. The masonry entrance has its own pair of globes beside Bardstown.
const villageLamps = new Set([
  '-338.36,-1036.78','-371.76,-1112.99','-264.86,-1106.99',
  '-280.36,-992.63','-207.95,-909.59','-133.95,-938.03','-193.87,-1017.18',
  '-318.41,-1000.06','-416.49,-949.09'
]);
const oaksPosts=new Set(islands.filter(i=>i.postOnly).map(i=>i.lamp.join()))
const islandShrubs=[...islands,cedarFork].flatMap(i=>i.shrubs)
// The residential lights change to the town fixtures along the bypass
// and beyond the bend on Walter Road.
for(const [x,z] of furniture.lamps){
  if(x>920&&x<2100&&z<750&&z> -245&&(x>1500||z> -130))villageLamps.add(x+','+z)
}

// The lamps and AI share one clock. Opposing approaches share a phase,
// followed by an amber interval and one second of all-red clearance.
const approaches = new Map();
for (const [x,z,a,,,,,phase] of furniture.lights) {
  const key = x + ',' + z;
  if (!approaches.has(key)) approaches.set(key, []);
  approaches.get(key).push({dx:-Math.sin(a),dz:-Math.cos(a),phase});
}
let time = 0;
function lit(phase) {
  const second = (time + phase * 17) % 34;
  return second < 13 ? 2 : second < 16 ? 1 : 0;
}

export function signalStop(x,z,dx,dz) {
  const list = approaches.get(x + ',' + z);
  return !!list?.some(s => dx*s.dx + dz*s.dz > .76 && lit(s.phase) !== 2);
}

function signs() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d'), atlas = new Map();
  const label = (key,x,y,w,h) => atlas.set(key,
    [(x+1)/canvas.width,1-(y+h-1)/canvas.height,(x+w-1)/canvas.width,1-(y+1)/canvas.height]);
  const plate = (x,y,w,h,r,fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fill();
  };
  function text(title,x,y,size,width,color) {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + size + 'px Arial, sans-serif';
    ctx.fillText(title,x,y,width);
  }
  function octagon(x,r,fill) {
    ctx.beginPath();
    for (let i=0;i<8;i++) {
      const a = (i+.5)*Math.PI/4;
      ctx.lineTo(x+r*Math.sin(a),80+r*Math.cos(a));
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  octagon(80,84,'#f6f1df');
  octagon(80,78,'#c3191d');
  text('STOP',80,84,48,128,'#fffefa');
  label('stop',0,0,160,160);
  octagon(240,84,'#939897');
  label('back',160,0,160,160);
  for (const [i,speed] of [25,35,45,55,10].entries()) {
    const x = speed===10 ? 1760 : 330+i*124;
    plate(x,2,120,156,9,'#f6f5eb');
    plate(x+3,5,114,150,7,'#181818');
    plate(x+6,8,108,144,6,'#f6f5eb');
    text('SPEED',x+60,29,26,98,'#171717');
    text('LIMIT',x+60,55,26,98,'#171717');
    text(speed,x+60,112,85,95,'#171717');
    label(speed,x,0,120,160);
  }
  for (const [i,number] of ['44','31E','150'].entries()) {
    const left = 848+i*160;
    plate(left+2,2,156,156,7,'#10161b');
    ctx.save();
    ctx.translate(left,0);
    ctx.fillStyle='#f7f6f2';
    ctx.beginPath();
    if (i===0) {
      ctx.arc(80,80,72,0,Math.PI*2);
    } else {
      ctx.moveTo(80,8);
      ctx.quadraticCurveTo(55,22,30,9);
      ctx.lineTo(7,31);
      ctx.bezierCurveTo(40,75,-17,121,49,137);
      ctx.quadraticCurveTo(74,142,80,152);
      ctx.quadraticCurveTo(86,142,111,137);
      ctx.bezierCurveTo(177,121,120,75,153,31);
      ctx.lineTo(130,9);
      ctx.quadraticCurveTo(105,22,80,8);
    }
    ctx.fill();
    ctx.restore();
    text(number,left+80,85,88,122,'#171717');
    label(number,left,0,160,160);
  }
  // Diamond crossing warning, with the walking symbol drawn in the atlas.
  ctx.save();
  ctx.translate(1410,80);
  ctx.rotate(Math.PI/4);
  plate(-54,-54,108,108,4,'#dcec38');
  plate(-51,-51,102,102,4,'#20231e');
  plate(-48,-48,96,96,4,'#dcec38');
  ctx.restore();
  ctx.save();
  ctx.translate(1410,80);
  ctx.fillStyle=ctx.strokeStyle='#1d221a';
  ctx.beginPath();ctx.arc(-5,-31,8,0,Math.PI*2);ctx.fill();
  ctx.lineCap=ctx.lineJoin='round';
  for(const [w,pts] of [[16,[[-3,-16],[1,3]]],[8,[[-24,-2],[-4,-18],[15,-9],[20,3]]],
                      [10,[[20,25],[1,1],[-9,19],[-17,28]]]]) {
    ctx.beginPath();ctx.lineWidth=w;
    for(const p of pts) ctx.lineTo(...p);
    ctx.stroke();
  }
  ctx.restore();
  label('ped',1330,0,160,160);
  plate(1894,2,120,156,6,'#e5a926');
  text('SLOW',1954,27,34,107,'#221e19');
  ctx.beginPath();ctx.arc(1962,61,10,0,Math.PI*2);ctx.fill();
  ctx.save();
  ctx.lineCap=ctx.lineJoin='round';
  ctx.strokeStyle='#221e19';
  ctx.lineWidth=9;
  ctx.beginPath();
  ctx.moveTo(1923,90);ctx.lineTo(1956,76);ctx.lineTo(1976,91);ctx.lineTo(1988,80);
  ctx.moveTo(1956,76);ctx.lineTo(1944,105);ctx.lineTo(1970,114);ctx.lineTo(1975,137);
  ctx.moveTo(1944,105);ctx.lineTo(1935,126);ctx.lineTo(1919,134);
  ctx.stroke();ctx.restore();
  label('slow',1894,0,120,160);
  plate(1510,16,234,76,5,'#f3efdf');
  text('West St',1627,56,53,210,'#25241f');
  label('west',1510,16,234,76);
  // Keep the fixed signs and 56 full-resolution street names in 4 MiB.
  // The nearby signs use fewer than 56 different names even at the busiest
  // junction. Touch both faces of a blade before reusing an older slot.
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const slots = new Map();
  const abbreviations = {Road:'Rd',Street:'St',Drive:'Dr',Parkway:'Pkwy',Lane:'Ln',Avenue:'Ave',
    Circle:'Cir',Court:'Ct',Way:'Way',Bypass:'Byp',Place:'Pl',North:'N',South:'S',East:'E',West:'W'};
  function lookup(name) {
    if (atlas.has(name)) {
      const i = slots.get(name);
      if (i!==undefined) {
        slots.delete(name);
        slots.set(name,i);
      }
      return atlas.get(name);
    }
    let i = slots.size;
    if (i===56) {
      const first = slots.keys().next().value;
      i = slots.get(first);
      slots.delete(first);
      atlas.delete(first);
    }
    slots.set(name,i);
    const x = (i%8)*256, y = 168+Math.floor(i/8)*46;
    ctx.clearRect(x,y,256,46);
    plate(x+2,y+2,252,42,5,'#f4f6e5');
    plate(x+4,y+4,248,38,4,'#006848');
    const short = name.split(' ').map(w=>abbreviations[w] || w).join(' ');
    text(short,x+128,y+25,31,232,'#ffffff');
    label(name,x,y,256,46);
    texture.needsUpdate = true;
    return atlas.get(name);
  }
  return {texture, lookup};
}

export function addFeatures(scene, roads, buildings, mobile=false) {
  // Placement tests against road polygons and building footprints are
  // precomputed by tools/roads_features.py. Only nearby geometry is uploaded.
  const {texture,lookup} = signs();
  const solid = new THREE.MeshLambertMaterial();
  const unlit = new THREE.MeshBasicMaterial({toneMapped:false});
  function instances(name, geometry, capacity, material=solid) {
    const m = new THREE.InstancedMesh(geometry,material,capacity);
    m.name = name;
    m.frustumCulled = false;
    m.castShadow = m.receiveShadow = material === solid;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.count = 0;
    scene.add(m);
    return m;
  }
  // Maximum simultaneous counts in the current map are 1,185 hardware
  // pieces, 1,355 posts, 43 globes, 48 lenses, 12,360 wire vertices
  // and 858 sign vertices. Reserve room above each high-water mark.
  const boxes = instances('Signal arms, street signs and pole hardware',new THREE.BoxGeometry(),1536);
  const poles = instances('Poles, lamps and masts',new THREE.CylinderGeometry(.43,.55,1,8),1792);
  // The opal glass swells above a narrow socket and ends in a small knob.
  const glass = [[.113,0],[.157,.037],[.194,.112],[.206,.194],[.198,.264],
    [.162,.315],[.083,.356],[.067,.382],[.083,.398],[.076,.423],
    [.032,.445],[.041,.465],[.029,.486],[0,.494]];
  const globes = instances('Residential lamp globes',
    new THREE.LatheGeometry(glass.map(([r,y])=>new THREE.Vector2(r,y)),12),72);
  const bushes = instances('Turnaround shrubs',new THREE.IcosahedronGeometry(1,1),islandShrubs.length);
  const lenses = instances('Signal lenses',new THREE.CircleGeometry(.5,12),72,unlit);
  const batches = [boxes,poles,lenses,globes,bushes];
  const matrix = new THREE.Matrix4(), spin = new THREE.Matrix4(), size = new THREE.Vector3();
  const color = new THREE.Color();
  const wire = new THREE.BufferGeometry(), panels = new THREE.BufferGeometry();
  const cables = new THREE.LineSegments(wire,new THREE.LineBasicMaterial({
    color:0x262927,transparent:true,opacity:.65,depthWrite:false
  }));
  const labels = new THREE.Mesh(panels,new THREE.MeshBasicMaterial({
    map:texture,alphaTest:.41,toneMapped:false
  }));
  // The lawn is four centimetres below the asphalt. Seat all post bases
  // in the ground, including on unpaved shoulders.
  for (const m of [...batches,cables,labels]) m.position.y=-.04;
  for (const [mesh,name] of [[cables,'Power and phone lines'],[labels,'Street signs']]) {
    mesh.name = name;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  const vertex = (geometry,name,count,stride) => {
    const attr = new THREE.BufferAttribute(new Float32Array(count*stride),stride);
    attr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute(name,attr);
    return attr;
  };
  const wires = vertex(wire,'position',15360,3);
  const faces = vertex(panels,'position',1152,3);
  const uvs = vertex(panels,'uv',1152,2);
  let lineCount = 0, labelCount = 0;
  let x0,z0,a,c,s;
  function frame(x,z,angle) {
    x0=x; z0=z; a=angle;
    c=Math.cos(a); s=Math.sin(a);
  }
  function put(batch,x,y,z,w,h,d,tint,tilt=0,pitch=0) {
    matrix.makeRotationY(a);
    if (tilt) matrix.multiply(spin.makeRotationZ(tilt));
    if (pitch) matrix.multiply(spin.makeRotationX(pitch));
    matrix.scale(size.set(w,h,d));
    matrix.setPosition(x0+c*x+s*z,y,z0-s*x+c*z);
    batch.setMatrixAt(batch.count,matrix);
    batch.setColorAt(batch.count++,color.setHex(tint));
  }
  function box(x,y,z,w,h,d,tint,tilt) {
    put(boxes,x,y,z,w,h,d,tint,tilt);
  }
  function post(x,y,z,d,h,tint) {
    put(poles,x,y,z,d,h,d,tint);
  }
  function sign(key,x,y,z,w,h,reverse=false) {
    const [u0,v0,u1,v1] = lookup(key);
    const half = (reverse ? -1 : 1)*w/2;
    for (const i of [0,1,2,0,2,3]) {
      const right = i===1 || i===2, top = i>=2;
      const edge = x+(right ? half : -half);
      faces.setXYZ(labelCount,x0+c*edge+s*z,y+(top ? h/2 : -h/2),z0-s*edge+c*z);
      uvs.setXY(labelCount++,right ? u1 : u0,top ? v1 : v0);
    }
  }
  function blade(name,y) {
    const width = Math.min(2.75,1.26+name.length*.077);
    box(0,y,0,width-.025,.375,.065,0x436e5d);
    sign(name,0,y,.035,width,.4);
    sign(name,0,y,-.035,width,.4,true);
  }
  const metal=0x939da0, iron=0x2a3436, dark=0x171d21, wood=0x795338;
  function stop([x,z,angle,cross,street]) {
    frame(x,z,angle);
    const height = cross ? 3.25 : 2.32;
    box(0,height/2,0,.072,height,.052,metal);
    sign('stop',0,2.18,.045,.88,.88);
    sign('back',0,2.18,.038,.88,.88,true);
    if(x===189.98&&z===140.93){
      box(0,2.55,0,.066,.37,.046,metal);
      sign('west',0,2.759,.044,.57,.187);
    }
    if (cross) {
      blade(cross,2.87);
      frame(x,z,angle+Math.PI/2);
      blade(street,3.30);
    }
  }
  function speed([x,z,angle,limit]) {
    frame(x,z,angle);
    if(limit===10){
      box(0,.89,0,.105,1.78,.105,0xf3f0e6);
      for(const [key,y] of [[10,1.574],['slow',.925]]){
        box(0,y,.056,.465,.616,.034,0x979996);
        sign(key,0,y,.079,.48,.64);
      }
      return;
    }
    if(limit==='ped') {
      box(0,1.215,0,.067,2.47,.065,metal);
      box(0,2.375,0,.783,.783,.04,0x777d79,Math.PI/4);
      sign('ped',0,2.375,.042,1.18,1.18);
      return;
    }
    if (typeof limit === 'string') {
      const keys = limit === '44' ? [limit] : [limit,'150'];
      box(0,1.18,0,.077,2.36,.065,metal);
      box(0,2.24,0,.85*keys.length,.846,.078,metal);
      for (let i=0;i<keys.length;i++) sign(keys[i],.864*(i-(keys.length-1)/2),2.24,.045,.87,.87);
      return;
    }
    box(0,1.2,0,.065,2.4,.05,metal);
    box(0,2.15,0,.72,.96,.058,0x858987);
    sign(limit,0,2.15,.04,.75,1);
  }
  function lamp([x,z,angle,center]) {
    frame(x,z,angle);
    if(villageLamps.has(x+','+z)){
      const lift=x===cedarFork.lamp[0]&&z===cedarFork.lamp[1] ? .72 : 0
      post(0,1.89+lift/2,0,.128,3.78+lift,0x202427);
      post(0,.051,0,.156,.106,iron);
      post(0,3.771+lift,0,.155,.044,dark);
      if(oaksPosts.has(x+','+z))return
      put(poles,0,3.901+lift,0,.196,.234,.196,iron,Math.PI);
      post(0,4.023+lift,0,.266,.056,dark);
      post(0,4.059+lift,0,.295,.032,iron);
      put(globes,0,4.069+lift,0,1,1,1,0xfff1cf);
    } else if(x===189.03&&z===143.48){
      post(0,.36,0,.21,.71,dark);
      post(0,2.08,0,.105,3.66,dark);
      for(const [y,d,h,tint] of [[3.76,.23,.14,dark],[3.89,.26,.16,0xdce0df],
        [4.05,.342,.21,0xf7f7f4],[4.21,.235,.116,0xe8ebe9],[4.31,.155,.107,dark]]){
        post(0,y,0,d,h,tint);
      }
    } else if (center) {
      // Black cast-iron lanterns line the old downtown streets.
      post(0,.32,0,.32,.64,iron);
      post(0,2.14,0,.149,3.6,iron);
      for (const y of [.66,3.7,3.89]) post(0,y,0,.228,.115,iron);
      post(0,4.025,0,.39,.16,iron);
      post(0,4.355,0,.43,.55,0xffe9ac);
      for (const side of [-1,1]) box(.19*side,4.355,0,.042,.58,.055,iron);
      post(0,4.685,0,.63,.14,iron);
      post(0,4.805,0,.34,.14,iron);
      post(0,4.96,0,.11,.19,iron);
    } else {
      post(0,.34,0,.242,.68,metal);
      post(0,3.57,0,.134,7.14,metal);
      box(-.96,7.33,0,2.06,.093,.1,metal,-.27);
      box(-2.05,7.58,0,.85,.165,.355,0x737e81);
      box(-2.15,7.47,0,.54,.085,.30,0xf2eed1);
    }
  }

  function hydrant([x,z,angle],index) {
    frame(x,z,angle);
    const red=0xba2719, cap=index%4 ? 0xde3727 : 0xebbc46;
    post(0,.09,0,.326,.19,0x84291c);
    post(0,.477,0,.252,.758,red);
    for (const y of [.22,.81]) post(0,y,0,.338,.054,cap);
    post(0,.9,0,.257,.135,cap);
    post(0,.99,0,.081,.068,iron);
    put(poles,0,.588,0,.145,.51,.145,red,Math.PI/2);
    for(const side of [-1,1]) {
      put(poles,.228*side,.588,0,.188,.079,.188,cap,Math.PI/2);
      box(.279*side,.588,0,.041,.057,.057,iron);
    }
    put(poles,0,.495,.166,.176,.175,.176,cap,0,Math.PI/2);
    box(0,.495,.27,.061,.061,.038,iron);
  }

  const mailColors=[0x262829,0x333331,0xd8d5cd,0x252829,0x232728,0x414039];
  function mailbox([x,z,angle],index) {
    if(oldVillageMail.has(x+','+z)||oldOaksMail.has(x+','+z))return
    frame(x,z,angle);
    const snapp=x===279.66&&z===89.93
    const painted=snapp ? 0xb9ac94 : x===277.43&&z===10.19 ? 0x332e29 :
      index%5===0 ? 0xe5ded0 : index%3===0 ? 0x785840 : iron;
    const shell=snapp ? 0x282928 : mailColors[index%mailColors.length];
    box(0,.549,-.212,.092,1.12,.092,painted);
    box(0,1.021,0,.161,.094,.648,painted);
    box(0,1.169,.033,.251,.209,.523,shell);
    put(poles,0,1.273,.033,.255,.523,.255,shell,0,Math.PI/2);
    box(0,1.275,.301,.066,.036,.034,metal);
    if(index%7===0) {
      box(.136,1.29,.105,.023,.247,.033,0xc72d22);
      box(.136,1.38,.143,.023,.067,.093,0xe04231);
    } else box(.136,1.216,.013,.023,.04,.23,0xad3b2f);
  }

  function villageStand([x,z,angle,style,count]){
    frame(x,z,angle)
    const green=style==='green'
    const paint=green?0x18382f:style==='white'?0xece7db:style==='wood'?0x927153:0x222324
    const shell=style==='wood'&&x===-372.19?iron:paint
    box(0,.719,-.196,.122,1.454,.122,paint)
    box(0,1.439,-.196,.158,.042,.158,paint)
    if(green){
      post(0,.76,-.196,.157,1.535,paint)
      for(const y of [.12,.25,1.03,1.47])post(0,y,-.196,.201,.044,paint)
      put(globes,0,1.511,-.196,.43,.32,.43,paint)
      box(0,1.42,.065,.052,.055,.495,paint)
      box(0,1.325,.266,.042,.184,.042,paint)
    }else if(style==='black'){
      post(0,1.491,-.196,.096,.074,paint)
      put(globes,0,1.489,-.196,.371,.31,.371,paint)
    }
    if(count===2)box(0,1.044,-.142,.877,.089,.093,paint)
    for(let i=0;i<count;i++){
      const a=(i+.5-count/2)*.607
      box(a,1.043,.016,.169,.081,.642,paint)
      box(a,1.188,.066,.26,.205,.498,shell)
      put(poles,a,1.285,.066,.257,.497,.257,shell,0,Math.PI/2)
      box(a,1.29,.326,.072,.029,.036,metal)
      box(a+.135,1.228,.072,.018,.032,.227,0xba3d2b)
      box(a+.136,1.203,.167,.021,.072,.048,0xba3d2b)
    }
  }

  function bin([x,z,angle,commercial]) {
    frame(x,z,angle);
    const green=0x214e47;
    if(commercial===2){
      box(0,.562,0,.585,.936,.665,0x393838)
      box(0,1.047,0,.678,.099,.724,0x242428)
      box(0,1.112,-.285,.587,.047,.076,iron)
      for(const s of [-1,1])
        put(poles,.29*s,.142,-.235,.261,.087,.261,dark,Math.PI/2)
    }else if (commercial) {
      box(0,.485,0,.654,.889,.64,green);
      box(0,.064,0,.681,.144,.663,dark);
      box(0,1.004,0,.702,.179,.699,iron);
      box(0,.997,.357,.451,.096,.02,0x10151a);
      box(0,.705,.324,.245,.104,.02,0xdccfa1);
    } else {
      post(0,.433,0,.599,.89,iron);
      post(0,.87,0,.655,.105,green);
      post(0,.921,0,.414,.018,0x0e1518);
      for(let i=0;i<9;i++) {
        frame(x,z,angle+i*2*Math.PI/9);
        box(0,.417,.289,.092,.771,.051,0x325952);
      }
    }
  }
  function bench([x,z,angle]) {
    frame(x,z,angle);
    for(const side of [-1,1]) {
      box(.763*side,.406,0,.08,.087,.624,iron);
      for(const end of [-1,1])box(.763*side,.201,.214*end,.075,.428,.08,iron);
      box(.763*side,.687,-.265,.071,.679,.073,iron);
      box(.763*side,.685,.017,.065,.069,.584,iron);
      box(.763*side,.56,.241,.065,.25,.065,iron);
    }
    for(let i=0;i<4;i++) {
      const slat=i%2 ? 0x9e6d46 : 0xa87952;
      box(0,.463,i*.117-.156,1.94,.055,.099,slat);
      box(0,.605+i*.116,-.211,1.94,.091,.045,slat);
    }
  }
  function rails([,,timber,points]) {
    const tint=timber ? 0x6d4c33 : 0xe8e4d7;
    for (let i=1;i<points.length;i++) {
      const [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z;
      const span=Math.hypot(dx,dz);
      frame(x,z,Math.atan2(dx,dz));
      if (i===1) box(0,.756,0,.14,1.571,.14,tint);
      box(0,.756,span,.14,1.571,.14,tint);
      for (const y of [.48,.91,1.34]) box(0,y,span/2,.063,.137,span+.036,tint);
    }
  }

  // North Bardstown has cobra-head luminaires on the distribution poles.
  // The shallow bend in the tubular arm is made from short tangent sections.
  function arm(side) {
    const aluminum=0xb8bfbb;
    const path=[[0,8.12],[.74,8.49],[1.49,8.77],[2.30,8.91],[3.02,8.94]];
    for(let i=1;i<path.length;i++) {
      const [u,y]=path[i-1],[v,h]=path[i];
      box(side*(u+v)/2,(y+h)/2,0,Math.hypot(v-u,h-y)+.028,.063,.074,aluminum,
        side*Math.atan2(h-y,v-u));
    }
    box(.83*side,8.205,0,1.948,.044,.047,metal,side*.616);
    box(0,7.98,0,.338,.47,.24,metal);
    box(side*3.205,8.96,0,.786,.135,.326,0x8e9393);
    box(side*3.264,8.876,0,.537,.052,.302,0xfff8eb);
    box(side*3.21,9.046,0,.607,.063,.264,aluminum);
    post(side*3.016,9.109,0,.088,.089,iron);
  }
  function catenary(x,z,u,v,y,sag,end=y) {
    for(let j=0;j<10;j++) {
      for(let k=j;k<=j+1;k++) {
        const t=k/10;
        wires.setXYZ(lineCount++,x+t*(u-x),y+t*(end-y)-4*t*(1-t)*sag,z+t*(v-z));
      }
    }
  }
  function downtownPole(x,z,previous,flags) {
    const phone = flags&8, side=flags&16 ? -1 : 1;
    if (!(flags&32)) {
      const h=phone ? 8.6 : 11.72;
      post(0,h/2,0,.322,h,0x6b5342);
      post(0,.27,0,.334,.579,0x594436);
      if (!phone) {
        box(0,11.13,0,2.64,.141,.141,0x876b50);
        for (const n of [-1,1]) {
          box(n*.42,10.849,0,1.08,.047,.054,metal,n*.63);
          post(n*1.161,11.319,0,.131,.23,0x45433a);
        }
        post(0,11.78,0,.151,.185,0x484a40);
      }
      post(0,6.45,0,.326,.133,iron);
      box(.183,6.41,0,.305,.117,.472,0x454a4b);
      box(-.15,7.02,0,.25,.123,.32,iron);
      post(0,2.62,0,.305,.125,0xd7b980);
      if(flags&2) arm(side);
      if(flags&4) {
        for (const y of [8.25,9.14]) box(-.36*side,y,0,.883,.074,.408,0x788082);
        post(-side*.539,8.706,0,.625,.988,0xb9c0bf);
        for (const y of [8.263,9.19]) post(-side*.539,y,0,.684,.081,metal);
        post(-side*.55,9.321,0,.153,.269,iron);
        box(-side*.25,9.634,0,.604,.042,.036,iron);
      }
    }
    if(previous<0) return;
    const [px,pz,pa]=furniture.poles[previous];
    const d=Math.hypot(x-px,z-pz);
    const upper=[[-1.161,11.405,.011],[1.161,11.405,.011],[0,11.84,.011]];
    const lines=[[.2,6.44,.018],[-.2,7.02,.017],[-.142,8.34,.014]];
    if(phone)lines.push([.136,6.59,.017],[-.14,7.25,.016]);
    if(!phone) lines.push(...upper);
    for(const [off,y,sag] of lines) {
      catenary(px+Math.cos(pa)*off,pz-Math.sin(pa)*off,x+c*off,z-s*off,y,d*sag);
    }
  }
  function pole([x,z,angle,prev,flags],index) {
    frame(x,z,angle);
    if(flags) { downtownPole(x,z,prev,flags); return; }
    post(0,4.98,0,.265,9.96,wood);
    box(0,9.33,0,2.96,.164,.147,0x8a6944);
    for (const end of [-1,1]) {
      box(.46*end,8.98,0,1.13,.065,.065,metal,.65*end);
      post(1.32*end,9.52,0,.133,.25,0x35312d);
    }
    post(0,10.03,0,.129,.19,0x37352f);
    box(0,7.57,0,.49,.125,.154,0x413a2f);
    post(0,2.13,0,.282,.16,0xc09e5c);
    if ((furniture.poles[index].original??index)%4===0) {
      for (const y of [7.96,8.59]) box(.25,y,0,.62,.07,.42,0x667077);
      post(.48,8.28,0,.56,.83,0x9ba5a0);
      post(.48,8.71,0,.617,.105,metal);
      post(.48,8.88,0,.091,.25,dark);
    }
    if (prev<0) return;
    const [px,pz,pa] = furniture.poles[prev];
    const dist=Math.hypot(x-px,z-pz);
    for (const [side,y,sag] of [[-1.32,9.61,.014],[1.32,9.61,.014],[0,10.11,.014],[.16,7.58,.021]]) {
      const x1=px+Math.cos(pa)*side,z1=pz-Math.sin(pa)*side;
      const x2=x+c*side,z2=z-s*side;
      for (let i=0;i<9;i++) {
        for (const t of [i/9,(i+1)/9]) {
          wires.setXYZ(lineCount++,x1+t*(x2-x1),y-4*t*(1-t)*dist*sag,z1+t*(z2-z1));
        }
      }
    }
  }
  const lensPhases = [];
  const supports=new Set(furniture.poles.map(([x,z])=>x+','+z));
  function spanSignal(angle,x,z,u,v,phase,name) {
    // The signals at KY 44 and Meadowview are suspended from cables
    // spanning the junction. Endpoint coordinates follow the aerial views.
    frame(x,z,angle);
    if(!supports.has(x+','+z)) {
      post(0,4.01,0,.283,8.08,0x656660);
      post(0,.379,0,.406,.812,0x82817c);
    }
    box(0,1.697,.203,.291,.503,.184,0x5a5d56);
    const span=Math.hypot(u-x,v-z), sag=span*.053;
    catenary(x,z,u,v,7.68,sag);
    catenary(x,z,u,v,6.55,sag);
    function hang(fraction) {
      frame(x+fraction*(u-x),z+fraction*(v-z),angle);
      return 7.68-4*sag*fraction*(1-fraction);
    }
    const center=.43, spacing=1.65/span;
    if (name) {
      const y=hang(center);
      box(0,y-.51,0,2.105,.477,.058,0x767c79);
      for(const a of [-1,1])box(.72*a,y-.181,0,.035,.334,.032,iron);
      sign(name,0,y-.51,.039,2.152,.518);
    }
    for(const t of [center-spacing,center+spacing]) {
      const y=hang(t);
      box(0,y-.082,0,.064,.199,.075,iron);
      box(0,y-.753,0,.427,1.15,.31,0xa16d24);
      box(0,y-.753,.153,.387,1.114,.067,0x333938);
      box(0,y-.725,-.169,.105,1.247,.044,0x454740);
      for(let j=0;j<3;j++) {
        const h=y-.386-j*.367;
        box(0,h+.159,.289,.335,.034,.246,dark);
        put(lenses,0,h,.201,.307,.307,1,0x211c1d);
        lensPhases.push(phase);
      }
    }
  }
  function signal([,,angle,x,z,reach,lanes,phase,name,u,v]) {
    if(u!==undefined) {spanSignal(angle,x,z,u,v,phase,name);return;}
    frame(x,z,angle);
    const first = -reach+(lanes-1)*1.54;
    const count = Math.max(lanes,2);
    const span = -first+(count-1)*3.08+.47;
    post(0,.52,0,.44,1.04,0x6f7777);
    post(0,3.51,0,.276,7.02,metal);
    box(-span/2,6.49,0,span,.19,.19,metal);
    box(-1.13,6.73,0,2.33,.077,.09,metal,.2);
    box(0,1.68,.19,.37,.59,.21,0x555754);
    if (name) {
      const mid = first-1.54;
      box(mid,5.87,0,2.45,.59,.095,0x6d7e72);
      box(mid,6.295,0,.07,.3,.07,metal);
      sign(name,mid,5.87,.058,2.5,.62);
    }
    for(let i=0;i<count;i++) {
      const tx = first-i*3.08;
      box(tx,6.31,0,.095,.34,.09,metal);
      box(tx,5.56,0,.57,1.4,.087,0xe9a331);
      box(tx,5.56,.091,.494,1.32,.15,dark);
      box(tx,5.56,-.075,.454,1.288,.093,0x333b3c);
      box(tx,5.56,-.139,.089,1.44,.058,0x525558);
      for (const y of [5.04,6.09]) box(tx,y,-.148,.442,.045,.043,metal);
      for(let j=0;j<3;j++) {
        const y = 6-j*.44;
        box(tx,y+.186,.285,.405,.044,.277,dark);
        put(lenses,tx,y,.174,.351,.351,1,0x211c1d);
        lensPhases.push(phase);
      }
    }
  }

  const on = [0xff240c,0xffb300,0x08ff94], off = [0x391713,0x342510,0x093329];
  // Each refresh overwrites a prefix. Discard older pending ranges even
  // if no frame was submitted between two consecutive moves.
  function upload(attr,count) {
    if (!count) return;
    attr.clearUpdateRanges();
    attr.addUpdateRange(0,count*attr.itemSize);
    attr.needsUpdate=true;
  }
  // Keep traffic signal phases, wires and the label atlas independent
  // of camera changes and preserve all offscreen shadow casters.
  const select=mobile?featureVisibility([boxes,poles,globes,bushes],upload):null;
  let lastX=Infinity,lastZ=Infinity,second=-1;
  function update(x,z,seconds=0,camera=null) {
    time = seconds;
    const moved=(x-lastX)**2+(z-lastZ)**2>26**2;
    if(moved) {
      lastX=x;lastZ=z;
      for (const m of batches) m.count=0;
      lineCount=labelCount=lensPhases.length=0;
      function near(items,range,draw){
        for(let i=0;i<items.length;i++) {
          const p=items[i];
          if((x-p[0])**2+(z-p[1])**2<range*range) draw(p,i);
        }
      }
      near(furniture.poles,450,pole);
      near(furniture.spans,375,span=>catenary(...span));
      near(furniture.lamps,355,lamp);
      near(furniture.stops,280,stop);
      near(furniture.limits,280,speed);
      near(furniture.lights,420,signal);
      near(detail.hydrants,159,hydrant);
      near(singleMailboxes,142,mailbox);
      near(villageMail,142,villageStand);
      near(oaksMail,142,villageStand);
      near(islandShrubs,166,([x,z,r,h,color,base=.086])=>{
        frame(x,z,x+z)
        put(bushes,0,h*.47+base,0,r,h*.57,r*.96,color)
      });
      near([[-423.36,-959.19,1.82,2],[-423.62,-960.04,1.82,2]],150,bin);
      near(bins,150,bin);
      near([[189.14,140.52,2.55,0],[178.18,155.02,1.4,0]],150,bin);
      near(detail.benches,182,bench);
      near(detail.fences,298,rails);
      for (const m of batches) {
        m.visible=m.count>0;
        upload(m.instanceMatrix,m.count);
        if(m!==lenses) upload(m.instanceColor,m.count);
      }
      cables.visible=!!lineCount;
      labels.visible=!!labelCount;
      upload(wires,lineCount);
      upload(faces,labelCount);
      upload(uvs,labelCount);
      wire.setDrawRange(0,lineCount);
      panels.setDrawRange(0,labelCount);
      second=-1;
    }
    select?.(camera,moved);
    if(second !== Math.floor(time) && lenses.count) {
      second=Math.floor(time);
      for(let i=0;i<lenses.count;i++) {
        lenses.setColorAt(i,color.setHex((lit(lensPhases[i])===i%3 ? on : off)[i%3]));
      }
      upload(lenses.instanceColor,lenses.count);
    }
  }
  update(0,0,0);
  return update;
}
