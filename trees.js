import * as THREE from 'three';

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
function crown(random) {
  const ctx = canvas(512);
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
      const px = x + 37 * scale * r * Math.sin(theta);
      const py = y + 30 * scale * r * Math.cos(theta);
      const t = THREE.MathUtils.clamp(light + (y - py)*.005 + .22 * i/108 + random()*.28 - .32, 0,1);
      const red = 33 + 116*t*t, green = 47 + t*101, blue = 26 + t*41;
      ctx.fillStyle = 'rgb('+Math.floor(red)+','+Math.floor(green)+','+Math.floor(blue)+')';
      const ax = 6 * scale * Math.sin(theta), ay = 6 * scale * Math.cos(theta);
      ctx.beginPath();
      ctx.moveTo(px-ax, py-ay); ctx.lineTo(px+ay*.58,py-ax*.58);
      ctx.lineTo(px+ax,py+ay); ctx.lineTo(px-ay*.58,py+ax*.58);
      ctx.fill();
    }
  }
  return ctx.canvas;
}

function cedar(random) {
  const ctx = canvas(512);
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
        const color = (r,g,b) => 'rgb('+Math.floor(r*lit)+','+Math.floor(g*lit)+','+Math.floor(b*lit)+')';
        ctx.strokeStyle = color(84,140,89);
        ctx.lineWidth = 3.5 + 3*random();
        ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+dx,sy+dy); ctx.stroke();
        ctx.strokeStyle = color(125,160,89);
        ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.moveTo(sx+dx*.65,sy+dy*.65); ctx.lineTo(sx+dx*1.2,sy+dy-5); ctx.stroke();
      }
    }
  }
  return ctx.canvas;
}

function leafAtlas() {
  const random = seed(1729);
  const ctx = canvas(1024);
  ctx.drawImage(crown(random),0,0);
  ctx.drawImage(crown(random),512,0);
  ctx.drawImage(cedar(random),0,512);
  ctx.fillStyle = '#59483b';
  ctx.fillRect(512,512,512,512);
  for (let i = 0; i < 2300; ++i) {
    const v = 44 + Math.floor(random()*58);
    ctx.fillStyle = 'rgb('+(v+15)+','+v+','+(v-12)+')';
    ctx.fillRect(512 + random()*510,512 + random()*512,2+random()*4,6 + random()*144);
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

export function addTrees(scene, points) {
  const random = seed(333);
  const counts = [0,0,0];
  const trees = points.map(([x,z,h,kind=0]) => {
    const width = h*((kind===0?.93:.82) + random()*.44);
    const tint = random();
    const color = new THREE.Color().setRGB(
      .82 + tint*.46, .81 + random()*.33, .86 + (1-tint)*.42
    );
    const transform = new THREE.Matrix4().makeRotationY(random()*TAU);
    transform.scale(new THREE.Vector3(width,h,width)).setPosition(x,0,z);
    counts[kind]++;
    return {x,z,h,kind,width,color,transform};
  });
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
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      diffuseColor.rgb /= (.25 + .75 * sampledDiffuseColor.a);
    `);
  };
  const groups = [];
  for (const detail of [true,false]) {
    for (let kind=0; kind<3; ++kind) {
      const mesh = batch(treeGeometry(kind,detail), leaves, counts[kind], 'Tree canopy', detail);
      if (counts[kind]) {
        mesh.setColorAt(0,new THREE.Color());
        mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      }
      groups.push(mesh);
    }
  }
  const shade = batch(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),
    undergrowth(), points.length, 'Canopy shade', false);
  const plane = new THREE.Matrix4();
  let px = Infinity, pz = Infinity;
  return function update(x,z) {
    if ((x-px)**2 + (z-pz)**2 < 12**2) return;
    px = x; pz = z;
    shade.count = 0;
    for (const group of groups) group.count = 0;
    for (const tree of trees) {
      const dx = x-tree.x, dz = z-tree.z, dist2 = dx*dx + dz*dz;
      if (dist2 > (tree.kind === 2 ? 335*335 : 660*660)) continue;
      const group = groups[tree.kind + (dist2 < 146*146 ? 0 : 3)];
      group.setMatrixAt(group.count,tree.transform);
      group.setColorAt(group.count++,tree.color);
      if (dist2 < 250*250) {
        const w = tree.width * [1.06,.89,1.84][tree.kind];
        plane.makeScale(w,1,w).setPosition(tree.x,-.021,tree.z);
        shade.setMatrixAt(shade.count++,plane);
      }
    }
    for (const mesh of [...groups,shade]) {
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
