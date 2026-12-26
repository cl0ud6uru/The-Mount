// Measured roof and gravel spur from KyFromAbove Phase 3. The exterior
// below the eaves is a procedural estimate, with no tenant identification.
import {shift,turn,panel,gable,metal,glass} from './kit.js'
import {surface} from '../pavement.js'

const center=1.555,zMid=.09,half=6.34,depth=8.93
const trim=0xe8e5db,wall=0xc5c2b8,rail=0x666b66
const front=zMid+depth

function endWall(m,near){
  // Folded threshold, sliding panels and a separate small entry.
  const bay=-.98,entry=3.89
  if(!near){
    m.box(bay,.05,.022,4.96,2.71,.092,rail)
    panel(m,bay,.08,.071,4.75,2.57,0,0xdbd9d2)
    m.box(entry,.035,.021,1.17,2.24,.098,trim)
    panel(m,entry,.068,.074,1,2.13,0,0x55625f)
    panel(m,entry,1.273,.081,.67,.716,glass)
    panel(m,0,3.38,.131,.72,.49,5)
    return
  }
  for(let i=1;i<8;i++)panel(m,bay,.08+i*.321,.078,4.75,.021,0,0x9d9e99)
  for(const s of [-1,1])m.box(bay+s*2.444,.025,.082,.139,2.79,.119,trim)
  m.box(bay,2.756,.084,5.123,.117,.162,trim)
  m.box(bay,.061,.094,4.783,.049,.092,rail)
  m.box(entry+.36,.943,.131,.147,.051,.117,trim)
  m.box(entry,2.29,.121,.396,.169,.235,rail)
  panel(m,entry,2.31,.242,.307,.085,0,0xffedc6)
  for(let i=-7;i<=7;i++){
    const x=i*.207,y=2.782-.019*Math.cos(x*2)
    m.winterFace?.([x-.044,y,.181],[x+.044,y,.181],[x+.044,y+.06,.181],[x-.044,y+.06,.181],0,i%2?0xd83434:0x297f48)
  }
}

function draw(m,b,near){
  m.place(b)
  if(!near){
    m.box(center,-.04,zMid,2*half,.29,2*depth,0x9d988d)
    m.box(center,.25,zMid,2*half,2.88,2*depth,wall,metal)
    gable(m,center,zMid,13.24,18.43,3.10,1.478,0xe1e2df,wall,trim,metal,metal)
    m.box(center,4.65,zMid,.178,.069,18.47,0xf0f0e9)
  }
  for(const s of [-1,1]){
    m.place(shift(b,center+s*half,zMid,s*turn))
    if(!near){
      m.box(0,3.015,.187,18.41,.129,.306,trim)
      for(const x of [-5.79,0,5.79]){
        m.box(x,1.541,.024,1.551,.848,.092,trim)
        panel(m,x,1.612,.075,1.413,.706,glass)
      }
    }else{
      for(const x of [-5.79,0,5.79])m.box(x,1.61,.083,.053,.719,.032,trim)
      for(const x of [-8.78,8.78]){
        m.box(x,.144,.066,.106,2.914,.143,rail)
        m.box(x,.118,.157,.121,.131,.256,rail)
      }
    }
  }
  m.place(shift(b,center,front))
  endWall(m,near)
}

export const millNorth={
  x:92.82,z:379.85,angle:-2.09618,rotation:turn,
  outline:[center,zMid,2*half,2*depth],draw,
  plan({patch,walk}){
    // The last section of the track flares into a pale apron at the gable.
    patch([[-3.41,9],[6.24,9],[5.36,13.79],[-2.67,14.12]],.006,0xbcb5a6,surface.gravel)
    patch([[-2.67,14.12],[5.36,13.79],[5.97,17.32],[-2.33,17.44]],.009,0xbab5aa,surface.gravel)
    patch([[5.36,13.79],[23.6,13.46],[23.6,16.82],[5.97,17.32]],.008,0xbbb6ab,surface.gravel)
    walk(5.445,9.913,1.587,1.84)
  }
}
