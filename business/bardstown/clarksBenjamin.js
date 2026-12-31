import {shift,turn,rectangle,white,panel} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,hall,sash,door,stoop} from './architecture.js'

// The gravel tracks end at the already paved fork to the equipment shed.
// Keep the shoulder and the approach along the neighboring house open.
const clarks=home(268,{
  turns:(.887-.86035)/turn,skin:'board',wall:'#bcb6a9',roof:'#55565a',trim:'#e3dfd6',
  garage:'#cecbc0',door:'#e5e2d8',infill:false,
  blocks:[[-.441,1.156,12.812,6.604,3.036,1.214,'side']],
  windows:[sash(-4.514,4.458,.936,1.058,1.095,1,'plain'),sash(-.094,4.458,.962,1.067,1.092),
    sash(-4.449,-2.146,.918,1.065,1.04,1,'plain',2),sash(.127,-2.146,.916,1.067,1.044,1,'plain',2)],
  doors:[door(4.747,4.458,.086,'plain',1.019,2.048)],
  garages:[[5.965,-.359,2.557,2.432,'plain',1],[5.965,2.647,2.562,2.432,'plain',1]],
  walk:[[4.747,4.496,1.083],[4.747,5.086,1.083],[6.768,5.086,1.081],[7.264,3.412,1.093]],
  trees:[[-10.758,4.197,17.715,0,.891],[-6.639,12.522,15.408,0,.927]],
  extra:{
    plan({patch,area}){
      patch([[5.943,-1.963],[10.052,-3.783],[14.229,4.953],[5.943,4.052]],.002,0x918e87,surface.old)
      patch([[12.167,2.955],[16.645,2.52],[15.966,9.572],[13.036,9.419]],-.006,0x9b968c,surface.old)
      patch([[13.036,9.419],[15.966,9.572],[15.843,38.182],[12.716,38.182]],-.006,0xb9ab95,surface.gravel)
      patch([[12.716,38.182],[15.843,38.182],[16.442,44.576],[11.646,44.379]],-.006,0xc2b9a9,surface.old)
      // Two worn strips with a short break at the passing area.
      patch([[14.424,9.776],[14.535,9.776],[14.603,18.045],[14.151,18.045]],.004,0x92905a,surface.grass)
      patch([[14.36,19.704],[14.46,19.704],[14.545,37.53],[13.991,37.53]],.004,0x92905a,surface.grass)
      area(14.183,40.257,.415,4.036,-.041,0x928958,surface.grass,.002)
    },
    collide(){},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      m.box(4.752,.012,4.724,1.242,.065,.534,0xb1aa9d)
      for(const x of [-6.735,5.844])for(const z of [4.491,-2.189])
        m.box(x,.098,z,.082,2.948,.072,white)
      m.place(shift(b,5.965,1.157,turn))
      m.box(0,2.711,.104,.247,.117,.215,0xb7b2a9)
    }
  }
})

const brown=0x84604b,deck=[2.705,-6.915,6.431,3.168],shed=[8.558,-14.619,3.056,4.647]
const fence=[[8.396,-5.469,3.506,.101],[10.149,-11.263,.104,11.565]]
function yard(m,b,near){
  m.place(b)
  if(!near){
    m.box(3.72,2.736,4.613,5.721,.181,.163,white)
    m.box(deck[0],-.045,deck[1],deck[2],.828,deck[3],brown,72,72)
    // The shelter occupies only the drive end of the back deck.
    for(const x of [2.578,5.754])m.box(x,.778,-8.355,.124,2.455,.132,brown)
    m.box(4.166,3.129,-8.355,3.561,.169,.149,brown)
    for(const y of [.917,1.608]){
      m.box(2.705,y,-8.427,6.399,.075,.075,brown)
      m.box(5.851,y,-6.886,.078,.074,3.067,brown)
      m.box(-.457,y,-6.199,.076,.074,1.777,brown)
    }
    for(let i=0;i<4;i++)m.box(-.652-i*.289,0,-7.862,.289,.1566*(4-i),1.146,brown,72,72)
    for(const [x,z,w,d] of fence){
      const n=Math.ceil(d/2.91)
      for(let j=0;j<n;j++)m.box(x,.006,z+d*((j+.5)/n-.5),w,1.626,d/n,0x8b7862,72,72)
      m.box(x,1.621,z,w+.037,.061,d+.037,0x756451)
    }
    hall(m,b,...shed,1.994,.813,{shape:'gable',wall:0xc9b9a4,trim:0xe3dbd0,
      skin:finish.siding,roof:0x84766c,cover:finish.shingle})
    for(const x of [8.124,8.992])panel(m,x,.08,-12.268,.844,1.786,finish.door,0x766d61)
  }else{
    for(const x of [-.459,1.046,4.171])m.box(x,.784,-8.427,.096,.917,.093,brown)
    m.box(-.459,.783,-7.049,.097,.924,.093,brown)
    for(const z of [-5.56,-8.212,-10.943,-13.776,-16.95])m.box(10.149,0,z,.144,1.731,.143,0x87735c)
    for(const x of [-5.817,-3.851,-2.031,-.283,1.48,4.126,5.677])
      m.box(x,4.48,-2.304,.248,.189,.201,0xb0aba5)
    for(const x of [.951,6.489])m.box(x,.357,4.613,.177,.127,.171,white)
    // A shallow stone-edged bed beside the front tree.
    const rim=(a,r,y)=>[-6.012+r*Math.sin(a),y,8.671+r*Math.cos(a)]
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5,c=(j+1)*Math.PI/5
      m.face(rim(a,.94,.018),rim(c,.94,.018),rim(c,.804,.096),rim(a,.804,.096),0,0xb8a793)
      m.face([-6.012,.059,8.671],rim(a,.804,.096),rim(c,.804,.096),null,73,0x79604d)
    }
    // The dish lies on the rear pitch above the sheltered end of the deck.
    m.place(shift(b,4.165,-3.742,2.041))
    m.box(0,3.811,0,.059,.773,.063,0x656567)
    const edge=a=>[.381*Math.cos(a),4.558+.304*Math.sin(a),.065-.17*Math.sin(a)]
    for(let j=0;j<10;j++){
      const a=edge(j*Math.PI/5),c=edge((j+1)*Math.PI/5)
      m.face([0,4.558,0],a,c,null,0,0xd7d8d4)
      m.face([0,4.558,-.022],c,a,null,0,0x7d8182)
    }
  }
  m.place(b)
}

// The sidewalk from the curve ends by the previous property. The narrow
// walk turns from the parking strip, with lawn between the entry and road.
const benjamin=home(269,{
  turns:(-2.256+2.11938)/turn,skin:'siding',wall:'#e8e4d8',trim:'#eeeae0',roof:'#727275',
  door:'#554e44',infill:false,
  blocks:[[.213,-1.178,12.902,8.302,2.992,1.908,'side']],
  covers:[[3.72,2.418,6.145,4.792,2.912,1.347,'gable',[[.951,4.613,.143],[6.489,4.613,.143]]],
    [4.166,-7.129,3.498,3.268,3.213,.625,'side',[]]],
  doors:[door(2.811,2.973,.358,'storm'),door(1.357,-5.329,.783,'glass double',1.687,2.085,2)],
  windows:[sash(-4.092,2.973,1.505,1.292,.926,2,'plain'),sash(-.769,2.973,1.212,1.205,1.009,2),
    sash(4.926,2.973,1.603,1.271,.963,2,'plain'),sash(-3.811,-5.329,1.031,1.189,1.107,1,'blind',2)],
  porches:[stoop(3.72,2.973,5.849,1.818,.358,2.912,0,'none',0)],
  drive:[[8.848,-5.33,3.128],[8.923,.872,3.159],[8.876,8.568,3.218],[7.673,15.672,3.17],[7.651,17.569,3.204]],
  walk:[[2.811,4.756,1.064],[2.811,5.993,1.073],[5.341,6.138,1.044],[7.624,6.216,1.063]],
  shrubs:[[-5.562,4.22,.827,4.431],[-2.68,3.509,.52,.688],[.167,3.585,.539,.747],[5.868,5.272,.533,.746]],
  trees:[[.947,11.274,5.946,0,1.184]],
  extra:{
    plan({area,patch}){
      patch([[6.043,17.471],[9.294,17.49],[9.647,18.56],[5.707,18.55]],-.006,0xbdb6ab,surface.stone)
      area(7.044,-.991,.86,8.114,0,0x826957,surface.old,.004)
    },
    collide(solid){
      solid(...deck)
      solid(-1.085,-7.862,1.157,1.146)
      for(const r of fence)solid(...r)
      solid(...shed)
    },
    draw:yard
  }
})
benjamin.revision.outlines.push(rectangle(shift(benjamin,0,0,benjamin.rotation),...shed))
export const clarksBenjamin=[clarks,benjamin]
