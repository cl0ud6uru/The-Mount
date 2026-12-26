// The paved drives use the local frames of the two road-facing properties.
// The rear building opens onto the inside bend of the longer asphalt drive.
import {shift,turn,white,metal,concrete,glass,panel,gable,hip,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const trim=0xf2ede0,ink=0x334945,bronze=0x544133
function casement(m,x,z,width=1.18,count=1,shutters=false,y=.9,h=1.5){
  const pitch=width/count
  for(let i=0;i<count;i++)panel(m,x+(i+.5-count/2)*pitch,y,z+.025,pitch-.014,h,87)
  m.box(x,y-.07,z+.048,width+.15,.08,.16,trim)
  if(shutters)for(const s of [-1,1])
    panel(m,x+s*(width/2+.212),y,z+.026,.36,h,finish.shutter,ink)
}

function door(m,x,z,paint){
  m.box(x,.015,z+.027,1.24,2.32,.129,trim)
  panel(m,x,.055,z+.102,1.046,2.18,finish.door,paint)
  m.box(x+.361,1.042,z+.146,.078,.078,.09,0xc1a069)
  m.box(x,.03,z+.356,1.12,.02,.518,bronze)
  // A seasonal wreath remains part of the existing neighborhood batch.
  const ring=(i,r)=>[x+Math.cos(i*Math.PI/5)*r,1.65+Math.sin(i*Math.PI/5)*r,z+.13]
  for(let i=0;i<10;i++)
    m.winterFace?.(ring(i,.249),ring(i+1,.249),ring(i+1,.139),ring(i,.139),0,i%2?0x22563f:0x1f6a42)
  for(const s of [-1,1]){
    m.winterFace?.([x,1.457,z+.134],[x+s*.13,1.457-s*.067,z+.134],[x+s*.13,1.457+s*.067,z+.134],null,0,0xb62629)
  }
}

// A short projecting brick return backs onto the concrete patio. The covered
// side entrance faces the turn-out, leaving the frontage clear of the drive.
const chimneyHouse={
  x:90.48,z:533.3,angle:-2.5096,open:true,
  collide(solid){
    solid(0,1.16,16.42,9.22)
    solid(5.94,-4.6,4.56,2.36)
    for(const z of [-.61,1.99])solid(9.56,z,.26,.26)
  },
  plan({patch,walk,area}){
    const pad=points=>patch(points,-.009,0xbeb6a9,surface.stone)
    pad([[8.25,4.97],[11.49,4.97],[10.5,25.09],[6.22,25.39]])
    pad([[-3.56,15.19],[4.06,15.19],[6.08,20.37],[-3.56,19.33]])
    const side=z=>[8.25-2.03*(z-4.97)/20.42,z]
    pad([[4.06,15.19],side(12.07),side(20.41),[6.08,20.37]])
    walk(9.03,.69,1.72,3.16)
    walk(9.29,3.76,1.12,3.01)
    walk(9.27,-3.5,1.05,5.23)
    walk(5.15,-6.29,9.29,1.04)
    area(-1.64,-5.1,8.76,3.37,0,0xd4c8b8,surface.stone,.012)
    area(.42,6.39,13.38,1.26,0,0x79614f,surface.gravel,.004)
  },
  draw(m,b,near){
    const brick=0xb88772,roof=0x555966
    m.place(b)
    if(!near){
      m.box(0,-.025,1.16,16.42,3.31,9.22,brick,finish.brick)
      m.box(5.94,-.03,-4.6,4.56,3.23,2.36,brick,finish.brick)
      hip(m,0,1.16,17.28,10.04,3.39,2.33,roof,finish.hip,trim,finish.hipEnd)
      gable(m,5.94,-3.54,5.22,5.31,3.18,1.29,0x61616b,trim,trim,finish.siding,finish.shingle)
      m.box(-6.79,3.24,2.59,.86,2.71,1.28,0xd4c4b4,finish.pier)
      m.box(-6.79,5.93,2.59,.99,.15,1.4,0xe1dcd0)
      m.box(-6.79,6.06,2.59,.41,.21,.67,bronze)
      m.place(shift(b,8.21,.69,turn))
      gable(m,0,.71,3.29,2.09,2.71,.94,roof,white,white,finish.siding,finish.shingle)
      for(const x of [-1.3,1.3])m.box(x,0,1.35,.17,2.74,.17,trim)
      m.place(b)
      return
    }
    m.box(0,-.031,1.16,16.5,.38,9.3,0xafa799,concrete)
    m.box(5.94,-.027,-4.6,4.63,.36,2.45,0xbeb2a4,concrete)
    for(const x of [-5.72,5.82])casement(m,x,5.77,1.92,2,true)
    casement(m,0,5.77,3.51,3,true,.74,1.81)
    for(const x of [-3.57,-2.47,2.48,3.64])shrub(m,x,6.42,.52,.73+.055*x)
    m.place(shift(b,8.21,.69,turn))
    door(m,0,0,0x722e29)
    for(const x of [-1.3,1.3]){
      m.box(x,0,1.35,.26,.64,.26,brick,finish.pier)
      m.box(x,2.47,1.35,.27,.21,.27,white)
    }
    casement(m,-3.42,0)
    casement(m,4.09,0)
    m.place(shift(b,-8.21,1.16,-turn))
    for(const x of [-2.39,2.39])casement(m,x,0,1.46)
    m.place(shift(b,-2.27,-3.45,Math.PI))
    door(m,.78,0,ink)
    for(const x of [-3.4,3.84])casement(m,x,0,1.62,2)
    m.place(shift(b,5.94,-5.78,Math.PI))
    casement(m,0,0,1.66,2)
    m.place(b)
  }
}

// A dark inner valley separates the two lighter metal roof sections.
const greenRoof={
  x:70.35,z:545.25,angle:-2.7019,open:true,
  collide(solid){
    solid(0,0,9.78,13.78)
    for(const x of [-1.41,1.41])solid(x,8.04,.24,.24)
  },
  plan({patch,walk,area}){
    // Follow the arc from Old Mill around the west lawn. Each pair marks
    // the two edges of one cross section, down to the rear apron.
    const edge=[
      [[12.23,19.51],[16.08,18.73]],
      [[11.44,18.19],[14.96,16.76]],
      [[9.01,15.94],[11.54,12.88]],
      [[2.81,14.41],[6.71,10.11]],
      [[-2.71,14.35],[-2.22,9.33]],
      [[-6.93,12.66],[-4.19,8.62]],
      [[-8.25,9.57],[-4.98,6.79]],
      [[-8.65,4.27],[-5.02,4.16]],
      [[-10.19,-6.34],[-5.07,-6.34]],
      [[-10.83,-10.01],[-4.16,-9.32]],
      [[-11.76,-12.46],[-4.16,-12.8]]
    ]
    const tar=p=>patch(p,-.011,0x605d60,surface.old)
    for(let i=1;i<edge.length;i++){
      const [a,b]=edge[i-1],[c,d]=edge[i]
      tar([a,c,d,b])
    }
    tar([[-4.16,-12.8],[.35,-12.94],[.35,-8.84],[-4.16,-9.32]])
    walk(0,7.67,3.41,1.62)
    walk(0,9.21,1.22,1.46)
    walk(.25,-8.12,1.93,2.56)
    for(const x of [-3.24,3.24])
      area(x,7.43,2.85,.96,0,0x695447,surface.gravel,.002)
  },
  draw(m,b,near){
    const roof=0x859e9d,paint=0xe5e0cf
    m.place(b)
    if(!near){
      m.box(0,-.04,0,9.78,3.51,13.78,paint,finish.siding)
      hip(m,0,3.39,10.45,7.77,3.54,2.08,roof,metal,trim)
      hip(m,0,-3.59,10.48,7.37,3.51,2.01,0x94aaa4,metal,trim)
      m.box(-.93,3.31,1.94,4.39,.9,5.41,paint,finish.siding)
      gable(m,-.93,1.94,4.83,5.78,4.18,1.89,0x81999a,paint,trim,finish.siding,metal)
      gable(m,0,7.1,3.52,2.89,2.76,1.07,0x7c9591,paint,white,finish.siding,metal)
      for(const x of [-1.41,1.41])m.box(x,0,8.04,.18,2.78,.18,white)
      m.place(b)
      return
    }
    m.box(0,-.03,0,9.86,.48,13.87,0xa09b90,concrete)
    for(const s of [-1,1]){
      casement(m,s*3.21,6.89,1.38,1,true)
      m.box(s*1.41,.02,8.04,.24,.72,.24,trim)
      m.box(s*1.41,2.46,8.04,.31,.23,.31,trim)
      m.box(s*4.84,.4,6.9,.11,2.97,.082,trim)
      shrub(m,s*3.23,7.41,.49,.74)
    }
    panel(m,-.93,5.21,4.693,.78,.38,finish.blinds,trim)
    door(m,0,6.9,0x355858)
    panel(m,0,2.99,8.397,.67,.31,finish.blinds,white)
    m.place(shift(b,0,-6.89,Math.PI))
    door(m,-.25,0,bronze)
    for(const x of [-3.22,2.87])casement(m,x,0,1.54,2)
    for(const s of [-1,1]){
      m.place(shift(b,4.89*s,0,s*turn))
      for(const x of [-4.63,0,4.63])casement(m,x,0,1.59,2)
    }
    m.place(b)
  }
}

const rearBay={
  x:83.15,z:558.55,angle:-2.65943,open:true,
  collide(solid){solid(0,0,12.07,9.62)},
  draw(m,b,near){
    const paint=0xe0dfd2
    m.place(b)
    if(!near){
      m.box(0,-.023,0,12.07,3.11,9.62,paint,finish.siding)
      m.place(shift(b,0,0,turn))
      // Two continuous pitches, each split at the color change in the metal.
      for(const s of [-1,1]){
        const x=5.125*s,a=s*6.345,c=-a,z=-3.05
        m.face([x,3.222,a],[x,3.222,z],[0,4.752,z],[0,4.752,a],metal,s>0?0x88999f:0x64777f)
        m.face([x,3.222,z],[x,3.222,c],[0,4.752,c],[0,4.752,z],metal,s>0?0x64777f:0x88999f)
        m.face([x,3.09,a],[x,3.09,c],[x,3.222,c],[x,3.222,a],0,trim)
        m.face([x,3.09,c],[x,3.09,a],[0,4.62,a],[0,4.62,c],0,trim)
        m.face([0,4.62,a],[x,3.09,a],[x,3.222,a],[0,4.752,a],0,trim)
        m.face([x,3.09,c],[0,4.62,c],[0,4.752,c],[x,3.222,c],0,trim)
        const end=s*6.185
        m.face([-s*5.025,3.06,end],[s*5.025,3.06,end],[0,4.62,end],null,finish.siding,paint)
      }
      m.place(b)
      return
    }
    m.box(0,-.04,0,12.16,.32,9.72,0xb9b5aa,concrete)
    m.box(-2.13,.012,4.89,5.73,2.76,.18,0x555c59)
    panel(m,-2.13,.063,4.997,5.54,2.56,0,0xcdcdc7)
    for(let i=0;i<6;i++){
      const x=-2.13+(i-2.5)*.91
      for(let j=0;j<4;j++)panel(m,x,.113+.622*j,5.009,.83,.544,finish.panel,white)
      panel(m,x,2.059,5.017,.648,.368,glass)
    }
    door(m,2.04,4.84,ink)
    casement(m,4.31,4.81,1.33,2,false,1.45,.91)
    for(const s of [-1,1]){
      m.place(shift(b,s*6.035,0,s*turn))
      for(const x of [-2.58,2.58])casement(m,x,0,1.44,2,false,1.58,.83)
      panel(m,0,3.51,.171,1.12,.45,finish.blinds,trim)
    }
    m.place(b)
  }
}

export const oldMillGreen=[chimneyHouse,greenRoof,rearBay]
