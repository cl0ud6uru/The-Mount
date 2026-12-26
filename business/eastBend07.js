// The long wall looks across the bend. The service entrance and screened
// equipment are on the short return toward the paved yard, at local +X.
import {shift,turn,courses,panel,awning,shrub,concrete,iron} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

const end=6.145,front=4.07,coping=0x978476,flash=0x594539,pipe=0x937c60
const screenX=9.39,screenZ=1.25,backZ=-3.62

function shell(m,b){
  // A short exposed concrete footing below the mixed red-brown courses.
  m.box(0,-.05,0,12.29,.222,8.14,0x948475,concrete)
  for(const [angle,z,w,color] of [[0,front,12.29,0x9e6850],[Math.PI,front,12.29,0x97624c],
    [turn,end,8.14,0x99614b],[-turn,end,8.14,0xa16a51]]){
    m.place(shift(b,0,0,angle))
    courses(m,0,.172,z,w,3.575,color,finish.blend,2.26)
  }
  m.place(b)
  // The recessed membrane is visible over the coping from a high camera.
  m.box(0,3.59,0,12.24,.049,8.09,0x635d57,0,3)
  for(const s of [-1,1]){
    m.box(0,3.631,s*3.957,12.28,.117,.212,flash)
    m.box(s*6.041,3.632,0,.202,.116,7.702,flash)
    m.box(0,3.747,s*3.987,12.39,.064,.265,flash,0,0,true)
    m.box(s*6.06,3.747,0,.27,.064,7.709,flash,0,0,true)
    m.box(0,3.811,s*3.995,12.485,.109,.31,coping,0,0,true)
    m.box(s*6.081,3.811,0,.322,.109,7.68,coping,0,0,true)
  }
}

function louver(m,x,y,z,w,h,n,near){
  if(!near){
    m.box(x,y,z+.031,w,h,.074,0xd5d3c6)
    panel(m,x,y+.047,z+.072,w-.088,h-.094,5,0xe9e8dc)
    return
  }
  const l=x-w/2+.048,r=x+w/2-.048,pitch=(h-.098)/n
  for(let i=0;i<n;i++){
    const a=y+.052+pitch*i
    m.face([l,a,z+.139],[r,a,z+.139],[r,a+pitch*.71,z+.077],[l,a+pitch*.71,z+.077],0,0xe3e1d5)
    m.face([l,a+pitch*.71,z+.077],[r,a+pitch*.71,z+.077],[r,a,z+.139],[l,a,z+.139],0,0x706d61)
  }
  m.box(x,y-.022,z+.071,w+.039,.058,.173,0xd4d2c7,0,0,true)
}

function masonryDetails(m,b,near){
  louver(m,-4.995,1.214,front,1.284,1.578,14,near)
  if(!near){
    for(const x of [-5.982,5.57])m.box(x,.076,4.119,.084,3.695,.104,pipe)
    m.box(1.485,3.109,4.117,.198,.132,.138,0xb0a18c)
  }else{
    for(const x of [-5.982,5.57]){
      for(const y of [.498,2.63])m.box(x,y,4.128,.116,.041,.127,flash)
      m.box(x,.061,4.203,.091,.099,.237,pipe)
      m.box(x,.052,4.328,.091,.089,.012,iron)
    }
    m.box(1.485,3.122,4.193,.164,.076,.025,0xe6ddbf)
    for(const x of [-.18,.091])m.box(x,.119,4.094,.018,.49,.033,0x837364)
    m.box(-.043,.537,4.123,.311,.092,.072,pipe)
    for(const [x,r,h] of [[-5.44,.183,.57],[-5.15,.165,.301],[-4.91,.124,.211],
      [-3.26,.139,.152],[1.688,.156,.148],[5.487,.194,.398]])
      shrub(m,x,4.171,r,h)
  }
  m.place(shift(b,0,0,Math.PI))
  louver(m,-1.257,.817,front,1.377,.921,9,near)
  if(!near)m.box(4.767,.031,4.114,.095,3.757,.115,pipe)
  m.place(b)
}

function doors(m,b,near){
  for(const side of [-1,1]){
    const west=side>0,w=west?1.022:.976
    m.place(shift(b,end*side,west?2.277:1.807,side*turn))
    if(!near){
      m.box(0,.023,.019,w+.103,2.23,.069,flash)
      m.box(0,.058,.061,w,2.143,.036,west?0x785747:0xa08169)
      m.box(0,.013,.124,w+.127,.058,.275,0xaba192,concrete)
      if(west){
        awning(m,0,2.488,.008,1.624,.838,.287,0x704033,.093)
        m.box(-.819,1.976,.092,.167,.224,.182,iron)
        m.box(-.819,1.993,.18,.136,.154,.065,0xf4deaa)
      }
    }else{
      const handle=w*.354
      m.box(handle,.971,.092,.067,.218,.026,0x393334)
      m.box(handle-.039,1.062,.128,.148,.034,.071,0xb3aea1)
      for(const y of [.284,1.06,1.895])m.box(-w/2,y,.074,.063,.101,.031,iron)
      if(west){
        for(const x of [-.727,.727])m.box(x,2.376,.412,.042,.046,.834,flash,0,0,true)
        m.box(0,2.704,.021,1.72,.126,.078,0x968b7b)
      }
    }
  }
  m.place(b)
}

// Open timber lattice below a tall wire return. The thin upper diamonds
// are two-sided strips so the same mesh reads from both streets.
function screening(m,width,near,returnPanel=false){
  if(!near){
    const n=Math.ceil(width/2.55)
    for(let i=returnPanel?1:0;i<=(returnPanel?n-1:n);i++){
      const x=width*(i/n-.5)
      m.box(x,.013,0,.103,1.37,.107,0x513e31)
      m.box(x,1.38,0,.048,.972,.047,0x696664)
    }
    for(let i=0;i<8;i++)m.box(0,.068+i*.17,.024,width,.098,.063,i%3?0x674936:0x5f4333)
    m.box(0,2.352,0,width+(returnPanel?-.046:.045),.042,.046,iron)
    return
  }
  const divisions=Math.round(width/.217)
  for(let i=0;i<divisions;i++){
    const x=width*((i+.5)/divisions-.5)
    m.box(x,.072,-.024,.125,1.293,.043,i%3?0x674c38:0x5d4435)
  }
  const a=-width/2,b=width/2
  for(const dir of [-1,1])for(let x=a-.9;x<b;x+=.239){
    const start=Math.max(a,x),stop=Math.min(b,x+.96)
    if(stop-start<.041)continue
    const y=dir>0?1.387:2.347,Y=y+dir*(start-x),Z=y+dir*(stop-x)
    const z=dir*.006,u=[start,Y,z],v=[stop,Z,z],p=[stop,Z+.009,z],q=[start,Y+.009,z]
    m.face(u,v,p,q,0,0x716f69)
    m.face(q,p,v,u,0,0x585754)
  }
}

function enclosure(m,b,near){
  const mid=(screenX+end)/2
  m.place(shift(b,mid,screenZ))
  screening(m,screenX-end,near)
  m.place(shift(b,screenX,(screenZ+backZ)/2,turn))
  screening(m,screenZ-backZ,near,true)
  m.place(shift(b,mid,backZ,Math.PI))
  screening(m,screenX-end,near)
  m.place(b)
  if(!near){
    m.box(7.816,.006,-1.65,.997,.156,1.545,0x9b9486,concrete)
    m.box(7.816,.162,-1.65,.859,1.651,1.417,0x32695e)
    m.box(7.816,1.813,-1.65,.916,.083,1.482,0x507c70)
    m.box(8.796,1.361,1.278,1.012,.481,.043,0xd4d2c9)
  }else{
    m.box(7.818,.208,-.933,.021,1.564,.03,iron)
    m.box(7.897,1.266,-.897,.032,.18,.06,iron)
    panel(m,7.64,1.628,-.928,.24,.104,0,0xd0c9b3)
    m.box(8.255,.35,-1.642,.03,1.296,1.253,0x2d574e,5)
    // Only the pale notice and its bands are legible at this distance.
    for(let i=0;i<4;i++)panel(m,8.796,1.698-.061*i,1.306,i?.739:.842,.022,0,i?0xa9a59d:0x996c56)
  }
}

export const bend07={
  x:355.51,z:343.11,angle:2.73095,
  draw(m,b,near){
    m.place(b)
    if(!near){
      shell(m,b)
      // The hedge separates the plain end door from the next house.
      for(const [x,z,r,h] of [[-12.742,-1.96,1.74,2.98],[-15.06,-2.41,1.72,3.45],
        [-17.01,-2.176,1.89,3.69],[-19.289,-1.665,1.69,3.18]])
        shrub(m,x,z,r,h)
    }
    masonryDetails(m,b,near)
    doors(m,b,near)
    enclosure(m,b,near)
  },
  // Keep the surveyed building collider. The hedge has a narrow solid core.
  collide(solid){
    solid((end+screenX)/2,(backZ+screenZ)/2,screenX-end+.113,screenZ-backZ+.121)
    solid(-16.031,-2.041,8.084,2.126)
  },
  plan({area,patch}){
    // The narrow front walk follows the inside of the bend. It tapers
    // against the vent end where the survey leaves under a metre.
    const stone=surface.stone
    patch([[-6.25,4.022],[-6.25,4.648],[1.98,5.027],[1.98,4.022]],.009,0xaa9c86,stone)
    patch([[1.98,4.022],[1.98,5.027],[9.67,5.642],[9.67,4.022]],.009,0xada08c,stone)
    patch([[-6.122,4.045],[-6.122,4.34],[6.19,4.501],[6.19,4.045]],.015,0x79634d,surface.old)
    for(const x of [-4.62,-2.95,-1.31,.33,1.98,3.62,5.26,6.9,8.54]){
      const a=4.423+.013*x,d=5.024+(x-1.98)*(x<1.98?.046:.08)
      area(x,(a+d)/2,.018,d-a,0,0x796e62,stone,.018)
    }
    area(-6.734,2.427,1.224,4.389,0,0xbdb39e,stone,.013)
    area(7.846,.102,3.619,7.91,0,0xb9ae98,stone,.006)
    // Unmarked apron at the equipment gate. Its north edge cuts back
    // beside East Street instead of spanning the turn.
    patch([[9.627,-1.589],[9.627,5.642],[15.31,10.144],[21.979,8.967]],-.009,0x9d9485,surface.old)
    patch([[9.627,-1.589],[21.979,8.967],[22.31,-.783],[15.468,-1.223]],-.009,0x9d9485,surface.old)
    patch([[9.627,5.642],[9.627,9.741],[12.884,12.185],[15.31,10.144]],-.009,0xa59a87,surface.old)
  }
}
