import {turn,shift,panel,white,concrete,rail,gable,flat,stone,shrub,board} from '../kit.js'
import {sculpture} from '../../sissyPatio.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {hall,serviceDoor,windowBay} from './architecture.js'
import {parcel} from './survey.js'

const sand=0xc4b399,trim=0xece7dc,roof=0x706461,deck=0xb7a793
// Two through galleries connect the grassy Landis frontage with the parking
// court on the opposite side. Both floors have an open stair landing.
function apartments(id,lowEnd){
  const w=id===34?37.67:37.4
  const center=-lowEnd*3.31
  const walkWidth=3.24,side=(w-6.62-walkWidth)/2
  return parcel(id,{
    turns:2,type:'house',height:7.97,roofColor:roof,open:true,
    collide(solid,post){
      for(const s of [-1,1]){
        solid(center+s*(side+walkWidth)/2,0,side,12.11)
        for(const x of [-4.93,-1.66,1.66,4.93])post(center+x,7.91*s,.125)
      }
      solid(center-.826,0,1.46,5.76)
      solid(lowEnd*(w-6.62)/2,-.11,6.62,12.62)
    },
    plan({area,row,walk}){
      area(0,-12.07,w,9.61)
      row(0,-12.63,12,Math.PI,id===34?[0,2,3,6,7,9,10]:[1,2,4,6,7,10],2.97)
      walk(0,-8.79,w,1.79)
      walk(center+.498,-2.74,1.79,11.19)
      walk(center+.76,10.47,1.37,4.98)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const s of [-1,1]){
          m.box(center+s*(side+walkWidth)/2,-.05,0,side,5.57,12.11,sand,finish.siding)
          m.box(center+s*(side+walkWidth)/2,-.014,0,side+.021,.417,12.18,deck,finish.brick)
        }
        m.place(shift(b,center,0,turn))
        gable(m,0,0,12.86,w-6.17,5.46,2.355,roof,sand,trim,finish.siding,finish.hip)
        hall(m,b,lowEnd*(w-6.62)/2,-.11,6.62,12.62,2.892,1.643,
          {wall:sand,roof,trim,cover:finish.shingle,skin:finish.siding})
        m.place(shift(b,center,0))
        gable(m,0,0,10.59,16.53,5.56,2.42,roof,sand,trim,finish.siding,finish.shingle)
        m.box(-.835,2.72,-3.47,1.61,.19,1.21,deck,0,concrete,true)
        for(let j=0;j<16;j++)m.box(-.835,.087+.17*j,2.36-j*.324,1.47,.175,.342,deck,0,concrete,true)
      }
      for(const s of [-1,1]){
        m.place(shift(b,center,0,s<0?Math.PI:0))
        if(!near){
          m.box(0,-.032,7.028,10.19,.186,2.054,0xbdb296,concrete,concrete)
          m.box(0,2.751,7.028,10.16,.206,2.047,trim,0,concrete,true)
          m.box(0,5.368,7.034,10.24,.227,2.061,trim,0,0,true)
          for(const x of [-4.93,-1.66,1.66,4.93])m.box(x,.133,7.91,.158,5.32,.168,trim)
          for(const y of [.147,2.951])for(const a of [-1,1]){
            serviceDoor(m,a*2.373,6.055,0x6d6156,true,y)
            for(const x of [4.07,7.47,12.04])windowBay(m,a*x,6.055,.958,y+.582,1.313)
          }
          const u=s*lowEnd*(w/2-.1)
          for(const x of [-1.67,1.67])windowBay(m,u+x,6.31-s*.11,1.01,.84,1.432)
          if(s===1)for(const x of [-8.34,9.84])shrub(m,x,7.32,1.32,1.72)
        }else{
          for(const y of [.164,2.952])for(const a of [-1,1]){
            rail(m,3.29*a,y,7.92,3.15,.931,trim,.173)
            m.box(1.71*a,y+1.62,6.136,.148,.312,.169,0x55483e)
            m.box(1.71*a,y+1.685,6.161,.16,.182,.178,0xedd1a0)
          }
          for(const a of [-1,1])m.box(a*5.128,.071,6.17,.109,5.38,.132,white)
        }
      }
      if(near){
        m.place(shift(b,center,0))
        for(let i=0;i<16;i++)m.box(-.113,.166+i*.17,2.36-i*.324,.058,1.036,.062,trim)
        for(const s of [1,-1]){
          const x=-.088+s*.047
          const p=(i,h)=>[x,1.25+i*.17+h,2.38-i*.324]
          m.face(p(0,0),p(15,0),p(15,-.09),p(0,-.09),0,trim)
        }
      }
    }
  })
}

const limestone=0xd4c5b3,cap=0xe8e2d8,bronze=0x684e3a
function vault(m,b,x,z,w,d,h,color,paired=false){
  const rows=4
  const f=shift(b,x,z)
  m.place(f)
  flat(m,0,0,w,d,h,color,stone,cap)
  m.box(0,0,0,w+.16,.196,d+.16,0x928571)
  for(const side of [0,1,2,-1]){
    m.place(shift(f,0,0,side*turn))
    const end=side%2,span=(end?d:w)-.56,front=(end?w:d)/2
    const n=paired?8:Math.max(2,Math.round(span/1.05)),height=h-.52
    if(end&&paired){
      if(side<0)panel(m,0,1.318,front+.036,.876,.51,0,bronze)
    }else if(end){
      panel(m,0,.44,front+.04,span*.73,h-.76,0,bronze)
      panel(m,0,.543,front+.052,span*.723-.12,h-.982,stone,limestone)
    }else{
      if(paired)m.box(0,.17,front+.037,.242,h-.18,.09,cap)
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
        const u=span*((i+.5)/n-.5),y=.267+height*j/rows
        panel(m,u,y,front+.035,span/n-.027,height/rows-.025,0,color)
        if((j*11+i*3+x)%5<2)panel(m,u,y+height/rows*.44,front+.043,.285,.074,0,bronze)
      }
    }
    for(const s of [-1,1])m.box(s*(span/2+.096),.097,front,.195,h-.106,.108,0x9f8b75)
  }
}
function memorial(id,w,d,h){
  return parcel(id,{type:'civic',height:h+.12,roofColor:cap,
    plan({walk}){walk(0,d/2+.68,w+.72,1.33)},
    draw(m,b,near){
      if(near)return
      vault(m,b,0,0,w,d,h,limestone)
    }
  })
}

// The approach is on the -Z side. A dark, raised roof shelters the
// recessed center between two light-roofed wings.
const banks=[[-8.66,0,10.17,7.67],[8.66,0,10.17,7.67],[0,1.07,7.15,5.52]]
const gallery=parcel(42,{
  type:'civic',height:3.55,roofColor:cap,open:true,footprints:banks,
  collide(solid){for(const bank of banks)solid(...bank)},
  plan({walk,patch}){
    for(const s of [-1,1])walk(0,s*4.62,28.25,1.588)
    walk(0,-2.753,7.14,2.146)
    patch([[-.831,-5.38],[.831,-5.38],[1.871,-19.68],[.209,-19.68]],.012,deck,0)
    patch([[.209,-19.68],[1.871,-19.68],[3.13,-22.1],[-.669,-22.4]],.012,deck,0)
  },
  draw(m,b,near){
    if(near)return
    for(const [x,z,w,d] of banks)vault(m,b,x,z,w,d,3.12,0x967e70)
    m.place(b)
    m.box(0,3.066,0,7.145,.272,8.11,0x7e7770,0,0,true)
    m.box(0,3.338,0,7.317,.206,8.224,0x524f4e)
  }
})

// Pale carved figure facing the drive. The folds and silhouette are
// stylized. No inscriptions or individual likenesses.
function figure(m,b){
  m.place(shift(b,-.64,10.54))
  const pale=0xf1ede5,shade=0xd7d1c9
  m.box(0,-.036,0,1.34,.194,1.32,limestone,stone)
  m.box(0,.158,0,1.188,.146,1.163,cap,stone)
  m.box(0,.304,0,.894,.128,.785,pale)
  const {round,rod}=sculpture(m,0,0)
  const hem=(i,y,r,d,z)=>{
    const a=i*Math.PI/6,k=i%2?.817:1
    return [k*r*Math.sin(a),y,z+k*d*Math.cos(a)]
  }
  for(const [a,b] of [[[.422,.424,.347,-.053],[1.466,.273,.229,.018]],
    [[1.466,.273,.229,.018],[1.925,.369,.206,0]]]){
    for(let i=0;i<12;i++)m.face(hem(i,...a),hem(i+1,...a),hem(i+1,...b),hem(i,...b),0,i%2?cap:pale)
  }
  round(0,1.923,0,.353,.145,.198,pale,8,4)
  round(0,2.155,-.028,.183,.261,.197,cap,8,5)
  round(0,2.14,.104,.127,.158,.128,pale,7,4)
  for(const s of [-1,1]){
    rod([s*.229,1.914,0],[s*.442,1.788,.218],.128,.148,cap,6)
    rod([s*.441,1.789,.212],[s*.519,1.79,.396],.148,.094,shade,6)
    round(s*.534,1.788,.427,.061,.058,.102,pale,6,3)
  }
}
const lawnSign={text:'HIGHLAND',sub:'MEMORIAL GARDENS',paper:'#74644e',ink:'#f2dfbb',border:'#dbc7a4',font:'bold 1em Georgia'}
const hedges=[[.09,38.5],[.42,51.12],[.52,63.65],[.51,75.66],[-15.52,67.64],[17.31,61.7]]
// Share radial edges between hedge sections. Leave the central walk open.
function crescent(half,place){
  const point=(a,r)=>[-.64+Math.sin(a)*r,Math.cos(a)*r]
  for(const start of [-1.011,.099])for(let i=0;i<8;i++){
    const a=start+i*.114,b=start+(i+1)*.114
    place(point(a,15.75+half),point(b,15.75+half),point(b,15.75-half),point(a,15.75-half),i)
  }
}
const circle=parcel(43,{
  type:'civic',name:'Highland Memorial Gardens',height:3.26,roofColor:cap,
  plan({walk,area,patch}){
    for(let i=0;i<6;i++)walk(-.64,11.72+i*1.021,.971,.778)
    walk(-.64,19.133,1.475,3.838)
    area(.09,80.76,7.63,2.16,0,0x9f9181)
    crescent(.902,(a,b,c,d)=>patch([a,b,c,d],-.012,0x8a8066,surface.old))
  },
  collide(solid,post){
    post(-.64,10.54,.67)
    solid(.065,80.75,7.31,.91)
    solid(.49,57.55,3.07,.36,turn)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      vault(m,shift(b,0,0,turn),0,0,7.91,5.7,3.13,0x927d72,true)
      figure(m,b)
      m.place(b)
      m.box(.06,.017,80.74,7.29,.83,.816,0xc8b8a2,finish.ashlar)
      m.box(.06,.832,80.74,7.34,.104,.881,cap)
      for(const x of [-3.23,3.35]){
        m.box(x,.011,80.74,.85,1.334,.96,limestone,finish.ashlar)
        m.box(x,1.334,80.74,.947,.128,1.079,cap)
      }
      board(m,.06,1.46,80.74,4.41,1.29,lawnSign,bronze,.36)
      m.place(shift(b,.49,57.55,turn))
      board(m,0,1.115,0,3.06,1.198,lawnSign,bronze)
      for(const s of [-1,1])m.box(s*1.35,0,0,.128,.72,.134,bronze)
      m.place(b)
      for(const [x,z] of hedges)m.box(x,.027,z,1.42,1.17,3.61,0x94a66f,78,78)
      const hedge=(a,b,c,d)=>m.face(a,b,c,d,78,0x859c68)
      crescent(.696,(p,q,r,s,i)=>{
        const [a,b,c,d]=[p,q,r,s].map(([x,z])=>[x,-.024,z])
        const [A,B,C,D]=[p,q,r,s].map(([x,z])=>[x,.681,z])
        hedge(a,b,B,A)
        hedge(c,d,D,C)
        hedge(A,B,C,D)
        if(i===0)hedge(d,a,A,D)
        if(i===7)hedge(b,c,C,B)
      })
    }else{
      // Flush markers and small flower vases, with the two access drives
      // and the circular path left clear.
      for(const x of [-1,1])for(let row=0;row<6;row++)for(let j=0;j<9;j++){
        const u=x*(23.7+row*2.82),v=9.65+5.12*j+.23*row
        if((row+j*5)%7===0)continue
        m.box(u,.021,v,.815,.048,.36,0x8c7d6c)
        if((row*7+j)%3===1){
          m.box(u,.068,v,.078,.273,.078,0x43613c)
          m.box(u,.331,v,.27,.159,.243,j%2?0xe6cd7a:0xcc8293)
        }
      }
    }
  }
})

export const landis=[apartments(34,-1),apartments(38,1),memorial(40,10.38,7.41,3.91),
  memorial(41,7.29,4.65,3.7),gallery,circle]
