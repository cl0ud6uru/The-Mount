import {shift,turn,white,metal,rail,panel,gable} from '../kit.js'
import {finish} from '../village/finishes.js'
import {home,sash,door,stoop} from './architecture.js'

// The dark board fence follows the side of the Stout drive, then turns
// along the street. Its short return lands on the rear of the house.
const boards=[
  [8.93,10.149,.105,5.796],[17.847,13.047,17.934,.105],
  [26.816,2.302,.105,21.59],[12.431,-8.475,28.783,.105],[-1.962,-8.092,.105,.803],
  [-2.329,-7.802,.829,.105],[8.756,7.266,.396,.105]
]
const pool=[16.87,3.26,3.79]
function cover(m){
  const [x,z,r]=pool
  const point=(i,y,d=r)=>[x+d*Math.sin(i*Math.PI/9),y,z+d*Math.cos(i*Math.PI/9)]
  for(let i=0;i<18;i++){
    const a=point(i,1.165),b=point(i+1,1.165),c=point(i,1.21,r-.13),d=point(i+1,1.21,r-.13)
    m.face(point(i,0),point(i+1,0),b,a,metal,i%2?0xb4b7af:0x9faba9)
    m.face(a,b,d,c,0,0x444849)
    m.face(c,d,[x,1.03,z],null,0,i%3?0x48554c:0x47534a)
  }
}

const corner=home(233,{
  turns:.05877/turn,skin:'brick',wall:'#b68e62',roof:'#a39589',trim:'#efece3',garage:'#eceae2',door:'#755243',infill:false,
  blocks:[[-6.59,-.2,8.8,15.55,2.605,1.48,'hip'],[.22,3.605,13.64,7.133,2.462,1.139,'hip'],
    [4.932,3.341,7.54,8.02,2.414,1.427,'hip'],[-10.937,-1.172,3.246,2.896,2.493,.507,'hip']],
  windows:[sash(-8.78,7.575,.935,1.127,1.016),sash(-3.62,7.575,1.06,1.135,.999),
    sash(-10.99,3.76,1.009,1.141,1.015,1,'plain',-1),sash(-10.99,1.617,.808,.907,1.191,1,'plain',-1),
    sash(-12.56,-1.38,1.707,1.33,.791,2,'blind',-1),
    sash(-8.003,-7.975,1.123,1.123,.971,1,'plain',2),sash(-5.241,-7.975,1.153,1.152,.958,1,'blind',2),
    sash(-2.19,-4.841,.92,1.05,1.044,1,'plain',1),
    sash(4.6,-.669,.825,.528,1.501,1,'plain',2),sash(6.75,-.669,.805,.541,1.489,1,'plain',2)],
  doors:[door(-10.99,-3.933,.221,'storm',1.064,2.072,-1),door(-10.99,6.443,.127,'double glass',1.821,2.123,-1)],
  garages:[[4.933,7.351,5.362,2.126,'panel',0]],
  porches:[stoop(-10.99,-3.933,2.693,2.881,.221,2.462,.517,'hip',2,'open',-1)],
  paving:'asphalt',
  drive:[[4.906,7.305,7.456],[4.878,12.118,7.628],[4.781,13.975,8.041]],
  drive2:[[-10.906,7.043,5.032],[-19.079,7.165,5.105],[-25.318,7.307,5.19],[-26.755,7.381,5.652]],
  walk:[[-14.663,4.989,.992],[-14.717,-3.932,.993],[-13.738,-3.932,1.017]],
  trees:[[-18.031,-11.16,4.26,0,.862]],
  extra:{
    plan({park}){park(-17.918,5.857,-turn)},
    collide(solid,post){
      for(const piece of boards)solid(...piece)
      solid(10.021,3.315,1.578,3.184)
      post(...pool)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const [x,z,w,d] of boards)m.box(x,.019,z,w,1.741,d,0x6f655b,72)
        cover(m)
        m.box(10.021,-.024,3.315,1.578,1.771,3.184,0xe6e3d8,metal)
        gable(m,10.021,3.315,1.779,3.489,1.734,.226,0xa1745c,white,white,metal,metal)
      }else{
        for(const [x,z,w,d] of boards){
          const n=Math.ceil(Math.max(w,d)/2.73)
          for(let j=0;j<n;j++)m.box(x+(w>d?w*(j/n-.5):0),0,z+(d>w?d*(j/n-.5):0),.14,1.804,.14,0x66554b)
        }
        for(const [x,y,z] of [[-6.62,4.138,1.235],[-6.61,4.144,-2.042],[4.878,3.878,3.013]]){
          m.box(x,y-.15,z,.212,.384,.212,0xc1bdb6)
          m.box(x,y+.227,z,.387,.083,.387,white)
        }
      }
    }
  }
})

// Leave the interruptions in the lower bank. The tilt is the same as the
// rear roof plane, including the overhang at the gutter.
function arrayRoof(m){
  const point=(x,z,h)=>[x,2.84+.137+2.698*(1+(z+.18)/(9.565/2+.235))+h,z]
  for(const [v,u,l,n] of [[-1.571,-2.836,0,10],[-2.844,-4.135,0,3],[-2.844,-4.135,4,1],
    [-2.844,-4.135,6,4],[-4.143,-4.974,0,2],[-4.143,-4.974,8,2]]){
    const a=-6.674+l*1.064,b=a+1.064*n
    m.face(point(a,v,.046),point(b,v,.046),point(b,u,.046),point(a,u,.046),0,0x8893a0)
    for(let i=0;i<n;i++){
      const x=a+1.064*i+.014,y=x+1.036
      m.face(point(x,v-.014,.055),point(y,v-.014,.055),point(y,u+.014,.055),point(x,u+.014,.055),0,0x2e3545)
    }
  }
}
const deckEdges=[-3.143,1.281],wood=0xb2997d

const gene=home(234,{
  turns:.13657/turn,skin:'brick',wall:'#a65037',roof:'#595b5f',trim:'#f0eee8',door:'#534644',garage:'#eeeae3',infill:false,
  blocks:[[-1.62,-.18,11.58,9.565,2.84,2.698,'side'],[5.823,-1.053,3.586,6.622,2.981,0,'flat']],
  windows:[sash(-5.971,4.603,1.567,1.293,.946,2),sash(1.422,4.603,1.756,1.319,.921,2,'blind'),
    sash(-7.41,-1.495,1.215,1.315,.923,1,'plain',-1),sash(-7.41,1.494,1.185,1.315,.923,1,'blind',-1),
    sash(4.17,3.466,.981,1.326,.938,1,'plain',1),
    sash(7.616,-.224,1.164,1.123,.979,1,'blind',1),sash(7.616,-2.97,1.127,1.144,.979,1,'plain',1)],
  doors:[door(-2.312,4.603,.342,'storm',1.135),door(-1.14,-4.963,.519,'glass',1.127,2.087,2)],
  garages:[[5.855,2.258,2.764,2.224,'panel',0]],
  porches:[stoop(-2.312,4.603,3.37,1.287,.342,2.773,.858,'gable',2,'open')],
  paving:'asphalt',
  drive:[[6.994,2.213,6.851],[6.801,8.813,6.757],[5.764,19.852,6.634],[5.617,21.652,7.478]],
  drive2:[[9.131,-3.137,2.919],[9.044,2.346,2.968]],
  walk:[[3.651,7.679,1.201],[-2.312,7.679,1.193],[-2.312,5.822,1.203]],
  trees:[[9.751,-10.575,7.43,0,.964]],
  extra:{
    plan({walk,park}){
      walk(4.528,-6.042,6.277,3.404)
      park(8.253,8.421)
    },
    collide(solid){
      for(const x of deckEdges)solid(x,-6.894,.105,3.911)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        arrayRoof(m)
        // Continue the porch ridge to the valley on the steep street slope.
        const crest=[-2.312,3.768,4.157],valley=[-2.312,3.768,3.337]
        m.face([-3.238,3.343,4.157],crest,valley,null,finish.shingle,0x595b5f)
        m.face(crest,[-1.386,3.343,4.157],valley,null,finish.shingle,0x595b5f)
        m.box(-.931,.014,-6.864,4.533,.505,3.877,wood,63)
      }else{
        for(let i=1;i<=2;i++)m.box(-.931,.001,-8.794-.148*(3-i),4.491,.173*i,.296*(3-i),wood)
        for(let i=1;i<15;i++)m.box(-.931,.516,-4.963-.255*i,4.474,.008,.016,0x89735e)
        for(const x of deckEdges){
          m.place(shift(b,x,-6.894,turn))
          rail(m,0,.518,0,3.824,.877,wood,.218)
        }
        for(const s of [-1,1]){
          m.place(shift(b,-1.62+s*5.79,-.18,s*turn))
          panel(m,0,3.981,.025,.889,.437,0,white)
          for(let i=0;i<4;i++)panel(m,0,4.031+i*.084,.041,.773,.034,0,0x665b54)
        }
        m.place(b)
      }
    }
  }
})

export const stoutGene=[corner,gene]
