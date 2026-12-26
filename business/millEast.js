// Old Mill courtyard. Surveyed anchors, roof estimates and paving from the
// town survey and KyFromAbove Phase 3. Elevations and openings are estimates.
const ivory=0xf3ede1, zinc=0x646969, slate=0x36444a, concrete=66, glass=87

function offset(b,x,z,a){
  const c=Math.cos(b.angle),s=Math.sin(b.angle)
  return {x:b.x+x*c+z*s,z:b.z-x*s+z*c,angle:b.angle+a}
}
function panel(m,x,y,z,w,h,skin,tint=0xffffff){
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,tint)
}
// Split long runs so boards, seams and mortar stay at architectural scale.
function walls(m,b,X,Z,y,h,skin,tint){
  for(let k=0;k<4;k++){
    m.place(offset(b,0,0,k*Math.PI/2))
    const a=k%2?Z:X,d=k%2?X:Z,n=Math.ceil(2*a/3.3),w=2*a/n
    for(let j=0;j<n;j++)panel(m,(j+.5)*w-a,y,d,w,h,skin,tint)
  }
  m.place(b)
}
function ridge(m,x,z,w,d,y,rise,paint,roof,metal=false){
  const a=z+d/2,b=z-d/2,l=x-w/2,r=x+w/2,h=y+rise
  const A=[l,y,a],B=[r,y,a],C=[r,y,b],D=[l,y,b],P=[x,h,a],Q=[x,h,b]
  m.face(A,P,Q,D,metal?2:1,roof)
  m.face(P,B,C,Q,metal?2:1,roof)
  m.box(x,h-.018,z,.145,.075,d+.04,roof)
  for(const [u,v,t] of [[A,B,P],[C,D,Q]]){
    m.face(u,v,t,null,metal?2:0,paint)
    const cap=([X,Y,Z],drop)=>[X,Y-drop,Z+(Z===a ? .016 : -.016)]
    for(const [f,g] of [[u,t],[t,v]]){
      m.face(cap(f,.133),cap(g,.133),cap(g,0),cap(f,0),0,ivory)
    }
  }
  m.box(x,y-.15,z,w,.145,d,ivory,0,0,true)
}
function sash(m,x,z,n=1,shutters=false){
  const w=.86*n+.14
  m.box(x,.89,z,w,1.45,.115,ivory)
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*.86
    panel(m,u,.968,z+.06,.795,1.29,glass)
    panel(m,u,1.6,z+.07,.805,.048,0,ivory)
    panel(m,u,1.64,z+.072,.025,.61,0,ivory)
  }
  if(shutters)for(const s of [-1,1])m.box(x+s*(w/2+.169),.9,z,.294,1.43,.078,slate,5)
  m.box(x,.835,z+.043,w+.11,.075,.195,ivory)
}
function entry(m,x,z,paint){
  m.box(x,.155,z,1.216,2.232,.128,ivory)
  panel(m,x,.17,z+.067,1.036,2.113,0,paint)
  panel(m,x,1.36,z+.072,.78,.72,0,ivory)
  panel(m,x,1.407,z+.076,.69,.625,glass)
  m.box(x+.398,1.06,z+.098,.073,.084,.115,0xb49668)
  m.box(x-.83,1.707,z+.05,.169,.288,.164,slate)
  panel(m,x-.83,1.746,z+.135,.126,.193,0,0xffdd9b)
  if(m.winterFace){
    // A small seasonal wreath uses the same removable faces as the town.
    const point=(j,r)=>[x+r*Math.cos(j*Math.PI/6),1.19+r*Math.sin(j*Math.PI/6),z+.083]
    for(let j=0;j<12;j++)m.winterFace(point(j,.242),point(j+1,.242),point(j+1,.138),point(j,.138),0,j%2?0x385b38:0x49784b)
    m.winterFace([x-.123,1.346,z+.09],[x+.123,1.346,z+.09],[x+.08,1.457,z+.09],[x-.08,1.457,z+.09],0,0xc9443f)
  }
}

function house(x,z,wide){
  const door=wide?-.34:.46,half=wide?1.67:1.28
  const paint=wide?0xcaa98c:0xd8dbcb,roof=wide?0x56616b:0x626969
  const wall=wide?3.17:2.826
  return {x,z,open:true,
    collide(solid,post,b){
      solid(0,0,b.w-.4,b.d-.4)
      for(const s of [-1,1])post(door+s*half,b.d/2+.902,.176)
    },
    draw(m,b,near){
      m.place(b)
      const X=b.w/2-.2,Z=b.d/2-.2
      if(!near){
        m.box(0,-.046,0,2*X,.42,2*Z,0xa9a297,concrete)
        walls(m,b,X,Z,.374,wall-.425,wide?80:63,paint)
        if(wide){
          const u=X+.38,v=Z+.38
          const A=[-u,wall,v],B=[u,wall,v],C=[u,wall,-v],D=[-u,wall,-v]
          const L=[-.93,b.height,0],R=[.93,b.height,0]
          m.face(A,B,R,L,1,roof);m.face(B,C,R,null,1,roof)
          m.face(C,D,L,R,1,roof);m.face(D,A,L,null,1,roof)
          m.box(0,wall-.178,0,2*u,.174,2*v,ivory,0,0,true)
          m.box(0,b.height-.028,0,1.94,.083,.17,roof)
        }else ridge(m,0,0,2*X+.69,2*Z+.69,wall,b.height-wall,paint,roof)
        ridge(m,door,Z+.445,2*half+.72,2.147,2.628,wide?.83:.45,ivory,roof)
        for(const s of [-1,1])m.box(door+s*half,.15,Z+1.102,.146,2.366,.146,ivory)
        return
      }
      entry(m,door,Z,wide?0x4b555b:0x416056)
      if(!wide){
        for(const u of [-.56,3.01]){
          m.box(-.76,3.58,u,.18,.458,.18,slate)
          m.box(-.76,4.015,u,.241,.058,.241,zinc)
        }
        for(const u of [-2.84,2.84])panel(m,u,2.36,Z+.008,1.61,.069,0,ivory)
      }
      for(const s of [-1,1]){
        sash(m,wide?s*3.56:s*2.84,Z,wide?2:1,true)
        m.box(door+s*half,.158,Z+1.102,.26,.462,.26,paint,80)
        m.box(door+s*half,.611,Z+1.102,.298,.077,.298,ivory)
        m.box(s*(X+.031),.055,Z-.08,.074,wall-.166,.084,ivory)
        m.box(s*(X-.06),.345,Z+.012,.119,wall-.503,.048,ivory)
      }
      m.box(door,-.015,Z+.73,2*half+.52,.179,1.49,0xe7e1d3,concrete,concrete)
      m.box(door,.001,Z+1.632,1.72,.082,.326,0xe6dfcf,concrete,concrete)
      // Short walk to the hardstand on the south side of each building.
      const edge=wide?9.2:7.92
      m.box((door+edge)/2-.378,.008,Z+2.146,edge-door+.756,.019,1.134,0xe3ddd1,0,concrete)
      m.place(offset(b,0,0,Math.PI))
      for(const u of [-2.22,1.92])sash(m,u,Z,wide?2:1)
      for(const s of [-1,1]){
        m.place(offset(b,0,0,s*Math.PI/2))
        for(const u of wide?[-2.92,2.92]:[-6.12,-1.68,2.34,6.48])sash(m,u,X,wide?2:1)
      }
      m.place(b)
    }}
}

const silverRoof={x:220,z:410.7,open:true,
  collide(solid,post,b){solid(0,0,b.w-.46,b.d-.46)},
  draw(m,b,near){
    m.place(b)
    const X=b.w/2-.23,Z=b.d/2-.23
    if(!near){
      m.box(0,-.05,0,2*X,.52,2*Z,0xc5c0b7,concrete)
      walls(m,b,X,Z,.47,3.081,2,0xd7dcdb)
      ridge(m,0,0,2*X+.636,2*Z+.636,3.68,b.height-3.68,0xd7dcdb,0xcdcfcc,true)
      return
    }
    // Two pale strips break up the long silver roof.
    const level=x=>b.height+.023-(b.height-3.68)*Math.abs(x)/(X+.318)
    for(const z of [-2.82,2.43]){
      const l=-4.63,r=-1.25
      m.face([l,level(l),z+.49],[r,level(r),z+.49],[r,level(r),z-.49],[l,level(l),z-.49],2,0xffffff)
    }
    for(const x of [-5.08,-.57]){
      m.box(x,.022,Z,3.972,3.218,.15,slate)
      panel(m,x,.032,Z+.078,3.738,3.088,58,0xe4dfd5)
      for(let i=-1;i<=1;i++)panel(m,x+i*1.088,2.22,Z+.09,.873,.363,glass)
      m.box(x,3.238,Z+.046,4.16,.077,.342,zinc)
      m.box(x,.004,Z+1.21,4.071,.025,2.55,0xe4e1da,0,concrete)
    }
    entry(m,3.05,Z,0x4d5960)
    m.box(3.05,.004,Z+.567,1.695,.154,1.164,0xd3cab9,concrete,concrete)
    sash(m,5.8,Z,2)
    m.box(4.731,2.683,Z+.32,5.29,.147,.84,zinc,2,2,true)
    for(const s of [-1,1]){
      m.place(offset(b,0,0,s*Math.PI/2))
      for(const x of [-4.526,0,4.526])panel(m,x,2.16,X+.021,1.89,.75,5)
      for(const d of [-1,1])m.box(d*(Z-.133),.112,X+.071,.097,3.433,.124,zinc)
    }
    m.place(b)
  }}

export const millEast=[house(176.52,414.39,false),house(184.76,395.08,true),silverRoof]
