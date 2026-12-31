import reliefSource from './data/relief.png';
import cloudSource from './data/clouds.jpg';
import paving from './data/ground.png';
import {groundMask} from './groundMask.js';
import downtown from './data/downtown.png';
import {addLotDetails} from './lotDetails.js';
import {winter,winterShader} from './christmas.js';
import {oaksGround} from './business/oaks/groundTexture.js';
import {streetLawns} from './business/grounds.js';
import {lawnMask} from './business/bardstown/lawns.js';
import * as THREE from 'three';

// Preprocessed imagery is bundled with the game.
// See tools/elevation-sources.md for the datasets and projection.
function randomStream(seed) {
  return () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
}

// Smooth periodic value noise. Store a separable lookup table so baking even
// the smallest canopy and grass details is inexpensive on a phone.
function noiseLayer(out, size, cells, weight, random) {
  const grid = Float32Array.from({length: cells * cells}, () => random() - 0.5);
  const mix = new Float32Array(size);
  const base = new Uint16Array(size);
  const next = new Uint16Array(size);
  for (let i = 0; i < size; ++i) {
    const v = i * cells / size;
    const t = v - Math.floor(v);
    base[i] = Math.floor(v);
    next[i] = (base[i] + 1) % cells;
    mix[i] = t * t * (3 - 2 * t);
  }
  for (let y = 0, index = 0; y < size; ++y) {
    const a = base[y] * cells, b = next[y] * cells;
    for (let x = 0; x < size; ++x) {
      const left = base[x], right = next[x];
      const p = grid[a + left] + mix[x] * (grid[a + right] - grid[a + left]);
      const q = grid[b + left] + mix[x] * (grid[b + right] - grid[b + left]);
      out[index++] += weight * (p + mix[y] * (q - p));
    }
  }
}

function tile(data, width, height) {
  const texture = new THREE.DataTexture(data, width, height);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function hillNoise() {
  const size = 512;
  const random = randomStream(1853);
  const field = new Float32Array(size * size);
  const data = new Uint8Array(size * size * 4);
  for (let cells = 4, scale = 0.54; cells <= 256; cells *= 2, scale *= 0.65) {
    noiseLayer(field, size, cells, scale, random);
  }
  for (let i = 0; i < field.length; ++i) {
    data[4*i] = THREE.MathUtils.clamp(128 + 255 * field[i], 0, 255);
    data[4*i+1] = THREE.MathUtils.clamp(128 + 255 * field[(98267 + i * 3) % field.length], 0, 255);
    data[4*i+3] = 255;
  }
  return tile(data, size, size);
}


// The azimuths in this mesh follow the camera, but their elevations and
// shading come from fixed positions on the USGS grid. This lets a player
// see the low horizon from the town centre and higher ground from valleys.
// Place the backdrop inside the camera's far plane without changing angles.
function distantTerrain(mobile) {
  const relief = new THREE.TextureLoader().load(reliefSource);
  const sectors = mobile ? 224 : 480;
  const rings = mobile ? 28 : 42;
  const geometry = new THREE.PlaneGeometry(1,1,sectors,rings);
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, toneMapped:false,
    uniforms: {
      relief: { value:relief },
      textureNoise: { value:hillNoise() },
    },
    vertexShader: `
      uniform sampler2D relief;
      uniform sampler2D textureNoise;
      varying vec3 land;
      varying vec2 point;
      varying float rangeKm;

      vec2 grid(vec2 xz) {
        return vec2(.5) + xz * vec2(1.,-1.) / 24576.;
      }
      void main() {
        float angle = uv.x * 6.283185307;
        vec2 heading = vec2(sin(angle),cos(angle));
        // Logarithmic spacing keeps more vertices on the nearby ridges.
        float dist = 580. * pow(15.35,uv.y);
        point = cameraPosition.xz + dist * heading;
        land = textureLod(relief,grid(point),0.).rgb;
        float ground = textureLod(relief,grid(cameraPosition.xz),.9).r;
        float treeCover = smoothstep(.13,.87,land.b);
        float tufts = textureLod(textureNoise,point/148.,0.).g;
        float canopy = treeCover * (10. + 10. * tufts);
        float elevation = (land.r-ground)*255.;
        float rise = mix(-3.,elevation+canopy,smoothstep(580.,755.,dist));
        float depth = mix(574.,1960.,uv.y);
        rangeKm = dist / 1000.;
        vec3 dir = vec3(heading.x,(rise-cameraPosition.y)/dist,heading.y);
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix)*(dir*depth),1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D textureNoise;
      varying vec3 land;
      varying vec2 point;
      varying float rangeKm;
      void main() {
        vec2 detail = texture2D(textureNoise,point/98.).rg;
        float trees = smoothstep(.08,.86,land.b);
        vec3 color = mix(vec3(.48,.56,.32),vec3(.15,.31,.20),trees);
        color *= .6 + .51*land.g + .21*detail.r + .15*detail.g;
        float haze = 1. - .87*exp(-rangeKm*.36);
        color = mix(color,vec3(.69,.78,.84),haze);
        color = mix(vec3(.67,.76,.78),color,smoothstep(.585,.699,rangeKm));
        gl_FragColor = vec4(pow(color,vec3(2.2)),1.);
        #include <colorspace_fragment>
      }
    `
  }));
  mesh.name = 'Bullitt County • 3DEP terrain';
  mesh.renderOrder = 450;
  mesh.frustumCulled = false;
  return mesh;
}

function makeSky(direction) {
  const skyTexture = new THREE.TextureLoader().load(cloudSource);
  skyTexture.wrapS = THREE.RepeatWrapping;
  // One screen triangle keeps every vertex at a finite depth. At exactly
  // 45 degrees a sky cube can put four corners on the camera plane,
  // producing foreground wedges on some WebGL implementations.
  const screen = new THREE.BufferGeometry();
  screen.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const sky = new THREE.Mesh(screen, new THREE.ShaderMaterial({
    depthWrite: false, toneMapped: false,
    uniforms: {
      sunDir: { value: direction },
      winter,
      time: { value: 0 },
      panorama: { value:skyTexture }
    },
    vertexShader: `
      varying vec3 ray;
      void main() {
        vec2 zoom = vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        ray = vec3(position.xy/zoom,-1.) * mat3(viewMatrix);
        gl_Position = vec4(position.xy,1.,1.);
      }
    `,
    fragmentShader: `
      uniform vec3 sunDir;
      uniform float time;
      uniform sampler2D panorama;
      uniform bool winter;
      varying vec3 ray;

      void main() {
        vec3 d = normalize(ray);
        float y = max(d.y,0.);
        float mu = clamp(dot(d,sunDir),0.,1.);
        float air = exp(-y*5.9);
        float scatter = pow(mu,6.);
        vec3 zenith = mix(vec3(.46,.67,.87),vec3(.19,.38,.61),sqrt(y));
        vec3 sky = mix(zenith,vec3(.84,.897,.931),air);
        sky = mix(sky,vec3(.98,.918,.79),.68*scatter);

        // Project only the sky from the CC0 cloud panorama. Compress the
        // altitude near its solar disc to match the scene's sun direction.
        float elevation = .63661977 * asin(clamp(y,0.,1.));
        float azimuth = atan(d.x,d.z)*.15915494;
        float sunAz = atan(sunDir.x,sunDir.z)*.15915494;
        float angle = azimuth-sunAz;
        float shift = smoothstep(.005,.33,elevation)*(1.-smoothstep(.56,1.,elevation));
        float solarOffset = .5332 - .63661977*asin(sunDir.y);
        elevation += solarOffset * shift * pow(mu,2.);
        vec2 cloudUV = vec2(.59488+angle,elevation);
        cloudUV.x += .018*sin(.012*time)*(1.-scatter);
        // The two longitudes at north are neighbors. Keep the mip level
        // continuous where atan jumps from one side of the sky to the other.
        vec2 dx = dFdx(cloudUV), dy = dFdy(cloudUV);
        dx.x -= floor(dx.x+.5);
        dy.x -= floor(dy.x+.5);
        vec3 photo = textureGrad(panorama,cloudUV,dx,dy).rgb;
        float luminosity = dot(photo,vec3(.38,.38,.24));
        float white = smoothstep(.50,.88,luminosity);
        vec3 tint = photo * mix(vec3(.93,1.08,1.12),vec3(1.005,1.,.985),white);
        sky = mix(sky,tint,mix(.43,.92,white) * smoothstep(.0,.052,y));
        sky = winter ? mix(sky,vec3(.82,.86,.92),.49 + .10*air)
                     : mix(sky,vec3(.92,.927,.94),.17 + .12*air);
        sky += vec3(.20,.139,.072)*exp(-length(d-sunDir)*11.);
        sky = mix(vec3(.67,.76,.78),sky,smoothstep(-.014,.025,d.y));
        gl_FragColor = vec4(pow(max(sky,vec3(0.)),vec3(2.2)),1.);
        #include <colorspace_fragment>
      }
    `
  }));
  sky.name = 'Afternoon sky';
  sky.renderOrder = 500;
  sky.frustumCulled = false;
  return sky;
}

// Small, seamless aggregate, stains, and tar repairs for asphalt and paving.
// These are material details. Surveyed land cover determines their location.
function pavementDetail(){
  const n = 512, rng = randomStream(87117);
  const grit = new Uint8ClampedArray(n*n*4);
  const variation = new Float32Array(n*n);
  noiseLayer(variation,n,6,65,rng);
  noiseLayer(variation,n,27,30,rng);
  noiseLayer(variation,n,75,20,rng);
  for(let i=0;i<n*n;i++){
    const k=i*4;
    grit[k] = 122 + (rng()+rng()+rng()-1.5)*82 + (rng()<.067 ? 47:0);
    grit[k+1] = 128+variation[i];
    grit[k+2] = 255;
    grit[k+3] = 255;
  }
  for(let i=0;i<22;i++){
    let x=rng()*n,y=rng()*n,a=rng()*Math.PI*2;
    for(let j=0,len=16+rng()*85;j<len;j++){
      x+=Math.cos(a)+(rng()-.5)*.7;
      y+=Math.sin(a)+(rng()-.5)*.7;
      a+=(rng()-.5)*.6;
      const k=((Math.floor(y)+n)%n*n+(Math.floor(x)+n)%n)*4;
      grit[k+2]=86+rng()*65;
      grit[((k+4)%grit.length)+2]=180+rng()*60;
    }
  }
  const detail=tile(new Uint8Array(grit.buffer),n,n);
  detail.anisotropy=4;
  return detail;
}

function makeGround(mobile) {
  const size = 512;
  const random = randomStream(749);
  const grass = new Float32Array(size * size);
  const data = new Uint8ClampedArray(grass.length * 4);
  noiseLayer(grass, size, 6, 24, random);
  noiseLayer(grass, size, 23, 29, random);
  noiseLayer(grass, size, 80, 32, random);
  noiseLayer(grass, size, 128, 38, random);
  for (let i = 0; i < grass.length; ++i) {
    const value = grass[i] + (random() - .5) * 55;
    data[4*i] = 112 + .94 * value;
    data[4*i+1] = 129 + .89 * value;
    data[4*i+2] = 69 + .64 * value;
    data[4*i+3] = 255;
  }
  // Short dry blades with a shaded root and a brighter tip.
  for (let i = 0; i < 35000; ++i) {
    const x = Math.floor(random() * size), y = Math.floor(random() * size);
    const lean = random() - .54;
    for (let j = 0; j < 4; ++j) {
      const index = ((y + j) % size * size + (x + Math.round(lean * j) + size) % size) * 4;
      const l = (j - 1.35) * 17;
      data[index] += l;
      data[index+1] += l * .94;
      data[index+2] += l * .73;
    }
  }
  const map = tile(new Uint8Array(data.buffer), size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.repeat.set(160,160);
  map.anisotropy = 4;
  const material = new THREE.MeshLambertMaterial({map});
  const lots=groundMask(paving,mobile), local=groundMask(downtown,mobile,true);
  const aggregate=pavementDetail();
  const yards={...oaksGround(),...lawnMask(streetLawns)};
  material.onBeforeCompile = shader => {
    winterShader(shader);
    shader.uniforms.lots=lots;
    shader.uniforms.pavement={value:aggregate};
    shader.uniforms.downtown=local;
    Object.assign(shader.uniforms,yards);
    shader.fragmentShader = 'uniform sampler2D lots, pavement, downtown, oaksYards, lawnLots;\nuniform vec4 oaksBounds, lawnBounds;\n'+shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec2 coord = vMapUv - vec2(80.);
      vec2 meters=coord*12.;
      float outerPaving = smoothstep(.28,.73,texture2D(lots, (coord+250.)/vec2(500.,525.)).r);
      // Clear old paving only under the modeled Twelve Oaks yards. World
      // Z runs south, while the moving ground plane's texture runs north.
      vec2 yardUv=(vec2(meters.x,-meters.y)-oaksBounds.xy)/oaksBounds.zw;
      outerPaving*=1.-texture2D(oaksYards,yardUv).r;
      // The aerial mask includes dark tree shadows and obsolete driveway
      // rectangles. Use the modeled paving inside the two Village loops
      // and at the office court. Ground UVs run north, game Z runs south.
      if(meters.x< -42. && meters.x> -460. && meters.y>810. && meters.y<1240.){
        vec2 v=mat2(.71,.70,-.70,.71)*(meters-vec2(-269.,1035.));
        bool loops=v.x> -164. && v.x<206. && abs(v.y)<83.;
        bool entry=v.x> -94. && v.x<17. && v.y> -177. && v.y<=-83.;
        bool gateway=v.x> -76. && v.x< -47. && v.y> -194. && v.y<=-177.;
        if(loops||entry||gateway)outerPaving=0.;
      }
      // The downtown survey records surface classes and edge wear at
      // 24.4 cm per texel. Interpolate into the district-wide mask.
      float blend = 1.-smoothstep(480.,500.,max(abs(meters.x),abs(meters.y)));
      vec3 classes = mix(vec3(outerPaving,0.,.5),texture2D(downtown,.5+meters*.001).rgb,blend);
      vec2 lawnUv=(vec2(meters.x,-meters.y)-lawnBounds.xy)/lawnBounds.zw;
      classes=mix(classes,vec3(0.,0.,.5),texture2D(lawnLots,lawnUv).r);
      float brick=clamp(classes.r+classes.g-1.,0.,1.);
      float concrete=classes.g-brick;
      float asphalt=classes.r-brick;
      float grass=1.-min(1.,classes.r+classes.g);
      float edge=clamp((classes.b-.5)*2.,0.,1.);

      vec3 small=texture2D(pavement,meters*.165).rgb;
      vec3 big=texture2D(pavement,meters*.053).rgb;
      float grit=small.r-.5;
      float wear=1.+grit*.38+(small.g-.5)*.72+(big.g-.5)*.92;
      vec3 tar=vec3(.146,.145,.136) * (wear+.16*edge) * (.30+.70*small.b);
      // Expansion joints and masonry courses follow North Bardstown Road.
      vec2 along=mat2(.899,.437,-.437,.899)*meters;
      vec2 slab=along/3.05;
      vec2 joint=abs(fract(slab+.5)-.5)*3.05;
      float aa=max(.002,fwidth(along.x)+fwidth(along.y));
      float seam=(1.-smoothstep(.002,.012+aa*.45,min(joint.x,joint.y)))*(.022/(.022+aa));
      vec3 cement=vec3(.32,.312,.285)*(1.+grit*.27+(big.g-.5)*.69-.48*seam-.07*edge);
      vec2 blocks=along/vec2(.315,.156);
      blocks.x+=.5*mod(floor(blocks.y),2.);
      vec2 gap=abs(fract(blocks+.5)-.5)*vec2(.315,.156);
      float mortar=(1.-smoothstep(.002,.007+.33*aa,min(gap.x,gap.y)))*(.033/(.033+aa));
      float grain=fract(sin(dot(floor(blocks),vec2(7.42,3.61)))*358.2);
      vec3 clay=vec3(.277,.143,.087)*(1.+grit*.35+.22*(grain-.5)*(1.-smoothstep(.015,.075,aa))-.65*mortar);
      float turf = texture2D(map, vMapUv * .084).g;
      vec3 lawn=diffuseColor.rgb*clamp(.824+turf*.87,.86,1.18);
      float dry=smoothstep(.49,.73,big.g+.45*(small.g-.5));
      lawn=mix(lawn,vec3(.244,.176,.073)*wear,.47*dry);
      lawn=mix(lawn,vec3(.19,.154,.072)*wear,.35*edge);
      // The first snow settles in patches on grass. Keep pavement exposed.
      if(winter){
        float cover=smoothstep(.24,.61,big.g+.46*(small.g-.5)+.25*grit);
        lawn=mix(lawn,vec3(.73,.81,.91)*(1.+.22*grit),.36+.6*cover);
      }
      diffuseColor.rgb=lawn*grass+asphalt*tar+concrete*cement+brick*clay;
    `);
  };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1920,1920,64,64), material);
  ground.name = 'Bluegrass';
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.04;
  ground.receiveShadow = true;
  return ground;
}

export function atmosphere(scene, renderer) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color(0xabc2c7);
  scene.fog = new THREE.Fog(0xc1ccd1, 12, 515);
  const sunDir = new THREE.Vector3(-.78,.595,.64).normalize();
  const sky = makeSky(sunDir);
  const sun = new THREE.DirectionalLight(0xfff2df, 2.55);
  const hemisphere = new THREE.HemisphereLight(0xdce8fa, 0xf4e7d4, 1.93);
  let winterLight=false;
  sun.castShadow = true;
  const mobile = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
  const resolution = mobile ? 1024 : 2048;
  sun.shadow.mapSize.set(resolution,resolution);
  Object.assign(sun.shadow.camera, {left:-86,right:86,bottom:-86,top:86,near:2,far:380});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -.00018;
  sun.shadow.normalBias = .054;
  sun.shadow.intensity = .82;
  const ground = makeGround(mobile);
  addLotDetails(scene);
  const terrain = distantTerrain(mobile);
  scene.add(sky, terrain, ground, sun, sun.target, hemisphere);

  // Move the shadow map only in whole light-space texels to avoid shimmer
  // along rooflines, utility cables and trees while driving.
  const step = 172 / resolution;
  const right = new THREE.Vector3(sunDir.z,0,-sunDir.x).normalize();
  const up = new THREE.Vector3().crossVectors(sunDir,right);
  const origin = new THREE.Vector3();
  const update = (x, z, time) => {
    if(winterLight!==winter.value){
      winterLight=winter.value;
      sun.color.setHex(winterLight?0xfff6ee:0xfff2df);
      sun.intensity=winterLight?2.05:2.55;
      hemisphere.groundColor.setHex(winterLight?0xe7ebf4:0xf4e7d4);
      hemisphere.intensity=winterLight?2.04:1.93;
    }
    // Change the light's shadow slot too, so materials switch variants
    // when quality changes or a phone restores in Performance mode.
    sun.castShadow=renderer.shadowMap.enabled;
    sky.material.uniforms.time.value = time;
    origin.set(x,0,z);
    ground.position.set(Math.round(x / 60)*60, -.04, Math.round(z / 60)*60);
    ground.material.map.offset.set(ground.position.x / 12, -ground.position.z / 12);
    const side = origin.dot(right), rise = origin.dot(up);
    origin.addScaledVector(right, Math.round(side / step)*step - side);
    origin.addScaledVector(up, Math.round(rise / step)*step - rise);
    sun.target.position.copy(origin);
    sun.position.copy(origin).addScaledVector(sunDir, 178);
  };
  update(0,0,0);
  return update;
}
