// Churches on Flatlick, Walnut and Old Mill. Each plan uses the surveyed
// building centre and angle, even on lots with two street frontages.
import {shift,turn,brick,white,black,iron,stone,metal,concrete,panes,
  gable,courses,shrub,entrance,flat,vent,lantern,board} from './kit.js'
import {type} from './lettering.js'
import {archedPane} from './banking.js'
import {cross,steps,steeple,sash} from './sanctuary.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const whiteTrim=0xf5f3eb,red=0x9e5142,gray=0x88888c,limestone=0xe1d5bf

// The main portico has four white columns. The smaller one has brick piers.
const bethanyWings=[[-16.511,9.337,11.665,3.724,2.233],[16.566,9.508,12.195,3.322,1.983]]
const bethanyRails=[-.401,.401]
function wreath(m,x,y,z){
  const p=(i,r)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8),z]
  for(let i=0;i<16;i++)m.face(p(i,.156),p(i,.257),p(i+1,.257),p(i+1,.156),78,i%2?0x898165:0xb1ba7e)
  m.box(x,y-.227,z+.012,.078,.077,.036,0x96372d)
}
function bethanyMarker(m,b){
  m.place(shift(b,5.221,52.23,turn-.082))
  m.box(0,.009,0,3.147,1.869,.534,red,brick)
  // Recess the letter boards between the brick ends, above a projecting sill.
  for(const s of [-1,1])m.box(s*1.447,.009,0,.269,1.858,.754,red,brick)
  m.box(0,.343,0,2.656,.108,.767,0x844536,brick)
  m.box(0,1.857,0,3.261,.095,.823,limestone)
  for(const a of [0,Math.PI]){
    m.place(shift(b,5.221,52.23,turn-.082+a))
    board(m,0,1.089,.296,2.632,1.269,bethanyLettering,black,.094)
  }
  m.place(b)
}
function bethanyLettering(c,w,h){
  c.fillStyle='#f8ebce';c.fillRect(0,0,w,h)
  c.fillStyle='#1e342f';c.fillRect(0,0,w,h*.417)
  type(c,'Bethany',w*.486,h*.121,w*.58,h*.202,'#f4efe2','italic bold 1em Georgia')
  type(c,'BAPTIST  CHURCH',w*.502,h*.308,w*.887,h*.131,'#f7ecde')
  for(let i=0;i<4;i++){
    c.fillStyle='#d3c5ab';c.fillRect(0,h*(.514+i*.132),w,2)
  }
}
function bethany(m,b,near){
  m.place(b)
  if(!near){
    // The low classroom range closes the back of the grassy courtyard.
    m.place(shift(b,.128,-4.801,turn))
    m.box(0,-.032,0,11.602,3.326,25.398,red,brick)
    gable(m,0,0,12.332,26.138,3.265,2.689,gray,red,whiteTrim,brick)
    m.place(b)
    m.box(-10.299,-.017,-12.057,4.58,3.367,3.642,red,brick)
    courses(m,0,.027,1.011,23.815,3.184,red)
    for(let i=-3;i<=3;i++)sash(m,i*3.045,1.148,1.066,.953,1.411)
    for(const [x,w,z,h,rise] of bethanyWings){
      const main=x<0,rear=main?-13.748:-12.585
      m.place(shift(b,x,z))
      m.box(0,-.033,(rear-z)*.5,w,h+.035,z-rear,red,brick)
      courses(m,0,.011,.012,w,h-.021,red)
      gable(m,0,(rear-z)*.5,w+.785,z-rear+.793,h-.027,rise,gray,red,whiteTrim,brick)
      m.box(0,.004,1.089,main?8.23:5.885,.289,2.187,white,concrete,concrete)
      steps(m,0,.291,2.184,2.765,2,.323,bethanyRails)
      m.box(0,.283,.078,2.229,2.591,.131,whiteTrim)
      for(const s of [-1,1]){
        m.box(s*.511,.312,.151,1.006,2.411,.057,white)
        m.box(s*.073,1.22,.221,.056,.073,.076,iron)
        m.box(s*(w*.5-.14),.022,.038,.094,h-.03,.102,whiteTrim)
        const edge=main?3.767:2.815
        m.box(s*edge,.287,1.923,main?.195:.339,3.188,main?.195:.344,main?whiteTrim:red,main?0:brick)
        if(main)m.box(s*1.264,.292,1.923,.197,3.194,.197,whiteTrim)
      }
      m.box(0,3.332,1.949,main?8.395:5.829,.144,.274,whiteTrim)
      gable(m,0,1.086,main?9.123:6.43,2.591,3.439,main?1.971:1.367,gray,0xffffff,whiteTrim,16)
      m.box(0,3.793,2.255,.256,.193,.129,iron)
      // The narrow side lights repeat down both wings of the building.
      for(const s of [-1,1]){
        m.place(shift(b,x+s*w*.5,(rear+z)*.5,s*turn))
        courses(m,0,.047,.016,z-rear,h-.089,red)
        for(const u of [-9.873,-6.668,-3.293,0,3.293,6.668,9.873]){
          if(u>0&&s*(main?-1:1)<0)continue
          sash(m,u,main?1.02:1.129,.072,.957,main?1.822:1.347)
        }
      }
    }
    steeple(m,b,-16.511,7.441,6.409,1.915,2.726,0x373945)
    bethanyMarker(m,b)
    return
  }
  for(const [x,w,z] of bethanyWings){
    m.place(shift(b,x,z))
    m.box(0,x<0?4.394:4.119,2.243,.361,.379,.076,whiteTrim,5)
    for(const s of [-1,1]){
      wreath(m,s*.502,1.941,.184)
      m.box(s*1.482,2.399,.095,.112,.169,.089,black)
      for(let i=0;i<6;i++)m.box(s*(w*.5-.143),3.011+i*.052,.089,.087,.019,.044,whiteTrim)
    }
    m.place(shift(b,x,x<0?-13.752:-12.603,Math.PI))
    entrance(m,0,.094,.079,1.799,2.363,white)
    for(const t of [-3.05,3.05])sash(m,t,1.19,.073,.958,1.325)
  }
  m.place(b)
  for(const s of [-1,1]){
    m.box(5.221+s*.925,.02,52.23,.129,.109,4.872,limestone,stone)
    m.box(5.221,.02,52.23+s*2.368,1.853,.109,.136,limestone,stone)
  }
  m.box(5.221,.011,52.23,1.779,.042,4.609,0x818347)
  for(const x of [10.093,10.891])shrub(m,x,3.672,.787,1.521)
}
const bethanyBaptist={
  x:-1626.05,z:-919.29,angle:2.56991,open:true,draw:bethany,
  collide(solid){
    solid(-16.511,-1.041,9.337,25.413)
    solid(16.566,-.195,9.508,24.78)
    solid(.128,-4.801,25.398,11.602)
    solid(-10.299,-12.057,4.58,3.642)
    // Both sets of steps lead between the rails and up to the double doors.
    for(const [x,,z] of bethanyWings){
      for(const s of [-1,1]){
        if(x<0)solid(x+s*1.264,z+1.923,.197,.197)
        solid(x+s*(x<0?3.767:2.815),z+1.923,x<0?.195:.339,x<0?.195:.344)
      }
      for(const u of bethanyRails)solid(x+u,z+2.507,.044,.367)
    }
    solid(5.221,52.23,3.163,.767,turn-.082)
  },
  plan({area,walk,tree,row}){
    area(-31.776,26.46,8.56,68.345,-.018)
    area(-23.281,25.617,16.973,20.011,0,0x898586,surface.old,-.019)
    area(-31.263,-19.926,12.67,52.283,-.013)
    area(-15.769,-20.445,21.326,12.143)
    area(29.356,40.814,6.974,42.61,-.057)
    area(46.134,8.363,28.335,36.117,-.015)
    area(26.334,17.011,14.204,8.933)
    walk(-16.522,15.714,2.8,3.12)
    walk(21.851,15.961,13.555,2.295)
    walk(16.566,15.432,2.844,2.278)
    row(39.744,7.522,7,turn,[0,2],2.877)
    row(52.742,7.073,7,-turn,[3,6],2.921)
    tree(-6.642,7.302,12.288)
    tree(5.679,7.922,11.104)
    tree(10.485,9.313,5.426)
  }
}


// Walnut Avenue. Two steep roofs meet above the offset plan. A white
// privacy fence hides the mechanical plant in the inside corner.
const walnutBrick=0x914d41
function walnut(m,b,near){
  m.place(b)
  if(!near){
    m.box(-7.821,-.052,0,19.032,3.753,25.249,walnutBrick,brick)
    gable(m,-7.821,0,19.977,26.302,3.674,4.775,gray,walnutBrick,whiteTrim,brick)
    courses(m,-7.821,.023,12.63,19.009,3.636,walnutBrick)
    // A narrow projecting gable, with a white cross on brick.
    m.box(-7.821,.026,12.997,3.176,7.611,.767,walnutBrick,brick)
    gable(m,-7.821,12.98,3.808,1.131,7.559,.903,gray,walnutBrick,whiteTrim,brick)
    archedPane(m,-7.821,13.472,1.553,1.674,2.284,whiteTrim)
    cross(m,-7.821,5.271,13.482,2.629,whiteTrim,.143)
    for(const s of [-1,1]){
      sash(m,-7.821+s*4.831,1.369,12.697,.747,1.536)
      m.box(-7.821+s*9.481,.035,12.692,.087,3.611,.093,whiteTrim)
    }
    m.place(shift(b,5.451,-2.807,turn))
    m.box(0,-.043,0,19.543,3.346,23.773,walnutBrick,brick)
    gable(m,0,0,20.508,24.692,3.278,4.532,gray,walnutBrick,whiteTrim,brick)
    courses(m,0,.044,11.902,19.541,3.219,walnutBrick)
    entrance(m,2.794,.108,11.973,1.968,2.272,iron)
    for(const x of [.697,4.768])sash(m,x,1.041,11.968,.687,1.327)
    m.box(0,6.333,12.184,.413,.444,.041,white,5)
    m.place(b)
    courses(m,9.538,.022,6.974,15.589,3.226,walnutBrick)
    for(const u of [3.489,7.247,11.059,14.819])sash(m,u,1.425,7.041,.682,1.564)
    m.box(17.288,.012,7.022,.089,3.204,.091,whiteTrim)
    m.place(shift(b,-17.355,0,-turn))
    courses(m,0,.035,.011,25.212,3.612,walnutBrick)
    entrance(m,-5.214,.063,.086,2.148,2.462,iron)
    for(const u of [-10.151,-7.707,-2.287,1.681,5.631,9.512])sash(m,u,1.273,.072,.734,1.835)
    m.place(shift(b,0,-12.632,Math.PI))
    courses(m,0,.017,.011,34.617,3.169,walnutBrick)
    for(const u of [-14.323,-10.556,-6.801,-3.082,3.098,7.887,13.23])sash(m,u,1.196,.066,.761,1.714)
    entrance(m,0,.042,.089,2.172,2.397,iron)
    m.place(b)
    for(const x of [4.811,7.219])vent(m,x,.024,9.225,1.72,1.567,1.831)
    m.box(5.832,.056,11.079,6.214,1.532,.104,whiteTrim,63)
    m.box(8.876,.056,9.758,.106,1.532,2.681,whiteTrim,63)
    for(const x of [2.781,4.821,6.861,8.878])m.box(x,.04,11.087,.119,1.699,.122,whiteTrim)
    m.box(8.876,.037,8.462,.117,1.733,.119,whiteTrim)
    return
  }
  // White return ducts and the raised post caps visible above the screening.
  for(const x of [4.811,7.219]){
    m.box(x,1.92,8.151,.889,.484,2.436,whiteTrim)
    m.box(x,1.819,9.221,.883,.481,.483,whiteTrim)
  }
  for(const [x,z] of [[2.781,11.087],[4.821,11.087],[6.861,11.087],[8.878,11.087],[8.876,8.462]])
    m.box(x,1.724,z,.164,.069,.164,whiteTrim)
  m.box(9.802,3.185,7.462,15.944,.128,.161,whiteTrim)
  m.box(17.288,3.095,7.249,.091,.101,.525,whiteTrim)
  for(let j=0;j<5;j++){
    shrub(m,10.201+j*1.577,8.14,.981,1.147)
    shrub(m,18.391,6.101-j*1.174,.813,1.107)
  }
  for(const x of [-14.668,-11.737,-1.086])shrub(m,x,14.008,.814,1.118)
  shrub(m,17.888,7.342,1.159,2.015)
  for(const x of [2.623,3.49,4.429,8.574])shrub(m,x,11.637,.379,.315)
  m.box(5.619,.046,9.177,7.435,.045,4.104,0xcac0ae,0,73)
  m.box(13.753,.027,8.287,7.722,.061,2.572,0xdbd0b7,0,73)
  m.box(18.61,.027,4.097,2.662,.061,7.983,0xdbd0b7,0,73)
  m.box(-7.83,.026,14.105,18.898,.054,2.731,0xe1d7bf,0,73)
  for(const x of [-10.576,-4.237]){
    m.box(x,0,14.139,.145,1.634,.154,0x584534)
    shrub(m,x,14.139,1.776,3.089,1.444)
  }
}
const walnutChurch={
  x:-1253.97,z:1116.1,angle:-.06944,open:true,draw:walnut,
  collide(solid){
    solid(-7.821,0,19.032,25.249)
    solid(-7.821,12.997,3.176,.767)
    solid(5.451,-2.807,23.773,19.543)
    solid(5.831,9.207,6.192,3.748)
  },
  plan({area,row,walk}){
    // The through lane is behind the church, with driveways from both roads.
    area(-31.805,-4.847,21.108,25.413,-.008)
    area(-35.725,10.821,6.837,15.491,-1.102)
    area(-6.109,-24.992,48.591,18.483,-.019)
    area(-25.564,-18.428,11.434,20.261,-.801)
    area(29.634,-6.979,8.966,45.819,.719)
    area(20.733,-8.838,5.421,16.996)
    walk(-19.795,-5.218,5.48,2.614)
    walk(0,-14.666,3.023,4.678)
    walk(20.842,-5.599,7.844,2.598)
    row(-37.721,-5.862,7,turn,[],2.992)
    row(-24.319,-2.196,6,-turn,[2],2.883,1)
    row(-6.154,-31.647,12,0,[1,5],2.974)
    row(-5.769,-18.789,10,Math.PI,[1,6],2.873,3)
  }
}

// The lettering follows an arc above the cross on the buff front wall.
function calvaryLettering(c,w,h){
  const letters='Calvary Christian Center'
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#262329'
  c.font='bold '+h*.336+'px Georgia, serif'
  for(const [j,letter] of [...letters].entries()){
    const u=(j/(letters.length-1)-.5)*.942
    c.save()
    c.translate(w*(.5+u),h*(.203+u*u*2.441))
    c.rotate(Math.atan(u*4.882*h/w))
    c.fillText(letter,0,0,w*.041)
    c.restore()
  }
}
const sand=0xd2b987,roofGray=0xbdb7ad
function calvary(m,b,near){
  m.place(b)
  const mid=-2.906
  if(!near){
    m.box(mid,-.083,3.711,26.663,10.312,34.121,red,brick)
    courses(m,mid,.052,20.784,26.654,10.152,red)
    gable(m,mid,3.712,27.801,35.034,10.186,4.553,roofGray,red,whiteTrim,brick,metal)
    steeple(m,b,mid,9.364,15.108,2.421,9.191,whiteTrim)
    // The five lights sit forward of the brick gable at z=21.069.
    // Continue their four mullions into the sloped head above the transom.
    m.box(mid,9.024,20.915,6.32,1.164,.286,white)
    panes(m,mid,9.064,21.109,6.32,2.636,5,white,2)
    m.face([mid-3.128,11.699,21.164],[mid+3.128,11.699,21.164],[mid,12.741,21.164],null,0,0x475267)
    for(const i of [-1.5,-.5,.5,1.5])m.box(mid+i*1.2512,11.677,21.175,.059,1.064-Math.abs(i)*.417,.069,white)
    const {rod}=sculpture(m,mid,21.175)
    for(const s of [-1,1])rod([s*3.15,11.688,0],[0,12.741,0],.048,.048,white)
    flat(m,mid,21.216,21.027,1.759,8.963,sand,brick,0xb4a27f)
    courses(m,mid,.026,22.107,21.018,8.886,sand)
    cross(m,mid,2.722,22.185,4.602,0x282626,.292)
    m.sign(mid,7.334,22.173,9.163,1.991,calvaryLettering)
    m.box(mid,.016,22.641,10.412,1.572,1.002,red,brick)
    m.box(mid,1.531,22.639,10.558,.125,1.132,0x69423b)
    // The southeast service block and the entrance canopy on the parking side.
    flat(m,-23.094,-.49,12.721,26.394,5.791,red,brick,limestone)
    flat(m,-18.476,-.187,5.743,27.784,6.921,sand,brick,limestone)
    entrance(m,-22.481,.046,12.771,2.733,2.989,white)
    panes(m,-22.481,2.997,12.765,2.722,.754,2,white)
    m.box(10.682,-.036,-2.577,8.645,7.246,21.281,red,brick)
    gable(m,10.663,-2.561,9.359,22.313,7.152,1.964,roofGray,red,whiteTrim,brick,metal)
    m.box(-.96,-.026,-17.451,30.753,5.911,9.342,sand,brick)
    m.place(shift(b,6.517,-17.458,turn))
    gable(m,0,0,10.319,46.984,5.825,2.062,roofGray,sand,whiteTrim,brick,metal)
    m.place(shift(b,14.427,-17.451,turn))
    panes(m,0,.07,0,7.146,4.642,7,iron,2)
    for(const s of [-1,1])entrance(m,s*1.172,.137,.091,2.194,2.903,white)
    m.place(b)
    for(const x of [17.047,28.193])for(const z of [-21.404,-13.381]){
      m.box(x,0,z,.481,5.827,.481,white)
      m.box(x,.021,z,.877,1.546,.868,red,brick)
      m.box(x,1.52,z,.956,.14,.922,limestone)
    }
    m.place(shift(b,15.033,-2.576,turn))
    courses(m,0,.02,.004,21.284,7.139,red)
    entrance(m,0,.109,.084,2.73,3.141,white)
    gable(m,0,1.368,5.129,3.424,3.804,1.296,roofGray,sand,whiteTrim,brick,metal)
    for(const x of [-2.217,2.217])m.box(x,0,2.672,.237,3.901,.236,white)
    return
  }
  for(const s of [-1,1]){
    shrub(m,mid+s*8.307,23.174,1.664,2.089)
    shrub(m,mid+s*11.137,21.792,1.325,1.581)
    shrub(m,mid+s*13.336,18.447,1.48,3.797)
    m.box(mid+s*4.296,1.63,22.592,.065,.552,.063,iron)
    m.box(mid+s*4.296,2.144,22.567,.452,.153,.283,iron)
  }
  m.place(shift(b,15.042,-2.581,turn))
  for(const u of [-8.889,-6.531,-4.184,4.184,6.531,8.889]){
    panes(m,u,1.054,.082,1.457,3.58,2,iron,3)
    shrub(m,u,1.086,1.104,.962)
  }
  m.place(shift(b,-29.477,-.449,-turn))
  courses(m,0,.026,.004,26.399,5.758,red)
  for(let j=-3;j<=3;j++)panes(m,j*3.433,1.391,.077,1.461,2.953,2,white,3)
  m.place(b)
  for(const x of [-26.285,-20.593])vent(m,x,5.944,-2.021)
  lantern(m,-22.131,28.144,6.586)
  lantern(m,31.812,18.124,7.492,true)
}
const calvaryCenter={
  x:1681.78,z:-819.92,angle:2.93964,open:true,draw:calvary,
  collide(solid,post){
    solid(-2.906,3.711,26.663,34.121)
    solid(-2.906,21.216,21.027,1.759)
    solid(-2.906,22.641,10.412,1.002)
    solid(-23.094,-.49,12.721,26.394)
    solid(-18.476,-.187,5.743,27.784)
    solid(10.682,-2.577,8.645,21.281)
    solid(-.96,-17.451,30.753,9.342)
    for(const x of [17.047,28.193])for(const z of [-21.404,-13.381])solid(x,z,.877,.868)
    for(const z of [-4.793,-.359])post(17.699,z,.169)
    post(-22.131,28.144,.287)
    post(31.812,18.124,.287)
  },
  plan({area,row,walk}){
    // A covered drive connects the side entry with the long parking aisles.
    area(22.654,-12.266,8.693,47.241)
    area(33.072,8.432,23.207,7.982)
    area(32.814,-32.938,25.583,8.335)
    area(25.326,17.973,7.917,22.275,.235)
    area(81.063,-26.217,83.105,68.883,.005)
    area(43.706,8.608,7.436,23.041)
    walk(17.962,-2.551,6.856,4.963)
    walk(16.371,-17.424,4.212,9.432)
    walk(-22.409,14.611,3.561,4.209)
    for(const [j,z] of [-6.086,-12.901,-24.828,-31.919,-43.195,-48.788].entries()){
      row(82.382,z,21,j%2?Math.PI:0,j%2?[1,3,6,10,15]:[2,9,13,17],2.988,j<2?5:-1)
    }
  }
}



// Armstrong Lane. The long metal wall is the side of the auditorium. The
// glass entrance turns the corner where the approach lane passes the front.
const aluminum=0xc9cacc,granite=0x686669,cap=0x474546
// The striped access aisle leads straight onto the walk beside the metal wall.
const parkingAisle=2,parkingPitch=3.167
const parkingSigns=Array.from({length:11},(_,i)=>(i-5)*parkingPitch).filter((_,i)=>i!==parkingAisle)
const lotLights=[[-9.085,49.604],[18.831,49.356],[53.356,49.603],
  [86.322,49.426],[58.697,4.546],[90.918,4.389],[102.441,18.957],[57.441,-14.03]]
function southeast(m,b,near){
  m.place(b)
  if(!near){
    flat(m,-.021,-2.708,58.912,39.943,9.975,aluminum,metal,cap)
    flat(m,18.916,18.129,20.891,3.177,9.887,aluminum,metal,cap)
    flat(m,-3.228,19.394,26.413,5.771,9.095,aluminum,metal,cap)
    m.box(-.021,.015,-2.708,59.005,1.185,40.014,granite)
    m.box(-3.228,.017,19.395,26.51,1.182,5.845,granite)
    m.box(18.916,.017,18.129,20.948,1.181,3.214,granite)
    // Scale the corrugations in short sections on every exterior wall.
    for(const [x,z,rotation,w,h] of [[29.463,-1.512,turn,42.272,9.8],[-29.483,-2.708,-turn,39.91,9.88],
      [-.021,-22.699,Math.PI,58.92,9.881],[-22.938,17.277,0,12.928,9.977],
      [-3.228,22.298,0,26.385,9.036],[22.193,19.732,0,14.166,9.794]]){
      m.place(shift(b,x,z,rotation))
      courses(m,0,1.197,.016,w,h-1.202,aluminum,metal,5.072)
      for(const u of [-w*.312,w*.312])m.box(u,5.861,.085,.294,.359,.242,cap)
    }
    m.place(b)
    // The high charcoal surround carries white lettering over a low band
    // of dark glazing. The corner entrance is angled towards the lot.
    flat(m,3.277,22.365,13.542,1.141,7.624,cap,brick,granite)
    panes(m,3.007,.136,23.021,12.556,3.493,8,black,2)
    for(const x of [1.36,5.347])entrance(m,x,.136,23.119,2.492,2.934,iron)
    m.sign(3.158,5.555,22.975,10.798,2.191,{text:'SOUTHEAST',sub:'CHRISTIAN CHURCH',ink:'#faf9f7'})
    m.place(shift(b,12.732,21.969,.367))
    m.box(0,.034,-1.426,6.031,7.591,2.987,cap,brick)
    panes(m,0,.094,.142,5.814,3.534,4,black,2)
    entrance(m,0,.096,.225,2.572,2.868,iron)
    m.place(b)
    m.box(22.274,.013,19.733,14.219,3.617,.228,granite,brick)
    panes(m,22.342,1.07,19.918,10.467,1.529,8,iron,2)
    for(const x of [-3.536,9.948,15.598,28.972])m.box(x,.018,x<11?22.991:20.061,.55,x>20?5.591:7.731,.531,iron)
    for(const [x,z] of lotLights)lantern(m,x,z,9.557,true)
    return
  }
  m.place(shift(b,29.463,-1.478,turn))
  for(const x of parkingSigns){
    m.box(x,.011,1.039,.047,2.34,.045,granite)
    board(m,x,2.077,1.066,.329,.525,{text:'♿',sub:'ACCESSIBLE',paper:'#285b91',border:'#fff'},white,.055)
  }
  for(const u of [-18.773,19.614])entrance(m,u,.046,.071,1.312,2.405,aluminum,false)
  m.place(shift(b,0,-22.711,Math.PI))
  for(const u of [-25.125,-6.231,11.822,24.746])entrance(m,u,.035,.117,1.392,2.431,granite,false)
  m.place(b)
  for(const x of [-15.837,-5.075,16.784,28.55]){
    const z=x>15?20.117:22.619
    m.box(x,.018,z,.128,.991,.116,granite)
  }
  for(const x of [-17.14,-8.857,1.96,12.22])vent(m,x,10.121,-5.431,2.671,2.293,1.196)
  for(const x of [9.402,16.631])shrub(m,x,23.677,.649,.828)
}
const southeastChristian={
  x:-2164.8,z:1681.72,angle:3.10059,open:true,draw:southeast,
  collide(solid,post){
    solid(-.021,-2.708,58.912,39.943)
    solid(18.916,18.129,20.891,3.177)
    solid(-3.228,19.394,26.413,5.771)
    solid(3.277,22.365,13.542,1.141)
    solid(12.22,20.623,6.031,2.987,.367)
    for(const [x,z] of lotLights)post(x,z,.259)
    for(const x of parkingSigns)post(30.502,-1.478-x,.037)
  },
  plan({area,walk,row,tree}){
    const lot=0x868283
    area(75.154,4.034,92.786,40.898,0,lot)
    area(42.199,46.685,141.552,34.883,.003,lot,surface.old,-.019)
    area(-36.001,-1.48,9.738,49.99,0,lot)
    area(3.004,-25.444,74.857,6.028,.005,lot)
    area(38.589,-21.515,8.984,11.486,0,lot)
    walk(-6.91,23.739,45.76,1.377)
    walk(21.107,21.65,17.98,3.206)
    walk(30.504,-1.183,2.436,44.124)
    walk(-21.946,20.41,13.302,5.682)
    row(34.56,-1.478,11,turn,[],parkingPitch,parkingAisle)
    row(79.828,19.066,22,0,[2,7])
    row(79.828,7.528,22,Math.PI,[2])
    row(79.828,1.683,22,0,[])
    row(63.835,-10.837,10,Math.PI,[])
    row(49.389,45.615,35,0,[1,4,28])
    row(49.389,52.936,35,Math.PI,[8,14])
    tree(-20.614,32.911,5.362)
  }
}

export const campusChurches=[bethanyBaptist,walnutChurch,calvaryCenter,southeastChristian]
