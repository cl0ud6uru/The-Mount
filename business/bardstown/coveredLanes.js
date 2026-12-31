// The camera can pass through an open lane, but some chase views put it
// above the roof. Limit only the part of the view close to a low soffit.
import {shift} from '../kit.js'
import {partsFrame} from './partsWash.js'
import {bankFront,isPeoplesBank} from './peoples.js'
import {churchFront,isFirstBaptist} from './baptist.js'
import {isMcFarland} from './mcfarland.js'

export function laneCameraHeight(buildings){
  const covers=[]
  function add(frame,u,v,w,d,ceiling){
    const {x,z,angle}=shift(frame,u,v)
    covers.push({x,z,s:Math.sin(angle),c:Math.cos(angle),w:w/2,d:d/2,
      reach:Math.hypot(w,d)/2+6,limit:ceiling-.34})
  }
  for(const b of buildings){
    if(b.x===-252.72&&b.z===-558.22){
      const f=partsFrame(b)
      add(f,10.387,-2.451,15.274,10.32,3.032)
      add(f,12.618,-21.831,10.36,19.591,3.222)
    }else if(b.x===-200.84&&b.z===-566.62)add(b,0,0,16.123,21.265,3.426)
    else if(b.x===-272.08&&b.z===-641.4)add(b,0,0,27.506,11.99,4.73)
    else if(b.x===-221.45&&b.z===-213.89)add(b,0,0,7.297,17.211,3.718)
    else if(b.x===-147.67&&b.z===-134.32)add(b,0,0,b.w,b.d,4.093)
    else if(isPeoplesBank(b))add(bankFront(b),-8.24,-36.966,8.126,10.07,2.924)
    else if(isMcFarland(b))add(b,2.743,-12.718,6.27,7.436,2.798)
    else if(isFirstBaptist(b))add(shift(churchFront(b),.13,-52.29,.82),0,0,6.5,14.98,4.197)
  }
  // Test the full arm from the target to the camera against the two roof
  // axes and the arm normal. Either endpoint alone can miss a narrow roof.
  return function height(x,z,sin,cos,arm,preferred){
    let y=preferred
    for(const roof of covers){
      if(y<=roof.limit)continue
      const dx=x-roof.x,dz=z-roof.z
      if(Math.abs(dx)>roof.reach+arm||Math.abs(dz)>roof.reach+arm)continue
      const u=dx*roof.c-dz*roof.s,v=dz*roof.c+dx*roof.s
      const a=sin*roof.c-cos*roof.s,b=cos*roof.c+sin*roof.s
      const gap=Math.max(
        Math.abs(u+a*arm/2)-Math.abs(a)*arm/2-roof.w,
        Math.abs(v+b*arm/2)-Math.abs(b)*arm/2-roof.d,
        Math.abs(u*b-v*a)-Math.abs(b)*roof.w-Math.abs(a)*roof.d
      )
      if(gap>=6)continue
      // Ease down over the apron. Recompute from position so fast travel
      // never carries the previous roof's restriction into a new street.
      const t=Math.max(0,(gap-.4)/5.6)
      y=Math.min(y,roof.limit+(preferred-roof.limit)*t*t*(3-2*t))
    }
    return y
  }
}
