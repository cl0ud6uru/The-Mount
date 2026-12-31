import {turn,shift,rectangle,vent,white,panel,rail} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,hall,sash,door,stoop,timberStair} from './architecture.js'

// The street bends around the front gardens. These edges connect the four
// concrete aprons without changing the traveled width of Benjamin Place.
const sidewalk=[[-31.84,23.143],[-27.3,22.08],[-10.96,18.86],[-3.87,17.31],
  [1.482,16.93],[6.74,17.1],[11.07,18.14],[17.34,20.26],[25.96,24.65],
  [30.32,28],[33.09,31.86],[38.4,37.62]]
function footpath(patch){
  let last
  for(const [i,[x,z]] of sidewalk.entries()){
    const [a,b]=sidewalk[Math.max(i-1,0)],[c,d]=sidewalk[Math.min(i+1,sidewalk.length-1)]
    const k=.578/Math.hypot(c-a,d-b),u=k*(d-b),v=k*(a-c)
    const ends=[[x-u,z-v],[x+u,z+v]]
    if(last)patch([...last,ends[1],ends[0]],.008,0xbfb9af,surface.stone)
    last=ends
  }
}

// The street is above the back yard. The game has level ground, so keep
// the garage threshold at grade and expose the foundation under the deck.
function rearGarden(patch){
  const center=[3.321,-19.563]
  for(const [r,h,tint] of [[6.417,-.012,0xb3a58b],[4.834,-.003,0x94846d]]){
    const edge=i=>[center[0]+r*Math.cos(i*Math.PI/12),center[1]-r*Math.sin(i*Math.PI/12)]
    for(let i=0;i<24;i+=2)patch([center,edge(i),edge(i+1),edge(i+2)],h,tint,surface.gravel)
  }
}
function raisedDeck(m,b,deck,near){
  const [x,z,w,d,h,tint]=deck,back=z-d/2
  timberStair(m,b,x+w/2,-8.544,1,h,3.231,near,1.207,1.148,tint)
  m.place(b)
  if(near){
    rail(m,x,h,back,w,.923,tint,.147)
    for(const s of [-1,1]){
      const gap=s>0?1.274:0
      m.place(shift(b,x+s*w/2,z-gap/2,turn))
      rail(m,0,h,0,d-gap,.919,tint,.142)
    }
    m.place(b)
    const {round}=sculpture(m,3.321,-19.563)
    for(let i=0;i<19;i++){
      const a=(i+.279*Math.cos(i*2.101))*Math.PI*2/19,r=5.683+.375*Math.sin(i*2.652)
      round(r*Math.sin(a),.042,r*Math.cos(a),.447+.154*Math.cos(i),
        .144+.064*Math.sin(i*1.79),.386,i%3?0xb9ae94:0x988b73,6,3)
    }
    return
  }
  m.box(x,h-.197,z,w,.197,d,tint,72,72,true)
  for(const u of [x-w/2+.097,x,x+w/2-.097]){
    m.box(u,.002,back+.09,.152,h-.149,.148,tint)
    m.box(u,.007,back+.09,.271,.221,.271,0xb9b3a7,66)
    m.box(u,h-.321,z,.102,.126,d-.11,0xb19168)
  }
  // The rear wall has light siding above two low basement openings.
  m.box(1.095,-.043,-7.877,15.584,1.699,.139,0xa8a398,66)
  for(let j=0;j<6;j++){
    const l=-6.689+j*2.595,r=l+2.595
    m.face([r,1.629,-7.925],[l,1.629,-7.925],[l,4.469,-7.925],[r,4.469,-7.925],finish.siding,0xc6bcae)
  }
  m.box(1.095,1.586,-7.937,15.579,.104,.069,0xafa398)
  m.box(1.095,4.318,-7.935,15.718,.205,.343,white,0,0,true)
  m.box(-3.295,2.683,6.378,5.321,.151,.273,0xe6d9c2,66)
  m.box(-3.295,3.536,6.423,7.112,.154,.261,white)
  for(const s of [-1,1]){
    const u=1.095+s*7.795
    const base=[[u,.001,-7.909],[u,.001,3.654],[u,.328,3.654],[u,1.623,-7.909]]
    m.face(...(s>0?base.reverse():base),66,0xa8a398)
  }
  // The front bay and garage share the broad porch shadow.
  m.box(2.362,3.593,4.117,4.607,.571,1.383,0x826051,finish.brick)
}

const shed=[-7.765,-26.579,3.352,3.79,1.201]
function yard({deck,apron,raised=false,runs=[],unit,walkway=false,barn=false,pad,lawn}){
  const [x,z,w,d,h,tint]=deck,back=z-d/2
  const fences=runs.slice(1).map(([c,d],i)=>{
    const [a,b]=runs[i]
    return [(a+c)/2,(b+d)/2,Math.hypot(c-a,d-b),.093,Math.atan2(b-d,c-a)]
  })
  return {
    plan({patch}){
      if(lawn)patch(lawn,-.019,0x77854a,surface.grass)
      // Keep the low flares below the public asphalt at the curb seam.
      patch(apron,-.005,0xbdb6ab,surface.stone)
      if(walkway)footpath(patch)
      if(raised)rearGarden(patch)
      if(pad)patch(pad,.014,0xbab3a6,surface.stone)
    },
    collide(solid){
      solid(x,z,w,d)
      if(raised)solid(x+w/2+.578,-10.143,1.157,4.478)
      else solid(x+w/2+.503,back+.688,1.017,1.117)
      if(unit)solid(...unit,.812,.81)
      for(const p of fences)solid(...p)
      if(barn)solid(...shed)
    },
    draw(m,b,near){
      m.place(b)
      if(raised)raisedDeck(m,b,deck,near)
      if(near){
        if(raised)return
        if(unit)vent(m,unit[0],.012,unit[1],.787,.79,.735)
        for(let i=0;i<=4;i++)m.box(x+w*(i/4-.5),h,back,.091,.867,.089,tint)
        for(const s of [-1,1])m.box(x+s*w/2,h,z+d/2-.06,.091,.867,.089,tint)
        for(let j=0;j<4;j++)m.box(x+w/2+.124+j*.251,.018,back+.688,.253,(4-j)*h/5,1.108,tint,72,72)
        return
      }
      if(!raised)m.box(x,-.048,z,w,h+.048,d,tint,72,72)
      if(!raised)for(const y of [.115,.814]){
        m.box(x,h+y,back,w+.093,.074,.087,tint)
        m.box(x-w/2,h+y,z,.087,.074,d,tint)
        m.box(x+w/2,h+y,z+.647,.087,.074,d-1.294,tint)
      }
      for(const [u,v,width,depth,a] of fences){
        m.place(shift(b,u,v,a))
        const n=Math.ceil(width/3.282)
        for(let i=0;i<n;i++){
          const l=width*(i/n-.5),r=width*((i+1)/n-.5)
          for(const s of [-1,1]){
            const e=s*depth/2
            m.face([s*l,.015,e],[s*r,.015,e],[s*r,1.682,e],[s*l,1.682,e],72,0x887663)
          }
        }
        m.box(0,1.665,0,width,.052,depth+.036,0x796857)
      }
      if(barn){
        const f=shift(b,shed[0],shed[1],shed[4])
        hall(m,f,0,0,shed[2],shed[3],1.933,.948,
          {shape:'gambrel',wall:0xe2e0da,skin:finish.siding,roof:0xd6d6d4})
        m.place(f)
        for(const u of [-.407,.407])panel(m,u,.135,1.931,.795,1.722,finish.door,white)
      }
      m.place(b)
    }
  }
}

const porch=home(239,{
  turns:.01626/turn,skin:'brick',wall:'#995e48',sides:['brick','#a67967'],
  roof:'#706360',trim:'#f0e9df',garage:'#746258',door:'#683d31',infill:false,
  blocks:[[1.095,-2.121,15.57,11.566,4.441,2.982,'side'],
    [-3.295,2.472,6.81,7.704,3.623,2.741,'gable','brick','#905843','brick','#965c4b'],
    [6.762,2.538,4.219,3.64,3.91,1.576,'gable','brick','#99604a','brick','#8c5442']],
  garages:[[-3.295,6.331,5.023,2.545,'lights']],
  doors:[door(1.373,3.667,.86,'glass',1.084,2.18),door(-3.102,-7.951,1.91,'glass',1.662,2.146,2)],
  porches:[stoop(2.369,3.658,4.502,1.338,.861,3.823,.895,'shed',0)],
  windows:[sash(3.44,3.671,1.376,1.494,1.541),sash(6.749,4.365,1.283,1.64,1.414,1,'grid'),
    sash(-5.209,-7.951,1.291,1.323,2.571,1,'plain',2),sash(1.456,-7.951,1.171,1.411,2.492,1,'plain',2),
    sash(5.877,-7.951,1.056,1.315,2.514,1,'plain',2),sash(8.896,-3.245,1.072,1.232,1.806,1,'plain',1),
    ...[1.469,5.874].map(x=>sash(x,-7.959,1.063,.698,.383,1,'plain',2))],
  downspouts:[[-6.578,6.333,3.588],[8.75,4.371,3.864]],
  drive:[[-3.307,6.302,6.513],[-3.307,7.23,6.57],[-4.422,10.578,7.83],[-4.43,12.67,7.541],[-3.393,16.569,5.492],[-3.328,19.154,5.493]],
  walk:[[-1.14,8.275,1.212],[.678,7.778,1.252],[1.373,6.964,1.299],[1.373,4.89,1.296]],
  shrubs:[[4.718,5.218,.435,.612],[6.308,5.485,.554,.697],[8.468,5.405,.569,.807]],
  trees:[[2.829,11.248,3.52,0,.82],[-9.483,-10.814,4.164,0,.86]],
  extra:yard({deck:[-4.038,-9.752,4.65,3.658,1.913,0xd5b894],raised:true,walkway:true,
    apron:[[-6.102,19.029],[-.542,19.004],[.159,20.704],[-6.698,21.403]],
    runs:[[-14.129,-3.768],[-17.37,-21.466],[18.45,-30.28],[14.42,-9.6],[13.51,-7.449]]})
})

// The southern pair have similar steep ridges. Their projecting rear
// gables, deck width, garage color and concrete approaches differ.
const apron=home(240,{
  turns:-.06576/turn,skin:'brick',wall:'#844e3f',sides:['siding','#8b8984'],
  roof:'#505761',trim:'#e9e7da',garage:'#e9e4d9',door:'#3c4342',infill:false,
  blocks:[[.669,-3.016,15.314,11.411,3.076,3.492,'side'],
    [4.716,2.131,7.238,7.268,2.992,2.407,'gable','brick','#874d40','brick','#844f42'],
    [6.341,-7.763,3.826,3.047,2.977,1.387,'gable','siding','#86847e'],
    [-5.878,-7.846,2.206,2.662,2.998,.904,'gable','siding','#a3a097']],
  garages:[[4.716,5.773,5.045,2.361,'plain']],
  doors:[door(.051,2.693,.262,'storm',1.088,2.103),door(2.971,-8.729,.863,'glass double',1.838,2.131,2)],
  porches:[stoop(.018,2.687,1.835,1.063,.262,2.877,.42,'shed',0)],
  windows:[sash(-5.136,2.699,1.083,1.414,.908),sash(-2.102,2.699,1.077,1.41,.902),
    sash(6.189,-9.3,1.902,1.316,.997,2,'grid',2),sash(-4.053,-8.735,.892,1.235,1.104,1,'plain',2),
    sash(-6.181,-9.196,.771,.913,1.382,1,'plain',2)],
  downspouts:[[8.213,5.781,2.951],[-6.848,2.694,3.012]],
  drive:[[4.666,5.743,6.431],[4.746,12.994,6.159],[4.739,16.354,5.859],[4.613,18.94,5.626]],
  walk:[[.051,3.703,1.171],[.073,6.374,1.209],[2.105,6.407,1.204]],
  shrubs:[[-6.14,3.351,.48,1.674],[-5.061,3.37,.464,.776],[-3.184,3.347,.493,.742],[-1.412,3.356,.446,1.457]],
  extra:yard({deck:[3.475,-10.293,5.166,3.232,.863,0x875f45],unit:[8.986,-1.27],barn:true,
    pad:[[7.586,5.386],[10.844,5.386],[10.958,12.796],[7.503,15.706]],
    apron:[[1.717,18.784],[7.486,18.82],[8.444,20.613],[.932,19.898]],
    runs:[[-16.651,-30.774],[-13.903,-31.099],[11.44,-18.43]]})
})
const shedFrame=shift(apron,0,0,apron.rotation)
apron.revision.outlines.push(rectangle(shedFrame,...shed))

const cream=home(241,{
  turns:-.01588/turn,skin:'brick',wall:'#c5ac96',sides:['siding','#e1dacb'],
  roof:'#777368',trim:'#f0ece2',shutter:'#495352',garage:'#584e45',door:'#6f4d34',infill:false,
  blocks:[[.09,-2.987,14.923,11.612,3.043,3.556,'side'],
    [4.192,2.245,6.768,7.443,3.047,2.426,'gable','brick','#bfaa98','brick','#c5b4a4'],
    [-5.331,1.893,4.035,2.379,3.086,1.243,'gable','brick','#c8b19b','siding','#e0d9cc'],
    [5.622,-7.818,3.803,3.401,2.947,1.338,'gable','siding','#ded6c5'],
    [-6.224,-7.847,2.199,2.914,2.952,.833,'gable','siding','#e6ddca']],
  garages:[[4.192,5.978,5.094,2.345,'plain']],
  doors:[door(-.379,2.823,.289,'storm',1.113,2.13),door(2.307,-8.797,.741,'glass double',1.858,2.152,2)],
  porches:[stoop(-.431,2.811,2.152,.888,.289,2.822,.544,'shed',0)],
  windows:[sash(-5.347,3.094,1.864,1.442,.862,2,'shutters'),sash(-2.586,2.829,.97,1.362,.914),
    sash(5.828,-9.536,1.847,1.331,1.027,2,'grid',2),sash(-5.985,-9.327,.983,1.016,1.225,1,'plain',2)],
  downspouts:[[.927,5.988,3.031],[7.451,5.988,3.031]],
  drive:[[4.209,5.937,5.871],[4.238,12.533,5.738],[4.257,17.163,5.691],[4.222,18.915,5.762]],
  walk:[[-.401,3.619,1.126],[-.383,6.419,1.174],[1.84,6.665,1.204]],
  extra:yard({deck:[2.405,-10.177,5.237,2.867,.741,0xa29786],unit:[8.482,-2.628],
    apron:[[1.288,18.752],[7.151,18.744],[7.914,19.833],[.605,19.81]],
    runs:[[-21.666,-15.612],[-5.67,-16.53],[6.98,-17.27]]})
})

// A single-width drive runs past the north gable to a broad rear apron.
// The entrance walk doubles back at the clipped bed by the front window.
const sideDrive=home(242,{
  turns:.10528/turn,skin:'brick',wall:'#bfac8d',sides:['siding','#dcd8ca'],
  roof:'#766e69',trim:'#f5efe1',door:'#70594a',infill:false,
  blocks:[[1.617,.986,12.797,9.622,3.578,2.807,'side'],
    [-1.449,3.676,6.557,4.889,3.646,2.546,'gable','siding','#e5e1d4','siding','#e4e2d9'],
    [1.277,5.067,3.964,3.431,3.381,1.503,'gable','brick','#c8b194','siding','#e0ddce'],
    [4.781,-2.664,6.349,4.833,3.413,1.788,'gable','siding','#e3dfd3']],
  doors:[door(4.025,5.801,.449,'storm',1.167,2.217),door(4.613,-5.097,.938,'glass',1.12,2.108,2)],
  porches:[stoop(4.036,5.791,1.348,1.004,.449,2.961,.569,'shed',0)],
  windows:[sash(-2.629,6.138,2.619,1.508,1.132,3,'grid'),sash(1.243,6.799,1.206,1.461,1.116,1,'grid'),
    sash(6.361,5.813,2.058,1.422,1.119,2,'plain'),sash(6.577,-5.094,1.249,1.288,1.123,1,'plain',2),
    sash(-2.11,-3.83,1.879,1.375,1.021,2,'plain',2),sash(8.02,.976,1.042,1.442,1.037,1,'plain',1)],
  downspouts:[[-4.613,6.138,3.62],[7.862,5.815,3.525]],
  drive:[[-8.261,-10.867,3.294],[-8.254,-4.786,3.132],[-8.222,5.779,3.074],[-8.28,15.733,3.096],[-8.383,19.766,3.257]],
  walk:[[-6.94,9.521,1.03],[2.294,9.677,1.03],[3.616,9.067,1.054],[4.025,8.083,1.089],[4.025,6.72,1.107]],
  shrubs:[[-3.827,6.962,.676,.872],[-2.402,6.957,.666,.864],[.072,7.667,.823,.92],[1.642,7.695,.751,.937],[5.688,6.655,.715,.921]],
  trees:[[-1.936,13.067,4.961,0,.9],[7.764,11.344,4.535,0,.852]],
  extra:yard({deck:[4.975,-6.408,4.494,2.738,.938,0x86715f],
    // The ground mask reads the tree shadow between the houses as asphalt.
    // Stop at the adjoining garage drive and the bend in the sidewalk.
    lawn:[[-4.9,-1.25],[17.12,.58],[13.56,17.08],[-4.936,13.84]],
    pad:[[-9.88,-10.889],[-.101,-11.36],[-.205,-5.978],[-9.883,-5.796]],
    apron:[[-10.044,19.602],[-6.719,19.612],[-6.08,20.677],[-10.805,20.693]],
    runs:[[-.102,-11.334],[-.099,-6.038]]})
})

export const benjaminPlace=[porch,apron,cream,sideDrive]
