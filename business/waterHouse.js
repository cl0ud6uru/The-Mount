// Utility building at the corner of the two parking areas behind the bank.
// The Water Street wall is blank. A service entrance faces the parking lot.
import {turn,shift,shingle} from './kit.js'
import {hall,serviceDoor} from './bardstown/architecture.js'
import {winterWreath} from './holidayTrim.js'

// Water Street has a narrow strip of pale stone between grass and asphalt.
// Ripple the edge in near detail only. Keep this low surface walkable.
function verge(m,b){
  m.place(b)
  const z=x=>7.64-.11486*x
  const pt=(x,y,v)=>[x,y,z(x)+v]
  m.face(pt(-15,.02,-.33),pt(-15,.02,.34),pt(15,.02,.39),pt(15,.02,-.66),0,0xa9a18e)
  const palette=[0xe1ded3,0xc7c4ba,0xefece1,0xbeb8a8,0xdad4c9]
  for(let i=0;i<73;i++){
    const x=-14.79+i*.41,v=i%2?.128:-.159,c=palette[(i*17)%5]
    const r=.18+.063*(i%4),d=.14+.046*((i*3)%5)
    const a=pt(x-r,.015,v-.042),f=pt(x+.036,.015,v+d)
    const q=pt(x+r,.015,v+.052),k=pt(x-.083,.015,v-d)
    const p=pt(x+.036,.095+(i%3)*.037,v)
    m.face(a,f,p,null,0,c)
    m.face(f,q,p,null,0,c)
    m.face(q,k,p,null,0,c)
    m.face(k,a,p,null,0,c)
  }
}

function draw(m,b,near){
  m.place(b)
  if(near){
    verge(m,b)
    m.place(shift(b,0,-b.d/2,Math.PI))
    winterWreath(m,-1.476,1.537,.104,.261)
    m.box(-.635,1.418,.098,.273,.412,.112,0x83807a)
    m.box(-.635,.233,.091,.032,1.197,.033,0x756d63)
    return
  }
  hall(m,b,0,0,b.w,b.d,2.809,2.171,{
    shape:'side',skin:62,wall:0xc5b398,trim:0x473c34,roof:0x6a5545,cover:shingle})
  for(const s of [-1,1]){
    m.box(0,2.651,s*4.136,7.955,.154,.127,0x3d332d)
    m.box(3.657,.124,s*4.024,.109,2.55,.11,0x4a3c32)
  }
  m.place(shift(b,0,-b.d/2,2*turn))
  serviceDoor(m,-1.476,0,0x655c4d)
}

export const waterHouse={
  x:112.76,z:204.92,angle:-.55646,
  revision:{type:'shed',height:5.064,roofColor:0x6a5545},draw
}
