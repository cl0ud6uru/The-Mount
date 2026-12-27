import {shift,white,iron,metal,concrete,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {sash,door,stoop,home,hall,bay} from './architecture.js'

// Both houses face the short cross streets. Small tin roofs in the
// back yards and the narrow paired gravel tracks distinguish the two lots.
const meadow=home(126,{
  wall:'#d3b991',roof:'#625e58',trim:'#f8f1df',door:'#f0ece0',infill:false,
  blocks:[[0,1.482,9.837,8.881,2.381,2.382,'side'],[-2.612,-4.326,4.591,3.233,2.305,.682,'flat']],
  windows:[sash(-3.091,5.925,2.138,1.302,.691,3,'grid'),sash(2.745,5.925,1.376,1.427,.692,2),
    sash(-4.918,.785,1.038,1.298,.73,1,'plain',-1),sash(4.92,-.998,1.011,1.239,.748,1,'plain',1),
    sash(4.92,2.561,1.011,1.239,.748,1,'grid',1)],
  doors:[door(-.782,5.925,.172,'storm',.957,2.067)],
  drive:[[-7.129,-10.561,3.23],[-7.072,6.341,3.591],[-6.866,20.813,3.896]],paving:'gravel',
  walk:[[-.817,5.949],[-.843,6.937],[-6.776,7.398]],
  shrubs:[[2.652,6.629,.614,.661],[-3.589,6.477,.476,.539],[-2.111,6.709,.432,.482]],
  extra:{
    plan({park,walk}){
      park(-6.953,.223,Math.PI-.017)
      park(-6.85,9.217,.019)
      walk(-3.985,-12.031,1.065,13.481,.135)
    },
    collide(solid){solid(7.762,-20.831,3.396,6.483,.171);solid(.488,-16.8,2.719,3.617)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-4.651,1.614,.877,.482,3.541,.531,0x83604c,80)
        m.box(-4.661,5.121,.877,.623,.23,.692,iron)
        shedRoof(m,-5.066,-.158,-2.716,-6.093,2.831,2.221,metal,0xd0d0c5,white)
        shedRoof(m,2.226,4.956,-2.774,-6.331,2.684,2.062,metal,0x628372,white)
        for(const x of [2.322,4.874])m.box(x,.043,-6.186,.089,2.093,.086,white)
        hall(m,b,.488,-16.8,2.719,3.617,2.119,.471,{wall:0xc5c6b6,roof:white})
        const f=shift(b,7.762,-20.831,.171)
        hall(m,f,0,0,3.396,6.483,2.19,.477,{wall:0xe1dac6,roof:0x658375})
        bay(m,0,3.241,2.402,1.949,white)
      }else{
        m.box(-.799,.024,6.448,1.926,.122,.957,0x9c9b93,concrete,concrete)
        m.box(5.879,.006,8.964,1.21,.446,.62,0xe9e8e2)
        m.box(5.879,.445,8.964,1.107,.027,.531,0x564732)
      }
    }
  }
})
const paired=home(133,{
  wall:'#e9dfc0',trim:'#fffaf0',roof:'#646467',door:'#eae7dd',
  blocks:[[.002,1.339,15.992,9.282,2.63,2.301,'side'],
    [-.572,-4.308,5.551,3.367,2.624,1.404,'gable'],[5.062,-3.577,5.941,1.207,2.433,.584,'hip']],
  windows:[sash(-5.437,5.98,1.087,1.583,.756),sash(-.501,5.98,1.136,1.593,.738),
    sash(2.121,5.98,1.114,1.591,.731),sash(6.567,5.98,1.023,1.621,.761),
    sash(-7.996,.625,1.116,1.543,.738,1,'grid',-1)],
  doors:[door(-2.593,5.98,.177,'storm'),door(4.313,5.98,.183,'glass')],
  porches:[stoop(-2.593,5.98,3.224,1.576,.177,2.521,.859,'gable',2,'iron'),
    stoop(4.313,5.98,2.61,1.197,.18,2.489,.919,'gable',2,'iron')],
  shrubs:[[-.496,6.691,.563,.929],[1.183,6.623,.641,1.002],[2.255,6.719,.696,1.286]],
  trees:[[-4.74,-10.526,8.474,0]],
  extra:{
    plan({area,park}){
      for(const x of [-10.31,10.491])for(const s of [-1,1])
        area(x+s*.875,4.284,.757,22.001,x<0?.022:-.009,0xbcb49e,surface.gravel)
      park(-10.486,.121,-.01)
      park(10.451,7.619,Math.PI-.025)
    },
    collide(solid){
      solid(-10.538,-6.687,3.967,6.069)
      solid(10.429,-10.646,3.814,6.756)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const [x,z,w,d] of [[-10.538,-6.687,3.967,6.069],[10.429,-10.646,3.814,6.756]]){
          hall(m,b,x,z,w,d,2.299,.685,{wall:0xd3cbbb,roof:0x9a9a96})
          bay(m,x,z+d/2,2.679,2.071,white)
        }
        m.box(.417,3.154,-.674,.494,1.958,.514,0x766353,80)
        m.box(.417,5.112,-.674,.599,.086,.62,iron)
      }else{
        for(const x of [-4.011,-1.281,3.069])m.box(x,.094,7.047,.379,.327,.381,0xa26c4d)
      }
    }
  }
})
export const fairlane=[meadow,paired]
