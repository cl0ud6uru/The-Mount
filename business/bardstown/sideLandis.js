import {turn,shift,white,metal,rail,rectangle,panel} from '../kit.js'
import {home,sash,door,stoop,hall} from './architecture.js'
import {surface} from '../../pavement.js'

// The base mask mistakes the tree shadows for asphalt. Keep the grass
// above that mask and below the concrete, street edges and garden beds.
const lawn=(patch,corners)=>patch(corners,-.019,0x77854a,surface.grass)

// Two short roofs behind Clarks, separated by a narrow strip of grass.
const sheds=[[15.18,-13.26,3.35,2.96,-.083],[14.85,-8.85,3.06,2.76,-.064]]
const clarks=home(223,{
  skin:'brick',wall:'#a56950',roof:'#a5a49e',trim:'#ede7dd',infill:false,
  blocks:[[.54,1.39,15.71,8.48,2.79,1.43,'hip']],
  chimneys:[[-2.33,.18,.658,.534,4.65]],
  doors:[door(-.68,5.63,.19)],
  windows:[sash(-4.98,5.63,1.64,1.24,.94,2),sash(2.19,5.63,1.24,1.24,.94),
    sash(6.08,5.63,1.47,1.24,.94,2),sash(-7.315,.38,.94,1.14,1.06,1,'plain',-1),
    sash(-3.55,-2.85,1.47,1.21,.97,2,'plain',2),sash(4.52,-2.85,1.13,1.26,.94,1,'plain',2)],
  porches:[stoop(-.68,5.63,1.93,.94,.19,2.7,0,'none',0)],
  drive:[[-9.44,1.33,3.56],[-9.4,6.56,3.44],[-6.87,11.83,3.22],[-5.97,16.46,4.47]],
  walk:[[-9.17,7.19],[-.68,7.19],[-.68,6.57]],
  trees:[[-10.39,11.27,6.93,0,.82],[-2.37,9.64,5.5,0,.74],[10.56,10.21,4.91,0,.81]],
  shrubs:[[2.71,6.57,.674,.78],[5.21,6.51,.748,.92],[8.79,5.87,.834,1.38]],
  extra:{
    plan({patch}){
      lawn(patch,[[-13.84,15.45],[16.32,14.91],[16.32,-7.19],[-13.84,-7.19]])
      lawn(patch,[[-13.84,-7.19],[16.32,-7.19],[20.22,-17.8],[-11.6,-10.83]])
    },
    collide(solid){for(const part of sheds)solid(...part)},
    draw(m,b,near){
      if(near)return
      const [rear,front]=sheds
      m.place(shift(b,rear[0],rear[1],rear[4]))
      m.box(0,0,0,rear[2],2.74,rear[3],0xe3ded2,metal)
      m.box(0,2.74,0,rear[2]+.23,.132,rear[3]+.24,0xa17868,0,metal,true)
      const f=shift(b,front[0],front[1],front[4])
      hall(m,f,0,0,front[2],front[3],1.91,.57,{wall:0xd2cec4,roof:0x999995})
      m.place(f)
      const face=front[3]/2
      m.box(0,.037,face+.026,1.74,1.75,.072,0x77746c)
      for(const x of [-.411,.411])panel(m,x,.082,face+.068,.789,1.655,metal,white)
      m.place(b)
    }
  }
})
for(const part of sheds)clarks.revision.outlines.push(rectangle(clarks,...part))

// The two Federick Court drives are on opposite sides of their respective
// front gables. Leave the adjoining metal carport on the neighboring parcel.
const backFence=[-1.49,-20.67,19.912,.124,.0271]
const federick=home(224,{
  turns:(2.461-2.52215)/turn,skin:'brick',wall:'#a26651',roof:'#806c62',trim:'#f2ede5',infill:false,
  blocks:[[-1.29,1.52,13.62,7.82,3.09,2.41,'side'],[-4.26,6.09,7.64,1.32,3.08,0,'flat']],
  gables:[[-4.26,6.76,7.74,5.12,3.09,1.96,'siding','#ebe8df']],
  doors:[door(.45,5.43,.32),door(-.12,-2.39,.5,'glass',1.1,2.1,2)],
  windows:[sash(-6.95,6.753),sash(-4.59,6.753),sash(-2.16,6.753),
    sash(3.36,5.43,1.72,1.32,.94,2),sash(-5.94,-2.39,1.51,1.34,.94,2,'plain',2),
    sash(-2.09,-2.39,1.01,1.31,.96,1,'blind',2),sash(3.44,-2.39,1.21,1.21,1.02,1,'plain',2)],
  porches:[stoop(.71,5.43,2.18,1.46,.32,2.84,.3,'shed',2)],
  drive:[[7.82,-4.58,3.28],[7.94,8.24,3.33],[7.71,16.68,3.21],[7.97,21.41,4.74]],
  walk:[[7.71,8.63],[.44,8.63],[.44,6.89]],
  shrubs:[[-7.04,7.42,.62,.92],[-4.57,7.45,.58,.81],[-2.03,7.43,.62,.88]],
  trees:[[12.4,15.63,5.03,0,.72]],
  extra:{
    plan({patch}){
      // Retain the short paved tail behind the drive, beside the deck.
      lawn(patch,[[-10.52,20.74],[10.96,20.95],[10.65,-4.58],[-9.4,-4.58]])
      lawn(patch,[[-9.4,-4.58],[6.18,-4.58],[6.41,-6.12],[-9.64,-6.12]])
      lawn(patch,[[-9.64,-6.12],[10.65,-6.12],[10.74,-20.97],[-11.44,-20.4]])
    },
    collide(solid){
      solid(1.12,-4.69,8.43,4.6)
      solid(...backFence)
    },
    draw(m,b,near){
      const timber=0x9b8167
      m.place(b)
      if(!near){
        // The white metal awning only covers the drive end of the rear deck.
        m.box(1.12,.33,-4.69,8.43,.17,4.6,timber,72,72,true)
        for(const x of [-2.99,.96,5.21])m.box(x,0,-6.87,.123,x<0?1.34:2.43,.121,x<0?timber:white)
        const a=[.74,2.83,-2.34],e=[5.45,2.83,-2.34],c=[5.45,2.52,-7.06],d=[.74,2.52,-7.06]
        const under=([x,y,z])=>[x,y-.102,z]
        m.face(a,e,c,d,metal,0xe7e5dc)
        m.face(under(d),under(c),under(e),under(a),0,white)
        for(const [p,q] of [[e,c],[c,d],[d,a]])m.face(under(p),under(q),q,p,0,white)
        m.box(3.087,2.32,-6.87,4.527,.136,.147,white)
        m.place(shift(b,backFence[0],backFence[1],backFence[4]))
        m.box(0,0,0,backFence[2],1.78,backFence[3],0x786559,72)
      }else{
        rail(m,-1.02,.5,-6.89,3.92,.85,timber,.222)
        m.place(shift(b,-3.018,-4.69,turn))
        rail(m,0,.5,0,4.427,.85,timber,.222)
        m.place(b)
        for(let i=1;i<3;i++)m.box(5.335+i*.147,.013,-3.57,i*.294,(3-i)*.159,1.27,timber)
        m.place(shift(b,backFence[0],backFence[1],backFence[4]))
        for(let j=0;j<=9;j++)m.box(backFence[2]*(j/9-.5),0,0,.143,1.87,.16,0x695341)
      }
      m.place(b)
    }
  }
})

export const sideLandis=[clarks,federick]
