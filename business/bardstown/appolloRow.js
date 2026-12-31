import {turn,white,metal,shift} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {home,sash,door,stoop,gambrel} from './architecture.js'
import {yard} from './yards.js'

// These four houses share a setback and a similar window rhythm. The end
// houses have different roof sections, decks and driveway angles.
const hipYard=yard({
  sheds:[[9.231,-5.066,3.23,3.63,2.061,.674,-.055,
    {shape:'side',wall:0xe1d7c6,roof:0x894e42,entry:[-.157,white,false,.04,1.858]}]],
  lawns:[[1.358,-.667,22.586,31.947]],units:[[4.822,-4.633]],
  fences:[[12.204,-7.339,16.619,1.274,turn+.057,0x77644e]],
  plan({tree}){tree(-9.647,7.537,9.921,0,.873);tree(-5.616,-12.804,8.438,0,.873)}
})
const hipHouse=home(344,{
  turns:-.033/turn,skin:'brick',wall:'#b98461',door:'#8c6850',trim:'#f5f2e9',roof:'#897d6c',infill:false,
  blocks:[[-.186,.542,13.705,8.664,2.788,1.384,'hip']],
  doors:[door(1.969,4.874,.282),door(-.561,-3.79,.225,'glass',1.414,2.108,2)],
  porches:[stoop(1.978,4.874,3.893,2.094,.282,2.512,.912,'hip',2),
    stoop(-.562,-3.79,2.123,.905,.225,0,0,'none',0,'open',2)],
  windows:[sash(-5.043,4.874,1.346,1.319,1.002),sash(-1.977,4.874,1.211,1.358,.96),
    sash(4.968,4.874,1.421,1.338,.991),sash(-4.798,-3.79,1.16,1.173,1.128,1,'plain',2),
    sash(3.17,-3.79,1.778,1.091,1.247,2,'grid',2)],
  paving:'asphalt',drive:[[9.079,-3.265,2.811],[9.135,.314,3.187],[9.437,5.039,3.088],
    [9.271,9.388,4.27],[9.261,15.614,4.169],[9.324,18.424,5.289]],
  walk:[[7.994,7.652,.94],[1.984,7.663,.996],[1.981,6.92,.979]],
  shrubs:[[-5.401,5.491,.677,.756],[-1.87,5.569,.584,.682],[5.265,5.543,.704,.777]],
  extra:{...hipYard,
    collide(solid,post){hipYard.collide(solid,post);post(.437,-11.582,2.083)},
    draw(m,b,near){
      hipYard.draw(m,b,near)
      if(near)return
      m.place(shift(b,.437,-11.582))
      const rim=(i,r,h)=>[Math.sin(i*Math.PI/9)*r,h,Math.cos(i*Math.PI/9)*r]
      for(let i=0;i<18;i++){
        const a=rim(i,2.051,.835),p=rim(i,1.898,.816),q=rim(i+1,1.898,.816)
        if(i%3===0)m.box(a[0],.01,a[2],.046,.824,.046,0x888987)
        m.face(a,rim(i+1,2.051,.835),q,p,0,0x697580)
        m.face(p,q,[0,.771,0],null,0,0x323537)
      }
      m.place(b)
    }
  }
})

const paleDeck=home(345,{
  turns:-.002/turn,skin:'brick',wall:'#ab7657',door:'#eddccb',trim:'#faf7eb',roof:'#575e63',infill:false,
  blocks:[[.623,.681,13.217,8.834,2.867,1.482,'side']],
  doors:[door(2.293,5.098,.179),door(1.832,-3.736,.707,'glass',1.712,2.06,2)],
  porches:[stoop(2.521,5.098,4.431,2.067,.179,2.473,.602,'shed',2,'rail')],
  windows:[sash(-4.119,5.098,1.173,1.315,1.019),sash(-.972,5.098,1.138,1.32,1.014),
    sash(5.802,5.098,1.482,1.308,1.039,2,'grid'),sash(-4.044,-3.736,1.258,1.248,1.167,1,'plain',2),
    sash(5.743,-3.736,1.592,1.274,1.117,2,'plain',2)],
  drive:[[9.788,-.83,2.913],[9.583,4.371,3.146],[9.744,9.564,3.244],[9.8,14.672,3.518],[9.828,17.962,4.844]],
  walk:[[8.972,7.942,1.138],[2.297,7.924,1.137],[2.289,7.074,1.094]],
  shrubs:[[-4.267,5.734,.576,.781],[-1.083,5.733,.612,.753],[5.987,5.761,.606,.701]],
  extra:yard({decks:[[2.708,-5.074,5.573,2.739,.707,2*turn,0xc69962]],
    sheds:[[9.78,-2.162,2.803,2.891,1.816,.671,.002,
      {skin:finish.siding,cover:finish.shingle,wall:0xc6b8a5,roof:0x988b7c,bays:[[0,1.763,1.579,0xded6be]]}]],
    pads:[[9.197,-4.724,3.713,2.185,.031,0xaf926a,.009,surface.old]],
    units:[[-6.858,-.486]],lawns:[[2.242,1.551,21.109,20.675]]})
})

const angledDrive=home(346,{
  turns:.132/turn,skin:'brick',wall:'#aa7156',door:'#cdb8a6',roof:'#887f70',shutter:'#3e3434',trim:'#f9f7ed',infill:false,
  blocks:[[.391,.96,13.123,8.766,2.769,1.489,'hip']],
  doors:[door(1.125,5.343,.225),door(1.751,-3.423,.743,'glass',1.503,1.989,2)],
  porches:[stoop(1.241,5.343,4.372,2.121,.225,2.585,.883,'hip',2)],
  windows:[sash(-4.291,5.343,1.239,1.339,.969,1,'shutters'),sash(-1.857,5.343,1.123,1.326,.981,1,'shutters'),
    sash(5.039,5.343,1.479,1.359,.954,2,'shutters'),sash(-4.237,-3.423,1.098,1.24,1.089,1,'plain',2),
    sash(4.539,-3.423,1.652,1.253,1.103,2,'grid',2)],
  drive:[[8.725,-3.383,2.232],[8.648,3.589,2.788],[8.432,5.621,3.511],[8.249,12.475,3.112],
    [8.065,16.624,3.17],[7.788,18.997,4.504]],
  walk:[[8.197,9.362,.955],[1.086,9.236,.962],[1.101,7.422,1.031]],
  extra:yard({decks:[[2.54,-4.547,4.725,2.317,.743,2*turn,0xa37349]],
    sheds:[[8.545,-15.643,5.153,3.194,2.067,.729,.284,
      {shape:'side',wall:0xefece4,roof:0xe1e4df,bays:[[0,2.663,1.871,white]]}]],
    fences:[[13.181,-4.097,6.665,1.426,.176,0x856349],[-9.311,-3.877,6.435,1.471,-.264,0x7c6145]],
    units:[[-7.047,-2.215]],lawns:[[.313,1.668,21.765,20.793],[7.371,-15.121,13.663,7.258]]})
})

const silverGable=home(347,{
  turns:.059/turn,skin:'brick',wall:'#a96c50',door:'#e5e2d5',roof:'#84898e',trim:'#f1ede3',infill:false,
  blocks:[[.68,.743,13.082,8.702,2.929,1.459,'side']],
  doors:[door(1.623,5.094,.198),door(1.413,-3.608,.274,'storm',1.072,2.099,2)],
  porches:[stoop(1.763,5.094,3.965,2.192,.198,2.468,.973,'gable',2),
    stoop(1.399,-3.608,1.733,1.018,.274,0,0,'none',0,'open',2)],
  windows:[sash(-4.068,5.094,1.282,1.287,.96),sash(-1.246,5.094,1.138,1.273,.986),
    sash(5.432,5.094,1.743,1.312,.944,2,'grid'),sash(-3.511,-3.608,1.181,1.218,1.126,1,'plain',2),
    sash(4.59,-3.608,1.659,1.226,1.073,2,'grid',2)],
  drive:[[7.497,-7.843,4.989],[8.743,-6.183,3.736],[9.562,-3.178,3.282],[9.733,1.514,3.095],
    [9.824,10.587,3.12],[9.786,15.89,3.284],[9.789,18.733,4.78]],
  walk:[[9.654,8.182,1.087],[1.591,8.054,1.143],[1.592,7.195,1.113]],
  shrubs:[[-3.868,5.74,.602,.712],[-1.697,5.763,.537,.691],[5.832,5.783,.661,.714]],
  extra:yard({
    sheds:[[-10.696,-15.558,2.764,3.386,1.851,.786,.058,
      {skin:finish.siding,cover:finish.shingle,wall:0xe5e6e3,roof:0x696d72,entry:[.023,white,false,.059,1.749]}]],
    fences:[[-9.997,-3.927,8.225,1.365,.037,0xb0aca0]],
    pads:[[5.151,-5.794,6.473,3.751,-.033,0xb3afa2],[9.483,-8.077,3.121,2.987,.031,0xa89884,.008,surface.old]],
    units:[[7.871,3.182]],lawns:[[.965,1.562,21.451,17.693],[-7.412,-14.107,12.239,9.456]]})
})

// The green upper panel belongs to the tall workshop, behind the low
// gray house. Set its doors back under the projecting gambrel.
const loft=parcel(348,{
  type:'garage',turns:-.001/turn,height:5.171,roofColor:0x515650,open:true,
  footprints:[[.538,.151,4.916,9.538]],
  collide(solid){
    solid(.538,-.396,4.916,8.444)
    for(const s of [-1,1])solid(.538+s*2.029,4.374,.858,1.096)
  },
  plan({turf,area}){
    turf(.722,-.573,7.551,11.41)
    area(.544,4.621,4.991,1.941,0,0xaca497,surface.old,.014)
  },
  draw(m,b,near){
    m.place(shift(b,.538,.151))
    if(near){
      m.box(0,2.478,4.941,.398,.165,.185,0x494b48)
      m.box(0,2.422,4.958,.351,.063,.183,white,0,0,true)
      return
    }
    m.box(0,-.026,-.547,4.916,2.368,8.444,0xe1e0d4,metal)
    for(const s of [-1,1]){
      m.box(s*2.029,-.026,4.223,.858,2.365,1.096,0xebe6dc,metal)
      m.box(s*.802,.038,3.704,1.568,2.197,.055,0x716a59,72)
      m.box(s*.103,.908,3.748,.048,.247,.085,0x272a28)
    }
    m.box(0,2.311,4.223,4.931,.132,1.111,white,0,0,true)
    gambrel(m,4.98,9.544,2.371,2.799,0x515650,0x3f6a59,white,metal,
      {shoulder:.34,knee:.72,overhang:.215,rear:0xe2e4de})
    m.place(b)
  }
})

export const appolloRow=[hipHouse,paleDeck,angledDrive,silverGable,loft]
