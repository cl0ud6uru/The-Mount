import {shift,turn,white,iron,metal,shedRoof} from '../kit.js'
import {hall,bay,serviceDoor,windowBay} from './architecture.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'

// All plans use the house's local axes. Rotate just the detached structure
// or deck when its orientation differs from the house.
function posts([x,z,w,d,y,a=0,,crossRise=0]){
  const frame={x,z,angle:a},corners=[]
  const n=Math.max(1,Math.ceil((d-.38)/3.75))
  for(const s of [-1,1])for(let i=0;i<=n;i++){
    const p=shift(frame,s*(w/2-.16),(i/n-.5)*(d-.38))
    const rise=crossRise?Math.abs(crossRise)*(.5+s*Math.sign(crossRise)*(.5-.16/w)):.18*(1-i/n)
    corners.push([p.x,p.z,y+rise])
  }
  return corners
}

function deck(m,b,[x,z,w,d,y,a=0,color=0x905e42],near){
  const f=shift(b,x,z,a),front=d/2-.064,gap=.626
  m.place(f)
  if(!near){
    m.box(0,-.04,0,w,y+.04,d,color,72,72)
    const n=Math.ceil(y/.18)
    for(let j=1;j<n;j++)m.box(0,.01,d/2+(j-.5)*.281,1.264,y*(1-j/n),.281,color,72,72)
  }
  function rail(u,v,length){
    const n=Math.ceil(length/1.75)
    if(!near){
      m.box(u,y+.851,v,length,.077,.078,color)
      m.box(u,y+.135,v,length,.066,.05,color)
      for(let i=0;i<=n;i++)m.box(u+(i/n-.5)*length,y-.025,v,.097,1.025,.097,color)
    }else{
      const bars=Math.ceil(length/.168)
      for(let i=1;i<bars;i++)m.box(u+(i/bars-.5)*length,y+.199,v,.029,.661,.029,iron)
    }
  }
  for(const side of [-1,1]){
    const len=w/2-gap-.066
    rail(side*(gap+len/2),front,len)
    m.place(shift(f,side*(w/2-.066),0,Math.PI/2))
    // Both ends meet the cross rail, which already has corner posts.
    const run=d-.128
    if(!near){
      for(const h of [.16,.883])m.box(0,y+h,0,run,.069,.067,color)
      m.box(run/2,y-.013,0,.103,.985,.103,color)
    }else{
      const n=Math.ceil(run/.166)
      for(let j=1;j<n;j++)m.box(run*(j/n-.5),y+.225,0,.027,.663,.027,iron)
    }
    m.place(f)
  }
  m.place(b)
}

export function coveredPool(m,[x,z,r]){
  const point=(i,y,d=r)=>[x+d*Math.sin(i*Math.PI/9),y,z+d*Math.cos(i*Math.PI/9)]
  for(let i=0;i<18;i++){
    const a=point(i,1.165),b=point(i+1,1.165),c=point(i,1.21,r-.13),d=point(i+1,1.21,r-.13)
    m.face(point(i,0),point(i+1,0),b,a,metal,i%2?0xb4b7af:0x9faba9)
    m.face(a,b,d,c,0,0x444849)
    m.face(c,d,[x,1.03,z],null,0,i%3?0x48554c:0x47534a)
  }
}

export function yard({sheds=[],decks=[],carports=[],pads=[],units=[],leanTos=[],lawns=[],pools=[],fences=[],plan}){
  return {
    footprints:sheds.map(([x,z,w,d,y,r,a=0])=>[x,z,w,d,a]),
    plan(layout){
      for(const rect of lawns)layout.turf(...rect)
      for(const [x,z,w,d,a=0,c=0xb8b2a8,h=.009,skin=surface.stone] of pads)
        layout.area(x,z,w,d,a,c,skin,h)
      plan?.(layout)
    },
    collide(solid,post){
      for(const [x,z,w,d,y,r,a=0] of sheds)solid(x,z,w,d,a)
      for(const [x,z,w,d,y,a=0] of decks)solid(x,z,w,d,a)
      for(const row of carports)for(const [u,v] of posts(row))post(u,v,.083)
      for(const pool of pools)post(...pool)
      for(const [x,z,w,,a=0] of fences)solid(x,z,w,.111,a)
      for(const [x,z] of units)solid(x,z,.91,.91)
    },
    draw(m,b,near){
      for(const row of decks)deck(m,b,row,near)
      if(near){
        for(const [x,z,w,d,y,rise,a=0,{bays=[],entry}={}] of sheds){
          m.place(shift(b,x,z,a))
          for(const [u,width] of bays){
            m.box(u,.012,d/2+.27,width+.124,.048,.55,0xb9b5ac)
            m.box(u,y-.038,d/2+.141,.356,.114,.203,iron)
            m.box(u,y-.061,d/2+.146,.293,.029,.175,white)
          }
          if(entry)m.box(entry[0],.015,d/2+.232,1.22,.054,.476,0xbcb7af)
        }
        m.place(b)
        return
      }
      // Close the two triangular ends of the lower, single-pitch roof.
      // The uphill edge must end inside the slope of the main roof.
      for(const [x,z,w,d,y,rise,angle,roof,wall] of leanTos){
        m.place(shift(b,x,z,angle))
        const a=d/2,slope=rise/d
        shedRoof(m,-w/2-.187,w/2+.187,a+.188,-a,y+.142-.188*slope,y+.142+rise,finish.shingle,roof,white)
        for(const s of [-1,1]){
          const u=s*w/2
          m.face([u,y-.018,s*a],[u,y-.018,-s*a],[u,y+.075+(s>0?rise:0),-s*a],
            [u,y+.075+(s<0?rise:0),s*a],finish.siding,wall)
        }
      }
      for(const [x,z,w,d,y,rise,a=0,{bays=[],entry,windows=[],sideWindows=[],...style}={}] of sheds){
        const f=shift(b,x,z,a)
        hall(m,f,0,0,w,d,y,rise,style)
        for(const [u,width,height,color,lights] of bays)bay(m,u,d/2,width,height,color,lights)
        if(entry)serviceDoor(m,entry[0],d/2,...entry.slice(1))
        for(const [u,...args] of windows)windowBay(m,u,d/2,...args)
        for(const [side,v,...args] of sideWindows){
          m.place(shift(f,0,0,side*turn))
          windowBay(m,-side*v,w/2,...args)
        }
      }
      for(const row of carports){
        // A canopy attached to the side wall drains across its width.
        const [x,z,w,d,y,a=0,color=0xe2e0d7,crossRise=0]=row
        m.place(shift(b,x,z,a-Math.sign(crossRise)*turn))
        if(crossRise)shedRoof(m,-d/2,d/2,w/2,-w/2,y,y+Math.abs(crossRise),metal,color,white)
        else shedRoof(m,-w/2,w/2,d/2,-d/2,y,y+.18,metal,color,white)
        m.place(b)
        for(const [u,v,h] of posts(row))m.box(u,.012,v,.104,h-.046,.113,white)
      }
      m.place(b)
      for(const pool of pools)coveredPool(m,pool)
      for(const [x,z,w,h,a=0,color=0x786452,skin=72] of fences){
        m.place(shift(b,x,z,a))
        const count=Math.ceil(w/2.52)
        for(let i=0;i<count;i++)m.box(w*((i+.5)/count-.5),.034,0,w/count,h-.034,.092,color,skin)
        for(let i=0;i<=count;i++)m.box(w*(i/count-.5),.01,0,.13,h+.082,.144,color)
        m.box(0,h,0,w,.046,.121,color)
      }
      m.place(b)
      for(const [x,z] of units){
        m.box(x,.014,z,1.072,.083,1.072,0xaaa39c)
        m.box(x,.096,z,.89,.82,.89,0x88847a,87)
        m.box(x,.914,z,.915,.058,.915,0xc3c0b5)
        m.box(x,.97,z,.624,.025,.624,iron)
      }
    }
  }
}
