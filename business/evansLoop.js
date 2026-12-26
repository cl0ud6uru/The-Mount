// Evans Lane. Survey roofs and yards, estimated elevations. Keep both sides
// of the shared gravel drive clear, including the turn past the rear ell.
import {turn,shift,metal,glass,white,concrete,panel,gable,shrub,shedRoof} from './kit.js'
import {surface} from '../pavement.js'

const rim=0xebe8df, shadow=0x4c5357, pad=0xc5beb1
function sash(m,x,z,w,near,paint){
  if(!near){
    panel(m,x,.92,z+.016,w,1.42,glass,0xbcccd2)
    return
  }
  for(const u of [-1,1]){
    panel(m,x+u*(w/2+.036),.85,z+.04,.075,1.57,0,rim)
    if(paint)panel(m,x+u*(w/2+.235),.88,z+.022,.29,1.51,63,paint)
  }
  panel(m,x,2.34,z+.038,w+.16,.095,0,rim)
  panel(m,x,1.586,z+.048,w,.046,0,rim)
  if(w>1.45)panel(m,x,.91,z+.05,.064,1.46,0,rim)
  m.box(x,.844,z+.044,w+.22,.085,.15,white)
}

function entry(m,x,z,near,paint){
  if(!near){
    panel(m,x,.22,z+.014,1.24,2.28,0,rim)
    panel(m,x,.22,z+.033,1.05,2.16,0,paint)
    m.box(x,-.046,z+.53,1.77,.276,1.09,pad,concrete,concrete)
    m.box(x,-.045,z+1.23,1.94,.161,.34,pad,concrete,concrete)
    return
  }
  m.box(x,2.45,z+.058,1.37,.108,.174,white)
  panel(m,x,1.47,z+.045,.76,.69,0,rim)
  panel(m,x,1.52,z+.05,.65,.59,glass)
  panel(m,x,1.8,z+.057,.67,.034,0,rim)
  m.box(x+.37,1.13,z+.075,.076,.096,.107,0xd6b379)
  m.box(x,.234,z+.48,1.02,.023,.51,0x564f46)
  m.box(x+.88,1.82,z+.09,.18,.32,.2,shadow)
  panel(m,x+.88,1.864,z+.195,.125,.222,0,0xf4deaf)
}

// A bright low ridge on the paved court. The side entry opens directly
// onto the existing return lane, outside the overhead door approaches.
function court(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.05,.45,9.34,3.06,9.42,0xdbdcd7,63)
    m.box(0,-.053,.45,9.4,.24,9.47,shadow)
    gable(m,0,.45,10,9.78,2.98,.56,0xf4f3ef,0xe5e7e7,white,63,metal)
    m.box(0,2.81,5.2,9.34,.186,.11,shadow)
  }
  for(const x of [-2.21,2.21]){
    if(!near){
      panel(m,x,.014,5.18,3.82,2.657,0,shadow)
      panel(m,x,.025,5.2,3.53,2.54,0,0xc5c9c6)
    }else{
      for(let i=1;i<=5;i++)panel(m,x,.018+i*.42,5.208,3.53,.024,0,0x949a9c)
      m.box(x,.197,5.246,.29,.042,.068,shadow)
      m.box(x,2.7,5.277,.39,.122,.25,0x434b52)
      panel(m,x,2.705,5.41,.31,.076,0,0xffecc1)
    }
    if(near)m.box(Math.sign(x)*4.63,-.04,5.19,.142,3.05,.136,rim)
  }
  m.place(shift(b,0,0,-turn))
  entry(m,2.69,4.67,near,0x435362)
  for(const x of [-3.15,-1.35]){
    if(!near)panel(m,x,2.05,4.688,1.26,.52,glass)
    else m.box(x,2.005,4.71,1.34,.061,.13,rim)
  }
}

function house(m,b,near,ell){
  const z=ell?5.72:4.22, back=ell?-2.37:-4.75
  const center=(z+back)/2, depth=z-back, dx=ell?2.69:-1.07
  const wall=ell?0xf9f4eb:0xe6eff5, paint=ell?0x614339:0x2f5357
  const top=ell?2.82:2.96, roof=ell?0xb1b5ba:0xbdc0c6
  m.place(b)
  if(!near){
    m.box(0,-.05,center,9.46,.426,depth+.056,0x928b80,concrete)
    m.box(0,.359,center,9.42,top-.335,depth,wall,16)
    m.box(0,top-.14,center,9.79,.164,depth+.42,rim,0,0,true)
    m.place(shift(b,0,center,turn))
    gable(m,0,0,depth+.6,9.96,top,ell?1.18:1.54,roof,wall,rim,16,metal)
    m.place(b)
    if(ell){
      m.box(1.82,-.048,-4.25,5.76,2.458,3.8,0xeee8df,16)
      for(const side of [-1,1]){
        const x=1.82+side*2.88
        const front=[x,2.41,-2.35],rear=[x,2.41,-6.15],peak=[x,2.78,-2.35]
        if(side===1)m.face(front,rear,peak,null,0,0xc6bfaf)
        else m.face(rear,front,peak,null,0,0xc6bfaf)
      }
      shedRoof(m,-1.27,4.89,-2.28,-6.43,2.836,2.416,metal,0xabafb3,rim)
    }
  }else{
    for(const s of [-1,1]){
      m.box(s*4.66,.362,z+.028,.125,top-.491,.096,rim)
      m.box(s*4.76,-.016,z+.12,.082,top-.016,.081,0xb6b8b5)
      m.box(s*4.75,.018,z+.29,.094,.088,.39,0xb6b8b5)
    }
    for(const [x,r,h] of ell?[[-3.86,.49,.66],[-2.86,.56,.75],[.26,.7,.88]]:[[1.83,.55,.69],[2.97,.64,.82],[-3.89,.51,.78]])
      shrub(m,x,z+.73,r,h)
    m.box(ell?-.46:2.24,top+.63,center+.76,.22,1,.22,shadow)
  }
  entry(m,dx,z,near,paint)
  if(ell){
    sash(m,-2.79,z,1.84,near,paint)
    sash(m,.22,z,1.09,near,paint)
  }else{
    sash(m,-3.24,z,1.02,near,paint)
    sash(m,2.16,z,2.36,near,paint)
    if(!near){
      shedRoof(m,-2.3,.16,z+1.4,z-.046,2.66,2.987,metal,0x8b9191,rim)
      for(const x of [-2.14,0])m.box(x,-.033,z+1.179,.103,2.682,.103,white)
    }
  }
  for(const s of [-1,1]){
    m.place(shift(b,s*4.71,center,s*turn))
    for(const x of [-2.04,1.92])sash(m,x,0,1.04,near)
    if(near)for(let j=0;j<4;j++)panel(m,0,top+.22+j*.083,.119,.76-j*.085,.048,0,shadow)
  }
  m.place(shift(b,0,back,Math.PI))
  sash(m,2.79,0,1.09,near)
  if(ell)m.place(shift(b,0,-6.15,Math.PI))
  sash(m,-2,0,1.31,near)
}

export const evansLoop=[
  {x:59.72,z:-93.2,angle:1.08801,open:true,draw:court,
    collide(solid){solid(0,.45,9.34,9.42)},
    plan({area}){
      area(-.46,9.36,11.1,8.51,0,0xbab5ac,surface.stone,-.011)
      area(-5.73,2.72,2.33,4.96,0,pad,surface.stone,-.009)
      for(const x of [-4.35,0,4.35])area(x,9.41,.034,8.39,0,0x928b83,surface.paint,-.004)
    }},
  {x:96.15,z:-90.89,angle:1.0259,open:true,
    draw(m,b,near){house(m,b,near,true)},
    collide(solid){
      solid(0,1.675,9.42,8.09)
      solid(1.82,-4.26,5.76,3.78)
    },
    plan({area,patch}){
      // A paired drive with a flared mouth at the public sidewalk.
      const stone=0xb5ae9e
      patch([[6.66,-12.44],[10.33,-12.44],[10.88,5.4],[5.59,5.4]],-.013,stone,surface.gravel)
      patch([[5.59,5.4],[10.88,5.4],[10.05,21.5],[6.54,21.5]],-.013,stone,surface.gravel)
      patch([[6.54,21.5],[10.05,21.5],[11.53,26.15],[5.02,25.79]],-.009,pad,surface.stone)
      area(4.58,7.36,4.99,1.05,0,pad,surface.stone,.014)
      area(2.69,6.27,1.22,1.153,0,pad,surface.stone,.009)
    }},
  {x:106.79,z:-104.47,angle:1.05279,open:true,
    draw(m,b,near){house(m,b,near,false)},
    collide(solid,post){
      solid(0,-.265,9.42,8.97)
      for(const x of [-2.14,0])post(x,5.399,.077)
    },
    plan({area}){
      area(-4.23,6.04,7.49,1.02,0,0xbcb6a7,surface.stone,.011)
      area(-1.07,4.9,1.20,1.38,0,pad,surface.stone,.008)
    }}
]
