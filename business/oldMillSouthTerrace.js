import {shift,turn,concrete,white,shrub} from './kit.js'
import {surface} from '../pavement.js'

// Old Mill Road. The footpath follows the road while the garden and
// stepped masonry run square to the porch.
const wallZ=14.65,gate=-3.36,stairs=-3.56
const piers=[gate-.77,gate+.77],ends=[[-6.38,piers[0]],[piers[1],8.91]]
const boardFrame=[2.09,13.56,turn-.096]
const mailX=5.04,mailZ=18.08
const whitewash=0xe5e2d8,cement=0xc4beb7

function masonry(m,near){
  // An interruption in the upper course leaves a short, lower cap
  // directly in front of the green board.
  const sections=[[-6.38,piers[0]-.16,.565],[piers[1]+.16,1.24,.705],
    [1.24,2.57,.568],[2.57,8.91,.705]]
  for(const [a,b,h] of sections){
    const w=b-a,x=(a+b)/2
    if(!near){
      m.box(x,-.045,wallZ,w,h-.017,.318,cement,concrete)
      m.box(x,h-.063,wallZ,w,.063,.376,whitewash)
      continue
    }
    // Split-faced blocks stagger across the two exposed courses.
    for(let j=0;j<(h>.6?2:1);j++){
      const n=Math.round(w/.57)+j,p=w/n
      for(let i=0;i<n;i++){
        const l=a+i*p+.006,r=l+p-.012,y=.349+j*.14,z=wallZ+.171+.005*Math.cos(i*13+j)
        const tone=[0xd1cecc,0xbfbdb7,0xdcd9cf,0xcac9c9][(i+2*j)%4]
        m.face([l,y,z],[r,y,z],[r,y+.134,z],[l,y+.134,z],concrete,tone)
      }
    }
  }
  for(const x of piers){
    if(!near){
      m.box(x,-.047,wallZ,.396,.936,.408,0xaca49a,concrete)
      m.box(x,.884,wallZ,.51,.079,.526,whitewash,0,0,true)
      m.box(x,.962,wallZ,.434,.035,.449,white)
    }else for(let i=0;i<5;i++){
      const d=i%2?.422:.435
      m.box(x,.015+.174*i,wallZ,d,.165,d,i%2?0xd1ccc0:0xc8c6be,concrete)
    }
  }
  if(!near)return
  for(const x of [-.78,6.36]){
    const p=i=>[x+.047*Math.cos(i*Math.PI/4),.126+.043*Math.sin(i*Math.PI/4),wallZ+.164]
    for(let j=1;j<7;j++)m.face(p(0),p(j),p(j+1),null,0,0x39332a)
  }
}

function lawnBoard(m,b,near){
  m.place(shift(b,...boardFrame))
  const sill=.69
  if(!near){
    m.box(0,-.018,0,.106,sill+.034,.105,0x72553b)
    m.box(0,sill,0,1.222,1.266,.126,0x3a7354,0,0,true)
  }else{
    for(const s of [-1,1]){
      m.box(s*.59,sill-.008,0,.051,1.278,.141,0xbcc8b1)
      m.box(0,sill+.29,s*.066,1.13,.214,.014,0xd1d5c1)
      m.box(0,sill+.518,s*.067,1.13,.048,.014,0x9eae94)
      m.box(0,sill+1.141,s*.067,1.13,.065,.014,0xb8c7a9)
    }
  }
  m.place(b)
}

// Two metal rural mailboxes share a plank at the curb. The semicircular
// covers and end plates are visible from either direction along Old Mill.
function mailboxes(m,near){
  if(!near){
    for(const s of [-1,1])m.box(mailX+s*.37,-.021,mailZ,.092,.956,.092,0x8c6b50)
    m.box(mailX,.914,mailZ,1.072,.063,.357,0x988b76,0,0,true)
  }
  for(const s of [-1,1]){
    const x=mailX+s*.184,r=s<0?.118:.137,h=s<0?.176:.203
    const tint=s<0?0x292b2b:0x486252,y=.977+h,d=s<0?.205:.221
    if(!near){
      m.box(x,.977,mailZ,r*2,h,d*2,tint,0,0,true)
      continue
    }
    const arc=(i,side)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6),mailZ+side*d]
    for(let i=0;i<6;i++){
      m.face(arc(i,1),arc(i,-1),arc(i+1,-1),arc(i+1,1),0,tint)
      for(const a of [-1,1])m.face([x,y,mailZ+a*d],arc(a>0?i:i+1,a),arc(a>0?i+1:i,a),null,0,tint)
    }
    m.box(x,y+.018,mailZ+d+.011,.065,.019,.035,0x90928a)
    m.box(x,1.023,mailZ+d+.003,.143,.034,.009,0xdddacf)
  }
}

export const terrace={
  draw(m,b,near){
    m.place(b)
    masonry(m,near)
    lawnBoard(m,b,near)
    mailboxes(m,near)
    if(near){
      shrub(m,7.42,6.88,.758,1.19,-.05)
      shrub(m,8.26,7.51,.64,.89,-.03)
    }
    m.place(b)
  },
  plan({patch,area}){
    // Leave the gate and both paths level for pedestrians.
    area(1.225,7.44,15.45,14.3,0,0x7a864b,surface.grass,.003)
    const path=0x9e907b
    patch([[stairs-.57,9],[stairs+.57,9],[gate+.551,14.51],[gate-.551,14.51]],.018,path,surface.stone)
    patch([[-6.5,9.18],[stairs-.542,9.18],[stairs-.512,10.19],[-6.5,10.19]],.015,path,surface.stone)
    area(gate,15.33,1.114,1.79,0,0xad9e8b,surface.stone,.014)
    for(let i=0;i<3;i++)area(gate,14.63+i*.311,1.113,.297,0,0xb5a796,surface.stone,.025)
    // Match the adjoining cottage walk at x -6.5, z 16.81.
    const walk=x=>16.81+(x+6.5)*.00761
    const strip=(a,b,l,r,h,color,finish)=>patch([[a,walk(a)+l],[b,walk(b)+l],
      [b,walk(b)+r],[a,walk(a)+r]],h,color,finish)
    strip(-6.5,9,-2.09,1.19,-.004,0x7d814e,surface.grass)
    strip(-6.5,9,-.61,.61,.022,0xb9ae9f,surface.stone)
    for(let i=1;i<11;i++){
      const x=-6.5+15.5*i/11
      strip(x-.011,x+.011,-.61,.61,.026,0x8d8275,surface.stone)
    }
  },
  collide(solid){
    for(const [a,b] of ends)solid((a+b)/2,wallZ,b-a,.344)
    for(const x of piers)solid(x,wallZ,.463,.469)
    solid(boardFrame[0],boardFrame[1],1.23,.141,boardFrame[2])
    solid(mailX,mailZ,1.072,.446)
  }
}
