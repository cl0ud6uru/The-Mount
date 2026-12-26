// Branham Way. Overture/Microsoft outlines and KyFromAbove Phase 3.
// The wall elevations, materials, window and door layouts are estimates.
import {shift,turn,hip,gable,shingle,white,concrete,panel,panes,courses} from './kit.js'

const lead=0x444749,ivory=0xf2ede5,teal=0x394f50
// Both drawing and collision use the same section limits. Keep the U court
// and the narrow step on the right of the southern house open.
function parcel(x,z,angle,parts,roof,finish){
  return {x,z,angle,open:true,
    collide(solid){
      for(const [l,r,a,f] of parts)solid((l+r)/2,(a+f)/2,r-l,f-a)
    },
    draw(m,b,near){
      m.place(b)
      if(near){finish(m,b);m.place(b);return}
      for(const [l,r,a,f,h,skin,paint] of parts){
        const u=(l+r)/2,v=(a+f)/2
        m.place(b)
        m.box(u,-.03,v,r-l,.28,f-a,0xb6b3aa,concrete)
        for(let side=0;side<4;side++){
          m.place(shift(b,u,v,side*turn))
          courses(m,0,.25,side%2?(r-l)/2:(f-a)/2,side%2?f-a:r-l,h-.25,paint,skin)
        }
      }
      m.place(b);roof(m,b);m.place(b)
    }}
}
// The optional fourth coordinate skews an apron to match the road edge.
function apron(m,rows,y=.014,tint=0xe4dfd6){
  for(let i=1;i<rows.length;i++){
    const [l,r,a,t=a]=rows[i-1],[L,R,b,u=b]=rows[i]
    m.face([L,y,b],[R,y,u],[r,y,t],[l,y,a],concrete,tint)
  }
}
function windowBay(m,x,z,n,accent){
  const w=.776*n+.155
  panes(m,x,.759,z,w,1.467,n,ivory,2,87)
  for(let i=0;i<n;i++)panel(m,x+(i+.5-n/2)*.776,1.531,z+.071,.029,.631,0,ivory)
  if(accent)for(const s of [-1,1])m.box(x+s*(w/2+.174),.746,z,.304,1.476,.086,accent,5)
}
function door(m,x,z,tone){
  m.box(x,.129,z,1.234,2.194,.144,ivory)
  panel(m,x,.137,z+.077,1.077,2.102,0,tone)
  panel(m,x,1.154,z+.082,.731,.822,0,ivory)
  panel(m,x,1.188,z+.089,.668,.747,87)
  panel(m,x,1.541,z+.096,.664,.037,0,ivory)
  m.box(x+.392,.95,z+.124,.077,.092,.099,0xc29251)
  m.box(x-.816,1.683,z+.094,.136,.279,.167,lead)
  panel(m,x-.816,1.718,z+.18,.103,.197,0,0xffdda2)
  m.box(x,-.016,z+.528,1.776,.158,1.075,0xd9d5ca,concrete,concrete)
  m.box(x,.005,z+1.207,1.897,.073,.315,0xc8bfb0,concrete,concrete)
  if(m.winterFace){
    const dot=(i,r)=>[x+r*Math.sin(i*Math.PI/5),1.006+r*Math.cos(i*Math.PI/5),z+.126]
    for(let i=0;i<10;i++)m.winterFace(dot(i,.25),dot(i,.129),dot(i+1,.129),dot(i+1,.25),0,i%2?0x215632:0x427435)
    m.winterFace([x-.119,1.161,z+.131],[x+.119,1.161,z+.131],[x+.079,1.286,z+.131],[x-.079,1.286,z+.131],0,0xb23632)
  }
}
function panelDoor(m,x,z,width){
  m.box(x,.02,z,width+.192,2.376,.145,ivory)
  panel(m,x,.03,z+.082,width,2.267,0,0xced0cb)
  for(const h of [.478,.936,1.394,1.852])panel(m,x,h,z+.092,width,.027,0,0x969890)
  const n=Math.ceil(width/1.109)
  for(let i=0;i<n;i++)panel(m,x+width*((i+.5)/n-.5),1.927,z+.093,width/n-.132,.258,87)
  m.box(x,.657,z+.114,.231,.041,.045,lead)
}
function chimney(m,x,z,h){
  m.box(x,h-.464,z,.478,.799,.619,0xaf8a70,80)
  m.box(x,h+.324,z,.619,.075,.767,ivory)
}
function vent(m,x,z,h){
  m.box(x,h-.194,z,.192,.283,.206,lead)
  m.box(x,h+.059,z,.261,.065,.262,0x787a78)
}

const lowHip=parcel(185.19,543.89,-.37872,
  [[-6.58,6.58,-4.46,4.46,2.54,80,0xd7ae91]],
  (m,b)=>{
    hip(m,0,0,13.83,9.59,2.651,b.height-2.651,0x878f8b,shingle,ivory)
    m.box(0,b.height-.028,0,4.298,.069,.16,0x767d7c)
  },
  (m,b)=>{
    for(const x of [-4.69,-1.597,4.77])windowBay(m,x,4.46,2,teal)
    door(m,1.705,4.46,teal)
    for(const x of [-2.06,-.741,.336,1.688])vent(m,x,-.743,3.267)
    apron(m,[[1.083,10.44,5.729],[1.083,10.493,6.939]],.027)
    for(const x of [-5.62,-3.794,-1.92,3.933,5.658]){
      m.box(x,.014,5.122,1.301,.34,.637,0xb9b58a,78,78)
      m.box(x,.343,5.119,1.081,.211,.519,0xcac897,78,78)
    }
    for(const s of [-1,1]){
      m.place(shift(b,0,0,s*turn))
      for(const u of [-2.228,2.177])windowBay(m,u,6.58,1)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const u of [-4.151,.18,4.242])windowBay(m,u,4.46,2)
  })

const smallHip=parcel(199.93,542.43,-.45207,
  [[-4.243,4.243,-3.543,3.543,2.59,16,ivory]],
  m=>hip(m,0,0,9.068,7.78,2.708,1.162,0x8d978e,shingle,white),
  (m,b)=>{
    // The joint approach narrows beside the house and fans into the road.
    apron(m,[[-5.812,4.37,3.531],[-5.498,4.263,11.58],[-5.061,.149,16.588],
      [-5.994,-2.493,32.441],[-7.137,-3.58,47.72],[-8.711,-3.107,51.09,56.28]],.013,0xd3d1c9)
    panelDoor(m,-1.209,3.543,5.14)
    door(m,2.953,3.543,0x595f51)
    vent(m,-.525,-.39,3.733)
    for(const s of [-1,1]){
      m.place(shift(b,0,0,s*turn))
      panes(m,0,1.323,4.243,1.779,.728,2,ivory,1,87)
    }
  })

const court=parcel(216.62,616.69,-1.13785,[
  [-8.49,8.49,-10.717,3.461,2.962,80,0xe5d8c8],
  [-8.49,-3.749,3.461,13.292,2.662,16,white],
  [5.1,8.49,3.461,12.192,2.662,16,white],
  [-8.49,-4.16,-12.313,-10.717,2.736,16,white],
  [2.55,8.49,-13.277,-10.717,2.736,16,white]],
  (m,b)=>{
    hip(m,0,-3.628,17.536,14.856,3.023,b.height-3.023,0x919998,shingle,white)
    for(const [x,a,f,w] of [[-6.12,1.794,13.574,5.369],[6.795,1.799,12.467,3.982],
      [-6.325,-12.599,-9.258,4.946],[5.52,-13.562,-9.086,6.498]]){
      gable(m,x,(a+f)/2,w,f-a,2.642,.898,0x949c9d,ivory,white,16)
    }
    gable(m,.63,3.352,4.28,3.293,2.648,.858,0x89918f,ivory,white,16)
  },
  (m,b)=>{
    // Separate aprons and two narrow walks keep the open court grassed.
    for(const [x,z,w,end] of [[-6.12,13.292,3.548,28.36],[6.795,12.192,2.792,27.53]]){
      panelDoor(m,x,z,w)
      apron(m,[[x-2.141,x+2.141,z-.035],[x-2.943,x+2.943,z+4.862],
        [x-2.889,x+2.889,end-1.45],[x-3.423,x+3.423,end+.217,end-.222]],.013)
    }
    for(const [x,s,end] of [[-1.804,-1,15.011],[3.111,1,13.726]]){
      door(m,x,3.461,teal)
      apron(m,[[x-.59,x+.59,4.626],[x-.59,x+.59,end]],.021)
      const l=Math.min(x,x+s*3.414),r=Math.max(x,x+s*3.414)
      apron(m,[[l-.52,r+.52,end-.46],[l-.52,r+.52,end+.588]],.024)
    }
    apron(m,[[-2.319,3.676,4.817],[-2.319,3.676,5.809]],.025)
    windowBay(m,.657,3.461,2)
    for(const s of [-1,1]){
      m.place(shift(b,s<0?-3.749:5.1,0,-s*turn))
      for(const u of [6.827,10.173])windowBay(m,s*u,0,1)
      m.place(shift(b,0,0,s*turn))
      for(const u of [-9.57,-4.706,-.116,5.067,9.47])windowBay(m,u,8.49,2)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const [u,z] of [[-5.529,13.277],[.847,10.717],[6.401,12.313]])windowBay(m,u,z,2)
    m.place(b)
    for(const x of [-2.57,-1.687,.68,2.418])vent(m,x,-4.241,3.91)
  })

const stepped=parcel(224.67,645.57,-1.0756,[
  [-9.492,9.492,-5.316,2.834,3.037,80,0xcc9e82],
  [-9.492,2.253,2.834,5.319,2.854,80,0xcc9e82]],
  (m,b)=>{
    hip(m,0,-1.241,19.673,8.838,3.147,b.height-3.147,0x80898c,shingle,white)
    gable(m,-3.62,3.005,12.307,5.274,2.833,1.745,0x858d90,ivory,white,16)
    chimney(m,-5.053,-1.67,5.077)
  },
  (m,b)=>{
    panelDoor(m,-4.961,5.319,4.697)
    windowBay(m,.042,5.319,2,lead)
    door(m,4.089,2.834,0x4f545d)
    windowBay(m,7.298,2.834,2,lead)
    apron(m,[[-7.578,-2.255,5.297],[-7.655,-2.199,13.42],[-7.209,-1.94,20.014],[-8.27,-1.297,21.224,21.214]])
    apron(m,[[-4.349,4.689,7.098],[-4.349,4.689,8.314]],.022)
    apron(m,[[3.493,4.685,4.068],[3.493,4.685,7.13]],.023)
    for(const s of [-1,1]){
      m.place(shift(b,0,0,s*turn))
      for(const u of [-1.275,2.67])windowBay(m,u,9.492,1)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const x of [-7.355,-3.468,1.054,6.848])windowBay(m,x,5.316,2)
  })

export const branhamBend=[lowHip,smallHip,court,stepped]
