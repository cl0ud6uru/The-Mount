import {shift,turn,concrete,courses,glass,panel} from './kit.js'
import {finish} from './village/finishes.js'
import {type} from './lettering.js'

// The long ridge runs along Old Mill. The architectural end faces the
// Snapp Street parking area, with local +X there pointing toward Old Mill.
const clay=0xad624a,clinker=0x844431,ivory=0xe7dfc9,cream=0xcfc8b5
const iron=0x27282a,roof=0x505258,mortar=0xb0a994,shadow=0x4a403b
const half=6.28,depth=5.59,ridge=7.51,eave=3.07,span=6.56,edge=5.89
const pitch=(ridge-eave)/edge,heel=ridge-.24-depth*pitch

// The sign mounts and the two roof planes use the same pitch.
function slope(m,front){
  const at=(i,j)=>[(i/4-.5)*2*span,eave+(ridge-eave)*j/3,edge*(1-j/3)]
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)
    m.face(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),finish.shingle,roof)
  const a=eave-.24
  m.face([-span,a,edge],[span,a,edge],[span,eave,edge],[-span,eave,edge],0,cream)
  m.face([-span,a,edge],[-span,heel,depth],[span,heel,depth],[span,a,edge],0,ivory)
  // A shallow metal gutter turns out over the vertical leaders.
  m.box(0,2.87,5.937,13.109,.124,.117,ivory,0,0,true)
  if(!front)return
  for(const s of [-1,1]){
    const x=s*6.085
    m.box(x,.105,5.64,.116,2.565,.112,ivory)
    m.box(x,2.65,5.772,.117,.113,.367,ivory,0,0,true)
    m.box(x,2.754,5.915,.113,.125,.109,ivory)
    m.box(x,.018,5.71,.149,.156,.257,iron)
  }
}

function rake(m){
  // End faces cover the fascia thickness. The two narrow undersides
  // close the overhang between the wall and the exposed rake boards.
  for(const s of [-1,1]){
    const x=s*edge,y=eave-.24
    const a=s<0?[x,y]:[0,ridge-.24],b=s<0?[0,ridge-.24]:[x,y]
    const p=(q,t,z)=>[q[0],q[1]+t,z]
    m.face(p(a,0,.28),p(b,0,.28),p(b,.24,.28),p(a,.24,.28),0,ivory)
    m.face(p(a,0,0),p(b,0,0),p(b,0,.28),p(a,0,.28),0,cream)
    m.face(p(a,.216,.285),p(b,.216,.285),p(b,.256,.285),p(a,.256,.285),0,roof)
    const u=5.19*s
    m.face([s<0?x:u,y,.282],[s<0?u:x,y,.282],
      [u,ridge-.24-Math.abs(u)*pitch,.282],null,0,ivory)
  }
}

function sash(m,x,y,z,w,h,count,blind=false){
  const W=(w-.058)/count
  m.box(x,y,z+.024,w,h,.09,iron)
  for(let i=0;i<count;i++)
    panel(m,x+(i+.5-count/2)*W,y+.064,z+.075,W-.049,h-.128,
      blind?finish.blinds:glass,blind?0xf3f0dd:0xe4e4dc)
  m.box(x,y-.063,z+.042,w+.074,.072,.179,clinker,0,0,true)
}

function casing(m,x,y,z,w,h,count){
  const W=(w-.058)/count
  for(let i=1;i<count;i++)
    m.box(x+(i-count/2)*W,y+.022,z+.084,.048,h-.044,.031,iron)
  panel(m,x,y+h+.012,z+.012,w+.09,.141,finish.soldier,clay)
  panel(m,x,y+h-.005,z+.027,w+.065,.023,0,shadow)
  panel(m,x,y-.062,z+.136,w+.079,.062,finish.soldier,clinker)
}

function doorway(m,near){
  if(near){
    m.box(.39,1.392,5.756,.022,.362,.039,0xb5b5ae)
    for(const y of [1.392,1.715])m.box(.39,y,5.709,.033,.028,.094,0x96978f)
    for(const s of [-1,1]){
      m.box(.511*s,.516,5.696,.046,2.143,.034,iron)
      m.box(1.073*s,.517,5.671,.028,2.187,.056,iron)
    }
    m.box(0,2.641,5.684,1.011,.041,.056,0x49494a)
    return
  }
  m.box(0,.48,5.617,2.22,2.251,.092,iron)
  for(const s of [-1,1])panel(m,s*.798,.572,5.67,.489,2.048,glass)
  panel(m,0,.683,5.679,.888,1.94,glass)
  m.box(0,.513,5.69,1.007,.164,.033,0x39393a)
  m.box(0,.48,5.669,1.091,.035,.157,0x93908a)
}

function frontWall(m,near){
  doorway(m,near)
  for(const s of [-1,1]){
    const x=3.744*s
    if(near){
      casing(m,x,.738,depth,3.463,1.926,4)
      for(const y of [.284,1.275,2.462])
        m.box(s*6.085,y,5.643,.136,.034,.131,cream)
    }else sash(m,x,.738,depth,3.463,1.926,4)
  }
}

// The raised oval is visible even when the fine fittings have streamed out.
function paw(m){
  const oval=(x,y,w,h,z,i,n,a=0)=>{
    const u=w*Math.cos(2*Math.PI*i/n),v=h*Math.sin(2*Math.PI*i/n)
    return [x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a),z]
  }
  const x=-.139,y=3.045,n=20
  for(let i=0;i<n;i++){
    const edge=(i,z)=>oval(x,y,.511,.352,z,i,n)
    const rim=i=>oval(x,y,.478,.319,.105,i,n)
    m.face(edge(i,.008),edge(i+1,.008),edge(i+1,.102),edge(i,.102),0,iron)
    m.face(edge(i,.102),edge(i+1,.102),rim(i+1),rim(i),0,shadow)
    m.face(rim(i),rim(i+1),[x,y,.105],null,0,ivory)
  }
  const tint=0x777976
  for(const s of [-1,1])for(const [u,v,ang] of [[.188,.067,.561],[.069,.16,.217]]){
    const toe=i=>oval(x+u*s,y+v,.046,.085,.113,i,8,-ang*s)
    for(let i=0;i<8;i++)m.face(toe(i),toe(i+1),[x+u*s,y+v,.113],null,0,tint)
  }
  const pad=[[-.151,-.144],[-.093,-.199],[0,-.171],[.093,-.199],[.151,-.144],
    [.14,-.079],[.095,-.032],[.064,.019],[0,.047],[-.064,.019],[-.095,-.032],[-.14,-.079]]
  const p=([u,v])=>[x+u,y+v,.114]
  for(let i=0;i<pad.length;i++)m.face(p(pad.at(i-1)),p(pad[i]),p([0,-.096]),null,0,tint)
}

function snappWall(m,near){
  for(const bay of [[2.424,1.005,0,3.569,1.892,4],[-1.698,1.318,0,1.096,1.593,1],
    [0,3.698,0,2.086,1.647,2,true]]){
    if(near)casing(m,...bay)
    else sash(m,...bay)
  }
  if(near){
    for(const x of [-2.896,2.497])m.box(x,.081,.069,.895,.036,.097,mortar)
    m.box(-4.692,1.571,.026,.306,.451,.047,ivory)
    for(let j=0;j<3;j++)panel(m,-4.692,1.861-.049*j,.054,.198,.018,0,0x8d9592)
    for(let j=0;j<4;j++)
      panel(m,0,6.458+.144*j,.038,1.963-.382*j,.114,0,0xe6dec5)
    return
  }
  // Two short windows sit in the foundation below the main display panes.
  for(const x of [-2.896,2.497]){
    m.box(x,.101,.018,.864,.371,.065,iron)
    for(const s of [-1,1])panel(m,x+s*.204,.136,.058,.366,.295,glass,0xb4bbb5)
  }
  m.face([-1.088,6.431,.027],[1.088,6.431,.027],[0,7.248,.027],null,0,0xbdb6a1)
  paw(m)
}

export const clinicMain={
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.063,0,12.56,.543,11.18,mortar,concrete)
      for(const s of [-1,1]){
        m.place(shift(b,0,0,s===1?0:Math.PI))
        courses(m,0,.48,depth,2*half,heel-.48,clay,finish.blend,2.54)
        slope(m,s===1)
        m.place(shift(b,half*s,0,turn*s))
        courses(m,0,.48,0,2*depth,heel-.48,clay,finish.blend,2.75)
        m.face([-depth,heel,0],[depth,heel,0],[0,ridge-.24,0],null,finish.gable,clay)
        rake(m)
      }
      m.place(b)
      m.box(6.036,6.529,-.709,.399,1.321,.47,clay,finish.brick)
      m.box(6.036,7.79,-.709,.467,.085,.542,clinker)
      m.box(6.036,7.875,-.709,.343,.051,.285,shadow)
    }
    frontWall(m,near)
    if(!near)roofSign(m)
    m.place(shift(b,-half,0,-turn))
    snappWall(m,near)
    m.place(b)
  },
  collide(solid){
    solid(0,0,half*2,depth*2)
  }
}

const bayCenters=[12.36,15.55]

// Three separate ridges run along the road. The link between the two
// brick buildings has clapboard walls and a lower, shallower roof.
function wingCap(m,l,r,front,rear,peak,garage){
  const mid=(front+rear)/2,y=garage?2.405:2.77,t=.135
  const x0=garage?l-.193:l,x1=garage?r+.193:r
  for(const s of [1,-1]){
    const a=s===1?x0:x1,b=s===1?x1:x0
    const z=s===1?front:rear,base=!garage&&s<0?2.26:y
    const inner=garage?s===1?4.33:-4:s===1?2.5:-4
    const count=garage?3:2
    for(let i=0;i<count;i++){
      const u=a+(b-a)*i/count,v=a+(b-a)*(i+1)/count
      m.face([u,base+t,z],[v,base+t,z],[v,peak,mid],[u,peak,mid],finish.hip,roof)
    }
    m.face([a,base,z],[a,peak-t,mid],[b,peak-t,mid],[b,base,z],0,ivory)
    m.face([a,base,inner],[b,base,inner],[b,base,z],[a,base,z],0,ivory)
    m.face([a,base,z],[b,base,z],[b,base+t,z],[a,base+t,z],0,ivory)
    if(garage){
      const x=s===1?r:l,far=s===1?rear:front
      m.face([x,y,z],[x,y,far],[x,peak-t,mid],null,finish.gable,clay)
      for(const [p,q,P,Q] of [[z,mid,y,peak-t],[mid,far,peak-t,y]])
        m.face([b,P,p],[b,Q,q],[b,Q+t,q],[b,P+t,p],0,ivory)
    }
  }
}

function wingShell(m){
  // A single exposed brick gable on each end. Split the wall texture into
  // three bays to hold the same brick scale as the roadside piers.
  for(let i=0;i<3;i++){
    const x=10.06+2.54*i,z=-4+8.33*i/3,u=z+8.33/3
    m.face([x+2.54,-.04,-4],[x,-.04,-4],[x,2.405,-4],[x+2.54,2.405,-4],finish.brick,clay)
    for(const s of [1,-1]){
      const a=s>0?u:z,b=s>0?z:u,r=s>0?17.68:10.06
      m.face([r,-.04,a],[r,-.04,b],[r,2.405,b],[r,2.405,a],finish.brick,clay)
    }
  }
  for(const [l,r] of [[10.06,10.96],[13.76,14.15],[16.95,17.68]])
    panel(m,(l+r)/2,-.04,4.33,r-l,2.445,finish.pier,clay)
  panel(m,8.16,-.04,2.5,3.8,.23,4,0x937e68)
  panel(m,8.16,.19,2.5,3.8,2.58,finish.siding,ivory)
  m.face([10.06,-.04,-4],[6.26,-.04,-4],[6.26,2.26,-4],[10.06,2.26,-4],finish.siding,ivory)
  wingCap(m,10.06,17.68,4.55,-4.22,5.51,true)
  wingCap(m,6.15,10.18,2.7,-4.16,4.31,false)
  for(const [x,z,w,y] of [[13.87,4.56,8.03,2.394],[8.16,2.71,3.84,2.759]])
    m.box(x,y,z,w,.103,.109,0xd8ceba,0,0,true)
}

// The cream sectional doors sit behind the brick returns. Six small
// lights across each top section remain visible from across Old Mill.
function wingDoor(m,x,near){
  if(!near){
    for(const s of [-1,1])m.box(x+1.366*s,-.04,4.28,.07,2.33,.137,ivory)
    m.box(x,2.29,4.267,2.8,.115,.132,ivory,0,0,true)
    m.box(x,-.036,4.244,2.68,2.34,.071,0x716a5b)
    for(let j=0;j<4;j++)panel(m,x,.037+.567*j,4.286,2.664,.556,0,0xe9dfc4)
    for(let i=0;i<6;i++){
      const u=x+(i-2.5)*.425
      panel(m,u,1.816,4.292,.342,.374,0,0x978c72)
      panel(m,u,1.841,4.297,.301,.326,81,0xa1a796)
    }
    return
  }
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)
    panel(m,x+(i-1.5)*.648,.084+j*.567,4.292,.604,.464,finish.panel,0xeee5ce)
  for(const s of [-1,1])m.box(x+.073*s,.97,4.314,.018,.042,.056,0x433f36)
  m.box(x,.979,4.346,.169,.026,.02,0x39352c,0,0,true)
}

// The second survey polygon is skewed. Align the garage ridge with
// the main office and keep the connector on the same wall in both
// the visible model and its solid footprint.
const dx=12.76932,dz=.12208
export const clinicWing={
  x:346.06,z:78.54,angle:1.03182,rotation:.1024,open:true,
  draw(m,b,near){
    m.place(shift(b,-dx,-dz))
    if(!near)wingShell(m)
    for(const x of bayCenters)wingDoor(m,x,near)
    if(near){
      for(const x of [6.354,9.988])m.box(x,.147,2.513,.09,2.623,.066,ivory)
      for(const x of [10.13,17.604]){
        m.box(x,.046,4.374,.081,2.361,.085,0xd7c9af)
        m.box(x,2.319,4.463,.084,.087,.218,ivory,0,0,true)
      }
    }
    m.place(b)
  },
  collide(solid){
    solid(13.87-dx,.165-dz,7.62,8.33)
    solid(8.165-dx,-.75-dz,4.03,6.5)
  }
}

function clinicRoofArt(c,w,h){
  c.save()
  c.scale(w/260,h/98)
  const ink='#242a32'
  c.fillStyle='#f9f6ea'
  c.fillRect(0,0,260,98)
  c.strokeStyle=ink
  c.lineWidth=2
  c.strokeRect(3,3,254,92)
  // Hand-drawn paw with a three-lobed central pad and four toe pads.
  c.beginPath()
  c.moveTo(15,59)
  c.bezierCurveTo(9,49,23,46,24,40)
  c.bezierCurveTo(27,34,33,34,36,40)
  c.bezierCurveTo(38,45,49,49,45,58)
  c.bezierCurveTo(42,65,34,59,30,60)
  c.bezierCurveTo(24,59,20,66,15,59)
  c.closePath()
  c.stroke()
  for(const [x,y,a] of [[13,38,-.42],[23,27,-.15],[36,27,.15],[46,38,.42]]){
    c.beginPath()
    c.ellipse(x,y,3.4,6,a,0,Math.PI*2)
    c.stroke()
  }
  type(c,'East Bullitt',147,27,172,32,ink,'bold 1em Georgia')
  type(c,'Animal Clinic',147,60,193,31,ink,'bold 1em Georgia')
  c.fillStyle=ink
  c.fillRect(21,82,218,1.8)
  c.restore()
}

function roofSign(m){
  // Feet and braces enter the near slope of the main shingle roof.
  for(const x of [-.86,.86]){
    m.box(x,3.317,5.38,.075,1.094,.069,0x343237)
    m.box(x,4.256,4.814,.071,.064,1.136,0x343237,0,0,true)
  }
  m.box(0,3.585,5.476,2.602,1.031,.151,0x252429,0,0,true)
  m.sign(0,4.1,5.562,2.49,.937,clinicRoofArt)
}
