// The two sides of North Bardstown between Fairlane and Meadowview.
// Coordinates are local to the individual surveyed footprints.
import * as THREE from 'three';
import {courtFrame as court} from './sissys.js';
import {sculpture,picnic} from './sissyPatio.js';
import {surface} from './pavement.js';
import {rectangle,shedRoof,hip} from './business/kit.js';
import {bay as overheadDoor,serviceDoor,shedWing} from './business/bardstown/architecture.js';
import {finish} from './business/village/finishes.js';
import {pizza,pizzaShelter,studio,smallOffice,taxOffice} from './business/bardstown/meadowviewLots.js';
import {laundryFrame as laundry,laundryWalls as outline} from './business/bardstown/fairlaneLot.js';

const half=Math.PI/2, ink=0x29292b, cream=0xf2eee3, white=0xf7f6f1;
const shingle=1, sheet=2, siding=16, stucco=62, brick=67, pane=81;

function shift(b,x,z,turn=0){
  const c=Math.cos(b.angle),s=Math.sin(b.angle);
  return {x:b.x+c*x+s*z,z:b.z-s*x+c*z,angle:b.angle+turn};
}

function panel(m,x,y,z,w,h,tile,color=0xffffff){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],tile,color);
}

function windowBay(m,x,y,z,w,h,n=1,trim=cream,sash=false){
  m.box(x,y,z+.04,w,h,.102,trim);
  for(let i=0;i<n;i++)panel(m,x+((i+.5)/n-.5)*w,y+.066,z+.099,w/n-.104,h-.131,pane);
  if(sash)m.box(x,y+h*.5,z+.105,w-.076,.05,.038,trim);
  m.box(x,y-.042,z+.056,w+.052,.061,.164,trim);
}

// Sloped roofs have their own underside, return, fascia and gutter.
function roof(m,x,z,w,d,h,rise,color,trim,wall){
  const l=x-w/2,r=x+w/2,f=z+d/2,k=z-d/2;
  const a=[l,h,f],b=[r,h,f],c=[r,h,k],e=[l,h,k];
  const peak=[x,h+rise,f],back=[x,h+rise,k];
  m.face(a,b,peak,null,siding,wall);
  m.face(c,e,back,null,siding,wall);
  m.face(e,c,b,a,0,trim);
  const up=([x,y,z])=>[x,y+.154,z];
  for(const [A,B,C,D] of [[a,peak,back,e],[peak,b,c,back]]){
    m.face(up(A),up(B),up(C),up(D),shingle,color);
    m.face(A,B,up(B),up(A),0,trim);
    m.face(C,D,up(D),up(C),0,trim);
  }
  m.box(x,h+rise+.117,z,.151,.073,d+.07,color);
  for(const edge of [l,r])m.box(edge,h-.048,z,.16,.211,d+.04,trim);
}

function vent(m,x,y,z,size){
  m.box(x,y,z,size,.14,size,ink);
  m.box(x,y+.14,z,size*.93,size*.48,size*.94,0xa39b93,5,6);
}

const garage={x:-183.69,z:-293,angle:.35426};
const autoPole=shift(garage,-13.88,3.62);
const road={x:-234.96,z:-312.83,angle:-1.214};
const churchSign=shift(road,51.5,-9.7,-half);
const laundrySign=shift(laundry,33.995,32.13,-.052);
const studioSign=shift(studio,-6.44,17.2,-.52);
const yogaFlag=shift(road,-18.35,-9,-.84);
const bloomSign=shift(smallOffice,-5.685,19.178,-2.043);
const mailbox=shift(smallOffice,-5.762,21.251,-.481);
// The two signposts stand on the grass beside the tax office driveway.
const taxSign=shift(taxOffice,-5.56,16.51,-2.025);
const pickup=shift(court,47.69,2.98,-.24);

function service(m,b,near){
  const dark=0x393a3f, roofColor=0x4a4445;
  if(!near){
    // The right-hand pair of doors is about five metres closer to
    // Fairlane. The eave returns over two side windows at this corner.
    m.place(b);
    const red=0xa5463d;
    m.box(7.51,-.06,0,10.12,3.576,17.7,red,finish.siding);
    roof(m,7.51,0,10.76,18.39,3.516,1.687,roofColor,dark,red);
    m.box(-5.05,-.04,3.901,15.07,3.63,.071,red,finish.siding);
    for(const [x,z] of [[-7.301,3.958],[-3.155,3.958],[5.405,8.852],[9.544,8.852]]){
      overheadDoor(m,x,z,3.22,3.066,0x7b797b,0,dark);
      for(const dx of [-1.028,0,1.028])panel(m,x+dx,1.531,z+.135,.675,.226,0,0x292728);
    }
    windowBay(m,-11.729,1.06,3.96,.873,.91,1,dark,true);
    for(const x of [-10.373,1.42]){
      m.box(x,.018,3.962,1.02,2.33,.103,dark);
      panel(m,x,1.15,4.024,.78,1.08,pane);
    }
    m.box(-5.245,1.437,4.032,.841,.493,.09,cream);
    m.box(-5.25,1.615,4.089,.746,.094,.028,red);
    m.place(shift(b,0,0,-half));
    m.box(-1.19,-.06,5.06,10.12,3.65,15.06,red,finish.siding);
    m.box(-1.19,-.04,12.6,10.12,3.63,.076,red,finish.siding);
    roof(m,-1.19,4.22,10.89,17.44,3.59,1.81,roofColor,ink,0x48484c);
    windowBay(m,2.1,.96,12.65,1.47,1.17,1,0x4c382e);
    m.box(-4.69,3.68,2.18,1.12,.81,1.29,0x9d9b98);
    m.box(-4.69,4.49,2.18,.79,1.13,.87,0x9f9f9d);
    m.box(-4.69,5.59,2.18,1.02,.52,1.06,0x785749,5);
    m.box(-4.69,6.09,2.18,1.13,.093,1.12,0x5c4a43);
    m.box(-4.96,3.79,9.54,.16,1.61,.17,0x5e443c);
    m.box(-4.96,5.38,9.54,.25,.147,.26,0x777671);
    m.box(6.37,-.04,-2.43,4.98,3.34,.085,0xa3493e);
    for(const x of [4.95,7.22])windowBay(m,x,.92,-2.37,1.12,1.04,1,dark,true);
    m.place(autoPole);
    m.box(0,-.05,0,.151,6.89,.151,ink);
    m.box(0,6.38,0,1.92,1.91,.185,0xa9a9a6);
    m.box(0,6.98,0,1.94,.075,.21,0x888787);
    m.box(-.81,5.91,0,1.82,.091,.116,ink);
    for(const x of [-.38,-1.41])m.box(x,5.46,0,.041,.43,.056,ink);
    m.box(-.904,4.36,0,1.45,1.16,.15,0x5e5750);
    m.place(churchSign);
    m.box(0,-.03,0,.19,2.47,.19,ink);
    m.box(0,2.06,0,1.84,3.02,.194,ink);
    for(const s of [-1,1])m.box(0,3.62,s*.098,1.72,1.38,.039,white);
    return;
  }
  m.place(b);
  for(const x of [-11.86,-9.77,1.47])m.box(x,-.02,-6.31,.086,3.64,.088,0x7b7169);
  m.box(-8.52,1.21,-6.34,2.5,.069,.068,0x747270);
  m.box(-9.64,1.13,-6.4,.32,.42,.16,0x939598);
  m.place(shift(b,0,0,-half));
  m.box(-1.16,2.04,12.672,.041,3.39,.045,dark);
  m.box(-1.16,1.88,12.71,.213,.27,.117,0x827e77);
  const {rod,round}=sculpture(m,0,0);
  rod([-1.17,5.28,12.95],[-1.17,5.48,13.35],.035,.031,dark);
  round(-1.17,5.37,13.35,.158,.131,.158,cream);
  for(const x of [4.95,7.22])for(const t of [-1,1])m.box(x+t*.184,.94,-2.255,.028,1.01,.028,0x999284);
  for(const x of [-6.21,3.82])m.box(x,-.02,12.71,.105,3.62,.108,dark);
  // The fence turns twice around the shop yard. The gate leaves the
  // parking on Fairlane and the service door outside the enclosure.
  m.place(court);
  for(const [x,X] of [[42.16,44.92],[44.92,47.68],[47.68,50.44],[50.44,53.2]]){
    m.box(X,.022,12.48,.077,1.68,.077,0x96989b);
    m.box((x+X)/2,.091,12.48,X-x,1.47,.048,0xbec0c4,63);
  }
  for(let i=0;i<8;i++){
    const z=12.48-2.764*i;
    m.box(53.2,.021,z-2.764,.082,1.72,.082,0x96989b);
    m.box(53.2,.086,z-1.382,.055,1.474,2.712,0xc5c6c7,63);
  }
  for(const y of [.118,1.59]){
    m.box(47.68,y,12.48,11.047,.035,.065,0x989b9c);
    m.box(53.2,y,1.424,.062,.037,22.11,0x989b9c);
  }
  // Faded work pickup behind the fence, nose angled towards the shop.
  m.place(pickup);
  const paint=0xa33e33,rust=0x763b34,chrome=0xa8a29d;
  m.box(0,.308,0,1.897,.531,5.22,paint,0,0,true);
  m.box(0,.801,-1.87,1.906,.28,1.492,paint);
  m.box(0,.81,-.326,1.875,.414,1.69,rust);
  m.box(0,1.209,-.317,1.77,.693,1.54,ink);
  m.box(0,1.891,-.316,1.879,.09,1.669,paint);
  for(const s of [-1,1]){
    for(const z of [-1.071,.428])m.box(.875*s,1.209,z,.086,.703,.081,paint);
    m.box(.893*s,.791,1.552,.123,.447,2.108,paint);
    m.box(.723*s,.724,-2.637,.38,.247,.047,cream);
    m.box(.77*s,.684,2.641,.167,.371,.049,0xc83621);
    m.box(0,.398,2.66*s,1.963,.149,.154,chrome);
    for(const z of [-1.696,1.695]){
      const {rod}=sculpture(m,0,0);
      rod([.681*s,.389,z],[1.001*s,.389,z],.391,.391,0x191818,12);
      rod([1.001*s,.389,z],[1.023*s,.389,z],.218,.194,chrome,10);
    }
  }
  m.box(0,.746,-2.631,1.08,.279,.062,0x655e58,5);
  m.box(0,.81,2.557,1.831,.404,.137,paint);
}

export function sissyNeighborPaving(tile,quad){
  const pave=(b,points,color,y=-.012,finish=surface.old)=>{
    tile(b.x,b.z);
    const corners=points.map(([u,v])=>{const p=shift(b,u,v);return [p.x,p.z]});
    quad(...corners,y,color,finish);
  };
  const line=(b,x,z,X,Z,width=.088)=>{
    const n=width/(2*Math.hypot(x-X,z-Z)),u=n*(z-Z),v=n*(X-x);
    pave(b,[[x+u,z+v],[X+u,Z+v],[X-u,Z-v],[x-u,z-v]],0xf3eddf,.003,surface.paint);
  };
  pave(court,[[42.15,12.47],[53.25,12.47],[53.25,-9.72],[42.15,-9.49]],0x928a7d);
  pave(road,[[39.73,-10.43],[54.94,-10.43],[57.33,-47.54],[39.73,-47.54]],0x65635f,-.01);
  for(let i=0;i<10;i++)line(road,49.55,-16.39-i*2.99,54.61,-16.39-i*2.99);
  for(let i=0;i<5;i++)line(road,40.26+2.897*i,-10.47,40.26+2.897*i,-15.54);
  pave(studio,[[-6.56,10.66],[8.39,8.39],[7.66,25.43],[-6.56,23.09]],0x968a80);
  pave(studio,[[6.97,-14],[9.18,-14],[9.92,8.5],[6.97,9.25]],0x92847a,-.01);
  pave(laundry,[[-13.67,18.4],[22.47,18.4],[22.47,33.18],[-13.67,31.24]],0x85817b);
  pave(laundry,[[22.27,-1.56],[36.92,.45],[38.23,33.91],[22.47,33.18]],0x85817b,-.01);
  pave(laundry,[[-25.73,-1.42],[-11.12,-1.42],[-11.12,10.28],[-25.73,10.28]],0x6f6c68,-.008);
  for(let i=0;i<6;i++)line(laundry,-25.07+2.71*i,5.22,-25.07+2.71*i,10.02);
  line(laundry,22.87,19.17,33.995,32.13,.32);
  for(let i=0;i<8;i++)line(laundry,23.64,19.12-i*2.87,28.58,19.12-i*2.87);
  for(let i=0;i<10;i++)line(laundry,-5.36+i*2.94,19.93,-5.36+i*2.94,24.86);
  pave(smallOffice,[[-8.12,9.74],[13.4,9.74],[15.56,27.26],[-8.12,20.95]],0xc6bba6,-.012,surface.stone);
  pave(smallOffice,[[5.58,-11],[11.32,-11],[13.4,9.74],[5.58,9.74]],0xc6bba6,-.012,surface.stone);
  // The two business signs are separated by a strip of lawn at the shared drive.
  pave(smallOffice,[[-6.383,9.85],[-4.965,10.187],[-4.623,21.76],[-7.186,20.554]],0x778e48,-.003,surface.grass);
  pave(taxOffice,[[-4.84,6.61],[5.69,6.61],[6.46,21.98],[-4.352,18.57]],0x716e6a);
  pave(taxOffice,[[-4.352,18.524],[.67,19.72],[.67,25.63],[-4.81,22.31]],0x746f6d,-.01);
}

function rail(m,x,z,length,slats,parallel=false,color=0x958372){
  const plank=(u,y,w,h,depth)=>parallel?m.box(x,y,z+u,depth,h,w,color):m.box(x+u,y,z,w,h,depth,color);
  for(const y of [.19,1.1])plank(0,y,length,.075,.115);
  for(let i=0;i<=slats;i++) {
    const post=i===0||i===slats||i%11===0;
    plank(length*(i/slats-.5),post?.02:.24,post?.11:.043,post?1.21:.88,post?.108:.045);
  }
}

const porchPosts=[5.49,8.62,12.14],pizzaTables=[-3.11,-.41];
// The tall burgundy panel faces the parking lot, perpendicular to the
// street-end gable. The picnic shelter has its own survey orientation.
const lotSign=shift(pizza,5.125,-1.58,half);
const shelterPosts=[-3.974,-.334,3.306],shelterTables=[-2.254,1.536];

// Map and collisions use the recessed walls, leaving the porches open.
export function addMeadowviewColliders(b,polygon){
  if(studio.at(b)){
    polygon(b.p);
    polygon(rectangle(studio,-.751,9.086,1.321,.271));
    polygon(rectangle(studio,2,8.004,1.361,.565));
    for(const s of [-1,1])polygon(rectangle(studio,3.422+s*.642,-5.897,.082,2.147));
    for(const z of [-1.92,2.83])polygon(rectangle(studio,-6.233,z,.742,.754));
    for(const x of [-.021,2.458,2.69,4.589]){
      const start=x<0?9.117:7.424;
      polygon(rectangle(studio,x,(10.431+start)/2,.072,10.431-start));
    }
    for(const x of [-1.08,2.458])polygon(rectangle(studio,x,9.01,.25,.25));
    return true;
  }
  if(smallOffice.at(b)){
    polygon(b.p);
    polygon(rectangle(bloomSign,0,0,2.356,.539));
    polygon(rectangle(mailbox,0,0,.332,.571));
    polygon(rectangle(smallOffice,-2.711,.813,.814,.811));
    for(const s of [-1,1]){
      polygon(rectangle(smallOffice,1.61+s*2.461,9.683,2.7,.184));
      polygon(rectangle(smallOffice,1.61+s*1.14,10.36,.081,1.312));
    }
    return true;
  }
  if(pizzaShelter.at(b)){
    b=pizzaShelter;
    polygon(rectangle(b,-4.731,-.334,.132,7.456));
    for(const z of shelterPosts)polygon(rectangle(b,4.018,z,.163,.163));
    for(const z of shelterTables)polygon(rectangle(b,2.493,z,1.88,1.553));
    polygon(rectangle(b,2.433,-3.974,3.17,.115));
    polygon(rectangle(b,-3.222,-6.759,3.031,5.104));
    return true;
  }
  if(!pizza.at(b))return false;
  polygon(b.p);
  polygon(rectangle(lotSign,-1.725,0,2.262,.514));
  for(const z of porchPosts)polygon(rectangle(pizza,4.75,z,.137,.137));
  for(const x of pizzaTables)polygon(rectangle(pizza,x,13.89,1.88,1.406));
  return true;
}

// The ridge is over the red dining room. The lower, longer pitch continues
// across the recessed entrance to the timber beam at the edge of the patio.
function pizzaRoof(m,color,red){
  const profile=[[-5.177,3.207],[-1.61,4.321],[1.813,3.237],[5.217,2.361]];
  const point=(i,z,dy=0)=>[profile[i][0],profile[i][1]+dy,z];
  for(let i=0;i<3;i++){
    for(let j=0;j<6;j++){
      const a=12.651-j*4.217,b=a-4.217;
      m.face(point(i,a),point(i+1,a),point(i+1,b),point(i,b),finish.shingle,color);
    }
    const a=12.651,b=-a,t=-.145;
    m.face(point(i,b,t),point(i+1,b,t),point(i+1,a,t),point(i,a,t),0,cream);
    m.face(point(i,a,t),point(i+1,a,t),point(i+1,a),point(i,a),0,white);
    m.face(point(i+1,b,t),point(i,b,t),point(i,b),point(i+1,b),0,white);
  }
  for(const i of [0,3]){
    const v=i?12.651:-12.651;
    m.face(point(i,v,-.145),point(i,-v,-.145),point(i,-v),point(i,v),0,white);
  }
  for(const s of [-1,1]){
    const z=s>0?12.461:-12.394;
    const a=point(0,z,-.134),b=point(2,z,-.14);
    m.face(s>0?a:b,s>0?b:a,point(1,z,-.138),null,siding,s>0?red:cream);
    const t=s>0?5.073:-12.396;
    const wall=[[1.642,2.219,t],[4.88,2.219,t],[4.88,2.321,t],[1.642,3.167,t]];
    m.face(...(s>0?wall:wall.reverse()),siding,cream);
  }
  m.box(-1.61,4.294,0,.142,.061,25.351,color);
}

function pizzeria(m,b,near){
  b=pizza;
  m.place(b);
  const red=0xa54e50,brown=0x706763;
  if(!near){
    m.box(3.27,-.05,-3.66,3.22,2.388,17.46,0xfff5de,siding);
    m.box(-1.61,-.05,0,6.54,3.186,24.77,0xfff5de,siding);
    m.box(-1.61,.22,12.393,6.56,2.891,.109,red,siding);
    m.box(-1.61,-.05,0,6.65,.32,24.85,0x9e9184);
    pizzaRoof(m,brown,red);
    m.box(4.75,2.165,8.83,.17,.214,7.52,0x524137);
    for(const z of porchPosts)m.box(4.75,.03,z,.137,2.276,.137,0xb39d83);
    windowBay(m,-1.61,.821,12.46,5.83,2.064,4,white);
    windowBay(m,3.11,.09,5.081,2.24,2.19,2,ink);
    m.box(.08,-.043,13.94,9.92,.142,3.22,0x9a8976,0,72);
    m.box(3.29,-.046,8.83,3.36,.138,7.11,0xa49786);
    m.place(lotSign);
    m.box(-1.725,-.028,0,2.262,3.282,.514,0x74343b);
    m.box(0,3.107,0,5.878,2.768,.563,cream,0,0,true);
    panel(m,0,3.195,.295,5.73,2.592,0,0x812f39);
    m.place(shift(b,0,-12.39,Math.PI));
    for(const x of [-.727,2.749]){
      m.box(x,.041,.038,1.057,2.214,.097,cream);
      panel(m,x,.068,.098,.942,2.095,0,0x524d49);
    }
    m.place(shift(b,-4.88,0,-half));
    windowBay(m,10.94,.856,0,1.58,2.023,1,white);
    return;
  }
  rail(m,0,15.54,9.76,56);
  rail(m,-4.85,13.98,3.26,19,true);
  rail(m,4.86,14.09,2.96,17,true);
  for(const x of pizzaTables){
    for(const t of [-1,1]){
      m.box(x+t*.551,.09,13.89,.092,.74,.47,brown);
      m.box(x,.491,13.89+t*.559,1.88,.088,.288,brown);
    }
    m.box(x,.832,13.89,1.87,.106,.743,brown);
  }
  for(const z of [-9,-5.5,.81,6.77])m.box(-3.67,3.591,z,.16,.586,.17,0x918982);
  const {rod,round}=sculpture(m,0,0);
  for(const z of [-3.866,-2.179]){
    rod([-.474,3.861,z],[-.474,4.581,z],.271,.271,0x736865,8);
    rod([-.474,4.579,z],[-.474,4.82,z],.344,.505,0xa3a2a1,10);
    rod([-.474,4.819,z],[-.474,4.906,z],.508,.508,0xd6d6ce,10);
  }
  rod([-2.36,.02,20.27],[-2.36,1.12,20.27],.288,.39,ink,12);
  rod([-2.36,.94,20.27],[-2.36,1.01,20.27],.42,.42,0x121111,12);
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7;
    const at=(r,y)=>[-2.36+Math.cos(a)*r,y,20.27+Math.sin(a)*r];
    rod(at(.298,.132),at(.427,1),.023,.024,0x151417,4);
  }
  rod([.62,.012,20.88],[.75,1.1,20.88],.061,.058,brown,6);
  m.box(.75,1.09,20.88,.295,.248,.49,ink);
  m.box(.91,1.23,21.02,.039,.078,.16,red);
  rod([-6.67,-.02,16.28],[-6.67,5.38,16.28],.057,.042,ink);
  rod([-6.67,5.22,16.28],[-6.67,5.4,16.28],.07,.155,ink);
  round(-6.67,5.62,16.28,.21,.312,.21,cream,8,6);
  round(-6.67,5.93,16.28,.063,.094,.063,cream,6,3);
  m.place(shift(b,-4.88,0,-half));
  m.box(3.7,2.09,.22,.72,.73,.53,0xc5b9aa,5);
  for(const x of [-9.81,3.97,11.72])m.box(x,.31,.043,.052,2.89,.064,0x726458);
  m.box(-3.2,.307,.052,13.69,.044,.055,0x514f4a);
  m.box(-9.85,-.02,.46,1.18,.86,.9,0x534e49,5,6);
}

function pizzaAnnex(m,b,near){
  b=pizzaShelter;
  m.place(b);
  const red=0xb55642,timber=0x916c4b,trim=0x714633;
  if(!near){
    // Only the side beside the shared drive is screened. The exposed
    // beams and the red metal gable span an open concrete floor.
    m.box(-.356,-.058,-.334,8.91,.136,7.472,0xb2a698,66,66);
    m.box(-4.731,.062,-.334,.132,3.437,7.456,red,sheet);
    for(const z of shelterPosts){
      m.box(4.018,.061,z,.163,3.38,.163,timber);
      m.box(-.356,3.319,z,8.926,.171,.142,trim);
    }
    for(const x of [-4.731,4.018])m.box(x,3.313,-.334,.181,.218,7.843,timber);
    // Both slopes meet above the line of trusses along the long aisle.
    m.place(shift(b,-.356,-.334,half));
    shedRoof(m,-4.124,4.124,4.712,0,3.551,4.734,sheet,red,trim);
    shedRoof(m,-4.124,4.124,0,-4.712,4.734,3.551,sheet,red,trim);
    m.place(b);
    m.box(-.356,4.683,-.334,.139,.094,8.268,0xc6674a);
    // Short dark-roofed storage shed against the rear corner.
    m.box(-3.222,-.053,-6.759,3.031,2.219,5.104,0xa54033,siding);
    roof(m,-3.222,-6.759,3.303,5.351,2.155,.738,0x383538,white,0xa54033);
    m.place(shift(b,-1.7065,-6.759,half));
    m.box(.186,.055,.032,1.316,1.965,.078,cream);
    panel(m,.186,.102,.078,1.201,1.842,16,0xbdb8af);
    return;
  }
  rail(m,2.433,-3.974,3.17,17,false,timber);
  for(const z of shelterTables)picnic(m,2.493,z,false,.078);
  const {rod}=sculpture(m,0,0);
  for(const z of shelterPosts){
    for(const s of [-1,1])rod([-.356+s*4.365,3.442,z],[-.356,4.622,z],.085,.085,timber,4);
    m.box(-.356,3.473,z,.108,1.16,.108,timber);
    m.box(4.018,.083,z,.219,.167,.219,0x806452);
  }
}

// The surveyed corner building is aligned to Meadowview Drive. The entry
// porch and smaller projecting gable actually face North Bardstown Road.
function corner(m,b,near){
  const f=studio,slate=0x525865,cap=0x484952,cedar=0x9c6d4c;
  m.place(f);
  if(!near){
    // The main ridge is over the upstairs pair. A lower transverse gable
    // crosses it above the sign wall and ends over the three side windows.
    m.box(-.803,-.05,1.402,9.968,3.043,12.006,slate,siding);
    m.box(5.876,-.05,.8235,3.468,3.037,11.229,slate,siding);
    shedWing(m,[-1.69,-5.593,8.15,2.594],2.781,3.093,slate,cap,{skin:siding});
    roof(m,-1.153,1.465,9.769,12.43,2.958,3.334,cap,white,slate);
    m.place(shift(f,0,0,half));
    roof(m,-1.072,3.513,12.084,8.708,2.87,2.914,cap,white,slate);
    for(const x of [-5.09,-1.13,2.8])windowBay(m,x,.944,7.62,1.16,1.853,1,white,true);
    m.place(shift(f,-5.787,0,-half));
    for(const [x,w,n] of [[-5.91,.761,1],[-3.587,1.937,2],[-1.21,.916,1],[.702,1.541,2],[4.888,1.695,2]]){
      windowBay(m,x,1.084,0,w,1.513,n,white,true);
    }
    m.place(shift(f,0,0,Math.PI));
    windowBay(m,1.153,4.079,4.761,1.673,1.317,2,white,true);
    windowBay(m,-5.876,1.239,4.797,1.561,1.271,2,white,true);
    serviceDoor(m,-3.422,4.809,0xbab5a9,true,.636,2.171);
    serviceDoor(m,-.061,6.894,0x807264,false,.121,2.26);
    m.box(-3.422,-.04,5.312,1.344,.673,1.085,0x695648,72,72);
    for(let i=0;i<4;i++)m.box(-3.422,-.035,6.002+i*.291,1.337,.536-i*.127,.293,cedar);
    m.place(f);
    windowBay(m,-3.47,.998,7.41,3.164,1.856,2,white,true);
    windowBay(m,-1.153,4.149,7.696,1.976,1.436,2,white,true);
    windowBay(m,1.98,1.146,7.41,1.03,1.667,1,white,true);
    for(const x of [-.18,3.56]){
      m.box(x,.681,7.447,1.07,2.255,.14,x>0?white:0xa04c38);
      panel(m,x,1.239,7.528,.73,1.49,pane);
    }
    m.box(5.688,1.41,6.511,1.45,1.44,.134,white);
    m.box(1.58,-.04,8.31,5.93,.713,1.84,0x817366,72,72);
    roof(m,1.24,7.868,6.109,3.294,3.019,1.864,cap,white,slate);
    for(const x of [-1.08,2.458])m.box(x,.58,9.01,.25,2.461,.25,cedar);
    for(const [x,w,z] of [[1.21,2.51,9.38],[3.63,1.91,9.3]]){
      for(let i=0;i<4;i++)m.box(x,-.044,z+i*.302,w,.58-i*.131,.304,cedar,0,72);
      m.box(x,-.06,z+1.326,w+.16,.096,.68,0xc3b7a4);
    }
    m.box(-.76,.633,9.135,1.27,.788,.157,slate,80);
    m.box(-.76,1.414,9.135,1.39,.085,.201,cap);
    m.place(studioSign);
    for(const x of [-1.37,1.37])m.box(x,-.034,0,.152,3.66,.152,ink);
    m.box(0,2.12,0,2.7,1.48,.107,white);
    m.place(yogaFlag);
    m.box(.421,-.024,0,.049,3.93,.049,ink);
    m.place(road);
    m.box(-18.35,-.05,-30.35,.087,1.82,13.3,0x2d3132,63);
    m.box(-18.35,-.05,-20.205,.111,1.18,6.96,0x74675a,63);
    return;
  }
  const {rod,round}=sculpture(m,0,0);
  for(const [x,w,z,y,h] of [[-3.47,3.164,7.54,.998,1.856],[-1.153,1.976,7.825,4.149,1.436]]){
    for(let i=-2;i<=2;i++)m.box(x+i*w/6,y,z,.021,h,.024,cream);
    for(const i of [.25,.75])m.box(x,y+i*h,z,w,.023,.026,cream);
  }
  for(const x of [-.18,3.56]){
    round(x+.42,1.61,7.585,.06,.065,.06,ink,6,3);
    m.box(x+.651,2.49,7.549,.129,.29,.127,ink);
    m.box(x+.651,2.555,7.627,.087,.16,.065,cream);
  }
  for(const z of [-1.92,2.83])vent(m,-6.233,.012,z,.742);
  for(const s of [-1,1]){
    const x=3.422+s*.642;
    m.box(x,1.524,-5.326,.075,.079,1.075,cedar);
    rod([x,1.564,-5.863],[x,1.014,-6.999],.049,.049,cedar,4);
    for(let i=0;i<=8;i++)m.box(x,.595-Math.max(i-4,0)*.136,-4.816-i*.266,.067,.989,.076,cedar);
  }
  m.box(1.24,3.724,9.54,.63,.676,.051,0x343640,5);
  m.box(2,.93,8.03,1.31,.119,.56,cedar);
  m.box(2,1.04,7.87,1.33,.496,.141,0xcbbaa0);
  for(const s of [-1,1]){
    m.box(2+s*.58,.67,8.04,.07,.274,.38,ink);
    m.box(2+s*.34,1.04,8.026,.33,.31,.185,s>0?0xb34937:0x57867c);
  }
  for(const [x,z] of [[-.021,9.16],[2.458,9.16],[2.69,9.081],[4.589,9.081]]){
    if(x>.1){
      m.box(x,1.588,8.25,.054,.066,1.65,ink);
      for(let i=0;i<11;i++)m.box(x,.672,7.49+i*.147,.046,.923,.042,ink);
    }
    for(let i=0;i<=8;i++)m.box(x,.592-.071*i,z+i*.156,.046,.991,.041,ink);
    rod([x,1.592,z],[x,1.023,z+1.28],.04,.041,ink,6);
  }
  for(const [x,y,z] of [[2.88,.66,8.39],[3.94,.67,8.21],[4.23,.66,8.97],[-1.4,.055,9.79]]){
    rod([x,y,z],[x,y+.24,z],.136,.182,x>0?ink:cedar,7);
    round(x,y+.39,z,.219,.246,.221,0x516736,7,3);
    for(const t of [-1,1])round(x+t*.088,y+.504,z+.091,.082,.075,.079,t>0?0xe29d43:0xba3c39,6,3);
  }
  for(const x of [-5.715,4.116])m.box(x,-.01,7.431,.096,3.015,.09,white);
  m.box(7.548,-.01,6.46,.104,2.987,.092,white);
  m.box(1.65,4.808,-.61,.19,1.031,.194,0x9f9d94);
  m.box(5.67,.096,9.28,.806,1.13,.087,ink);
  for(const s of [-1,1])m.box(5.67+s*.357,.03,9.07,.073,1.11,.084,ink);
  m.place(studioSign);
  for(const x of [-1.03,-.36]){
    m.box(x,.018,.04,.34,.052,.33,0xc55632);
    const cone=sculpture(m,x,.04);
    cone.rod([0,.062,0],[0,.699,0],.16,.026,0xd6552c);
    cone.rod([0,.322,0],[0,.433,0],.109,.083,white);
  }
  m.place(road);
  for(let i=0;i<=7;i++)m.box(-18.35,-.033,-37+i*1.9,.129,1.887,.137,0x443b36);
  for(let i=0;i<=3;i++)m.box(-18.35,-.033,-23.69+i*2.32,.148,1.31,.152,0x605646);
  for(const y of [.2,.957])m.box(-18.35,y,-20.22,.153,.102,6.99,0x907b69);
}

// The tall cream fold runs only along the two shop fronts. Both open
// ends turn back to the low roof, including the break before the garage.
function laundryFascia(m){
  const tin=0xeee7d4,edge=0xd5ccb6;
  // The two corner sections use the same diagonal seam.
  const corner=(y,t)=>[23.16-t,y,19.36-t];
  const front=x=>(y,t)=>[x,y,19.36-t];
  const side=z=>(y,t)=>[23.16-t,y,z];
  const profile=[[2.77,2.32],[2.77,0],[2.87,0],[4.99,2.19],[4.99,2.32],[2.77,2.32]];
  function run(left,right,panels,start,end){
    for(let i=1;i<profile.length;i++){
      const a=left(...profile[i-1]),b=right(...profile[i-1]);
      const c=right(...profile[i]),d=left(...profile[i]);
      const at=(p,q,t)=>p.map((v,j)=>v+(q[j]-v)*t);
      const n=i===3?panels:1;
      for(let j=0;j<n;j++)
        m.face(at(a,b,j/n),at(a,b,(j+1)/n),at(d,c,(j+1)/n),at(d,c,j/n),i===3?sheet:0,i===3?tin:edge);
    }
    for(const [point,close] of [[left,start],[right,end]]){
      if(!close)continue;
      const [a,b,c,d,e]=profile.map(p=>point(...p));
      if(point===right){
        m.face(a,e,d,c,0,edge);
        m.face(a,c,b,null,0,edge);
      }else{
        m.face(a,b,c,null,0,edge);
        m.face(a,c,d,e,0,edge);
      }
    }
  }
  run(front(-25.42),front(-9.53),3,true,true);
  run(front(-6.36),corner,5,true,false);
  run(corner,side(-1.6),4,false,true);
}

function laundromat(m,b,near){
  const front=shift(b,22.32,0,half),stone=0xd4c7b0;
  m.place(b);
  if(!near){
    const cap=outline.map(([x,z])=>[x,Math.min(3.37,3.106+z*.031),z]);
    for(let i=0;i<cap.length;i++){
      const [x,y,z]=cap[i],[u,h,v]=cap[(i+1)%cap.length];
      const n=Math.ceil(Math.hypot(u-x,v-z)/2.88);
      const p=(t,base)=>[x+(u-x)*t,base?-.034:y+(h-y)*t,z+(v-z)*t];
      for(let j=0;j<n;j++)m.face(p(j/n,true),p((j+1)/n,true),p((j+1)/n),p(j/n),brick,white);
    }
    const rim=outline.map(([x,z])=>new THREE.Vector2(x,z));
    for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(rim,[]))
      m.face(cap[a],cap[c],cap[b],null,3,0xe6e4dc);
    m.box(-17.45,3.31,14.23,15.7,.234,7.99,0xbcb7b0,0,sheet);
    laundryFascia(m);
    m.box(-1.46,-.066,19.107,47.62,.163,1.31,stone);
    windowBay(m,0,.735,18.532,5.727,1.92,4,ink,true);
    windowBay(m,3.61,.089,18.532,1.39,2.61,1,ink);
    windowBay(m,5.72,.751,18.532,1.55,1.924,1,ink);
    m.box(2.83,3.53,19.24,5.1,1.07,.268,0x82807a);
    overheadDoor(m,-22.61,18.536,3.057,2.619,white);
    m.place(shift(b,0,10.27,Math.PI));
    for(const x of [14.65,19.96])windowBay(m,x,.098,.022,1.09,2.451,1,ink);
    m.place(front);
    m.box(-8.52,-.065,.646,19.99,.162,1.326,stone);
    for(const x of [-17.36,-10.67,-4.08]){
      windowBay(m,x,.088,.02,1.11,2.603,1,ink);
      windowBay(m,x+2.57,.768,.02,3.95,1.924,3,ink,true);
    }
    m.box(-12.44,3.38,.744,6.85,1.336,.301,0x82807a);
    m.place(laundrySign);
    m.box(0,-.014,0,.189,5.31,.17,0x514035);
    m.box(0,2.6,0,3.22,1.58,.284,ink);
    m.box(0,4.25,0,3.28,1.21,.259,0x897f6d);
    return;
  }
  vent(m,12.18,3.32,11.52,1.88);
  vent(m,1.67,3.297,9.85,.84);
  m.box(12.18,4.355,11.52,1.71,.416,1.73,0xb9b5ab,5,6);
  for(const [x,z] of [[-5.96,1.59],[-6.54,11.38],[7.15,14.52],[15.98,3.96]])
    m.box(x,3.08,z,.216,.731,.221,0x858584);
  for(const [wall,pipes,lamps,sign] of [[shift(b,0,18.52),[-20.19,-6.79,6.79,19.22],[-17,-11,-5,1,7,13,19],2.83],
      [front,[-11.79,-4.97],[-16.6,-10.17,-3.48],-12.44]]){
    m.place(wall);
    const {rod}=sculpture(m,0,0);
    for(const x of [sign-1.79,sign+1.79])m.box(x,4.221,-.021,.083,.084,1.42,ink);
    for(const x of pipes){
      m.box(x,.119,.11,.101,2.354,.11,cream);
      rod([x,2.435,.11],[x,2.774,.78],.066,.066,cream);
      rod([x,.192,.11],[x,.093,.32],.069,.061,cream);
    }
    for(const x of lamps){
      m.box(x,2.707,.657,.167,.096,.183,ink);
      m.box(x,2.645,.657,.128,.078,.134,0xffdf92);
    }
  }
  m.place(laundrySign);
  m.box(2.142,-.028,-.11,1.93,.508,.71,0xcfbda7,62);
  m.box(2.142,.482,-.11,1.707,.011,.53,0x735844);
}

// The number sits in the white pediment of the two-sided monument sign.
function bloomBoard(m){
  m.place(bloomSign);
  const stain=0x3c3031;
  m.box(0,-.023,0,2.356,.225,.539,stain);
  m.box(0,.184,0,2.108,.872,.352,stain);
  for(const s of [-1,1]){
    const z=s*.192;
    m.face([-s*1.113,1.01,z],[s*1.113,1.01,z],[0,1.42,z],null,0,white);
    const x=s*1.18;
    m.face([x,.98,-z],[x,.98,z],[0,1.403,z],[0,1.403,-z],0,white);
    m.face([x,1.069,z],[x,1.069,-z],[0,1.492,-z],[0,1.492,z],0,stain);
    m.face([x,.98,z],[x,1.069,z],[0,1.492,z],[0,1.403,z],0,stain);
    m.face([x,1.069,-z],[x,.98,-z],[0,1.403,-z],[0,1.492,-z],0,stain);
    m.face([x,.98,z],[x,.98,-z],[x,1.069,-z],[x,1.069,z],0,stain);
  }
  m.place(mailbox);
  m.box(0,.01,0,.101,.955,.105,0x807875);
  m.box(0,.925,.024,.332,.271,.571,0x8e8c89);
  m.box(0,1.177,.024,.262,.079,.56,0xa19f9a);
  m.box(.169,1.041,.145,.023,.107,.123,0x9e534a);
}

// A low hipped rear office and a shallow connecting roof sit behind the
// taller cross gable. The front roof runs out over the full porch.
function whiteOffice(m,b,top){
  bloomBoard(m);
  m.place(b);
  m.box(1.61,-.056,4.864,7.71,3.204,5.932,white,siding);
  m.box(-.011,-.043,-6.12,10.954,2.918,7.3,white,siding);
  hip(m,-.011,-6.12,11.329,7.634,2.962,1.246,top,finish.hip,white,finish.hipEnd);
  shedWing(m,[1.61,-.214,7.709,4.766],3.091,3.671,white,top,{skin:siding});
  m.box(1.61,-.06,-.958,7.791,.779,17.69,0xa6a39e,80);
  m.place(shift(b,0,0,half));
  roof(m,-5.552,1.61,8.984,8.273,2.992,2.196,top,white,white);
  m.place(b);
  m.box(2.911,4.967,5.218,.184,1.153,.194,0x7d776e);
  m.box(2.911,6.083,5.218,.257,.087,.246,0x686660);
  for(const side of [-1,1]){
    m.box(1.61+side*2.824,2.939,10.043,2.652,.155,.156,ink);
    m.box(1.61+side*3.849,.025,9.774,.103,3.016,.137,ink);
  }
  // A small arched entry breaks the long eave above the steps.
  roof(m,1.61,9.433,2.913,2.176,3.066,.801,top,white,white);
  for(let i=0;i<12;i++){
    const arc=(n,r=1.264)=>[1.61+r*Math.cos(n*Math.PI/12),2.127+.786*r*Math.sin(n*Math.PI/12),10.543];
    m.face(arc(i),arc(i,1.39),arc(i+1,1.39),arc(i+1),0,white);
    const [l,y]=arc(i+1),[r,v]=arc(i);
    m.face([l,y,10.53],[r,v,10.53],[r,3.166,10.53],[l,3.166,10.53],0,0x4d362a);
  }
}

function offices(m,b,near){
  const tax=taxOffice.at(b),clad=tax?0xb0b1aa:0xffffff,top=tax?0x565b5b:0x646265;
  b=tax?taxOffice:smallOffice;
  const cx=tax?0:1.61,z=tax?6.74:7.83,d=tax?1.51:1.95;
  m.place(b);
  if(!near){
    if(tax){
      m.box(0,-.06,0,9.22,3.161,13.48,clad,siding);
      roof(m,0,0,9.89,14.09,3.087,2.409,top,white,clad);
      m.box(-2.24,4.28,-1.01,.56,1.523,.56,0x654436);
      m.box(-2.24,5.767,-1.01,.67,.119,.69,ink);
      m.box(0,-.054,0,9.28,.821,13.53,0x8a8985,80);
      m.box(0,.733,6.791,9.181,.823,.099,0x9d866b,finish.brick);
      roof(m,0,7.48,2.85,2.12,2.977,.856,top,white,clad);
      m.place(taxSign);
      m.box(0,.426,0,2.397,.999,.107,white);
      for(const s of [-1,1])m.box(1.24*s,-.008,0,.092,1.52,.12,white);
      m.place(b);
    }else whiteOffice(m,b,top);
    m.box(cx,.674,z+.051,1.037,tax?2.273:2.259,.116,tax?0xbab8ae:0xc8bba4);
    if(tax)panel(m,cx,.813,z+.119,.808,1.979,finish.blinds,0xb8c8c1);
    else{
      panel(m,cx,2.166,z+.119,.778,.581,pane);
      m.box(cx,2.455,z+.134,.783,.036,.026,cream);
      for(const s of [-1,1])m.box(cx+s*.128,2.168,z+.135,.032,.581,.023,cream);
    }
    for(const side of [-1,1]){
      const x=cx+side*(tax?2.722:2.54);
      windowBay(m,x,tax?1.536:1.112,z,1.036,tax?1.326:1.708,1,white,true);
      for(const s of [-1,1])m.box(x+s*.685,tax?1.529:1.102,z+.071,.31,tax?1.342:1.736,.081,ink,5);
      m.box(cx+side*1.153,.674,z+d-.08,.146,tax?2.325:2.491,.146,tax?cream:ink);
    }
    m.box(cx,-.048,z+d*.5,tax?2.62:7.72,.715,d,tax?0x9d8a77:0x9e9991);
    for(let i=0;i<4;i++)m.box(cx,-.043,z+d+.148+i*.305,2.327,.577-i*.133,.311,tax?0x907258:0xaca291);
    for(const s of [-1,1]){
      m.place(shift(b,tax?s*4.61:cx+s*3.857,0,s*half));
      if(tax){
        for(const u of [-4.92,.166,4.49])windowBay(m,-u*s,1.371,0,.894,1.57,1,white,true);
      }else if(s<0){
        windowBay(m,2.621,1.273,0,.998,1.521,1,white,true);
        windowBay(m,6.224,1.046,0,1.198,1.841,1,white,true);
      }else{
        for(const u of [.926,5.106])windowBay(m,-u,1.36,0,.942,1.438,1,white,true);
      }
    }
    if(!tax){
      m.place(shift(b,-5.494,0,-half));
      windowBay(m,-4.13,1.21,0,.929,1.636,1,white,true);
    }
    return;
  }
  if(!tax){
    vent(m,-2.711,.02,.813,.814);
    m.place(shift(b,-2.245,0,-half));
    for(const u of [-1.363,1.568,3.841,6.253])m.box(u,.192,.068,.741,.37,.063,0x473f38,5);
    // Electrical service and basement grilles on the gable facing Lile.
    m.box(4.831,.081,.099,.072,3.946,.086,0x797675);
    m.box(4.831,1.48,.142,.318,.454,.219,0x8b8c86);
    m.box(4.831,1.634,.267,.192,.19,.059,0xc8c9c1);
    m.box(7.764,.019,.058,.103,3.066,.139,white);
    m.place(b);
  }
  const {rod}=sculpture(m,0,0),trim=tax?0x695441:ink;
  for(const s of [-1,1]){
    if(tax){
      m.box(s*1.174,1.565,7.551,.116,.084,1.512,trim);
      for(let i=0;i<8;i++)m.box(s*1.174,.645,6.941+i*.166,.057,.946,.071,trim);
    }else{
      m.box(cx+s*3.741,.652,z+d-.071,.164,2.373,.166,ink);
      for(let i=0;i<=16;i++)m.box(cx+s*(1.17+.159*i),.65,z+d-.097,.032,.956,.035,ink);
      m.box(cx+s*2.461,1.59,z+d-.097,2.68,.047,.053,ink);
    }
    if(!tax){
      m.box(cx+s*3.739,1.592,z+.967,.055,.059,1.824,ink);
      for(let i=0;i<10;i++)m.box(cx+s*3.739,.649,z+.14+i*.168,.034,.929,.039,ink);
    }
    const x=cx+s*1.14;
    for(let i=0;i<=7;i++)m.box(x,.611-i*.084,z+d+i*.17,.043,1.009,.044,trim);
    rod([x,1.607,z+d],[x,1.027,z+d+1.219],.042,.042,trim);
  }
  m.box(cx+.393,1.664,z+.126,.079,.119,.086,ink);
}

function identify(b){
  if(b.x===garage.x&&b.z===garage.z)return service;
  if(studio.at(b))return corner;
  if(pizza.at(b))return pizzeria;
  if(b.x===laundry.x&&b.z===laundry.z)return laundromat;
  if(smallOffice.at(b)||taxOffice.at(b))return offices;
  if(pizzaShelter.at(b))return pizzaAnnex;
}

export function buildSissyNeighbors(m,{b},layer){
  const draw=identify(b);
  if(!draw)return false;
  if(layer==='shell'||layer==='details')draw(m,b,layer==='details');
  return true;
}

export function addSissyNeighborColliders(add){
  const post=(b,x=0,z=0,r=.103)=>{
    const p=shift(b,x,z);add(p.x,p.z,r);
  };
  for(const b of [autoPole,churchSign,laundrySign])post(b);
  post(yogaFlag,.42);
  for(const x of [1.5,2.14,2.78])post(laundrySign,x,-.11,.35);
  for(let i=0;i<=18;i++)post(court,42.16+i*11.04/18,12.48);
  for(let i=1;i<=36;i++)post(court,53.2,12.48-i*22.112/36);
  for(const x of [-1.37,1.37])post(studioSign,x);
  for(let i=0;i<=34;i++)post(road,-18.35,-37+i*.596,.105);
  post(studio,5.67,9.27,.297);
  post(pizza,-2.36,20.27,.36);post(pizza,.62,20.88);post(pizza,-6.67,16.28);
  for(let i=0;i<=16;i++)post(pizza,-4.85+i*.606,15.54);
  for(const s of [-1,1]){
    for(let i=0;i<=5;i++)post(pizza,s*4.852,12.51+i*.596);
    post(taxSign,s*1.24);
    post(taxOffice,s*1.15,8.28,.164);
    post(taxOffice,s*1.15,9.11,.131);
  }
  for(let i=0;i<6;i++)post(pickup,0,-2.06+i*.823,.926);
}

export function addSissyNeighborSigns(scene,buildings,compact=false){
  const active=new Set(buildings.map(identify).filter(Boolean));
  if(!active.size)return;
  // A single cutout atlas for all the roadside, window and fascia signs.
  const canvas=document.createElement('canvas');
  const scale=compact ? .75 : 1;
  canvas.width=1536*scale;canvas.height=1024*scale;
  const c=canvas.getContext('2d'),p=[],uv=[],idx=[];
  if(compact)c.scale(scale,scale);
  const navy='#172948',dark='#22212a',red='#ac2427',paper='#fffcf3';
  c.textAlign='center';c.textBaseline='middle';
  function art(u,v,w,h,bg,draw){
    c.save();c.translate(u,v);
    if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h);}
    const text=(str,y,size,color,font='bold Arial',width=w-16)=>{
      c.fillStyle=color;c.font=font.replace(' ',' '+size+'px ');
      c.fillText(str,w/2,y,width);
    };
    draw(text);c.restore();
    return (b,y,width,height)=>{
      const start=p.length/3;
      for(const [a,r] of [[0,0],[1,0],[1,1],[0,1]]){
        const q=shift(b,(a-.5)*width,0);
        p.push(q.x,y+(r-.5)*height,q.z);
        uv.push((u+a*w)/1536,1-(v+(1-r)*h)/1024);
      }
      idx.push(start,start+1,start+2,start,start+2,start+3);
    };
  }
  function both(paint,b,y,z,w,h){
    for(const s of [-1,1])paint(shift(b,0,s*z,s<0?Math.PI:0),y,w,h);
  }
  if(active.has(corner)){
    const studioBoard=art(5,5,512,260,paper,text=>{
      text('598 N. BARDSTOWN ROAD',31,31,dark,'bold Georgia');
      c.fillStyle=dark;c.fillRect(12,58,488,2);
      text('KO Yoga',139,89,dark,'normal Georgia');
      text('MOUNT WASHINGTON',218,27,'#756e66','normal Georgia');
    });
    both(studioBoard,studioSign,2.86,.061,2.66,1.444);
    const yoga=art(529,6,254,254,paper,text=>{
      c.strokeStyle='#b9b8ae';c.lineWidth=3;c.strokeRect(9,9,236,236);
      text('KO',94,136,'#383537','normal Georgia');
      c.fillStyle=dark;c.beginPath();c.arc(127,106,13,0,Math.PI*2);c.fill();
      c.beginPath();c.ellipse(127,146,20,32,0,0,Math.PI*2);c.fill();
      c.strokeStyle=dark;c.lineWidth=10;c.lineCap='round';
      for(const s of [-1,1]){
        c.beginPath();c.moveTo(127+s*9,128);c.quadraticCurveTo(127+s*42,99,127,42);c.stroke();
        c.beginPath();c.ellipse(127+s*25,168,36,12,s*-.16,0,Math.PI*2);c.fill();
      }
      text('Y  O  G  A',213,24,dark,'bold Georgia');
    });
    yoga(shift(studio,5.688,6.592),2.13,1.4,1.401);
    const easel=art(792,6,181,257,'#232228',text=>{
      text('KO',55,49,paper,'normal Georgia');text('YOGA',122,40,paper);text('✽',208,53,paper);
    });
    easel(shift(studio,5.67,9.335),.659,.753,1.06);
    const flag=art(981,6,146,628,null,()=>{
      c.fillStyle='#fb6584';c.beginPath();c.moveTo(4,3);
      c.quadraticCurveTo(141,9,141,147);c.lineTo(141,623);c.lineTo(4,596);c.fill();
      c.fillStyle='#edee64';c.font='bold 88px Arial';c.fillText('✦',63,84);
      c.fillText('✦',25,468);
      c.font='bold 115px Georgia';c.lineWidth=8;c.strokeStyle=navy;c.fillStyle=paper;
      for(const [i,s] of [...'YOGA'].entries()){
        c.strokeText(s,74,178+i*111);c.fillText(s,74,178+i*111);
      }
    });
    both(flag,yogaFlag,2.13,.017,.86,3.6);
  }
  if(active.has(pizzeria)){
    const badge=art(1134,9,390,390,null,text=>{
      c.fillStyle=paper;c.beginPath();c.ellipse(195,195,157,180,.58,0,Math.PI*2);c.fill();
      c.lineWidth=8;c.strokeStyle=red;c.stroke();
      c.translate(195,195);c.rotate(-.24);c.translate(-195,-195);
      text('★',79,78,red);text('Derby City',155,76,'#335145','italic Georgia',290);
      text('PIZZA',227,67,red,'bold Georgia');text('COMPANY',294,26,'#335145','bold Georgia');
    });
    badge(shift(pizza,-1.61,12.482),3.54,1.064,1.063);
    badge(shift(lotSign,-1.725,.313),4.532,2.05,2.05);
    const parkingName=art(1143,587,364,51,null,text=>{
      text('Derby City Pizza',26,47,paper,'italic Georgia',352);
    });
    parkingName(shift(lotSign,1.019,.313),4.484,3.16,.601);
    const windows=art(1149,415,364,159,null,text=>{
      text('Derby City',57,62,'#dfd4bc','italic Georgia');
      text('PIZZA',112,55,'#c7b99f','bold Georgia');
    });
    // White vinyl slices above the lettering on the four street-facing panes.
    const slice=art(596,448,180,180,null,()=>{
      c.translate(90,90);c.rotate(-.4);
      c.strokeStyle=c.fillStyle=paper;
      c.lineWidth=4;c.beginPath();
      for(let i=0;i<28;i++){
        c.moveTo(0,61);c.lineTo(0,i%2?74:85);c.rotate(Math.PI/14);
      }
      c.stroke();
      c.lineWidth=10;c.lineCap='round';c.beginPath();
      c.moveTo(-40,-31);c.quadraticCurveTo(0,-56,40,-31);c.stroke();
      c.beginPath();c.moveTo(-36,-20);c.quadraticCurveTo(0,-42,36,-20);
      c.lineTo(0,52);c.closePath();
      for(const [x,y] of [[-13,-12],[14,-9],[0,15]]){
        c.moveTo(x+7,y);c.arc(x,y,7,0,Math.PI*2);
      }
      c.fill('evenodd');
    });
    for(let i=0;i<4;i++){
      const glass=shift(pizza,-1.61+(i-1.5)*5.83/4,12.572);
      slice(glass,2.426,.562,.562);
      windows(glass,1.411,.909,.403);
    }
    const address=art(803,448,52,184,null,text=>{
      for(const [i,digit] of [...'587'].entries())text(digit,33+58*i,56,dark,'bold Arial');
    });
    address(shift(pizza,4.75,12.215),1.823,.131,.443);
  }
  if(active.has(service)){
    const serviceFace=art(4,277,291,231,paper,text=>{
      text('AUTO',48,60,red);text('SERVICE',114,56,red);
      text('AUTO REPAIR',191,28,dark);
    });
    both(serviceFace,shift(autoPole,-.904,0),4.94,.084,1.368,1.084);
    const church=art(303,277,271,218,'#223cad',text=>{
      for(const [i,s] of ['FIRST','CHRISTIAN','CHURCH'].entries())text(s,29+51*i,45,paper,'bold Georgia');
      text('←  1 BLOCK',187,29,paper);
    });
    both(church,churchSign,2.837,.11,1.715,1.383);
  }
  if(active.has(offices)){
    const bloom=art(1291,832,234,118,paper,()=>{
      c.fillStyle='#3a343b';c.font='27px Georgia';
      for(const [i,line] of ['Southern','Bloom','Aesthetics'].entries())c.fillText(line,72,25+i*34,130);
      c.translate(186,60);c.strokeStyle='#b69b6d';c.lineWidth=2.6;
      for(let j=0;j<8;j++){
        c.beginPath();c.ellipse(0,-18,11,22,0,0,Math.PI*2);c.stroke();
        c.rotate(Math.PI/4);
      }
    });
    const number=art(1295,960,107,53,paper,text=>text('573',28,42,dark,'bold Georgia'));
    both(bloom,bloomSign,.577,.197,1.926,.827);
    both(number,bloomSign,1.155,.213,.509,.197);
    const tax=art(943,837,338,169,paper,text=>{
      text('LILE TAX SERVICE INC.',44,51,'#285645');
      c.fillStyle='#285645';c.fillRect(14,83,310,3);
      text('TAX PREPARATION',123,32,'#285645');
    });
    both(tax,taxSign,.925,.061,2.349,.952);
  }
  if(active.has(laundromat)){
    const physicians=art(582,282,386,144,paper,text=>{
      text('UofL Physicians',30,33,navy,'normal Arial');
      c.fillStyle=red;c.fillRect(11,53,364,2);
      text('UofL Health',84,34,red);text('Primary Care Associates',122,23,navy,'normal Arial');
    });
    both(physicians,laundrySign,4.853,.14,3.143,1.11);
    const laundryFace=art(9,530,573,275,paper,text=>{
      text('Wash House',42,51,navy,'italic Georgia');text('COIN',109,80,red,'900 Arial');
      text('LAUNDRY',185,79,red,'900 Arial');text('AND DRY CLEANING',246,47,navy);
    });
    both(laundryFace,laundrySign,3.389,.152,3.11,1.471);
    const clinic=art(13,828,922,169,paper,()=>{
      c.font='bold 66px Arial';c.fillStyle=red;c.fillText('UofL',105,85);
      c.font='55px Arial';c.fillStyle=navy;c.fillText('Health',279,85);
      c.font='49px Arial';c.fillText('UofL Physicians',658,85);
      c.fillStyle=red;c.fillRect(414,22,3,124);
    });
    clinic(shift(laundry,23.23,12.44,half),4.048,6.734,1.22);
    const coin=art(611,650,787,153,paper,text=>text('COIN LAUNDRY',81,105,navy));
    coin(shift(laundry,2.83,19.39),4.065,4.976,.972);
  }
  if(!idx.length)return;
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(idx);geometry.computeVertexNormals();
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const labels=new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({map,alphaTest:.34}));
  labels.name='Meadowview and Fairlane storefront signs';scene.add(labels);
}
