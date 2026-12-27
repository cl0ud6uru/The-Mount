import {turn,white,iron,shift,rectangle,concrete,panel,panes,courses,gable,hip,vent} from '../kit.js'
import {finish} from '../village/finishes.js'
import {sculpture} from '../../sissyPatio.js'

// First Baptist, viewed from North Bardstown. The two original entrances of
// the education building flank the gable. The newer annex is one bay farther back.
const school=front=>shift(front,32.57,-6.55,-.054)
const returns=[-10.01,10.01],stone=0xb9ad97,slate=0x79797b
export const schoolBrick=0x984e40
const awning=front=>shift(front,-11.77,-8.39,-turn+.052)
export const annexEntry=front=>shift(front,49.94,-14.73)

// The arched sash has a white reveal and a half-round fan above the sill.
// Use the wall itself around the head, so the surrounding brick stays continuous.
function arch(m,x,y,z,w,h){
  const r=w/2,Y=y+h-r
  panes(m,x,y,z,w,h-r,2,white,Math.round(h/1.13),86)
  for(let i=0;i<10;i++){
    const arc=(j,r,d)=>[x+Math.cos(j*Math.PI/10)*r,Y+Math.sin(j*Math.PI/10)*r,z+d]
    m.face([x,Y,z+.06],arc(i,r,.06),arc(i+1,r,.06),null,0,i%2?0x647173:0x767a79)
    m.face(arc(i,r+.035,.084),arc(i+1,r+.035,.084),arc(i+1,r-.075,.084),arc(i,r-.075,.084),0,white)
  }
  m.box(x,y-.07,z+.054,w+.19,.1,.23,white)
}

export function churchWall(m,f,front,len,base,wall,main){
  const dx=f.x-front.x,dz=f.z-front.z,c=Math.cos(front.angle),s=Math.sin(front.angle)
  const x=dx*c-dz*s,z=dx*s+dz*c
  const nave=!main&&Math.abs(x)<15&&len>26&&z>-34
  m.place(f)
  // The sanctuary has buff brick, shaded under the portico. The school
  // across the court is redder, and the more recent annex a lighter orange.
  const tint=main?0x996851:nave?0xb77d63:x>43?0xc47b59:schoolBrick
  courses(m,0,base,0,len,wall-base,tint,finish.brick,2.52)
  if(main)return
  if(nave){
    const n=x<0?7:5
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*(len-3)/n
      arch(m,u,3.48,.065,1.43,4.95)
      if(x<0?i!==n-1:i!==0)panes(m,u,.21,.054,.98,1.33,1,white,2,87)
    }
    for(let i=0;i<=n;i+=2)m.box((i-n/2)*(len-3)/n,.06,.065,.116,wall-.27,.127,0x584d47)
    m.box(0,wall-.35,.054,len,.35,.3,white)
    return
  }
  // Keep the stone and window composition on the main gable independent.
  if(z>-9||len<5)return
  const frontAnnex=x>46&&z>-19
  const n=Math.max(1,Math.round(len/(z<-64?7.2:5.68)))
  for(let i=0;i<n;i++){
    const u=(i+.5-n/2)*len/n
    if(frontAnnex&&x+u<54)continue
    if(z<-59&&i%3===1)continue
    for(const y of [1.09,5.64])panes(m,u,y,.06,Math.min(2.69,len/n*.62),y>5?1.69:2.19,3,0xbbb4a6,2,87)
  }
  if(frontAnnex)for(let i=0;i<3;i++){
    const u=-len/2+7.2+i*2.23
    m.box(u,8.47,.044,1.77,1.49,.117,0x995740)
    m.box(u,8.57,.104,1.56,1.29,.035,0xa46146)
  }
  m.box(0,wall-.179,.023,len+.048,.18,.17,0xb99780)
}

function stair(m,f){
  const landing=1.456
  m.place(f)
  m.box(0,-.013,-4.436,4.61,landing,8.91,stone,4)
  m.box(0,landing-.04,-4.44,4.625,9.35,8.9,schoolBrick,finish.gable)
  courses(m,0,landing,.021,4.65,9.33,schoolBrick,finish.brick,2.52)
  m.box(0,10.59,-4.41,4.96,.37,9.3,white)
  m.place(shift(f,0,-4.44,turn))
  hip(m,0,0,9.47,5.12,11.03,1.32,slate,finish.hip)
  m.place(f)
  arch(m,0,6.61,.095,1.35,2.25)
  m.box(0,landing,.066,1.76,2.91,.145,white)
  panel(m,0,landing+.04,.151,1.45,2.42,finish.door)
  panes(m,0,2.83,.178,.91,.88,2,white,3,87)
  panes(m,0,3.96,.116,1.42,.34,3,white,1,87)
  m.box(.57,2.4,.239,.082,.14,.081,iron)
  m.box(0,0,1.014,4.18,landing,2.043,stone,concrete,concrete)
  for(let i=0;i<8;i++)m.box(0,0,2.2+.312*i,4.16,(8-i)*.18,.315,stone,concrete,concrete)
  const {rod}=sculpture(m,0,0)
  for(const s of [-1,1]){
    for(const z of [.31,1.84]){
      const x=s*1.69
      rod([x,landing,z],[x,4.69,z],.161,.123,white,8)
      for(const y of [landing,4.55])m.box(x,y,z,.414,.19,.414,white)
    }
    const x=s*1.997
    for(const i of [0,3.5,7])m.box(x,1.409-i*.18,2.2+.312*i,.058,1.035,.058,iron)
    for(const y of [.22,.97])rod([x,1.44+y,2.2],[x,.18+y,4.384],.035,.035,iron,5)
  }
  m.box(0,4.689,1.08,4.47,.227,2.23,white,0,0,true)
  gable(m,0,1.08,4.73,2.58,4.91,.825,0x434348,white)
  m.face([-1.62,5.01,2.227],[1.62,5.01,2.227],[0,5.58,2.227],null,0,0x6d6664)
}

export function churchWings(m,front){
  const wing=school(front)
  for(const x of returns)stair(m,shift(wing,x,-.81))
  m.place(wing)
  m.box(0,0,-20.98,22.72,11.116,10.49,schoolBrick,finish.gable)
  hip(m,0,-21,23.26,11.02,11.24,3.34,slate,finish.hip)
  // The west door opens under a barrel canopy facing the side drive.
  m.place(awning(front))
  panel(m,0,.034,.145,1.8,2.4,68)
  for(const x of [-1.47,1.47])for(const z of [.2,5.26])m.box(x,0,z,.099,2.66,.099,0xb9b4ae)
  for(let i=0;i<10;i++){
    const p=(j,z,d=0)=>[1.65*Math.cos(j*Math.PI/10),2.61+.846*Math.sin(j*Math.PI/10)+d,z]
    m.face(p(i,5.54),p(i,-.23),p(i+1,-.23),p(i+1,5.54),0,0x615e60)
    m.face(p(i+1,5.54,-.072),p(i+1,-.23,-.072),p(i,-.23,-.072),p(i,5.54,-.072),0,0x545454)
    m.face(p(i,5.54),p(i+1,5.54),p(i+1,5.54,-.072),p(i,5.54,-.072),0,0x403f42)
  }
  m.place(front)
  for(const [x,z,w,d] of [[22,-59,2.94,2.01],[36.7,-59,2.36,2.12],[30.4,-40,1.39,1.69],
    [34.1,-40,1.54,1.63],[37.3,-40,2.16,2.04],[62,-21,3.48,2.05],[66,-32,3.7,2.2],[52,-27,2.38,2.19]])
    vent(m,x,11.103,z,w,d,.96)
}

export function churchColliders(b,circle,polygon){
  const [x,z]=b.p[11],[u,v]=b.p[10]
  const front={x:(x+u)/2,z:(z+v)/2,angle:-Math.atan2(v-z,u-x)}
  const wing=school(front)
  for(const x of returns){
    polygon(rectangle(wing,x,-5.246,4.62,8.91))
    polygon(rectangle(wing,x,1.48,4.17,4.58))
  }
  polygon(rectangle(wing,0,-20.98,22.72,10.49))
  polygon(rectangle(annexEntry(front),0,2.84,6.97,5.7))
  for(const x of [-1.47,1.47]){
    const post=shift(awning(front),x,5.26)
    circle(post.x,post.z,.085)
  }
}
