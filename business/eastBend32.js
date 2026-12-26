// College Street. The four gables have single upstairs sashes and share
// one ridge. The walk follows the bend while the aprons run to the garages.
import {courses,gable,iron,panel,panes,shift,shrub,white} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'
import {winterWreath} from './holidayTrim.js'

const siding=0xcab99f,brick=0xb99b83,roof=0x73635c,trim=0xe4dfd3,cement=0xbdb5a6
// Upper gable, paired window, entry and garage centers in the survey frame.
const bays=[
  [-15.07,-15.65,-13.14,-11.12],
  [-6.28,-6.81,-4.22,-2.17],
  [2.68,2.09,4.74,7.02],
  [11.74,10.97,13.71,16.22]
]
const cedars=[-9.21,-.12,9.18],mail=[-14.55,-8.22,.21,10.59]

function mainRoof(m){
  // Tile the two long shingle pitches up to the common ridge.
  const edge=6.05,end=18.62,eave=2.81,ridge=7.32
  for(const s of [-1,1]){
    const p=(i,j)=>[(i/6-1)*end*s,eave+(ridge-eave)*j/2,edge*(1-j/2)*s]
    for(let i=0;i<12;i++)for(let j=0;j<2;j++)
      m.face(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),finish.shingle,roof)
    const a=p(0,0),b=p(12,0),c=p(12,2),d=p(0,2)
    const lower=([x,y,z])=>[x,y-.134,z]
    m.face(lower(a),lower(b),b,a,0,white)
    m.face(lower(b),lower(c),c,b,0,white)
    m.face(lower(d),lower(a),a,d,0,white)
    m.face(lower(d),lower(c),lower(b),lower(a),0,trim)
    const x=s*18.39
    m.face([x,2.7,s*5.79],[x,2.7,-s*5.79],[x,7.21,0],null,finish.siding,siding)
    m.box(0,2.612,5.842*s,36.832,.089,.368,trim,0,0,true)
    m.box(0,2.593,5.985*s,37.27,.12,.154,white,0,0,true)
  }
  m.box(0,7.265,0,37.29,.092,.176,roof)
}

function frontage(m,[peak,window,door,garage],i){
  gable(m,peak,3.76,5.49,4.39,2.941,2.595,roof,siding,white,finish.siding,finish.shingle)
  panes(m,peak,3.217,5.84,.941,1.493,1,white,2)
  panes(m,window,.544,5.814,1.994,1.591,2,white,2)
  m.box(door,.054,5.813,1.214,2.236,.108,trim)
  panel(m,door,.101,5.876,1.053,2.105,finish.door,white)
  m.box(door,.019,6.082,1.277,.086,.634,cement,0,66)
  m.box(garage,.016,5.813,2.936,2.329,.109,trim)
  m.box(garage,.026,5.878,2.763,2.207,.046,i===2?0xdcd9d0:0xe5e1da)
}

function wreath(m,x,color){
  const point=(j,r)=>[x+r*Math.cos(j*Math.PI/5),1.506+r*Math.sin(j*Math.PI/5),5.896]
  for(let j=0;j<10;j++)
    m.face(point(j,.211),point(j+1,.211),point(j+1,.116),point(j,.116),0,j%3?color:0x866735)
  m.box(x,1.623,5.904,.191,.072,.021,color)
  winterWreath(m,x,1.506,5.934)
}

function details(m,[peak,window,door,garage],i){
  for(const [x,y,z,w,h,count] of [[peak,3.217,5.904,.941,1.493,1],[window,.544,5.879,1.994,1.591,2]]){
    for(let j=0;j<count;j++){
      const u=x+(j-(count-1)/2)*(w-.064)/count,W=(w-.064)/count-.073
      if(i!==3||count===2)panel(m,u,y+h*.555,z,W,h*.39,finish.blinds,i===1?0xc3b9a9:0xb3b3ad)
      for(const s of [-1,1])panel(m,u+s*W/6,y+.066,z+.008,.022,h-.133,0,trim)
      for(const t of [.269,.74])panel(m,u,y+h*t,z+.01,W,.023,0,trim)
    }
  }
  m.box(door-.414,1.014,5.916,.052,.092,.081,iron)
  m.box(door-.849,1.799,5.843,.151,.277,.124,iron)
  m.box(door-.849,1.859,5.92,.117,.159,.099,0xffe8af)
  m.box(door-.849,2.011,5.891,.202,.047,.204,iron)
  if(i<3)wreath(m,door,[0x984023,0xd6a132,0xab452e][i])
  for(let j=0;j<4;j++)for(let k=0;k<4;k++)
    panel(m,garage+(k-1.5)*.681,.044+j*.544,5.91,.668,.527,finish.panel,white)
}

function cedar(m,x,h){
  // Pairs of narrow evergreen crowns screen the divisions between homes.
  for(const s of [-1,1]){
    const point=(i,j)=>{
      const a=i*Math.PI/4,r=[.32,.49,.46,.29,.105][j]*(1+.08*Math.sin(i*2+j))
      return [x+.294*s+r*Math.sin(a),-.022+(h+.21*s)*[0,.13,.45,.77,.96][j],6.57+r*Math.cos(a)]
    }
    for(let i=0;i<8;i++){
      for(let j=0;j<4;j++)m.face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),
        78,[0x6d7644,0x8b985e,0x9da969,0xaabc7f][j])
      m.face(point(i,4),point(i+1,4),[x+.294*s,h+.21*s,6.57],null,78,0xbac991)
    }
  }
}

// Mitered near edge of the College Street road mesh, in local metres.
const edge=x=>x<7.832?22.132+(x-7.832)*.396347:
  x<14.429?22.132+(x-7.832)*.258695:23.839+(x-14.429)*.098427

function mailbox(m,b,x){
  m.place(shift(b,x,edge(x)-.646,x<7.832?-.377:-.253))
  m.box(0,-.013,0,.155,1.014,.147,iron)
  m.box(0,.946,.026,.249,.209,.524,0x242328,0,0,true)
  m.box(0,1.15,.026,.211,.057,.526,0x29272a)
  m.box(0,.974,.295,.226,.183,.022,0x333136)
  m.box(.133,1.052,.157,.023,.047,.138,0xb13529)
  m.place(b)
}

function rear(m,b,near){
  m.place(shift(b,0,-5.781,Math.PI))
  if(!near){
    courses(m,0,.102,.002,36.77,2.616,siding,finish.siding,2.91)
    for(const x of [-11.66,-8.57,-2.47,.62,6.72,9.81,14.58,17.67])
      panes(m,x,.652,.039,.968,1.611,1,white,2)
  }else{
    for(const x of [-13.94,-4.85,4.37,13.62]){
      m.box(x,-.052,.514,.937,.157,.934,cement)
      m.box(x,.104,.515,.799,.754,.803,0x605e5c,5,6)
      m.box(x,.834,.514,.849,.049,.85,0x847e78,0,6)
    }
    for(const x of [-12.81,-3.61,5.58,14.18])m.box(x,.057,.059,.073,2.605,.097,trim)
  }
  m.place(b)
}

export const bend32={
  x:414.13,z:409.88,angle:-.52545,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.055,0,36.796,.197,11.561,0xa19789,66)
      m.box(0,.139,0,36.761,2.803,11.528,siding,finish.siding)
      courses(m,0,.079,5.782,36.776,2.588,brick,finish.blend,2.61)
      mainRoof(m)
      bays.forEach((bay,i)=>frontage(m,bay,i))
      cedars.forEach((x,i)=>cedar(m,x,[4.19,3.94,4.05][i]))
    }else{
      bays.forEach((bay,i)=>details(m,bay,i))
      for(const x of mail)mailbox(m,b,x)
      for(const x of [-18.323,...cedars,18.323])m.box(x,.093,5.861,.085,2.572,.091,trim)
      for(const x of [1.24,1.85,2.64,3.27])shrub(m,x,6.157,.341,.396,-.012)
      for(const [x,col] of [[1.3,0xa44029],[2.7,0xd6b342],[3.24,0x793832]])
        m.box(x,.368,6.201,.169,.118,.166,col,79,79)
    }
    rear(m,b,near)
  },
  plan({patch}){
    const band=(x,X,lo,hi,y,color,finish=surface.stone)=>{
      patch([[x,hi(x)],[X,hi(X)],[X,lo(X)],[x,lo(x)]],y,color,finish)
    }
    const line=z=>()=>z,offset=d=>x=>edge(x)-d
    const cuts=[-19.45,7.832,14.429,20.18]
    for(let i=1;i<cuts.length;i++){
      const x=cuts[i-1],X=cuts[i]
      band(x,X,line(5.756),offset(.209),-.011,0x82844f,surface.grass)
      band(x,X,offset(.247),offset(.005),.003,0xbcb3a4)
      // Keep the walk just outside the mapped lamp at local (11.09,20.60).
      band(x,X,offset(2.161),offset(1.01),.011,cement)
      for(let u=x+1.348;u<X-.042;u+=1.348)
        band(u,u+.019,offset(2.161),offset(1.01),.015,0x9b9083)
    }
    for(const [,,door,g] of bays){
      const a=g-1.561,b=g+1.561,breaks=[a,...cuts.filter(u=>u>a&&u<b),b]
      for(let i=1;i<breaks.length;i++)band(breaks[i-1],breaks[i],line(5.768),offset(.018),.02,0xc1b9ab)
      band(door-.711,a,line(5.777),line(7.039),.02,cement)
      for(let z=8.691;z<edge(a)-.64;z+=2.924)band(a,b,line(z),line(z+.019),.024,0x968d80)
    }
    // A short dark threshold plate on the third apron stays behind the lane.
    band(5.174,7.832,offset(.347),offset(.043),.028,0x434142)
    band(7.832,8.579,offset(.347),offset(.043),.028,0x434142)
    band(.76,3.746,line(5.801),line(6.594),.004,0x624334,surface.old)
  },
  collide(solid,post){
    // The original surveyed polygon remains the wall collider.
    for(const x of mail)post(x,edge(x)-.646,.133)
    for(const x of cedars)post(x,6.57,.461)
    for(const x of [-13.94,-4.85,4.37,13.62])solid(-x,-6.295,.925,.92)
  }
}
