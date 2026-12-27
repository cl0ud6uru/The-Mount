import {shift,turn,white,iron,metal,glass,gable,panel,pylon} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {gambrel,windowBay} from './architecture.js'
import {parcel} from './survey.js'

// Position the individual display units by their ridges and eave spans in
// the spring aerial. These are movable stock on two permanent site anchors.
const paint=[0x963835,0x989994,0xeee7da,0x476878,0x8c6947,0x676260,0x335748,0xb49876]
const covers=[0xc0bfb7,0x42444a,0x476456,0x514a48,0x908880,0x793f35]
const stock=[
  // Rear boundary
  [23.7,-39.51,2.75,4.66,0.035],[20.1,-39.55,2.67,4.77,0.01],
  [16.42,-39.45,2.75,4.63,-0.012],[12.71,-39.51,2.44,4.61,0.0],
  [8.89,-39.46,2.67,4.43,0.023],[5.22,-39.3,2.6,4.63,-0.014],
  [1.36,-39.27,2.67,5.75,0.04],[-1.92,-38.84,2.75,5.93,0.105],
  [-5.61,-38.36,2.67,5.08,-0.096],[-9.5,-38.67,2.44,4.83,-0.141],
  [-12.85,-39.2,2.21,4.8,-0.126],[-16.88,-39.46,2.44,4.93,-0.151],
  [-20.31,-39.47,2.06,3.52,0.0],[-23.56,-39.55,1.94,3.54,-0.02],
  [-26.48,-39.69,2.6,3.55,-0.02],[18.5,-34.52,3.35,8.94,-1.432],
  [-3.45,-27.12,4.5,4.84,-1.459],[-12.98,-26.16,4.58,11.24,-1.429],
  // Facing rows and long center units
  [15.98,-27.07,3.42,9.4,-1.42],[16.71,-22.75,3.42,9.31,-1.381],
  [24.01,-17.54,2.75,7.26,-2.909],[19.92,-15.68,2.67,9.6,-2.922],
  [15.76,-14.55,3.04,9.77,-2.899],[12.07,-13.44,2.98,9.62,-2.875],
  [7.64,-13.18,2.75,7.48,-2.889],[0.63,-7.73,3.04,9.84,-2.958],
  [-3.3,-6.99,3.12,9.93,-2.966],[-7.23,-6.22,3.27,9.15,-2.961],
  [-12.23,-5.02,3.21,9.86,-2.995],[-16.24,-3.18,3.58,7.49,-2.967],
  [-21.12,-3.53,2.9,9.92,-2.95],[-25.71,-4.21,2.75,6.02,-2.965],
  [-29.15,-3.0,2.6,5.12,-2.958],[-33.29,-2.14,3.04,8.85,-2.953],
  [-37.09,-2.77,2.81,6.18,-2.94],[-40.87,-2.22,2.44,5.96,-2.941],
  [-6.21,-15.21,3.21,4.35,0.148],[-10.3,-13.94,2.81,5.58,0.189],
  [-14.2,-13.72,2.9,4.51,0.197],[-18.19,-12.16,2.98,6.03,0.191],
  [-25.66,-11.55,2.98,4.66,0.169],[-29.66,-10.77,2.6,4.5,0.212],
  [-33.35,-10.71,2.67,3.21,0.193],[-36.45,-10.08,1.94,3.13,0.214],
  [-43.03,-8.43,2.29,3.59,0.212],[-26.77,1.48,3.12,4.58,-1.373],
  // Gravel court by the west driveway
  [-37.31,-38.91,2.29,4.17,-0.022],[-41.11,-40.07,2.6,5.56,-0.058],
  [-47.47,-39.91,2.13,4.0,-0.011],[-50.7,-39.95,2.13,4.4,-0.01],
  [-53.84,-40.17,2.06,3.7,-0.029],[-56.81,-40.27,2.37,3.94,-0.016],
  [-66.3,-40.44,4.04,6.59,-1.521],[-35.52,-23.58,3.21,6.18,-0.565],
  [-38.3,-29.1,3.04,5.93,-1.659],[-40.22,-23.34,2.81,6.02,-0.697],
  [-44.94,-23.37,2.13,6.51,-0.595],[-48.93,-25.09,2.37,4.85,-0.492],
  [-50.26,-20.74,2.52,4.01,-2.29],[-50.3,-29.23,2.29,3.55,-0.517],
  [-53.3,-26.01,2.13,4.04,-0.49],
  // Outside of the curve at the bypass
  [31.03,-14.62,2.37,2.86,-0.955],[28.33,-11.07,2.81,3.82,-0.855],
  [24.48,-7.94,2.98,4.61,-0.818],[13.16,-2.96,2.52,4.11,0.879],
  [11.36,-0.14,1.94,5.18,0.706],[8.23,4.16,2.9,5.64,-0.832],
  [0.33,8.87,2.98,4.52,-0.229],[-4.54,11.25,2.9,4.26,-0.493],
  [-9.57,12.18,2.6,4.46,-0.539],[-14.18,12.68,2.6,4.3,-0.423],
  [-20.67,14.04,2.81,4.68,-0.404],[-25.21,14.48,2.9,4.3,-0.4],
  [-30.21,14.97,2.67,4.39,-0.449],[-34.88,15.05,2.67,4.41,-0.406],
  [-39.86,14.68,2.67,4.75,-0.469],[-43.53,12.32,2.44,3.11,-0.481],
  [-46.66,11.0,2.29,3.59,-0.413],
]
const south=[
  [12.45,-3.14,5.76,6.85,.158],
  [-7.38,2.18,2.98,5.96,0.092],[17.11,-3.46,2.29,6.41,0.149],
  [21.03,-2.44,2.13,3.75,1.614],[24.98,-4.61,2.13,3.88,0.146],
  [28.56,-5.29,2.67,3.19,1.408],[31.65,-4.08,2.44,3.39,-0.11],
  [25.9,-0.1,2.52,4.73,1.569]
]
const plays=[[-53.723,3.725,-.743,0x1b519e],[-50.69,9.381,-1.532,0x755442],[-38.417,20.848,-.595,0x527353]]

function portable(m,b,[x,z,w,d,a],i,near,front){
  const wall=paint[(i*3+1)%paint.length],roof=front?covers[(i+Math.floor(i/3))%covers.length]:[0xe3dfd7,0x686b6d,0xa6aaaa,0xd4d5d2][i%4]
  const y=2.22+(i%4)*.16,v=d/2,loft=i%4===2
  const f=shift(b,x,z,a)
  m.place(f)
  if(!near){
    m.box(0,.075,0,w,y-.075,d,wall,metal)
    if(loft)gambrel(m,w,d,y,1.27,roof,wall)
    else gable(m,0,0,w+.27,d+.358,y,.56+w*.078,roof,wall,white,metal,metal)
    for(const s of [-1,1])m.box(s*w/2,.05,v,.091,y,.086,white)
    panel(m,0,.136,v+.027,1.75,2.033,0,white)
    for(const s of [-1,1])
      panel(m,.403*s,.189,v+.035,.747,1.909,metal,wall)
  }else{
    for(const s of [-1,1]){
      m.box(s*.335,.004,0,.147,.126,d+.08,0x634535)
      if(front){
        m.box(s*.079,1.006,v+.082,.042,.207,.069,iron)
        for(const y of [.37,1.92])m.box(s*.723,y,v+.064,.21,.055,.055,iron)
      }
    }
    if(front&&w>3.51)for(const s of [-1,1])windowBay(m,s*w*.36,v,.502,1.01,.803)
    if(front&&loft)panel(m,0,y+.325,v+.028,.446,.41,5)
    if(front||i%3===1){
      m.place(shift(f,0,0,turn))
      for(const s of [-1,1])windowBay(m,s*d*.24,w/2,.724,.966,.936)
    }
  }
}

// Timber play tower, swing and curved slide. The blue slide is prominent
// looking over the entrance from the southbound slip road.
export function playground(m,f,near,slide=0x2459ad){
  m.place(f)
  const timber=0xaa7a4b,{rod}=sculpture(m,0,0)
  if(!near){
    for(const x of [-.8,.8])for(const z of [-.77,.77])
      m.box(x,.01,z,.137,3.18,.137,timber)
    m.box(0,1.448,0,1.834,.154,1.79,timber,0,0,true)
    gable(m,0,0,2.16,2.2,3.13,.72,slide,timber,timber,0,metal)
    m.box(2.49,2.303,0,3.86,.149,.14,timber)
    for(const s of [-1,1])
      rod([4.46,0,1.1*s],[4.2,2.36,0],.096,.085,timber,5)
    const edge=(u,t)=>[u-.52*t*t,1.575-1.41*(t*t*(3-2*t)),.65+2.62*t]
    for(let i=0;i<7;i++){
      const t=i/7,k=(i+1)/7
      m.face(edge(-.39,k),edge(.39,k),edge(.39,t),edge(-.39,t),0,slide)
      for(const s of [-1,1])rod(edge(.39*s,t),edge(.39*s,k),.112,.112,slide,5)
    }
  }else{
    for(const x of [1.86,3.16]){
      m.box(x,.5,0,.51,.053,.274,slide,0,0,true)
      for(const s of [-1,1])m.box(x+.204*s,.508,0,.02,1.835,.024,iron)
    }
    for(const s of [-1,1]){
      for(let j=-3;j<=3;j++)m.box(s*.781,1.58,j*.19,.085,.758,.091,timber)
      m.box(s*.781,2.328,0,.128,.106,1.63,timber)
      rod([s*.436,1.55,-.736],[s*.436,0,-1.72],.054,.054,timber)
    }
    for(let j=1;j<6;j++)m.box(0,j*.255,-1.72+j*.164,.93,.072,.16,timber)
  }
}

function pavilion(m,b,near){
  const f=shift(b,-2.36,1.32,.153)
  m.place(f)
  if(!near){
    m.box(0,.058,0,4.59,.179,6.51,0x75563d)
    for(const s of [-1,1])for(const z of [-3.06,0,3.06])
      m.box(s*2.17,.18,z,.134,2.43,.139,0x4c3428)
    gable(m,0,0,4.96,7,2.53,.954,0x62352e,0x674734,0x533329,metal,metal)
  }else{
    for(const z of [-1.94,1.94]){
      m.box(0,1.074,z,2.84,.091,.906,0x745137)
      for(const s of [-1,1])m.box(s*1.14,.21,z,.115,.874,.66,0x58372a)
    }
  }
  // Ribbed greenhouse immediately beside the pitch-roofed display.
  m.place(shift(b,4.39,.26,.135))
  if(near){
    for(const s of [-1,1]){
      m.box(1.587*s,.176,0,.072,2.135,4.577,white)
      for(const v of [-2.29,2.29])for(let i=-3;i<=3;i++)m.box(.472*i,.26,v,.041,2.12,.05,white)
    }
  }else{
    m.box(0,.018,0,3.247,.56,4.537,0xc9c7bc)
    m.box(0,.565,0,3.242,1.778,4.503,0xd2e5e6,glass)
    gable(m,0,0,3.482,4.781,2.322,.897,0xb9c9c3,0xc5cfc8,white,metal,metal)
  }
}

const sales=parcel(1,{
  type:'shop',height:3.58,open:true,footprints:stock,
  plan({patch,tree,park}){
    const gravel=p=>patch(p,-.009,0xbcb5a8,surface.gravel)
    gravel([[-65,-44],[31,-44],[31,-10],[-65,-7]])
    gravel([[-65,-7],[31,-10],[3,12],[-49,15.8]])
    gravel([[-26,15],[-6,11],[-24,27],[-47,19]])
    tree(-54.96,18.61,7.015,0,.706)
    park(-64.88,-36.96,-1.535)
    for(const [x,z] of [[-23.08,31.53],[-22.08,36.92]])tree(x,z,3.709,1,.634)
    // North gravel entrance between the two ranks of display barns.
    patch([[-38.17,-44],[-28.07,-44],[-30.24,-51.73],[-40.21,-51.97]],-.015,0xbcb5a8,surface.gravel)
  },
  collide(solid,post){
    for(const s of stock)solid(...s)
    for(const [x,z,a] of plays){
      const c=Math.cos(a),s=Math.sin(a)
      solid(x+1.77*c,z-1.77*s,5.61,2.35,a)
      solid(x-.34*c+2.488*s,z+.34*s+2.488*c,1.39,2.573,a)
    }
    post(-22.67,34.17,.37)
  },
  draw(m,b,near){
    stock.forEach((s,i)=>portable(m,b,s,i,near,i>=stock.length-17))
    for(const [x,z,a,tint] of plays)playground(m,shift(b,x,z,a),near,tint)
    if(!near){
      pylon(m,b,-22.67,34.17,-.735,3.97,1.73,1.83,
        {text:'GYPSY RIDGE',sub:'B A R N S',ink:'#f5e4bb',paper:'#342626',second:'#f7763c'},iron,.497)
    }
  }
})

const frontage=[...south,[-2.36,1.32,4.59,6.51,.153],[4.39,.26,3.247,4.537,.135]]
const salesEdge=parcel(3,{
  name:'Gypsy Ridge Barns',type:'shop',height:3.73,open:true,
  footprints:frontage,
  plan({patch}){
    patch([[-14,3.65],[43.36,.836],[52.97,-13.54],[-11.82,-18.37]],-.007,0xb2aa9e,surface.gravel)
    // Leave grass along the service lane on either side of the south drive.
    patch([[-14,3.65],[-11.82,-18.37],[-17.36,-8.52],[-17.41,-2.37]],-.015,0xaea599,surface.gravel)
    patch([[-17.41,-2.37],[-17.36,-8.52],[-27.28,-9.28],[-31.84,-2.75]],-.015,0xaea599,surface.gravel)
  },
  collide(solid){
    for(const s of frontage)solid(...s)
  },
  draw(m,b,near){
    south.forEach((s,i)=>portable(m,b,s,i+5,near,true))
    pavilion(m,b,near)
  }
})

export const display=[sales,salesEdge]
