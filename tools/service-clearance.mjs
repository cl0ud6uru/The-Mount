import assert from 'node:assert/strict'
import {localParking} from '../business/grounds.js'
import {vacant} from '../business/occupancy.js'
import {carDiscsClear,hitsTrafficCar} from '../vehicleContact.js'
import parking from '../data/parking.json' with {type:'json'}

// Follow the actual road graph, including the connecting pieces before
// and after the bank canopy. The hand-authored site paths test other bays.
const drives=[
  ['Post Office access',[-340.95,-397.3],[-276.12,-430.94]],
  ['Post Office shortcut',[-294.71,-423.2],[-264.64,-397.6]],
  ['Mount Washington Center rear spaces',[-451.04,-158.31],[-260,-159.99]],
  ['North Bardstown garage loop',[-390.4,-762.21],[-380.86,-734.9]],
  ['BP side drive',[-167.57,-145.5],[-123.53,-142.78]],
  ['Brick office by BP',[-170.99,-153.77],[-176.08,-166.16]],
  ['First Baptist sanctuary side door',[-45.32,39.63],[-24.67,3.29]],
  ['First Baptist annex',[14.48,69.38],[59.17,72.17]],
  ['WesBanco front apron',[56.7,89.87],[48.21,109.47]],
  ['Bumper to Bumper side aisle',[-192.11,-205.56],[-120.3,-217.42]],
  ['Lile Tax Service shared drive',[-234.94,-277.23],[-257.1,-250.48]],
  ['Plaza cross aisle',[-170.99,-153.77],[-176.18,-127.23]],
  ['Plaza long aisle',[-239.84,-56.02],[-162.47,-133.19]],
  ['China Cafe loop',[-284.39,-454.97],[-291.08,-474.4]],
  ['Animal clinic driveway',[-305.63,-516.83],[-406.95,-476.64]],
  ['Station 1 north drive',[-297.68,-666.66],[-268.04,-607.18]],
  ['AutoZone loop',[-304.88,-514.62],[-296.84,-491.11]],
  ['Gravel lane opposite Station 1',[-420.67,-583.8],[-323.75,-569.81]],
  ['Snapp Street north driveway',[-132.44,-101.8],[-89.56,-192.37]],
  ['Market plaza aisle',[-211.82,-41.84],[-138.9,-76.77]],
  ['Snapp Street north loop',[-22.18,-48.19],[20.83,-28.37]],
  ['First Baptist Church side aisle',[-24.67,3.29],[1.45,-37.67]],
  ['Cox’s and Dairy Queen',[-195.68,-33.84],[-133.28,-63.41]],
  ['Dairy Queen south drive',[-153.08,-13.73],[-119.33,-32.03]],
  ["Wendy's rear lane",[722,-146.72],[684.89,-115.53]],
  ['Stout’s Ace Hardware forecourt',[-63.61,30.13],[-29.72,47.39]],
  ['Middle school parking loop',[-102.14,306.72],[-87.93,315.93]],
  ['Middle school center aisle',[-70.77,327.09],[-39.02,280.33]],
  ['Farmers Market and Library',[205.07,60.88],[160.11,140.01]],
  ['Library shortcut',[167.93,120.76],[178.89,103.62]],
  ['Community Ministries to Snapp Street',[164.63,-6.62],[157.2,37.73],2],
  ['Middle school Water Street drive',[-43.24,165.23],[16.15,173.48]],
  ['Water Street parking',[72.51,152.57],[102.78,202.13]],
  ['McFarland side drive',[235.88,224.23],[254.45,186.46]],
  ['McFarland approach',[210.1,263.82],[216.69,251.77]],
  ['Old Mill annex',[210.88,326.98],[229.67,388.41]],
  ['Old Mill annex fork',[234.87,355.05],[253.87,396.45]],
  ['Dooley Drive',[518.37,80.48],[397.69,256.1]],
  ["Dollar General North",[-444.61,-821.54],[-437.31,-897.35]],
  ["Dollar General South",[539.4,356.69],[553.45,329.79]],
  ["Dollar General Old Mill",[-1823.61,1377.45],[-1780.61,1337.96]],
  ["Dollar General Old Mill loading",[-1816.01,1346.58],[-1819.26,1300.19]],
  ["Mount Washington Center north",[-248.74,-351.46],[-407.07,-228.47]],
  ["Mount Washington Center south",[-389.92,-260.35],[-271.96,-344.19]],
  ["Dollar Tree",[193.57,-998.3],[220.88,-968.15]],
  ["Domino’s main",[515.03,-256.19],[540.8,-219.24]],
  ["Domino’s front apron",[523.68,-252.59],[532.48,-233.66]],
  ['ValuMarket west',[535.19,-413.17],[477.71,-312.46]],
  ['ValuMarket east',[489.19,-294.04],[553.19,-405.49]],
  ['Crossroads Station',[408.85,159.21],[383.27,146.48]],
  ['KFC',[601.46,-281.62],[645.37,-300.84]],
  ['Park Community Credit Union',[691.32,-369.37],[751.34,-382.96]],
  ['Peoples Bank rear canopy',[113.3,175.8],[159.73,198.67],3],
  ['First Harrison Bank',[381.83,231.23],[378.22,153.37],3]
]

export function checkServiceLanes(index,roads){
  const stalls=[...localParking,...parking.filter(p=>!vacant(...p))]
  for(const [name,start,end,count=1] of drives){
    const points=[start]
    for(let i=0;i<count;i++){
      const [x,z]=points.at(-1)
      // Both the office loop and the plaza drive begin at the same junction.
      const road=roads.find(r=>r.type==='service'&&r.p[0][0]===x&&r.p[0][1]===z&&
        (i<count-1||r.p.at(-1)[0]===end[0]&&r.p.at(-1)[1]===end[1]))
      assert(road,name+' missing service connection at '+[x,z])
      points.push(...road.p.slice(1))
    }
    assert.deepEqual(points.at(-1),end,name+' service exit moved')
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i]
      const heading=Math.atan2(u-x,v-z),steps=Math.ceil(Math.hypot(u-x,v-z)*4)
      assert(steps>0,name+' repeated service vertex '+[x,z])
      const cars=[]
      for(const [a,b,angle] of stalls){
        if(a<Math.min(x,u)-6||a>Math.max(x,u)+6||b<Math.min(z,v)-6||b>Math.max(z,v)+6)continue
        cars.push({x:a,z:b,dx:Math.sin(angle),dz:Math.cos(angle)})
      }
      const blocked=(a,b,r)=>index.hit(a,b,r)||cars.some(car=>hitsTrafficCar(car,a,b,r,2.58))
      if(i>1){
        const [a,b]=points[i-2],previous=Math.atan2(x-a,z-b)
        const turn=Math.atan2(Math.sin(heading-previous),Math.cos(heading-previous))
        const slices=Math.ceil(Math.abs(turn)/.05)
        for(let j=1;j<slices;j++)assert(carDiscsClear(x,z,previous+turn*j/slices,blocked),
          name+' blocked while turning at '+[x,z])
      }
      for(let j=0;j<=steps;j++){
        const a=x+(u-x)*j/steps,b=z+(v-z)*j/steps
        if(!carDiscsClear(a,b,heading,blocked))
          assert.fail(name+' service lane blocked at '+[a.toFixed(2),b.toFixed(2)])
      }
    }
  }
  console.log('Checked',drives.length,'service routes against fixed obstacles and parked cars.')
}
