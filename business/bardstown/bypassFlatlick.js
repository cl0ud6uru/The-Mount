import {parcel} from './survey.js'
import {serviceDoor,windowBay} from './architecture.js'
import {shift,turn,white,iron,concrete,metal,shedRoof,hip,vent} from '../kit.js'
import {finish} from '../village/finishes.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'

// The yard faces its loading apron. Its last span is a shallower extension
// of the east slope. The bin dividers project well past the roof edge.
const crest=[[-7.76,4.71],[-2.31,6.024],[2.99,4.764],[8.69,4.352]]
const dividers=[[-17.61,9.02],[-12.58,9.39],[-7.44,9.87],[-2.34,10.05],[2.95,9.75],[8.4,10.08]]
const stock=[[-15.09,4.14,2.09,0x58473a],[-10.01,3.72,1.91,0x44372f]]
function stockpile(m,x,z,h,tint){
  const foot=[[-2.24,z],[2.24,z],[2.24,-5.29],[-2.24,-5.29]].map(([u,v])=>[x+u,-.04,v])
  const crown=[[-.67,.42],[.82,.42],[.82,-3.63],[-.67,-3.63]].map(([u,v])=>[x+u,h,v])
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    m.face(foot[i],foot[j],crown[j],crown[i],concrete,tint)
  }
  m.face(...crown,concrete,tint)
}

const materialBays=parcel(243,{
  turns:-1,type:'industrial',height:6.024,roofColor:0xb6babc,open:true,
  plan({patch}){
    patch([[-18.81,12.74],[9.03,12.74],[9.4,-6.18],[-18.21,-6.18]],-.009,0xaba399,surface.stone)
    patch([[-9.96,29.83],[7.84,29.83],[9.03,12.74],[-8.12,12.74]],-.009,0x998e80,surface.gravel)
  },
  collide(solid){
    solid(-4.6,-5.52,26.47,.46)
    for(const [x,end] of dividers)solid(x,(end-5.29)/2,.45,end+5.29)
    for(const [x,z] of stock)solid(x,(z-5.29)/2,4.48,z+5.29)
  },
  draw(m,b,near){
    m.place(b)
    if(near){
      // Galvanized bearing plates and block joints at the exposed noses.
      for(const [x,z] of dividers){
        for(const y of [.56,1.13])m.box(x,y,z-.019,.459,.027,.061,0x736d65)
        if(x> -8)m.box(x,1.72,6.29,.322,.081,.331,0x645f58)
      }
      return
    }
    const wall=0xc0b9ad
    m.box(-4.6,-.05,-5.52,26.47,2.27,.46,wall,concrete)
    for(const [x,end] of dividers)m.box(x,-.05,(end-5.29)/2,.45,1.77,end+5.29,wall,concrete)
    for(const pile of stock)stockpile(m,...pile)
    for(let i=0;i<3;i++){
      const [l,y]=crest[i],[r,Y]=crest[i+1]
      m.place(shift(b,0,0,-turn))
      shedRoof(m,-5.98,6.62,-l,-r,y,Y,metal,[0xc5c8c7,0xb2b6b7,0xbabec0][i],0xdddcd4)
      m.place(b)
      for(const s of [-1,1]){
        const a=s>0?l:r,A=s>0?r:l,c=s>0?y:Y,C=s>0?Y:y,z=-5.52+s*.065
        m.face([a,2.216,z],[A,2.216,z],[A,C-.075,z],[a,c-.075,z],metal,s>0?0xbdbab2:white)
      }
      m.box((l+r)/2,4.013,6.29,r-l,.242,.164,0x71685e)
    }
    for(let i=0;i<4;i++){
      const [x]=dividers[i+2],[,y]=crest[i]
      m.box(x,1.72,6.29,.18,y-(i===0?1.765:1.805),.178,0x786e63)
      if(i===0||i===3)m.box(x,1.72,.404,.121,y-(i===0?1.738:1.782),11.869,white,metal)
    }
  }
})

// The upper landing bridges the two ground-floor entries. Keep its sides
// open at street level and block only the flight of steps between them.
const entry=3.15,landing=4.54,foot=8.19,deck=2.735
function stairs(m,near){
  const {rod}=sculpture(m,0,0)
  const n=15,run=(foot-landing)/n,rise=(deck-.011)/n
  if(!near){
    m.box(0,deck-.163,(entry+landing)/2,6.2,.163,landing-entry,0xb4afa6,0,0,true)
    for(let i=0;i<n;i++)m.box(0,.011+i*rise,foot-(i+.5)*run,1.57,rise,run,0xbfbab1,concrete,0,true)
  }
  for(const s of [-1,1]){
    const x=.774*s
    if(!near){
      for(const h of [.015,1.011]){
        const r=h<.1?.118:.049
        rod([x,h+.011,foot],[x,h+deck,landing],r,r,iron,4)
      }
      m.box(s*1.939,deck+.982,landing,2.33,.056,.065,iron)
    }
    for(let i=near?1:0;i<=n;i+=near?1:5){
      if(near&&i%5===0)continue
      const w=near?.023:.052
      m.box(x,.011+i*rise,foot-i*run,w,1.017,w,iron)
    }
    for(let i=near?1:0;i<(near?12:2);i++){
      const w=near?.023:.048
      if(!near||i!==6)m.box(s*(.774+2.326*(near?i/12:(i+1)/2)),deck,landing,w,.991,w,iron)
    }
  }
}

function apartments(id,width,depth,eave,peak,roofW,roofD,fans,walkEnd){
  const front=depth/2,tint=id===244?0x696764:0x757371
  return parcel(id,{
    turns:2,type:'house',height:peak,roofColor:tint,open:true,
    plan({area,patch}){
      area(0,(entry+walkEnd)/2,5.89,walkEnd-entry,0,0xc2bbae,surface.stone,.011)
      // One continuous walk and subgrade follow the existing angled row.
      if(id===244){
        const l=-18.6,r=37.74
        const p=(x,z)=>[x,z-.05888*x]
        patch([[l,17.79],[r,16.91],p(r,11.01),p(l,11.01)],-.027,0x797775,surface.old)
        patch([p(l,11.01),p(r,11.01),p(r,9.53),p(l,9.53)],.021,0xc7c0b4,surface.stone)
      }
    },
    collide(solid){
      solid(0,(entry-front)/2,width,entry+front)
      for(const s of [-1,1])solid(s*(width/2+3.1)/2,(front+entry)/2,width/2-3.1,front-entry)
      solid(0,(landing+foot)/2,1.69,foot-landing)
    },
    draw(m,b,near){
      m.place(b)
      stairs(m,near)
      if(near){
        for(const s of [-1,1]){
          for(const x of [3.173,width/2-.066])m.box(s*x,.019,front+.037,.119,eave-.189,.095,white)
          m.box(s*2.682,2.105,entry+.084,.155,.236,.126,0xf3e4bc)
        }
        return
      }
      hip(m,0,0,roofW,roofD,eave,peak-eave,tint,finish.hip,white,finish.hipEnd)
      for(const x of fans)for(const s of [-1,1]){
        const u=x+s*.426,z=-2.23
        const slope=Math.max(-z,Math.abs(u)-(roofW-roofD)/2)
        vent(m,u,peak-(peak-eave)*slope/(roofD/2)-.226,z,.637,.631,.745)
      }
      for(const [y,h] of [[-.044,deck+.044],[deck,eave-.176-deck]]){
        const wall=0xe5e0d3
        m.box(0,y,(entry-front)/2,width,h,entry+front,wall,finish.siding)
        for(const s of [-1,1]){
          m.box(s*(width/2+3.1)/2,y,(front+entry)/2,width/2-3.1,h,front-entry,wall,finish.siding)
          serviceDoor(m,s*1.94,entry,0xb6ac9c,false,y<0?.044:deck+.01,2.141)
          for(const x of [5.23,width/2-1.908])windowBay(m,s*x,front,1.766,y+.612,1.291,2)
        }
      }
      m.place(shift(b,0,0,Math.PI))
      for(const y of [.628,deck+.577])for(const s of [-1,1])
        for(const x of [2.16,6.12,width/2-2.04])windowBay(m,s*x,front,1.56,y,1.264,2)
    }
  })
}

export const bypassFlatlick=[
  materialBays,
  apartments(244,24.34,10.86,5.43,8.115,25.05,11.66,[-7.1,.99,8.21],10.41),
  apartments(258,24.77,11.07,5.49,8.2,25.32,11.85,[-6.88,1.72,7.48],8.58)
]
