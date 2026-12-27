import {turn,shift,white,iron,metal,concrete,panel,panes,rail,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {display} from './display.js'
import {parcel} from './survey.js'
import {home,garage,windowBay,hall,bay,serviceDoor,sash,door,stoop} from './architecture.js'

const hillside=garage(2,{
  type:'industrial',eave:6.07,rise:1.43,wall:0x797a77,roof:0x505258,trim:0xaaa9a3,
  collide(solid){solid(0,-9.04,4.17,2.33)},
  plan({area}){area(9.123,0,8.71,16.13,0,0xb9b6aa,surface.stone)},
  extra(m,b,near){
    if(near)return
    m.box(0,-.04,-9.04,4.17,2.9,2.33,0x545b56,metal)
    shedRoof(m,-2.26,2.26,-7.72,-10.51,3.46,2.84,metal,0x3e796b,iron)
    // The apron and loading door are on the long north elevation.
    m.place(shift(b,4.885,0,turn))
    bay(m,.11,0,3.78,4.06,0x81888a)
    serviceDoor(m,-6.335,0,0x85837a)
    m.box(2.961,.12,.439,1.022,1.092,.826,0xa5aba8,5)
    for(const x of [-3.98,3.85])panel(m,x,4.48,.033,.468,.317,5)
    m.place(shift(b,0,0,-turn))
    for(const x of [-3.98,3.85])panel(m,x,4.48,4.919,.468,.317,5)
  }
})
// The spring roof lies east of the old rectangle. There is a high door
// at each end, with a narrow paved return facing the display yard.
const greenShop=garage(4,{
  turns:-1,type:'industrial',outline:[4.38,-.44,11.23,24.91],
  eave:4.72,rise:1.42,roof:0x626c63,wall:0x7c8072,trim:0x3f5146,end:0xd7c9ad,
  bays:[[4.38,5.83,4.34,0x809483,5]],entry:[8.84,0xcfc3a7],
  plan({area,patch}){
    const slab=p=>patch(p,-.011,0xc1bdb0,surface.stone)
    area(12.34,-.44,4.82,24.91,0,0xbdb8ad,surface.stone)
    slab([[-1.34,12.015],[14.75,12.015],[11.71,19.25],[.68,19.25]])
    slab([[.68,19.25],[11.71,19.25],[5.67,24.41],[.42,24.41]])
    slab([[-1.34,-12.895],[-1.34,-21.36],[13.54,-18.31],[14.75,-12.895]])
    slab([[-1.34,-21.36],[1.98,-26.52],[7.93,-24.31],[13.54,-18.31]])
  },
  extra(m,b,near){
    m.place(shift(b,4.38,-.44,Math.PI))
    if(!near){
      bay(m,0,12.455,5.83,4.34,0x809483,5)
      for(const a of [0,Math.PI]){
        m.place(shift(b,4.38,-.44,a))
        panel(m,0,.14,12.481,11.13,4.58,metal,0xd7c9ad)
      }
    }else{
      m.box(0,4.541,12.572,.341,.123,.256,iron)
      m.box(0,4.516,12.588,.301,.036,.217,white,0,0,true)
      m.box(0,.012,12.739,5.915,.048,.542,0xb5afa0,concrete,concrete)
    }
    m.place(shift(b,4.38,-.44,turn))
    if(!near){
      windowBay(m,-10.87,5.615,1.13,.837,1.5)
      panel(m,0,4.596,5.65,24.91,.126,0,0x4e594e)
    }else{
      m.box(0,.09,5.656,.113,4.52,.143,0x43534d)
      m.box(-9.26,1.027,5.691,.322,.511,.166,0xaaa7a1)
      m.box(-9.26,.11,5.741,.056,.921,.057,0x7d837d)
    }
  }
})
const allens=parcel(5,{
  type:'shop',name:'Allen’s Body & Paint',height:6.87,roofColor:0x595859,
  collide(solid){solid(-.35,-7.69,4.96,2.15)},
  plan({area,row,patch}){
    area(-1.04,11.97,31,10.95,0,0xc0b9a8,surface.stone)
    area(-20.08,.42,11.65,18.32,0,0xb6b3aa,surface.stone,-.01)
    area(-14.31,-10.84,19.86,7.22,0,0xa7a297,surface.gravel)
    area(20.76,.41,12.86,18.53,0,0xb9b4a7,surface.gravel,-.013)
    patch([[-25.83,9.53],[-14.31,9.53],[-13.41,25.85],[-25.79,27.12]],-.014,0xcac4b7,surface.stone)
    row(-6.08,10.33,3,0,[0,1])
    row(-20.15,-5.09,3,turn,[0,2])
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,28.74,13.23,4.17,2.59,{shape:'side',wall:0xf5f4ee,roof:0x595859,cover:finish.shingle})
      m.sign(-5.14,3.45,6.766,12.06,1.04,
        {text:'ALLEN’S BODY & PAINT',ink:'#22375e',font:'900 1em Arial Narrow, Arial'})
      panes(m,-12.97,1.13,6.679,1.88,2.43,2,iron,2)
      windowBay(m,-11.27,6.62,1.16,.91,1.08,2)
      serviceDoor(m,-1.19,6.62,0x414344,true)
      for(const x of [2.91,7.49,12.07])bay(m,x,6.62,3.88,2.59,white,0,0xd8d5ca)
      // White lean-to on the field side and a separate door into the rear yard.
      m.box(-.35,-.02,-7.69,4.96,2.35,2.15,0xd2d3ce,metal)
      shedRoof(m,-2.94,2.24,-6.56,-8.88,2.86,2.32,metal,white,0xd2d3ce)
      for(const s of [-1,1]){
        const x=-.35+s*2.48
        m.face([x,2.32,-7.69+s*1.08],[x,2.32,-7.69-s*1.08],[x,2.83,-6.61],null,metal,0xd2d3ce)
      }
      m.place(shift(b,0,0,turn))
      bay(m,2.69,14.37,4.94,3.66,0xbdbec0)
      panel(m,0,5.08,14.414,.59,.696,5)
      m.place(shift(b,0,0,-turn))
      bay(m,-.45,14.37,5.62,3.82,white,0,0xcac7bc)
      serviceDoor(m,4.34,14.37,0x313836,true)
      windowBay(m,2.8,14.37,.56,1.28,.83)
      panel(m,0,5.08,14.414,.59,.696,5)
    }else{
      for(let j=0;j<6;j++)m.box(-13.26+1.42*j,6.407,.87,.37,.202,.38,iron)
      for(const x of [-13.52,1.36,5.2,9.78]){
        m.box(x,3.84,6.737,.266,.127,.214,iron)
        m.box(x,3.79,6.751,.234,.056,.184,0xffefd0,0,0,true)
      }
      m.box(0,4.124,6.711,28.88,.132,.229,white)
      for(const x of [-14.15,14.15])m.box(x,.102,6.728,.141,4.035,.184,white)
    }
  }
})
const bungalow=home(6,{
  skin:'siding',wall:'#c5a87a',roof:'#686664',trim:'#f1efea',door:'#f1eded',
  blocks:[[2.77,-.89,17,13.4,3.24,1.39,'hip'],[-8.47,1.83,5.62,11.46,3.14,1.29,'hip'],
    [-.6,6.61,10.22,1.96,2.94,.52,'hip','siding','#f3f0eb']],
  windows:[sash(-9.78,7.56),sash(-7.37,7.56),sash(-3.79,7.59,2.16,1.57,.94,2),
    sash(-1.51,7.59,2.09,1.57,.94,2),sash(2.87,7.59,2.39,1.57,.94,2),
    sash(6.16,5.81),sash(9.21,5.81),sash(11.27,-5.35,1.34,1.16,.87,2,'plain',1)],
  doors:[door(.64,7.59,.42,'glass')],
  porches:[stoop(.64,7.59,2.17,.77,.42,2.75,0,'none',0)],
  walk:[[.64,8.38],[.64,10.24]],shrubs:[[-5.85,8.19,.65,1.25],[4.78,7.22,.68,.87]],
  gables:[[11.27,.94,9.49,6.34,3.24,1.16,'siding','#c5a87a',1]],
  extra:{
    plan({patch}){
      patch([[11.24,-3.62],[18.31,-3.62],[18.31,7.21],[11.24,5.63]],-.013,0xc0b9ae,surface.gravel)
      patch([[13.75,6.43],[18.31,7.21],[16.08,13.74],[12.42,11.43]],-.012,0x888685,surface.old)
    },
    collide(solid){
      solid(-7.57,9.32,13.09,.24)
      solid(7.62,8.63,10.18,.24)
    },
    draw(m,b,near){
      if(near)return
      m.place(b)
      m.box(-7.57,0,9.32,13.09,.48,.24,0xd3cdc2,concrete)
      m.box(7.62,0,8.63,10.18,.48,.24,0xd3cdc2,concrete)
      m.place(shift(b,0,0,turn))
      for(const x of [-2.66,.48])bay(m,x,11.27,2.78,2.37,white,0,0xbcb4aa)
    }
  }
})
// The salon sign is on the north gable above the paired upper windows.
// The brick building down by Bardstown has a separate roof and entrance.
const salonHall=[0,0,19.02,10.01],runShed=[-3.57,-6.68,6.05,2.95]
const petSalon=parcel(7,{
  type:'shop',name:'Miss Lili’s Pet Salon',height:6.87,roofColor:0x626264,
  open:true,footprints:[salonHall,runShed,[-3.57,-9.75,6.05,3.19]],
  collide(solid){
    solid(...salonHall)
    solid(-3.57,-8.275,6.05,6.14)
    solid(.93,-11.315,3.03,.08)
    solid(2.42,-9.73,.08,3.19)
    solid(.93,-8.155,3.03,.08)
  },
  plan({area,patch}){
    const gravel=p=>patch(p,-.014,0xaba594,surface.gravel)
    patch([[9.48,-5.12],[18.97,-5.12],[19.29,2.71],[9.48,6.48]],-.013,0x838182,surface.old)
    patch([[9.48,6.48],[19.29,2.71],[13.89,9.09],[10.17,10.06]],-.012,0x838182,surface.old)
    area(-2.1,-9.79,9.62,3.62,0,0xaaa59c,surface.stone)
    gravel([[-15.36,-14.26],[-10.78,-14.26],[-10.27,12.66],[-13.41,12.28]])
    gravel([[-13.41,12.28],[-10.27,12.66],[-4.38,19.73],[-7.36,22.28]])
    gravel([[-15.36,-14.26],[-13.82,-20.01],[8.36,-19.54],[8.36,-14.26]])
    gravel([[-10.78,-14.26],[8.36,-14.26],[8.36,-11.35],[-10.725,-11.35]])
    gravel([[-10.725,-11.35],[-9.42,-11.35],[-9.42,.19],[-10.506,.19]])
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,...salonHall,5.43,1.44,{shape:'side',skin:finish.siding,cover:finish.shingle,
        wall:0xc6bcb2,roof:0x626264})
      for(const x of [-6.66,-.87,6.84])windowBay(m,x,5.005,.89,1.04,.89)
      for(const x of [-6.66,3.73])windowBay(m,x,5.005,.87,4.12,.76)
      m.place(shift(b,0,0,Math.PI))
      for(const x of [-8.41,-2.33])windowBay(m,x,5.005,.79,.89,.9)
      windowBay(m,-2.33,5.005,.86,4.12,.76)
      m.place(shift(b,0,0,-turn))
      bay(m,-3.02,9.51,2.52,2.38,white,0,0xd1c9bc)
      for(const y of [1.23,4.11])windowBay(m,.69,9.51,.84,y,.81)
      m.place(shift(b,0,0,turn))
      m.sign(0,5.71,9.559,5.75,.559,
        {text:'MISS LILI’S PET SALON',ink:'#292e38',font:'bold 1em Georgia'})
      windowBay(m,0,9.51,1.76,4.11,.83,2)
      windowBay(m,1.49,9.51,2.53,1.09,1.27,3)
      panes(m,-2.43,.39,9.579,2.09,2.21,2,white)
      m.box(-2.43,.392,9.644,2.06,.537,.055,white)
      m.box(-1.01,.005,10.35,7.73,.38,1.68,0xaaa194,concrete,concrete)
      m.box(-2.43,.009,11.34,2.04,.181,.32,0xbdb5aa,concrete,concrete)
    }else{
      for(const x of [-3.74,4.66])m.box(x,6.78,.19,.23,.34,.24,iron)
      m.place(shift(b,0,0,turn))
      for(const x of [-2.56,-2.3])m.box(x,1.28,9.698,.052,.22,.083,iron)
      m.box(-2.43,.386,10.07,1.88,.024,.824,iron)
    }
    // The green covers stop short of the third, uncovered run.
    m.place(b)
    if(!near){
      hall(m,b,...runShed,2.04,.49,{shape:'side',wall:0xaba396,roof:0x47484b})
      for(const x of [-5.08,-2.06])shedRoof(m,x-1.465,x+1.465,-8.11,-11.37,2.09,1.96,metal,0x497462,iron)
      for(const x of [-6.55,-3.57,-.59,2.42])for(const z of [-8.155,-11.315])
        m.box(x,.014,z,.071,1.962,.071,iron)
      for(const y of [.17,1.87])m.box(-2.065,y,-11.315,9.035,.061,.068,iron)
    }else{
      m.place(shift(b,-3.57,-6.68,turn))
      panes(m,0,.083,3.069,1.66,1.796,2,iron)
      m.place(b)
      for(const x of [-6.55,-3.57,-.59,2.42])for(const y of [.17,1.87])m.box(x,y,-9.735,.068,.061,3.16,iron)
      m.place(shift(b,0,0,Math.PI))
      for(let i=1;i<36;i++)if(i%12)panel(m,6.55-i*.249,.19,11.355,.024,1.68,0,iron)
    }
  }
})
const littleShop=parcel('007a',{
  type:'shop',height:3.83,roofColor:0x674f43,
  plan({area}){area(-.32,5.31,12.77,6.22,0,0x777472)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,10.4,4.7,2.41,1.45,{skin:finish.brick,endSkin:finish.gable,wall:0x9c5743,roof:0x674f43,cover:finish.shingle})
      for(const x of [-2.899,2.899]){
        panes(m,x,.542,2.415,3.25,1.457,3,white,2,finish.blinds)
        m.box(x,.477,2.424,3.44,.132,.277,0xc6bcaa)
      }
      serviceDoor(m,0,2.35,white)
    }else{
      m.box(0,2.554,2.413,.19,.176,.145,white)
      m.box(0,2.489,2.451,.148,.082,.118,0xfce3b8)
      m.box(0,0,2.685,1.27,.065,.677,0xbfbaae)
    }
  }
})
const oldShed=garage(8,{
  turns:2,eave:2.29,rise:1.1,wall:0x796656,trim:0x61463a,roof:0xb7aaa1,
  bays:[[0,6.31,2.17,null]],extra(m,b,near){
    if(near)return
    for(const s of [-1,1])for(const [a,c] of [[-4.2,-3.4],[-2.63,-2.23],[.54,1.73],[3.58,4.83]]){
      const x=s*4.63,u=s*a,v=s*c
      m.face([x,2.432,v],[x,2.432,u],[0,3.532,u],[0,3.532,v],metal,0x924933)
    }
  }
})
const hillsideHouse=parcel(9,{
  type:'house',height:8.08,roofColor:0x894e40,
  collide(solid){solid(0,7.41,10.81,2.81)},
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,9.94,12.01,3.39,4.57,{shape:'gambrel',wall:0x4b342a,roof:0x915449,trim:0x3d332b})
      windowBay(m,0,6.01,1.62,4.15,1.26,2)
      for(const x of [-3.14,3.14])windowBay(m,x,6.01,1.49,1.11,1.5,2)
      serviceDoor(m,.01,6.01,0x6d4c30,true,.71)
      m.box(0,.52,7.41,10.81,.19,2.81,0x835f44)
      for(const x of [-5.21,-2.88,0,2.88,5.21])m.box(x,0,8.71,.137,1.63,.137,0x775136)
      m.box(0,1.603,8.71,10.8,.085,.115,0x856043)
    }else{
      rail(m,0,.71,8.71,10.51,.92,0x795638,.219)
      for(let i=0;i<4;i++)m.box(5.55+i*.291,.01,7.29,.291,.628-.156*i,1.34,0x8f694a)
    }
  }
})

export const approach=[...display,hillside,greenShop,allens,bungalow,petSalon,littleShop,oldShed,hillsideHouse]
