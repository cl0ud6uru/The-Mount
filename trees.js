import * as THREE from 'three';
import {winterShader} from './christmas.js';

const TAU = Math.PI * 2;

function seed(n) {
  return () => ((n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296);
}

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c.getContext('2d');
}

// Paint a crown as groups of individual twig and leaf strokes. Both the
// strokes and the groups darken towards their undersides.
function crown(ctx,random,rgb) {
  const clusters = [];
  for (let i = 0; i < 420; ++i) {
    const angle = random()*TAU, radius = Math.sqrt(random());
    const r = radius * (208 + 10*Math.sin(5*angle) + 14*Math.sin(8*angle));
    const x = 256 + r*Math.cos(angle), y = 251 + r*Math.sin(angle);
    const z = Math.sqrt(1 - radius * radius);
    clusters.push({x,y,z, scale: .6 + random() * .65});
  }
  clusters.sort((a,b) => a.z-b.z + (a.y-b.y)*.001);
  for (const {x,y,z,scale} of clusters) {
    const light = (1 - y/512)*.76 + z*.2 + random()*.28 - .12;
    ctx.fillStyle = '#2a4021';
    ctx.beginPath(); ctx.arc(x,y,16*scale,0,TAU); ctx.fill();
    for (let i = 0; i < 108; ++i) {
      const theta = random() * TAU, r = Math.sqrt(random());
      const sin = Math.sin(theta), cos = Math.cos(theta);
      const px = x + 37 * scale * r * sin;
      const py = y + 30 * scale * r * cos;
      const t = THREE.MathUtils.clamp(light + (y - py)*.005 + .22 * i/108 + random()*.28 - .32, 0,1);
      const red = 33 + 116*t*t, green = 47 + t*101, blue = 26 + t*41;
      ctx.fillStyle = rgb(red,green,blue);
      const ax = 6 * scale * sin, ay = 6 * scale * cos;
      ctx.beginPath();
      ctx.moveTo(px-ax, py-ay); ctx.lineTo(px+ay*.58,py-ax*.58);
      ctx.lineTo(px+ax,py+ay); ctx.lineTo(px-ay*.58,py+ax*.58);
      ctx.fill();
    }
  }
}

function cedar(ctx,random,rgb) {
  ctx.fillStyle = '#433726';
  ctx.fillRect(249,27,14,480);
  ctx.lineCap = 'round';
  for (let tier = 21; tier >= 0; --tier) {
    for (let k = -4; k <= 4; ++k) {
      const theta = (k + random()*.32)*.42;
      const len = 10 + 203*(tier/21)**.8 * (.8 + .24*random());
      const y = 12 + tier*18 + random()*9;
      const x = 256 + Math.sin(theta) * len;
      const tip = y + len * (.18 + .19 * random());
      ctx.strokeStyle = '#302b20';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(256,y); ctx.lineTo(x,tip); ctx.stroke();
      for (let n = 0; n < 86; ++n) {
        const t = random();
        const sx = 256+(x-256)*t, sy = y + t*(tip-y) + 12*Math.sin(t*Math.PI);
        const l = Math.min(len,12 + (1-t)*25);
        const dx = l*(random() - .5), dy = l*(random() - .66);
        const lit = .18 + t*.27 + random()*.27 - dy*.011 - tier*.006;
        ctx.strokeStyle = rgb(84*lit,140*lit,89*lit);
        ctx.lineWidth = 3.5 + 3*random();
        ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+dx,sy+dy); ctx.stroke();
        ctx.strokeStyle = rgb(125*lit,160*lit,89*lit);
        ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.moveTo(sx+dx*.65,sy+dy*.65); ctx.lineTo(sx+dx*1.2,sy+dy-5); ctx.stroke();
      }
    }
  }
}

function leafAtlas() {
  const random = seed(1729);
  const ctx = canvas(1024);
  // Reuse exact ink strings while painting. Deep cedar shadows can yield
  // negative components, so keep the signed values when forming the key.
  const palette = new Map();
  function rgb(r,g,b) {
    r = Math.floor(r); g = Math.floor(g); b = Math.floor(b);
    const key = (r*256 + g)*256 + b;
    let color = palette.get(key);
    if (!color) {
      color = 'rgb('+r+','+g+','+b+')';
      palette.set(key,color);
    }
    return color;
  }
  // Keep the original cell clipping, without three temporary canvases.
  const tile = canvas(512);
  for (const [paint,x,y] of [[crown,0,0],[crown,512,0],[cedar,0,512]]) {
    tile.clearRect(0,0,512,512);
    paint(tile,random,rgb);
    ctx.drawImage(tile.canvas,x,y);
  }
  tile.canvas.width = 0;
  ctx.fillStyle = '#59483b';
  ctx.fillRect(512,512,512,512);
  for (let i = 0; i < 2300; ++i) {
    const v = 44 + Math.floor(random()*58);
    ctx.fillStyle = rgb(v+15,v,v-12);
    ctx.fillRect(512 + random()*510,512 + random()*512,2+random()*4,6 + random()*144);
  }
  const texture = new THREE.CanvasTexture(ctx.canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Keep a crown tile and bark at their usual UVs on the right. Two long
// sprays on the left have different gaps and uneven tips at ground level.
function willowAtlas(source) {
  const ctx = canvas(512), random = seed(8162);
  ctx.drawImage(source.image,512,0,512,1024,256,0,256,512);
  for (let i = 0; i < 2; ++i) {
    for (let j = -5; j <= 5; ++j) {
      const spread = j*9.3 + random()*5 - 2.5, phase = random()*TAU;
      const length = j === i ? 494 : 280 + random()*203;
      const x = t => 64 + i*128 + spread*(1-(1-t)**6) + 3*Math.sin(phase+t*11);
      ctx.strokeStyle = '#4c512c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x(0),3);
      for (let n=1; n<=24; ++n) ctx.lineTo(x(n/24),3+length*n/24);
      ctx.stroke();
      const light = random()*.36;
      for (let y=4; y<length; y+=3+random()*4) {
        const u = x(y/length), dx = (random()<.5?-1:1)*(2+random()*6);
        const dy = 9+random()*9, t = light + random()*.59;
        ctx.fillStyle = 'rgb('+Math.floor(36+110*t)+','+Math.floor(61+109*t)+','+Math.floor(31+39*t)+')';
        ctx.beginPath(); ctx.moveTo(u,y);
        ctx.lineTo(u+dx*.55-1.9,y+dy*.39); ctx.lineTo(u+dx,y+dy);
        ctx.lineTo(u+dx*.55+1.9,y+dy*.39); ctx.fill();
      }
    }
  }
  const texture = new THREE.CanvasTexture(ctx.canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Each broadleaf crown is assembled in three dimensions, with forked limbs
// supporting clusters of leaves tilted away from the main trunk.
function treeGeometry(kind, detail) {
  const pos = [], uv = [], colors = [], indices = [];
  const random = seed(5473 + kind);
  function quad(a,b,c,d,cell,light=1,shade=light) {
    const n = pos.length / 3;
    pos.push(...a,...b,...c,...d);
    const u = .006 + (cell % 2)*.5, v = cell < 2 ? .506 : .006;
    uv.push(u,v,u+.488,v,u+.488,v+.488,u,v+.488);
    colors.push(shade,shade,shade, shade,shade,shade, light,light,light, light,light,light);
    indices.push(n,n+1,n+2,n,n+2,n+3);
  }
  function branch(base,tip,r0,r1,segments) {
    const ring = (p,r,k) => [p[0]+r*Math.cos(k),p[1],p[2]+r*Math.sin(k)];
    for (let j = 0; j < segments; ++j) {
      const a = TAU * j/segments, b = TAU * (j+1)/segments;
      const lit = .68 + .46*Math.sin(a);
      quad(ring(base,r0,a),ring(base,r0,b),ring(tip,r1,b),ring(tip,r1,a),3,lit,lit*.63);
    }
  }
  function spray(x,y,z,w,h,angle,tilt,cell,lit) {
    const dx = Math.cos(angle)*w/2, dz = Math.sin(angle)*w/2;
    const tx = Math.sin(angle)*tilt, tz = -Math.cos(angle)*tilt;
    if (!detail || cell === 2) {
      quad([x-dx-tx,y-h/2,z-dz-tz],[x+dx-tx,y-h/2,z+dz-tz],
           [x+dx+tx,y+h/2,z+dz+tz],[x-dx+tx,y+h/2,z-dz+tz],cell,lit,lit*.86);
      return;
    }
    // Curve near leaves around the branch to keep a rounded silhouette
    // when looking straight across the edge of a cluster.
    const start = pos.length/3;
    for (let j=0; j<3; ++j) {
      for (let i=0; i<3; ++i) {
        const a = i-1, b = j-1, curve = (.82-a*a-b*b)*.29;
        pos.push(x+dx*a+tx*b-dz*curve,y+h*b*.5,z+dz*a+tz*b+dx*curve);
        uv.push(.006+cell*.5+.244*i, .506+.244*j);
        const light = lit*(.86 + j*.07);
        colors.push(light,light,light);
        if (i < 2 && j < 2) {
          const n = start+i+3*j;
          indices.push(n,n+1,n+4,n,n+4,n+3);
        }
      }
    }
  }
  function leaves(x,y,z,width,height,rotation,lit) {
    spray(x,y,z,width,height,rotation,.064,0,lit);
    spray(x,y,z,width,height,rotation+1.58,-.083,1,lit);
    if (detail) spray(x,y,z,width*.9,height*.88,rotation+.78,.101,1,lit);
  }
  if (kind === 0) {
    if (detail) {
      branch([0,-.01,0],[-.004,.067,.004],.032,.02,8);
      branch([-.004,.067,.004],[.014,.32,-.017],.02,.016,8);
      for (let i=0; i<4; ++i) {
        branch([.061*Math.sin(i*1.7),-.007,.061*Math.cos(i*1.7)],[-.004,.061,.004],.005,.014,4);
      }
    } else branch([0,-.01,0],[.014,.32,-.017],.023,.016,4);
    branch([.014,.32,-.017],[-.04,.70,.034],.016,.007,detail?6:4);
    for (let j = 0; j < 9; ++j) {
      const angle = 2.4*j, radius = .22 + random()*.063 - j*.009;
      const x = radius*Math.cos(angle), z = radius*Math.sin(angle);
      const y = .47 + j*.037 + random()*.054;
      const start = [.014-j*.003,.253+j*.036,-.017+j*.003];
      const radius0 = .013-j*.0007;
      if (detail) {
        const joint = [x*.55 + z*.145, start[1]+(y-start[1])*.405,z*.55 - x*.145];
        branch(start,joint,radius0,.008,5);
        branch(joint,[x,y,z],.008,.003,5);
        branch(joint,[x*.85+z*.34,y+.019,z*.85-x*.34],.005,.002,3);
      } else if (j < 4) branch(start,[x,y,z],radius0,.004,3);
      leaves(x,y,z,.39+random()*.075,.35+random()*.083,angle+.55,.7+j*.052);
    }
    leaves(.025,.817,-.03,.43,.37,1.2,1.25);
    leaves(-.12,.791,.058,.36,.356,2.2,1.14);
  } else if (kind === 1) {
    branch([0,-.01,0],[0,.57,0],.021,.009,detail?6:3);
    for (let i=0; i < (detail?4:3); ++i) {
      spray(0,.493,0,.60+i*.03,1,i*1.047,.011,2,1.15);
    }
  } else if (kind === 3) {
    // A low fork, rising elbows and arching shoots. Each leafy ribbon
    // starts on the wood, bends over its shoulder, then falls almost plumb.
    const fork = [.014,.225,-.012], leader = [-.032,.72,.028];
    branch([0,-.01,0],fork,.039,.025,detail?9:5);
    branch(fork,leader,.026,.009,detail?7:4);
    function fringe([x,y,z],a,drop,w,lit,variant) {
      const dx = Math.cos(a), dz = Math.sin(a);
      const u = variant*.25+.005;
      const steps = detail ? [0,.09,.23,.55,1] : [0,.2,1];
      let prev;
      for (const t of steps) {
        const reach = .125*(1-(1-t)**12);
        const h = y + .076*(1-(1-t)**9) - t**1.35*drop;
        const width = w*(.68+.32*Math.sin(t*3.4));
        const drift = .023*Math.sin(t*7+a)*t;
        const n = pos.length/3, light = lit*(1-.30*t);
        for (const s of [-1,1]) {
          const side = drift + s*width*.5;
          pos.push(x+dx*reach-dz*side,h,z+dz*reach+dx*side);
          colors.push(light,light,light);
          uv.push(u+(s>0?.24:0),.994-.988*t);
        }
        if (prev !== undefined) indices.push(prev,prev+1,n+1,prev,n+1,n);
        prev = n;
      }
    }
    for (let j=0; j<10; ++j) {
      const t = j/9, a = 2.4*j, r = .335-.125*t+.055*random();
      const y = .505+.31*t+.065*random();
      const start = fork.map((p,k)=>p+(leader[k]-p)*.62*t);
      const elbow = [r*.57*Math.cos(a-.22),y-.13,r*.57*Math.sin(a-.22)];
      branch(start,elbow,.017-.006*t,.009,detail?5:3);
      for (let k=-1; k<=1; ++k) {
        const theta = a+k*.31, radius = r-.045*Math.abs(k);
        const tip = [radius*Math.cos(theta),y-.044*Math.abs(k),radius*Math.sin(theta)];
        const lit = .79+.27*t+random()*.25;
        const end = .027+.16*random()**2+.166*t*t;
        if (detail || k===0) branch(elbow,tip,.009,.002,detail?4:3);
        fringe(tip,theta+k*.29,tip[1]+.076-end,detail?.225:.255,lit,(j+k+1)%2);
        if (detail) fringe(tip,theta-k*.63+.68,tip[1]*.81,.161,lit*.91,(j+k+2)%2);
      }
      spray(elbow[0],y-.085,elbow[2],.31,.31,a+.98,.052,1,.83+.28*t);
    }
    for (const a of [1.17,2.74]) spray(.004,.872,-.011,.38,.255,a,.064,1,1.14);
  } else {
    for (let j = 0; j < 5; ++j) {
      const a = j*2.4;
      leaves(Math.cos(a)*.38,.37+random()*.1,Math.sin(a)*.38,.96,.89,a,.92);
    }
    leaves(0,.58,0,1.05,.84,.3,1.13);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  return geometry;
}

function undergrowth() {
  const ctx = canvas(64);
  const shade = ctx.createRadialGradient(32,32,0,32,32,32);
  shade.addColorStop(0,'rgba(0,0,0,.78)');
  shade.addColorStop(.23,'rgba(0,0,0,.43)');
  shade.addColorStop(.54,'rgba(0,0,0,.22)');
  shade.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0,0,64,64);
  return new THREE.MeshBasicMaterial({
    map:new THREE.CanvasTexture(ctx.canvas), transparent:true, depthWrite:false,
    polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-1
  });
}

const nearRadius = 146, shadeRadius = 250;
const ranges = [660,660,335,660];
const shadeScale = [1.06,.89,1.84,1.16];

// Size each GPU buffer for the densest possible neighborhood. Prefix sums
// give an upper bound for every player cell, including adjacent edges and
// corners. A circle reaches at most ceil(radius / cell) cells either way.
function capacities(points) {
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const p of points) {
    left = Math.min(left,p[0]); top = Math.min(top,p[1]);
    right = Math.max(right,p[0]); bottom = Math.max(bottom,p[1]);
  }
  const cell = Math.max(84,(right-left)/128,(bottom-top)/128);
  const cols = points.length ? Math.floor((right-left)/cell)+2 : 1;
  const rows = points.length ? Math.floor((bottom-top)/cell)+2 : 1;
  const grids = ranges.map(()=>new Uint32Array(cols*rows));
  for (const p of points) {
    const i = 1+Math.floor((p[0]-left)/cell), j = 1+Math.floor((p[1]-top)/cell);
    grids[p[3]??0][j*cols+i]++;
  }
  const all = new Uint32Array(cols*rows);
  for (const grid of grids) {
    for (let j=1; j<rows; ++j) {
      let row = 0;
      for (let k=j*cols+1; k<(j+1)*cols; ++k) {
        row += grid[k];
        grid[k] = row+grid[k-cols];
        all[k] += grid[k];
      }
    }
  }
  function maximum(grid,radius) {
    const span = 2*Math.ceil(radius/cell)+1;
    let count = 0;
    for (let j=1; j<rows; ++j) {
      const a = j*cols, b = Math.max(0,j-span)*cols;
      for (let i=1; i<cols; ++i) {
        const x = Math.max(0,i-span);
        count = Math.max(count,grid[a+i]-grid[a+x]-grid[b+i]+grid[b+x]);
      }
    }
    return count;
  }
  return {
    near:grids.map(g=>maximum(g,nearRadius)),
    far:grids.map((g,i)=>maximum(g,ranges[i])),
    shade:maximum(all,shadeRadius)
  };
}

export function addTrees(scene, points, mobile=false) {
  const random = seed(333), willowRandom = seed(193);
  const capacity = capacities(points);
  // Only two coefficients of a scaled Y rotation vary independently.
  // Keep them, the shade width and RGB. The survey already holds X, Z and H.
  const shape = new Float32Array(points.length*6);
  const color = new THREE.Color(), paint = new THREE.Color();
  for (let i=0; i<points.length; ++i) {
    const [,,h,kind=0,spread=1,foliage] = points[i];
    const rand = kind===3 ? willowRandom : random;
    const width = h*spread*(kind===3 ? 1.29 : (kind===0?.93:.82) + rand()*.44);
    const tint = rand();
    color.setRGB(.82+tint*.46,.81+rand()*.33,.86+(1-tint)*.42);
    if (foliage) color.multiply(paint.set(foliage));
    const angle = rand()*TAU, k = i*6;
    shape[k] = Math.cos(angle)*width;
    shape[k+1] = Math.sin(angle)*width;
    shape[k+2] = width*shadeScale[kind];
    color.toArray(shape,k+3);
  }
  function batch(geometry,material,capacity,name,shadows) {
    const mesh = new THREE.InstancedMesh(geometry,material,capacity);
    mesh.count = 0;
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = shadows;
    scene.add(mesh);
    return mesh;
  }
  const leaves = new THREE.MeshBasicMaterial({
    map:leafAtlas(), alphaTest:.38, side:THREE.DoubleSide, vertexColors:true, toneMapped:false
  });
  leaves.onBeforeCompile = shader => {
    winterShader(shader);
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      diffuseColor.rgb /= (.25 + .75 * sampledDiffuseColor.a);
      // Catch snow on lit leaf clusters and leave the bark tile untouched.
      if(winter && (vMapUv.y > .5 || vMapUv.x < .5)){
        float dust=smoothstep(.126,.265,sampledDiffuseColor.g);
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.69,.89,1.14),vec3(.72,.81,.92)*vColor.g,dust*.89);
      }
    `);
  };
  const groups = [], materials = [leaves,leaves,leaves];
  if (capacity.far[3]) {
    const willow = leaves.clone();
    willow.map = willowAtlas(leaves.map);
    willow.onBeforeCompile = leaves.onBeforeCompile;
    materials.push(willow);
  }
  for (const detail of [true,false]) {
    for (let kind=0; kind<materials.length; ++kind) {
      const limit = detail ? capacity.near[kind] : capacity.far[kind];
      const mesh = batch(treeGeometry(kind,detail), materials[kind], limit, 'Tree canopy', detail);
      if (capacity.far[kind]) {
        mesh.setColorAt(0,new THREE.Color());
        mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      }
      groups.push(mesh);
    }
  }
  const shade = batch(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),
    undergrowth(), capacity.shade, 'Canopy shade', false);
  // Keep nearby indices in survey order. A turn only revisits this short
  // list and never changes the player's 12 m distance refresh or LOD rings.
  const active = new Uint32Array(capacity.far.reduce((sum,n)=>sum+n,0));
  const meshes = [...groups,shade];
  const travel = 12, turn = .13, zoom = .05;
  let px = Infinity, pz = Infinity, count = 0;
  let eyeX = Infinity, eyeZ = Infinity, yaw = 0, half = 0, hadCamera = false, shadowsOff = false;
  return function update(x,z,camera,skipShadows=false) {
    const moved = (x-px)**2+(z-pz)**2 >= travel*travel;
    const useCamera = !!(mobile && camera?.rotation.order==='YXZ' && !camera.rotation.z);
    let cull = false, sn = 0, cs = 0, side = 0, ahead = 0;
    if (useCamera) {
      const {x:cx,z:cz} = camera.position;
      const {x:pitch,y:heading} = camera.rotation;
      const p = camera.projectionMatrix.elements;
      // Project the widest pair of tilted frustum corners onto the ground.
      const angle = Math.atan2(1/p[0],Math.cos(pitch)-Math.abs(Math.sin(pitch))/p[5]);
      if (!moved && hadCamera && shadowsOff===skipShadows && (cx-eyeX)**2+(cz-eyeZ)**2<travel*travel &&
          Math.abs(heading-yaw)<turn && Math.abs(angle-half)<zoom) return;
      eyeX = cx; eyeZ = cz; yaw = heading; half = angle;
      const extent = half+turn+zoom+.001;
      cull = extent < Math.PI/2;
      sn = Math.sin(yaw); cs = Math.cos(yaw);
      side = Math.cos(extent); ahead = Math.sin(extent);
    } else if (!moved && !hadCamera) return;
    hadCamera = useCamera;
    shadowsOff = skipShadows;
    if (moved) {
      px = x; pz = z;
      count = 0;
      for (let i=0; i<points.length; ++i) {
        const p = points[i], r = ranges[p[3]??0];
        if ((px-p[0])**2+(pz-p[1])**2<=r*r) active[count++] = i;
      }
    }
    for (const mesh of meshes) mesh.count = 0;
    for (let j=0; j<count; ++j) {
      const i = active[j], p = points[i], k = i*6;
      const tx = p[0], tz = p[1], kind = p[3]??0;
      const dist2 = (px-tx)**2+(pz-tz)**2;
      const near = dist2 < nearRadius*nearRadius;
      // In high detail even an offscreen tree can cast a visible shadow.
      if (cull && (!near || shadowsOff)) {
        const dx = eyeX-tx, dz = eyeZ-tz;
        // Cover the entire crown, the shade quad and any camera travel
        // before the next refresh. The extra angle covers small turns.
        if (Math.abs(dx*cs-dz*sn)*side > (dx*sn+dz*cs)*ahead+travel+.01+shape[k+2]) continue;
      }
      const group = groups[kind + (near ? 0 : materials.length)];
      const m = group.instanceMatrix.array, c = group.instanceColor.array;
      const a = group.count*16, b = group.count*3;
      // InstancedMesh initializes each slot to identity. The remaining
      // coefficients never change, even when a different tree reuses it.
      m[a] = m[a+10] = shape[k];
      m[a+8] = shape[k+1]; m[a+2] = -shape[k+1];
      m[a+5] = p[2]; m[a+12] = tx; m[a+14] = tz;
      c[b] = shape[k+3]; c[b+1] = shape[k+4]; c[b+2] = shape[k+5];
      group.count++;
      if (dist2 < shadeRadius*shadeRadius) {
        const plane = shade.instanceMatrix.array, n = shade.count++*16;
        plane[n] = plane[n+10] = shape[k+2];
        plane[n+12] = tx; plane[n+13] = -.021; plane[n+14] = tz;
      }
    }
    for (const mesh of meshes) {
      mesh.visible = mesh.count > 0;
      if (!mesh.visible) continue;
      for (const attr of [mesh.instanceMatrix,mesh.instanceColor]) {
        if (!attr) continue;
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, mesh.count*attr.itemSize);
        attr.needsUpdate = true;
      }
    }
  };
}
