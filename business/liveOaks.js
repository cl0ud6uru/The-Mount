// Live Oaks, off Landis Lane. Local X follows each home’s ridge. The
// survey occasionally includes an attached porch in the measured depth.
// [survey x, z, quarter turns to the entry side, optional body offset]
import survey from '../data/town.json' with {type:'json'}
import {shift,turn,white,metal,shingle,glass,panel,gable} from './kit.js'
import {surface} from '../pavement.js'

const lots=new Map([
  // Black Oak Drive
  [-1123.14,-1679.83,0],[-1140.36,-1693.85,0,-0.81],[-1186.79,-1658.99,1,1.59],[-1198.73,-1600.46,-1],
  [-1200.38,-1650.06,-1],[-1211.38,-1594.66,-1,-0.32],[-1217.63,-1634.9,1],[-1221.64,-1584.99,1],
  [-1231.65,-1584.74,1,1.63],[-1243.74,-1573.69,1,0.97],[-1253.62,-1567.5,1,0.75],[-1276.5,-1537.74,1,0.98],
  [-1290.74,-1517.9,1],[-1293.28,-1580.35,-1,-0.38],[-1297.22,-1508.04,1,1.68],[-1301.33,-1570.82,1],
  [-1308.35,-1497.9,1,0.46],[-1312.18,-1569.74,0,0.32],[-1314.99,-1484.81,1],[-1321.26,-1565.87,1],
  [-1329.22,-1471.03,0],[-1329.4,-1534.68,-1],
  // Burr Oak
  [-1449.87,-1780.81,1,0.64],[-1460.89,-1723.16,-1],[-1468.45,-1710.94,-1],[-1476.44,-1700.87,-1,-1.27],
  [-1486.22,-1688.02,-1],[-1491.81,-1678.56,-1,-2.12],[-1498.65,-1666.05,-1,-1.83],[-1507.45,-1653.32,-1],
  // Chestnut Oak
  [-1386.15,-1675.13,-1],[-1392.27,-1663.72,-1],[-1411.57,-1641.48,-1,-0.56],[-1424.47,-1618.99,-1,-1.38],
  [-1429.24,-1702.54,-1,-1.61],[-1431.87,-1605.27,-1],[-1437.88,-1692.48,-1],[-1443.19,-1679.73,-1],
  [-1453.19,-1668.86,-1],[-1465.03,-1646.16,-1],[-1465.72,-1656.66,-1],
  // Live Oak Drive
  [-1034.12,-1675.25,1],[-1040.77,-1681.51,0],[-1047.37,-1658.44,0],[-1054.47,-1663.62,0],
  [-1060.48,-1692.94,0,-0.54],[-1078.03,-1653.12,0,-1.82],[-1084.14,-1686.62,1],[-1092.28,-1694.48,1],
  [-1110.5,-1669.02,0,-1.13],
  // Pin Oak Drive
  [-1339.08,-1549.9,0,-2.13],[-1341.78,-1517.04,0],[-1352.52,-1539.52,1],[-1353.73,-1488.02,1],
  [-1405.01,-1522.41,1],[-1422.26,-1536.21,1,0.82],[-1442.08,-1594.6,0],[-1442.19,-1547.63,1,1.93],
  [-1453.13,-1558.49,1],[-1474.59,-1574.49,1],[-1487.9,-1580.29,1],[-1498.86,-1589.05,1],
  [-1512.32,-1596.52,1],[-1523.98,-1604.65,1],[-1534.58,-1612.32,1],[-1547.54,-1618.99,1],
  // Red Oak Drive
  [-1317.99,-1613.99,1,0.69],[-1331,-1604.37,1,0.56],[-1342.83,-1595.64,-1,-1.31],[-1346.74,-1567.68,-1],
  [-1360.83,-1554.55,1],[-1372.08,-1547.8,1,-1.44],[-1372.61,-1628.23,-1,-1.85],[-1387.16,-1604.91,-1,-0.86],
  [-1393.58,-1593.11,-1,-1.19],[-1402.4,-1583.28,-1],
  // White Oak Run Road
  [-1235.15,-1637.57,-1],[-1264.47,-1613.78,0,0.69],[-1295.81,-1673.68,-1,-0.69],[-1300.82,-1635.14,0],
  [-1304.53,-1605.28,0],[-1305.92,-1644.19,0],[-1318.33,-1690.98,-1],[-1336.72,-1698.72,-1],
  [-1344.25,-1664.91,0],[-1367.58,-1672.52,-1],[-1381.22,-1686.88,0],[-1392.59,-1739.59,-1,-0.71],
  [-1403.86,-1747.09,-1],[-1415.84,-1753.85,-1],[-1423.22,-1715.15,0,1.21],[-1426.84,-1763.89,-1],
  [-1439.5,-1773.66,-1,-1.54],[-1452.57,-1734.29,0],
].map(([x,z,...frame])=>[x+','+z,frame]))

// The striped navy and tan ends face Landis. Across the drive is a
// white metal home with a broad covered deck and a shallow ridge.
const navy=-1040.77,tan=-1034.12,porch=-1060.48,brown=-1123.14
const cream=-1155.6,gray=-1167.91
const fronts=new Map([
  [cream,0xece0cd],[gray,0xb7afad],
  [navy,0x394954],[tan,0xcbb48d],[porch,0xecebe5],[-1078.03,0xc7d9dc],
  [brown,0xc1b6a6],[-1140.36,0xe2e4e8],[-1186.79,0xc3b49e],[-1198.73,0xe7bc69]
])
const colors=[0xd0c1ac,0xe5e5dc,0xa0aeb9,0xd3ccba,0xb1b9ac,0xb3a396,0xe4dcc2,0xb6b3b5]
const shutters=[0x453a34,0x773e39,0x394552,0x3c4a43]
const wood=0x8c7059,slats=0x665142

function window(m,x,y,z,count,shade,near){
  const w=count*.83+.08,h=1.32
  if(!near){
    panel(m,x,y,z+.019,w,h,0,white)
    for(let i=0;i<count;i++)panel(m,x+(i+.5-count/2)*.83,y+.06,z+.033,.763,h-.12,glass)
    if(shade)for(const s of [-1,1])panel(m,x+s*(w*.5+.18),y,z+.027,.296,h,0,shade)
  }else{
    panel(m,x,y+.626,z+.044,w,.048,0,white)
    if(shade)for(const s of [-1,1])for(const k of [.056,.69])
      panel(m,x+s*(w*.5+.18),y+k,z+.038,.224,.562,5,shade)
  }
}

function landing(m,{door,floor,front,width,depth,steps,x},near){
  const cover=x===porch,edge=front+depth,half=width*.5-.05
  if(!near){
    m.box(door,floor-.145,front+depth/2,width,.145,depth,wood,0,72)
    for(const s of [-1,1])m.box(door+s*half,.012,edge-.051,.097,cover?floor+2.255:floor+.88,.097,slats)
    if(cover)m.box(door,floor+2.23,front+depth/2,width+.26,.113,depth+.22,white,0,metal,true)
    return
  }
  for(let i=0;i<steps;i++)m.box(door,(steps-i)*floor/(steps+1)-.074,edge+.267*(i+.5),1.065,.074,.27,wood,0,72)
  for(const s of [-1,1]){
    const rail=door+s*.505
    m.box(door+s*half,floor-.08,front+.077,.081,.96,.081,slats)
    for(const y of [.362,.818]){
      m.box(door+s*half,floor+y,front+depth/2,.077,.071,depth,wood)
      if(half>.57)m.box(door+s*(half+.505)*.5,floor+y,edge-.052,half-.505,.071,.078,wood)
    }
    m.box(rail,.006,edge-.052,.085,floor+.865,.085,slats)
    const run=steps*.267
    m.box(rail,.006,edge+run-.036,.075,.914,.084,slats)
    // A sloping handrail from the corner newel to the foot of the steps.
    const h=floor+.86
    for(const t of [-1,1]){
      const u=rail+t*.038
      const a=[u,h,edge-.052],b=[u,.92,edge+run],c=[u,.844,edge+run],d=[u,h-.076,edge-.052]
      if(t===1)m.face(a,b,c,d,0,wood)
      else m.face(d,c,b,a,0,wood)
    }
    m.face([rail-.038,.92,edge+run],[rail+.038,.92,edge+run],
      [rail+.038,h,edge-.052],[rail-.038,h,edge-.052],0,wood)
  }
}

function home(m,b,style,near){
  const {x,len,d,offset,door,floor,seed}=style
  const frame=shift(b,0,offset),striped=x===navy,older=striped||x===tan||x===porch||x===brown
  const color=fronts.get(x)??colors[seed%colors.length]
  const vertical=older||(!fronts.has(x)&&seed%5===1)
  const skin=vertical?63:16,shade=!older&&x!==-1140.36&&seed%3?shutters[seed%4]:0
  const eave=floor+(older?2.34:2.515)
  if(!near){
    m.place(frame)
    m.box(0,-.027,0,len-.063,floor+.034,d-.058,0xe9e8df,63)
    m.box(0,floor,0,len,eave-floor+.026,d,color,skin)
    m.place(shift(frame,0,0,turn))
    const rise=older?.214:d*(.102+.017*(seed%3))
    gable(m,0,0,d+.274,len+.32,eave,rise,vertical?0x949394:0x565758,color,white,skin,vertical?metal:shingle)
  }
  for(const s of [-1,1]){
    m.place(shift(frame,0,s*d/2,s===1?0:Math.PI))
    if(!near){
      panel(m,0,floor-.031,.013,len,.077,0,white)
      for(const k of [-1,1])m.box(k*(len/2-.041),floor,0,.097,eave-floor,.1,white)
      if(s===1){
        panel(m,door,floor,.024,1.033,2.172,0,white)
        panel(m,door,floor+.04,.039,.903,2.054,0,seed%2?0xe4ddd1:0x485557)
        panel(m,door,floor+1.119,.056,.546,.788,glass)
      }
    }else if(s===1){
      m.box(door+.34,floor+.969,.07,.063,.093,.083,0xb1a27f)
      m.box(door-.701,floor+1.84,.084,.122,.216,.162,0x47433f)
      panel(m,door-.701,floor+1.876,.173,.105,.134,0,0xf8e8c4)
    }
    const edge=len*.367
    for(const k of [-1,1]){
      const u=k*edge
      window(m,u,floor+.719,0,len>16&&k===1?2:1,s===1?shade:0,near)
    }
    if(len>13)window(m,s===1?-door*.66:0,floor+.719,0,len>18?2:1,0,near)

    m.place(shift(frame,s*len/2,0,s*turn))
    if(!near){
      panel(m,0,floor-.031,.012,d,.077,0,white)
      if(striped&&s===-1){
        panel(m,0,floor+.752,.016,d,.176,0,white)
        for(const k of [-1,0,1])panel(m,k*.899,floor,.017,.124,.772,0,white)
        m.box(0,eave-.147,.14,d+.06,.164,.457,white,0,metal,true)
      }
      if(x===brown&&s===-1)for(const k of [-1,1])panel(m,k*1.109,floor,.016,.509,eave-floor,63,0x7f6048)
    }
    const panes=striped||x===brown?2:older||x===cream?1:x===gray?3:1+(seed+(s===1?1:0))%3
    const trim=x===cream?0x914f4d:striped||x===gray?0:shade
    window(m,0,floor+(striped?.961:.703),0,panes,trim,near)
    if(near&&x===brown&&s===-1)m.box(-.495,floor+.692,.202,.638,.37,.417,0xd4cebf,5,6,true)
  }
  m.place(b)
  landing(m,style,near)
}

// Unstriped approaches at the entrances and beside the open field.
function apron(x){
  if(x===cream||x===gray)return ({area,row,tree})=>{
    const end=x===cream?13.6:16.3
    area(2,3.9,2*end-4,14.6,0,0x818653,surface.grass,-.016)
    if(x===gray){
      row(9.24,7.79,1,turn,[0])
      tree(11.47,2.28,11.43)
    }else tree(-3.81,-5.13,9.12)
    area((end-2)/2,7.79,end+2,4.82,0,0x96918a,surface.old,.009)
  }
  if(x===navy)return ({area,row})=>{
    row(-11.45,-3.42,1,turn,[0])
    area(-11.62,-3.42,6.41,5.06,0,0x96918a,surface.old,.01)
  }
  if(x===porch)return ({area,row})=>{
    row(12.86,4.05,2,0,[0,1],3.2)
    area(12.86,4.81,6.81,8.812,0,0x908f8b,surface.old,.01)
  }
  if(x===-1140.36)return ({area,row})=>{
    row(6.28,6.77,1,0,[0])
    area(6.28,7.34,4.389,7.64,0,0xaaa397,surface.old,.01)
    area(-4.75,7.722,4.093,6.587,0,0xbcb097,surface.old,-.008)
  }
}

function makeHome({x,z,w,d,angle},[quarter,offset=0]){
  const seed=Math.abs(Math.round(100*x)+13*Math.round(100*z))
  const len=Math.max(w,d),depth=Math.min(Math.min(w,d)-2*Math.abs(offset),5.4)
  const door=x===porch?3.9:x===-1140.36?4.6:x===navy?4.33:(seed%2?1:-1)*len*(.128+seed%3*.024)
  const floor=.564+.071*(seed%4),front=offset+depth/2,steps=seed%4>=2?4:3
  const width=x===porch?4.92:seed%3===0?2.844:1.576
  const landingDepth=x===porch?1.64:seed%3===0?1.37:1.09
  const style={x,len,d:depth,offset,door,floor,front,steps,width,depth:landingDepth,seed}
  return {
    x,z,angle,rotation:quarter*turn,outline:[0,offset,len,depth],
    draw(m,b,near){home(m,b,style,near)},
    collide(solid){
      solid(door,front+landingDepth/2,width,landingDepth)
      solid(door,front+landingDepth+.1335*steps,1.08,.267*steps)
    },
    plan:apron(x)
  }
}

export const liveOaks=[]
for(const b of survey){
  const frame=lots.get(b.x+','+b.z)
  if(frame)liveOaks.push(makeHome(b,frame))
}

// The two unsurveyed homes opposite the field face the road end-on.
// Keep their footprint and side steps in the same frame as the drive.
for(const [x,z,w,d] of [[cream,-1682.1,18.84,4.63],[gray,-1671.01,20.4,4.95]]){
  const site=makeHome({x,z,w,d,angle:.7-turn},[0])
  site.newFootprint={type:'house',w,d,height:x===cream?3.83:3.89,roofColor:0x565758}
  liveOaks.push(site)
}
