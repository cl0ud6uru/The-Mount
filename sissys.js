// 580 N Bardstown. The first long wall in the survey sets the axes here.
// Its projecting roof is open on three sides. Only the trailer, posts,
// fixtures and actual walls block walking and driving.
import * as T from 'three'
import {surface} from './pavement.js'
import {drawPatio,addPatioColliders,addPatioArt,drawWelcomeStack,sculpture,picnic} from './sissyPatio.js'
import {drawDining,addDiningArt,addDiningColliders} from './sissyDining.js'
import {addCourtArt} from './sissySigns.js'

const frame={x:-219.12,z:-332.70,angle:-Math.atan2(15.44,4.73)}
export {frame as courtFrame}
// The ten surveyed stalls beside the banner fence have their own paint
// and occupancy. Keep the rest of the town's parking generator unchanged.
export const isCourtStall=(x,z,angle)=>angle===.30842&&x>=-212.84&&x<=-187.41&&z>=-301.3&&z<=-293.2
const red=0x9a303b, wall=0x48464e, trim=0x372f32, charcoal=0x29242b, steel=0xc9c7bd,
  snow=0xfffaf1, rubber=0x201e20, burgundy=0x802832, wood=0x896344, gold=0xd9ad5f
const trailer={x:19.06,z:7.49,w:7.82,d:2.46}
const marquee={x:23.82,z:13.47,angle:-1.27}
const pylon={x:41.96,z:10.58,angle:-1.34}
const turn=Math.PI/2
const match=b=>b.x===-212.34 && b.z===-325.03
const point=(x,z,base=frame)=>[base.x+x*Math.cos(base.angle)+z*Math.sin(base.angle),
  base.z-x*Math.sin(base.angle)+z*Math.cos(base.angle)]
function at({x,z,angle=0}){
  const [u,v]=point(x,z)
  return {x:u,z:v,angle:frame.angle+angle}
}

export function sissyPaving(tile,quad){
  tile(frame.x,frame.z)
  const patch=(p,y,color,finish)=>quad(...p.map(([x,z])=>point(x,z)),y,color,finish)
  const lot=(x,X,z,Z,edge=Z,color=0x89837b)=>patch([[x,z],[X,z],[X,edge],[x,Z]],-.011,color,surface.old)
  lot(-4.5,14.37,-10,17.98,17.04)
  lot(14.37,42.14,-10.94,17.04,14.79)
  lot(12.59,42.14,-25.5,-10.94,-10.94,0x888279)
  lot(30.8,42.14,-31,-25.5,-25.5,0x8a8177)
  const line=(x,z,X,Z,w=.068,color=0xcfa761)=>{
    const l=Math.hypot(X-x,Z-z),u=(Z-z)*w/(2*l),v=(x-X)*w/(2*l)
    patch([[x-u,z-v],[x+u,z+v],[X+u,Z+v],[X-u,Z-v]],.003,color,surface.paint)
  }
  for(const x of [1,6.17,10.6])line(x,.05,x,4.86)
  line(10.6,4.86,14.39,5.03)
  line(10.6,4.86,10.8,15.4)
  line(28.15,1.04,33.15,6.04)
  line(33.15,6.04,33.22,14.8)
  for(let i=0;i<=10;i++){
    const z=7.01-i*2.96
    line(36.92,z,42.01,z)
  }
  for(const [x,z,s] of [[5.28,12.32,-1],[13.14,12.32,1],[28.4,12.14,-1],[25.86,4.57,-1]]){
    line(x,z,x,z+s*1.46,.46,gold)
    patch([[x-.83,z+s*1.34],[x+.83,z+s*1.34],[x,z+s*2.28],[x,z+s*2.28]],.004,gold,surface.paint)
  }
}

function shop(m,near){
  if(!near){
    m.box(11.7,-.05,-5.465,23.4,3.91,10.93,wall,63)
    m.box(-.31,-.04,-12.83,9.22,3.25,6.3,wall,63,3)
    m.box(8.43,-.04,-12,8.3,3.25,2.14,wall,63,3)
    // Continuous low pitch over the former garage and south dining wing.
    const ridge=-5.465
    for(const s of [-1,1]){
      const z=ridge+s*5.985,x=s>0?-.55:23.4,X=s>0?23.4:-.55
      for(let j=0;j<4;j++){
        const a=x+(X-x)*j/4,b=x+(X-x)*(j+1)/4
        m.face([a,3.9,z],[b,3.9,z],[b,5.5,ridge],[a,5.5,ridge],1,0x59565d)
      }
      m.box(11.42,3.7,z,23.96,.2,.115,red,0,0,true)
      // Cap both slopes at the exposed north end, including the overhang.
      const p=s>0?ridge:z,q=s>0?z:ridge,H=t=>t===ridge?5.5:3.9
      m.face([-.55,H(p)-.17,p],[-.55,H(q)-.17,q],[-.55,H(q),q],[-.55,H(p),p],0,red)
      m.face([-.55,3.72,p],[-.55,3.72,q],[-.55,5.34,ridge],null,63,wall)
      m.face([-.55,3.72,p],[23.4,3.72,p],[23.4,3.72,q],[-.55,3.72,q],0,trim)
    }
    m.face([23.4,3.86,.42],[23.4,3.86,-11.35],[23.4,5.47,ridge],null,63,wall)
    // Open lean-to at the yard gate north of the restaurant.
    m.face([-4.48,2.5,-6.71],[.04,3.15,-6.71],[.04,3.15,-10.38],[-4.48,2.5,-10.38],2,0x5c5551)
    m.face([.04,3.15,-6.71],[-4.48,2.5,-6.71],[-4.48,2.387,-6.71],[.04,3.037,-6.71],0,red)
    for(const z of [-6.87,-9.53])m.box(-4.33,.008,z,.106,2.51,.11,trim)
    m.box(11.7,.01,.029,23.43,.14,.1,burgundy)
    for(const x of [3.68,13.1]){
      m.box(x,.085,.016,x<5?5.43:3.55,2.75,.04,0x47444d)
    }
    // The shallow cross gable cantilevers over the two service windows.
    const a=[15.98,3.88,8.72],b=[23.62,3.88,8.72],r=[19.8,5.13,8.72]
    const lower=([x,y,z])=>[x,y-.18,z]
    for(const [p,q] of [[a,r],[r,b]]){
      const u=[p[0],p[1],p===r?-4.19:-.14],v=[q[0],q[1],q===r?-4.19:-.14]
      m.face(p,q,v,u,1,0x4a4750)
      m.face(lower(p),lower(q),q,p,0,red)
      m.face(lower(q),lower(v),v,q,0,red)
      m.face(lower(u),lower(p),p,u,0,red)
    }
    m.face(lower(a),lower(b),lower(r),null,63,wall)
    m.box(19.8,3.655,4.35,7.52,.066,8.71,0x40373b,0,0,true)
    for(const x of [17.41,22.19]){
      m.box(x,3.396,4.16,.13,.28,8.32,burgundy,0,0,true)
      m.box(x,0,5.77,.19,3.56,.19,burgundy)
    }
    m.box(19.8,3.14,5.77,6.02,.27,.21,burgundy,0,0,true)
    return
  }
  // Vertical grooves in the siding with a shadow line under the eaves.
  for(let i=0;i<=123;i++){
    const x=.05+i*.189
    m.box(x,.13,.004,.015,3.59,.011,0x37363e)
  }
  m.box(11.7,3.62,.043,23.4,.092,.087,trim)
  for(const x of [3.68,13.1]){
    for(let j=0;j<14;j++)m.box(x,.144+.188*j,.042,x<5?5.39:3.51,.013,.018,0x302e36)
    m.box(x,3.5,.077,.38,.2,.146,trim)
    m.box(x,3.53,.158,.29,.122,.018,0xddd9c0)
  }
  for(const x of [2.73,3.85,13.51]){
    m.box(x,.1,.083,1.111,2.14,.125,steel)
    m.box(x,.14,.163,.994,2.024,.063,snow)
    if(x<5)m.box(x,.329,.199,.79,1.64,.015,0xa6abb0,64)
    else {
      for(const y of [.27,1.02])for(const s of [-1,1])m.box(x+s*.211,y,.2,.34,.64,.014,0xe3dfd6)
      // Fanlight over the white walk-in door.
      const top=a=>[x+.323*Math.cos(a),1.794+.267*Math.sin(a),.209]
      for(let i=0;i<5;i++)m.face([x,1.794,.209],top((i+.042)*Math.PI/5),top((i+.958)*Math.PI/5),null,0,0x433f48)
    }
    m.box(x+(x<3?.4:-.4),1.039,.23,.064,.081,.059,trim)
    m.box(x,.008,.24,1.14,.083,.48,0xa19e91)
  }
  // Red shingled window hoods, a recessed entrance and porch fixtures.
  for(const [x,w] of [[16.9,2.69],[21.17,3.38]]){
    m.box(x,.17,.037,w,2.33,.085,0x3b3035)
    m.box(x,.36,.088,w-.18,1.84,.059,0x937f78,71)
    m.box(x,.25,.131,.14,2.12,.18,burgundy)
    m.face([x-w*.55,2.24,.65],[x+w*.55,2.24,.65],[x+w*.55,2.92,.038],[x-w*.55,2.92,.038],1,0xbd343f)
    m.box(x,2.18,.634,w*1.1,.087,.092,red)
  }
  for(const x of [18.49,21.18]){
    m.box(x,3.61,7.21,.58,.05,.54,steel,0,0,true)
    m.box(x,3.54,7.21,.37,.08,.37,0xffe9bf,0,0,true)
  }
  for(const s of [-1,1]){
    for(let i=0;i<16;i++){
      m.box(19.8+s*(.13+i*.234),4.984-i*.0766,8.76,.038,.043,.035,i%3?0xfdebd6:0x8888ff)
      m.box(19.8+s*3.788,3.5,1.17+i*.447,.024,.229,.102,[0x3a5c97,snow,red][i%3])
    }
  }
  picnic(m,21.61,2.24,0xbc584b)
  m.place(at({x:0,z:0,angle:-turn}))
  m.box(-3.5,.1,.055,1.17,2.17,.08,red)
  m.box(-6.08,.1,.055,1.17,2.17,.08,red)
  for(const x of [-3.5,-6.08])m.box(x+.4,1.02,.13,.08,.08,.079,steel)
  m.place(frame)
}

function kitchen(m,near){
  const {x,z,w,d}=trailer,F=z+d/2,L=x-w/2,R=x+w/2
  const hatches=[[19.42,1.24],[22.48,1.024]]
  const {rod,round}=sculpture(m,0,0)
  if(!near){
    m.box(x,.18,z,w,.24,d-.26,rubber)
    m.box(x,.337,z,w,2.325,d,0xa32a36)
    m.box(x,.302,z,w+.029,.139,d+.033,steel)
    m.box(x,2.633,z,w+.057,.095,d+.065,steel,0,0,true)
    for(const u of [L,R])for(const v of [F,F-d])m.box(u,.32,v,.072,2.393,.071,steel)
    for(const u of [17.68,20.22])m.box(u,2.726,8.05,.86,.587,.409,0xdfddd1)
    // The printed artwork stays visible beyond the detail cutoff.
    for(const [u,width] of hatches)m.box(u,1.24,F+.139,width+.063,.059,.341,steel,0,0,true)
    for(const [u,v,width,height] of [[15.863,9.29,.64,.964],[18.939,9.155,.653,.964],[21.24,9.41,2.24,1.495],[23.89,8.068,.68,1.06]]){
      m.box(u,.055,v,width+.055,height+.04,.068,rubber)
      for(const k of [-1,1])rod([u+k*width*.48,height,v],[u+k*width*.48,.019,v-.403],.027,.025,steel,4)
    }
    m.box(19.99,1.22,8.918,.222,.77,.052,0x423090)
    m.box(19.99,1.246,8.952,.181,.717,.026,0x28111d)
    return
  }
  // Conduit and outlet above the hot dog decals, just below the marker lamps.
  m.box(L+.194,2.468,F+.033,.021,.182,.025,steel)
  m.box(L+.194,2.35,F+.052,.131,.135,.061,steel)
  rod([L+.194,2.391,F+.082],[L+.194,2.391,F+.094],.024,.024,charcoal,8)
  for(const u of [L+.125,17.62,20.79,R-.125])m.box(u,2.664,F+.039,.061,.032,.024,0xc56427)
  for(let i=0;i<26;i++)m.box(L+.153+i*.3,.322,F+.024,.167,.087,.018,i%2?red:snow)
  for(const u of [19.785,20.692])for(const s of [-1,1]){
    const tire=(v,r,t,col)=>rod([u,.411,z+s*v],[u,.411,z+s*(v+t)],r,r,col,18)
    tire(1.03,.412,.26,rubber);tire(1.27,.226,.052,steel);tire(1.311,.129,.03,trim)
    tire(1.337,.076,.022,steel)
    for(let j=0;j<7;j++){
      const a=j*2*Math.PI/7
      m.box(u+.167*Math.cos(a),.395+.167*Math.sin(a),z+s*1.327,.032,.032,.02,trim)
    }
  }
  for(const s of [-1,1])m.box(20.235,.824,z+s*1.219,1.973,.086,.408,steel)
  // Both hatches have a deep serving shelf, raised stainless lid and sash.
  for(const [u,width] of hatches){
    m.box(u,1.43,F+.03,width,1.076,.081,steel)
    m.box(u,1.49,F+.08,width-.085,.942,.055,0x281d21)
    m.box(u+.16,1.507,F+.118,width*.54,.891,.042,0x847977,71)
    m.box(u+.12,1.51,F+.15,.038,.917,.063,snow)
    m.box(u,2.423,F+.3,width+.085,.063,.674,steel,0,0,true)
    for(const s of [-1,1]){
      const a=u+s*(width/2-.04)
      rod([a,2.04,F+.07],[a,2.419,F+.52],.013,.013,steel)
      rod([u+s*.32,1.084,F],[u+s*.32,1.246,F+.225],.014,.014,steel,4)
    }
  }
  // The order window has an extra sliding pane and a small chalk panel.
  m.box(19.14,1.496,F+.141,.024,.929,.042,steel)
  m.box(18.99,1.551,F+.133,.218,.762,.024,charcoal)
  for(let j=0;j<7;j++)m.box(18.99,2.233-.079*j,F+.149,.18-.019*(j%3),.01,.009,0xb8a294)
  m.box(18.99,1.595,F+.151,.185,.104,.01,snow)
  m.box(22.75,1.536,F+.151,.216,.187,.013,0xe7e5d9)
  m.box(22.711,1.557,F+.161,.094,.087,.01,0x829859)
  for(let i=0;i<10;i++){
    const u=18.964+i*.088,v=F+.151
    rod([u,1.3,v],[u,1.47,v],.032,.033,[0x2d468c,0x3b9061,0xa32433,0xe68937,0x722624][i%5])
    rod([u,1.465,v],[u,1.53,v],.032,.016,snow)
  }
  for(const u of [17.68,20.22]){
    m.box(u,2.69,8.06,.89,.052,.468,0x918b82)
    m.box(u-.092,2.774,8.27,.507,.495,.031,0xa6a79e,6)
    for(let j=-4;j<=4;j++){
      const span=2*Math.sqrt(.226**2-(j*.049)**2)
      m.box(u-.092+j*.049,3.02-span/2,8.296,.009,span,.012,steel)
      m.box(u-.092,3.02+j*.049,8.296,span,.009,.013,steel)
    }
    for(let j=0;j<6;j++)m.box(u+.247,2.77+j*.054,8.27,.186,.016,.025,0xa7a397)
  }
  rod([16.61,2.7,8],[16.61,2.92,8],.224,.204,steel,12)
  rod([16.61,2.92,8],[16.61,3.3,8],.36,.416,steel,12)
  for(let i=0;i<28;i++)m.box(L+.126+i*.28,2.6,F+.035,.037,.026,.027,i%4?0xb7b9ff:0xffbf81)
  m.box(L,.307,z,.079,.603,d-.06,steel)
  for(let i=0;i<2;i++){
    const u=L-.36-.303*i,v=z+.474
    rod([u,.014,v],[u,.53,v],.138,.152,steel,10)
    rod([u,.53,v],[u,.588,v],.148,.091,steel,10)
    m.box(u,.577,v,.146,.096,.126,steel)
  }
  for(const s of [-1,1])rod([L,.32,z+.86*s],[13.793,.32,z],.069,.071,rubber,5)
  for(const v of [6.692,7.084]){
    rod([L-.23,.393,v],[L-.23,1.064,v],.174,.168,snow,10)
    m.box(L-.23,1.048,v,.186,.116,.165,steel)
  }
  drawWelcomeStack(m,15.227,9.171)
  round(18.488,.227,9.257,.157,.238,.167,snow)
  round(18.485,.45,9.279,.143,.132,.139,rubber)
  for(const s of [-1,1])round(18.488+.119*s,.49,9.28,.059,.095,.089,rubber,6,4)
  round(18.49,.407,9.403,.075,.06,.063,snow)
  round(18.49,.425,9.456,.044,.032,.04,rubber)
  for(const s of [-1,1]){
    round(18.49+s*.066,.493,9.395,.021,.024,.018,snow)
    round(18.49+s*.077,.146,9.383,.055,.134,.051,trim)
  }
  round(18.409,.267,9.381,.066,.078,.033,rubber)
  m.box(19.67,.001,9.586,1.66,.024,.68,rubber)
  m.box(23.011,.77,9.377,1.38,.058,.598,snow,0,0,true)
  for(const u of [22.456,23.556])for(const v of [9.15,9.6])m.box(u,0,v,.036,.772,.036,trim)
  // Two pump dispensers on the folding table at the pickup hatch.
  for(let j=0;j<2;j++){
    const u=22.71+.174*j
    rod([u,.828,9.345],[u,.982,9.345],.072,.077,j?red:gold)
    rod([u,.982,9.345],[u,1.003,9.345],.079,.079,snow)
    m.box(u,.998,9.345,.023,.109,.026,snow)
    m.box(u+.024,1.09,9.345,.078,.023,.026,snow)
  }
}

function roadside(m,near){
  const {rod,round}=sculpture(m,0,0)
  if(!near){
    // A short red kerb with rounded ends separates the mail box from traffic.
    m.box(20.15,0,14.325,4.12,.139,1.55,0xb73c43)
    m.box(20.15,.139,14.325,4.12,.009,1.293,0x79723e)
    for(const x of [18.09,22.21]){
      rod([x,0,14.325],[x,.139,14.325],.775,.775,0xb73c43,18)
      rod([x,.139,14.325],[x,.149,14.325],.647,.647,0x79723e,18)
    }
    // Keep supports for the address, banners and marquee with the shell.
    m.box(21.003,.13,14.385,.093,1.076,.093,wood)
    m.box(21.003,1.09,14.405,.223,.172,.596,rubber)
    for(const h of [.106,1.596])m.box(42.16,h,-8.151,.049,.052,41.28,0x898784)
    m.box(42.175,.031,-8.15,.021,1.452,41.206,0x716e5c,5)
    m.box(28.225,.1,-25,13.978,1.49,.08,0x5b5a47,5)
    m.place(at(marquee))
    m.box(0,.314,0,3.32,1.37,.123,rubber)
    m.box(0,1.64,0,3.66,.209,.178,rubber)
    for(const x of [-1.432,1.432]){
      m.box(x,.003,0,.087,1.734,.105,rubber)
      for(const s of [-1,1])rod([x,.719,0],[x,0,s*.522],.036,.036,rubber,4)
    }
    m.place(at(pylon))
    m.box(0,0,0,.14,3.95,.148,charcoal)
    m.box(0,3.039,0,2.68,1.57,.39,charcoal,0,0,true)
    m.place(frame)
    return
  }
  // Thin gravel band outside the fence, with grass breaking through along it.
  for(let j=0;j<112;j++){
    const x=41.92+Math.sin(98*j)*.145,z=12.3-j*.315
    const y=.065+.048*Math.cos(j*11.2)
    for(const k of [-1,1])m.face([x,.016,z-.071*k],[x,.016,z+.071*k],
      [x-.07,y,z+.09*k],null,0,[0x69733e,0x878242,0x65612b][j%3])
  }
  // A folded pink feather flag rests on the narrow roadside island.
  const grass=0x77733f
  for(let j=0;j<137;j++){
    const x=17.86+(j*.7689)%4.62,z=13.79+(j*.3197)%1.07
    m.box(x,.15,z,.064,.015,.039,[grass,0xa29672,0x655a42][j%3])
  }
  for(let j=0;j<13;j++){
    const x=17.936+.216*j,z=14.245+.023*j
    const flag=(k,s)=>[x+.216*k,.201+.039*Math.sin(j+k),z+s*(.13+.019*(j+k))]
    m.face(flag(0,1),flag(1,1),flag(1,-1),flag(0,-1),0,
      [0xc33a6d,0x622532,0xda487c,0xde4378,0xffc1bb][j%5])
  }
  rod([17.824,.186,14.141],[21.61,.199,14.08],.018,.019,steel)
  rod([18.55,.18,14.705],[21.31,.21,14.599],.014,.016,rubber)
  rod([21.003,1.244,14.103],[21.003,1.244,14.703],.113,.113,rubber,10)
  m.box(21.117,1.187,14.461,.021,.046,.144,red)
  for(let i=0;i<4;i++){
    const x=13.946+i*1.033,z=14.482
    rod([x,0,z],[x,.068,z],.196,.152,rubber,9)
    rod([x,.059,z],[x,.891,z],.041,.029,rubber,8)
    round(x,.897,z,.061,.061,.061,rubber,7,4)
    if(!i)continue
    const p=t=>[x-1.033+t*1.033,.793-.192*Math.sin(Math.PI*t),z]
    for(let j=0;j<6;j++)rod(p(j/6),p((j+1)/6),.012,.012,trim,4)
  }
  // The meter and overhead service stand just beyond the food truck.
  rod([24.43,-.04,8.367],[24.43,6.52,8.367],.101,.068,0x756352,8)
  m.box(24.432,.39,8.543,.33,1.423,.208,0x929297)
  rod([24.436,1.447,8.589],[24.436,1.447,8.75],.11,.11,steel,10)
  for(const y of [6.11,6.32]){
    rod([24.43,y,8.367],[42.89,y+.44,13.5],.016,.016,rubber,4)
    rod([42.89,y+.44,13.5],[44.69,y+1.04,10.07],.016,.016,rubber,4)
  }
  rod([42.89,0,13.5],[42.89,7.3,13.5],.13,.089,wood,8)
  m.place(at(marquee))
  for(const s of [-1,1]){
    const z=.105*s
    m.face([-1.63,1.739+s*.349,z],[-2.081,1.739,z],[-1.63,1.739-s*.349,z],null,0,rubber)
    m.box(-1.938,1.721,z,.048,.046,.035,0xffdd95)
    for(let j=-6;j<=6;j++)m.box(j*.268,1.719,s*.105,.048,.045,.034,0xffdd95)
  }
  m.place(frame)
  for(let j=0;j<13;j++)m.box(42.16,0,12.479-j*3.44,.074,1.698,.074,0x868579)
  for(let j=0;j<5;j++)m.box(21.24+3.494*j,0,-25,.087,1.67,.086,0x868579)
  m.box(33.756,0,-26.849,2.09,1.392,1.544,0x484540)
  m.box(33.756,1.394,-26.849,2.188,.194,1.632,0x2a2827)
}

export function buildSissys(m,{b},layer,section){
  if(!match(b))return false
  const near=layer==='details'
  m.place(frame)
  shop(m,near);kitchen(m,near);roadside(m,near)
  if(near&&section){
    section(drawPatio,frame)
    section(drawDining,frame)
  }else{
    drawPatio(m,layer);drawDining(m,layer)
  }
  return true
}

export function addSissySigns(scene,compact=false){
  groundShade(scene)
  addPatioArt(scene,frame)
  addDiningArt(scene,frame)
  addCourtArt(scene,frame,marquee,pylon,compact)
}

export function addSissyColliders(b,polygon){
  if(!match(b))return false
  function add(x,z,w,d,angle=0){
    const base=at({x,z,angle})
    polygon([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>point(u*w/2,v*d/2,base)))
  }
  add(11.7,-5.465,23.4,10.93)
  add(-.31,-12.83,9.22,6.3);add(8.43,-12,8.3,2.14)
  for(const z of [-6.87,-9.53])add(-4.33,z,.11,.11)
  add(trailer.x,trailer.z,trailer.w,trailer.d)
  add(14.64,7.47,.978,1.72)
  for(const x of [17.41,22.19])add(x,5.77,.19,.19)
  add(21.61,2.24,1.88,1.55)
  add(15.524,9.191,1.17,.455);add(18.746,9.093,1.04,.483)
  add(21.24,9.26,2.24,.42);add(23.01,9.377,1.38,.598)
  add(23.89,8,.69,.38);add(24.43,8.444,.34,.485)
  add(20.15,14.325,5.34,1.5);add(15.494,14.482,3.34,.121)
  add(marquee.x,marquee.z,3.34,.226,marquee.angle)
  add(pylon.x,pylon.z,.179,.179)
  add(42.89,13.5,.24,.24);add(42.16,-8.15,.12,41.28)
  add(28.225,-25,14,.09)
  add(33.756,-26.849,2.09,1.54)
  addPatioColliders(add);addDiningColliders(add)
  return true
}

// Soft grounding under the canopy, tire edges and small objects. This uses
// the collision footprints, so a repositioned table keeps its contact shade.
function groundShade(scene){
  const positions=[],coords=[],alpha=[],indices=[]
  function patch(x,z,w,d,strength,y=.012,angle=0){
    const i=positions.length/3
    for(const [u,v] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
      const a=u*w/2,b=v*d/2
      positions.push(x+a*Math.cos(angle)+b*Math.sin(angle),y,z-a*Math.sin(angle)+b*Math.cos(angle))
      coords.push(u,v);alpha.push(strength)
    }
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  patch(12,.06,26,2.32,.43)
  patch(19.6,4.51,11.5,11.7,.3)
  patch(trailer.x,trailer.z+.28,trailer.w+2.51,trailer.d+2.59,.58)
  patch(19.94,9.22,6.2,1.16,.37)
  patch(15.5,9.06,1.97,1.05,.44)
  patch(23.2,8.49,2.68,2.54,.3)
  patch(20.16,14.31,7.96,2.34,.34)
  patch(marquee.x,marquee.z,4.68,1.38,.36,.012,marquee.angle)
  patch(27,-5.5,10.7,15.2,.34,.086)
  patch(42,0,1.29,46,.39)
  patch(33.7,-26.85,3.47,2.7,.41)
  for(let i=0;i<4;i++)patch(13.946+i*1.033,14.48,.69,.58,.39)
  const fixture=(x,z,w,d)=>patch(x,z,w*1.3+.4,d*1.3+.4,.36,
    x>23.4&&x<30.45&&z<0?.092:.015)
  addDiningColliders(fixture);addPatioColliders(fixture)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
  geo.setAttribute('opacity',new T.Float32BufferAttribute(alpha,1))
  geo.setIndex(indices)
  const shade=new T.Mesh(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`attribute float opacity; varying vec2 p; varying float a;
      void main(){
        p=uv;
        vec4 v=modelViewMatrix*vec4(position,1.);
        a=opacity*(1.-smoothstep(70.,145.,-v.z));
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`varying vec2 p; varying float a;
      void main(){
        float edge=length(max(abs(p)-.43,vec2(0.)));
        gl_FragColor=vec4(.045,.028,.044,a*(1.-smoothstep(0.,.57,edge)));
      }`
  }))
  shade.name='Food court ground shade'
  shade.position.set(frame.x,0,frame.z)
  shade.rotation.y=frame.angle
  scene.add(shade)
}
