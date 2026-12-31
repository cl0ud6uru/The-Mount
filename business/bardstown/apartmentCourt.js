import {turn,shift,white,iron} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,door,sash} from './architecture.js'
import {yard} from './yards.js'

// The CS-3126 centerline is the parking aisle. The two small hipped
// projections face the aisle. Four balconies under a pair of broad
// gables look across the lawn in the opposite direction.
const front=8.535,back=-6.195
const entries=[-9.646,13.791],gables=[-12.954,17.187]
const balconies=gables.flatMap(x=>[x-3.389,x+3.389])
const boxes=[
  ...entries.map(x=>[x,front,4.062,1.992,0]),
  ...balconies.map(x=>[x,back,3.646,1.926,2*turn])
]
const windows=[],doors=[]
for(const floor of [.121,2.793]){
  for(const x of entries)doors.push(door(x,front,floor,'glass',1.544,2.134))
  for(const x of balconies)doors.push(door(x,back,floor,'glass',1.887,2.11,2))
  for(const x of [-19.663,-14.872,-4.664,-.853,1.485,4.34,8.661,18.871,23.379])
    windows.push(sash(x,front,1.06,1.297,floor+.786,1,'blind'))
  for(const x of [-19.83,-5.427,-.841,1.894,4.078,9.467,23.745])
    windows.push(sash(x,back,1.048,1.256,floor+.801,1,'plain',2))
  for(const z of [-3.873,1.089,6.102]){
    windows.push(sash(25.477,z,1.009,1.287,floor+.81,1,'blind',1))
    if(z>2||floor>1)windows.push(sash(-21.32,z,1.005,1.282,floor+.797,1,'blind',-1))
  }
}

// Keep the thin guard rails close to the viewer. The beams, floors
// and end posts remain visible across the length of the parking court.
function landing(m,b,[x,z,w,d,a],near){
  const f=shift(b,x,z,a)
  m.place(f)
  if(!near){
    m.box(0,.007,d/2,w,.108,d,0xbcb6aa)
    m.box(0,2.588,d/2,w,.201,d,white)
    m.box(0,5.06,d-.084,w,.235,.214,white)
    for(const s of [-1,1])m.box(s*(w/2-.078),.079,d-.083,.153,5.139,.154,white)
  }
  for(const [u,v,angle,span] of [[0,d-.092,0,w-.145],[-w/2+.071,d/2,turn,d-.173],[w/2-.071,d/2,turn,d-.173]]){
    m.place(shift(f,u,v,angle))
    if(!near){
      for(const h of [2.882,3.679])m.box(0,h,0,span,.078,.083,white)
    }else{
      const n=Math.ceil(span/.177)
      for(let j=1;j<n;j++)m.box(span*(j/n-.5),2.952,0,.033,.73,.039,white)
    }
  }
  m.place(b)
}

const lawns=yard({
  lawns:[[1.843,.83,55.638,33.983],[.942,26.433,55.943,4.902],[-26.823,-1.137,10.677,29.149]],
  units:[[-6.014,-7.147],[-4.794,-7.147],[9.107,-7.135],[10.352,-7.135],
    [-4.838,9.336],[-3.627,9.336],[7.914,9.409],[9.189,9.409]],
  plan({area,patch,row,walk,tree}){
    // Three banks of striped spaces leave a path in front of each entry.
    area(-1.917,18.248,56.439,12.237,.002,0x716e6d,surface.old,.002)
    area(1.573,10.924,48.828,4.751,0,0x777573,surface.old,.001)
    patch([[-35.78,11.942],[-28.1,12.034],[-28.042,24.392],[-35.741,23.765]],.0025,0x716f6f,surface.old)
    row(-20.355,14.147,5,.006,[1,2,4],2.984)
    row(1.918,14.351,7,.004,[0,2],2.835)
    row(21.04,14.098,4,.005,[0,3],2.756)
    for(const x of entries){
      walk(x,12.236,1.593,3.689)
      area(x,15.39,1.634,2.726,0,0xbeaf97,surface.stone,.017)
    }
    // A short spur terminates at the attached garage on the west end.
    area(-32.314,-2.533,7.242,5.487,0,0x747372,surface.old,.003)
    area(-30.416,-2.5,3.124,4.511,0,0xbcb2a3,surface.stone,.01)
    tree(-30.864,-9.027,7.428,0,.912)
    tree(-31.213,15.252,7.415,0,.957)
  }
})

const court=home(363,{
  turns:-.074/turn,type:'apartments',wall:'#e6e0d3',roof:'#896f61',trim:'#f7f5ed',door:'#51555a',infill:false,
  blocks:[[2.0785,1.17,46.797,14.73,5.306,2.457,'side'],[-24.938,-2.863,7.372,9.446,2.556,1.616,'side']],
  covers:entries.map(x=>[x,8.11,4.544,5.019,5.197,1.493,'hip',[]]),
  gables:gables.map(x=>[x,-8.043,11.596,7.628,5.283,1.943,'siding','#edeae2',2]),
  garage:'#f5f3ed',garages:[[-28.624,-2.473,3.587,2.214,'plain',-1]],
  windows:[...windows,sash(-28.624,-5.927,1.062,1.113,1.031,1,'blind',-1)],
  doors,
  downspouts:[[-21.176,front,5.284],[-1.739,front,5.272],[25.32,front,5.289],
    [-21.164,back,5.269,2],[7.826,back,5.284,2],[25.314,back,5.292,2]],
  shrubs:[[-22.316,3.549,1.14,1.228],[-22.336,5.399,1.19,1.244],[-24.947,-8.813,1.27,1.306],
    [26.517,-5.478,.979,1.192],[26.477,-3.846,1.026,1.132],[26.445,6.392,1.111,1.194]],
  extra:{
    ...lawns,
    collide(solid,post){
      lawns.collide(solid,post)
      for(const [x,z,w,d,a] of boxes)
        for(const s of [-1,1])post(x+s*(w/2-.078),z+(a?-1:1)*(d-.083),.108)
    },
    draw(m,b,near){
      lawns.draw(m,b,near)
      for(const row of boxes)landing(m,b,row,near)
      if(near){
        for(let i=0;i<24;i++)m.box(-19.736+1.899*i,7.544,2.116,.292,.138,.394,iron)
        for(const x of [-18.27,-7.99,-3.441,7.442,16.488,22.353])m.box(x,6.904,3.876,.152,.497,.162,0xc3bcb0)
      }
      m.place(b)
    }
  }
})

export const apartmentCourt=[court]
