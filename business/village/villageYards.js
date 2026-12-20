import {black,iron,shift,turn,white} from '../kit.js'

// All points use the house frame. Fence runs and their colliders use the
// same endpoints, including the angled returns at the two corners.
const fences=[
  [-408.66,1.78,0x988676,'wood',[[-32.3,-7],[-13.1,-7]]],
  [-310.08,1.72,0x948673,'wood',[[6.02,1.05],[10.76,1.05],[11.09,-7.26],[6.21,-12.15]]],
  [-375.93,1.76,0xe7e4dd,'vinyl',[[8.57,-12],[8.57,12.3]]],
  [-215.21,1.59,0x957d62,'wood',[[6.89,.9],[16.15,.4]]],
  [-303.68,1.78,0xefeee6,'vinyl',[[6.67,-2.68],[13.7,-2.68],[18.87,-18.09]]],
  [-269.24,1.78,0x887e70,'wood',[[-6.76,-5.1],[-10.65,-5.1],[-6.29,-18.58]]],
  [-256.78,1.85,0xe8e6df,'lattice',[[3.68,2.8],[8.81,2.8]]],
  [-256.78,1.85,0xe8e6df,'lattice',[[-3.68,3.58],[-7,3.58]]],
  [-221.8,1.85,0x907c65,'wood',[[7.5,.94],[11.7,.94],[11.7,-14.05]]],
  [-189.99,1.43,0x887c69,'wood',[[-10.1,-6.34],[-10.1,-15.65]]],
  [-340.62,1.2,black,'iron',[[-6,2.8],[-16.9,2.8],[-27.6,-8.6],[-16,-10]]],
  [-229.27,1.74,0x87583c,'wood',[[-7.15,-1],[-19.01,0.49]]],
  [-210.54,1.75,0x79523e,'wood',[[-7.61,-3],[-15.5,0.26]]],
  [-210.54,1.67,0xe3dfd5,'vinyl',[[-15.5,0.26],[-18.31,1.5]]],
  [-185.97,1.05,0xefeadd,'picket',[[-8.27,-4],[-26.16,-0.96]]],
  [-157.52,1.05,0xeeeada,'picket',[[-6.18,-2],[-10.35,-1.46]]],
  [-157.52,1.73,0x72513b,'wood',[[-10.35,-1.46],[-17.11,-0.58]]],
  [-140.31,1.7,0x826b55,'wood',[[-5.97,-3],[-15.71,-1.55]]],
  [-123.64,1.71,0x896f57,'wood',[[-8.14,-3],[-17.59,-5.71]]],
  [-199.97,1.75,0x957e66,'wood',[[6.59,6.3],[10.8,8.88]]],
  [-199.97,1.75,0xa8815e,'wood',[[10.8,8.88],[20.08,7.01]]],
  [-181.29,1.7,0xac7957,'wood',[[9.78,0],[22.8,-3.99]]],
  [-156.42,1.76,0x8c6c51,'wood',[[9.8,-5.18],[10.7,-11.5]]]
]
const goals=new Map([
  [-199.97,[5.3,18.02,-turn,'portable']],
  [-181.29,[-18.36,-2.02,0,'adjustable']],
  [-230.75,[6.55,13.45,-turn,'fixed']]
])

// Narrow strips are visible from both yards, without boxing every picket.
function strip(m,a,b,c,d,color,skin=0){
  m.face(a,b,c,d,skin,color)
  m.face(b,a,d,c,skin,color)
}
function fence(m,w,h,color,type){
  const n=Math.ceil(w/2.45),left=-w/2,step=w/n
  const ironwork=type==='iron',pickets=type==='picket',lattice=type==='lattice'
  const post=ironwork?.071:.119
  for(let j=0;j<=n;j++){
    const x=left+step*j
    m.box(x,-.025,0,post,h+.066,post,color)
    if(lattice||type==='vinyl')m.box(x,h+.041,0,.165,.053,.165,color)
  }
  if(ironwork||pickets){
    for(const y of [.12,h-(pickets?.2:.058)])m.box(0,y,-.018,w,.048,.05,color)
    const count=Math.ceil(w/.175),half=pickets?.046:.018
    for(let i=0;i<count;i++){
      const x=left+(i+.5)*w/count
      strip(m,[x-half,.058,.012],[x+half,.058,.012],[x+half,h,.012],[x-half,h,.012],color)
    }
    return
  }
  const top=lattice?h-.3:h
  for(let j=0;j<n;j++){
    const x=left+step*j
    strip(m,[x,.025,0],[x+step,.025,0],[x+step,top,0],[x,top,0],color,63)
  }
  if(type==='wood')return
  for(const y of [.043,top-.078])m.box(0,y,0,w,.08,.087,color)
  if(!lattice)return
  m.box(0,h-.066,0,w,.066,.088,color)
  for(let x=left;x+.245<=w/2;x+=.144)for(const s of [-1,1]){
    const u=x+(s>0?0:.215),v=u+.215*s,z=s*.006
    strip(m,[u,top,z],[u+.028,top,z],[v+.028,h-.06,z],[v,h-.06,z],color)
  }
}
function goal(m,type){
  const portable=type==='portable',fixed=type==='fixed'
  const arm=portable?.36:fixed?.78:.66,trim=portable?black:white
  const pole=fixed?.176:.09,w=portable?1.31:1.58
  m.box(0,-.025,0,pole,3.12,pole,iron)
  if(portable)m.box(0,-.015,-.49,.78,.155,1.21,black)
  else m.box(0,-.024,0,.39,.062,.39,0xb7ada1,66)
  // Open backboard with two cantilever braces and a white target.
  for(const y of [2.9,3.74])m.box(0,y,arm,w,.057,.061,trim)
  for(const s of [-1,1]){
    m.box(s*(w-.055)/2,2.94,arm,.055,.81,.061,trim)
    const x=s*.04
    strip(m,[x,2.57,0],[x,2.68,0],[x,3.16,arm],[x,3.05,arm],black)
    if(portable)strip(m,[x,.55,0],[x,.59,0],[x,.14,-.82],[x,.14,-.75],black)
  }
  for(const y of [3.035,3.395])m.box(0,y,arm,.56,.036,.025,white)
  for(const x of [-.265,.265])m.box(x,3.07,arm,.032,.33,.025,white)
  const red=0xbc3e24
  m.box(0,3,arm+.113,.12,.052,.19,red)
  const n=12
  const point=(i,r,y)=>[r*Math.cos(2*Math.PI*i/n),y,arm+.378+r*Math.sin(2*Math.PI*i/n)]
  for(let i=0;i<n;i++){
    const a=point(i,.246,3.05),b=point(i+1,.246,3.05)
    m.face(a,b,point(i+1,.246,3.012),point(i,.246,3.012),0,red)
    strip(m,point(i,.212,3.05),point(i+1,.212,3.05),b,a,red)
    for(const s of [-1,1])
      strip(m,point(i,.228,3.025),point(i+.12,.228,3.025),
        point(i+s+.16,.129,2.65),point(i+s,.129,2.65),white)
  }
}
function lantern(m){
  m.box(0,-.025,0,.075,1.44,.075,black)
  m.box(0,1.37,0,.208,.043,.208,black)
  m.box(0,1.41,0,.165,.25,.165,0xfff4d9)
  for(const s of [-1,1])for(const t of [-1,1])m.box(s*.088,1.41,t*.088,.02,.25,.02,black)
  m.box(0,1.66,0,.296,.042,.296,black)
  m.box(0,1.702,0,.153,.073,.153,black)
}
// At the Shawnee bend the handrail runs along the lawn side of the walk.
// The grate is flush in the verge and the riprap sits behind the rail.
function drain(m,b){
  m.place(shift(b,-9.31,20.85,.089))
  for(const x of [-1.79,.38,1.79])m.box(x,-.025,0,.049,1.23,.049,0x575b58)
  for(const y of [.565,1.16])m.box(0,y,0,3.61,.047,.046,0x626460)
  m.box(.08,-.028,-.82,3.67,.082,1.49,0xbcb5aa,66,73)
  m.box(0,-.025,-.081,3.65,.151,.16,0xc4bdb1,66)
  for(let i=0;i<37;i++){
    const x=(i%9-4)*.405+.087*Math.cos(i*5),z=-.335-.286*Math.floor(i/9)+.054*Math.sin(i*7)
    const apex=[x+.078*Math.cos(i),.138+.097*Math.abs(Math.cos(i*3)),z+.05]
    const p=k=>[x+.256*Math.cos(k*turn+i),.055,z+.232*Math.sin(k*turn+i)]
    for(let j=0;j<4;j++)m.face(p(j+1),p(j),apex,null,0,[0x979590,0xd4d2ca,0xa7a7a1,0xbdbcb9][(j+i)%4])
  }
  m.place(shift(b,-7.36,23.62,.105))
  m.box(0,-.024,0,1.18,.034,.84,0x353937)
  for(let i=-5;i<=5;i++)m.box(i*.103,.01,0,.057,.013,.8,0x777971)
}
export function yard(house){
  const {x,z}=house
  if(x===-156.42&&z!==-940.47)return
  const runs=[],hoop=goals.get(x),light=x===-230.75,culvert=x===-288.28
  for(const [key,h,tint,type,path] of fences)if(key===x){
    for(let i=1;i<path.length;i++){
      const [u,v]=path[i-1],[a,b]=path[i]
      runs.push([(u+a)/2,(v+b)/2,Math.atan2(v-b,a-u),Math.hypot(a-u,b-v),h,tint,type])
    }
  }
  if(!runs.length&&!hoop&&!culvert)return
  return {
    draw(m,b,near){
      if(!near)return
      for(const [u,v,a,w,h,tint,type] of runs){
        m.place(shift(b,u,v,a))
        fence(m,w,h,tint,type)
      }
      if(hoop){
        m.place(shift(b,hoop[0],hoop[1],hoop[2]))
        goal(m,hoop[3])
      }
      if(light){
        m.place(shift(b,-.26,9.56))
        lantern(m)
        m.place(b)
        m.box(-4.47,-.025,5.53,3.86,1.16,.157,0x784d41,80)
        m.box(-4.47,1.135,5.53,3.89,.076,.219,0x60423a)
      }
      if(culvert)drain(m,b)
      m.place(b)
    },
    collide(solid,post){
      for(const [u,v,a,w] of runs)solid(u,v,w+.075,.117,a)
      if(hoop)post(hoop[0],hoop[1],.1)
      if(hoop?.[3]==='portable')solid(5.79,18.02,1.21,.78)
      if(light)post(-.26,9.56,.082)
      if(culvert)solid(-9.31,20.85,3.63,.093,.089)
    }
  }
}
