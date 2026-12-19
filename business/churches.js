import {shift,turn,white,iron,black,brick,shingle,concrete,panel,panes,
  gable,courses,bollard,shrub,flagpole,entrance,metal} from './kit.js'
import {surface} from '../pavement.js'
import {fanlight,sash,handrail,ramp,steps,steeple} from './sanctuary.js'
import {sculpture} from '../sissyPatio.js'

const chalk=0xf8f5ed,pewter=0x76767c,graphite=0x606a7b,weathered=0x786b62
const asphalt=0x827e79

// 221 S Bardstown. The survey lists this as a church. The entrance in the
// photographs has a street number, with no confirmed congregation.
function bardstown(m,b,near){
  m.place(b)
  if(!near){
    // The original dark painted brick front projects beyond a lower white
    // extension. The long two-storey rear wing has a perpendicular ridge.
    m.box(-1,-.074,2.722,9.94,3.328,18.886,graphite,brick)
    courses(m,-1,.055,12.174,9.94,3.188,graphite)
    gable(m,-1,2.677,10.797,19.81,3.225,2.176,weathered,graphite,chalk,brick)
    m.box(-1,.018,12.177,9.94,.14,.063,0x716255)
    m.box(6.54,-.05,2.496,5.36,3.474,18.78,0xffffff,16)
    courses(m,6.55,.055,11.895,5.314,3.36,0xffffff,16)
    const a=[-1,5.489,12.073],q=[9.567,3.37,12.073]
    m.face(a,q,[q[0],q[1],-7.58],[-1,a[1],-7.58],shingle,weathered)
    m.face([-1,3.373,11.89],[9.38,3.373,11.89],[-1,5.413,11.89],null,16,0xffffff)
    m.face([a[0],a[1]-.117,a[2]],[q[0],q[1]-.117,q[2]],q,a,0,chalk)
    m.box(9.392,3.211,2.247,.38,.163,19.68,chalk)
    m.place(shift(b,.016,-9.377,turn))
    m.box(0,-.075,0,5.74,5.763,22.142,0xffffff,16)
    gable(m,0,0,6.396,22.96,5.65,1.269,weathered,0xffffff,chalk,16)
    m.place(b)
    for(const s of [-1,1]){
      sash(m,-1+s*3.682,1.405,12.24,1.007,1.088,chalk,s>0)
      m.box(-1+s*4.961,.035,12.238,.095,3.134,.105,chalk)
      m.box(-1+s*1.769,.039,14.405,.146,2.707,.148,chalk)
      m.box(-1+s*1.769,.028,14.405,.245,.143,.241,white)
      sash(m,s*10.024,4.275,-6.456,1.055,.998)
    }
    m.box(-1,.009,13.402,2.396,.263,2.563,white,concrete,concrete)
    ramp(m,-1,.272,14.68,2.396,1.993)
    gable(m,-1,13.357,4.467,2.908,2.747,.992,weathered,chalk,chalk,63)
    m.box(-1,2.598,14.574,3.794,.185,.202,chalk)
    m.box(-1,.271,12.236,2.369,2.429,.192,white)
    m.box(-1,.261,12.349,1.893,2.108,.07,0x7d7c75)
    for(const x of [-1.463,-.537]){
      m.box(x,.285,12.391,.909,2.073,.085,chalk)
      fanlight(m,x,1.964,12.439,.267)
    }
    // Freestanding garden shed to the left of the portico.
    m.box(-6.192,.008,14.571,2.066,1.789,1.812,0xa5998a)
    gable(m,-6.192,14.571,2.234,2.053,1.767,.565,0x504944,0xa89e8d,0x514940)
    for(const x of [-6.549,-5.835]){
      m.box(x,.034,15.493,.701,1.708,.061,0x524e4d)
      panes(m,x,1.477,15.546,.61,.244,2,iron)
    }
    return
  }

  // Recessed leaves, dark iron handles and short railings on the landing.
  for(const s of [-1,1]){
    const x=-1+s*.463
    for(const y of [.49,1.188])for(const t of [-1,1]){
      m.box(x+t*.17,y,12.438,.28,.516,.019,0xd9d7cd)
      m.box(x+t*.17,y+.023,12.45,.235,.462,.022,chalk)
    }
    m.box(-1+s*.079,.91,12.499,.034,.275,.068,iron)
    m.box(-6.192+s*.058,.762,15.572,.045,.178,.08,iron)
    handrail(m,-1+s*1.148,.265,13.493,2.302,.877)
    m.box(-1+s*2.101,.001,12.423,.068,2.712,.072,white)
  }
  m.box(-1.463,1.409,12.477,.509,.358,.019,0x767983)
  m.sign(-1,2.69,14.685,.478,.161,{text:'221',ink:'#313337'})
  for(const [x,y,z] of [[-1,2.97,14.693],[3.96,3.88,11.943],[9.013,3.08,11.942]]){
    m.box(x,y,z,.24,.261,.144,iron)
    m.box(x,y-.027,z,.189,.03,.126,0xffedb2,0,0,true)
  }
  // Timber landscape ties, condensers and conduits along the white wing.
  m.box(5.282,.022,13.057,8.891,.063,1.843,0x554230)
  for(const [x,w,n] of [[3.31,1.28,2],[5.19,2.44,4],[7.27,1.68,2],[8.97,1.68,3]])
    for(let j=0;j<n;j++)m.box(x,.025+j*.112,13.899,w,.109,.158,j%2?0x9f8d75:0x8b775f)
  for(const [x,h] of [[4.683,1.083],[7.162,.731]]){
    m.box(x,.078,12.387,1.143,h,.549,0xd7d4ca)
    panel(m,x,.157,12.669,.691,h-.121,6)
    m.box(x+.205,.526,11.948,.055,x<5?3.084:1.908,.067,iron)
  }
  for(const x of [1.162,5.841,6.138,9.135])shrub(m,x,12.982,.319,1.464,.061)
  for(const x of [-4.479,-3.74,.638,2.344,2.933,3.544,8.312])shrub(m,x,13.209,.373,.307,.024)
  m.box(-11.15,.028,13.037,4.704,.094,2.554,0xccc9be)
  for(const x of [-13.203,-11.844,-10.475,-9.112])bollard(m,x,14.13,0xe6b959,.111)
  for(const x of [-10.75,-10.052]){
    m.box(x,.112,12.92,.111,.614,.14,pewter)
    m.box(x,.603,12.92,.674,1.004,.429,0xaeafb2)
    m.box(x-.207,.997,13.159,.037,.209,.042,iron)
  }
  m.box(-8.926,.012,9.92,1.292,1.21,2.529,0x4f5354,5)
  for(const [x,z,a,w] of [[9.22,2.661,turn,18.247],[-5.97,2.689,-turn,18.796],[.016,-12.247,Math.PI,22.081]]){
    m.place(shift(b,x,z,a))
    if(a===Math.PI)for(const y of [1.14,4.191])for(let i=-3;i<=3;i++)sash(m,i*2.967,y,.046,1.059,1.087)
    else for(const u of [-w*.483,w*.483])m.box(u,.02,.045,.093,3.185,.094,chalk)
  }
}
const bardstown221={
  x:459.68,z:334.7,angle:2.64634,draw:bardstown,open:true,
  collide(solid,post){
    solid(-1,2.722,9.94,18.886)
    solid(6.54,2.496,5.36,18.78)
    solid(.016,-9.377,22.142,5.74)
    solid(-6.192,14.571,2.066,1.812)
    for(const s of [-1,1]){
      solid(-1+s*1.148,13.493,.09,2.302)
      post(-1+s*1.769,14.405,.124)
    }
    solid(5.282,13.057,8.891,1.843)
    solid(-11.15,13.037,4.704,2.554)
    solid(-8.926,9.92,1.292,2.529)
  },
  plan({area,walk}){
    area(-1.767,26.929,23.374,23.078,-.035,asphalt)
    area(10.904,16.709,3.276,38.387,-.016,asphalt)
    area(-2.082,13.718,22.674,5.316,0,asphalt)
    walk(-1.884,15.065,14.767,1.337)
    // The yellow hatching encloses the mouth of the narrow side lane.
    for(const s of [-1,1])area(10.71+s*1.11,18.68,.104,8.56,0,0xf1ca64,surface.paint,.009)
    for(const z of [14.45,22.91])area(10.71,z,2.22,.104,0,0xf1ca64,surface.paint,.009)
    for(let j=0;j<11;j++)area(10.71,15.17+j*.699,2.322,.102,.357,0xf1ca64,surface.paint,.008)
  }
}


// First Christian, 317 Fairlane Drive. Two survey polygons with slightly
// different axes, linked by the low red-roofed covered walk.
const roseBrick=0xa76e5b,slate=0x777b86,concreteGray=0x969bad
function fairlaneHall(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.043,0,12.2,3.221,29.35,roseBrick,brick)
    gable(m,0,0,12.933,30.079,3.134,3.171,slate,roseBrick,white,brick)
    for(const s of [-1,1]){
      m.place(shift(b,0,s*14.675,s>0?0:Math.PI))
      courses(m,0,0,.007,12.2,3.144,roseBrick)
      m.place(shift(b,s*6.101,0,s*turn))
      courses(m,0,.02,.008,29.345,3.115,roseBrick)
      for(let j=-4;j<=4;j++){
        if(s<0&&j===0)continue
        sash(m,j*3.119,1.031,.044,1.048,1.211)
      }
      if(s<0)entrance(m,.255,.109,.067,1.624,2.292,white)
    }
    m.place(b)
    m.box(0,.013,15.575,5.465,.413,1.821,white,concrete,concrete)
    steps(m,0,.427,16.479,2.143,3,.331)
    m.box(0,.424,14.74,1.839,2.206,.141,0xc5c1b8)
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      m.box(s*.449,.459,14.814,.874,2.119,.056,white)
      rod([s*2.465,.438,16.226],[s*2.465,3.016,16.226],.145,.123,chalk,10)
      for(const y of [.426,2.962])m.box(s*2.465,y,16.226,.346,.097,.343,chalk)
      m.box(s*6.071,.04,14.716,.071,3.098,.087,white)
    }
    gable(m,0,15.449,6.027,2.252,3.082,1.441,slate,0xffffff,white,16)
    m.box(0,2.982,16.35,5.501,.163,.204,white)
    // Small louvred roundel above the secondary pediment.
    rod([0,5.181,14.859],[0,5.181,14.958],.311,.31,chalk,16)
    rod([0,5.181,14.958],[0,5.181,14.967],.25,.25,pewter,16)
    // The roof spans the gap. Pedestrians can cross between the posts.
    m.place(shift(b,-8.315,.282,turn))
    gable(m,0,0,3.195,4.851,2.684,.71,0xa52d39,white,white,16,metal)
    for(const s of [-1,1])m.box(1.289*s,2.479,0,.11,.246,4.709,0x873741)
    m.place(b)
    return
  }
  for(let i=-3;i<=3;i++)m.box(0,5.163+i*.061,14.98,.482-.019*i*i,.029,.025,white)
  m.sign(0,3.064,16.466,.411,.146,{text:'317',ink:'#343434'})
  for(const s of [-1,1]){
    m.box(s*.092,1.315,14.876,.065,.072,.071,pewter)
    m.box(s*1.147,2.141,14.721,.178,.289,.133,iron)
    m.box(s*1.147,2.182,14.791,.158,.201,.069,0xf0e9c8)
    for(const [u,z,r,h] of [[1.677,16.521,.607,.861],[3.69,15.569,.845,.976],[5.673,15.312,.314,.292]])shrub(m,s*u,z,r,h)
    m.box(s*3.525,.021,15.485,5.195,.016,1.643,0x644a32)
    for(const z of [-11.46,-4.22,6.028])m.box(s*6.141,.032,z,.076,3.098,.092,white)
  }
  // Two capped stacks on the chapel-facing slope, two vents on the ridge.
  for(const z of [6.07,9.52]){
    m.box(-3.78,4.43,z,.129,.552,.129,pewter)
    m.box(-3.78,4.973,z,.253,.069,.253,iron)
    m.box(0,6.325,z-1.27,.198,.214,.198,iron)
    m.box(0,6.531,z-1.27,.32,.089,.32,iron)
  }
}

function fairlaneChapel(m,b,near){
  m.place(b)
  const cx=.208,front=12.214,posts=[-3.089,-1.028,1.028,3.089]
  if(!near){
    m.box(cx,-.041,2.898,10.591,4.452,18.632,roseBrick,brick)
    m.box(cx,-.032,2.9,10.637,1.251,18.681,0xd1caba,concrete)
    courses(m,cx,1.205,front+.015,10.565,3.18,roseBrick)
    gable(m,cx,2.839,11.328,19.514,4.377,3.443,slate,roseBrick,white,brick)
    // Expose the louvred base above the sanctuary ridge from Fairlane.
    steeple(m,b,cx,11.275,8.958,1.575,5.003,0xe6e9ed)
    m.place(shift(b,.018,-9.139,turn))
    m.box(0,-.064,0,6.123,4.461,14.611,roseBrick,brick)
    m.box(0,.028,0,6.161,1.191,14.633,0xd1caba,concrete)
    gable(m,0,0,6.791,15.36,4.358,2.228,slate,roseBrick,white,brick)
    m.place(b)
    for(const s of [-1,1]){
      m.place(shift(b,cx+s*5.2955,2.898,turn*s))
      courses(m,0,1.201,.026,18.626,3.191,roseBrick)
      for(let j=-3;j<=3;j++){
        if(j===2&&s>0)continue
        const x=j*2.605
        sash(m,x,2.154,.093,1.053,1.889)
        panes(m,x,.141,.06,.956,.921,1,white,2)
      }
      if(s>0)entrance(m,5.859,.131,.163,1.369,2.288,white,false)
      for(const u of [-9.164,9.164])m.box(u,.013,.094,.079,4.359,.102,white)
    }
    m.place(shift(b,cx,front))
    // Three flights share one wide landing. Four square porch columns stand
    // directly behind the handrails, leaving both door leaves unobstructed.
    m.box(0,.015,1.194,6.824,1.334,2.432,concreteGray)
    steps(m,0,1.349,2.413,6.839,7,.298,posts,black,0xc5deff)
    m.box(0,1.331,.086,1.869,2.349,.121,white)
    for(const s of [-1,1]){
      m.box(s*.432,1.39,.158,.851,2.192,.053,chalk)
      m.box(s*.225,1.552,.206,.103,1.746,.049,0x171f28)
    }
    m.face([-.915,3.672,.165],[.915,3.672,.165],[0,4.081,.165],null,0,white)
    for(const x of posts){
      m.box(x,1.34,2.17,.274,2.803,.265,chalk)
      for(const y of [1.338,4.043])m.box(x,y,2.17,.331,.093,.337,white)
    }
    gable(m,0,1.243,7.309,2.848,4.161,2.326,slate,0xffffff,white,16)
    m.box(0,4.071,2.415,6.799,.159,.216,chalk)
    m.place(b)
    m.box(-4.034,.005,21.142,.82,.064,.82,0xb4afa0,concrete,concrete)
    flagpole(m,b,-4.034,21.142,8.57,.239)
    return
  }
  panel(m,cx,7.68,12.07,1.234,1.086,5)
  m.place(shift(b,cx,front))
  const {rod,round}=sculpture(m,0,0)
  for(const x of posts){
    for(let j=1;j<6;j++){
      const y=(1-j/7)*1.349
      m.box(x,y,2.562+j*.298,.024,.937,.029,black)
    }
  }
  for(const s of [-1,1]){
    m.box(s*.083,2.305,.241,.063,.08,.081,iron)
    m.box(s*1.567,3.414,.116,.138,.243,.118,iron)
    m.box(s*1.567,3.443,.177,.102,.161,.017,0xffe6ad)
    shrub(m,s*4.286,2.226,.978,1.06)
    rod([s*.073,4.11,.193],[s*.161,3.865,.24],.047,.052,iron)
    round(s*.161,3.828,.269,.085,.087,.086,iron,7,4)
  }
  m.place(shift(b,.018,-12.214,Math.PI))
  courses(m,0,1.204,.044,14.609,3.146,roseBrick)
  for(let i=-2;i<=2;i++)sash(m,i*2.841,2.031,.09,1.25,1.758)
}

const fairlane317={
  x:129.87,z:-326.01,angle:-2.75304,draw:fairlaneHall,open:true,
  collide(solid){
    solid(0,0,12.2,29.35)
    solid(0,15.575,5.465,1.821)
    solid(0,16.976,2.143,1.001)
  },
  plan({area,row,walk,tree}){
    // Both drives run through to the rear lot. No front parking on the lawn.
    area(22.046,7.619,6.74,54.764)
    area(-34.656,-1.39,6.829,42.168,.11)
    area(-30.293,24.966,6.825,14.437,.228)
    area(-8.196,-29.38,68.674,25.311,.045)
    area(-13.98,-13.529,17.793,9.153)
    area(0,-16.278,12.781,4.833)
    row(1.5,-33.68,11,-.045,[1,4,8])
    row(-12.227,-20.788,15,Math.PI,[1,5,10,14],2.959,6)
    walk(-8.258,9.557,1.456,18.886,.013)
    walk(-8.321,.344,4.759,2.649)
    walk(-4.312,18.131,9.805,1.385)
    // The chapel's wider rear wing narrows the walk to the parking lot.
    walk(-7.26,-7.845,1.417,16.937)
    tree(10.481,12.587,7.858)
  }
}
const fairlaneSanctuary={
  x:143.34,z:-335.02,angle:-2.76982,draw:fairlaneChapel,open:true,
  collide(solid,post){
    solid(.208,2.898,10.591,18.632)
    solid(.018,-9.139,14.611,6.123)
    solid(.208,13.408,6.824,2.432)
    solid(.208,15.67,6.839,2.086)
    post(-4.034,21.142,.082)
  },
  plan({walk,tree}){
    walk(.183,17.399,14.81,1.461)
    walk(-6.436,6.074,1.299,22.469)
    walk(-10.298,17.394,7.91,1.309)
    walk(7.411,16.015,1.421,3.499)
    tree(-7.165,13.203,7.921,1)
  }
}

export const churches=[bardstown221,fairlane317,fairlaneSanctuary]
