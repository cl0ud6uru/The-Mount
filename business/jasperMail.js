import {shift} from './kit.js'
import {sculpture} from '../sissyPatio.js'

// Jasper Court. Keep the delivery side facing the road, including the
// stands that turn with the end of the court. West already has a mailbox.
const racks=new Map([
  [230.36,[-6.78,15.36,-.048,4,0x272825]],
  [289.24,[8.667,15.916,-.08,6,0x565451]],
  [203.26,[17.216,14.052,.69,1,0x2c2927]],
  [164.72,[-7.713,18.859,-.119,3,0xaf845b]],
  [251.63,[9.02,15.986,-.035,4,0x675446]]
])
const pole=[10.28,15.746],hydrant=[15.282,16.042]
export const mailSupport=b=>shift(b,...pole)
const span=n=>n===1?.244:(n-1)*.36+.276

// Extrude the arched profile, including the underside of each overhang.
// The smaller galvanized box on the long rack sits between dark ones.
function mailbox(m,x,n,i,near){
  const small=n===6&&i===4,r=small?.09:n===1?.119:.108,d=small?.195:.239
  const y=1.03,h=y+r*1.64
  if(!near){
    const color=small?0x73756d:[0x25282b,0x303031,0x27282c][i%3]
    const outline=[[-r,y],[r,y]]
    for(let j=0;j<=6;j++)outline.push([r*Math.cos(j*Math.PI/6),h+r*Math.sin(j*Math.PI/6)])
    const pt=(j,s)=>[x+outline[j][0],outline[j][1],d*s]
    for(let j=0;j<outline.length;j++){
      const k=(j+1)%outline.length
      m.face(pt(j,1),pt(j,-1),pt(k,-1),pt(k,1),0,color)
      if(j&&k){
        m.face(pt(0,1),pt(j,1),pt(k,1),null,0,color)
        m.face(pt(0,-1),pt(k,-1),pt(j,-1),null,0,color)
      }
    }
    return
  }
  m.box(x,h+r*.7,d+.009,.056,.021,.032,0x8a877f)
  if(n===6&&i!==5)m.box(x,h-.133,d+.004,.041,.087,.011,0xded9ca)
  if(!small&&i<4){
    m.box(x+r+.005,h-.066,.041,.016,.021,.161,0x962923)
    m.box(x+r+.006,h-.062,.099,.017,.047,.055,0xc03c2e)
  }
}

function rack(m,n,tint,near){
  if(!near){
    const w=span(n)
    if(n===6){
      for(const x of [-.96,0,.96])m.box(x,-.04,0,.088,1,.088,tint)
      m.box(0,.274,.062,w,.127,.056,0x676661,0,0,true)
    }else{
      const a=n===1?.155:.109
      m.box(0,-.04,n===1?-.103:0,a,1,a,tint)
    }
    m.box(0,.951,0,w,.082,n===1?.459:.238,tint,0,0,true)
  }else if(n>1&&n<6){
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1])rod([0,.648,0],[s*(span(n)/2-.059),.971,0],.041,.041,tint,4)
  }
  for(let i=0;i<n;i++)mailbox(m,(i-(n-1)/2)*.36,n,i,near)
}

function corner(m,near){
  // The short wooden service pole behind the long rack is separate from
  // the taller distribution poles along West.
  const [x,z]=pole,support=sculpture(m,x,z)
  if(!near){
    support.rod([0,-.05,0],[0,8.04,0],.123,.086,0x755a42,8)
  }else{
    m.box(x+.025,.012,z+.117,.018,3.106,.019,0x363537)
    for(const y of [.652,1.993,3.107,6.587,7.863]){
      const r=.131-y*.0046
      support.rod([0,y,0],[0,y+.049,0],r,r,0x9a958c,8)
    }
    m.box(x-.08,7.872,z,.16,.246,.076,0x423c35)
  }
  // Orange hydrant with a tapered bonnet and a larger street outlet.
  const {rod}=sculpture(m,...hydrant),orange=0xd7652c,rim=0xe77d3b
  if(!near){
    rod([0,-.05,0],[0,.608,0],.153,.127,orange,8)
    rod([0,.595,0],[0,.768,0],.173,.052,orange,8)
    rod([-.25,.432,0],[.25,.432,0],.083,.083,orange)
    rod([0,.352,.047],[0,.352,.233],.107,.107,orange)
  }else{
    rod([0,.551,0],[0,.616,0],.197,.197,rim,8)
    rod([0,.759,0],[0,.818,0],.049,.049,rim)
    for(const s of [-1,1]){
      rod([s*.186,.432,0],[s*.237,.432,0],.108,.108,rim)
      rod([s*.241,.432,0],[s*.274,.432,0],.034,.034,rim)
    }
    rod([0,.352,.157],[0,.352,.211],.13,.13,rim,8)
    rod([0,.352,.219],[0,.352,.261],.041,.041,rim)
  }
}

export function withMail(site){
  const stand=racks.get(site.x)
  if(!stand)return site
  const [x,z,a,n,tint]=stand
  return {
    ...site,
    draw(m,b,near){
      site.draw(m,b,near)
      m.place(shift(b,x,z,a))
      rack(m,n,tint,near)
      m.place(b)
      if(n===6)corner(m,near)
    },
    collide(solid,post,b){
      site.collide?.(solid,post,b)
      solid(x,z,span(n),.508,a)
      if(n===6){
        post(...pole,.134)
        post(...hydrant,.214)
      }
    }
  }
}
