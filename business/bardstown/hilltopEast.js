import {shift,turn,white,metal} from '../kit.js'
import {finish} from '../village/finishes.js'
import {gable} from '../village/roofs.js'
import {home,sash,door,stoop} from './architecture.js'
import {yard} from './yards.js'
import {parcel} from './survey.js'

// Sheet-metal shelters with solid sides. Keep the driveway open between
// the walls, including both ends of the long cover behind the cottage.
function shelter(garden,x,z,w,d,y,rise,color,back=false){
  return {
    ...garden,footprints:[...garden.footprints,[x,z,w,d]],
    collide(solid,post){
      garden.collide(solid,post)
      for(const s of [-1,1])solid(x+s*w/2,z,.107,d)
      if(back)solid(x,z-d/2,w,.113)
    },
    draw(m,b,near){
      garden.draw(m,b,near)
      m.place(shift(b,x,z))
      if(!near){
        gable(m,w,d,y,rise,color,'board',color,white,.13,false,metal)
        if(back)m.face([-w/2,y,-d/2],[w/2,y,-d/2],[0,y+rise,-d/2],null,metal,color)
        if(back)m.box(0,0,-d/2,w,y+.025,.113,color,metal)
        for(const s of [-1,1]){
          for(const v of [-d/4,d/4])m.box(s*w/2,0,v,.094,y,d/2,color,metal)
          m.box(s*w/2,y-.143,0,.172,.174,d+.106,white)
        }
        for(const v of [-d/2,d/2])m.box(0,y-.074,v,w,.095,.128,white)
      }else{
        const n=Math.ceil(d/2.4)
        for(const s of [-1,1])for(let i=0;i<=n;i++)
          m.box(s*(w/2-.052),0,(d-.11)*(i/n-.5),.083,y,.081,white)
      }
      m.place(b)
    }
  }
}

const whiteRoof=home(367,{
  turns:-.043/turn,wall:'#e5e8e7',trim:'#fbfbf5',roof:'#e8eae5',door:'#eeeae0',metal:true,infill:false,
  blocks:[[-.556,-.368,9.213,7.096,2.062,1.768,'side'],
    [.068,4.394,6.683,3.294,2.013,0,'flat']],
  doors:[door(-3.275,4.486,.043,'glass',.979,1.91,-1)],
  windows:[sash(-5.164,1.531,1.136,.858,.975,1,'plain',-1),sash(-5.165,-.593,.862,.796,.982,1,'plain',-1),
    sash(1.782,6.047,1.464,.861,.93,2,'blind'),sash(-1.098,6.047,1.364,.884,.934,2)],
  chimneys:[[.229,.546,.614,.522,4.327]],
  drive:[[.373,6.07,5.419],[.389,16.879,5.324],[.436,25.715,5.188],[.545,32.37,5.097]],paving:'gravel',
  extra:shelter(yard({
    leanTos:[[.068,4.394,6.683,3.294,2.013,.192,0,0xe8eae5,0xe5e8e7]],
    pads:[[-6.277,3.947,5.783,2.737],[-6.684,.282,3.048,4.755]],
    lawns:[[-.132,16.554,10.381,30.305]],fences:[[5.978,13.511,32.135,1.466,turn,0x8a8274]]
  }),.372,12.692,5.098,9.905,2.479,.611,0xbcb9aa)
})

const cottage=home(368,{
  turns:-.058/turn,wall:'#d0c8b8',trim:'#faf8f0',roof:'#b1b1ab',door:'#554c43',infill:false,
  blocks:[[-.216,2.945,9.143,8.707,2.737,2.317,'side'],
    [-.966,-3.054,7.403,5.386,2.137,0,'flat'],
    [-3.749,-2.614,1.792,3.168,2.415,.615,'gable']],
  doors:[door(-.464,7.301,.497,'glass'),door(-4.671,-2.352,.127,'storm',1.01,2.05,-1)],
  windows:[sash(-3.354,7.301,1.24,1.401,.859),sash(2.814,7.301,1.505,1.426,.845,2,'grid'),
    sash(-4.791,4.251,1.807,1.396,.888,2,'plain',-1),sash(-4.791,.328,.905,1.209,1.083,1,'plain',-1),
    sash(4.358,4.447,1.092,1.358,.943,1,'grid',1),sash(4.358,.614,1.043,1.325,.963,1,'plain',1),
    sash(.472,-5.751,1.706,.979,.934,2,'plain',2)],
  chimneys:[[-.942,2.187,.754,.572,5.853]],
  porches:[stoop(-.459,7.301,3.793,2.517,.497,2.751,1.044,'gable',2,'iron'),
    stoop(-4.673,-2.362,1.337,.822,.127,0,0,'none',0,'open',-1)],
  drive:[[8.716,-12.902,4.341],[8.742,2.489,4.853],[8.871,10.629,4.78],[9.146,14.938,5.191]],
  paving:'gravel',walk:[[-.471,10.274,1.247],[-.456,10.984,1.181],[7.557,10.918,1.096]],
  shrubs:[[-3.196,8.276,.412,.591],[1.384,8.793,.39,.562]],
  extra:yard({
    leanTos:[[-.966,-3.054,7.403,5.386,2.137,1.122,2*turn,0xededeb,0xd0c8b8]],
    units:[[3.594,-2.471]],pads:[[-4.937,-4.139,1.75,3.764]],lawns:[[4.112,7.221,12.822,14.7]]
  })
})

// The dormer and the two full-length porches are part of a single red
// roof. The long porch faces Snapp, as does the garage down the drive.
function redRoof(garden){
  return {
    ...garden,
    draw(m,b,near){
      garden.draw(m,b,near)
      if(near)return
      m.place(shift(b,.422,-1.192))
      gable(m,15.012,8.571,3.016,3.85,0xb6483b,'siding',white,white,.18,true,metal)
      for(const s of [-1,1]){
        // Carry the same pitch over both sets of porch columns. Close
        // only the central triangle above the second floor.
        const end=s*4.275
        m.face([-s*5.47,4.003,end],[s*5.47,4.003,end],[0,6.931,end],null,finish.siding,0xe2e3df)
        m.box(s*7.342,2.805,0,.237,.257,8.559,white)
        for(const z of [-4.114,-1.371,1.371,4.114])m.box(s*7.342,.532,z,.165,2.379,.165,white)
      }
      m.place(b)
    }
  }
}
const corner=home(369,{
  turns:-.013/turn,wall:'#e2e3df',trim:'#f9f8f1',roof:'#b6483b',door:'#615547',metal:true,infill:false,
  blocks:[[.422,-1.192,10.914,8.541,4.031,2.835,'flat']],
  dormers:[[5.673,-1.23,3.817,5.148,4.421,1.398,1.002,'plain',2,1]],
  doors:[door(5.882,-1.057,.613,'glass',1.141,2.24,1),door(-5.037,1.465,.534,'glass',1.005,2.159,-1)],
  windows:[sash(-3.236,3.081,.737,.839,1.454,1,'plain'),sash(.41,3.081,1.769,1.259,1.146,2,'grid'),
    sash(.421,3.081,1.012,1.293,3.915,1,'grid'),sash(2.56,3.081,.842,.897,1.464,1,'plain'),
    sash(-3.004,-5.465,.989,1.308,1.075,1,'grid',2),sash(.364,-5.465,1.03,1.326,1.069,1,'grid',2),
    sash(.393,-5.465,.968,1.307,3.869,1,'grid',2),sash(3.781,-5.465,1.005,1.311,1.064,1,'grid',2),
    sash(5.882,-3.618,1.246,1.531,1.172,1,'grid',1),sash(5.882,1.264,1.234,1.538,1.168,1,'grid',1),
    sash(-5.037,-2.495,1.971,1.474,1.098,2,'plain',-1)],
  porches:[stoop(5.882,-1.192,8.549,2.038,.613,3.023,0,'none',4,'rail',1),
    stoop(-5.037,-1.192,8.547,2.042,.534,3.023,0,'none',4,'rail skipRight',-1)],
  chimneys:[[4.087,3.092,.848,.552,5.826]],
  drive:[[-15.094,8.456,3.456],[.128,8.316,3.271],[15.443,8.169,3.248],[18.526,8.123,4.942]],
  paving:'gravel',walk:[[8.698,-1.047,1.367],[11.173,-1.012,1.186],[18.569,-.877,1.141]],
  extra:redRoof(yard({
    sheds:[[-18.08,8.357,4.25,6.277,2.212,.625,turn,{wall:0xe7e4df,roof:0xab5349,bays:[[0,3.459,2.012,white]]}]],
    pads:[[10.897,3.141,.687,8.503,.009,0xc6bdae,.018],[-5.779,5.281,.884,4.617,.024,0xbeb6a8,.017]],
    lawns:[[1.48,4.94,33.437,11.922]],units:[[1.756,3.922]]
  }))
})

// The eastern driveway continues through a narrow open cover to a white
// garage. The other drive bends past the stepped front to a separate bay.
const east=yard({
  sheds:[[9.784,-12.965,7.634,7.823,2.934,1.014,-.052,
    {shape:'side',wall:0xe5e2d6,roof:0xededeb,bays:[[.962,4.532,2.447,white]],entry:[-2.426,white,false,.037,2.156]}]],
  pads:[[10.073,-7.174,7.867,4.257,-.053,0xa29b8d],[.282,-6.107,2.446,1.774]],
  lawns:[[.591,-2.091,27.984,28.491]],
  units:[[-4.938,-6.03],[4.696,-6.248]],fences:[[-13.296,-6.723,23.191,1.172,turn-.032,0x948273]]
})
const twinDrives=home(370,{
  turns:-.118/turn,wall:'#e1ded4',roof:'#858883',door:'#474b46',trim:'#f2f0e7',infill:false,
  blocks:[[.541,-1.095,7.688,8.696,2.464,1.437,'side'],
    [-5.102,-2.068,3.626,6.582,2.412,1.063,'side'],
    [6.094,-1.591,3.456,7.522,2.588,1.272,'side']],
  doors:[door(-1.936,3.259,.315,'glass'),door(.289,-5.449,.317,'storm',1.047,2.045,2)],
  porches:[stoop(-1.936,3.259,2.371,1.065,.315,0,0,'none',0),
    stoop(.289,-5.449,1.74,.916,.317,0,0,'none',0,'open',2)],
  windows:[sash(-5.113,1.231,1.934,1.127,1.009,2,'blind'),sash(1.768,3.259,2.871,1.337,.884,3,'plain'),
    sash(6.269,2.184,1.367,1.234,.964),sash(-6.921,-2.426,1.073,1.117,1.046,1,'plain',-1),
    sash(7.829,-1.066,1.311,1.104,1.141,1,'plain',1),sash(6.262,-5.362,1.316,1.328,.906,1,'grid',2),
    sash(2.619,-5.449,1.34,.989,1.211,2,'plain',2),sash(-1.883,-5.449,1.224,1.192,1.02,1,'plain',2)],
  chimneys:[[-2.142,-1.542,.704,.593,4.659,'board']],
  drive:[[-8.786,-11.564,4.882],[-9.229,-7.298,4.101],[-9.123,4.788,3.869],[-9.487,13.174,4.891]],
  drive2:[[10.761,-9.026,4.678],[11.937,-3.902,3.844],[12.357,5.218,3.557],[12.028,12.773,4.668]],
  paving:'gravel',walk:[[-7.756,3.508,1.03],[-4.956,4.894,1.062],[-1.959,4.918,1.075],[-1.955,4.319,1.072]],
  extra:{
    ...east,
    collide(solid,post){
      east.collide(solid,post)
      for(const x of [10.661,14.097])for(const z of [-.426,2.596,5.617])post(x,z,.067)
    },
    draw(m,b,near){
      east.draw(m,b,near)
      if(near)return
      m.place(b)
      for(const x of [10.661,14.097]){
        for(const z of [-.426,2.596,5.617])m.box(x,.009,z,.106,2.174,.106,white)
        m.box(x,2.051,2.596,.123,.138,6.257,white)
      }
      m.place(shift(b,12.379,2.596))
      gable(m,3.533,6.311,2.142,.443,0xe2e3dd,'board',white,white,.113,true,metal)
      m.place(b)
    }
  }
})

const endBay=yard({
  sheds:[[4.838,-2.764,2.39,4.633,1.811,.178,.09,
    {wall:0x8e8678,roof:0x936850,entry:[.138,0xbfb6a4,false,.019,1.68]}],
    [8.147,-3.487,2.834,4.161,1.472,.147,-.115,{wall:0x868377,roof:0x736253}]],
  pads:[[.156,-1.132,5.933,7.058,0,0xada89d],[.071,3.978,5.736,3.178],[3.912,1.016,1.426,3.431,.073]],
  lawns:[[4.191,-1.21,14.76,9.723]]
})
const shed=parcel(371,{
  turns:-.233/turn,type:'shed',height:2.944,open:true,roofColor:0xe1e1dc,
  ...shelter(endBay,.156,-1.132,5.933,7.058,2.074,.756,0xe1e1dc,true)
})

export const hilltopEast=[whiteRoof,cottage,corner,twinDrives,shed]
