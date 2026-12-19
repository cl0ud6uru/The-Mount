// Inferred frontages. Survey coordinates stay in metres, local +Z faces the street.
const trim=0xe7e4da, charcoal=0x292e30, leaves=78, concrete=62, steel=2;

// Additional estimates using the neighborhood views. [x, z, height, kind]
// follows trees.json. These positions avoid mapped paving and driveway cuts.
export const residentialTrees=[
  // Wilmington Drive
  [-1027.7,-155.5,9,0],[-1036.8,-173.5,13,0],[-1038.3,-177.2,3,2],
  [-1011.7,-175.6,5.5,0],[-1022.8,-194.2,4,2],[-1012.7,-209.1,9,0],
  [-996.5,-201.8,4.9,0],[-998.5,-225.7,10,0],[-975.8,-259,11.7,0],
  [-965.9,-277.8,4,2],[-944.9,-281.9,4.3,0],[-952.4,-297.6,12.9,0],
  [-938.78,-289.35,5.9,0],
  [-939,-317.2,9.7,0],[-918.9,-315.6,5.3,0],[-931.1,-332.1,2,2],
  // Sunnyside Drive
  [-198.4,832.7,10.4,0],[-191.3,811.3,9,0],[-171.3,820,2,2],
  [-169.6,798.9,4.5,0],[-135.1,798.9,8,0],[-119.6,769.4,10.7,0],
  [-106.5,782,4,1],[-91,772.9,6,0],[-86.7,752.1,11.6,0],
  [-71.3,761.5,1.95,2],[-64.3,757.5,6,0],[-62.4,736.4,5.8,0],
  [-39.9,743.8,9.5,0],[-29.3,717.8,6,0],[-25.8,715.8,2.5,2],
  [-1.9,702.9,10.8,0],[30.6,703.9,8,0],[41.5,678.1,11,0],
  [78.6,677.1,13,0],[88.4,651.4,6,0],[122.1,652.1,10.5,0],
  [141,640.9,2,2],[139.9,621.3,6,0],
  // Dover Court and the field past the hoop
  [-830.6,-265.6,8,0],[-831.7,-289.5,11,0],[-858.6,-289.4,8.7,0],
  [-860.5,-314,7.5,0],[-873.9,-325.3,5.5,0],[-967.7,-379,2.8,2],
  [-961.2,-369.6,5.2,0],[-955.9,-374.3,3.5,2],[-953.6,-389.4,2.1,2],
  [-982.5,-389,6.5,0],[-983.2,-370,8,0],[-942.5,-393.1,6.4,0],
  // Woodpointe Court
  [-700.3,748.7,6.9,1],[-668.7,765.8,6,1],[-681,775.6,2,2],
  [-667.1,795.1,4.8,1],[-635.88,803.63,5,0],[-630.1,847,5.1,1]
];

// Approximate driveway centres relative to each house's survey origin. The
// outer pavement mask is too coarse to show the straight edges and aprons.
// Positive offsets are to the right when looking at the house from the road.
const aprons=new Map([
  // Wilmington Drive
  [-1047.75,7],[-1024.61,-8.8],[-1014.18,7],[-1002.94,6],[-997.03,7],
  [-987.84,5],[-979.11,-7.6],[-964.15,9],[-941.98,-8.8],[-919.46,8.9],[-908.01,7],
  // Sunnyside Drive
  [-128.05,8.2],[-108.24,6.5],[-97.12,8],[-74.37,11],[-38.3,10],
  [-16.83,-7.6],[3.66,7],[8.41,6.5],[35.46,-6.6],[82.21,-4.8],
  [109.98,8],[117.54,8],[135.08,7],[165.76,-8],
  // Dover Court
  [-923.41,9],[-907.37,9],[-891.59,9],[-879.02,4.6],[-875.28,7],
  [-849.26,6.8],[-843.66,8.7],[-827.62,7.2],[-808.53,-7]
]);

export function ranchStyle(b,index,rand) {
  if(!index || b.name || b.w<9 || b.d<6.5 || b.height>6.4)return;
  const road=index.nearest(b.x,b.z,true);
  if(road.r.type!=='residential' || road.d>34 || road.d<b.d*.5+5)return;
  const name=road.r.name;
  const snapp=name==='Snapp Street';
  const wood=b.w>26 && Math.hypot(b.x+677,b.z-836)<140;
  const local=wood || snapp || ['Sunnyside Drive','Dover Court','Wilmington Drive'].includes(name);
  // Elsewhere reserve this treatment for the low, broad, single-storey stock.
  if(!local && !(b.height<4.9 && b.w>=12 && b.w>b.d*1.16 && b.w<23))return;
  const brick=wood || snapp || rand()<(local?.87:.67);
  const wall=Math.min(3.22,Math.max(2.88,(b.height||4.45)*.65));
  const rise=wood?2.85:Math.min(2.17,Math.max(1.36,(b.height||4.45)-wall));
  return {
    skin:brick?(rand()<.5?8:24):(rand()<.6?16:32),
    gable:snapp || (!wood && rand()<(local?.2:.35)),
    wall,rise,wood,local,snapp,street:name,drive:local?aprons.get(b.x):undefined
  };
}

// Low boxwoods clipped flat at the bottom. Reuse the existing leaf atlas
// and the near-building batch rather than allocating objects per plant.
function shrub(m,x,z,r,h) {
  const p=(i,t,y)=>[x+r*t*Math.sin(i*Math.PI/3),y*h,z+.43*t*Math.cos(i*Math.PI/3)];
  for(let i=0;i<6;i++) {
    m.face(p(i,.74,.01),p(i+1,.74,.01),p(i+1,1,.6),p(i,1,.6),leaves,0xcecfb7);
    m.face(p(i,1,.6),p(i+1,1,.6),p(i+1,.64,.94),p(i,.64,.94),leaves);
    m.face(p(i,.64,.94),p(i+1,.64,.94),[x,h,z],null,leaves);
  }
}

function wheelieBin(m,x,z,paint) {
  m.box(x,.055,z,.54,.88,.62,paint);
  m.box(x,.91,z,.62,.085,.72,charcoal);
  m.box(x,.97,z,.51,.05,.54,paint);
  m.box(x,.9,z-.384,.43,.047,.055,charcoal);
  m.box(x,.69,z+.313,.19,.066,.013,0xb8b6a4);
  for(const s of [-1,1]) {
    m.box(x+s*.18,.19,z+.309,.023,.6,.026,paint);
    m.box(x+s*.27,-.03,z-.23,.065,.2,.2,0x1b1e20);
  }
}

function addDrive(m,{b,ranch,rand},index) {
  const x=ranch.drive, c=Math.cos(b.angle), s=Math.sin(b.angle);
  const point=z=>[b.x+x*c+z*s,b.z-x*s+z*c];
  const start=b.d/2;
  const [u,v]=point(start);
  const road=index.nearest(u,v,true);
  const direction=((road.x-u)*s+(road.z-v)*c)/road.d;
  if(direction<.85)return;
  const end=start+(road.d-road.r.width*.5)/direction+.45;
  if(end-start<5 || end-start>24)return;
  for(let z=start+1.82;z<end;z+=1.35)if(index.hit(...point(z),1.6))return;
  m.place(b);
  const r=1.7+rand()*.31;
  const color=rand()<.5?0xdecebd:0xd0c9bc;
  function slab(a,d,w,W,tint) {
    m.face([x-w,-.013,a],[x-W,-.013,d],[x+W,-.013,d],[x+w,-.013,a],concrete,tint);
  }
  const n=Math.max(2,Math.round((end-start)/3.4));
  for(let i=0;i<n;i++) {
    const a=start+(end-start)*i/n,d=start+(end-start)*(i+1)/n;
    slab(a,d-.025,r,i===n-1?r+.36:r,color);
    if(i<n-1)slab(d-.025,d,r,r,0xa29d93);
  }
  if(rand()<.6) {
    const side=Math.sign(x);
    wheelieBin(m,x+side*(r-.33),end-1.5-rand()*.64,rand()<.5?0x394239:0x293633);
  }
}

// Near details on the same bays as the residential wall tiles. The tall
// storm doors and divided picture windows follow the Snapp, Sunnyside and
// Wilmington views. Use a separate stable choice so gardens and drives
// still consume exactly the same sequence of random numbers.
function ranchFront(m,{b,ranch,doorX,door,entrance,width,base,wall,ring}) {
  const bay=width/entrance,h=wall-base;
  if(bay<2.55)return;
  const style=Math.abs(Math.round(b.x*100)+Math.round(b.z*100)*7);
  const pane=(x,y,z,w,height,tile,color)=>m.face(
    [x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+height,z],[x-w/2,y+height,z],tile,color);
  const garage=u=>ring.length===4 && ranch.drive!==undefined && Math.abs(u-ranch.drive)<1.65;
  const sunny=ranch.street==='Sunnyside Drive',wilmington=ranch.street==='Wilmington Drive';
  // Mount the light over the small fixture already painted on the entry.
  const light=doorX-bay*.277,low=base+.565*h;
  m.box(light,low,.065,bay*.061,.108*h,.15,charcoal,0,0,true);
  pane(light,low+.05,.148,bay*.046,.065*h,0,0xf0ddae);
  if(ranch.wood || ranch.snapp || sunny || style%3===0){
    const w=.336*bay,top=Math.min(2.49,base+.77*h);
    m.box(doorX,.309,.03,w,top-.309,.082,trim);
    pane(doorX,.58,.079,w-.124,top-.66,81);
    if(ranch.wood){
      for(const s of [-1,1])pane(doorX+s*w*.14,.58,.089,.028,top-.66,0,trim);
      for(const Y of [.93,1.65,2])pane(doorX,Y,.096,w-.124,.028,0,trim);
    }
    pane(doorX,1.28,.091,w-.08,.054,0,trim);
    pane(doorX+w*.5-.058,1.19,.095,.09,.035,0,0x8a704a);
  }
  // Pale shutters on Sunnyside, dark green ones on Wilmington. Skip
  // the narrower window pattern used on white clapboard houses.
  if((sunny || wilmington) && ranch.skin!==16){
    for(let i=0;i<entrance;i++){
      const u=bay*(i+.5)-width/2;
      if(i===door || i===door+1 || garage(u))continue;
      for(const s of [-1,1])
        m.box(u+s*bay*.265,base+.297*h,.023,.119*bay,.52*h,.06,sunny?0xffffff:0x405349,5);
      m.box(u,base+h*.274,.049,bay*.43,.061,.132,trim);
    }
  }
  // Local picture windows occupy the bay to the right of the door.
  // A second Woodpointe entrance or garage takes priority over glazing.
  const j=door+1,x=doorX+bay;
  if(j>=entrance || (ranch.wood && (j===1 || j===entrance-2)) || garage(x))return;
  const y=base+h*.289,H=h*.535,w=bay*.75;
  m.box(x,y,.036,w,H,.09,trim);
  m.box(x,y-.046,.079,w+.098,.064,.188,style%3?trim:0xb9a994,0,0,true);
  // Paired sashes or a fixed center light flanked by two narrow sashes.
  const paired=!ranch.wood && !sunny && style%2===0;
  const outer=w*.5-.072,inner=paired?.032:w*.266;
  if(!paired)pane(x,y+.066,.091,2*inner-.136,H-.132,81);
  for(const s of [-1,1]){
    const u=x+s*(outer+inner)/2;
    pane(u,y+.066,.091,outer-inner,H-.132,81);
    if(style%5<2)pane(u,y+H*.5,.101,outer-inner,H*.5-.066,5,0xd8d2bc);
    pane(u,y+H*.5-.027,.11,outer-inner+.04,.054,0,trim);
  }
}

export function frontGarden(m,o,porchSpan,index) {
  const {frame,doorX,width,ranch,rand}=o;
  m.place(frame);
  ranchFront(m,o);
  if(ranch.local || rand()<.64)for(const side of [-1,1]) {
    const space=width/2-doorX*side-porchSpan/2;
    if(space<1.65 || Math.sign(ranch.drive)===side)continue;
    const w=Math.min(space-.28,2.3+rand()*2.4);
    const x=side*(width*.5-w*.5-.14);
    m.box(x,-.035,.69,w,.085,1.4,0x654936);
    const count=Math.ceil(w/1.42);
    for(let k=0;k<count;k++) {
      shrub(m,x+w*((k+.5)/count-.5),.67,w/count*.51,.56+rand()*.52);
    }
  }
  if(ranch.drive!==undefined)addDrive(m,o,index);
}

// The houses opposite the library have different frontages. The corner
// footprint turns toward West Street, with its narrow end toward Snapp.
export function snappModel(b) {
  if(Math.abs(b.x-207.85)<.1 && Math.abs(b.z-40.74)<.1)return cape;
  if(Math.abs(b.x-221.46)<.1 && Math.abs(b.z-34.72)<.1)return garage;
  if(Math.abs(b.x-235.94)<.1 && Math.abs(b.z-54.39)<.1)return corner;
}
function sash(m,x,y,z,w,h,picture=false) {
  const pane=(a,b,c,d)=>m.face([a,c,z+.08],[b,c,z+.08],[b,d,z+.08],[a,d,z+.08],71);
  m.box(x,y,z,w,h,.135,trim);
  if(picture) {
    pane(x-w*.25,x+w*.25,y+.08,y+h-.08);
    for(const s of [-1,1]) {
      const u=x+w*.37*s;
      pane(u-w*.09,u+w*.09,y+.08,y+h-.08);
      m.box(u,y+h*.5,z+.091,w*.19,.044,.035,trim);
    }
  } else {
    pane(x-w*.5+.08,x+w*.5-.08,y+.08,y+h-.08);
    m.box(x,y+h*.5,z+.091,w-.09,.046,.035,trim);
  }
}

function entrance(m,x,z,span=2.04) {
  m.box(x,.31,z,1.29,2.31,.12,trim);
  m.box(x,.31,z+.065,1.05,2.21,.05,0x47312a);
  m.box(x,.98,z+.104,.8,1.32,.035,0x293238);
  m.box(x+.41,1.23,z+.144,.052,.09,.054,0xc2a66d);
  m.box(x,-.04,z+.69,span,.35,1.48,0xb3aa9b);
  m.box(x,-.04,z+1.61,2.09,.18,.38,0xc4baab);
}

// Keep the brick courses close to the scale of the standard house bays.
function brickWalls(m,x,w,d,top) {
  m.box(x,-.05,0,w,.35,d,0x92897b);
  for(const s of [-1,1]) {
    const run=(a,b,len)=>{
      const n=Math.ceil(len/3.25);
      for(let j=0;j<n;j++){
        const p=(i,y)=>[x+a(i/n),y,b(i/n)];
        m.face(p(j,.3),p(j+1,.3),p(j+1,top),p(j,top),8);
      }
    };
    run(t=>s*w*(t-.5),()=>s*d/2,w);
    run(()=>s*w/2,t=>s*d*(.5-t),d);
  }
}

function cape(m,b,roof) {
  m.place(b);
  const z=b.d/2,slate=0x545861;
  const cut=2.68,w=b.w-cut,x=-cut/2;
  brickWalls(m,x,w,b.d,3.09);
  roof(m,x,0,w,b.d,3.09,2.7,slate,1,true,8);
  entrance(m,-1.44,z);
  sash(m,1.7,1.01,z,3.24,1.32,true);
  sash(m,-4.64,1.01,z,2.03,1.32,true);
  // White clapboard dormers, capped brick flue and lower side porch.
  for(const u of [-4.57,1.5]){
    m.box(u,3.93,2.29,1.77,1.26,2.16,0xffffff,16);
    sash(m,u,4.01,3.37,.98,1.14);
    roof(m,u,2.29,1.77,2.16,5.19,.44,slate,1,true,16);
  }
  m.box(3.42,3.07,1.34,.89,3.12,.78,0xffffff,24);
  m.box(3.42,6.18,1.34,.98,.15,.9,0x5c5047);
  m.box(5.45,-.05,0,cut,.36,b.d,0xa99e8d);
  roof(m,5.45,0,cut-.1,b.d-.1,3.04,1.66,slate,1,true,16,true);
  for(const v of [-4.7,0,4.7])m.box(6.57,.31,v,.155,2.59,.155,trim);
  m.box(5.58,-.04,z+.18,1.82,.19,.4,0xb5a997);
  m.box(4.14,.31,1.15,.1,2.21,1.18,trim);
  m.box(4.2,.31,1.15,.055,2.14,1,0x47312a);
  // Dark slatted chair and a planter under the side roof.
  for(const dx of [-.3,.3])for(const dz of [-.25,.25])
    m.box(4.95+dx,.31,3.91+dz,.046,.46,.046,charcoal);
  m.box(4.95,.75,3.91,.68,.057,.58,0x70402c);
  for(let i=0;i<5;i++)m.box(4.65+i*.15,.79,3.65,.072,.64,.057,charcoal);
  m.box(4.95,1.39,3.65,.68,.089,.084,charcoal);
  m.box(6.14,.31,4.15,.4,.37,.4,0xae6c46);
  m.box(6.14,.68,4.15,.52,.3,.51,0xffffff,leaves,79);
  // Worn asphalt gives way to a short concrete apron next to the curb.
  m.box(9.88,-.04,3.7,4.06,.028,20.45,0x757477,0,concrete);
  m.box(9.88,-.04,15.36,4.11,.03,3.01,0xdecfbf,0,concrete);
}

function garage(m,b,roof) {
  m.place(b);
  m.box(0,-.04,0,b.w,2.96,b.d,0xffffff,16);
  m.box(0,-.04,b.d/2,5.45,2.44,.15,0xe0dfdc,58);
  for(let i=-2;i<=2;i++)m.box(i,1.88,b.d/2+.088,.78,.28,.03,0x53575b);
  roof(m,0,0,b.w,b.d,2.92,1.41,0x76797b,1,true,16);
}

function corner(m,b,roof) {
  // The long side has two pairs of sash windows. Keep both ends on the
  // measured rectangle, with the small portico under the Snapp gable.
  const f={x:b.x,z:b.z,angle:b.angle-Math.PI/2},z=b.w/2;
  m.place(f);
  brickWalls(m,0,b.d,b.w,3.06);
  roof(m,0,0,b.d,b.w,3.06,1.93,0x7e8181,1,true,8);
  for(const x of [-3.05,3.05]) {
    sash(m,x,.98,z,1.12,1.46);
    for(const s of [-1,1])m.box(x+s*.765,.98,z+.018,.34,1.46,.11,0xf2efdf,5);
    shrub(m,x,z+.76,.77,.94);
  }
  entrance(m,0,z,3.18);
  for(const s of [-1,1]){
    m.box(s*1.41,.31,z+1.29,.135,2.55,.135,trim);
    m.box(s*1.41,.31,z+1.29,.265,.29,.265,trim);
    m.box(s*1.41,2.55,z+1.29,.24,.14,.24,trim);
  }
  roof(m,0,z-.15,3.13,3.36,2.86,.94,0x707577,1,true,16);
  for(const s of [-1,1]){
    m.place({...f,angle:f.angle+s*Math.PI/2});
    for(const x of [-5.18,-1.65,1.65,5.18])sash(m,x,1.02,b.d/2,1.04,1.4);
  }
}

// The small building to the left of the end of Dover Court is an
// outbuilding. Face its short, gambrel end back up the street.
export const isDoverShed=b=>Math.hypot(b.x+962.37,b.z+360.26)<.25;
export function doverShed(m,b) {
  m.place({x:b.x,z:b.z,angle:b.angle-Math.PI/2});
  const w=b.d/2,d=b.w/2,y=2.24,slate=0x747d8b;
  m.box(0,-.05,0,w*2,y+.05,d*2,slate,63);
  const profile=[[-w-.08,y],[-w*.72,y+1.31],[0,y+1.78],[w*.72,y+1.31],[w+.08,y]];
  for(let i=1;i<profile.length;i++) {
    const [x,h]=profile[i-1],[X,H]=profile[i],z=d+.12;
    m.face([x,h+.1,z],[X,H+.1,z],[X,H+.1,-z],[x,h+.1,-z],steel,0x555b66);
    m.face([x,h,z],[X,H,z],[X,H+.1,z],[x,h+.1,z],0,trim);
    m.face([0,y,d],[X,H,d],[x,h,d],null,63,slate);
    m.face([0,y,-d],[x,h,-d],[X,H,-d],null,63,slate);
  }
  m.box(0,y+.45,d+.035,.84,.75,.08,trim);
  m.box(0,y+.51,d+.086,.72,.63,.05,0x8d8d8c,5);
  m.box(0,0,d+.04,3.55,2.21,.11,trim);
  for(const s of [-1,1]){
    m.box(s*w,0,d,.13,y,.12,trim);
    m.box(s*.867,.075,d+.09,1.62,2.01,.055,0xa7abb0,63);
    for(const sign of [-1,1]){
      const a=s*.867-sign*.77,c=s*.867+sign*.77,z=d+.123;
      m.face([a-.06,.075,z],[a+.06,.075,z],[c+.06,2.09,z],[c-.06,2.09,z],0,trim);
    }
  }
}

// The street ends squarely at a portable hoop. Align the backboard with
// the last road segment and keep its weighted base off the asphalt.
export function doverYard(m) {
  m.place({x:-939.92,z:-369.94,angle:.86654});
  m.box(0,-.04,-1.25,.78,.21,1.33,charcoal);
  m.box(0,.12,-.81,.105,3.42,.105,charcoal);
  m.box(0,3.02,-.6,1.71,1.09,.09,charcoal);
  m.box(0,3.085,-.545,1.57,.96,.03,0xa1b0b7);
  for(const s of [-1,1])m.box(s*.28,3.15,-.525,.038,.42,.035,trim);
  for(const y of [3.12,3.55])m.box(0,y,-.525,.59,.035,.035,trim);
  m.box(0,3.04,-.41,.17,.075,.26,0xab4626);
  const rim=(i,y,r)=>[Math.sin(i*Math.PI/8)*r,y,-.11+Math.cos(i*Math.PI/8)*r];
  for(let i=0;i<16;i++) {
    m.face(rim(i,3.04,.235),rim(i+1,3.04,.235),rim(i+1,3.08,.235),rim(i,3.08,.235),0,0xc95624);
    m.face(rim(i,3.08,.235),rim(i+1,3.08,.235),rim(i+1,3.08,.208),rim(i,3.08,.208),0,0xc95624);
    m.face(rim(i,2.71,.14),rim(i+.22,2.71,.14),rim(i+.22,3.04,.22),rim(i,3.04,.22),0,trim);
  }
  // A low wire fence separates the shed from the shoulder.
  const wire=0x827e73;
  for(let z=-21;z<=12;z+=3)m.box(-8.5,-.04,z,.065,1.32,.065,wire);
  for(const y of [.06,1.19])m.box(-8.5,y,-4.5,.035,.035,33,wire);
  for(let z=-21;z<11;z+=.33)for(const s of [-1,1]){
    const a=z+.5+s*.5,b=z+.5-s*.5;
    m.face([-8.5,.06,a],[-8.5,1.21,b],[-8.5,1.21,b+.014],[-8.5,.06,a+.014],0,wire);
  }
  // A paired black mailbox stand on the opposite verge.
  for(const z of [9.61,9.86])m.box(4.55,-.04,z,.057,1.13,.057,charcoal);
  m.box(4.53,1.07,9.735,.6,.19,.42,charcoal);
  m.box(4.53,1.26,9.735,.6,.055,.33,0x424347);
  m.box(4.47,1.105,9.95,.32,.065,.024,trim);
  wheelieBin(m,4.33,13.5,0x2b3830);
}
