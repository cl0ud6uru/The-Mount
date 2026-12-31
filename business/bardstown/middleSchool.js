import {turn,shift,white,iron,concrete,metal,hip,panel,courses,panes,entrance,vent} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {serviceDoor,windowBay} from './architecture.js'
import {parcel} from './survey.js'

// Water Street is along +Z. The land falls away from the western wing
// toward the low annex. Heights are above local grade, not the central
// point of the old polygon. Leave the light wells between separate roofs.
const brick=0xaa6a52,russet=0x9f5e48,clay=0xad745d,buff=0xd2c1a5,pale=0xeae6db
const trim=0xaaa8a1,cap=0xdad9d2,roof=0xcecec6
// Edges in the roof survey frame, cap height, brick color, optional
// height of the buff band, and full-height internal faces to omit.
const wings=[
  [21.397,62.433,2.064,19.478,11.465,russet],
  [62.397,65.224,2.55,18.996,10.377,brick,0,[-1]],
  [-16.651,21.439,1.815,19.571,7.815,brick],
  [18.851,23.853,7.06,13.732,11.308,russet,0,[1]],
  [-43.567,-16.571,-1.82,12.885,7.754,clay],
  [-51.108,-43.521,-12.483,11.531,4.181,clay,0,[0]],
  [-52.069,-41.726,10.957,13.902,8.146,brick],
  [-40.971,-36.941,12.86,24.916,3.856,brick,0,[0,2]],
  [-44.112,-11.327,24.279,39.318,4.278,russet,.439],
  [-42.671,-14.658,39.247,50.386,5.784,russet,1.593],
  [-11.492,21.884,19.472,37.184,4.56,brick,.468,[2]],
  [1.655,8.979,37.114,40.69,4.896,buff],
  [2.863,7.825,40.642,41.808,4.936,buff,0,[2]],
  [21.877,24.284,19.451,27.966,4.331,brick,0,[2,-1]],
  [-26.719,3.021,-35.833,-3.929,9.201,clay],
  [-35.062,-26.612,-27.042,-12.146,6.145,clay,0,[1]],
  [-24.497,-16.589,-4.135,-1.769,7.597,brick,0,[0,2]],
  [-16.661,34.972,-7.164,1.884,4.296,clay,0,[-1]],
  [2.995,16.896,-32.341,-7.067,3.644,brick,0,[0]],
  [16.819,35.542,-32.454,-7.06,6.638,clay],
  [3.015,7.045,-32.158,-26.604,7.935,0xbab7ae,0,[-1]],
  [3.019,6.947,-10.611,-4.291,7.958,0xbab7ae,0,[-1]]
]
const outline=([l,r,a,c])=>[(r+l)/2,(a+c)/2,r-l,c-a]
const blocks=wings.map(outline)
function wing(m,b,data,i){
  const [x,z,w,d]=blocks[i],[,,,,y,color,band=0,inside=[]]=data
  const f=shift(b,x,z),wall=y-.126
  for(const side of [0,1,2,-1]){
    if(inside.includes(side))continue
    const rotated=Math.abs(side)===1,span=rotated?d:w,end=(rotated?w:d)/2
    m.place(shift(f,0,0,turn*side))
    if(color===buff){
      courses(m,0,-.03,end,span,wall+.044,buff,finish.ashlar,3.3)
    }else{
      const top=wall-band
      courses(m,0,-.053,end,span,top+.067,color,finish.brick,3.169)
      if(band){
        const n=Math.ceil(span/3.817)
        for(let j=0;j<n;j++)panel(m,span*((j+.5)/n-.5),top,end+.022,span/n-.012,band+.047,concrete,buff)
        panel(m,0,top-.119,end+.023,span,.123,finish.soldier,0xaf745c)
      }
      panel(m,0,-.027,end+.019,span,.249,concrete,0xbcb6aa)
    }
  }
  m.place(f)
  m.box(0,wall-.029,0,w+.168,.165,d+.167,trim,0,3,true)
  m.box(0,y+.012,0,w-.454,.028,d-.456,i%2?roof:cap,0,3)
}

const towerX=27.916
function portico(m,b,near){
  const f=shift(b,towerX,25.819)
  m.place(f)
  if(!near){
    m.box(0,3.568,0,7.184,4.531,7.368,buff,finish.ashlar,3,true)
    for(const u of [-3.198,3.198])for(const v of [-3.298,3.298]){
      m.box(u,.021,v,.669,3.658,.669,russet,finish.pier)
      m.box(u,3.276,v,.862,.341,.862,pale)
      m.box(u,.024,v,.791,.274,.791,0xbdb6a8,concrete)
    }
    m.box(0,3.677,0,7.468,.326,7.573,pale)
    m.box(0,7.755,0,7.378,.249,7.714,white)
    hip(m,0,0,8.016,8.019,8.206,2.111,0x8fa7b6,metal,0x6c8091)
    m.box(0,10.223,0,.173,.255,.173,0x6c8091)
    for(const side of [0,1,-1]){
      m.place(shift(f,0,0,turn*side))
      const front=side?3.594:3.686
      windowBay(m,0,front,1.93,5.147,1.995,2,0x645f55)
      for(const u of [-2.528,2.528])m.box(u,4.003,front+.041,.229,3.77,.158,pale)
    }
    m.place(f)
    // Preserve the searchable place name on the entrance, below the hip.
    m.box(0,4.096,3.765,6.536,.695,.167,0x263f5a)
    m.sign(0,4.441,3.86,6.319,.517,{text:'MT. WASHINGTON MIDDLE SCHOOL',ink:'#f6f0dd',font:'bold 1em Arial'})
  }else{
    for(const x of [-1.936,1.933])m.box(x,3.476,1.717,.377,.099,.44,white)
  }
  m.place(b)
}

// Window groups on projecting pale panels separated by brick piers.
// The center glass and end bays break the repeating rows.
function tall(m,b,near){
  for(const side of [0,2]){
    const s=side?-1:1,f=shift(b,0,side?2.054:19.486,side*turn)
    m.place(f)
    for(const [x,w,count] of [[29.726,7.747,3],[38.012,7.584,3],[50.548,7.352,3],[58.354,6.501,2]]){
      for(let k=0;k<3;k++){
        if(!side&&x===29.726&&k===0){
          if(!near){
            m.box(29.736,.029,.063,7.773,3.418,.135,0x575954)
            entrance(m,28.041,.098,.211,2.664,2.821,0x414d4b)
            panes(m,26.359,.506,.202,.662,2.398,1,trim)
            panes(m,31.502,.507,.202,4.041,2.397,4,trim,2,87)
            m.box(29.743,3.086,.182,7.798,.297,.207,buff)
          }
          continue
        }
        const y=.532+k*3.536
        if(!near){
          m.box(x*s,y,.071,w,2.797,.147,pale,finish.ashlar)
          m.box(x*s,y-.046,.115,w+.099,.134,.287,trim)
        }
        for(let j=0;j<count;j++){
          const u=s*(x+w*((j+.5)/count-.5))
          if(!near)panel(m,u,y+.434,.151,1.264,1.994,87,0xbac3c8)
          else{
            for(const dx of [-.68,0,.68])m.box(u+dx,y+.356,.179,.061,2.146,.066,0xb2afa7)
            for(const h of [.332,1.288,2.431])m.box(u,y+h,.184,1.418,.081,.093,0xb8b5ae)
          }
        }
      }
    }
    if(near)continue
    for(const x of [23.644,44.489]){
      for(let k=0;k<3;k++)panes(m,x*s,.965+3.498*k,.085,x>30?2.365:1.546,2.056,2,0xc7c1b5,2,87)
    }
    for(const x of [25.455,41.978,46.573,54.422])m.box(x*s,.011,.073,.301,11.293,.237,russet,finish.pier)
  }
  m.place(shift(b,65.237,10.752,turn))
  if(!near)for(let k=0;k<3;k++)windowBay(m,0,0,1.588,.913+k*3.195,1.846,2,trim)
  m.place(b)
}

function lowWings(m,b){
  m.place(b)
  // Recessed, pale-framed groups and uninterrupted brick at the corner
  // are particularly visible from Water Street.
  for(const x of [-32.861,-31.241,-29.659,-28.051,-24.517,-22.925])
    windowBay(m,x,50.412,1.081,1.366,1.913,1,0xd9cfb7)
  for(const x of [-38.427,-19.131])m.box(x,.406,50.456,.102,5.087,.111,0x7c7671)
  m.box(-41.025,.002,50.427,2.469,3.192,.148,0x54453b)
  serviceDoor(m,-41.035,50.507,0x535454,true)
  windowBay(m,-43.394,39.343,.828,1.133,1.886)
  for(const x of [-8.266,-4.783,-1.231,12.069,15.773,19.499])windowBay(m,x,37.202,2.746,1.167,1.983,2,0xd4cdbb)
  entrance(m,5.383,.046,41.892,2.336,2.706,0x414947)
  for(const x of [3.571,7.132])panes(m,x,.665,41.883,.925,2.066,1,0x5e6461)
  m.box(5.351,2.893,42.095,4.971,.19,.693,pale,0,0,true)
  for(const x of [-14.389,-7.863,-1.402,5.014,11.53,17.739]){
    m.box(x,4.611,19.63,5.396,2.618,.114,0xd8d4ce,finish.ashlar)
    panes(m,x,4.952,19.723,2.632,1.955,2,trim,2,87)
  }
  m.place(shift(b,24.316,24.688,turn))
  entrance(m,0,.051,0,2.362,2.711,0x3f4e56)
  m.place(shift(b,0,1.801,2*turn))
  for(const x of [-14.002,-9.763,-4.624,2.371,9.824,15.108])windowBay(m,-x,0,2.288,4.942,1.933,2)
  m.place(shift(b,0,-1.836,2*turn))
  for(const x of [-39.982,-34.39,-29.778])for(const y of [1.12,4.795])windowBay(m,-x,0,1.364,y,1.582,2)
  m.place(shift(b,0,-35.876,2*turn))
  entrance(m,10.578,.047,.059,2.44,2.564,0xbcb6ad)
  for(const x of [3.787,17.316])panel(m,x,6.245,.04,1.644,1.241,5)
  m.place(shift(b,0,-32.473,2*turn))
  serviceDoor(m,-18.643,0,pale)
  m.place(b)
  for(const x of [-40.219,-34.312,-28.461,-22.517])
    for(const y of [1.031,4.855])windowBay(m,x,12.918,2.008,y,1.663,2,trim)
  // Green shade panels over the walk across the smaller courtyard.
  for(let i=0;i<5;i++){
    const u=-36.849+i*3.987,r=u+3.967
    const a=[u,3.677,12.912],c=[r,3.677,12.912],p=[(u+r)/2,2.911,16.492]
    m.face(c,a,p,null,0,i%2?0x577253:0x688663)
    m.face(a,c,p,null,0,0x526848)
    m.box(p[0],.018,16.492,.071,2.916,.071,iron)
  }
  for(const x of [-31.146,-25.571,-4.634,13.117])vent(m,x,x<-20?7.817:7.894,7.847,.578,.62,.318)
  for(const x of [-39.271,-36.475,-33.682])vent(m,x,5.853,43.458,1.713,2.196,.936)
  for(const z of [-.827,4.044]){
    vent(m,-47.617,4.217,z,3.152,3.381,2.633)
    const {rod}=sculpture(m,-47.617,z)
    rod([0,6.973,0],[0,7.144,0],1.348,1.316,0x898782,10)
    rod([0,7.136,0],[0,7.175,0],1.141,1.148,0x47484b,10)
    for(let j=0;j<3;j++){
      m.place(shift(b,-47.617,z,j*Math.PI/3))
      m.box(0,7.173,0,2.274,.048,.119,trim)
    }
    m.place(b)
  }
}
function schoolGrounds({walk,area,turf,patch}){
  // Connect the covered walk to the existing curb cut. The long loop and
  // painted bays are part of the street and parking surveys.
  turf(45.423,29.922,40.136,20.128)
  turf(-.114,41.094,23.614,6.913)
  turf(52.232,-14.223,29.751,30.144)
  walk(27.874,29.059,4.845,19.254)
  walk(46.208,38.432,39.271,2.788)
  walk(23.61,32.698,3.483,10.395)
  walk(5.348,43.044,2.473,2.723)
  walk(-4.179,44.498,16.671,1.633,.149)
  area(-28.771,51.791,30.397,2.712,.004,0xc8c0af,surface.stone,.012)
  walk(-44.869,45.362,2.431,16.015)
  walk(-42.919,51.74,3.971,2.121)
  area(-27.332,18.839,22.536,11.853,0,0xb8ac9a,surface.stone,.009)
  walk(67.41,-4.981,2.373,48.441)
  walk(53.94,-1.821,29.039,2.441)
  walk(47.288,-35.784,43.529,1.967)
  walk(32.415,-36.718,2.81,9.196)
  walk(-10.582,-37.86,5.413,4.606)
  walk(6.817,-39.09,38.322,1.691)
  patch([[40.91,-27.317],[63.996,-2.792],[66.414,-2.752],[40.887,-29.688]],.016,0xc8bfae,surface.stone)
}

const school=parcel(375,{
  turns:-.34097/turn,type:'school',height:11.465,roofColor:roof,open:true,
  footprints:[...blocks,[towerX,25.819,7.184,7.368]],
  plan:schoolGrounds,
  collide(solid){
    for(const part of blocks)solid(...part)
    for(const u of [-3.198,3.198])for(const v of [-3.298,3.298])solid(towerX+u,25.819+v,.791,.791)
    for(let i=0;i<5;i++)solid(-34.865+i*3.987,16.492,.071,.071)
  },
  draw(m,b,near){
    if(!near){
      wings.forEach((data,i)=>wing(m,b,data,i))
      lowWings(m,b)
    }
    tall(m,b,near)
    portico(m,b,near)
  }
})

export const middleSchool=[school]
