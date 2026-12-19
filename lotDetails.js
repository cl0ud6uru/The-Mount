import * as T from 'three';

// Measurements from KyFromAbove Phase 3 at 8 survey pixels per meter.
// The stalls in parking.json are painted separately in streets.js.
export function addLotDetails(scene) {
  const pos=[], colors=[], indices=[];
  const yellow=new T.Color(0xe3c27a), white=new T.Color(0xf1ede2);
  const curb=new T.Color(0xbcb6a7), side=new T.Color(0x877d71);
  const mark=-.012;
  const survey=(x,z)=>[x/8-25,z/8-25];
  function face(a,b,c,d,y,col) {
    const i=pos.length/3;
    for (const [x,z] of [a,b,c,d]) {
      pos.push(x,y,z);
      colors.push(col.r,col.g,col.b);
    }
    indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  function frame(a,b) {
    const dx=b[0]-a[0], dz=b[1]-a[1], length=Math.hypot(dx,dz);
    const x=dx/length,z=dz/length;
    const p=(u,v)=>[a[0]+u*x-v*z,a[1]+u*z+v*x];
    const stripe=(u0,u1,v0,v1,material,width=.095)=>{
      face(p(u0,v0-width/2),p(u1,v1-width/2),p(u1,v1+width/2),p(u0,v0+width/2),mark,material);
    };
    return {p,stripe,length};
  }
  function divider(x,z,X,Z) {
    const {p,stripe,length}=frame(survey(x,z),survey(X,Z));
    stripe(0,length,0,0,yellow);
    // Narrow keep-clear bars terminate the central aisle at the west end.
    for(const u of [0,-1.16]){
      face(p(u-.05,-5.2),p(u+.05,-5.2),p(u+.05,5.2),p(u-.05,5.2),mark,yellow);
    }
    for(const v of [-5.2,5.2]) stripe(-1.21,0,v,v,yellow);
    for(let v=-5.2;v<4.65;v+=.75) stripe(-1.16,0,v,v+.56,yellow);
  }
  divider(944,417,1180,527);
  divider(874,556,1090,658);
  divider(803,696,1001,791);
  function hatch(x,z,X,Z,w,col) {
    const {stripe,length}=frame(survey(x,z),survey(X,Z));
    for(const v of [-w/2,w/2])stripe(0,length,v,v,col);
    for(let u=0;u<length-.72;u+=.79)stripe(u,u+.72,-w/2,w/2,col);
  }
  hatch(765,474,748,512,1.75,yellow);
  hatch(451,609,491,626,1.75,yellow);
  hatch(1111,1239,1094,1279,1.45,white);
  hatch(1079,1227,1062,1266,1.5,white);
  hatch(1448,1435,1484,1450,1.6,white);
  hatch(387,1235,366,1268,1.5,white);
  // Rounded divider islands and the curb between the market and the lot.
  function edging(line) {
    for(let i=1;i<line.length;i++){
      const {p,length}=frame(survey(...line[i-1]),survey(...line[i]));
      const a=p(-.025,-.095),b=p(length+.025,-.095),c=p(length+.025,.095),d=p(-.025,.095);
      face(a,b,c,d,.072,curb);
      for(const [l,r] of [[a,b],[c,d]]) {
        const k=pos.length/3;
        pos.push(l[0],-.042,l[1],r[0],-.042,r[1],r[0],.072,r[1],l[0],.072,l[1]);
        for(let j=0;j<4;j++)colors.push(side.r,side.g,side.b);
        indices.push(k,k+1,k+2,k,k+2,k+3);
      }
    }
  }
  edging([[683,856],[684,835],[706,795],[716,787],[730,788],[742,795],[751,807],[750,819],[739,840],[747,850],[1059,999]]);
  edging([[607,805],[613,788],[621,781],[629,779],[637,783],[642,791],[642,798],[633,820]]);
  edging([[411,725],[425,682],[433,671],[444,670],[453,677],[456,687],[444,716],[604,790]]);
  edging([[1041,937],[1034,834],[1086,753]]);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const detail=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
  detail.name='Downtown parking stripes and concrete islands';
  detail.receiveShadow=true;
  scene.add(detail);
}
