import {white,turn,shift,rectangle,metal,iron,panel,rail,gable} from '../kit.js'
import {finish} from '../village/finishes.js'
import {home,garage,hall,sash,door,stoop} from './architecture.js'
import {parcel} from './survey.js'

// The backs of the Tiffany and Federick Court houses face the road.
// Reference the drives to their own cul-de-sacs, even at the rear fences.
const brick={skin:'brick',wall:'#a76651',roof:'#85807a',trim:'#f0ede5'}
const fenceColor=0x786354
function deck(x,z,w,d,h,cover=false){
  return {
    collide(solid){solid(x,z-d/2,w,d)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(x,h-.142,z-d/2,w,.142,d,0x986746,72,72,true)
        for(const s of [-1,1])for(const t of [.09,d-.09])
          m.box(x+s*(w/2-.07),0,z-t,.133,cover?2.62:h+.84,.135,cover?white:fenceColor)
        if(cover)m.box(x,2.61,z-d/2,w+.32,.136,d+.31,white,0,metal,true)
      }else{
        rail(m,x,h,z-d+.065,w-.15,.852,0x926344,.219)
        m.place(shift(b,x-w/2+.064,z-d/2,turn))
        rail(m,0,h,0,d-.08,.853,0x926344,.198)
        m.place(b)
        const n=Math.ceil(h/.18)
        for(let i=1;i<n;i++)m.box(x+w/2+.143*i,.003,z-.747,.286*i,(n-i)*h/n,1.18,0x8c6545)
      }
    }
  }
}
const backLot=garage(25,{
  wall:0x9e8363,roof:0x554d47,eave:2.71,rise:1.73,
  bays:[[0,4.33,2.32,0x885d43]],
  extra(m,b,near){
    if(!near){
      m.place(shift(b,0,0,turn))
      gable(m,0,2.28,8.41,3.36,2.705,1.73,0x9c5044,0x765441,0x715b44,metal,metal)
    }
  }
})
const tiffany=home(26,{
  ...brick,roof:'#858482',
  blocks:[[0,0,14.5,9.98,2.69,2.22,'hip']],
  gables:[[1.21,5.03,5.03,4.43,2.695,1.437,'siding','#eadecd']],
  windows:[sash(-5.22,4.99,1.56,1.33,.88,2),sash(-2.58,4.99),sash(2.37,4.99,1.59,1.36,.87,2),
    sash(5.31,4.99),sash(-3.81,-4.99,1.62,1.31,.89,2,'blind',2),sash(3.72,-4.99,.89,1.13,1.05,1,'plain',2)],
  doors:[door(.184,4.99,.21),door(1.21,-4.99,.317,'glass',1.08,2.06,2)],
  porches:[stoop(.61,4.99,4.13,1.25,.21,2.59,1.226,'gable',2)],
  drive:[[-9.37,-4.91,3.71],[-9.23,7.22,3.55],[-6.42,16.04,3.36],[-3.81,26.65,3.39]],
  walk:[[-9.31,6.85],[.184,6.85],[.184,6.24]],
  shrubs:[[-3.85,5.74,.657,.762],[5.18,5.76,.701,.82]]
})
const clarksBrick=home(27,{
  ...brick,metal:true,roof:'#45715d',wall:'#a1624b',
  blocks:[[0,0,11.19,9.85,4.19,1.84,'side','brick','#a1624b','siding','#ebdfca']],
  windows:[sash(-3.68,4.925,1.79,1.47,1.18,2,'shutters'),sash(3.38,4.925,1.64,1.47,1.18,2,'shutters')],
  doors:[door(.14,4.925,.61)],porches:[stoop(.14,4.925,3.72,1.68,.61,3.01,.57,'shed',2,'rail')],
  shrubs:[[-4.26,6.27,1.04,1.38],[4.24,6.51,1.19,1.57]]
})
const clarksPale=home(28,{
  wall:'#ded9cb',metal:true,roof:'#ecebe4',trim:'#e3e1d7',
  blocks:[[0,0,9.49,12.93,2.92,2.67,'gable']],
  windows:[sash(-2.83,6.465,1.59,1.38,.91,2),sash(2.91,6.465),sash(0,6.465,.83,.923,3.386)],
  doors:[door(.23,6.465,.17)],porches:[stoop(.23,6.465,3.01,1.57,.17,2.61,.373)],
  drive:[[-6.4,-.76,3.4],[-6.43,6.9,3.01],[-3.43,14.5,3.54]],paving:'gravel'
})

const bend=home(29,{
  ...brick,turns:-1,wall:'#ac6950',roof:'#797572',
  blocks:[[0,0,14.79,9.73,2.91,2.07,'hip']],
  gables:[[-.78,4.89,5.31,4.62,2.92,1.31,'siding','#eee5d4']],
  windows:[sash(-5.08,4.865,1.71,1.41,.89,2),sash(1.12,4.865),sash(4.42,4.865,1.79,1.36,.86,2),
    sash(-4.82,-4.865,.86,1.25,.93,1,'plain',2),sash(4.93,-4.865,1.05,1.18,1.03,1,'blind',2)],
  doors:[door(-1.556,4.865,.166),door(.195,-4.865,.218,'glass',1.08,2.11,2)],
  porches:[stoop(-.77,4.865,5.12,1.12,.17,2.88,1.31,'gable',2)],
  drive:[[-9.38,-4.35,3.66],[-9.37,9.84,3.93],[-8.81,22.96,4.32]],
  walk:[[-9.37,6.69],[-1.54,6.69],[-1.54,5.95]],
  shrubs:[[-4.98,5.83,.71,.94],[2.59,5.61,.691,.8],[4.99,5.7,.726,.867]]
})
const deckHouse=home(30,{
  ...brick,wall:'#9b634e',roof:'#88817a',
  blocks:[[0,0,14.12,8.88,2.98,1.93,'side']],
  gables:[[-2,4.45,6.04,4.43,3.014,1.54,'brick','#ae7962']],
  doors:[door(-1.34,4.44,.31),door(-2.78,-4.44,.89,'glass',1.04,2.02,2)],
  windows:[sash(-4.28,4.44),sash(1.97,4.44),sash(5.12,4.44),sash(-5.22,-4.44,1.09,1.37,.91,1,'plain',2),
    sash(1.44,-4.44,.88,.982,1.31,1,'plain',2),sash(5.14,-4.44,1.07,1.38,.914,1,'blind',2)],
  porches:[stoop(-1.34,4.44,1.8,.84,.31,2.59,0,'none',0)],
  drive:[[9.19,-5.44,3.35],[9.19,11.26,3.19],[8.98,25.84,3.46]],
  walk:[[9.03,6.38],[-1.34,6.38],[-1.34,5.28]],extra:deck(-2.54,-4.44,4.26,2.75,.886)
})
const rearFence=home(31,{
  ...brick,wall:'#955745',roof:'#737273',
  blocks:[[0,0,12.96,10.46,3.04,2.34,'side']],
  gables:[[2.79,5.263,6.32,5.25,3.04,1.64,'brick','#945744']],
  doors:[door(1.352,5.23,.23),door(2.14,-5.23,.236,'plain',1.07,2.1,2)],
  windows:[sash(-4.98,5.23),sash(-1.95,5.23,1.6,1.37,.97,2),sash(4.51,5.23),
    sash(4.86,-5.23,.964,1.35,.941,1,'blind',2),sash(-4.08,-5.23,1.68,1.27,.97,2,'plain',2)],
  porches:[stoop(1.35,5.23,2.12,.92,.23,2.71,0,'none',0)],
  drive:[[8.42,-5.48,3.11],[8.51,10.23,3.15],[6.24,17.72,3.1],[5.77,24.24,3.1]],
  walk:[[8.39,6.97],[1.35,6.97],[1.35,6.11]],
  extra:{
    collide(solid){solid(1.19,-11.62,15.86,.101)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(let i=0;i<=6;i++)m.box(-6.74+2.64*i,.01,-11.62,.063,1.14,.064,iron)
        m.box(1.19,1.101,-11.62,15.86,.053,.053,iron)
      }else for(let j=1;j<5;j++)m.box(1.19,j*.202,-11.62,15.86,.018,.02,0x888886)
    }
  }
})
const porchHouse=home(32,{
  ...brick,wall:'#9d654b',roof:'#72594d',trim:'#eadfd0',
  blocks:[[0,-1.64,12.5,10.78,2.64,2.42,'side']],
  gables:[[-3.6,3.781,5.14,5.13,2.681,1.395,'brick','#a27359'],[3.42,3.767,5.22,5.27,2.66,1.61,'brick','#a26a50']],
  windows:[sash(-4.24,3.75,1.62,1.38,.814,2),sash(.36,3.75),sash(3.63,3.75,1.85,1.316,.892,2,'shutters')],
  doors:[door(-1.75,3.75,.213)],
  porches:[stoop(-2.69,3.75,7.12,3.24,.214,2.442,.407,'shed',4,'rail')],
  drive:[[-8.93,-4.06,3.44],[-7.17,-14.7,3.14],[-2.15,-23.96,3.05]],paving:'asphalt',
  shrubs:[[-2.58,9.53,1.51,2.26],[.36,9.31,1.532,2.24],[5.21,8.73,1.18,1.78]]
})
// Roll-formed steel. A shallow arc of six panels bridges the open bay.
const redCarport=parcel(33,{
  turns:2,type:'roof',open:true,height:3.56,roofColor:0xaf4031,
  collide(solid,post){
    for(const s of [-1,1])for(const z of [-3.74,-1.24,1.24,3.74])post(s*2.82,z,.069)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      const at=(i,z,t=0)=>[i*.99,3.525-.57*(i/3)**2+t,z]
      for(let j=-3;j<3;j++){
        m.face(at(j,3.96),at(j+1,3.96),at(j+1,-3.96),at(j,-3.96),metal,0xa94233)
        m.face(at(j,-3.96),at(j+1,-3.96),at(j+1,3.96),at(j,3.96),0,0x6e3d36)
        m.face(at(j,3.96,-.151),at(j+1,3.96,-.151),at(j+1,3.96),at(j,3.96),0,0xe7e3d9)
      }
      for(const s of [-1,1]){
        m.box(s*2.84,2.396,0,.104,.546,7.79,0xaa4136,metal)
        for(const z of [-3.74,-1.24,1.24,3.74])m.box(s*2.82,0,z,.092,3.018,.095,0xbfb9ac)
      }
    }else for(const s of [-1,1])m.box(s*2.82,.035,0,.149,.083,7.88,white)
  }
})

// Both garden buildings sit askew to their houses. The small red shed
// faces into the back yard, separate from the larger roadside 036a.
function withShed(site,part,red=false){
  const [x,z,w,d,a]=part,frame=shift(site,0,0,site.rotation)
  const outlines=[...site.revision.outlines,rectangle(frame,...part)]
  return {...site,revision:{...site.revision,outlines},
    collide(solid,post){site.collide(solid,post);solid(...part)},
    draw(m,b,near){
      site.draw(m,b,near)
      if(near)return
      const f=shift(b,x,z,a),front=d/2
      if(red){
        hall(m,f,0,0,w,d,1.92,.91,{shape:'gambrel',wall:0xa84739,roof:0x676663})
        for(const s of [-1,1])panel(m,s*.408,.132,front+.028,.809,1.751,metal,0x93382e)
        for(const u of [-.834,0,.834])m.box(u,.105,front+.046,.106,1.86,.075,white)
        for(const y of [.1,1.903])m.box(0,y,front+.048,1.78,.104,.078,white)
      }else{
        hall(m,f,0,0,w,d,2.21,.984,{wall:0xc5c8ca,roof:0x858589,skin:finish.siding,cover:finish.shingle})
        m.box(0,.088,front+.035,2.39,2.021,.088,white)
        panel(m,0,.111,front+.084,2.204,1.896,finish.siding,0xb5b9bd)
      }
      m.place(b)
    }
  }
}
const metalRoof=withShed(home(35,{
  ...brick,turns:2,wall:'#a45949',roof:'#c8c6bd',metal:true,
  blocks:[[0,1.14,12.88,10.85,2.73,2.52,'side'],[3.7,-4.68,5.48,3.77,2.56,1.39,'gable']],
  gables:[[-3.21,6.58,6.25,5.79,2.728,1.642,'siding','#fbf6ed']],
  doors:[door(-1.34,6.565,.249),door(-3.21,-4.286,.32,'glass',1.06,2.08,2)],
  windows:[sash(-4.14,6.565,1.63,1.291,.91,2),sash(1.37,6.565),sash(4.64,6.565),
    sash(3.71,-6.565,1.75,1.34,.872,2,'plain',2)],
  porches:[stoop(-1.34,6.565,2.13,1.1,.25,2.54,0,'none',0)],
  drive:[[8.31,1.58,3.36],[8.02,9.1,3.17],[3.02,17.32,3.64],[.31,22.27,3.59]],
  extra:deck(-3.1,-4.285,5.06,3.85,.32,true)
}),[9.22,-9.84,3.9,4.3,-.334])
const courtHouse=withShed(home(36,{
  ...brick,wall:'#9d604c',roof:'#676667',
  blocks:[[0,0,12.92,11.15,3.16,2.25,'side']],
  gables:[[2.61,5.62,6.26,5.61,3.18,1.301,'brick','#9a6454']],
  doors:[door(.54,5.575,.37),door(1.13,-5.575,.58,'plain',1.11,2.11,2)],
  windows:[sash(-4.445,5.575),sash(-2.02,5.575),sash(3.89,5.575,1.82,1.37,.96,2),
    sash(-4.53,-5.575,.89,1.33,1.09,1,'plain',2),sash(3.97,-5.575,1.21,1.44,.92,1,'blind',2)],
  porches:[stoop(.54,5.575,2.91,1.32,.372,2.69,.73,'gable',2)],
  drive:[[8.34,-8,3.42],[8.3,6.26,3.37],[6.98,15.68,3.22],[1.74,22.09,3.41]],paving:'gravel',
  extra:deck(1.35,-5.575,4.66,3.44,.58,true)
}),[-12.611,-6.386,3.35,2.36,-3.042],true)
const gambrel=garage('036a',{
  type:'shed',shape:'gambrel',wall:0xb24033,roof:0x706966,trim:0xe9d6ba,eave:2.01,rise:1.063,
  extra(m,b,near){
    if(!near){
      for(const s of [-1,1])panel(m,.418*s,.17,2.621,.831,1.738,metal,0x9d382b)
      for(const u of [-.875,0,.875])m.box(u,.132,2.653,.063,1.917,.067,white)
      m.box(0,1.984,2.659,1.82,.092,.068,white)
    }
  }
})
const yard=garage(37,{
  type:'shed',turns:2,shape:'side',eave:2.34,rise:1.34,trim:white,wall:0xdbd3c2,roof:0xb4b2ab,
  bays:[[0,4.56,2.176,0xdedbcf]]
})

export const clarks=[backLot,tiffany,clarksBrick,clarksPale,bend,deckHouse,rearFence,porchHouse,redCarport,metalRoof,courtHouse,gambrel,yard]
