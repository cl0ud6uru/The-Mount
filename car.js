// The Vale GT. All coordinates are in metres, origin between the axles at ground level.
import * as THREE from 'three';

const axle = 1.433, wheelR = .365;
const X = [1,0,0], Y = [0,1,0], Z = [0,0,1], NZ = [0,0,-1];
const paint = -1, shade = -2, glass = 0x112133, trim = 0x11151a, black = 0x060709;
const chrome = 0xbac4ce, alloy = 0x525961, ruby = 0x97091b;
const lerp = (a,b,t) => a + (b-a)*t;
const between = (p,q,t) => p.map((v,i) => lerp(v,q[i],t));
const sub = (a,b) => a.map((n,i)=>n-b[i]);
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = ([a,b,c],[d,e,f]) => [b*f-c*e,c*d-a*f,a*e-b*d];
const unit = a => a.map(v=>v/(Math.sqrt(dot(a,a))||1));

// Batch the shell, trim and interior of each wheel in a single draw per moving part.
export function vehicleBatch() {
  const xyz=[], normals=[], colors=[], finish=[], col = new THREE.Color();
  function tri(a,b,c,m,d,n0,n1,n2) {
    const face = unit(cross(sub(b,a),sub(c,a)));
    if (!dot(face,face)) return;
    const rev = dot(face,d)<0;
    const r = m === glass ? .83 : m < 0 ? .33 : m===chrome ? .46 : m===trim ? .12 : .04;
    col.setHex(m===paint?0xffffff:m===shade?0xb3b3b3:m);
    function put(p,n) {
      xyz.push(...p);
      n = n || face;
      normals.push(...(dot(n,d)<0?n.map(v=>-v):n));
      colors.push(col.r,col.g,col.b);
      finish.push(m<0?1:0,r);
    }
    put(a,n0); put(rev?c:b,rev?n2:n1); put(rev?b:c,rev?n1:n2);
  }
  function panel(a,b,c,e,m,d) { tri(a,b,c,m,d);tri(c,e,a,m,d); }
  function box(x,y,z,w,h,l,m) {
    const p=(a,b,c)=>[x+a*w/2,y+b*h/2,z+c*l/2];
    for (const s of [-1,1]) {
      panel(p(s,-1,-1),p(s,-1,1),p(s,1,1),p(s,1,-1),m,[s,0,0]);
      panel(p(-1,s,-1),p(-1,s,1),p(1,s,1),p(1,s,-1),m,[0,s,0]);
      panel(p(-1,-1,s),p(-1,1,s),p(1,1,s),p(1,-1,s),m,[0,0,s]);
    }
  }
  // Rows follow a contour. Smooth along its length, retain crisp creases across sections.
  function strip(rows,materials,d) {
    for(let j=0;j<rows[0].length-1;j++) {
      const ns=rows.map((row,i)=>{
        const prev=rows[Math.max(0,i-1)],next=rows[Math.min(i+1,rows.length-1)];
        const tangent=sub(between(next[j],next[j+1],.5),between(prev[j],prev[j+1],.5));
        return unit(cross(tangent,sub(row[j+1],row[j])));
      });
      for(let i=1;i<rows.length;i++) {
        const a=rows[i-1][j],b=rows[i-1][j+1],c=rows[i][j+1],e=rows[i][j];
        const m=materials[j],u=ns[i-1],v=ns[i];
        tri(a,b,c,m,d,u,u,v);tri(c,e,a,m,d,v,v,u);
      }
    }
  }
  function geometry() {
    const g=new THREE.BufferGeometry();
    for(const [name,array,size] of [['position',xyz,3],['normal',normals,3],['color',colors,3],['finish',finish,2]]) {
      g.setAttribute(name,new THREE.Float32BufferAttribute(array,size));
    }
    g.computeBoundingSphere();
    return g;
  }
  return {tri,panel,box,strip,geometry};
}

// Longitudinal stations [z, half-width, deck, shoulder]. The shoulders rise over each arch.
const stations=[
  [-2.32,.913,.759,.714],[-2.18,.943,.797,.775],[-1.95,.973,.831,.84],
  [-1.67,.991,.856,.88],[-1.43,.992,.874,.898],[-1.10,.972,.896,.888],
  [-.85,.958,.906,.876],[-.38,.949,.913,.867],[.33,.947,.913,.871],
  [.82,.963,.921,.897],[1.2,.985,.932,.931],[1.43,.994,.942,.954],
  [1.75,.99,.947,.953],[2.1,.966,.943,.931],[2.32,.912,.914,.89]
];
function station(z) {
  for(let i=1;i<stations.length;i++){
    if(stations[i][0]>=z) {
      const a=stations[i-1],b=stations[i];
      return between(a,b,(z-a[0])/(b[0]-a[0]));
    }
  }
  return stations.at(-1);
}

function shell(b,front,rear) {
  const zs = new Set(stations.map(p=>p[0]));
  for (const center of [-axle,axle]) {
    for(let i=0;i<=14;i++) zs.add(center+.416*Math.cos(Math.PI*i/14));
    zs.add(center-.43);zs.add(center+.43);
  }
  const path=Array.from(zs).sort((a,b)=>a-b);
  for(const s of [-1,1]){
    const side=[s,0,0],up=[s,.65,0];
    const deck=[],flank=[],lip=[],well=[];
    for (const z of path) {
      const [,w,h,k]=station(z);
      const dz=Math.abs(Math.abs(z)-axle);
      const arch = dz<=.41601 ? wheelR+Math.sqrt(Math.max(0,.416**2-dz**2)) : .19;
      const bulge=Math.max(0,1-Math.abs(dz-.3)/.36);
      const p=(x,y)=>[s*x,y,z];
      deck.push([p(0,h),p(w*.455,h-.006),p(w*.59,h-.031),p(w*.79,(h+k)*.5+.009),
        p(w*.888,k+.027),p(w*.968,k+.003),p(w,k-.046)]);
      const upper=k-.046, bot=arch, inset=.041*(1-bulge);
      flank.push([p(w,upper),p(w-.016,lerp(upper,bot,.19)),p(w-.03,lerp(upper,bot,.62)),
        p(w-inset-.009,bot+.026),p(w-inset,bot)]);
      lip.push([p(w-inset,bot),p(w-inset-.034,bot-.01)]);
      well.push([p(w-inset-.034,bot-.01),p(.66,bot-.018),p(.66,.16)]);
    }
    b.strip(deck,[paint,paint,paint,paint,paint,paint],up);
    b.strip(flank,[paint,paint,paint,paint],side);
    b.strip(lip,[shade],side);
    b.strip(well,[black,black],[s,-1,0]);
    b.box(s*.9,.173,0,.13,.056,2.01,trim);
    b.box(s*.955,.202,.005,.023,.026,1.928,shade);
    // Shallow door shut lines and flush pull handles.
    for(const [z,slope] of [[-.783,.056],[.777,-.071]]){
      const line = [];
      for(const [f,offset] of [[0,-.009],[.19,-.016],[.62,-.03],[.94,-.044]]) {
        const a=z+slope*f,[,w,,k]=station(a),y=lerp(k-.041,.19,f),x=s*(w+offset+.006);
        line.push([[x,y,a],[x,y,a+.006]]);
      }
      b.strip(line,[trim],side);
    }
    b.box(s*.948,.765,.563,.021,.04,.194,trim);
    b.box(s*.963,.769,.569,.019,.021,.148,alloy);
    // Two inset dark bonnet vents with transverse vanes.
    const vent = (x,z,offset=0) => [s*x,station(z)[2]-.011*x+.003+offset,z];
    b.panel(vent(.227,-1.71),vent(.367,-1.695),vent(.388,-1.264),vent(.251,-1.289),trim,Y);
    for (let i=0;i<5;i++){
      const z=-1.667+.075*i,l=.238+.004*i;
      b.panel(vent(l,z,.002),vent(l+.126,z,.002),vent(l+.126,z+.018,.011),vent(l,z+.018,.011),alloy,Y);
    }
    // Marker lamps and fender vents.
    b.box(s*.956,.613,-2.068,.016,.037,.124,0xff8917);
    b.box(s*.948,.704,2.081,.016,.045,.118,ruby);
    b.box(s*.94,.551,-.912,.015,.213,.095,trim);
    for(let i=0;i<3;i++)b.box(s*.953,.485+.065*i,-.912,.015,.012,.091,alloy);
    // Mirrors on swept black stalks, painted top and silvered face.
    b.box(s*.876,.931,-.565,.211,.041,.075,trim);
    const pod=[[.937,.049],[.992,.069],[1.116,.055],[1.15,.033]].map(([x,r])=>[
      [s*x,.979-r,-.504],[s*x,.979+r*.58,-.492],[s*x,.979+r,-.536],
      [s*x,.981+r*.54,-.647],[s*x,.979-r*.78,-.656],[s*x,.979-r,-.504]
    ]);
    for (const [j,m,d] of [[0,alloy,Z],[1,paint,Y],[2,paint,Y],[3,paint,NZ],[4,trim,[0,-1,0]]])
      b.strip(pod.map(r=>[r[j],r[j+1]]),[m],d);
    for (const end of [0,3]){
      const r=pod[end],dir=[end?s:-s,0,0];
      b.panel(r[0],r[1],r[2],r[3],paint,dir);b.tri(r[0],r[3],r[4],trim,dir);
    }
  }
  b.box(0,.181,0,1.327,.061,4.60,black);
  cabin(b,rear);
  fascia(b,front,rear);
}

function cabin(b,rear) {
  // z, centre height, canopy half-width, drop at glass edge, sill half-width, sill height
  const greenhouse=[
    [-.987,.907,.79,.012,.836,.889],[-.86,.977,.776,.041,.84,.891],
    [-.3,1.295,.67,.057,.848,.887],[-.177,1.338,.657,.06,.848,.887],
    [.05,1.358,.649,.056,.845,.889],[.412,1.357,.648,.055,.844,.897],
    [.563,1.339,.65,.054,.842,.904],[.708,1.312,.645,.048,.848,.91],
    [1.137,1.169,.656,.038,.846,.93],[1.575,.984,.678,.015,.83,.942],
    [1.661,.94,.697,.012,.816,.94]
  ];
  for(const s of [-1,1]){
    const side=[s,0,0],ribs=[],windows=[];
    for(const [z,h,w,drop,x,sill] of greenhouse){
      const p=(a,y)=>[s*a,y,z],edge=p(w,h-drop),base=p(x,sill);
      ribs.push([p(0,h),p(w*.52,h-drop*.16),p(w*.83,h-drop*.48),edge,p(w+.022,h-drop-.009)]);
      const upper=p(w+.022,h-drop-.009);
      windows.push([upper,between(upper,base,.104),between(upper,base,.914),base,
        p(x+.037,sill-.009),p(x+.052,sill-.057)]);
    }
    // Smooth the windshield and sloping rear glass continuously over the crown.
    const surface=ribs.map((rib,i)=>rib.slice(0,4).map((point,j)=>{
      const forward=sub(ribs[Math.min(i+1,ribs.length-1)][j],ribs[Math.max(i-1,0)][j]);
      const across=j===0?X:sub(rib[Math.min(3,j+1)],rib[j-1]);
      return unit(cross(forward,across));
    }));
    for (let i=1;i<ribs.length;i++){
      const glaze= i<=3 || (i>=7 && i<=9);
      const m=glaze?glass:paint;
      const a=ribs[i-1], c=ribs[i], n=surface[i-1], k=surface[i];
      for(let j=0;j<3;j++){
        b.tri(a[j],a[j+1],c[j+1],m,Y,n[j],n[j+1],k[j+1]);
        b.tri(a[j],c[j+1],c[j],m,Y,n[j],k[j+1],k[j]);
      }
      b.panel(a[3],a[4],c[4],c[3],glaze?trim:paint,Y);
      const window= i>=2 && i<=8;
      b.strip(windows.slice(i-1,i+1),window?[trim,glass,trim,alloy,paint]:[paint,paint,paint,paint,paint],side);
    }
    function pillar(i,t1,t2,m) {
      const a=windows[i],c=windows[i+1],p=between(a[0],c[0],t1),q=between(a[3],c[3],t2);
      const width=m===trim ? .053:.087;
      const n=([x,y,z],step)=>[x+s*.009,y+.003,z+step];
      b.panel(n(p,0),n(q,0),n(q,width),n(p,width),m,side);
    }
    pillar(1,.835,.00,paint);
    pillar(5,.18,.56,trim);
    pillar(7,.48,.82,paint);
    // Wide C-pillar closes the rear quarter light.
    for(const i of [7,8]) {
      const slice=windows[i], next=windows[i+1];
      const p=i===7?between(slice[0],next[0],.51):slice[0];
      const q=i===7?between(slice[3],next[3],.85):slice[3];
      const out=([x,y,z])=>[x+s*.011,y+.005,z];
      b.panel(out(p),out(q),out(next[3]),out(next[0]),paint,side);
    }
  }
  // High-mounted centre stop lamp.
  rear.box(0,1.03,1.487,.449,.018,.028,0xffffff);
  b.box(0,1.015,1.49,.493,.014,.047,black);
  for (const s of [-1,1]) b.tri([s*.025,1.34,.346],[s*.025,1.329,.59],[0,1.439,.526],paint,[s,0,0]);
  b.tri([-.025,1.329,.59],[.025,1.329,.59],[0,1.439,.526],trim,Z);
  b.tri([-.025,1.34,.346],[.025,1.34,.346],[0,1.439,.526],paint,NZ);
}

function fascia(b,front,rear) {
  for(const s of [-1,1]){
    for(const f of [-1,1]){
      const z=2.32*f,[,w,h,k]=station(z),d=[0,0,f];
      const cap=[[0,h],[.455*w,h-.006],[.59*w,h-.031],[.79*w,(h+k)*.5+.009],[.888*w,k+.027],
        [.968*w,k+.003],[w,k-.046],[w-.016,k-.115],[w-.03,.399],[w-.05,.216],[w-.041,.19],[0,.19]];
      for (let i=1;i<cap.length;i++){
        const p=([x,y])=>[s*x,y,z];
        b.tri([0,(h+.19)/2,z],p(cap[i-1]),p(cap[i]),paint,d);
      }
    }
    // A black rear lamp surround, inset light blades, centre badge and ducktail.
    const tail=(points,m,dist=0,builder=b)=>{
      const p=([x,y])=>[x*s,y,2.329+dist];
      builder.panel(...points.map(p),m,Z);
    };
    tail([[0,.864],[.886,.831],[.822,.644],[0,.666]],trim);
    tail([[0,.851],[.866,.822],[.806,.659],[0,.679]],black,.003);
    tail([[.117,.816],[.855,.81],[.793,.685],[.148,.705]],ruby,.006);
    tail([[.158,.792],[.824,.787],[.79,.706],[.179,.727]],black,.007);
    tail([[.119,.814],[.858,.81],[.848,.788],[.13,.794]],0xffffff,.009,rear);
    tail([[.137,.728],[.782,.707],[.798,.682],[.148,.705]],0xbb7777,.009,rear);
    tail([[.856,.81],[.794,.683],[.758,.685],[.815,.808]],0xffffff,.01,rear);
    for (let i=0;i<3;i++){
      const x=.59+.069*i;
      tail([[x,.72],[x+.05,.778],[x+.084,.778],[x+.034,.718]],0xff7777,.009,rear);
    }
    tail([[.211,.755],[.373,.75],[.368,.736],[.219,.741]],alloy,.009);
    tail([[0,.708],[.085,.794],[.043,.788],[0,.751]],chrome,.014);
    const wing = [[0,.954],[.51,.951],[.736,.95],[.876,.932]].map(([x,y])=>
      [[s*x,y-.017,2.146],[s*x,y+.037,2.345],[s*x,y-.002,2.359],[s*x,y-.061,2.225]]);
    b.strip(wing.map(a=>a.slice(0,2)),[trim],Y);
    b.strip(wing.map(a=>a.slice(1,3)),[trim],Z);
    b.strip(wing.map(a=>a.slice(2)),[black],[0,-1,0]);
    b.panel(...wing[3],trim,[s,0,0]);
    // Lower bumper, vertical diffuser blades, polished outlet collars.
    tail([[0,.332],[.855,.394],[.835,.192],[0,.169]],trim,.002);
    tail([[.384,.321],[.844,.381],[.823,.216],[.47,.211]],black,.005);
    tail([[.548,.427],[.807,.456],[.788,.419],[.601,.394]],ruby,.005);
    for(const x of [.124,.263,.394])b.box(s*x,.211,2.34,.019,.112,.099,black);
    for(const x of [.58,.738]){
      for(let i=0;i<18;i++){
        const pt=(r,d,j)=>[s*x+r*Math.cos(j*Math.PI/9),.281+r*.82*Math.sin(j*Math.PI/9),d];
        b.panel(pt(.076,2.319,i),pt(.076,2.39,i),pt(.076,2.39,i+1),pt(.076,2.319,i+1),alloy,
          [Math.cos(i*Math.PI/9),Math.sin(i*Math.PI/9),0]);
        b.panel(pt(.076,2.39,i),pt(.065,2.39,i),pt(.065,2.39,i+1),pt(.076,2.39,i+1),chrome,Z);
        b.tri(pt(0,2.371,i),pt(.065,2.39,i),pt(.065,2.39,i+1),black,Z);
      }
    }
    const nose=(points,m,dist=0,builder=b)=>{
      const p=([x,y])=>[x*s,y,-2.326-dist];
      builder.panel(...points.map(p),m,NZ);
    };
    nose([[0,.684],[.873,.664],[.82,.515],[0,.472]],trim);
    nose([[.32,.663],[.856,.649],[.795,.543],[.43,.556]],black,.003);
    nose([[.311,.669],[.857,.654],[.836,.632],[.355,.641]],0xffffff,.006,front);
    nose([[.793,.635],[.836,.639],[.779,.552],[.755,.556]],0xffffff,.006,front);
    for(const x of [.55,.667])nose([[x,.62],[x+.078,.616],[x+.064,.571],[x-.024,.574]],0xeddcc4,.006,front);
    nose([[0,.606],[.087,.659],[.037,.659],[0,.635]],chrome,.009);
    nose([[0,.445],[.489,.461],[.584,.237],[0,.235]],black);
    nose([[.551,.467],[.818,.479],[.818,.246],[.658,.242]],trim);
    for (let i=0;i<4;i++){
      const y=.274+i*.042;
      nose([[0,y],[.542-.017*i,y],[.538-.017*i,y+.009],[0,y+.009]],alloy,.008);
      nose([[.665,y],[.798,y],[.798,y+.016],[.665,y+.016]],black,.008);
    }
  }
  b.box(0,.188,-2.306,1.811,.054,.153,trim);
  b.box(0,.489,2.331,.429,.216,.035,trim);
  b.box(0,.49,2.35,.39,.195,.014,black);
}

function wheel() {
  const b=vehicleBatch();
  const pt=(degrees,r,x)=>[x,r*Math.cos(degrees),r*Math.sin(degrees)];
  // Axial profile of tread, sidewall, rim and brake rotor.
  const profile=[[-.128,0],[-.128,.329],[-.106,.357],[-.079,wheelR],[.079,wheelR],
    [.107,.356],[.129,.329],[.131,.282],[.126,.275],[.126,.265],[.094,.257],[.084,.246],[.084,0]];
  const mats=[black,trim,trim,0x15181b,0x18191b,0x202224,0x1d2023,black,chrome,alloy,black,0x424851];
  for(let i=0;i<28;i++){
    const a=i*Math.PI/14,c=(i+1)*Math.PI/14;
    for(let j=1;j<profile.length;j++) {
      const [x,r]=profile[j-1],[u,t]=profile[j];
      const d=[r-t,(u-x)*Math.cos(a),(u-x)*Math.sin(a)];
      b.panel(pt(a,r,x),pt(c,r,x),pt(c,t,u),pt(a,t,u),mats[j-1],d);
    }
  }
  // Split-spoke gunmetal rims, machined edges and five lugs.
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5;
    for(const s of [-1,1]){
      const p=pt(a,.051,.137),q=pt(a+.41*s,.055,.137),u=pt(a+.338*s,.268,.124),v=pt(a+.185*s,.268,.124);
      b.panel(p,q,u,v,0x393e46,X);
      b.panel(p,between(p,q,.23),between(v,u,.23),v,chrome,X);
    }
    const [x,y,z]=pt(a,.048,.137);
    b.box(x,y,z,.011,.015,.015,chrome);
  }
  for(let i=0;i<15;i++) {
    const a=i*Math.PI/7.5,c=(i+1)*Math.PI/7.5;
    b.tri(pt(a,.062,.138),pt(c,.062,.138),[.138,0,0],alloy,X);
    b.tri(pt(a,.034,.14),pt(c,.034,.14),[.14,0,0],trim,X);
  }
  return b.geometry();
}

// A sky reflection follows the camera angle without a cube capture for each car.
function bodyMaterial(color){
  const m = new THREE.MeshPhongMaterial({vertexColors:true,shininess:58,specular:0x50565f});
  m.userData.paint=new THREE.Color(color);
  m.onBeforeCompile = shader=>{
    shader.uniforms.carTint={value:m.userData.paint};
    shader.vertexShader='attribute vec2 finish; varying vec2 vFinish;\n'+shader.vertexShader.replace(
      '#include <color_vertex>', '#include <color_vertex>\nvFinish = finish;');
    shader.fragmentShader='uniform vec3 carTint; varying vec2 vFinish;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(1.), carTint, vFinish.x);')
      .replace('#include <opaque_fragment>',`
        vec3 eye = normalize(vViewPosition);
        vec3 bounce = inverseTransformDirection(reflect(-eye,normal),viewMatrix);
        float edge = 1.-max(0.,dot(normal,eye));
        float tree = .074 + .032*sin(71.*bounce.x+16.*bounce.z) + .025*sin(19.*bounce.x+43.*bounce.z);
        vec3 sky = mix(vec3(.95,.79,.62),vec3(.04,.15,.36),sqrt(clamp(bounce.y,0.,1.)));
        vec3 horizon = mix(vec3(.052,.07,.047),sky,smoothstep(tree-.035,tree+.035,bounce.y));
        vec3 sceneLight = mix(vec3(.085,.080,.075),horizon,smoothstep(-.18,-.02,bounce.y));
        outgoingLight += sceneLight * vFinish.y * (.22 + .58*edge*edge);
        #include <opaque_fragment>`);
  };
  return m;
}

function makePlate(){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=256;
  const c=canvas.getContext('2d'),gradient=c.createLinearGradient(0,0,0,256);
  gradient.addColorStop(0,'#6dc7ee');gradient.addColorStop(.48,'#fcfaf2');gradient.addColorStop(1,'#e3f1f7');
  c.fillStyle=gradient;c.fillRect(0,0,512,256);
  c.strokeStyle='#34608a';c.lineWidth=6;c.strokeRect(6,6,500,244);
  c.fillStyle='#0a365d';c.textAlign='center';c.font='italic bold 52px serif';c.fillText('Kentucky',256,55);
  c.font='bold 130px sans-serif';c.fillText('MW 401',256,187,462);
  c.font='bold 37px sans-serif';c.fillText('B U L L I T T',256,235);
  for(const x of [54,458]){c.beginPath();c.arc(x,34,10,0,Math.PI*2);c.fill();}
  const map = new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return new THREE.MeshBasicMaterial({map});
}

let shared;
function parts(){
  if(shared) return shared;
  const body=vehicleBatch(),front=vehicleBatch(),rear=vehicleBatch();
  shell(body,front,rear);
  shared={
    body:body.geometry(),front:front.geometry(),rear:rear.geometry(),wheel:wheel(),
    metal:new THREE.MeshPhongMaterial({vertexColors:true,specular:0x373b42,shininess:30}),
    plate:new THREE.PlaneGeometry(.362,.181),print:typeof document==='undefined'?new THREE.MeshBasicMaterial():makePlate()
  };
  return shared;
}

export function createCar(color=0xf84216){
  const p=parts(),car=new THREE.Group(),wheels=[];
  car.name='Vale GT';
  function add(name,geometry,material,x=0,y=0,z=0){
    const mesh=new THREE.Mesh(geometry,material);
    mesh.name=name;mesh.position.set(x,y,z);mesh.receiveShadow=true;
    car.add(mesh);return mesh;
  }
  add('Coachwork',p.body,bodyMaterial(color)).castShadow=true;
  const brakeLights=new THREE.MeshPhongMaterial({color:0xff2530,emissive:0xfa060f,emissiveIntensity:.55,vertexColors:true});
  const headLights=new THREE.MeshPhongMaterial({color:0xfff8ec,emissive:0xfff7e6,emissiveIntensity:1.4,vertexColors:true});
  add('Taillights',p.rear,brakeLights);
  add('Headlights',p.front,headLights);
  add('Bullitt County',p.plate,p.print,0,.49,2.36);
  for(const z of [-axle,axle])for(const s of [-1,1]){
    const tire=add('Wheel',p.wheel,p.metal,s*.852,wheelR,z);
    tire.scale.x=s;tire.castShadow=true;wheels.push(tire);
  }
  Object.assign(car.userData,{wheels,brakeLights,headLights});
  return car;
}
