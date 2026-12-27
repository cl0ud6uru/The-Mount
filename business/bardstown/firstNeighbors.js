import {shift,turn,white,concrete,metal,shedRoof,panel,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,sash,door} from './architecture.js'

const cream='#f1ece0',brown=0x806759
// Both white covers are open on the driveway. The edge columns are the
// only obstacles, leaving the spaces under the metal roofs accessible.
function carport(m,b,x,z,w,d,side,posts){
  m.place(shift(b,x,z,turn*side))
  shedRoof(m,-d/2,d/2,w/2,-w/2,2.391,2.744,metal,white,white)
  m.box(0,2.194,w/2-.147,d,.161,.103,white)
  m.place(b)
  for(const v of posts)m.box(x+side*(w/2-.147),.009,v,.091,2.249,.091,white)
}

// A single ridge has different back slopes over the two depths of the
// house. Close the end triangles and the exposed return over the back wing.
function brownRoof(m){
  const L=-9.412,R=10.25,seam=.066,ridge=2.672
  shedRoof(m,L,R,7.459,ridge,2.642,4.202,finish.shingle,brown,white)
  shedRoof(m,L,seam,ridge,-5.516,4.202,2.564,finish.shingle,brown,white)
  shedRoof(m,seam,R,ridge,-1.957,4.202,2.884,finish.shingle,brown,white)
  const front=v=>4.122-(v-ridge)*1.56/4.787,short=v=>4.122-(ridge-v)*1.318/4.629,long=v=>4.122-(ridge-v)*1.638/8.188
  function close(x,u,v,pitch,side){
    const a=[x,2.428,u],b=[x,2.428,v],c=[x,pitch(v),v],d=[x,pitch(u),u]
    if(side<0)m.face(a,b,c,d,finish.brick,0xb16949)
    else m.face(d,c,b,a,finish.brick,0xb16949)
  }
  close(-9.129,-5.227,ridge,long,-1)
  close(-9.129,ridge,7.144,front,-1)
  close(9.977,-1.641,ridge,short,1)
  close(9.977,ridge,6.233,front,1)
  close(.063,-5.227,-1.621,long,1)
  close(-2.216,6.217,7.144,front,1)
  m.face([seam,short(-1.957),-1.957],[seam,long(-1.957),-1.957],[seam,4.122,ridge],null,finish.siding,white)
  m.box(3.888,2.43,6.209,12.189,.542,.088,white,finish.siding)
  m.box(4.997,2.433,-1.624,9.981,.478,.114,white,finish.siding)
  m.box(-4.533,2.431,-5.198,9.167,.132,.117,white)
  m.box(-5.672,2.431,7.12,6.924,.243,.107,white)
}
const westPosts=[2.254,4.516,6.752]
const chimney=home(249,{
  turns:-.00356/turn,skin:'brick',wall:'#b16c4b',trim:cream,roof:'#806759',garage:'#dfddd4',door:'#f2ede1',infill:false,
  blocks:[[.424,2.296,19.106,7.874,2.41,1.792,'flat'],[-4.531,-3.36,9.182,3.734,2.416,0,'flat'],
    [-5.677,6.621,6.909,1.046,2.412,0,'flat']],
  chimneys:[[-.794,6.456,1.006,.752,4.445]],
  garages:[[-7.192,7.145,3.251,2.132,'panel',0]],
  doors:[door(2.708,6.234,.173,'storm',1.051,2.096),door(-3.173,7.144,.129,'glass',.964,2.063),
    door(9.977,-.342,.225,'glass',.955,2.056,1)],
  windows:[sash(-4.512,7.144,.826,1.097,1.078),sash(.87,6.233,1.849,1.113,1.054,2),
    sash(5.136,6.233,1.407,.921,1.278,2,'plain'),sash(8.11,6.233,1.256,.928,1.28,2,'blind'),
    sash(9.977,3.337,1.135,1.038,1.123,1,'plain',1)],
  drive:[[-8.721,7.103,7.52],[-8.864,12.367,6.834],[-8.367,16.671,5.537],[-7.498,24.278,4.974],
    [-8.326,26.54,5.681],[-8.037,29.274,7.211]],
  walk:[[-5.316,8.376,1.138],[2.719,8.376,1.171],[2.719,6.857,1.179]],
  shrubs:[[-2.389,7.601,.269,.391],[4.282,6.753,.345,.457],[6.467,6.685,.363,.514]],
  extra:{
    plan({area,walk}){
      area(-10.786,4.728,3.483,5.18,0,0xc0bbb1,surface.stone,.009)
      walk(-3.178,7.951,1.063,1.654)
    },
    collide(solid,post){for(const z of westPosts)post(-12.378,z,.064)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        brownRoof(m)
        carport(m,b,-10.749,4.501,3.552,4.863,-1,westPosts)
        m.box(2.718,.005,6.689,1.412,.171,.923,0xd5c7b6,concrete,concrete)
        m.box(10.342,.011,-.325,.751,.209,1.316,0xc5bbaa,concrete)
      }else{
        for(const x of [-1.567,.785])m.box(x,3.856,1.714,.264,.257,.312,0x766456)
        m.box(-6.679,3.651,1.146,.106,.559,.115,0x8c8881)
        for(const x of [-1.056,-.54])m.box(x,4.713,6.463,.181,.032,.198,0x3f3935)
      }
    }
  }
})

// The long, higher ridge lies behind a white-clad window gable and a
// deeper brick garage gable. The path curls around its inside corner.
const twin=home(250,{
  turns:.14688/turn,skin:'brick',wall:'#a35442',trim:'#f0eee9',roof:'#686f72',garage:'#f5f2ec',door:'#674738',infill:false,
  blocks:[[.058,.126,14.367,9.047,2.616,2.703,'side'],
    [-3.662,3.551,6.714,4.291,2.643,1.84,'gable','brick','#a35442','siding','#f1eee8'],
    [3.997,4.88,6.759,7.558,2.587,1.786,'gable']],
  windows:[sash(-5.736,5.697,1.018,1.413,.912),sash(-3.301,5.697,1.486,1.212,1.014,2,'plain'),
    sash(-2.271,-4.398,1.511,1.251,.965,2,'blind',2),sash(2.062,-4.398,1.735,1.245,.948,2,'plain',2)],
  garages:[[3.995,8.659,5.284,2.189,'panel',0]],
  doors:[door(-1.219,5.697,.183,'storm',1.115,2.167),door(5.226,-4.398,.196,'glass',1.096,2.19,2)],
  drive:[[4.014,8.592,6.207],[3.532,14.956,6.292],[2.747,23.417,5.952],
    [2.966,26.613,6.294],[3.185,29.473,8.224]],
  walk:[[1.304,10.169,1.244],[.132,9.912,1.254],[-.685,9.299,1.223],[-1.161,8.405,1.232],[-1.212,7.701,1.247],[-1.212,6.126,1.262]],
  shrubs:[[-6.617,6.234,.438,.634],[-5.07,6.232,.446,.561],[-3.282,6.213,.362,.489]],
  extra:{
    plan({area,walk}){
      area(3.813,-6.068,7.731,3.391,0,0xb8b0a5,surface.stone,.009)
      walk(-.378,-6.487,1.398,2.361)
    },
    collide(solid){solid(7.611,-6.138,.133,3.597)},
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-1.217,.019,6.035,1.438,.162,.732,0xc3baac,concrete,concrete)
        m.box(5.224,.009,-4.726,1.401,.179,.71,0xb9b1a7,concrete,concrete)
        m.box(7.611,.011,-6.138,.133,1.735,3.597,white,63)
        for(const z of [-7.873,-6.137,-4.426])m.box(7.611,.006,z,.175,1.818,.178,white)
      }else{
        for(const x of [-5.761,-3.39,-1.052,1.223,3.494,5.84])m.box(x,4.872,.916,.261,.293,.303,0x4e5054)
        for(const z of [3.014,4.646,6.229,7.753])m.box(4.737,3.949,z,.216,.258,.258,0x484e51)
        m.box(5.238,4.252,-1.517,.147,.846,.167,0xb6bbb7)
        // Pale attic louvre above the garage panel.
        panel(m,3.995,3.271,8.694,.593,.43,0,white)
        for(let j=0;j<4;j++)panel(m,3.995,3.35+j*.078,8.709,.471,.036,0,0x84888b)
      }
    }
  }
})

const eastPosts=[-.655,1.958,4.555,7.177]
const veranda=[[-5.889,-4.16],[-5.889,-7.729],[-5.889,-11.248],[1.439,-4.16],[1.439,-7.729],[1.439,-11.248]]
const green=0x33635a,oak=0x987b61
// An open roof with a shallow connection to the rear eave shelters the
// route from the house through to the clipped corners of the deck.
function verandaRoof(m){
  shedRoof(m,-6.081,1.636,-1.235,-4.044,3.127,2.819,metal,0x748579,white)
  shedRoof(m,-6.081,1.636,-4.044,-8.755,2.819,3.753,metal,green,white)
  shedRoof(m,-6.081,1.636,-8.755,-11.452,3.753,2.981,metal,0x68867e,white)
  for(const [x,z] of veranda)m.box(x,.008,z,.139,z< -9?2.974:z< -6?3.472:2.767,.139,white)
  for(const [z,y] of [[-4.159,2.557],[-7.729,3.261],[-11.248,2.751]])m.box(-2.225,y,z,7.658,.221,.161,white)
  for(const x of [-5.889,1.439])m.box(x,2.515,-7.72,.16,.199,7.293,white)
}

const patio=home(251,{
  turns:.02485/turn,skin:'brick',wall:'#a8583b',trim:cream,roof:'#6c796e',garage:'#eeeae2',door:'#634238',infill:false,
  blocks:[[1.778,3.384,16.712,9.232,2.93,1.385,'hip'],[-7.283,5.139,12.261,9.467,2.835,1.332,'hip'],
    [-10.747,8.133,5.054,5.745,2.817,.867,'hip']],
  doors:[door(-6.561,9.873,.239,'glass sidelights',1.343,2.167),door(-.432,-1.232,.229,'glass',1.327,2.165,2)],
  garages:[[6.867,8.001,5.243,2.225,'panel',0]],
  windows:[sash(-10.519,11.007,2.079,1.302,.943,2,'blind'),sash(-3.657,9.875,2.977,1.466,.828,3,'picture'),
    sash(1.646,8.001,1.685,1.275,.914,2),sash(-13.414,2.914,1.051,1.161,.988,1,'blind',-1),
    sash(-13.414,5.028,1.289,1.243,.943,1,'plain',-1),sash(-13.414,8.126,1.315,1.264,.945,1,'blind',-1),
    sash(-11.823,.405,.91,1.237,.964,1,'plain',2),sash(-8.191,.405,1.261,1.251,.953,1,'blind',2),
    sash(-4.291,-1.233,1.973,1.261,.957,2,'plain',2),sash(4.234,-1.232,.935,1.095,1.263,1,'plain',2)],
  drive:[[8.994,7.91,9.652],[8.713,12.505,9.281],[6.742,18.989,5.397],[6.259,24.716,5.164],
    [6.477,28.997,5.733],[6.594,31.238,7.128]],
  walk:[[5.692,11.116,1.254],[-.774,11.36,1.235],[-6.556,11.377,1.243],[-6.556,10.326,1.197]],
  shrubs:[[-11.844,11.656,.429,.418],[-8.492,11.534,.394,.442],[-4.281,10.453,.377,.412],[-2.525,10.433,.321,.413]],
  extra:{
    plan({area,patch,walk}){
      area(11.995,3.731,3.633,9.114,0,0xb6b5ab,surface.stone,.008)
      area(-2.219,-6.394,7.727,10.424,0,0xbeb3a4,surface.stone,.011)
      walk(-2.884,-12.335,4.026,1.544)
      // Three strips make the octagonal pad beyond the posts.
      const pad=([u,v],[a,c])=>patch([[-2.916-u,v],[-2.916+u,v],[-2.916+a,c],[-2.916-a,c]],.017,0xc3b7a5,surface.stone)
      const spans=[[1.725,-13.088],[3.077,-14.403],[3.077,-18.084],[1.739,-19.422]]
      for(let i=1;i<spans.length;i++)pad(spans[i-1],spans[i])
      walk(-10.579,-.647,5.907,2.089)
    },
    collide(solid,post){
      for(const z of eastPosts)post(13.57,z,.069)
      for(const [x,z] of veranda)post(x,z,.086)
      solid(-9.471,-.737,1.186,1.05)
      solid(-16.616,1.049,6.342,.111)
      solid(14.247,-11.163,.117,20.22)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        verandaRoof(m)
        carport(m,b,11.875,3.226,3.684,8.444,1,eastPosts)
        m.box(-6.559,.008,10.277,1.75,.232,.833,0xb7aa98,concrete,concrete)
        m.box(-.416,.009,-1.602,1.721,.221,.787,0xbbae9e,concrete,concrete)
        m.box(-16.616,.024,1.049,6.342,1.239,.111,0x7e6c5c,63)
        m.box(14.247,.02,-11.163,.117,1.256,20.22,0x9d8975,63)
      }else{
        vent(m,-9.471,.009,-.737,1.056,.921,.758)
        for(const [x,z,y] of [[-11.598,5.946,3.456],[-8.129,4.202,3.83],[-4.136,4.276,3.863],[-.28,3.776,4.167],[3.347,2.774,4.086],[6.348,2.872,3.956]])
          m.box(x,y,z,.298,.339,.294,0x393e3e)
        for(let i=0;i<=8;i++)m.box(14.247,.007,-1.093-2.518*i,.144,1.295,.146,oak)
        m.box(-2.916,.011,-11.826,4.026,.101,.405,oak)
      }
    }
  }
})
export const firstNeighbors=[chimney,twin,patio]
