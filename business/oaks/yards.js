// Local dimensions are in the same street-facing frame as each house and walk.
import {shift,turn,brick,stone,iron,white} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'

const charcoal=0x292a2b,orange=0xc95431,red=0x8c4538,buff=0xb7a283

function goal(x,z,face,style='clear'){
  const angle=face*turn,portable=style==='portable'
  const reach=portable?.83:1.03
  return {
    collide(solid,post){
      if(portable){
        const p=shift({x,z,angle},0,-.46)
        solid(p.x,p.z,.72,1.15,angle)
      }else post(x,z,.091)
    },
    draw(m,b,near){
      m.place(shift(b,x,z,angle))
      const {rod}=sculpture(m,0,0)
      if(near){
        for(const s of [-1,1]){
          rod([0,2.48,0],[s*.35,3.28,reach-.04],.024,.021,charcoal,4)
          if(portable)rod([s*.26,.14,-.91],[0,1.06,0],.024,.024,iron,4)
        }
        if(style==='light'){
          rod([0,2.97,0],[0,4.19,.08],.022,.02,iron,4)
          rod([0,4.19,.08],[0,4.27,1.25],.02,.02,iron,4)
          m.box(0,4.2,1.27,.26,.075,.16,charcoal,0,0,true)
          m.box(0,4.19,1.27,.22,.014,.13,white,0,0,true)
        }
        // Crossed cords leave an open throat below the rim.
        const cord=(a,r,y,w)=>[r*Math.cos(a)-w*Math.sin(a),y,reach+.38+r*Math.sin(a)+w*Math.cos(a)]
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4
          for(const s of [-1,1]){
            const t=a+s*.75,u=cord(a,.23,3.03,-.007),v=cord(a,.23,3.03,.007)
            const p=cord(t,.148,2.66,.005),q=cord(t,.148,2.66,-.005)
            m.face(u,v,p,q,0,white)
            m.face(q,p,v,u,0,white)
          }
        }
        return
      }
      if(portable)m.box(0,.012,-.46,.72,.18,1.15,charcoal)
      m.box(0,-.012,0,.117,3.19,.117,charcoal)
      m.box(0,3.045,reach/2,.123,.116,reach,charcoal,0,0,true)
      // Most residential goals here have see-through boards. Leave the glass
      // open between the perimeter frame and painted shooting rectangle.
      if(style==='fan'){
        const edge=[[-.55,2.96],[.55,2.96],[.68,3.29],[.54,3.62],[0,3.8],[-.54,3.62],[-.68,3.29]]
        const p=edge.map(([u,v])=>[u,v,reach])
        for(let i=1;i+1<p.length;i++){
          m.face(p[0],p[i],p[i+1],null,0,white)
          m.face(p[i+1],p[i],p[0],null,0,0xaba9a3)
        }
      }else{
        if(style==='gray')m.box(0,2.96,reach,1.32,.8,.025,0x8f9596)
        for(const s of [-1,1]){
          m.box(s*.66,2.93,reach,.04,.86,.05,iron,0,0,true)
          m.box(0,3.34+s*.41,reach,1.29,.04,.05,iron,0,0,true)
        }
      }
      const paint=style==='fan'?charcoal:white
      for(const s of [-1,1]){
        m.box(s*.28,3.04,reach+.02,.028,.41,.02,paint)
        m.box(0,3.23+s*.19,reach+.02,.55,.028,.02,paint)
      }
      m.box(0,2.98,reach+.081,.15,.074,.16,orange,0,0,true)
      const rim=(i,r,y)=>[r*Math.sin(i*Math.PI/6),y,reach+.38+r*Math.cos(i*Math.PI/6)]
      for(let i=0;i<12;i++){
        const j=i+1,a=rim(i,.249,3.023),b=rim(j,.249,3.023),c=rim(j,.249,3.05),d=rim(i,.249,3.05)
        const e=rim(i,.223,3.023),f=rim(j,.223,3.023),g=rim(j,.223,3.05),h=rim(i,.223,3.05)
        m.face(a,b,c,d,0,orange)
        m.face(f,e,h,g,0,orange)
        m.face(d,c,g,h,0,orange)
        m.face(e,f,b,a,0,orange)
      }
    }
  }
}

function lantern(m,y,tint,near){
  const {rod}=sculpture(m,0,0)
  if(near){
    for(const s of [-1,1])for(const t of [-1,1])
      m.box(s*.078,y+.111,t*.078,.016,.194,.016,tint)
    rod([0,y+.39,0],[0,y+.443,0],.026,.01,tint,5)
    return
  }
  m.box(0,y,0,.074,.113,.074,tint)
  m.box(0,y+.086,0,.187,.036,.187,tint)
  m.box(0,y+.122,0,.155,.184,.155,0xe6d5ad)
  rod([0,y+.304,0],[0,y+.393,0],.155,.032,tint,6)
}

function pier(x,z,w,h,light,skin=brick,tint=red,angle=0){
  return {
    collide(solid){solid(x,z,w,w,angle)},
    draw(m,b,near){
      m.place(shift(b,x,z,angle))
      if(!near){
        m.box(0,-.03,0,w,h-.065,w,tint,skin)
        m.box(0,h-.095,0,w+.096,.095,w+.096,skin===stone?0xd5c5ac:tint,skin)
      }else if(skin===brick)m.box(0,h-.206,0,w+.038,.112,w+.038,tint,brick)
      if(light)lantern(m,h,light,near)
    }
  }
}

function gardenLight(x,z,h,globe=false,tint=charcoal){
  return {
    collide(solid,post){post(x,z,.068)},
    draw(m,b,near){
      m.place(shift(b,x,z))
      if(!near){
        m.box(0,0,0,.083,h,.083,tint)
        m.box(0,.006,0,.149,.186,.149,tint)
        if(globe)sculpture(m,0,0).round(0,h+.107,0,.139,.145,.139,0xeee0bc,8,5)
      }
      if(!globe)lantern(m,h,tint,near)
    }
  }
}

// Each run uses its measured endpoints for both the solid and the visible
// masonry. Keep the curved coping and the stair returns above a level base.
function run([x,z],[u,v],profile,tint,before,after){
  const length=Math.hypot(u-x,v-z),angle=Math.atan2(z-v,u-x)
  const w=profile==='rail'?.115:.31
  // Miter bends without a pier so the coping and brick join at the same seam.
  const start=before?Math.tan((Math.atan2(before[1]-z,x-before[0])-angle)/2):0
  const end=after?Math.tan((Math.atan2(v-after[1],after[0]-u)-angle)/2):0
  const edge=(x,y,z)=>[x+z*(x===0?start:x===length?end:0),y,z]
  return {
    collide(solid){solid((x+u)/2,(z+v)/2,length,w,angle)},
    draw(m,b,near){
      if(near)return
      m.place(shift(b,x,z,angle))
      if(profile==='rail'){
        for(const y of [.34,.73])m.box(length/2,y,0,length,.105,w,0x594c3f,0,0,true)
        return
      }
      const n=Math.ceil(length/1.8)
      const height=t=>profile==='scallop'?.94+.44*(2*t-1)**2:
        profile==='stairs'?.88-.33*t:profile==='border'?.55:.7
      for(let i=0;i<n;i++){
        const a=length*i/n,c=length*(i+1)/n,H=height(i/n),K=height((i+1)/n)
        for(const s of [-1,1]){
          const p=s>0?a:c,q=s>0?c:a,y=s>0?H:K,Y=s>0?K:H
          m.face(edge(p,-.02,s*w/2),edge(q,-.02,s*w/2),edge(q,Y,s*w/2),edge(p,y,s*w/2),brick,tint)
          m.face(edge(p,y-.008,s*.178),edge(q,Y-.008,s*.178),edge(q,Y+.059,s*.178),edge(p,y+.059,s*.178),0,tint)
        }
        m.face(edge(a,H+.059,.178),edge(c,K+.059,.178),edge(c,K+.059,-.178),edge(a,H+.059,-.178),0,tint)
      }
    }
  }
}

function wall(points,style,tint){
  const parts=[]
  for(const [i,p] of points.entries()){
    if(i)parts.push(run(points[i-1],p,style==='border'&&i===1?'stairs':style,tint,
      style==='border'&&i>2&&points[i-2],style==='border'&&i>1&&points[i+1]))
    const [x,z]=p,first=i===0,last=i===points.length-1
    if(style==='border'){
      if(first||i===1||last)
        parts.push(pier(x,z,.46,first?.97:last?.81:1.05,first?null:charcoal,brick,tint))
    }else if(style==='scallop')parts.push(pier(x,z,.48,1.58,null,brick,tint))
    else parts.push(pier(x,z,.5,1.24,i>=2?0xd5c5aa:null,brick,tint))
  }
  return parts
}

const porchFlag={
  draw(m,b,near){
    m.place(b)
    if(near){
      m.box(-3.758,2.37,9.79,.08,.16,.12,iron)
      return
    }
    sculpture(m,0,0).rod([-3.76,2.44,9.79],[-2.48,3.9,10.62],.022,.018,0xb2b1ab)
    const a=[-3.17,3.11,10.17],c=[-2.24,2.48,10.94],d=[-2.52,3.85,10.59],e=[-2.59,2.06,10.6]
    m.face(a,e,c,d,75)
    m.face(e,a,d,c,75)
  }
}

// The painted sheet-metal bird beside the hedge is nearly flat.
const rooster={
  collide(solid,post){post(1.05,10.9,.068)},
  draw(m,b,near){
    if(near)return
    m.place(shift(b,1.05,10.9))
    const paint=0xb32e24
    for(const x of [-.082,.087])m.box(x,0,0,.03,.66,.037,paint)
    function cutout(x,y,points){
      const o=[x,y,0]
      for(let i=0;i<points.length;i++){
        const p=[...points[i],0],q=[...points[(i+1)%points.length],0]
        m.face(o,p,q,null,0,paint)
        m.face(q,p,o,null,0,paint)
      }
    }
    cutout(.04,.86,[[-.29,1.24],[-.15,1.39],[.09,1.11],[.47,1.03],[.38,.78],[.13,.56],[-.12,.59],[-.34,.82]])
    cutout(-.22,1.38,[[-.23,1.02],[-.38,1.25],[-.34,1.39],[-.55,1.4],[-.39,1.49],
      [-.34,1.7],[-.27,1.59],[-.18,1.75],[-.14,1.57],[-.02,1.67],[-.09,1.42],[.04,1.15]])
    cutout(.47,1.07,[[.26,.72],[.24,1.1],[.53,1.35],[.83,1.32],[.99,1.1],[.71,1.19],[.92,.9],[.55,1.02],[.63,.71]])
  }
}

// The court flag hangs straight down. The drive wall stops before the apron.
const cedarCourt={
  collide(solid,post){
    post(-5.33,10,.31)
  },
  draw(m,b,near){
    if(near)return
    m.place(b)
    const {rod,round}=sculpture(m,-5.33,10)
    round(0,.1,0,.35,.34,.33,buff,6,3)
    rod([0,.16,0],[0,5.1,0],.043,.024,0xbabbb7,5)
    const a=[-5.33,4.38,10.025],c=[-5.67,3.98,10.297],d=[-5.33,4.98,10.025],e=[-5.73,3.28,10.345]
    m.face(a,e,c,d,75)
    m.face(e,a,d,c,75)
  }
}

const cedarPorch={
  draw(m,b,near){
    if(near)return
    m.place(b)
    sculpture(m,0,0).rod([-2.676,2.43,6.084],[-3.08,3.67,7.24],.019,.014,iron,5)
    const a=[-2.852,2.97,6.59],c=[-3.079,2.12,7.24],d=[-3.057,3.6,7.175],e=[-2.825,1.95,6.51]
    m.face(a,e,c,d,75)
    m.face(e,a,d,c,75)
  }
}

const plantingBed=(x,z,r=1.45,h=.16,mulch=0x4f3a2d)=>({
  draw(m,b,near){
    if(near)return
    m.place(shift(b,x,z))
    const edge=(i,r,y)=>[r*Math.sin(i*Math.PI/8),y,r*Math.cos(i*Math.PI/8)]
    for(let i=0;i<16;i++){
      const j=i+1,a=edge(i,r,h),c=edge(j,r,h)
      m.face([0,h-.02,0],edge(i,r-.16,h-.02),edge(j,r-.16,h-.02),null,0,mulch)
      m.face(edge(i,r,-.01),edge(j,r,-.01),c,a,0,buff)
      m.face(a,c,edge(j,r-.16,h-.02),edge(i,r-.16,h-.02),0,0xc8b28e)
    }
  }
})

const flowerBoxes=(pairs,color=0xe3b341)=>({
  draw(m,b,near){
    m.place(b)
    for(const [x,z] of pairs){
      if(!near)m.box(x,.84,z,1.24,.25,.34,iron,0,0,true)
      else{
        m.box(x,1.08,z,1.19,.106,.32,0x53663f)
        for(let i=-2;i<=2;i++)sculpture(m,x,z).round(.23*i,1.19,.074,.088,.076,.082,color,5,3)
      }
    }
  }
})

// A run of retaining wall can expose one course or a series of steps.
// The plan endpoints define both the rendered wall and its collision box.
function gardenEdge(x,z,u,v,heights,tint=buff,skin=stone,cap=tint){
  const length=Math.hypot(u-x,v-z),angle=Math.atan2(z-v,u-x)
  const w=length/heights.length,n=Math.ceil(w/2.4)
  return {
    collide(solid){solid((x+u)/2,(z+v)/2,length,.34,angle)},
    draw(m,b,near){
      if(near)return
      m.place(shift(b,x,z,angle))
      for(const [i,h] of heights.entries()){
        const a=i*w,y=h-.065
        for(const s of [-1,1]){
          const d=s*.15,p=s>0?a:a+w
          for(let j=0;j<n;j++){
            const l=p+s*j*w/n,r=p+s*(j+1)*w/n
            m.face([l,-.043,d],[r,-.043,d],[r,y,d],[l,y,d],skin,tint)
          }
          m.face([p,-.043,-d],[p,-.043,d],[p,y,d],[p,y,-d],skin,tint)
        }
        m.box(a+w/2,y,0,w,.065,.34,cap)
      }
    }
  }
}

// Match the near-only stair flight and keep the center clear to the door.
function stepRails(x,z,y,tint=charcoal,joined=false){
  const n=Math.ceil(y/.182),end=z+.297*(n-1)-.233
  const start=z+(joined?-.15:.12),w=tint===white?.078:.047
  const half=joined?.785:.75,sides=[x-half,x+half]
  return {
    collide(solid){for(const u of sides)solid(u,(start+end)/2,w,end-start+w)},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      const {rod}=sculpture(m,0,0)
      for(const u of sides){
        rod([u,y+.86,start],[u,.86+y/n,end],w/2,w/2,tint,4)
        for(const t of joined?[.25,.75,1]:[0,1/3,2/3,1]){
          const h=y*(1-t)+t*y/n
          m.box(u,h-.21,start+t*(end-start),w,1.09,w,tint)
        }
      }
    }
  }
}

function bench(x,z,w,y=0,frame=charcoal){
  return {
    collide(solid){solid(x,z,w,.52)},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const u of [x-w/2+.022,x+w/2-.022]){
        m.box(u,y,z-.238,.044,.86,.044,frame)
        m.box(u,y,z+.238,.044,.61,.044,frame)
        m.box(u,y+.6,z,.044,.038,.52,frame,0,0,true)
      }
      m.box(x,y+.394,z,w-.06,.062,.49,y?0xbfb097:frame,0,0,true)
      m.box(x,y+.83,z-.238,w-.058,.043,.044,frame,0,0,true)
      for(let i=-2;i<=2;i++)m.box(x+w*i/6,y+.452,z-.238,.026,.38,.024,charcoal)
    }
  }
}

// The knee braces sit on the two existing posts, above head height.
// The darker cross tie and struts sit against the garage gable.
const kneeBraces={
  draw(m,b,near){
    if(!near)return
    m.place(b)
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1])rod([2.23+s*1.78,2.02,6.54],[2.23+s*1.24,2.93,6.54],.089,.089,0xb49d7c,4)
  }
}
const garageTruss={
  draw(m,b,near){
    if(!near)return
    m.place(b)
    const {rod}=sculpture(m,0,0)
    m.box(8.86,4.98,2.98,3.68,.12,.14,charcoal)
    for(const u of [-1.08,0,1.08])
      rod([8.86,5.04,2.98],[8.86+u,6.63-Math.abs(u)*.9,2.98],.083,.083,charcoal,4)
  }
}

export function yard(h){
  const parts=lots[h.x+','+h.z]
  if(!parts)return null
  return {
    draw(m,b,near){
      for(const p of parts)p.draw(m,b,near)
      m.place(b)
    },
    collide(solid,post){
      for(const p of parts)p.collide?.(solid,post)
    }
  }
}

const lots={
  '1026.04,-58.65':[
    gardenEdge(-15.17,-5.72,-15.38,1.76,[.8],0x895545,brick,buff),
    gardenEdge(-15.38,1.76,-20.08,10.33,[.79,.79,.79,.34,.34],0x895545,brick,buff),
    gardenEdge(-12.11,8.59,-14.31,12.73,[.29],0x895545,brick,buff)],
  '1093.18,121.08':[pier(9.1,11.24,.72,.95,null,brick,0x825342),goal(21.86,-1.12,-.68)],
  '1162.98,145.75':[kneeBraces],
  '1196.37,343.97':[goal(-22.58,2.49,1,'fan')],
  '1718.54,-60.67':[garageTruss,
    gardenEdge(15.39,12.58,18.33,12.87,[.28],0x875143,brick),
    gardenEdge(18.33,12.87,21.14,9.92,[.29],0x875143,brick),
    gardenEdge(21.14,9.92,22.48,5.93,[.3],0x875143,brick),
    gardenEdge(22.48,5.93,25.57,.05,[.61],0x875143,brick)],
  '1601.19,-81.33':[pier(-11.38,9.15,.45,.99,charcoal),pier(17.84,7.4,.45,.99,charcoal),
    gardenEdge(10.23,-2.38,18.02,-2.38,[.6],0x7f3e34,brick),
    gardenEdge(18.02,-2.38,18.22,4.87,[.61,.9],0x7f3e34,brick),
    gardenEdge(18.22,4.87,17.84,7.2,[.89],0x7f3e34,brick),
    gardenEdge(17.84,7.6,18.02,16.97,[.55],0x7f3e34,brick)],
  '2123.14,-60.59':[stepRails(4.52,6.39,1.24,0xcab480,true)],
  '1259.19,555.83':[gardenEdge(-28.86,-6.02,-17.7,-6.02,[1.02],0x7e4438,brick,0x905549),
    pier(-23.28,-6.02,.5,1.42,0xb59a6b,brick,0x7e4438)],
  '1578.04,-51.41':[bench(-11.1,7.7,1.23)],
  '1984.45,337.02':[flowerBoxes([[4.78,10.71],[8.08,11.21]]),stepRails(-2.92,8.56,.92)],
  '1963.73,405.89':[goal(-17.11,4.98,1),stepRails(3.48,6.4,1.19)],
  '1923.05,410.98':[goal(-13.26,-5.95,0),stepRails(3.16,8.97,.92,iron,true),
    gardenEdge(-18.94,-5.6,-18.94,6.2,[.956],0x874e3e,brick),
    gardenEdge(-18.94,6.2,-18.94,10.1,[.776,.596,.416],0x874e3e,brick)],
  '1883.76,412.25':[gardenEdge(-20.05,-7.8,-20.05,15.5,[1.126],0x71685d)],
  '2023.2,-26.32':[bench(-1.55,9.7,1.08,.68,white),bench(4.04,9.7,1.08,.68,white)],
  '1910.67,-11.5':[stepRails(3.99,7.64,1.12,white,true)],
  '1411.28,189.32':[goal(6.72,16.4,-1,'light'),plantingBed(-11.95,14.55),
    gardenEdge(-2.85,15.82,-1.32,15.95,[.62]),
    gardenEdge(-1.44,15.88,-.61,17.05,[.51]),
    gardenEdge(-.66,16.98,.45,21.43,[.39,.23])],
  '1514.86,477.47':[gardenEdge(18.25,2.46,17.35,10.69,[.18,.31,.43],0x91745c)],
  '1514.55,607.98':[gardenEdge(-19.13,13.9,-17.36,22.55,[1.07,.81,.55,.29])],
  '1670.46,363.06':[gardenEdge(6.23,9.07,12.8,9.07,[.27,.53,.79,1.05],0xbaac94)],
  '1387.02,411.96':[cedarCourt,gardenEdge(18.34,-2,18.34,18,[.77],0xbfa783,brick,0xcdb896)],
  '1208.24,77.9':[plantingBed(-8.17,21.91,1.46,.067,0x784535),plantingBed(5.44,21.36,1.61,.067,0x784535)],
  '1346.39,186.74':[flowerBoxes([[-5.46,10.09],[-2.2,10.09]],0x9aaa46)],
  '1392.01,285.27':[cedarPorch],
  '1048.23,115.16':[goal(-20.36,-.1,1,'portable')],
  '1109.59,328.13':[goal(13.78,-13.81,0)],
  '1580.71,256.43':[goal(18.09,9.08,-1,'portable')],
  '1639.44,453.53':[goal(20.88,.93,-1)],
  '1472.53,543.46':[goal(18.27,3.22,-1)],
  '1627.51,363.59':[goal(-25.98,1.12,1,'fan')],
  '1646.62,722.92':[goal(-19.83,1.35,1)],
  '1637.74,-110.07':[goal(19.4,5.18,-1)],
  '1360.98,16.51':[goal(20.17,3.88,-1)],
  '1567.82,-132.99':[plantingBed(-8.39,17.73,1.68,.13)],
  '1593.66,-157.95':[goal(-10.4,2.54,-1.5,'gray'),
    plantingBed(-14.99,17.67,1.32,.1),plantingBed(-.82,23.09,1.48,.11),
    plantingBed(12.49,17.64,1.29,.1)],
  '1391.44,-94.61':[gardenLight(11.31,3.1,1.57,true)],
  '1423.28,42.31':[gardenLight(-14.88,6.67,1.88,false,white)],
  '2097.08,296.76':[goal(-16.35,-.1,0,'portable')],
  '1906.39,103.38':[goal(20.59,-2.08,-1)],
  '1836.14,-126.55':[goal(-14.13,1.64,0,'portable')],
  '2069.27,370.93':[goal(-20.5,2.3,1)],
  '1793.55,-28.59':[goal(-20.4,6.5,1)],
  '1874.05,45.71':[pier(-12.59,21.66,.53,1.04,0xb8b6ae)],
  '2024.71,325.48':[gardenLight(2.2,13.2,1.95)],
  '1873.71,257.62':[pier(20.05,2.3,.39,1.05,null,stone,buff),
    pier(17.45,13.3,.39,1.05,null,stone,buff),run([20.05,2.3],[17.45,13.3],'rail')],
  '1969.4,158.38':[
    ...wall([[-2.6,12.8],[-2.94,14.86],[-5.4,15.68],[-7.84,16.81],[-10.28,17.8]],'border',0x75382f),
    ...wall([[.1,12.83],[.01,15],[2.64,16.03],[4.48,17.85],[5.59,18.97]],'border',0x75382f)],
  '2039.45,134.79':[pier(12.23,24.72,.48,1.2,charcoal,brick,red,.76),
    pier(16.27,20.85,.48,1.2,charcoal,brick,red,.76)],
  '2042.2,248.22':wall([[18.29,-2.1],[18.29,5.21],[18.13,12.7],[17.82,16.7]],'scallop',0x834c3a),
  '2016.24,69.89':wall([[21.43,-2.1],[21.51,5.58],[21.44,10.3],[20.98,15.2],[20.77,19.88]],'straight',0x813f32),
  '1999.9,402.71':[goal(-21.68,5.98,1)],
  '1571.94,-8.32':[goal(-15.83,-1.65,0,'portable')],
  '1728.53,187.84':[porchFlag],
  '1913.2,-84.14':[rooster],
  '1952.72,-98.09':[pier(-2.15,11.35,.62,1.01,null,stone,buff),pier(.7,11.98,.62,1.01,null,stone,buff)]
}
