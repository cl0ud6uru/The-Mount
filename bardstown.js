import {surface} from './pavement.js'
// Survey frame for the straight segment from the bend to KY 44.
// u increases southeast along the street. The market is on the negative v side.
const c=Math.cos(.452),s=Math.sin(.452)
const xy=(u,v)=>[c*u-s*v,62.2+s*u+c*v]
const along=(x,z)=>c*x+s*(z-62.2)
const cross=(x,z)=>c*(z-62.2)-s*x
const blend=(a,b,x)=>Math.max(0,Math.min(1,(x-a)/(b-a)))
export const mainStreet=(road,x,z)=>road.name==='North Bardstown Road'&&along(x,z)>-63.34&&along(x,z)<419.61
export const approach=(road,x,z)=>road.name==='Old Mill Road'&&Math.hypot(x-293.85,z-205.48)<71

// Distances here are from the OSM centerline. Lane centers and parking bays
// are offset slightly from this line on the downtown two-lane section.
export function laneBias(road,x,z,dx){
  const dir=dx>0?1:-1
  if(mainStreet(road,x,z)){
    const u=along(x,z)
    const median=-.55+.99*blend(225,276,u)+.25*blend(325,386,u)
    const lane=1.71+1.8*blend(233,276,u)-1.49*blend(378,419,u)
    return lane+dir*(median-cross(x,z))
  }
  if(approach(road,x,z))return 2+1.45*blend(68,33,Math.hypot(x-293.85,z-205.48))
  // The bypass approach has a full-width center turn lane.
  if(road.name==='North Bardstown Road'&&!road.oneway&&road.lanes===3)return (road.width-1)/3
  return Math.min(2,road.width*.25)
}
export function sidewalkOffset(road,x,z,dx,sign){
  // Keep to the curb side of the Old Mill walk beside the angled parking row.
  if(road.name==='Old Mill Road'&&x===215.26&&z===320.84&&sign===1)return road.width/2+.48
  if(mainStreet(road,x,z)){
    const side=sign*Math.sign(dx),u=along(x,z)
    const depth=u<317?(side<0?9.1:8.63):6.6
    return sign*depth-cross(x,z)*Math.sign(dx)
  }
  return sign*(road.width/2+(approach(road,x,z)?2.3:1.14))
}
export const curbParking=[
  [-29,-5.95],[2,-5.96],[39,-5.9],[94,-6.05],[120,-5.95],[163,-5.95],
  [131,6],[165,5.95],[173,5.91],[226,5.8],[233,5.8],[253,-5.6],[283,-5.62]
].map(([u,v])=>[...xy(u,v),1.1188+(v>0?Math.PI:0)])

// Left turn arrows are painted as a straight stem, a curve and a triangular head.
function turnArrow(poly,u,v,dir){
  const p=(a,b)=>[u+dir*a,v+dir*b]
  const paint=(a,b,d,e)=>poly([a,b,d,e],.016,0xeceada)
  paint(p(-2.4,-.12),p(.37,-.12),p(.37,.12),p(-2.4,.12))
  for(let i=0;i<7;i++){
    const edge=(k,r)=>p(.37+Math.sin(k*Math.PI/14)*r,Math.cos(k*Math.PI/14)*r-.8)
    paint(edge(i,.68),edge(i+1,.68),edge(i+1,.92),edge(i,.92))
  }
  paint(p(.53,-.74),p(1.81,-.74),p(1.17,-1.45),p(1.17,-1.45))
}

const gray=0x807f7a,concrete=0xbab5a8,white=0xe2ded0,gold=0xefa83d
function finish(color){
  if(color===gray)return surface.road
  if(color===gold||color===white||color===0xeceada)return surface.paint
  if(color===0xab755e)return surface.brick
  if(color===0x758446)return surface.grass
  return surface.stone
}
export function downtownRoad(tile,quad){
  let seed=1734
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  function poly(points,h,color){
    const q=points.map(([u,v])=>xy(u,v))
    tile(...q[0])
    quad(...q,h,color,finish(color))
  }
  function band(a,b,y,z,h,color,dy=y,dz=z){
    if(b<=a)return
    poly([[a,y],[b,dy],[b,dz],[a,z]],h,color)
  }
  function line(a,b,v,w,color,end=v,h=.014){
    band(a,b,v-w/2,v+w/2,h,color,end-w/2,end+w/2)
  }
  // Faded aggregate and the darker seal at the asphalt/concrete joint.
  band(-63.34,-48,-4.58,3.32,.002,gray,-7.94,7.7)
  band(-48,239,-7.94,7.7,.002,gray)
  band(239,274,-7.94,7.7,.002,gray,-7.94,5.95)
  band(274,316,-7.94,5.95,.002,gray)
  band(316,338,-5.48,5.95,.002,gray)
  band(338,381,-5.48,5.95,.002,gray)
  band(381,419.6,-5.48,5.95,.002,gray,-3.25,4.64)
  // Sidewalks have openings at the street mouths, separate driveway aprons
  // and a reddish brick band along the civic end of the block.
  function walk(a,b,side,v,depth,brick=true){
    const f=(near,far,h,color,x=a,y=b)=>band(x,y,side*(v+near),side*(v+far),h,color)
    f(-.38,.06,.005,0xaaa79e)
    f(-.43,-.38,.006,0x525252)
    f(-.055,0,[.005,.005,.108,.108],0x958f83)
    f(0,.24,.108,0xdad2bf)
    f(.24,.28,.107,0x918d85)
    f(.28,depth,.102,brick?0xab755e:concrete)
    f(depth,depth+.12,.102,concrete)
    f(depth+.12,depth+.12,[.102,.102,-.036,-.036],0x847c70)
    for(const [t,d] of [[a,-1],[b,1]]){
      const vertex=(step,lateral)=>[t+step*d,side*(v+lateral)]
      const heights=[.103,.01,.01,.103]
      poly([vertex(0,-.04),vertex(.57,-.04),vertex(.57,depth+.12),vertex(0,depth+.12)],heights,0xbfb9ab)
      for(const l of [-.042,depth+.12])
        poly([vertex(0,l),vertex(.57,l),vertex(.57,l),vertex(0,l)],[.103,.01,-.034,-.034],0x9c9383)
    }
    for(let t=a+2;t<b-.03;t+=2)f(.27,depth,.106,brick?0x976d57:0x968e80,t,t+.025)
    for(let t=a+3;t<b-1;t+=32+rand()*18){
      f(-.63,-.055,.009,0x3b3d3f,t,t+.84)
      for(let i=0;i<10;i++)f(-.58,-.09,.012,0x6a6b69,t+.04+.08*i,t+.076+.08*i)
    }
  }
  // The fenced parcel on the Old Mill corner was cleared before the 2024 survey.
  band(245,317,-33.9,-10.27,-.007,0x758446,-37.2,-10.27)
  const north=[[-50,17.6],[25.1,55],[62.7,171.7],[179.5,203.3],[215.1,261.5],[269.6,315.6]]
  // Both the sidewalk and the raised grass verge stop at the WesBanco exit.
  const wesBank=[[23.3,61.55],[67.35,99.9]]
  const south=[[-48,10.6],...wesBank,[109.5,178],[184.5,191],[198.8,201.7],[213,239]]
  for(const [a,b] of north)walk(a,b,-1,7.88,2.26,true)
  for(const [a,b] of south)walk(a,b,1,7.64,1.71,a<185)
  walk(272,314.1,1,5.91,1.95,false)
  for(const [a,b,sign] of [[55,62.7,-1],[17.6,25.1,-1],[171.7,179.5,-1],[261.5,269.6,-1],[61.55,67.35,1],[99.9,109.5,1],[178,184.5,1],[191,198.8,1]]){
    band(a,b,sign*7.46,sign*10.3,.006,0xbfbab1)
    line(a,b,sign*8,.05,0x8f877a)
  }
  function island(a,b,side){
    const curb=side<0?7.87:7.63
    const inner=side<0?4.56:3.71
    const w=curb-inner,r=Math.min(3.4,(b-a)*.46)
    const end=(x,d,k)=>[x+d*(1-Math.cos(k*Math.PI/14))*r,w*Math.sin(k*Math.PI/14)]
    const points=[]
    for(let k=0;k<=7;k++)points.push(end(a,1,k))
    for(let k=7;k>=0;k--)points.push(end(b,-1,k))
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i]
      const p=(t,h,off)=>[t,side*(curb-h+off)]
      const strip=(j,k,h,color)=>poly([p(x,y,j),p(u,v,j),p(u,v,k),p(x,y,k)],h,color)
      strip(-.32,-.04,.005,0xbfb9a9)
      strip(-.04,0,[.005,.005,.104,.104],0x928974)
      strip(0,.2,.104,0xd2c7b2)
      strip(.2,.47,.101,0x93745a)
      const lawn=(t,h)=>p(t,h,Math.min(h,.46))
      poly([lawn(x,y),lawn(u,v),p(u,0,0),p(x,0,0)],.099,0x758446)
    }
  }
  for(const [a,b] of [[-45,-35.3],[8.4,17.6],[25.1,32.4],[43.9,55],[62.7,80.3],[122.5,143.5],[165.7,171.7],[179.5,197],[197.1,203.3],[215.1,224],[242,250],[257,261.5],[269.6,274.6],[288,296],[308.5,315.6]])island(a,b,-1)
  for(const [a,b] of [[-21,10.6],...wesBank,[109.5,117.7],[177,186.5],[198.8,201.7],[213,221]])island(a,b,1)

  // The Evans Lane crossing, through lanes and the wider KY 44 turn pockets.
  for(const [a,b,start,end] of [[-63.3,22,-.63,-.57],[27,203.5,-.57,-.51],[214,232,-.51,-.47],[232,258,-.47,1.08],[258,275,1.08,-1.49],[275,316,-1.49,-1.48],[338,376,2.06,2.04],[376,394,2.04,-1.29],[394,419.6,-1.29,.69]]){
    for(const sign of [-1,1])line(a,b,start+sign*.096,.102,gold,end+sign*.096)
  }
  for(const side of [-1,1]){
    const v=side<0?-4.08:3.15
    line(-63.3,-48,-.63+3.59*side,.095,white,v)
    for(const [a,b] of [[-48,10],[28,203],[215,234]])line(a,b,v,.095,white)
    line(234,274,v,.1,white,.32+side*5.32)
    line(274,315,.32+side*5.32,.1,white)
    line(338,390,.32+side*5.32,.1,white)
    line(390,419.6,.32+side*5.32,.1,white,.69+side*3.59)
  }
  line(271,313,1.96,.118,white)
  line(340,378,-1.58,.118,white)
  band(312.4,312.85,-1.28,5.55,.016,white)
  band(339.2,339.64,-5.03,1.9,.016,white)
  for(const x of [277.4,296.5])turnArrow(poly,x,.23,1)
  for(const x of [344.6,376])turnArrow(poly,x,.26,-1)
  for(const x of [23,26.35])band(x,x+.16,-4.13,3.12,.016,white,.24-4.13,3.36)
  for(let j=-3.85;j<3.2;j+=1.03)band(23.36,26.13,j,j+.45,.016,white,j+.23,j+.68)
}

export function millRoad(point,quad,start,end,len){
  // Old Mill bends slightly at the junction. Work along the actual OSM segments.
  const pos=x=>len*(x-start)/(end-start)
  function band(a,b,left,right,h,color,le=left,re=right){
    const t=Math.max(start,a),u=Math.min(end,b)
    if(u<=t)return
    const v=(at,y,w)=>point(pos(at),y+(w-y)*(at-a)/(b-a))
    quad(v(t,left,le),v(u,left,le),v(u,right,re),v(t,right,re),h,color,finish(color))
  }
  const width=at=>3.95+1.87*blend(71,34,Math.abs(at))
  const mid=x=>Math.sign(x)*1.69*blend(71,42,Math.abs(x))
  const dir=start<0?-1:1
  for(const [a,b] of [[-120,-71],[-71,-34],[-34,-11],[-11,11],[11,34],[34,71],[71,120]]){
    if(a>=end||b<=start)continue
    const w=width(a),v=width(b)
    band(a,b,-w,w,.001,gray,-v,v)
    if(a===-11)continue
    for(const sign of [-1,1]){
      band(a,b,sign*(w-.36),sign*(w-.25),.014,white,sign*(v-.36),sign*(v-.25))
      band(a,b,sign*w,sign*(w+.26),-.008,concrete,sign*v,sign*(v+.26))
      band(a,b,mid(a)+sign*.1-.05,mid(a)+sign*.1+.05,.014,gold,mid(b)+sign*.1-.05,mid(b)+sign*.1+.05)
    }
  }
  const stop=dir<0?-13:15
  band(Math.min(stop,dir*42),Math.max(stop,dir*42),-dir*1.78,-dir*1.66,.014,white)
  band(stop-.22,stop+.22,-dir*5.4,dir*1.59,.016,white)
  for(const x of [22,39]){
    const center=x*dir
    if(center>=start&&center<end)turnArrow((points,h,color)=>quad(...points.map(([t,j])=>point(pos(t),j)),h,color),center,0,-dir)
  }
}
