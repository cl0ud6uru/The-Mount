import {turn,shift,white,black,iron,panes,panel,awning,hip,entrance} from '../kit.js'
import {type} from '../lettering.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,garage,door,sash,stoop,hall,serviceDoor,bay,windowBay} from './architecture.js'
import {parcel} from './survey.js'

function taxSign(c,w,h){
  c.fillStyle='#f4f3ea'
  c.fillRect(0,0,w,h)
  type(c,'DAWSON   ITP',w*.5,h*.348,w*.944,h*.615,'#2d2928','1em Georgia')
  type(c,'INCOME TAX & PAYROLL',w*.5,h*.835,w*.877,h*.228,'#514f4a','bold 1em Georgia')
}
const tax=home(82,{
  type:'office',name:'Dawson ITP',wall:'#e5e0d6',roof:'#696963',door:'#654b38',trim:'#f4f2ea',
  blocks:[[-.016,-1.494,9.218,10.488,2.793,2.367,'side'],[1.806,4.494,5.623,4.481,2.731,1.639,'gable']],
  windows:[sash(1.775,6.736,1.239,1.526,.909,1,'plain'),sash(-3.619,3.75,1.251,1.419,.811),
    sash(4.593,2.051,1.001,1.488,.901,1,'plain',1),sash(4.593,-4.53,1.062,1.412,.91,1,'plain',1),
    sash(-4.626,-1.813,.843,.907,3.261,1,'plain',-1)],
  doors:[door(-2.188,3.75,.119)],
  porches:[stoop(-2.827,3.75,3.681,2.913,.133,2.581,.546,'hip',2,'iron')],
  walk:[[-2.074,6.606,.967],[-1.235,8.943,.95],[-.581,11.795,.86],[-1.24,17.803,.865]],
  shrubs:[[4.516,7.354,.917,1.308]],
  extra:{
    plan({area}){area(-.648,10.458,7.239,5.248,.11,0x9f917d,surface.gravel)},
    collide(solid){
      solid(-3.159,12.361,1.251,.667,.118)
      solid(-.82,-.654,.8,.669)
    },
    draw(m,b,near){
      if(near)return
      m.place(b)
      m.box(-.82,.05,-.654,.8,5.43,.669,0x985038,finish.brick)
      m.box(-.82,5.441,-.654,.923,.148,.789,0x934b36)
      const f=shift(b,-3.159,12.361,.118)
      m.place(f)
      m.box(0,-.019,0,1.251,1.531,.667,0x252320,finish.brick)
      m.box(0,1.495,0,1.824,.545,.432,iron)
      for(const a of [0,Math.PI]){
        m.place(shift(f,0,0,a))
        m.sign(0,1.768,.226,1.774,.51,taxSign)
      }
    }
  }
})

const tan=home(83,{
  type:'office',turns:-1,wall:'#beaa8e',roof:'#76675b',trim:'#f3ebdc',
  blocks:[[.005,0,15.938,8.73,2.912,1.465,'side']],
  doors:[door(3.721,4.365,.283,'storm')],
  windows:[sash(-4.13,4.365,.71,1.278,1.117,1,'plain'),sash(.123,4.365,.747,1.271,1.118,1,'plain'),
    sash(7.974,-.011,1.135,1.298,.982,1,'blind',1)],
  vents:[[7.979,0,3.443,.774,'round',.721,1]],
  porches:[stoop(3.72,4.365,2.147,1.076,.283,2.6,0,'none',0,'rail')],
  shrubs:[[-6.655,4.973,.547,.493],[-5.4,4.966,.501,.415],[-2.49,5.01,.474,.488],[-.84,5.017,.509,.489],
    [1.643,5.121,.541,.612],[5.615,5.168,.741,1.255],[7.294,5.009,.646,1.097]],
  extra:{
    plan({area,row}){
      area(1.838,12.98,23.801,15.157,0,0x89817b)
      row(1.264,16.53,5,Math.PI,[1],2.891)
    },
    collide(){},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const z of [-7.972,-7.207]){
        m.box(8.667,.091,z,.641,.995,.701,0x28508f)
        m.box(8.667,1.076,z,.705,.106,.74,0x244880)
        m.box(8.598,.018,z,.574,.145,.491,black)
      }
    }
  }
})
const corner=home(84,{
  name:'Vita Vittoriosa IV Therapy & Wellness',
  type:'office',wall:'#eee8dc',roof:'#696b64',shutter:'#222526',door:'#442f2b',trim:'#f1eddd',
  blocks:[[0,0,13.15,9.29,2.783,1.446,'side']],
  doors:[door(-2.633,4.645,.177,'glass'),door(3.635,4.645,.179,'glass')],
  windows:[sash(-5.031,4.645,1.041,1.547,.786,1,'shutters'),sash(.076,4.645,1.452,1.535,.781,2,'shutters'),
    sash(5.383,4.645,1.079,1.553,.788,1,'shutters')],
  porches:[stoop(-2.633,4.645,2.703,1.051,.177,2.635,.582,'gable',2,'iron'),
    stoop(3.635,4.645,2.714,1.052,.179,2.635,.59,'gable',2,'iron')],
  extra:{
    plan({area,row,walk}){
      area(-1.3,9.985,19.656,10.478,0,0x77736e)
      row(-2.94,10.645,5,0,[],2.963)
      walk(.02,6.222,13.773,1.089)
    },
    collide(){},
    draw(m,b,near){
      if(near)return
      m.place(b)
      // Both doors share the same street number. Label the central window.
      m.sign(.076,1.592,4.824,1.347,.405,{text:'Vita Vittoriosa',ink:'#203c36',paper:'#faf8ed',font:'italic 1em Georgia'})
    }
  }
})
const court=garage(85,{
  turns:-1,type:'shop',shape:'side',skin:finish.brick,wall:0x965239,trim:0xf0eadf,
  roof:0x81786c,cover:finish.shingle,eave:2.888,rise:2.169,
  entry:[-7.562,white,true],windows:[[-3.729,1.49,1.049,1.258,2],[3.591,1.48,1.024,1.239,2]],
  plan({area}){area(16.583,-.647,11.472,19.459,0,0x8b8580)},
  extra(m,b,near){
    if(near)return
    m.place(shift(b,12.609,0,turn))
    bay(m,-3.139,0,3.659,2.361,white)
    serviceDoor(m,4.779,.006,iron,true)
    windowBay(m,1.083,.006,1.612,.814,1.354,2)
  }
})
const blockShop=parcel(86,{
  type:'shop',height:5.483,roofColor:0x656260,
  plan({area,walk}){
    area(7.252,1.413,6.277,33.115,.05,0xb6ab9d,surface.gravel)
    walk(5.085,.61,1.266,26.604)
  },
  collide(solid){solid(.062,14.696,8.699,1.269)},
  draw(m,b,near){
    if(!near){
      hall(m,b,0,0,8.80,26.461,4.18,1.293,{wall:0x8b8881,roof:0x5b5754,trim:0x605b54,skin:finish.ashlar,end:0xc6b799,endSkin:finish.siding,cover:finish.shingle})
      for(const x of [-1.971,1.974]){
        panes(m,x,.782,13.291,2.556,1.024,2,iron)
        panel(m,x,.841,13.352,2.324,.896,finish.blinds,0xc3c8bd)
      }
      m.place(shift(b,4.415,0,turn))
      for(const u of [-10.887,-5.321,.536,6.317,11.415]){
        serviceDoor(m,u,0,0xd0cdc8,true)
        awning(m,u,2.471,0,2.193,.982,.562,0x225384,.103)
      }
      m.place(shift(b,0,-13.225,Math.PI))
      bay(m,.33,0,3.171,3.051,0xbab9b3)
    }
    m.place(b)
    if(!near){
      for(let i=0;i<7;i++)m.box((i-3)*1.252,.124,14.676,1.264,1.397,1.289,0xc0c197,78,78)
    }else{
      for(let i=0;i<14;i++)m.box((i-6.5)*.614,1.428,14.745,.644,.168+.04*Math.sin(i*3.715),1.111,0xdae3a8,78,78)
    }
  }
})

// The L in the inventory joins two roofs. Separate the cream office/shop
// and the grey two-bay garage so the court between their doors stays open.
const body=parcel(87,{
  type:'shop',name:'Mt. Washington Body Shop',height:4.572,roofColor:0xb1a797,
  outline:[4.257,-.024,9.746,17.928],
  plan({area,walk}){
    area(-1.389,10.24,30.573,15.583,.029,0x88847d,surface.old,-.005)
    area(-9.428,.78,18.086,21.671,.05,0x898177)
    walk(4.235,9.893,3.661,1.983)
  },
  draw(m,b,near){
    const trim=0x644038
    if(!near){
      hall(m,b,4.257,-.024,9.746,17.928,3.513,1.025,{wall:0xf1e6d3,skin:62,trim,roof:0xb7a18d})
      for(const u of [1.649,6.844])panes(m,u,.995,8.987,2.221,1.827,4,0x443f39,4)
      entrance(m,4.24,.025,9.04,1.253,2.397,0x594534,false)
      hip(m,4.255,9.014,3.476,3.347,2.922,.628,0x755644,1,trim)
      m.box(4.237,3.518,9.01,4.21,.179,.135,0xd4bfa5)
      m.place(shift(b,-.618,0,-turn))
      // Local +X here follows the wall toward Bardstown, past the twin bays.
      bay(m,2.896,.001,3.061,2.614,0x94796b,6,0x68584c)
      panel(m,6.818,1.367,.016,1.104,.825,0,iron)
      m.place(shift(b,9.133,0,turn))
      for(const u of [-4.276,1.259,5.916])windowBay(m,u,.008,1.327,1.19,1.22,2,trim)
    }else{
      m.place(b)
      m.box(4.238,.04,9.352,1.651,.054,.862,0x454143)
      for(const u of [2.649,5.827])m.box(u,.032,9.868,.102,2.831,.102,trim)
    }
  },
  collide(solid,post){for(const x of [2.649,5.827])post(x,9.868,.067)}
})
// Offset from the old small roof key to the measured northwest bays.
// Apply this rotation in the same frame as the outline and collision model.
const pair=[11.38,-7.4,8.169,9.851,2.05398-2.179]
const twin=parcel(89,{
  type:'garage',height:4.252,roofColor:0x949694,outline:pair,
  draw(m,b,near){
    const [x,z,w,d,a]=pair,f=shift(b,x,z,a)
    m.place(f)
    if(!near){
      hall(m,f,0,0,w,d,3.291,.935,{shape:'side',wall:0xe3d6c1,trim:0x654f44,roof:0x9c9b97})
      for(const u of [-2.105,2.137])bay(m,u,d/2,2.918,2.736,white,0,0x604b40)
      serviceDoor(m,0,d/2,0x513431,false,.046,2.127)
    }else panel(m,0,1.415,d/2+.101,.633,.293,0,white)
  }
})
export const appollo=[tax,tan,corner,court,blockShop,body,twin]
