// Woodpointe Court, September 2024. Three low garage gables interrupt the
// long roof facing the street. The screened entrance is on the right.
import {shift,turn,white,iron,brick,concrete,courses,gable,panes,shrub} from './kit.js'
import {surface} from '../pavement.js'

const centers=[-9.43,0,9.43],mail=[-2.69,17.39]
const clay=0x964b3d,roof=0x625f60,trim=0xe8e4db,stone=0xc3b5a1

function light(m,x,y,z){
  m.box(x,y,z,.15,.249,.134,iron)
  m.box(x,y+.052,z+.071,.104,.144,.063,0xffedc2)
  m.box(x,y+.199,z+.046,.196,.042,.186,iron)
}

function front(m,c,near){
  const garage=c+2.63,door=c+.18,window=c-2.56
  if(!near){
    m.box(garage,.003,6.378,3.735,2.746,.83,clay,brick)
    courses(m,garage,.018,6.801,3.731,2.74,clay)
    gable(m,garage,4.744,4.126,4.603,2.724,1.433,roof,clay,trim,brick)
    m.box(garage,.013,6.834,2.957,2.276,.105,trim)
    m.box(garage,.021,6.894,2.741,2.158,.045,0xd5d1c7)
    m.box(door,.078,6.036,1.079,2.25,.092,white)
    m.box(door,.117,6.095,.936,2.128,.046,c>0?0x25262b:0xddd9cf,c>0?0:68)
    m.box(door,.014,6.51,1.294,.092,1.084,stone,concrete)
    panes(m,window,.807,6.049,2.055,1.574,2,white,2)
    m.box(window,1.17,6.118,.061,1.22,.061,white)
    return
  }
  light(m,garage,2.651,6.946)
  light(m,door-.759,1.858,6.084)
  m.box(door+.36,1.026,6.158,.055,.14,.082,iron)
  m.box(door,.105,6.433,.83,.018,.481,0x52443b)
  for(let i=1;i<=4;i++)m.box(garage,.012+i*.432,6.924,2.711,.017,.013,0xb7b2a7)
  // The right unit has divided lights, the other two have half-drawn blinds.
  if(c>0){
    for(const x of [-.742,-.263,.263,.742])m.box(window+x,.876,6.12,.022,1.426,.021,white)
    for(const y of [1.23,1.97])m.box(window,y,6.119,1.98,.024,.021,white)
  }else{
    for(const s of [-1,1])m.box(window+s*.497,1.901,6.112,.905,.398,.017,0xbeb8a5,5)
  }
  for(const x of [garage-1.823,garage+1.823])m.box(x,.132,6.814,.062,2.611,.081,trim)
}

function mailboxes(m,b){
  m.place(shift(b,...mail))
  for(const x of [-.64,.64]){
    m.box(x,.006,0,.064,1.458,.064,iron)
    m.box(x,1.441,0,.093,.085,.093,iron)
  }
  for(const y of [.574,1.196])m.box(0,y,0,1.29,.067,.062,iron)
  for(const x of [-.401,0,.401]){
    m.box(x,.638,0,.317,.225,.542,iron,0,0,true)
    m.box(x,.859,0,.244,.064,.544,iron)
    m.box(x,1.021,0,.343,.129,.033,iron)
    m.box(x,1.142,0,.024,.066,.024,iron)
    m.box(x,.811,.283,.108,.033,.023,0xaa3028)
  }
  m.place(b)
}

export const woodpointeRow={
  x:-620.62,z:807.05,angle:-.97396,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.034,0,28.3,2.81,11.97,clay,brick)
      courses(m,0,.013,5.991,28.3,2.747,clay)
      m.place(shift(b,0,0,turn))
      gable(m,0,0,12.597,28.877,2.756,3.087,roof,clay,trim,brick)
      m.place(shift(b,0,-5.985,Math.PI))
      for(const c of centers)for(const x of [-2.33,2.33])panes(m,c+x,.879,.054,1.54,1.401,2,trim,2)
      m.place(b)
    }else{
      mailboxes(m,b)
      for(const x of [-12.51,-11.62,-3.024,-2.12])shrub(m,x,6.692,.558,.729)
      shrub(m,-4.441,7.236,.861,3.412)
      for(const c of centers)m.box(c,5.782,0,.096,.358,.096,iron)
    }
    for(const c of centers)front(m,c,near)
  },
  plan({area,walk}){
    area(0,12.112,28.356,12.55,0,0x858253,surface.grass,-.006)
    walk(0,13.481,28.356,1.144)
    for(const c of centers){
      const x=c+2.63,end=18.82-.025*x
      area(x,(6.72+end)/2,3.203,end-6.72,0,stone,surface.stone,.022)
      area(c+.411,7.059,1.574,1.048,0,stone,surface.stone,.021)
      area(c-2.571,6.552,3.751,1.151,0,0x694d3b,surface.old,.005)
      for(const z of [9.546,13.997,16.902])area(x,z,3.19,.027,0,0x948574,surface.stone,.026)
    }
  },
  collide(solid,post){
    for(const c of centers)solid(c+2.63,6.416,3.735,.998)
    solid(...mail,1.344,.54)
    post(-4.441,7.236,.625)
  }
}
