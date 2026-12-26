import {winter} from '../christmas.js'

// Add the greenery over the year-round door ornaments. Every face here
// belongs to the same temporary part of the mesh as the winter pool cover.
function bow(m,x,y,z,size){
  const p=(u,v,d=0)=>[x+size*u,y+size*v,z+d]
  for(const s of [-1,1]){
    m.winterFace(p(0,0),p(s,-.32),p(.83*s,.65),p(.17*s,.34),0,s>0?0xdf2923:0xb31219)
    m.winterFace(p(.05*s,0),p(.32*s,-1.14),p(.76*s,-.87),p(.24*s,.12),0,0xad1919)
  }
  m.winterFace(p(-.27,-.13,.006),p(.25,-.19,.006),p(.24,.27,.006),p(-.23,.23,.006),0,0xfcbe42)
}

export function winterWreath(m,x,y,z,r=.28){
  if(!winter.value||!m.winterFace)return
  const p=(i,t,d=0)=>[x+t*r*Math.cos(i*Math.PI/8),y+t*r*Math.sin(i*Math.PI/8),z+d]
  for(let i=0;i<16;i++){
    const outer=j=>p(j,j%2?.94:1.05)
    m.winterFace(p(i,.42),outer(i),outer(i+1),p(i+1,.42),0,[0x28673b,0x195935,0x467949][i%3])
    if(i%2===0)m.winterFace(p(i-.52,.7,.012),p(i,.5,.012),p(i+.52,.7,.012),p(i,.88,.012),
      0,i%4?0xffc54a:0xe8322d)
  }
  bow(m,x,y+r*.8,z+.023,r*.43)
}

export function porchGarland(m,left,right,y,z){
  if(!winter.value||!m.winterFace)return
  const mid=(left+right)/2
  for(const a of [left,mid]){
    const p=(t,h,d=0)=>[a+t*(mid-left),y-.88*t*(1-t)+h,z+d]
    for(let i=0;i<12;i++){
      const l=i/12,r=(i+1)/12
      m.winterFace(p(l,-.052),p(r,-.052),p(r,.062),p(l,.062),0,i%2?0x215831:0x31663a)
      if(i%2){
        const t=l+.02
        m.winterFace(p(t-.014,0,.01),p(t,-.04,.01),p(t+.014,0,.01),p(t,.04,.01),
          0,i%4===1?0xf7ce68:0xe8342e)
      }
    }
  }
  for(const x of [left,mid,right])bow(m,x,y,z+.025,.127)
}
