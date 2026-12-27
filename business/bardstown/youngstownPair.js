import {shift,hip,vent,white,iron,concrete} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,sash,door,stoop} from './architecture.js'

// The eastern pair already supplies the parking court, wheel stops and
// walk to 248. Continue just the diagonal end of the slab in front of 247.
const screen=[-3.456,22.326,.368]
function finishCourt({patch,area}){
  patch([[-5.458,11.728],[4.03364,10.71281],[4.11312,31.90966],[2.316,31.914]],-.008,0xbcb6aa,surface.old)
  area(9.817,10.292,2.461,1.861,0,0xada69a,surface.stone,.016)
  area(screen[0],screen[1],3.945,4.481,screen[2],0xb4ada0,surface.stone,.01)
  // Suppress the old pavement shadows below both walks and the bin pad.
  area(11.26,.157,38.97,15.894,0,0x77854a,surface.grass,-.019)
  patch([[-6.76,13.291],[-2.974,13.291],[3.126,30.188],[-1.624,30.188]],-.019,0x77854a,surface.grass)
}

function bins(m,b,near){
  m.place(shift(b,...screen))
  if(!near){
    m.box(-1.633,.016,0,.118,1.669,4.209,0x82796a,63)
    for(const s of [-1,1]){
      m.box(-.092,.017,2.054*s,3.184,1.67,.112,0x82796a,63)
      m.box(.181,.068,.884*s,1.842,1.069,1.602,0x375144,2)
      m.box(.181,1.137,.884*s,1.939,.091,1.689,iron)
    }
  }else{
    for(const s of [-1,1])for(const x of [-1.638,1.456])
      m.box(x,.015,s*2.056,.148,1.751,.142,0xaca393)
  }
}

function westBlock(id,center,base,roof){
  const south=id===247,front=6.171,rear=-5.367
  const windows=[]
  for(const s of [-1,1])for(const y of [.876,3.812]){
    windows.push(sash(center+6.217*s,5.557,1.003,1.387,y,1,'blind'),
      sash(center+2.953*s,front,1.014,1.397,y,1,'blind'))
    for(const x of [1.984,5.896])windows.push(sash(center+x*s,rear,1.074,1.344,y,1,'plain',2))
  }
  windows.push(sash(center,front,1.056,1.172,3.939,1,'plain'))
  const units=[-5.415,-4.152,3.835,5.206].map(x=>center+x)
  return home(id,{
    turns:-1,type:'apartments',skin:'brick',infill:false,wall:'#ad7354',trim:'#f1eee6',roof,door:'#4d4840',
    blocks:[[center,.095,15.242,10.924,base,1.897,'hip'],[center,5.707,10.404,.928,base-.041,0,'flat']],
    windows,doors:[door(center,front,.139,'glass',1.254,2.25)],
    porches:[stoop(center,front,2.762,1.474,.139,2.528,.699,'gable',2)],
    downspouts:[-1,1].flatMap(s=>[[center+s*7.503,rear,base,2],[center+s*7.503,5.557,base]]),
    walk:south?[[center,7.578,1.347],[-.757,11.487,1.348]]:[[7.784,-8.23,1.311],[17.376,10.992,1.292]],
    extra:{
      plan:south?finishCourt:undefined,
      collide(solid){
        for(const x of units)solid(x,-6.215,.82,.807)
        if(south)solid(screen[0]-.054,screen[1]+.021,3.322,4.22,screen[2])
      },
      draw(m,b,near){
        m.place(b)
        if(!near){
          // The center bay projects beyond the main hip under a shorter hip.
          hip(m,center,1.292,10.926,10.38,base+.054,1.718,parseInt(roof.slice(1),16),finish.hip,white,finish.hipEnd)
          for(const x of units)vent(m,x,.022,-6.215,.69,.677,.563)
        }else{
          for(let i=0;i<6;i++)m.box(center+(i-2.5)*.793,base+1.879,.082,.228,.271,.213,0x514b47)
          for(const s of [-1,1])m.box(center+s*5.223,base+.739,-.187,.157,.626,.148,iron)
          if(south)for(const [x,z] of [[3.71,12.241],[-3.251,12.575]])
            m.box(x,.014,z,1.996,.124,.18,0x938b81,concrete)
        }
        if(south)bins(m,b,near)
        m.place(b)
      }
    }
  })
}
export const youngstownPair=[westBlock(247,-.724,5.791,'#806e65'),westBlock(248,-.529,5.746,'#7e6c62')]
