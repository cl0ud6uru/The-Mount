import {turn,shift,white,black,iron,steel,brick,concrete,metal,panes,entrance,
  board,courses,gable,lantern,vent,bollard,shrub} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'

// The long wall faces West Street. Old Mill Road looks across the parking
// lot at the short end with the white medallion and double exit doors.
const charcoal=0x343439,graphite=0x24242a,gray=0xa29f9e,gravel=0xddcdb8
const pillars=[[-12.245,1.304],[-5.929,.774],[-2.376,1.195]]
const arcade=[-1.238,3.128,7.518,11.872]
const guards=[27.226,28.331,29.443]
const reserved=[6.87,12.842]
const islands=[[3.294,39.118,3.292,11.362],[53.562,15.162,11.577,3.285],[74.376,-8.881,11.585,3.473]]

function kids(c,w,h){
  type(c,'CROSSROADS',w*.311,h*.586,w*.608,h*.462,'#faf9f7','bold 1em Arial')
  const letters=[
    ['K',.691,.482,.115,.911,-.094,'#62c6eb'],
    ['i',.769,.469,.042,.885,-.071,'#cae470'],
    ['d',.841,.501,.112,.842,.057,'#fd965b'],
    ['s',.947,.569,.094,.743,.157,'#d57fbc']
  ]
  for(const [letter,x,y,a,b,r,ink] of letters){
    c.save()
    c.translate(w*x,h*y)
    c.rotate(r)
    type(c,letter,0,0,a*w,b*h,ink,'900 1em Arial Black, Arial')
    c.restore()
  }
}
function welcome(c,w,h){
  for(const [i,l] of [...'WELCOME'].entries())
    type(c,l,w*.5,h*(i+.5)/7,w*.918,h*.129,'#fff','bold 1em Arial')
}
function churchName(c,w,h){
  type(c,'CHURCH OF THE',w*.5,h*.266,w*.981,h*.446,'#fff','bold 1em Arial')
  type(c,'CROSSROADS',w*.422,h*.752,w*.821,h*.454)
}
function light(m,x,y,z){
  m.box(x,y,z,.224,.246,.228,graphite)
  m.box(x,y-.035,z+.033,.204,.043,.147,0xffefcc,0,0,true)
}
function serviceDoor(m,x,z,w,h=2.25){
  const n=w>1.46?2:1
  m.box(x,.016,z,w+.12,h+.116,.118,0x57575b)
  for(let i=0;i<n;i++)m.box(x+(i+.5-n*.5)*w/n,.039,z+.058,w/n-.019,h,.061,0xb6b8b6)
  m.box(x+(n===1?-w*.359:.076),1.027,z+.117,.071,.141,.055,iron)
  m.box(x,h+.085,z+.043,w+.145,.076,.172,steel)
}

function westDoors(m){
  // Two high black parapets bookend a lower continuous shelter. The first
  // is open beneath the Kids letters, with two different spans between piers.
  m.box(-7.338,3.418,17.632,11.144,3.852,4.654,charcoal,16,3,true)
  m.box(-7.338,7.235,17.632,11.216,.109,4.745,graphite)
  for(const [x,w] of pillars){
    m.box(x,.009,19.526,w,3.421,.854,charcoal,16)
    m.box(x,.018,19.526,w+.025,.127,.873,graphite)
  }
  m.sign(-7.061,4.248,19.988,8.308,1.516,kids)
  entrance(m,-4.289,.029,15.627,2.14,2.723,0x414149)
  panes(m,-2.808,.195,15.634,.786,2.557,1,white,2)
  m.box(5.247,3.393,17.144,14.314,1.376,3.951,graphite,16,3,true)
  for(const x of arcade)m.box(x,.008,18.819,.173,3.431,.179,iron)
  m.sign(5.178,4.043,19.153,13.197,.89,{text:'CHURCH OF THE CROSSROADS',font:'bold 1em Arial'})
  m.box(13.739,-.024,17.665,3.402,6.913,5.121,charcoal,16)
  m.box(13.739,6.862,17.665,3.488,.107,5.233,graphite)
  m.sign(13.737,3.849,20.254,.675,5.236,welcome)
  for(const x of [8.887,10.968])entrance(m,x,.029,15.634,2.069,2.889,0x4e4f50)
  for(const x of [-30.548,-24.841,-19.158,-13.311,2.279,17.273,22.953,30.57])
    m.box(x,.008,15.631,.123,5.111,.157,iron)
  serviceDoor(m,-14.896,15.629,1.153)
  for(const x of [-14.875,18.931,27.54])light(m,x,2.811,15.663)
  for(const x of [27.637,28.544]){
    m.box(x,.791,15.73,.811,1.448,.364,0xb5b6b1)
    m.box(x,.035,15.789,.089,.767,.112,steel)
  }
  for(const x of guards)bollard(m,x,16.73,0xf9cc49)
  // Roof lighting is recessed in the underside of the canopy.
  for(const x of [-9.149,-4.132,1.42,5.614,9.816])
    m.box(x,x<0?3.38:3.36,17.759,.418,.052,.401,0xfff6d7,0,0,true)
}
function oldMillEnd(m,b){
  m.place(shift(b,30.88,0,turn))
  m.box(-5.126,3.853,.176,21.766,2.316,.572,charcoal,16)
  m.box(-5.126,6.125,.176,21.863,.122,.641,graphite)
  m.box(-15.709,-.023,.17,.596,3.911,.571,charcoal,16)
  m.box(.488,-.038,.168,10.524,3.899,.571,charcoal,16)
  serviceDoor(m,-14.302,.071,1.669,2.788)
  serviceDoor(m,-11.878,.071,1.714,2.786)
  serviceDoor(m,9.036,.071,1.954)
  for(const [x,y] of [[-13.136,3.064],[6.727,3.518],[8.968,2.566]])light(m,x,y,.096)
  const medallion=sculpture(m,-9.777,.025)
  medallion.rod([0,2.953,0],[0,2.953,.147],.829,.829,graphite,32)
  medallion.rod([0,2.953,.148],[0,2.953,.202],.755,.755,0xe9e9e7,32)
  m.sign(-6.938,2.959,.161,4.069,1.261,churchName)
  m.place(b)
}
function bed(m,x,z,w,d){
  m.box(x,.015,z,w,.123,d,0xc5bcae,concrete)
  m.box(x,.132,z,w-.262,.029,d-.262,gravel,0,73)
}
function parkingDetails(m,b){
  // The blue sleeves flank the striped aisle, on the seam between rows.
  for(const x of reserved){
    m.place(shift(b,x,39.118,Math.PI))
    m.box(0,-.02,0,.162,.96,.162,0x498fcc)
    m.box(0,.94,0,.051,.927,.055,steel)
    board(m,0,1.696,.049,.379,.509,{text:'♿',ink:'#fff',paper:'#254b86',border:'#fff'},steel,.049)
  }
  // Flush channel across the concrete apron at the south Old Mill exit.
  m.place(shift(b,81.06,41.79,-.03))
  m.box(0,-.006,0,.221,.032,8.19,iron)
  for(let i=-31;i<=31;i++){
    const z=i*.13
    m.face([-.11,.031,z+.024],[.11,.031,z+.024],[.11,.031,z-.024],[-.11,.031,z-.024],0,steel)
  }
  m.place(b)
}
function crossRoads(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.042,0,61.752,5.219,31.11,gray,62)
    m.box(-7.086,3.381,15.531,47.571,1.814,.131,charcoal,16)
    m.box(0,5.11,15.565,61.778,.146,.232,graphite)
    m.place(shift(b,0,0,turn))
    gable(m,0,0,31.431,61.981,5.163,.539,0x9e9fa2,gray,graphite,62,metal)
    m.place(b)
    for(const x of [-22.492,-15.271,8.917,19.469])
      vent(m,x,5.506,5.338,1.901,1.955,.861)
    westDoors(m)
    oldMillEnd(m,b)
    m.place(shift(b,0,-15.567,Math.PI))
    for(const x of [-22.828,6.441,28.175]){
      serviceDoor(m,x,.067,1.24)
      light(m,x,2.786,.092)
    }
    m.place(b)
    for(const p of islands)bed(m,...p)
    lantern(m,3.318,38.678,9.673,true)
    lantern(m,53.767,15.083,9.468,true)
    m.box(74.37,.138,-8.978,.689,1.659,.583,0xbbbbb3)
    return
  }
  parkingDetails(m,b)
  bed(m,-23.266,17.794,14.216,4.528)
  bed(m,21.091,16.617,9.624,2.218)
  bed(m,32.186,1.664,2.517,17.267)
  for(let i=0;i<10;i++)shrub(m,-29.167+i*1.323,18.441+.469*Math.sin(i*1.18),.714,.685+.227*Math.cos(i),.141)
  for(let i=0;i<9;i++)shrub(m,32.196+.306*Math.sin(i),-5.934+i*1.795,.804,.741+.279*Math.sin(i*3.616),.141)
  for(const x of [17.03,18.62,20.11,22.36,23.74,25.09])shrub(m,x,16.663,.744,.835,.143)
  for(const x of [70.163,72.099,76.854,78.714]){
    for(const z of [-9.718,-8.221])shrub(m,x,z,.724,.867,.137)
  }
  for(const x of [49.572,51.101,56.422,57.835])shrub(m,x,14.908,.746,1.091,.134)
}

const crossroads={
  x:411.05,z:-129.56,angle:-.59195,draw:crossRoads,outline:[0,0,61.752,31.11],
  collide(solid,post){
    for(const [x,w] of pillars)solid(x,19.526,w,.854)
    for(const x of arcade)post(x,18.819,.109)
    solid(13.739,17.665,3.402,5.121)
    solid(31.113,-.488,.453,10.524)
    for(const x of guards)post(x,16.73,.098)
    for(const x of reserved)post(x,39.118,.105)
    post(3.318,38.678,.264)
    post(53.767,15.083,.264)
    solid(74.37,-8.978,.689,.583)
  },
  plan({area,row,tree,walk}){
    const tint=0x68686a
    // The mapped through road passes between the building and the bays.
    // Both Old Mill exits stay open, as does the connector behind the hall.
    area(-2.91,34.752,95.786,39.362,0,tint)
    area(57.531,16.888,53.762,65.421,0,tint)
    area(-40.243,-3.075,19.244,47.277,0,tint)
    area(-.221,-20.164,84.945,9.688,0,tint)
    area(-29.857,-27.319,22.761,9.965,-.625,tint)
    area(-37.082,51.458,8.581,12.311,0,tint)
    area(81.738,42.104,12.819,10.118,-.213,tint)
    walk(81.06,41.79,4.397,8.21,-.03)
    walk(.291,17.817,33.688,4.988)
    walk(22.969,16.156,15.676,1.358)
    walk(31.528,.082,1.351,31.301)
    row(-13.852,36.214,10,0,[1,3],2.941)
    row(-13.852,42.067,10,Math.PI,[2,7],2.941)
    row(17.321,36.214,8,0,[3,4,7],2.986,1)
    row(17.321,42.067,8,Math.PI,[0,3],2.986)
    row(-34.736,1.184,11,turn,[1,4,8],2.954)
    row(50.587,.926,8,turn,[3],2.961)
    row(56.534,.926,8,-turn,[1,6],2.961)
    row(76.372,5.639,8,turn,[0,5],2.971)
    tree(3.196,35.394,4.404)
    tree(-26,18.069,4.276)
    tree(19.148,16.426,3.551)
    tree(32.221,-5.334,3.474)
    tree(56.082,15.371,4.23)
  }
}

// The road side of the smaller Wales Run sanctuary is a closed gable.
// Its cross is fixed to a pale inset, between the two brick shoulders.
const russet=0xa6624a,wood=0x704839
function endCross(m){
  m.box(0,.021,10.012,2.669,4.571,.215,0xf6f5ee,63)
  m.face([-1.335,4.588,10.123],[1.335,4.588,10.123],[0,5.109,10.123],null,0,white)
  m.box(0,1.072,10.191,.145,3.788,.132,wood)
  m.box(0,3.907,10.197,1.811,.149,.138,wood)
  for(const x of [-.741,0,.742])m.box(x,3.959,10.276,.026,.026,.021,iron)
}
function powerPole(m){
  const {rod}=sculpture(m,10.126,-17.293)
  rod([0,0,0],[0,10.561,0],.136,.085,0x857361,8)
  rod([-.307,8.363,0],[-.307,9.097,0],.21,.21,steel,8)
  rod([-.308,8.644,0],[.396,8.644,0],.061,.061,iron)
  const lamp=sculpture(m,5.808,9.627)
  m.box(5.785,2.772,9.627,.112,.173,.158,steel)
  lamp.rod([0,2.859,0],[.16,3.619,0],.033,.029,steel)
  lamp.rod([.16,3.619,0],[.622,3.796,0],.029,.026,steel)
  lamp.rod([.622,3.796,0],[.622,3.686,0],.063,.156,black,8)
  lamp.rod([.622,3.688,0],[.622,3.547,0],.114,.088,white,8)
}
function hoop(m,b){
  m.place(shift(b,27.529,17.462,-turn))
  const {rod}=sculpture(m,0,0)
  rod([0,.004,0],[0,2.987,0],.068,.068,iron,8)
  for(const s of [-1,1])rod([0,2.789,0],[.636*s,3.338,.546],.033,.033,iron)
  m.box(0,2.843,.598,1.821,1.069,.109,iron)
  m.box(0,2.893,.654,1.72,.96,.027,0xbcbeba)
  m.box(0,3.013,.684,.605,.457,.019,0x943622)
  m.box(0,3.041,.701,.545,.401,.012,0xbcbeba)
  m.box(0,3.024,.778,.163,.05,.2,iron)
  const rim=i=>[.231*Math.sin(Math.PI*i/6),3.048,1.106+.231*Math.cos(Math.PI*i/6)]
  for(let i=0;i<12;i++)rod(rim(i),rim(i+1),.014,.014,0x9f4529,5)
  m.place(b)
}
// The two-post board is visible from the southwest. No legend is readable.
const roadside=[40.782,37.401,1.289]
function noticeBoard(m,b){
  m.place(shift(b,...roadside))
  m.box(0,.585,0,1.728,1.051,.121,white,0,0,true)
  m.box(0,1.622,0,1.821,.064,.229,0x9b9d99)
  for(const s of [-1,1]){
    m.box(.789*s,-.014,0,.119,1.646,.164,white)
    m.box(0,.647,.064*s,1.438,.933,.015,0xd6d4c8)
    for(let j=0;j<5;j++)m.box(0,.755+.174*j,.073*s,1.442,.017,.011,0xb1b3ac)
  }
  m.place(b)
}
function walesRun(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.031,0,10.81,2.931,19.79,russet,brick)
    gable(m,0,0,11.465,20.465,2.897,2.212,0xaaa7a4,russet,white,brick)
    for(const s of [-1,1]){
      m.place(shift(b,0,9.895*s,s>0?0:Math.PI))
      courses(m,0,.008,.012,10.81,2.889,russet)
      m.place(shift(b,5.405*s,0,s*turn))
      courses(m,0,.008,.012,19.79,2.889,russet)
      m.box(0,2.792,.145,20.43,.108,.295,white,0,0,true)
      m.box(0,2.769,.326,20.438,.148,.128,white)
      for(const x of [-9.804,9.804]){
        m.box(x,.047,.079,.096,2.764,.092,white)
        m.box(x,2.738,.214,.102,.086,.346,white)
        for(const y of [.463,2.264])m.box(x,y,.069,.121,.05,.141,white)
      }
      for(const u of [-5.661,-.738,4.186]){
        panes(m,u,.993,.078,.655,1.592,1,white,1,71)
        m.box(u,.897,.119,.778,.106,.191,white)
      }
    }
    m.place(shift(b,0,-9.895,Math.PI))
    entrance(m,0,.036,.093,1.941,2.181,white)
    light(m,0,2.488,.103)
    m.place(b)
    endCross(m)
    powerPole(m)
    hoop(m,b)
    noticeBoard(m,b)
    return
  }
  m.box(.059,.024,10.741,2.923,.075,1.25,0x5a4337)
  for(let i=-1;i<=1;i++)shrub(m,i*.868,10.769,.647,1.463+.109*Math.cos(i*3),.091)
  for(const x of [5.569,8.425,11.281])m.box(x,.003,-9.423,.033,.678,.033,iron)
  m.box(8.425,.663,-9.423,5.748,.035,.036,iron)
}
const riverLife={
  x:-2669.17,z:5.87,angle:-2.12033,draw:walesRun,
  collide(solid,post){
    solid(0,10.009,2.669,.218)
    solid(8.425,-9.423,5.748,.044)
    post(10.126,-17.293,.139)
    post(27.529,17.462,.076)
    solid(roadside[0],roadside[1],1.741,.177,roadside[2])
  },
  plan({area,row,walk,tree}){
    const tint=0x96958d
    area(13.669,31.774,6.933,21.331,-.072,tint)
    area(14.974,20.551,7.216,10.863,-.441,tint)
    // Leave the strip between the windows and the low rail in grass.
    // The driveway widens beside the hoop, ahead of the first parked car.
    area(19.672,4.681,15.828,32.779,0,tint)
    area(7.926,-13.714,23.998,5.765,0,tint)
    walk(7.161,-10.902,16.632,1.979)
    row(24.622,-.421,6,turn,[3,5],2.824,4)
    tree(-6.783,33.129,9.857)
    tree(29.673,40.861,11.571)
  }
}

export const crossroadsChurch=[crossroads,riverLife]
