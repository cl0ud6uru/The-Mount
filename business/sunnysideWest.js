// Three surveyed Sunnyside Drive lots. Kentucky Phase 3 roof outlines,
// shade and paving guide the plans. Elevations and openings are estimates.
import {shift,turn,shingle,metal,concrete,gable,hip,panel,shrub} from './kit.js'
import {surface} from '../pavement.js'

const trim=0xf1eee3,smoke=0x434744,stone=0xb8ac96
const green=0x425c55,blue=0x34495e,claret=0x7e3934
const elevation=.318

function walls(m,x,z,w,d,h,color,skin){
  m.box(x,-.044,z,w+.034,.367,d+.046,0xaa9d8b,concrete)
  m.box(x,elevation,z,w,h-elevation,d,color,skin)
}
// Turn the end gable toward the side yard. The rake hides the upper edge
// of the wall and leaves room for a full length gutter below the eaves.
function ridge(m,b,x,z,w,d,y,h,tint,face=trim,skin=shingle){
  m.place(shift(b,x,z,turn))
  gable(m,0,0,d,w,y,h,tint,face,trim,16,skin)
  m.place(b)
}
function light(m,x,z){
  m.box(x,1.845,z+.08,.18,.353,.146,smoke)
  m.box(x,1.911,z+.164,.135,.208,.063,0xffe3ab)
  m.box(x,2.183,z+.102,.209,.058,.217,smoke)
}
function windowBay(m,x,z,w,near,accent,sections=1){
  const y=.892,h=1.475
  if(!near){
    m.box(x,y,z+.018,w,h,.101,trim)
    const gap=.057,L=(w-.086)/sections
    for(let j=0;j<sections;j++)
      panel(m,x+L*(j+.5-sections/2),y+.076,z+.077,L-gap,h-.144,sections===3&&j===1?81:87)
    return
  }
  m.box(x,y-.066,z+.074,w+.117,.082,.211,0xdad4c5)
  m.box(x,y+h-.048,z+.058,w+.089,.073,.118,trim)
  if(accent)for(const s of [-1,1]){
    const u=x+s*(w*.5+.163)
    m.box(u,y-.009,z+.04,.272,h+.024,.077,accent,5)
    m.box(u,y+.702,z+.088,.287,.077,.037,accent)
  }
}
function entrance(m,x,z,paint,near){
  if(!near){
    m.box(x,.3,z+.044,1.213,2.266,.138,trim)
    panel(m,x,.359,z+.119,1.026,2.118,0,paint)
    panel(m,x,1.316,z+.133,.754,.954,81)
    return
  }
  for(const s of [-1,1]){
    m.box(x+.205*s,.523,z+.137,.338,.606,.041,paint)
    m.box(x+.38*s,1.291,z+.134,.046,1.019,.049,trim)
  }
  for(const y of [1.29,1.782,2.257])m.box(x,y,z+.142,.792,.049,.038,trim)
  m.box(x+.424,1.178,z+.171,.058,.167,.07,0xb9954e)
  m.box(x,.34,z+.519,1.081,.021,.502,0x5c4f42)
  light(m,x-.854,z)
}
function overhead(m,x,z,w,tint,near,glazed=false){
  if(!near){
    m.box(x,.012,z+.022,w+.217,2.528,.129,trim)
    panel(m,x,.02,z+.093,w,2.367,0,tint)
    m.box(x,.016,z+.129,w,.064,.049,smoke)
    return
  }
  for(const s of [-1,1])m.box(x+s*(w/2+.057),.04,z+.093,.108,2.468,.124,trim)
  for(let j=1;j<=4;j++)panel(m,x,j*.472,z+.102,w,.025,0,0x817e76)
  const n=w<4?4:6
  for(let i=0;i<n;i++){
    const cx=x+w*((i+.5)/n-.5)
    if(glazed){
      panel(m,cx,1.971,z+.108,w/n-.134,.34,0,trim)
      panel(m,cx,2.019,z+.121,w/n-.23,.248,81)
    }
    for(let j=0;j<(glazed?4:5);j++){
      panel(m,cx,.094+j*.472,z+.113,w/n-.115,.328,0,0xb4b0a4)
      panel(m,cx,.105+j*.472,z+.123,w/n-.16,.29,0,tint)
    }
  }
  m.box(x,.698,z+.17,.227,.053,.071,smoke)
}
function downpipe(m,x,z,y){
  m.box(x,.139,z+.077,.085,y-.143,.079,0xdedacf)
  m.box(x,.073,z+.165,.12,.09,.275,0xb5b2aa)
}
function pad(m,x,z,w,d){
  m.box(x,-.041,z,w,.381,d,0xc8beac,concrete,concrete)
}
function path(patch,stations,edge,tints,finish=surface.old){
  const points=stations.map(([z,l,r])=>[[l,z],[r,z]])
  const [,l,r]=stations.at(-1)
  points.push([[l-.738,edge(l-.738)],[r+.766,edge(r+.766)]])
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[c,d]=points[i]
    patch([a,b,d,c],-.008,tints[(i-1)%tints.length],finish)
  }
}
function planting(m,plants){
  for(const p of plants)shrub(m,...p)
}

// The western lot is a single long ridge, with a light double-width
// concrete apron, broad low terrace and the steps at its driveway end.
const terraceBeds=[[-.585,6.787,.564,.568],[.824,6.692,.634,.626],[2.024,6.71,.653,.572],
  [6.376,4.797,.672,.749],[7.979,4.735,.763,.984]]
const terrace={
  x:35.46,z:667.61,angle:.42898,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      walls(m,0,0,16.92,8.75,2.827,0xf4edda,16)
      ridge(m,b,0,0,17.68,9.462,2.81,1.67,0x8f9694)
      pad(m,1.052,5.259,8.102,1.811)
      m.box(-2.21,.007,6.347,1.648,.164,.42,0xc5bba8,concrete,concrete)
      m.box(6.52,3.096,2.468,.231,.897,.231,0xacaba1)
      m.box(6.52,3.957,2.468,.355,.085,.353,smoke)
    }
    overhead(m,-6.061,4.375,3.676,0xe2ded3,near,true)
    entrance(m,-1.82,4.375,green,near)
    for(const [x,w,n] of [[1.221,2.95,3],[4.522,1.361,1],[7.129,1.318,1]])
      windowBay(m,x,4.375,w,near,green,n)
    for(const s of [-1,1]){
      m.place(shift(b,8.46*s,0,s*turn))
      if(s>0)for(const x of [-1.977,1.937])windowBay(m,x,0,1.281,near)
      else windowBay(m,-1.797,0,1.067,near)
      if(!near)panel(m,0,3.134,.229,.841,.53,7,trim)
    }
    m.place(shift(b,0,-4.375,Math.PI))
    for(const x of [-6.348,-3.031,.527,3.617,6.198])windowBay(m,x,0,1.287,near)
    m.place(b)
    if(!near)return
    for(const s of [-1,1]){
      m.box(0,2.698,s*4.718,17.651,.127,.115,trim)
      downpipe(m,s*8.29,4.375,2.807)
    }
    light(m,-3.739,4.375)
    for(const x of [-1.132,.78,2.695,4.641])m.box(x,.34,5.269,.013,.004,1.748,0x9b968a)
    planting(m,terraceBeds)
  },
  plan({patch}){
    const edge=x=>17.867-.06592*x
    path(patch,[[4.31,-9.484,-3.038],[7.423,-9.48,-2.826],[10.948,-9.392,-2.713],
      [14.053,-9.388,-2.481],[16.316,-9.449,-2.267]],edge,[0xccc5b5,0xc6beae],surface.stone)
    patch([[-3.61,6.348],[-1.295,6.348],[-1.283,7.48],[-3.67,7.48]],.005,0xc2b9aa,surface.stone)
    patch([[-6.314,4.37],[-6.28,4.37],[-6.036,18.204],[-6.071,18.204]],-.004,0x999484,surface.old)
  },
  collide(solid,post){
    solid(0,0,16.92,8.75)
    post(7.979,4.735,.465)
  }
}

// The return at the eastern end is recessed by 2.17 m. Its two lower
// roofs have a narrow valley above the pier between the two openings.
const pairBeds=[[-9.31,5.781,.453,.631],[-7.83,5.746,.574,.654],[-6.492,5.782,.542,.676],
  [-5.239,5.8,.562,.63],[-.994,5.784,.618,.823],[.25,5.744,.51,.607]]
const pair={
  x:58.55,z:651.67,angle:.56711,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      walls(m,-3.85,0,12.1,10.08,2.837,0xf1d4bb,8)
      walls(m,6.06,-1.09,7.72,7.92,2.695,0xdccdb7,16)
      ridge(m,b,-3.85,0,12.812,10.792,2.823,1.76,0x696f73,0xe5d9bf)
      for(const [x,w,color] of [[4.104,3.902,0x808485],[8.188,4.206,0x777c7e]])
        gable(m,x,-1.09,w,8.571,2.681,.877,color,0xe0d6c4,trim,16)
      pad(m,-3.08,5.72,2.965,1.435)
      m.box(-2.924,.004,6.647,1.756,.176,.45,stone,concrete,concrete)
      m.box(-6.43,3.851,-2.328,.3,.652,.304,0xb7b4a6)
      m.box(-6.43,4.484,-2.328,.397,.08,.406,smoke)
      m.box(-10.412,.006,-.52,1.143,.177,1.832,stone,concrete,concrete)
    }
    for(const x of [4.127,7.994])overhead(m,x,2.87,3.238,0xccc3ad,near)
    windowBay(m,-7.374,5.04,2.916,near,0x5b4d3c,3)
    windowBay(m,.567,5.04,1.563,near,0x5b4d3c)
    entrance(m,-3.169,5.04,claret,near)
    m.place(shift(b,-9.9,0,-turn))
    windowBay(m,2.769,0,1.324,near)
    if(!near){
      m.box(-.52,.171,.04,1.105,2.204,.104,trim)
      panel(m,-.52,.197,.104,.968,2.089,68)
      panel(m,0,3.213,.202,.85,.636,7,trim)
    }
    m.place(shift(b,9.92,-1.09,turn))
    windowBay(m,1.7,0,1.159,near)
    m.place(shift(b,0,-5.04,Math.PI))
    for(const x of [-.298,2.473,5.236,8.189])windowBay(m,x,0,1.423,near)
    m.place(b)
    if(!near)return
    planting(m,pairBeds)
    for(const x of [-9.747,2.041])downpipe(m,x,5.04,2.769)
    for(const x of [4.127,7.994])panel(m,x,2.802,3.044,.585,.289,5,0xb8ad96)
    light(m,6.065,2.87)
    m.box(-3.85,2.716,5.375,12.81,.127,.143,trim)
    m.box(6.061,2.601,-1.092,.077,.089,8.582,smoke)
    for(const x of [-4.413,-1.713]){
      m.box(x,.337,6.233,.076,.903,.079,smoke)
      m.box(x,1.204,5.677,.079,.069,1.23,smoke)
      for(let i=0;i<5;i++)m.box(x,.352,5.219+i*.207,.032,.854,.032,smoke)
    }
  },
  plan({patch,tree}){
    const edge=x=>20.204+.0524*x
    path(patch,[[2.822,2.292,9.972],[6.421,2.307,9.72],[10.196,2.389,9.238],
      [14.224,2.433,8.813],[18.17,2.584,8.58]],edge,[0xb2aaa0,0xbaafa3])
    patch([[-3.555,6.76],[-2.298,6.76],[-2.225,9.064],[-3.468,10.158]],.004,0xbcb09e,surface.stone)
    patch([[-3.468,10.158],[-2.225,9.064],[2.562,10.016],[2.678,11.235]],.004,0xbcb09e,surface.stone)
    // Leaf-off outline over the two paths. Keep both accessible on foot.
    tree(-.844,8.341,8.02,0,.82)
  },
  collide(solid,post){
    solid(-3.85,0,12.1,10.08)
    solid(6.06,-1.09,7.72,7.92)
    for(const x of [-4.413,-1.713])solid(x,5.677,.092,1.23)
    post(-.994,5.784,.36)
  }
}

// The pale west roof sits low against the return. A short transverse
// ridge and a clipped end on the longer roof step around the front walk.
const elbowBeds=[[-1.134,6.344,.553,.754],[.185,6.358,.703,.797],[1.503,6.313,.532,.695],
  [6.207,6.211,.621,.826],[7.611,6.269,.733,.713],[8.905,6.221,.534,.9]]
const elbow={
  x:82.21,z:636.41,angle:.41624,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      walls(m,3.885,1.61,10.97,7.94,2.967,0xeee6d6,16)
      walls(m,-.11,-3.97,2.98,3.22,2.954,0xe7d8c0,16)
      walls(m,-5.49,-.97,7.78,9.22,2.679,0xebe5d9,16)
      hip(m,3.885,1.61,11.751,8.662,3.057,1.723,0x8c9192,shingle,trim)
      gable(m,-.094,-2.043,3.773,7.642,2.94,1.531,0x818587,trim,trim,16)
      ridge(m,b,-5.504,-.97,8.431,9.945,2.66,1.173,0xb8bbb5,0xd9d8d1,metal)
      pad(m,4.152,6.269,2.733,1.483)
      m.box(4.021,.005,7.241,1.659,.173,.485,0xbdb39f,concrete,concrete)
      for(const x of [4.98,7.065])m.box(x,3.439,-.287,.178,.831,.181,0x8a8681)
      m.box(5.876,3.739,2.979,.287,.872,.283,0xdfd8c8)
      m.box(5.876,4.589,2.979,.356,.068,.35,smoke)
    }
    overhead(m,-5.484,3.64,5.625,0xe4dfd3,near,true)
    windowBay(m,.816,5.58,2.227,near,blue,2)
    windowBay(m,7.304,5.58,2.203,near,blue,2)
    entrance(m,4.021,5.58,blue,near)
    m.place(shift(b,9.37,1.61,turn))
    for(const x of [-1.957,1.812])windowBay(m,x,0,1.199,near)
    m.place(shift(b,-9.38,-.97,-turn))
    windowBay(m,-2.287,0,1.208,near)
    if(!near)panel(m,0,2.949,.169,.633,.391,5,trim)
    m.place(shift(b,0,-2.36,Math.PI))
    for(const x of [-7.68,-4.661,-2.435])windowBay(m,x,0,1.313,near)
    m.place(shift(b,0,-5.58,Math.PI))
    windowBay(m,.031,0,1.335,near)
    m.place(b)
    if(!near)return
    planting(m,elbowBeds)
    for(const x of [-1.449,9.218])downpipe(m,x,5.58,2.956)
    downpipe(m,-9.224,3.64,2.652)
    for(const x of [-8.783,-2.145])light(m,x,3.64)
    m.box(-5.504,2.559,3.981,8.406,.139,.117,trim)
    for(const s of [-1,1])m.box(4.13+s*1.314,.341,6.534,.224,.197,.229,0xb5aa9b,concrete)
  },
  plan({patch}){
    const edge=x=>21.942-.09876*x
    path(patch,[[3.595,-11.182,-2.51],[6.248,-10.287,-2.62],[8.491,-8.975,-2.687],
      [11.98,-6.786,-2.564],[16.643,-6.245,-2.025],[20.069,-6.115,-1.755]],edge,[0x656769])
    patch([[-11.182,3.595],[-9.408,3.595],[-9.356,-.531],[-11.193,1.294]],-.008,0x656769,surface.old)
    patch([[-3.115,7.712],[3.085,7.409],[3.202,8.582],[-3.144,8.904]],.004,0xc4b8a4,surface.stone)
    patch([[3.085,7.409],[4.872,7.396],[4.952,8.413],[3.202,8.582]],.004,0xc4b8a4,surface.stone)
  },
  collide(solid,post){
    solid(3.885,1.61,10.97,7.94)
    solid(-.11,-3.97,2.98,3.22)
    solid(-5.49,-.97,7.78,9.22)
    post(8.905,6.221,.329)
  }
}

export const sunnysideWest=[elbow,pair,terrace]
