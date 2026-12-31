import {turn,shift,white,iron,metal,concrete,panel,panes,rail,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {display} from './display.js'
import {parcel} from './survey.js'
import {home,garage,windowBay,hall,gambrel,bay,serviceDoor,sash,door,stoop} from './architecture.js'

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
// The low shop stands downhill of the salon. Its centered door faces
// Bardstown between two long window sills. Leave the drives clear on both sides.
const shopWalls=[-2.476,-.637,10.042,4.266],dumpster=[4.633,.522,2.057,1.132]
const littleShop=parcel('007a',{
  type:'shop',height:3.493,roofColor:0x644f45,outline:shopWalls,
  plan({patch}){
    patch([[-7.574,1.417],[2.812,1.417],[7.199,6.871],[-4.266,9.179]],-.007,0x85817c,surface.old)
    patch([[2.525,-.466],[5.889,-.466],[6.162,2.339],[2.525,2.339]],-.006,0x88837c,surface.old)
  },
  collide(solid){solid(...dumpster)},
  draw(m,b,near){
    const [u,v,w,d]=shopWalls,f=shift(b,u,v),front=d/2
    m.place(f)
    if(!near){
      hall(m,f,0,0,w,d,1.986,1.375,{skin:finish.brick,endSkin:finish.gable,wall:0x9e5f4d,
        roof:0x644f45,cover:finish.shingle})
      for(const x of [-2.694,2.694]){
        m.box(x,.417,front+.052,2.844,1.579,.089,0xc7bdab)
        for(const i of [-1,0,1])
          panel(m,x+i*.929,.458,front+.104,.886,1.481,finish.blinds,i?0xa3a698:0x919787)
        m.box(x,1.242,front+.116,2.829,.049,.041,0xcdc6b9)
        m.box(x,.342,front+.077,2.927,.105,.251,0xbaab93)
      }
      serviceDoor(m,0,front,0xe1d6c5,false,.038,2.031)
      m.place(b)
      m.box(dumpster[0],.056,dumpster[1],dumpster[2],.936,dumpster[3],0x302c2b)
      for(const s of [-1,1])m.box(dumpster[0]+s*.532,.972,dumpster[1],1.049,.093,1.218,0x1e2020)
    }else{
      m.box(0,2.859,front+.048,.204,.179,.145,white)
      m.box(0,2.806,front+.095,.148,.082,.118,0xfce3b8)
      m.box(0,0,front+.335,1.27,.066,.677,0xbfbaae)
      m.box(0,2.063,front+.058,1.236,.099,.141,0xbfada0)
      m.place(b)
      for(const s of [-1,1])m.box(dumpster[0]+s*.768,.549,1.107,.209,.289,.016,0xe1dcd0)
      m.box(dumpster[0],.538,1.106,.633,.328,.018,0xcaccc6)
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
// The house sits across a slope. Keep the front deck high enough to walk
// underneath and bring the pale uphill entrance down to the game's grade.
const barnWalls=[-.89,.7,10.06,11.5]
const posts=[-7.12,-5.53,-2.75,-.97,1.88,5.08]
const hillsideHouse=parcel(9,{
  type:'house',turns:.02628/turn,height:7.752,roofColor:0x8e635b,outline:barnWalls,
  plan({area,patch,walk,park}){
    area(-1.15,9.18,18.69,12.53,0,0x77854a,surface.grass,-.019)
    const gravel=p=>patch(p,-.011,0xb9b1a0,surface.gravel)
    gravel([[-13.87,15.563],[5.42,14.907],[5.51,18.075],[-13.73,19.245]])
    gravel([[-13.95,8.43],[-9.18,8.43],[-9.15,15.403],[-13.87,15.563]])
    gravel([[5.42,14.907],[6.66,15.492],[6.89,17.351],[5.51,18.075]])
    park(-11.24,11.423,.04)
    // A narrow band of lawn separates the walk from the gravel lane.
    const path=p=>patch(p,.016,0xc2baac,surface.stone)
    const l=[-4.823,8.715],r=[-3.877,8.899]
    path([[-4.734,6.453],[-3.743,6.453],r,l])
    path([l,r,[-6.099,14.67],[-6.992,14.324]])
    walk(-2.647,-5.84,2.431,1.61)
  },
  collide(solid,post){
    for(const x of posts)post(x,8.828,.113)
    for(const x of [-7.12,5.08])post(x,6.59,.113)
    solid(-2.647,-5.326,2.152,.521)
  },
  draw(m,b,near){
    const [x,z,w,d]=barnWalls,wood=0x89715c,cap=0xb29b81,back=0xc2c7cc
    const deck=2.354
    if(!near){
      m.place(shift(b,x,z))
      m.box(0,-.045,0,w,2.278,d,back,finish.siding)
      gambrel(m,w,d,2.233,5.421,0x8e635b,0x4d3931,0x5a4139,metal,
        {shoulder:.303,knee:.816,overhang:.35,rear:back,rearSkin:finish.siding})
      m.place(b)
      // Two pairs of glazed doors look onto the deck below a twin window.
      for(const u of [-2.121,.17])panes(m,u,deck+.024,6.526,1.86,2.154,2,0xaca99e)
      windowBay(m,-.89,6.451,1.386,5.105,1.374,2)
      for(const u of [x-w/4,x+w/4])panel(m,u,-.044,6.47,w/2,2.22,metal,0x4c4035)
      serviceDoor(m,-4.238,6.47,0x81705f,true,.025,2.061)
      m.box(-1.02,deck-.178,7.711,12.481,.178,2.513,wood,72,72,true)
      for(const u of posts)m.box(u,-.032,8.828,.167,deck-.146,.167,wood)
      for(const u of [-7.12,5.08])m.box(u,-.032,6.59,.167,deck-.146,.167,wood)
      m.box(-1.02,deck+.936,8.828,12.412,.084,.134,cap)
      m.place(shift(b,0,0,Math.PI))
      panes(m,2.647,.271,5.12,1.816,2.084,2,white)
      m.box(2.647,.005,5.326,2.152,.259,.521,0xb8b2a5,concrete,concrete)
      windowBay(m,-1.426,5.052,1.068,1.173,1.003)
      windowBay(m,.97,5.052,.827,5.407,1.036)
    }else{
      m.place(b)
      m.box(-3.397,1.677,6.555,.157,.286,.102,iron)
      panel(m,-3.397,1.716,6.612,.124,.176,0,0xf8e8bd)
      for(let i=0;i<=60;i++)m.box(-7.12+i*12.2/60,deck,8.828,i%10?.034:.087,.936,.052,wood)
      m.box(-1.02,deck+.103,8.828,12.278,.064,.077,wood)
      for(const u of [-7.12,5.08]){
        m.place(shift(b,u,7.71,turn))
        rail(m,0,deck,0,2.095,1,wood,.207)
      }
      m.place(b)
      m.box(-.494,7.456,-3.671,.196,.712,.196,0x979796,metal)
      m.box(-.494,8.168,-3.671,.312,.091,.312,iron)
    }
  }
})

export const approach=[...display,hillside,greenShop,allens,bungalow,petSalon,littleShop,oldShed,hillsideHouse]
