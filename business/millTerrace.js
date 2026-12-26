// Old Mill Road opposite Justin Trace. The two front buildings have different
// axes. The third, set back at the end of the drive, shares the western axis.
import {concrete,glass,iron,panel,turn,shift,hip,gable} from './kit.js'
import {finish} from './village/finishes.js'
import {winterWreath} from './holidayTrim.js'
import {surface} from '../pavement.js'

const chalk=0xf1eee3,pebble=0xbeb7ac,cedar=0x977256,blue=0x344e5d,red=0x843f30
const paving=0xc1bbb0
function sash(m,near,u,w,paint=0,y=.922,h=1.399){
  if(!near){
    panel(m,u,y,.012,w,h,0,chalk)
    panel(m,u,y+.074,.022,w-.135,h-.147,glass)
    if(paint)for(const s of [-1,1])panel(m,u+s*(w*.5+.185),y,.034,.303,h,finish.shutter,paint)
    return
  }
  panel(m,u,y+h*.654,.036,w-.142,h*.346-.082,finish.blinds,0xb7b5ac)
  panel(m,u,y+h*.535,.046,w-.086,.056,0,chalk)
  if(w>1.5)panel(m,u,y+.047,.054,.064,h-.096,0,chalk)
  m.box(u,y-.054,.054,w+.114,.091,.169,pebble,concrete)
  m.box(u,y+h-.014,.047,w+.081,.059,.104,chalk)
}
function door(m,near,u,color,wreath=false){
  if(!near){
    panel(m,u,.112,.012,1.234,2.253,0,chalk)
    panel(m,u,.142,.036,1.028,2.118,finish.door,color)
    panel(m,u,1.274,.052,.704,.821,glass)
    return
  }
  panel(m,u,1.654,.076,.704,.037,0,chalk)
  panel(m,u,1.271,.081,.037,.819,0,chalk)
  m.box(u,.112,.111,1.243,.037,.232,pebble)
  m.box(u,2.283,.094,1.411,.12,.195,chalk)
  m.box(u+.389,.963,.092,.045,.128,.078,0xd1ac65)
  m.box(u-.794,1.86,.079,.159,.291,.156,iron)
  panel(m,u-.794,1.894,.163,.116,.218,0,0xf7dfad)
  if(wreath)winterWreath(m,u,1.605,.123,.244)
}
function steps(m,u,z,w){
  m.box(u,-.043,z+.633,w,.157,1.282,pebble,0,concrete)
  m.box(u,-.035,z+1.419,w+.133,.095,.308,pebble,0,concrete)
}
function terrace(m,x,z,w,d){
  m.box(x,-.033,z,w,.165,d,cedar)
  for(const s of [-1,1]){
    for(let i=0;i<3;i++)m.box(x+s*(w/2-.055),.132,z+(i-1)*(d/2-.066),.095,.884,.095,cedar)
    for(const y of [.474,.983])m.box(x+s*(w/2-.055),y,z,.087,.067,d,cedar)
  }
}

// The shorter wing meets the main hip in a valley above the setback.
// Both rear pitches lie on one plane, so no stacked eaves cross the roof.
function steppedRoof(m,tint){
  const y=3.277,a=[-11.81,y,3.611],b=[-3.163,y,3.611],c=[-3.163,y,5.569],
    d=[11.804,y,5.569],e=[11.804,y,-5.569],f=[-11.81,y,-5.569]
  const l=[-7.22,5.113,-.979],v=[1.427,5.113,-.979],p=[2.406,5.505,0],q=[6.235,5.505,0]
  const plane=(A,B,C,D=null)=>m.face(A,B,C,D,finish.shingle,tint)
  plane(a,b,v,l);plane(b,c,p,v);plane(c,d,q,p);plane(d,e,q)
  plane(e,f,l,v);plane(e,v,p,q);plane(f,a,l)
  m.box(4.321,3.094,0,14.967,.179,11.138,chalk,0,0,true)
  m.box(-7.487,3.094,-.979,8.647,.179,9.18,chalk,0,0,true)
}

const broad={
  x:43.48,z:565.93,angle:-2.63318,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const [x,z,w,d] of [[4.32,0,14.38,10.55],[-7.185,-.98,8.63,8.59]]){
        m.box(x,-.054,z,w,.454,d,pebble,finish.ashlar)
        m.box(x,.4,z,w,2.707,d,0xcdab92,finish.brick)
      }
      steppedRoof(m,b.roofColor)
    }else{
      steps(m,1.263,5.275,2.351)
      terrace(m,-6.19,-6.586,4.717,2.653)
      for(const [x,z,h] of [[4.41,-1.71,4.825],[2.67,.49,5.314],[-7.08,-3.71,4.021]]){
        m.box(x,h-.117,z,.275,.256,.274,0x575554)
        m.box(x,h+.131,z,.349,.054,.342,iron)
      }
      for(const x of [-11.383,11.384])m.box(x,.042,-5.297,.094,3.127,.109,chalk)
    }
    m.place(shift(b,0,5.275))
    door(m,near,1.263,blue,true)
    for(const [u,w] of [[-1.37,1.21],[4.381,2.168],[8.779,2.171]])sash(m,near,u,w,blue)
    m.place(shift(b,0,3.315))
    for(const u of [-5.899,-9.279])sash(m,near,u,1.698,blue)
    m.place(shift(b,0,-5.275,Math.PI))
    door(m,near,6.19,blue)
    for(const u of [-9.182,-4.536,-.01,3.272,9.055])sash(m,near,u,1.527)
    for(const s of [1,-1]){
      m.place(shift(b,s>0?11.51:-11.5,0,s*turn))
      for(const u of s>0?[-2.384,2.401]:[-3.192,1.022])sash(m,near,u,1.087,0,1.201,1.106)
    }
  },
  collide(solid){
    solid(4.32,0,14.38,10.55)
    solid(-7.185,-.98,8.63,8.59)
    for(const s of [-1,1])solid(-6.19+s*2.304,-6.586,.099,2.653)
  },
  plan({area,patch}){
    const slab=pts=>patch(pts,-.012,paving,surface.stone)
    slab([[-13.823,5.24],[12.86,5.24],[12.277,16.22],[-13.452,18.135]])
    slab([[-9.872,17.83],[-3.163,17.37],[-3.062,21.786],[-9.281,22.892]])
    slab([[-13.823,5.24],[-14.126,-6.528],[-11.455,-5.241],[-11.455,5.24]])
    slab([[-11.5,3.29],[-2.87,3.29],[-2.87,5.24],[-11.5,5.24]])
    slab([[-14.126,-6.528],[-13.813,-25.382],[-1.721,-24.96],[-.919,-8.109]])
    for(const z of [8.89,12.602])area(-.459,z,26.303,.02,0,0xaba69c,surface.stone,-.009)
    for(const x of [-9.533,-4.009,1.515,7.039])area(x,11.014-x*.037,.022,11.462-x*.074,0,0xaba69c,surface.stone,-.008)
    for(const z of [-12.1,-16.41,-20.72])area(-7.814,z,11.993,.022,-.027,0xaaa69d,surface.stone,-.009)
  }
}

const narrow={
  x:22.36,z:582.05,angle:-2.55663,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.043,0,8.83,.407,15.52,pebble,finish.ashlar)
      m.box(0,.364,0,8.83,2.585,15.52,0xd9d9cb,finish.siding)
      m.place(shift(b,0,0,turn))
      hip(m,0,0,16.09,9.444,3.11,1.846,b.roofColor,finish.hip,chalk,finish.hipEnd)
    }else{
      steps(m,-1.607,7.76,1.822)
      terrace(m,2.491,-8.426,3.037,1.357)
      for(const s of [-1,1]){
        m.box(s*4.712,3.006,0,.084,.112,16.051,chalk)
        for(const t of [-1,1])m.box(s*4.375,.084,t*7.785,.102,2.865,.076,chalk)
      }
      m.box(-1.061,4.427,.418,.327,.359,.308,0x77746d)
      m.box(-1.061,4.783,.418,.383,.047,.376,chalk)
    }
    m.place(shift(b,0,7.76))
    door(m,near,-1.607,red,true)
    sash(m,near,1.718,2.122,0x4f605c)
    for(const s of [-1,1]){
      m.place(shift(b,s*4.415,0,s*turn))
      for(const u of [-5.039,-.114,4.924])sash(m,near,u,1.316,s<0?0x4f605c:0)
    }
    m.place(shift(b,0,-7.76,Math.PI))
    sash(m,near,1.58,1.675)
    door(m,near,-2.491,red)
  },
  collide(solid){
    solid(0,0,8.83,15.52)
    for(const s of [-1,1])solid(2.491+s*1.464,-8.426,.098,1.357)
  },
  plan({area,patch}){
    area(-4.013,10.077,5.825,1.092,0,paving,surface.stone,-.007)
    area(-1.607,9.51,1.235,1.131,0,paving,surface.stone,-.006)
    const drive=pts=>patch(pts,-.016,0xaaa69e,surface.old)
    drive([[-11.33,7.49],[-5.243,7.49],[-5.281,15.263],[-11.66,15.263]])
    drive([[-9.097,15.263],[-5.281,15.263],[-5.275,21.121],[-9.084,21.447]])
    drive([[-11.704,-8.389],[-5.224,-8.389],[-5.243,7.49],[-11.33,7.49]])
    drive([[-11.292,-13.804],[2.037,-13.804],[-1.054,-8.389],[-11.704,-8.389]])
  }
}

const rear={
  x:35.33,z:595.93,angle:-2.55661,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.046,0,11.98,.273,9.97,pebble)
      m.box(0,.227,0,11.98,2.721,9.97,0xafb6b3,finish.siding)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,10.469,12.442,2.923,1.519,b.roofColor,0xc2c7c4,chalk,finish.siding,finish.shingle)
    }
    m.place(shift(b,0,4.985))
    for(const u of [-3.541,.469]){
      if(!near){
        panel(m,u,.021,.012,3.667,2.612,0,chalk)
        panel(m,u,.031,.034,3.464,2.487,finish.panel,0xdadcd3)
      }else{
        m.box(u,2.526,.092,3.768,.144,.153,chalk)
        for(const j of [-1,0,1])panel(m,u+j*1.037,1.872,.056,.936,.337,glass)
        for(const y of [.566,1.131,1.696])panel(m,u,y,.052,3.462,.023,0,0xabaea3)
        m.box(u,.856,.094,.203,.037,.075,iron)
      }
    }
    door(m,near,4.188,blue)
    for(const s of [-1,1]){
      m.place(shift(b,s*5.99,0,turn*s))
      for(const u of [-2.268,2.268])sash(m,near,u,1.102,0,1.38,.914)
      if(near)panel(m,0,3.295,.061,.637,.363,finish.shutter,blue)
    }
  },
  collide(solid){solid(0,0,11.98,9.97)},
  plan({area}){area(4.101,5.793,1.719,1.787,0,paving,surface.stone,-.008)}
}

export const millTerrace=[broad,narrow,rear]
