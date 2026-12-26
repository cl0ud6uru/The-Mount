// Light metal outbuilding by the service lane. The survey fixes the roof
// envelope. The paired roll-up bays and their heights are estimates.
import {gable,metal,panel,shift,turn} from './kit.js'

const zinc=0xdedede,wall=0xcfcfca,trim=0xe8e7de,edge=0x737678
const bay=2.02,width=3.24,clear=2.315
const frame=[
  [-4.25,0,.18,9.18],[4.25,0,.18,9.18],[0,-4.5,8.32,.18],
  [-3.90,4.49,.52,.2],[0,4.49,.80,.2],[3.90,4.49,.52,.2]
]

function shell(m){
  for(const [x,z,w,d] of frame)m.box(x,-.033,z,w,2.631,d,wall,metal)
  for(const x of [-bay,bay])
    m.box(x,clear,4.49,width,2.598-clear,.2,trim,0,0,true)
  gable(m,0,0,9.09,9.61,2.55,.498,zinc,wall,trim,metal,metal)
  m.box(0,3.137,0,.192,.056,9.608,0xe7e7e4)

  // Closed shutter recessed between the jambs, with a continuous dark seal.
  m.box(bay,-.024,4.476,width,clear+.024,.124,0x606162)
  panel(m,bay,.052,4.543,width-.076,clear-.075,0,0xb8bbb9)

  // The raised door leaves a clear path under the header. Keep the interior
  // surfaces shaded even when real-time shadows are turned off.
  const a=4.153,h=2.51
  panel(m,0,0,-4.402,2*a,h,0,0x404343)
  m.face([-a,h,-4.41],[a,h,-4.41],[a,h,4.39],[-a,h,4.39],0,0x454646)
  for(const s of [-1,1]){
    m.face([a*s,0,-4.402*s],[a*s,0,4.39*s],[a*s,h,4.39*s],[a*s,h,-4.402*s],
      0,0x565653,s>0?[.61,1.1,.91,.48]:[1.1,.61,.48,.91])
    m.box(4.501*s,2.506,0,.111,.132,9.608,edge,0,0,true)
  }
}

function hardware(m,b){
  // Closely spaced horizontal slats contrast with the vertical metal walls.
  for(let i=1;i<16;i++)panel(m,bay,.048+.141*i,4.551,3.162,.014,0,0x868987)
  for(const s of [-1,1]){
    m.box(bay+.99*s,.173,4.569,.214,.035,.063,edge,0,0,true)
    for(const x of [-bay,bay]){
      m.box(x+s*1.654,.016,4.608,.093,2.345,.099,trim)
      m.box(x+s*1.595,.018,4.585,.032,2.313,.105,edge)
    }
    // Corner flashings and folded downpipes terminate within the eaves.
    for(const z of [-4.549,4.549])m.box(s*4.30,0,z,.131,2.57,.135,trim)
    m.box(4.431*s,.04,-4.514,.092,2.506,.098,edge)
    m.place(shift(b,4.34*s,0,s*turn))
    for(let j=-5;j<=5;j++)panel(m,j*.772,.061,.006,.018,2.454,0,0xa9aaa5)
    m.box(0,.004,.015,9.022,.083,.054,edge)
    m.place(b)
  }
  for(const z of [-3.24,-1.08,1.08,3.24])m.box(0,2.398,z,8.336,.12,.077,0x656865,0,0,true)
  m.box(-bay,2.336,4.256,3.397,.176,.308,0x787a7a,0,0,true)
  for(const x of [-bay,bay])m.box(x,2.327,4.624,3.442,.105,.103,trim,0,0,true)
}

export const yardGarage={
  x:330.31,z:464.88,angle:1.88265,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)hardware(m,b)
    else shell(m)
  },
  collide(solid){
    for(const wall of frame)solid(...wall)
    solid(bay,4.476,width,.124)
  }
}
