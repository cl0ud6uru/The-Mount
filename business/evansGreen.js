// Small detached building and unstriped concrete court on Evans Lane.
// The roof and site layout follow the state orthophoto. Elevations,
// including door and window locations, are estimates.
import {gable,glass,metal,panel,shift,shrub,turn} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const teal=0x638c85,trim=0xece7d9,cladding=0xe5ddca,frame=0x36554e
const wall=[.13,.37,9.44,8.34]
const rail=[3.29,-6.31,.084,4.17]
const plants=[[-4.06,5.77,.46],[-3.13,5.63,.33],[.57,5.81,.43],[1.43,5.63,.32],
  [4.67,5.77,.39],[5.6,5.88,.36],[6.36,.32,.42],[6.19,1.19,.31],[6.68,-4.88,.45]]

function elevation(m,b,near){
  m.place(b)
  if(!near){
    m.box(.13,-.05,.37,9.44,3.1,8.34,cladding,finish.siding)
    m.box(.13,-.04,.37,9.5,.29,8.4,0xaba191)
    m.place(shift(b,.13,.37,turn))
    gable(m,0,0,9.02,9.76,2.98,1.39,teal,cladding,trim,finish.siding,metal)
    m.box(0,4.465,0,.2,.078,9.83,frame)
  }
  // Faces toward the court, the connecting lane and the rear landing.
  for(const [side,depth,bays,door] of [
    [0,4.17,[-3.15,.32,3.36],null],
    [1,4.72,[-2.21,.31],2.29],
    [2,4.17,[.42,3.21],-3.85],
    [-1,4.72,[-2.21,2.21],null]
  ]){
    m.place(shift(b,.13,.37,side*turn))
    for(const x of bays){
      if(!near){
        m.box(x,.89,depth+.028,1.53,1.48,.102,trim)
        panel(m,x,.975,depth+.083,1.354,1.305,glass,0xd2dcd6)
      }else{
        m.box(x,1.585,depth+.102,1.39,.056,.054,frame)
        m.box(x,.972,depth+.1,.055,1.31,.051,frame)
        m.box(x,.865,depth+.085,1.63,.08,.185,trim)
      }
    }
    if(door!==null){
      if(!near){
        m.box(door,.013,depth+.041,1.19,2.29,.128,trim)
        panel(m,door,.043,depth+.109,.99,2.139,0,frame)
        panel(m,door,.894,depth+.115,.766,1.131,glass)
      }else{
        m.box(door+.357,.917,depth+.15,.037,.352,.078,0xb4aca0)
        m.box(door,.013,depth+.258,1.1,.027,.493,0x4d4b46)
        m.box(door-.788,1.811,depth+.1,.168,.286,.19,frame)
        m.box(door-.788,1.847,depth+.164,.142,.202,.118,0xffeab8)
      }
    }
    if(Math.abs(side)===1){
      if(near){
        panel(m,0,3.31,depth+.021,.68,.405,0,frame)
        for(let i=0;i<4;i++)m.box(0,3.336+i*.095,depth+.043,.728,.034,.06,trim)
      }
    }else if(near){
      m.box(0,2.978,depth+.378,9.88,.108,.12,trim)
      for(const d of [-1,1]){
        m.box(d*4.61,.097,depth+.038,.113,2.905,.115,trim)
        m.box(d*4.61,2.89,depth+.203,.113,.092,.39,trim)
      }
    }
  }
  m.place(b)
  if(near){
    for(const [x,z,r] of plants)shrub(m,x,z,r,r*1.27,.034)
    for(const i of [1,3])m.box(3.29,.025,-8.36+i*1.03,.081,.907,.081,frame)
  }else{
    for(const i of [0,2,4])m.box(3.29,.025,-8.36+i*1.03,.081,.907,.081,frame)
    for(const y of [.43,.91])m.box(3.29,y,-6.31,.075,.061,4.17,frame)
  }
}

function yard({patch,area,walk}){
  // The pale concrete extends across the mapped service aisle to the
  // southeast parking lot. Keep the court and the entire link unoccupied.
  const slab=points=>patch(points,-.009,0xcac5ba,surface.stone)
  slab([[-8.89,7.94],[7.04,7.94],[7.04,28.53],[-8.89,27.36]])
  slab([[7.04,-8.83],[15.1,-8.4],[14.31,28.85],[7.04,28.53]])
  for(const z of [11.94,15.94,19.94,23.94]){
    area(2.74,z,23.21,.022,0,0xaaa498,surface.stone,-.005)
  }
  for(const x of [-4.9,-.93,3.04,7.04,11.02])
    area(x,17.9,.022,19.86,0,0xada698,surface.stone,-.004)
  area(11.02,-.31,.022,16.56,0,0xada698,surface.stone,-.004)
  area(-.92,-.44,15.92,16.73,0,0x77824d,surface.grass,-.015)
  walk(5.15,-7.57,3.95,2.12)
  walk(4.01,-5.045,1.67,2.93)
  walk(5.97,-1.91,2.34,1.57)
  // Low scalloped planting beds around the two exposed sides.
  function edging(points,side){
    const base=([x,z])=>side?[4.76,z]:[x,4.49]
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      patch([base(a),a,b,base(b)],.021,0x59483e,surface.gravel)
      const p=([x,z])=>side?[x+.08,z]:[x,z+.08]
      patch([a,b,p(b),p(a)],.024,0xbcb39f,surface.stone)
    }
  }
  edging([[-5.61,4.52],[-5.31,5.95],[-4.57,6.57],[-3.59,6.81],[-2.49,6.26],
    [-1.76,5.44],[-.94,6.21],[.04,6.72],[1.09,6.77],[2.19,5.7],[3.31,5.77],
    [4.63,6.76],[5.67,6.77],[6.49,6.21],[6.89,5.44],[6.92,4.49]],false)
  edging([[6.92,4.49],[6.43,3.31],[6.48,2.15],[7.24,1.09],[7.36,-.05],[6.51,-1.18]],true)
  edging([[6.49,-2.63],[7.09,-3.45],[7.54,-4.33],[7.47,-5.53],[6.64,-6.43],[4.76,-6.51]],true)
}

export const evansGreen=[{
  x:131.89,z:-37.64,angle:-2.10387,open:true,
  draw:elevation,plan:yard,
  collide(solid){solid(...wall);solid(...rail)}
}]
