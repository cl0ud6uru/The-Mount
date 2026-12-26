// Unnamed utility building on Evans Lane. The KyFromAbove roof has a
// clipped northwest corner and a lighter, lower slope on the south side.
// The elevations and openings facing the concrete apron are estimates.
import {metal,concrete,panel,shift,turn} from './kit.js'
import {surface} from '../pavement.js'

const wall=0xc9bead,trim=0x554541,edge=0xe2daca,roof=0x786866,low=0xaba098
const front=9.05,back=-9.05,left=-6.48,right=8.86,step=-.94
const blocks=[[1.19,0,15.34,18.1],[-7.67,(back+step)/2,2.38,step-back]]

// The roof planes share edges, with a continuous fascia at each end.
function slope(m,l,r,y,h,z,tint){
  const a=[l,y,z],b=[r,h,z],c=[r,h,-9.43],d=[l,y,-9.43]
  const under=([x,v,u])=>[x,v-.122,u]
  m.face(a,b,c,d,metal,tint)
  m.face(under(d),under(c),under(b),under(a),0,edge)
  for(const [p,q] of [[a,b],[c,d]])m.face(under(p),under(q),q,p,0,edge)
}

function walls(m,l,r,y,h,z){
  const base=Math.min(y,h)-.15
  y+=.03
  h+=.03
  m.box((l+r)/2,-.03,(z+back)/2,r-l,.34,z-back,0xaaa294,concrete)
  m.box((l+r)/2,.31,(z+back)/2,r-l,base-.31,z-back,wall,metal)
  m.face([l,base,z],[r,base,z],[r,h,z],[l,y,z],metal,wall)
  m.face([r,base,back],[l,base,back],[l,y,back],[r,h,back],metal,wall)
  if(l===left||l===-8.86){
    const end=l===left?step:back
    m.face([l,base,end],[l,base,z],[l,y,z],[l,y,end],metal,wall)
  }
  if(r===right)m.face([r,base,z],[r,base,back],[r,h,back],[r,h,z],metal,wall)
}

function bay(m,x,w,h,near){
  if(!near){
    m.box(x,0,front+.033,w+.23,h+.136,.12,trim)
    panel(m,x,.025,front+.096,w,h,0,0xbdb5ab)
    return
  }
  for(let i=1;i<7;i++)panel(m,x,i*h/7,front+.102,w,.023,0,0x8c867e)
  for(const s of [-1,1])m.box(x+s*(w/2+.051),0,front+.105,.093,h+.03,.088,edge)
  m.box(x,h+.049,front+.103,w+.31,.086,.155,edge)
  m.box(x,.024,front+.108,w,.067,.044,trim)
  m.box(x,.63,front+.135,.288,.047,.073,trim)
}

export const evansStore=[{
  x:141.44,z:-56.35,angle:-2.15265,
  newFootprint:{type:'shed',w:17.72,d:18.1,height:5.51,roofColor:roof},
  open:true,
  collide(solid){for(const block of blocks)solid(...block)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      walls(m,-8.86,left,4.24,4.73,step)
      walls(m,left,-3.43,4.73,5.35,front)
      walls(m,-3.43,2.95,5.35,4.04,front)
      walls(m,2.95,right,4.04,2.96,front)
      slope(m,-9.27,-6.88,4.285,4.775,step+.38,roof)
      slope(m,-6.88,-3.43,4.775,5.485,9.43,roof)
      slope(m,-3.43,2.95,5.485,4.175,9.43,roof)
      slope(m,2.95,9.27,4.175,3.02,9.43,low)
      m.box(-3.43,5.43,0,.212,.08,18.91,edge)
      m.box(9.25,2.887,0,.122,.163,18.88,edge)
      m.box(-6.88,4.646,(9.43+step+.38)/2,.12,.148,9.43-step-.38,edge)
      m.box(-9.27,4.15,(step+.38-9.43)/2,.12,.157,9.43+step+.38,edge)
      m.box(2.2,.018,front+.04,1.21,2.33,.131,trim)
      panel(m,2.2,.059,front+.111,1.031,2.19,0,edge)
    }else{
      m.box(-3.43,4.07,front+.032,1.02,.689,.096,edge)
      panel(m,-3.43,4.124,front+.084,.914,.582,5,0x6e6158)
      panel(m,2.2,1.3,front+.122,.638,.651,81,0xaeb8bb)
      m.box(2.582,.997,front+.146,.152,.052,.086,trim)
      m.box(2.2,.014,front+.24,1.284,.054,.48,0xaaa494,concrete)
      for(const x of [-1.83,2.2,6.07]){
        m.box(x,3.247,front+.13,.393,.108,.232,trim)
        m.box(x,3.187,front+.15,.308,.062,.163,0xf0e9da)
      }
      for(const x of [left+.07,right-.07]){
        m.box(x,.033,front+.061,.126,x<0?4.69:2.92,.119,edge)
        m.box(x,.026,front+.165,.162,.123,.36,edge)
      }
      m.place(shift(b,right,0,turn))
      for(const x of [-8.64,8.64])m.box(x,.084,.093,.105,2.83,.12,trim)
      m.place(b)
    }
    bay(m,-2.17,6.32,3.17,near)
    bay(m,6.07,4.01,2.62,near)
  },
  plan({patch,area}){
    // Widen toward the building. Leave the Evans roadside lamp outside
    // the wheel paths and the planted strip to the south undisturbed.
    const apron=[[-6.46,9.04],[9.15,9.04],[8.89,25.34],[2.57,25.63]]
    patch(apron,-.009,0xc6bfb1,surface.stone)
    for(const z of [14.4,19.12,23.84]){
      const l=-6.46+.545*(z-9.04),r=9.15-.016*(z-9.04)
      area((l+r)/2,z,r-l,.024,0,0x9f998f,surface.stone,-.005)
    }
    area(1.12,9.62,15.46,1.17,0,0xbfb7aa,surface.stone,.004)
  }
}]
