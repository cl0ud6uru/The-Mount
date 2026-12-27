import {turn,white,concrete,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,sash,door} from './architecture.js'

// An inset front door between the long window gable and the shorter
// front wall. The garage occupies the right end of the main ridge.
const firstRanch=home(231,{
  turns:.01855/turn,skin:'siding',wall:'#e5d7bd',trim:'#f4ead7',roof:'#886e5e',
  door:'#5a493e',garage:'#a19281',infill:false,
  blocks:[
    [.099,-.316,17.119,9.455,2.876,1.216,'side'],
    [-5.046,4.668,6.673,5.964,2.607,.949,'gable'],
    [2.299,5.321,4.186,2.226,2.444,0,'flat']
  ],
  doors:[door(-.743,4.412,.305,'storm'),door(2.641,-5.044,.197,'glass',1.374,2.107,2)],
  garages:[[6.837,4.412,3.104,2.182,'panel',0]],
  windows:[
    sash(-5.058,7.655,3.261,1.508,.775,3,'picture'),
    sash(2.306,6.441,2.215,1.313,.844,2,'blind'),
    sash(8.659,-.29,1.344,1.141,.926,2,'plain',1),
    sash(-8.461,-2.205,1.222,1.289,.932,1,'plain',-1),
    sash(-8.461,.922,1.278,1.275,.928,1,'plain',-1),
    sash(-8.385,4.801,1.119,1.259,.935,1,'plain',-1),
    sash(-5.211,-5.044,1.686,1.29,.882,2,'blind',2),
    sash(-1.122,-5.044,1.702,1.213,.931,2,'plain',2),
    sash(6.332,-5.044,1.403,1.197,1.005,2,'plain',2)
  ],
  drive:[[7.824,4.351,5.914],[7.94,13.44,5.891],[8.064,24.195,5.95],[7.816,26.687,7.634],[7.812,27.872,8.745]],
  walk:[[-.703,6.678,1.439],[-.707,8.595,1.488],[.077,9.328,1.478],[2.481,9.598,1.516],[5.21,9.557,1.517]],
  shrubs:[[-7.22,8.267,.422,.631],[-5.612,8.303,.463,.696],[-4.019,8.268,.429,.605],[-2.443,8.256,.441,.658],
    [3.97,11.137,.622,.432]],
  trees:[[-10.802,22.128,8.693,0],[-3.254,20.439,8.835,0],[-2.825,-17.523,8.515,0]],
  extra:{
    collide(solid){solid(-9.018,-.717,.898,.88)},
    plan({area,patch,walk}){
      area(2.241,7.896,4.55,2.905,0,0xb9ac9c,surface.stone,.012)
      area(-5.041,8.285,7.057,1.26,0,0xe2d6bc,surface.gravel,.012)
      area(4.079,-6.851,10.348,3.632,0,0x938a80,surface.old,.005)
      // Footpath to the existing detached outbuilding beyond the patio.
      patch([[4.906,-8.521],[5.986,-8.521],[6.675,-16.751],[5.533,-16.831]],.006,0xa69f90,surface.stone)
      walk(9.186,-.44,1.051,9.781)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        // The long front pitch continues lower than the garage eave.
        shedRoof(m,-5.041,4.582,6.712,-.315,2.652,4.248,finish.shingle,0x886e5e,white)
        m.face([4.444,2.486,6.515],[4.444,2.486,3.938],[4.444,3.189,3.938],[4.444,2.604,6.515],finish.siding,0xe2d4ba)
        m.box(-.746,.002,5.529,1.866,.297,2.232,0xb7ac9b,concrete,concrete)
        m.box(-.746,.002,6.818,1.764,.149,.381,0xb7ac9b,concrete,concrete)
        m.box(1.36,2.405,6.468,6.181,.229,.155,0xf5ebd7)
      }else{
        for(const x of [-4.187,-.663,3.154,6.746])m.box(x,3.94,-1.108,.246,.283,.271,0x69635c)
        m.box(-.132,3.817,-1.529,.123,.593,.128,0xb5b0aa)
        m.box(-9.018,.02,-.717,.898,.743,.88,0xaaa397,5)
        m.box(2.646,.009,-5.396,1.611,.184,.666,0xbeb5a8,concrete,concrete)
        // Short stone return along the outside edge of the landing.
        m.box(2.723,.021,10.431,3.52,.114,.139,0xa49687,concrete)
        m.box(4.333,.021,11.128,.127,.117,1.365,0xa49687,concrete)
      }
    }
  }
})
export const firstStreet=[firstRanch]
