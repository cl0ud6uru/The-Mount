import {turn,white,shift,hip,metal,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {yard} from './yards.js'

// Two slopes on the small white shed, one shallow slope of weathered
// sheet metal on the adjoining open shelter beside the tree line.
const garden=yard({
  sheds:[[-.631,-2.37,3.867,4.161,1.919,1.211,turn,
    {shape:'gambrel',wall:0xe5e4df,roof:0xc6ccca,bays:[[.078,2.291,1.743,0xdadad5]]}]],
  lawns:[[-.94,-.268,11.493,28.629]],
  fences:[[9.267,-5.197,24.969,1.242,.144,0x827a6a]],
  plan({tree}){
    tree(-4.871,-6.494,7.724,0,.937)
    tree(-4.663,2.259,8.206,0,.912)
    tree(-3.815,8.467,6.948,0,.797)
  }
})
const verge=parcel(349,{
  type:'shed',turns:.106/turn,height:3.13,roofColor:0xc6ccca,open:true,
  ...garden,
  collide(solid,post){
    garden.collide(solid,post)
    for(const x of [-2.536,1.038])for(const z of [1.869,4.057])post(x,z,.064)
  },
  draw(m,b,near){
    garden.draw(m,b,near)
    if(near)return
    m.place(b)
    const y=z=>2.264-(z+.692)*.091
    for(const x of [-2.536,1.038]){
      for(const z of [1.869,4.057])m.box(x,.003,z,.114,y(z)-.017,.123,0x695645)
    }
    m.box(-.746,y(4.057)-.134,4.057,3.739,.133,.118,0x695645)
    for(const [a,c,color] of [[-.694,.391,0xc4c3b9],[.391,2.196,0x9c7461],[2.196,4.264,0xd7d5c8]])
      shedRoof(m,-2.734,1.224,c,a,y(c),y(a),metal,color,white)
    for(let i=0;i<7;i++)m.box(-2.567+i*.611,y(1.219)+.033,1.207,.035,.072,1.574,0xd1c4ac)
  }
})

// The small square hip belongs to an open timber pavilion. Model the
// separate utility building behind it with its own footprint and angle.
const pad=yard({
  sheds:[[4.182,-.988,3.176,3.641,2.231,.868,2*turn+.297,
    {skin:finish.siding,cover:finish.shingle,wall:0xcebea6,roof:0x837869,entry:[.221,white,false,.034,1.931]}]],
  pads:[[-.794,-5.519,6.173,6.118,.021,0xb7ae9c],[4.097,-4.187,3.728,2.254,.142,0xb2a792,.008]],
  lawns:[[1.726,1.134,12.46,16.105]],fences:[[8.341,-4.193,13.254,1.72,1.224,0x796553]],
  plan({tree}){tree(1.257,6.849,7.692,0,.976)}
})
const pavilion=parcel(350,{
  type:'shed',turns:.036/turn,height:4.998,roofColor:0x7d6e5f,open:true,...pad,
  footprints:[[-1.216,.063,4.785,5.19],...pad.footprints],
  collide(solid,post){
    pad.collide(solid,post)
    for(const x of [-3.32,.888])for(const z of [-2.135,2.266])post(x,z,.134)
    for(const x of [-3.32,.888])solid(x,.063,.089,4.361)
    solid(-1.216,2.266,4.093,.104)
  },
  draw(m,b,near){
    pad.draw(m,b,near)
    const wood=0x966844
    m.place(shift(b,-1.216,.063,turn))
    if(!near){
      hip(m,0,0,5.617,5.331,3.482,1.513,0x7d6e5f,finish.hip,white,finish.hipEnd)
      m.box(0,.004,0,5.193,.303,4.767,wood,72,72)
      m.box(2.752,.004,0,.313,.152,1.874,wood)
      for(const s of [-1,1]){
        m.box(0,3.12,s*2.104,4.666,.345,.21,wood)
        m.box(s*2.201,3.107,0,.238,.362,4.239,wood)
        for(const x of [-2.201,2.201])m.box(x,.302,s*2.104,.229,3.106,.234,wood)
      }
    }
    function railing(w){
      if(!near){
        for(const h of [.438,1.193])m.box(0,h,0,w,.084,.099,wood)
      }else{
        const n=Math.ceil(w/.152)
        for(let i=1;i<n;i++)m.box(w*(i/n-.5),.508,0,.046,.709,.043,0x7a5137)
      }
    }
    m.place(shift(b,-1.216,2.266));railing(4.017)
    for(const x of [-3.32,.888]){
      m.place(shift(b,x,.064,turn));railing(4.211)
    }
    m.place(b)
  }
})

export const yardShelters=[verge,pavilion]
