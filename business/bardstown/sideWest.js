import {shift,turn,iron,metal,white,concrete,shedRoof,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,door,sash,stoop} from './architecture.js'

// Both two-storey fronts open onto the same pale concrete court. The
// diagonal throat meets Youngstown Park Drive above the first wheel stop.
const nearRow=[-4.41,-1.57,6.685,11.916,14.777,26.77,29.551,34.592]
const farRow=[-.837,2.003,14.67,17.453,21.914]
function court({patch,area,park}){
  patch([[-6.97,7.18],[36.97,6.132],[36.97,20.784],[-6.97,20.784]],-.008,0xbcb6aa,surface.old)
  patch([[-7.296,20.784],[36.97,20.784],[36.97,27.329],[-3.368,27.813]],-.008,0xbcb6aa,surface.old)
  patch([[-6.97,12.39],[-6.97,20.784],[-7.296,20.784],[-11.754,13.164]],-.008,0xb5aea3,surface.old)
  patch([[-6.963,7.188],[-6.954,4.825],[30.045,4.529],[30.045,6.303]],.017,0xb7b3a8,surface.stone)
  area(20.23,29.938,1.527,5.842,0,0xada69a,surface.stone,.016)
  for(const x of nearRow)park(x,10.582-.024*x,.017)
  for(const x of farRow)park(x,24.34-.018*x,Math.PI+.019)
  for(const [x,z,w,d] of [[3.3,17.74,6.14,3.24],[8.346,17.74,3.95,3.24],[24.82,14.241,9.48,2.89]])
    area(x,z,w,d,.022,0xa8a49e,surface.old,-.006)
}
function block(id,center,h,roof){
  const front=4.96,rear=-5.964
  const windows=[]
  for(const x of [-5.388,-2.856,2.866,5.364])for(const y of [.724,3.408]){
    windows.push(sash(center+x,front,1.056,1.411,y,1,'blind'))
    windows.push(sash(center+x,rear,1.049,1.377,y,1,'plain',2))
  }
  windows.push(sash(center,front,1.019,.965,3.857,1,'plain'))
  return home(id,{
    turns:1,type:'apartments',infill:false,skin:'brick',wall:'#b37c59',roof,trim:'#f1eee6',door:'#51443b',
    blocks:[[center,-.502,15.367,10.924,h,1.877,'hip']],
    windows,doors:[door(center,front,.11,'glass',1.238,2.238)],
    porches:[stoop(center,front,2.866,1.446,.11,2.645,.672,'hip',2)],
    extra:{
      plan:id===201?court:undefined,
      collide(solid){
        for(const u of [-5.32,5.284])solid(center+u,-6.563,1.032,.924)
      },
      draw(m,b,near){
        m.place(b)
        if(!near){
          for(const u of [-5.32,5.284])vent(m,center+u,.027,-6.563,1.032,.924,.791)
          return
        }
        for(let i=0;i<6;i++)m.box(center+(i-2.5)*.789,h+1.51,-.518,.193,.654,.208,0x636061)
        if(id===201){
          for(let i=0;i<15;i++)for(const side of [0,1]){
            const x=-4.737+2.764*i
            if(side?i===0:Math.abs(x-center)<1.832||Math.abs(x-22)<1.832)continue
            m.box(x,.013,side?26.692-.018*x:7.721-.024*x,1.998,.124,.181,0x938b81,concrete)
          }
        }
      }
    }
  })
}

// The shallow ribbed roof is open at the driveway end. Louver panels
// screen the lawn side. Keep the post for the hoop beyond the paving.
const courtPost=[-10.936,15.581]
function carport(m,b,near){
  m.place(shift(b,-9.023,1.664,turn))
  if(!near){
    shedRoof(m,-5.454,5.454,1.884,-1.891,2.881,2.446,metal,white,white)
    for(let i=0;i<5;i++)m.box(-5.31+i*2.655,.01,-1.74,.123,2.382,.123,white)
    m.box(0,.227,-1.742,10.589,2.031,.065,0xdfded8,metal)
  }else for(let j=0;j<8;j++)m.box(0,.348+.241*j,-1.79,10.628,.054,.05,white)
  m.place(shift(b,...courtPost,turn))
  if(!near){
    m.box(0,0,0,.096,3.183,.098,iron)
    m.box(0,3.061,.333,.091,.109,.696,iron)
    for(const s of [-1,1]){
      m.box(.713*s,2.979,.671,.052,.966,.058,iron)
      m.box(0,3.432+.47*s,.671,1.42,.054,.058,iron)
    }
  }else{
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      m.place(shift(b,courtPost[0]+.989+.219*Math.cos(a),courtPost[1]+.219*Math.sin(a),turn-a))
      m.box(0,3.018,0,.192,.043,.048,0xc5532a)
    }
  }
}
const ranch=home(203,{
  skin:'brick',wall:'#a66650',roof:'#72767a',trim:'#f5f3ec',door:'#453d3b',garage:'#f0efe8',infill:false,
  blocks:[[2.213,1.086,17.914,9.16,2.829,1.285,'hip'],[-4.574,1.312,5.777,11.596,2.796,1.16,'hip']],
  garages:[[-6.002,7.11,2.364,2.152,'panel',0],[-3.226,7.11,2.369,2.152,'panel',0]],
  doors:[door(2.549,5.666,.324,'storm',1.063,2.129)],
  windows:[sash(-.074,5.666,2.754,1.233,.834,3,'blind'),sash(7.633,5.666,2.067,1.292,.812,2,'plain'),
    sash(11.17,-.992,1.026,.827,1.728,1,'plain',1),sash(11.17,3.321,1.021,.822,1.731,1,'plain',1),
    sash(3.533,-3.494,1.492,1.235,.864,2,'plain',2),sash(8.163,-3.494,1.347,1.228,.872,2,'plain',2)],
  porches:[stoop(2.542,5.666,2.756,1.54,.324,2.695,.63,'hip',2)],
  drive:[[-6.561,6.813,8.424],[-6.644,11.74,8.243],[-6.658,24.873,8.061],[-6.642,27.612,9.684]],
  walk:[[2.553,7.121,1.173],[2.557,8.572,1.196],[1.715,9.676,1.188],[.412,10.352,1.184],[-2.827,10.389,1.184]],
  trees:[[10.753,15.557,3.545,1]],
  shrubs:[[-.824,8.167,.418,.596],[.452,8.493,.451,.555],[4.949,6.394,.496,.461],[7.92,6.541,.511,.506]],
  extra:{
    plan({area,park}){
      area(-9.071,1.278,3.696,11.222,0,0xbab4a9,surface.stone,.008)
      area(7.684,6.489,8.123,1.448,0,0x6d5a50,surface.old,.012)
      park(-4.213,11.284,.025)
    },
    collide(solid,post){
      solid(-10.767,1.664,.153,10.748)
      post(...courtPost,.081)
    },
    draw:carport
  }
})
export const sideWest=[block(201,1.21,5.198,'#806e65'),block(202,1.109,5.349,'#806c62'),ranch]
