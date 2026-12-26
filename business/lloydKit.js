// Shared construction details for Lloyd Court, Evans Lane and West Street.
// The sight lines, extensions, roof runs and aprons belong to the individual sites.
import {white,turn,shift,glass,concrete,shingle,brick,courses,panel,gable,hip,shedRoof} from './kit.js'
const seam=0x494842,aluminum=0xdddcd5,stone=0xbab1a1

// Use the eave height and ridge height above grade. The rake boards on
// gable() already add 13.2 cm to the roof.
export function shell(m,b,x,z,w,d,eave,peak,color,tile,roof,form='side',cover=shingle,trim=white){
  m.place(b)
  m.box(x,-.047,z,w+.045,.367,d+.026,0x9a9185,concrete)
  if(tile===brick){
    // Keep masonry at a consistent scale on each wall of the long ranches.
    for(const s of [-1,1]){
      m.place(shift(b,x,z+s*d/2,s>0?0:Math.PI))
      courses(m,0,.312,0,w,eave-.312,color)
      m.place(shift(b,x+s*w/2,z,s*turn))
      courses(m,0,.312,0,d,eave-.312,color)
    }
    m.place(b)
  }else m.box(x,.312,z,w,eave-.312,d,color,tile)
  if(form==='hip'){
    hip(m,x,z,w+.62,d+.68,eave+.09,peak-eave-.09,roof,cover,trim)
    return
  }
  m.box(x,eave-.131,z,w+.395,.141,d+.343,trim,0,0,true)
  const rise=peak-eave-.132
  if(form==='side'){
    m.place(shift(b,x,z,turn))
    gable(m,0,0,d+.58,w+.44,eave,rise,roof,tile===brick?trim:color,trim,tile===brick?16:tile,cover)
    m.place(b)
  }else gable(m,x,z,w+.58,d+.44,eave,rise,roof,tile===brick?trim:color,trim,tile===brick?16:tile,cover)
}
export function windowBay(m,near,x,z,w=1.04,paint=0,sill=.94,h=1.38,n=w>2.46?3:w>1.46?2:1){
  if(!near){
    panel(m,x,sill-.072,z+.016,w+.14,h+.144,0,white)
    panel(m,x,sill,z+.027,w,h,glass,0xc1cfd2)
    if(paint)for(const s of [-1,1])panel(m,x+s*(w/2+.26),sill-.042,z+.019,.315,h+.085,63,paint)
    return
  }
  for(let i=1;i<n;i++)panel(m,x+w*(i/n-.5),sill,z+.046,.068,h,0,white)
  panel(m,x,sill+h*.52,z+.047,w,.048,0,aluminum)
  m.box(x,sill-.084,z+.064,w+.245,.086,.17,white)
  if(paint)for(const s of [-1,1]){
    const u=x+s*(w/2+.26)
    for(const v of [sill+.034,sill+h*.55,sill+h-.021])panel(m,u,v,z+.031,.31,.049,0,paint)
  }
}
export function door(m,near,x,z,color,y=.24,light=true){
  if(!near){
    panel(m,x,y,z+.017,1.235,2.234,0,white)
    panel(m,x,y,z+.027,1.037,2.153,0,color)
    panel(m,x,y+1.04,z+.038,.708,.892,glass)
    return
  }
  for(const s of [-1,1])panel(m,x+.203*s,y+.175,z+.045,.333,.699,0,0x24231f)
  for(const s of [-1,1])panel(m,x+.203*s,y+.193,z+.053,.301,.667,0,color)
  panel(m,x,y+1.036,z+.051,.038,.9,0,aluminum)
  for(const y1 of [1.32,1.64])panel(m,x,y+y1,z+.052,.72,.038,0,aluminum)
  m.box(x+.415,y+.943,z+.081,.072,.135,.102,0xcba465)
  if(light){
    m.box(x+.82,y+1.607,z+.095,.186,.328,.208,seam)
    panel(m,x+.82,y+1.652,z+.208,.132,.226,0,0xffdfae)
  }
}
export function stoop(m,x,z,w=2,d=1.29,h=.24){
  m.box(x,-.041,z+d/2,w,h+.041,d,stone,concrete,concrete)
  m.box(x,-.044,z+d+.169,Math.min(w+.24,2.31),h*.54+.044,.356,0xada898,concrete,concrete)
  m.box(x,h+.006,z+.392,.941,.018,.488,0x514a3e)
}
export function canopy(m,x,z,w,d,tint=0x756858,y=2.76){
  shedRoof(m,x-w/2,x+w/2,z+d,z-.034,y-.168,y+.216,shingle,tint,white)
  for(const s of [-1,1]){
    const a=x+s*(w*.5-.206)
    m.box(a,-.02,z+d-.206,.123,y-.176,.123,white)
    m.box(a,-.028,z+d-.206,.211,.574,.211,aluminum)
  }
}
export function gutter(m,x,z,height){
  m.box(x,.147,z+.077,.102,height-.157,.107,aluminum)
  m.box(x,.059,z+.206,.109,.114,.362,0xbab9b3)
  for(const y of [.35,height-.52])m.box(x,y,z+.076,.118,.04,.119,0x8e8a83)
}
export function chimney(m,x,z,y,peak,tint=0x9c664e){
  m.box(x,y,z,.874,peak-y,.643,tint,brick)
  m.box(x,peak-.078,z,.994,.137,.783,0x81796e)
  m.box(x,peak+.059,z,.375,.237,.356,0x845e49)
  m.box(x,peak+.272,z,.429,.053,.415,seam)
}
export function grille(m,x,y,z,w){
  for(let j=0;j<5;j++)panel(m,x,y+j*.078,z,w*.84-j*.053,.049,0,seam)
}
export function bay(m,near,x,z,w,h,paint=0xd4d3c9,glazed=false){
  if(!near){
    panel(m,x,.003,z+.018,w+.228,h+.135,0,white)
    panel(m,x,.009,z+.029,w+.059,h+.059,0,seam)
    panel(m,x,.012,z+.041,w,h,0,paint)
    return
  }
  const n=Math.max(4,Math.round(h/.52)),cols=Math.max(3,Math.round(w/.87))
  for(let i=1;i<n;i++)panel(m,x,h*i/n,z+.053,w,.026,0,0x939593)
  if(glazed)for(let j=0;j<cols;j++){
    const cx=x+(j+.5-cols/2)*w/cols
    panel(m,cx,h*(1-1.84/n),z+.066,w/cols-.178,h*.696/n,0,white)
    panel(m,cx,h*(1-1.76/n),z+.077,w/cols-.254,h*.526/n,glass)
  }
  m.box(x,.295,z+.075,.304,.042,.064,seam)
  m.box(x,h+.16,z+.109,.36,.109,.223,seam)
  panel(m,x,h+.176,z+.226,.269,.068,0,0xffeac1)
}
