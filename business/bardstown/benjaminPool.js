import {turn,shift,white,courses} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {home,door,sash,stoop} from './architecture.js'
import {yard} from './yards.js'

// From the lawn the tall rear hip shelters a two-level porch. Leave
// the lower terrace open between the posts and the pool.
const timber=0x8a684e,deck=2.241
const posts=[1.438,3.817,6.198,8.562]
function terrace(m,b,near){
  m.place(b)
  if(!near){
    // The light clapboard is confined to the two-story pool elevation.
    m.place(shift(b,1.513,-8.426,2*turn))
    courses(m,0,-.034,0,14.135,4.254,0xe4dfd3,finish.siding)
    m.place(b)
    m.box(4.994,deck-.191,-10.411,7.301,.19,4.283,timber,72,72,true)
    m.box(4.999,4.207,-12.416,7.318,.192,.184,timber)
    for(const x of posts)m.box(x,.013,-12.416,.161,4.287,.159,timber)
    for(const x of [1.438,8.562]){
      m.box(x,4.186,-10.414,.155,.201,4.196,timber)
      m.box(x,.011,-8.486,.151,4.328,.146,timber)
    }
  }
  for(const [x,z,w,a] of [[4.996,-12.404,7.096,0],[8.551,-10.451,3.914,turn],[1.435,-9.633,2.187,turn]]){
    m.place(shift(b,x,z,a))
    if(!near){
      for(const h of [deck+.103,deck+.891])m.box(0,h,0,w,.076,.085,timber)
    }else{
      const n=Math.ceil(w/.154)
      for(let i=1;i<n;i++)m.box(w*(i/n-.5),deck+.179,0,.03,.714,.039,0x674c3b)
    }
  }
  m.place(b)
  const {rod}=sculpture(m,0,0)
  const run=3.457,n=13,step=run/n,h=(deck-.022)/n
  if(!near){
    for(let i=0;i<n;i++)m.box(1.347-step*(i+.5),deck-h*(i+1),-11.568,step,h,1.422,timber,72,72,true)
    for(const z of [-12.224,-10.914])for(const y of [-.138,.834])
      rod([1.347,deck+y,z],[1.347-run,y+.022,z],.061,.061,timber,4)
  }
  for(const z of [-12.224,-10.914])for(let i=0;i<=n;i++){
    const big=i%4===0||i===n
    if(big===near)continue
    const w=big?.094:.039
    m.box(1.347-step*i,deck-h*i-.037,z,w,.901,w,timber)
  }
  m.place(b)
}

const garden=yard({
  pools:[[4.899,-18.142,3.693]],
  sheds:[[-6.898,-21.011,4.264,2.992,1.992,.769,-.011,
    {wall:0xd2c6af,roof:0x545b65,shape:'side',skin:finish.siding,cover:finish.shingle,bays:[[0,2.114,1.793,white]]}]],
  fences:[[-10.284,-15.465,15.188,1.711,turn,0x584943],[-8.036,-7.986,4.637,1.769,.025,0x53443c],
    [.676,-23.002,21.935,1.753,.011,0x554742],[11.598,-15.568,15.235,1.754,turn+.01,0x584942],
    [10.121,-8.016,3.093,1.767,.038,0x5f5146]],
  pads:[[4.827,-11.638,8.135,6.767,0,0xbca68d],[3.698,-16.374,5.392,6.32,0,0xc2ab8d,.008],
    [-.205,-11.723,4.839,2.834,.004,0xc4b19a,.007]],
  lawns:[[-.041,-4.061,22.605,38.418],[4.619,-20.531,14.045,5.354]],
  plan({patch}){
    patch([[-.387,6.719],[1.981,6.718],[1.245,9.891],[-.23,10.716]],.009,0xbfb3a3,surface.stone)
    // Meet the sidewalk laid out from the bend at 239.
    patch([[-23.307,17.019],[10.927,16.684],[10.916,17.842],[-23.304,18.163]],.008,0xbfb9af,surface.stone)
  }
})
const split=home(366,{
  type:'house',turns:.096/turn,skin:'brick',wall:'#ac7459',trim:'#eceae5',roof:'#787470',door:'#503e32',
  garage:'#eeebe4',infill:false,
  blocks:[[1.513,-1.548,14.138,13.728,4.218,2.683,'hip'],
    [-2.357,1.926,6.523,9.613,3.442,2.493,'gable','brick','#af7862','brick','#a97056'],
    [4.153,3.404,3.508,4.558,3.921,1.288,'gable']],
  covers:[[4.983,-7.172,7.452,10.826,4.271,2.174,'hip',[]]],
  garages:[[-2.352,6.733,4.963,2.449,'lights']],
  doors:[door(1.636,5.316,.496,'storm',1.118,2.192),door(4.994,-8.412,deck,'glass',1.899,1.914,2),
    door(5.011,-8.412,.117,'glass',1.439,1.944,2)],
  porches:[stoop(1.61,5.316,1.34,1.682,.496,3.057,.411,'shed',0)],
  windows:[sash(4.156,5.683,2.216,1.652,1.332,2,'grid'),sash(7.294,5.316,1.123,1.456,1.349),
    sash(8.582,-.485,1.032,1.106,2.416,1,'plain',1),sash(8.582,-5.413,1.115,1.083,2.371,1,'plain',1),
    sash(-5.556,-5.824,1.147,1.274,2.363,1,'plain',-1),
    ...[.597,2.781].flatMap(y=>[-4.122,-1.194,7.469].map(x=>sash(x,-8.412,1.112,1.098,y,1,'plain',2)))],
  downspouts:[[-5.533,6.741,3.434],[8.52,5.316,4.146],[-5.476,-8.412,4.169,2],[8.544,-8.412,4.176,2]],
  drive:[[-2.463,6.704,5.468],[-2.501,13.279,5.149],[-2.513,19.577,5.227],[-2.489,21.403,6.919]],
  walk:[[1.607,6.921,1.194],[1.636,8.607,1.303],[.918,9.577,1.369],[-.628,9.733,1.376]],
  shrubs:[[2.952,6.774,.539,.669],[4.081,6.871,.691,.647],[5.094,6.744,.559,.551],
    [7.809,6.314,.684,1.747],[8.606,7.391,.587,.809],[4.93,12.76,.869,1.176]],
  extra:{
    ...garden,
    collide(solid,post){
      garden.collide(solid,post)
      for(const x of posts)post(x,-12.416,.094)
      for(const x of [1.438,8.562])post(x,-8.486,.093)
      solid(-.381,-11.568,3.458,1.422)
    },
    draw(m,b,near){
      garden.draw(m,b,near)
      terrace(m,b,near)
    }
  }
})

export const benjaminPool=[split]
