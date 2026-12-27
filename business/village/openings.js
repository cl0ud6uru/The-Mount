import {black,panel,shift,turn} from '../kit.js'
import {tint} from './roofs.js'
import {finish} from './finishes.js'
import {bow} from './bow.js'

const sash=87,paint=0xe9e6dc
// Segmented arches with separate glazing, outer casing and radial muntins.
// The glass/trim seams share endpoints, even on a small attic vent.
function arch(m,y,z,w,rise,trim,round=false,vent=false){
  const n=round?16:12,a=round?Math.PI*2/n:Math.PI/n
  const point=(i,inset)=>[(w/2-inset)*Math.cos(i*a),y+(rise-inset)*Math.sin(i*a),z]
  for(let i=0;i<n;i++){
    const p=point(i,.056),q=point(i+1,.056)
    m.face([0,y,z],p,q,null,0,vent?0x645e55:0x40545e)
    m.face(point(i,0),point(i+1,0),q,p,0,trim)
    if(!vent&&i%3===0&&(round||i)){
      const [x,v]=p,[u,t]=point(i+.19,.056)
      m.face([0,y,z+.011],[x,v,z+.011],[u,t,z+.011],null,0,trim)
    }
  }
  if(vent)for(let i=round?-2:0;i<=2;i++){
    const dx=(w-.12)*Math.sqrt(1-i*i/10)
    panel(m,0,y+i*(rise-.05)/3,z+.012,dx,.025,0,trim)
  }
}

// Pale cast stone keys break the row of upright bricks over a sash.
// A curved soldier course follows the fanlight instead of cutting across it.
function header(m,h,w,y,z,rise,style){
  const key=style.includes('keystone'),lintel=style.includes('lintel')
  if(!key&&!lintel&&!style.includes('soldier'))return
  const stone=0xe1d4b9,brick=tint(h.wall)
  if(rise){
    const pt=(i,s)=>[(w/2+s)*Math.cos(i*Math.PI/12),y+(rise+s)*Math.sin(i*Math.PI/12),z]
    for(let i=0;i<12;i++)m.face(pt(i,.174),pt(i+1,.174),pt(i+1,0),pt(i,0),
      lintel?0:finish.arch,lintel?stone:brick)
  }else panel(m,0,y,z,w+.134,.185,lintel?0:finish.soldier,lintel?stone:brick)
  if(key){
    const a=y+rise-.031,b=a+.264
    m.face([-.071,a,z+.024],[.071,a,z+.024],[.113,b,z+.024],[-.113,b,z+.024],0,stone)
    m.face([-.071,a,z],[.071,a,z],[.071,a,z+.024],[-.071,a,z+.024],0,0x9e9382)
  }
}

function window(m,h,w,height,y,n,style){
  const trim=h.edge,round=style.includes('round'),bay=style.includes('bay')
  if(round){
    arch(m,y+height/2,.084,w,height/2,trim,true,style.includes('blind'))
    return
  }
  const rise=style.includes('arch')?Math.min(w*.464,height*.32):0
  const f=height-rise,z=bay?.49:.072
  header(m,h,w,y+f,z-.015,rise,style)
  if(rise)arch(m,y+f,z+.006,w,rise,trim)
  const width=bay?w*.685:w,half=width/2
  // Projecting cheeks are glazed on a bay, painted on a flat sash.
  for(const s of [-1,1]){
    const p=s*w/2,q=s*half
    const cheek=[[q,y,z],[p,y,.003],[p,y+f,.003],[q,y+f,z]]
    if(s<0)cheek.reverse()
    m.face(...cheek,bay?sash:0,trim)
    if(style.includes('shutters')){
      const sw=Math.min(.39,w*.364),x=s*(w+sw+.04)/2,color=tint(h.shutter)
      panel(m,x,y,.05,sw,f,0,color)
      for(const j of [0,1])panel(m,x,y+.05+f*.5*j,.058,sw-.041,f*.5-.092,finish.shutter,color)
    }
  }
  panel(m,0,y,z,width,f,0,trim)
  const pitch=(width-.055)/n,clear=pitch-.061,high=f-.122
  for(let j=0;j<n;j++){
    const u=(j+.5-n/2)*pitch
    panel(m,u,y+.061,z+.009,clear,high,sash)
    if(style.includes('blind')){
      const drop=high*(.36+.34*Math.abs(Math.sin(y*3+h.x+j)))
      panel(m,u,y+f-.06-drop,z+.015,clear,drop,finish.blinds,0xefece5)
    }
    if(style.includes('grid')){
      for(const s of [-1,1])panel(m,u+s*clear/6,y+.058,z+.022,.019,high,0,trim)
      for(const k of [.25,.75])panel(m,u,y+f*k,z+.024,clear,.021,0,trim)
    }
    if(!style.includes('picture')||(n>1&&j!==1))panel(m,u,y+f*.498,z+.025,clear,.047,0,trim)
  }
  if(bay){
    m.box(0,y-.12,z/2,w+.14,.14,z+.12,trim)
    m.box(0,y+f,z/2,w+.14,.088,z+.12,h.cover)
  }else{
    // A light sill catches the sun even when the glass is in shade.
    panel(m,0,y-.049,z+.061,w+.11,.059,0,trim)
    m.face([-half-.055,y+.01,z+.061],[half+.055,y+.01,z+.061],
      [half+.055,y+.01,0],[-half-.055,y+.01,0],0,trim)
  }
}

function sconce(m,x,y){
  panel(m,x,y-.09,.071,.127,.34,0,black)
  m.box(x,y,.141,.143,.224,.144,0xf4e6bf)
  m.box(x,y+.224,.141,.2,.052,.18,black)
}

function door(m,h,w,height,style,y){
  const edge=h.edge,color=tint(h.door),glass=style.includes('glass')||style.includes('storm')
  const sidelights=style.includes('sidelights'),fan=style.includes('fan')?.28:0
  const pair=style.includes('double'),transom=style.includes('transom')&&!fan?.29:0
  const d=sidelights?Math.min(pair?1.88:1.015,w*.705):w-.123,tall=height-fan-transom
  panel(m,0,y,.059,w,tall+transom,0,edge)
  if(fan)arch(m,y+tall,.07,w,fan,edge)
  if(transom){
    panel(m,0,y+tall+.029,.078,w-.127,transom-.077,sash)
    for(const s of [-1,1])panel(m,s*w*.172,y+tall,.083,.023,transom,0,edge)
  }
  if(sidelights)for(const s of [-1,1]){
    const x=s*(w+d)/4
    panel(m,x,y+tall*.21,.082,Math.max(.08,(w-d)/2-.092),tall*.733,sash)
    for(let i=1;i<=3;i++)panel(m,x,y+tall*(.21+.183*i),.092,(w-d)/2,.03,0,edge)
  }
  const width=pair?d/2-.011:d
  for(const x of pair?[-d/4,d/4]:[0]){
    panel(m,x,y+.025,.083,width,tall-.091,glass?0:finish.door,color)
    if(style.includes('oval')){
      const rx=Math.min(width*.33,.293),ry=tall*.337
      const p=(i,r)=>[x+rx*r*Math.cos(i*Math.PI/10),y+tall*(.57)+ry*r*Math.sin(i*Math.PI/10),.099]
      for(let i=0;i<20;i++){
        m.face([x,y+tall*.57,.099],p(i,.89),p(i+1,.89),null,0,0x57666a)
        m.face(p(i,1),p(i+1,1),p(i+1,.89),p(i,.89),0,edge)
      }
    }else if(glass){
      const base=style.includes('panel')?.45:.18
      panel(m,x,y+base,.095,width-.152,tall-base-.177,sash)
      if(style.includes('storm')){
        panel(m,x,y+.74,.102,width-.135,.06,0,color)
        panel(m,x,y+.058,.102,width-.09,.2,0,edge)
      }
    }
    m.box(x+(x>0?-1:1)*width*.39,y+.92,.144,.061,.091,.112,0xb69968)
  }
  m.box(0,y+tall-.03,.067,w+.129,.081,.15,edge)
  sconce(m,-w/2-.22,y+1.52)
}

function garage(m,h,w,height,style){
  const n=w>4?8:4,pitch=(w-.1)/n,row=(height-.061)/4
  const color=h.garage?tint(h.garage):paint
  panel(m,0,.01,.041,w+.16,height+.093,0,h.edge)
  panel(m,0,.016,.054,w,height,0,0x746e67)
  for(let j=0;j<4;j++){
    const y=.04+j*row
    panel(m,0,y,.065,w-.047,row-.018,0,color)
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*pitch,lights=j===3&&style==='lights'
      if(lights){
        panel(m,x,y+.087,.083,pitch-.107,row-.182,sash)
        panel(m,x,y+.087,.093,.03,row-.182,0,color)
      }else panel(m,x,y,.083,pitch-.007,row-.017,finish.panel,color)
    }
  }
  m.box(0,height+.023,.094,w+.26,.105,.171,h.edge)
  for(const s of [-1,1])sconce(m,s*(w/2+.26),height*.735)
}

// Only fill unobserved elevations on the main block. A garage or a manual
// window on that face suppresses the entire inferred row.
function returns(m,b,h){
  const [x,z,w,d,y]=h.blocks[0]
  for(const side of [-1,1,2]){
    if(h.windows.some(a=>a[7]===side)||h.doors.some(a=>a[6]===side)||
      h.garages?.some(a=>a[5]===side))continue
    const rear=side===2,span=rear?w:d,n=Math.max(1,Math.floor(span/3.85))
    m.place(shift(b,x,z,side*turn))
    for(let i=0;i<n;i++){
      const u=span*((i+.5)/n-.5),v=(rear?d:w)/2+.024
      for(let j=0;j<(y>=5.35?2:1);j++){
        const sill=.92+2.79*j
        panel(m,u,sill,v,1.078,1.37,0,h.edge)
        panel(m,u,sill+.07,v+.012,.927,1.22,sash)
        panel(m,u,sill+.72,v+.018,.93,.045,0,h.edge)
      }
    }
  }
}

export function details(m,b,h){
  if(h.infill!==false)returns(m,b,h)
  const face=(x,z,side=0)=>m.place(shift(b,x,z,side*turn))
  for(const [x,z,height,width,side] of h.quoins??[]){
    face(x,z,side)
    const n=Math.ceil(height/.313),pitch=height/n
    for(let i=0;i<n;i++){
      m.box(0,pitch*i+.018,.042,width*(i%2?.76:1),pitch-.027,.115,h.edge)
    }
  }
  for(const [x,z,eave,side] of h.downspouts??[]){
    face(x,z,side)
    m.box(0,.13,.067,.085,eave-.13,.091,h.edge)
    m.box(0,eave-.095,.151,.093,.092,.216,h.edge)
    m.box(0,.086,.158,.088,.095,.264,h.edge)
    for(const y of [.43,eave-.56])m.box(0,y,.062,.105,.039,.126,0xc8c0b3)
  }
  for(const [x,z,w,height,y,n,style,side] of h.windows){
    if(style.includes('bow')){
      const bay=bow(h.blocks.find(a=>a[6]==='bow'))
      for(const i of [1,3,5]){
        const u=bay.spans[i]
        m.place(shift(b,u.x,u.z,u.angle))
        window(m,h,Math.min(u.width*.88,w*.224),height,y,1,style)
      }
      continue
    }
    face(x,z,side)
    window(m,h,w,height,y,n,style)
  }
  for(const [x,z,w,height,style,y,side] of h.doors){
    face(x,z,side)
    door(m,h,w,height,style,y)
  }
  for(const [x,z,w,height,style,side] of h.garages??[]){
    face(x,z,side)
    garage(m,h,w,height,style)
  }
  for(const [x,z,y,w,style,height,side] of h.vents??[]){
    face(x,z,side)
    if(style==='rect'){
      panel(m,0,y-height/2,.037,w,height,0,h.edge)
      panel(m,0,y-height/2+.045,.046,w-.09,height-.09,5)
    }else arch(m,y,.04,w,w*.5,h.edge,style==='round',true)
  }
  for(const [x,z,w,,y,height,,style,count,side] of h.dormers??[]){
    if(h.x===-181.29){
      for(const dx of [-.86,.86]){
        face(x+dx,z)
        window(m,h,.82,1.5,y+.21,1,'blind')
      }
      continue
    }
    face(x,z,side)
    if(h.x===-216.64)window(m,h,1.5,height-.21,y+.127,2,'grid arch')
    else window(m,h,w*(w>2?.69:.651),height-.21,y+.127,count??(w>3?3:1),
      style??(h.x===-182.67?'grid arch':'grid'))
  }
}
