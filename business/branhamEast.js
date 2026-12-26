// Overture survey and Commonwealth KyFromAbove Phase 3, east of Old Mill.
// Heights, window counts, cladding and door positions are estimates.
import {shift,turn,panel,panes,courses,hip,gable,shingle,metal,white,concrete} from './kit.js'

const graphite=0x424a4d,cream=0xf6f0df,green=0x37584f

function envelope(m,b,x,z,w,d,h,paint,skin){
  m.place(b)
  m.box(x,-.052,z,w,.321,d,0xada89b,concrete)
  for(let i=0;i<4;i++){
    m.place(shift(b,x,z,i*turn))
    courses(m,0,.268,(i%2?w:d)/2,i%2?d:w,h-.268,paint,skin)
  }
  m.place(b)
}
function sash(m,x,z,n=1,shutters=false){
  const w=.89*n+.09
  panes(m,x,.809,z,w,1.344,n,cream,2,87)
  for(let i=0;i<n;i++)panel(m,x+.89*(i+.5-n/2),1.496,z+.071,.023,.593,0,cream)
  if(shutters)for(const side of [-1,1])m.box(x+side*(w/2+.168),.819,z,.29,1.32,.088,green,5)
}
function threshold(m,x,z,paint){
  m.box(x,.128,z,1.233,2.165,.127,cream)
  panel(m,x,.14,z+.069,1.067,2.047,0,paint)
  panel(m,x,1.349,z+.073,.77,.657,0,white)
  panel(m,x,1.391,z+.078,.695,.57,87)
  for(const u of [-.18,.18])panel(m,x+u,.362,z+.076,.297,.723,72,paint)
  m.box(x+.408,.99,z+.085,.091,.081,.09,0xc49b57)
  m.box(x+.82,1.706,z+.052,.184,.316,.172,graphite)
  panel(m,x+.82,1.748,z+.141,.115,.211,0,0xffe7b2)
  m.box(x,-.018,z+.467,1.9,.161,.956,0xe6e0d2,concrete,concrete)
  m.box(x,-.01,z+1.085,1.93,.083,.322,0xe6e0d2,concrete,concrete)
  // Removable greenery on the lintel uses the existing winter batch.
  if(m.winterFace)for(let j=0;j<8;j++){
    const pt=(i,h)=>[x+(i-4)*.164,2.22-.107*Math.abs(Math.sin(i*Math.PI/4))+h,z+.095]
    m.winterFace(pt(j,0),pt(j+1,0),pt(j+1,.083),pt(j,.083),0,j%2?0x296041:0x467344)
    if(j%4===0)m.winterFace(pt(j,-.066),pt(j+1,-.066),pt(j+1,.03),pt(j,.03),0,0xb63338)
  }
}
function slab(m,x,z,w,d,y=.014,color=0xe5dfd4){
  m.face([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],concrete,color)
}

const longHip={x:166.27,z:443.39,angle:-2.07721,open:true,
  collide(solid,post,b){solid(0,0,b.w-.43,b.d-.43)},
  draw(m,b,near){
    const X=(b.w-.43)/2,Z=(b.d-.43)/2
    m.place(b)
    if(!near){
      envelope(m,b,0,0,2*X,2*Z,2.544,0xece9df,16)
      hip(m,0,0,b.w+.218,b.d+.218,2.641,b.height-2.641,0x868b90,shingle,cream)
      m.box(0,b.height-.039,0,6.13,.083,.163,0x787e86)
      return
    }
    for(const x of [-5.11,-2.342,2.92,5.408])sash(m,x,Z,1,true)
    threshold(m,.209,Z,green)
    for(const s of [-1,1]){
      m.place(shift(b,0,0,s*turn))
      sash(m,.34,X,2)
      for(const side of [-1,1])m.box(side*(Z-.14),.036,X+.034,.093,2.451,.089,white)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const x of [-4.727,-.987,4.292])sash(m,x,Z,2)
    m.place(b)
    for(const x of [-2.416,-1.04,.23,1.363,2.586]){
      const h=x===.23?.496:.26
      m.box(x,3.291,-1.125,.201,h,.216,graphite)
      m.box(x,3.277+h,-1.125,.304,.053,.314,0xa7a7a1)
    }
    // A short spur branches from the through drive beside the hip roof.
    slab(m,9.36,8.65,3.718,26.35,.009,0xaaa8a6)
    slab(m,4.23,9.73,6.55,4.731,.009,0xb8b6b0)
    slab(m,3.97,5.502,9.04,1.212,.022)
    slab(m,1.556,6.71,1.21,1.33,.023)
  }
}

const crossDrive={x:177.79,z:458,angle:-2.07953,open:true,
  collide(solid,post,b){solid(0,0,b.w-.448,b.d-.448)},
  draw(m,b,near){
    m.place(b)
    const X=b.w/2-.224,Z=b.d/2-.224
    if(!near){
      envelope(m,b,0,0,X*2,Z*2,2.346,0xe6e4d9,63)
      gable(m,0,0,b.w+.158,b.d+.168,2.329,.446,0x989f9c,cream,white,63)
      return
    }
    // Both paved bays meet the shared drive just beyond the house.
    slab(m,.285,8.166,8.787,7.724,.018,0xc7c3bb)
    for(const x of [-2.89,.79]){
      m.box(x,.013,Z,3.366,2.241,.146,cream)
      panel(m,x,.021,Z+.078,3.16,2.136,0,0xd5d7d5)
      for(let k=1;k<5;k++)panel(m,x,.02+.421*k,Z+.09,3.16,.029,0,0x979793)
      for(let k=-1;k<=1;k++)panel(m,x+k*1.03,1.78,Z+.094,.843,.269,87)
      panel(m,x,.62,Z+.095,.269,.051,0,graphite)
    }
    threshold(m,3.484,Z,graphite)
    m.place(shift(b,0,0,turn))
    for(const x of [-2.131,2.131])panes(m,x,1.363,X,1.201,.664,2,white,1,87)
    m.place(b)
  }
}

// The main rectangle stops at the inside corner. Leave the notch open
// beside the tree, and give the shorter east return its own roof.
const notch={x:203,z:497.69,angle:-.44555,open:true,
  collide(solid){
    solid(-1.48,0,8.29,14.42)
    solid(4.145,2.536,2.96,9.348)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      envelope(m,b,-1.48,0,8.29,14.42,2.565,0xdad9ce,16)
      gable(m,-1.48,0,8.876,14.986,2.544,.941,0x7d8983,cream,white,16)
      envelope(m,b,4.145,2.536,2.96,9.348,2.389,0xdad9ce,16)
      m.place(shift(b,3.874,.71,turn))
      gable(m,0,0,6.278,4.088,2.368,.771,0x7d8983,cream,white,16)
      m.place(b)
      m.box(4.147,2.35,5.408,3.34,.15,4.079,0x494648,0,3,true)
      m.box(-1.922,3.18,2.44,.629,1.064,.747,0xa08470,80)
      m.box(-1.922,4.19,2.44,.776,.093,.866,cream)
      return
    }
    sash(m,-3.638,7.21,2)
    sash(m,.45,7.21,2)
    sash(m,4.04,7.21)
    m.place(shift(b,0,0,-turn))
    for(const x of [-4.778,-1.368,5.302])sash(m,x,5.625,1,true)
    threshold(m,1.737,5.625,0x623f33)
    m.place(shift(b,0,0,turn))
    sash(m,-.77,5.625,2)
    sash(m,-5.517,5.625)
    m.place(shift(b,0,0,Math.PI))
    sash(m,1.87,7.21,2)
    m.place(b)
    slab(m,-10.304,5.285,8.02,4.371,.01)
    slab(m,-12.882,8.421,3.142,2.112,.011)
    slab(m,-7.428,2.287,1.301,2.558,.016)
    m.box(3.943,2.76,.082,.196,.627,.246,0x7b7976)
  }
}

const redShed={x:208.59,z:476.14,angle:-2.09664,open:true,
  collide(solid,post,b){solid(0,0,b.w-.31,b.d-.31)},
  draw(m,b,near){
    m.place(b)
    const X=b.w/2-.155,Z=b.d/2-.155
    if(!near){
      envelope(m,b,0,0,2*X,2*Z,2.219,0xb97857,63)
      gable(m,0,0,b.w+.144,b.d+.122,2.186,.572,0xc56349,0xb97857,white,63,metal)
      return
    }
    panel(m,0,2.233,Z+.082,.546,.234,5)
    m.place(shift(b,0,0,turn))
    m.box(0,.04,X,2.405,2.044,.114,cream)
    for(const s of [-1,1]){
      panel(m,s*.564,.082,X+.063,1.086,1.911,63,0xab6746)
      m.box(s*.101,.838,X+.084,.048,.315,.052,graphite)
      for(const y of [.423,1.664])panel(m,s*.974,y,X+.073,.315,.056,0,graphite)
    }
    m.box(0,2.077,X+.068,2.575,.055,.088,0x747370)
    m.place(b)
  }}
export const branhamEast=[longHip,crossDrive,notch,redShed]
