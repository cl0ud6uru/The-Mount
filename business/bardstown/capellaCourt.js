import {turn,white} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,door,sash,stoop} from './architecture.js'
import {parcel} from './survey.js'
import {yard} from './yards.js'

// The road network stops at the middle of the turning head. Fill the
// measured outline in the same asphalt as the street. Each pair of
// chords shares its ends to avoid a fan of thin triangles in the centre.
function court({patch}){
  function chord(t){
    const a=Math.PI*t/14,x=.087+.467*Math.cos(a),z=23.877-7.754*Math.cos(a)
    const w=7.416*Math.sin(a)
    return [[x-w,z],[x+w,z]]
  }
  let prior=chord(.17)
  for(let i=1;i<=14;i++){
    const next=chord(i===14?13.83:i)
    patch([prior[0],prior[1],next[1],next[0]],.006,0x89857c,surface.old)
    prior=next
  }
}

const head=home(337,{
  turns:.103/turn,wall:'#e8e8e3',roof:'#7a8186',trim:'#f9f6ee',shutter:'#3e4a4c',door:'#5a5045',infill:false,
  blocks:[[-.242,-1.722,13.692,8.889,2.747,1.481,'hip']],
  doors:[door(1.883,2.723,.312),door(6.604,-3.107,.241,'storm',1.02,2.134,1),
    door(-1.682,-6.167,.311,'glass',1.49,2.059,2)],
  porches:[stoop(2.208,2.723,4.476,2.485,.312,2.572,1.126,'hip',2),
    stoop(6.604,-3.107,1.573,1.012,.241,0,0,'none',0,'open',1),
    stoop(-1.683,-6.167,1.951,1.221,.311,0,0,'none',0,'open',2)],
  windows:[sash(-5.233,2.723,1.244,1.419,1.026,1,'shutters'),sash(-1.873,2.723,1.321,1.421,1.02,1,'shutters'),
    sash(3.299,2.723,.887,1.316,1.079),sash(5.356,2.723,1.166,1.411,1.025,1,'shutters'),
    sash(-7.088,-4.126,1.188,1.207,1.173,1,'grid',-1),sash(6.604,.621,1.076,1.224,1.1,1,'plain',1),
    sash(-5.101,-6.167,1.057,1.129,1.157,1,'plain',2),sash(2.027,-6.167,1.146,1.141,1.161,1,'plain',2),
    sash(4.914,-6.167,1.24,1.129,1.131,1,'grid',2)],
  paving:'gravel',drive:[[10.345,-11.363,5.787],[9.436,-5.487,3.957],[8.781,2.793,3.878],
    [8.412,8.745,3.697],[6.727,14.414,3.611],[4.542,18.785,4.018]],
  walk:[[8.34,6.202,.988],[1.902,6.242,.996],[1.898,5.087,.992]],
  extra:yard({
    pads:[[7.336,-3.062,1.492,2.341]],units:[[-4.847,-7.146]],
    lawns:[[1.418,1.057,26.935,26.369],[9.97,13.739,10.826,9.879]],
    plan(layout){court(layout);layout.tree(11.59,8.929,8.251,0,1.074)}
  })
})

const brickGable=home(338,{
  turns:-.045/turn,skin:'brick',wall:'#aa6d52',roof:'#72797e',trim:'#f6f5ed',door:'#e0ebea',shutter:'#453831',infill:false,
  blocks:[[.661,-1.139,11.969,8.678,2.874,1.467,'side'],[-3.01,1.918,4.676,3.978,2.859,1.004,'gable']],
  doors:[door(2.488,3.2,.63),door(6.646,-1.152,.429,'storm',1.014,2.135,1)],
  porches:[stoop(2.483,3.2,1.957,.969,.63,0,0,'none',0),
    stoop(6.646,-1.148,1.746,.89,.429,0,0,'none',0,'open',1)],
  windows:[sash(-3.061,3.907,1.611,1.313,1.128,2,'shutters'),sash(.577,3.2,1.142,1.374,1.139),
    sash(4.969,3.2,1.829,1.357,1.141,2,'shutters'),sash(-4.038,-5.478,1.153,1.121,1.317,1,'grid',2),
    sash(-.674,-5.478,1.127,1.135,1.306,1,'plain',2),sash(4.972,-5.478,1.202,1.212,1.246,1,'grid',2),
    sash(6.646,-3.651,1.116,1.114,1.326,1,'plain',1),sash(-5.324,-2.579,1.071,1.189,1.242,1,'plain',-1)],
  paving:'gravel',drive:[[9.586,-4.277,4.432],[9.983,-1.494,4.982],[9.393,3.299,4.689],
    [8.534,6.662,3.77],[6.116,13.516,3.48],[4.188,19.685,3.872]],
  walk:[[7.767,5.639,1.057],[2.49,5.555,1.066],[2.479,4.079,1.045]],
  extra:yard({lawns:[[1.866,4.868,22.772,25.637]],units:[[-4.088,-6.298]],
    pads:[[7.811,-1.162,2.297,2.364]],plan({tree}){tree(11.782,-9.083,10.961,0,1.196)}})
})

// Separate the lower open bay, closed garage, pool and small outbuilding
// on the corner lot. The garage faces Capella, the house faces Appollo.
const cornerShed=parcel(339,{
  turns:-.022/turn,type:'garage',height:3.228,roofColor:0x82827e,open:true,
  ...yard({
    sheds:[[2.619,-.476,4.809,7.538,2.395,.833,0,{skin:finish.siding,cover:finish.shingle,wall:0xf0ede2,
      roof:0x82827e,bays:[[0,3.42,2.119,white]]}],
      [8.412,-1.719,2.983,4.174,1.986,.749,.043,{shape:'gambrel',skin:finish.siding,cover:finish.shingle,
        wall:0xe7e4dc,roof:0x715247,entry:[.094,white,false,.052,1.796]}]],
    carports:[[-1.28,-.407,3.026,7.512,2.127,0,0x797a77,.29]],
    pads:[[.928,2.716,7.919,6.639,.009,0x928f87,.008,surface.old],
      [-1.261,-1.579,3.357,5.176,.023,0x8e8b83,.009,surface.old]],
    pools:[[6.255,-8.182,2.806]],
    fences:[[10.479,-5.484,12.174,1.751,turn+.024,0x756957],[7.799,.703,5.304,1.755,.031,0x756957],
      [-2.629,-11.523,26.269,1.701,.027,0x786653]],
    lawns:[[3.101,-3.396,15.759,21.132]],
    plan({tree}){tree(-6.238,12.011,7.435,0,1.061)}
  })
})

export const capellaCourt=[head,brickGable,cornerShed]
