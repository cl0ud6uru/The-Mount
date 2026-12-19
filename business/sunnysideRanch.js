// Sunnyside Drive. The roof spans the screened corner porch and the house.
import {shift,turn,white,iron,panes,panel,gable,awning,rail,shrub} from './kit.js'
import {sculpture} from '../sissyPatio.js'

const siding=16,roof=0x635f5a,trim=0xf9f8ee,stone=0x958878,navy=0x303944
const shades=[[-4.67,2.53,2.36,3],[1.79,1.91,2.56,2]]
const entry=-1.53

export const sunnysideRanch={
  x:-147.88,z:817.46,angle:-2.65802,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.05,0,14.4,.74,9.56,stone,4)
      m.box(0,.68,0,14.4,2.5,9.56,0xffffff,siding)
      m.box(0,3.1,0,14.99,.14,10.12,trim,0,0,true)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,10.17,15.04,3.2,1.41,roof,trim,white,siding)
      m.place(b)
      for(const [x,w,y,n] of shades){
        panes(m,x,1.47,4.806,w-.23,1.37,n,trim,2)
        awning(m,x,y,4.8,w,.76,3.025-y,trim,.103)
        m.box(x,y-.105,5.59,w+.053,.089,.067,navy)
      }
      // Blue storm door, concrete landing and projecting white pediment.
      m.box(entry,.72,4.804,1.108,2.21,.127,trim)
      m.box(entry,.76,4.876,.905,2.096,.041,navy)
      panel(m,entry,.936,4.904,.806,1.819,81,0xb0c6db)
      m.box(entry,.005,5.328,2.89,.708,1.236,stone,4,66)
      for(let i=0;i<3;i++)m.box(entry,0,6.097+i*.306,1.894,.532-i*.175,.309,stone,0,66)
      for(const s of [-1,1])m.box(entry+s*1.315,.711,5.817,.088,2.344,.088,trim)
      gable(m,entry,4.48,3.626,3.414,3.061,.751,roof,trim,trim,siding)
      panes(m,5.824,.689,4.813,2.714,2.414,3,0xa7a396,2)
      m.place(shift(b,7.2,3.429,turn))
      panes(m,0,.689,.033,2.702,2.414,3,0xa7a396,2)
      m.place(shift(b,0,-4.78,Math.PI))
      for(const x of [-4.84,-.82,3.82])panes(m,x,1.49,.04,1.54,1.297,2,trim,2)
      return
    }
    const {rod}=sculpture(m,0,0)
    for(const [x,w,y] of shades)for(const s of [-1,1]){
      const edge=x+s*(w/2-.035)
      rod([edge,3.044,4.801],[edge,y+.019,5.583],.041,.041,navy,4)
    }
    for(const s of [-1,1]){
      m.place(shift(b,entry+s*1.313,5.408,s*turn))
      rail(m,0,.713,0,1.08,.857,iron)
      m.place(b)
      m.box(entry+s*1.313,2.929,5.817,.193,.147,.193,trim)
    }
    m.box(entry-.38,1.682,4.941,.063,.123,.074,0xada688)
    m.box(entry-.83,2.418,4.895,.177,.297,.176,iron)
    m.box(entry-.83,2.457,4.993,.11,.195,.035,0xffebc2)
    rail(m,5.83,.71,4.922,2.634,.804,0x595653)
    m.box(7.137,.246,4.936,.105,2.923,.111,0x493f3a)
    rod([7.137,.3,4.936],[7.36,.054,5.224],.066,.066,0x493f3a,6)
    for(const [x,r,h] of [[-7.2,.796,1.58],[-6.27,.552,.741],[-5.39,.389,.609],[-3.542,.502,.695]])
      shrub(m,x,5.263,r,h)
  },
  collide(solid){
    // Leave the center of the stoop clear all the way to the storm door.
    for(const s of [-1,1])solid(entry+s*1.313,5.408,.093,1.08)
  },
  plan({walk}){
    // Unmarked concrete drive from Sunnyside to the detached rear garage.
    walk(9.52,2.18,3.986,24.824)
  }
}
