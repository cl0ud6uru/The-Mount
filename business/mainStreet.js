import {sculpture} from '../sissyPatio.js'
import {shift,turn,chainLink,board,black,iron,white,metal,brick,panes,courses,entrance,gable,awning,rail,flowerBox,pot,hip,shingle,shedRoof,vent} from './kit.js'

const red=0xa7604b,cream=0xeee7dc,pewter=0x53565d
const floristGold={text:'MW Florist',ink:'#ffd778',font:'bold 1em Georgia'}
const navy={paper:'#18325a',ink:'#e8c471',text:'MW',sub:'FLORIST  &  COFFEE',font:'italic bold 1em Georgia'}

function cafeTable(m,x,z,umbrella){
  const {rod}=sculpture(m,x,z)
  rod([0,.11,0],[0,.81,0],.054,.039,black)
  rod([0,.8,0],[0,.84,0],.49,.49,black,10)
  for(const s of [-1,1]){
    const cx=x+.77*s
    m.box(cx,.48,z,.43,.044,.49,black)
    for(const sign of [-1,1]){
      m.box(cx-.18*s,.1,z+sign*.19,.029,.41,.029,black)
      m.box(cx+.18*s,.1,z+sign*.19,.029,.86,.029,black)
      m.box(cx+.18*s,.71+sign*.111,z,.04,.051,.41,black)
    }
  }
  if(!umbrella)return
  m.box(x,.84,z,.04,1.58,.04,black)
  const p=(j,r,y)=>[x+Math.sin(j*Math.PI/6)*r,y,z+Math.cos(j*Math.PI/6)*r]
  for(let j=0;j<12;j++){
    const q=k=>p(k,k%2?.182:.245,1.36)
    m.face(q(j),q(j+1),p(j+1,.04,2.37),p(j,.04,2.37),0,j%2?0x7b7063:0xae9c86)
  }
}

function driveFlag(c,w,h){
  c.fillStyle='#c84936'
  c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.16);c.quadraticCurveTo(0,0,w,0);c.lineTo(w,h*.962);c.fill()
  c.fillStyle='#f2c843';c.fillRect(0,h*.884,w,h*.099)
  c.fillStyle='#ab3c27';c.font='bold '+h*.068+'px Arial';c.textAlign='center';c.fillText('OPEN',w*.5,h*.965,w*.875)
  c.textBaseline='middle';c.textAlign='center';c.font='900 '+h*.069+'px Arial';c.fillStyle='#fffbef'
  for(const [i,l] of [...'DRIVE THRU'].entries())c.fillText(l,w*.52,h*(.11+i*.08),w*.85)
}

// West Avenue runs along the long wall. The taller ridge steps right
// above the entrance and shares a continuous slope with the back roof.
const coffeeOffset=1.2,patioPosts=[-6.12,1.21],patioZ=[15.43,19.89]
const tables=[[-4.78,17.23],[-2.315,17.23],[-4.8,21.64],[-2.134,21.64],[4.16,21.93]]
function coffeeRoof(m){
  const color=0x888691
  gable(m,0,-5.704,13.92,27.55,2.975,3.21,color,white,cream,16)
  // Shift the front ridge by one metre while retaining the west gutter.
  const eave=[-6.96,3.107],peak=[1.037,6.79],east=[7.195,3.959]
  const pt=([x,y],z,fall=0)=>[x,y-fall,z]
  const back=8.071,front=15.118
  for(const [l,r] of [[eave,peak],[peak,east]]){
    m.face(pt(l,front),pt(r,front),pt(r,back),pt(l,back),shingle,color)
    for(const [z,a,b] of [[front,l,r],[back,r,l]])
      m.face(pt(a,z,.125),pt(b,z,.125),pt(b,z),pt(a,z),0,cream)
    const side=l===eave?l:r,a=l===eave?back:front,b=l===eave?front:back
    m.face(pt(side,a,.125),pt(side,b,.125),pt(side,b),pt(side,a),0,cream)
  }
  // Close the stepped end and the strip above the lower east wall.
  m.face([-6.83,3.082,8.085],[.998,6.699,8.085],[6.84,3.082,8.085],null,16,white)
  m.face([.998,6.699,8.085],[6.84,3.86,8.085],[6.84,3.082,8.085],null,16,white)
  m.face([6.73,3.075,14.816],[6.73,3.075,8.074],[6.73,4.082,8.074],[6.73,4.082,14.816],16,white)
  m.face([-6.718,3.051,14.864],[6.736,3.051,14.864],[6.736,4.045,14.864],[1.035,6.704,14.864],brick,red)
  // A separate open pavilion has a three-sided roof running into the brick.
  const A=[-6.833,3.464,20.364],B=[1.91,3.464,20.364],C=[1.91,3.464,14.839],D=[-6.833,3.464,14.839]
  const P=[-2.46,5.397,16.19],Q=[-2.46,5.397,14.839]
  for(const [a,b,c,d] of [[A,B,P,null],[B,C,Q,P],[D,A,P,Q]]){
    m.face(a,b,c,d,shingle,0x827c80)
    m.face(c,b,a,d,0,0x443632)
    const low=([x,y,z])=>[x,y-.168,z]
    m.face(low(a),low(b),b,a,0,0x796150)
  }
}
function florist(m,b,near){
  const street=shift(b,0,-coffeeOffset),front=shift(street,0,0,turn)
  m.place(front)
  if(!near){
    m.box(0,-.045,-2.165,13.46,3.12,33.97,white,16)
    courses(m,0,.078,14.843,13.461,2.992,red)
    coffeeRoof(m)
    m.box(0,.018,14.901,13.44,.267,.177,cream)
    for(const [x,w] of [[-5.31,2.22],[-2.602,2.62],[3.15,2.345],[5.496,1.824]]){
      panes(m,x,.657,14.913,w,1.935,3,iron,3,83)
      for(const s of [-1,1])m.box(x+s*(w*.5+.078),.623,14.93,.142,2.018,.164,iron)
    }
    entrance(m,.32,.101,14.914,2.082,2.554)
    m.sign(1.043,5.194,14.893,3.83,.614,floristGold)
    m.sign(1.043,4.514,14.893,.622,.509,{...floristGold,text:'&'})
    m.sign(1.043,3.854,14.893,4.296,.64,{...floristGold,text:'Coffee Bar'})
    for(const x of patioPosts){
      m.box(x,3.101,17.654,.171,.215,5.451,0x493127,0,0,true)
      for(const z of patioZ)m.box(x,.09,z,.16,3.09,.16,0x45332e)
    }
    for(const z of patioZ)m.box(-2.46,3.134,z,8.56,.199,.157,0x614535,0,0,true)
    m.box(-.005,.019,19.766,13.885,.072,10.67,0xd2c8b5,0,66)
    // Concrete continues to the stair and the paved walk in front of Grace.
    m.face([6.849,.074,24.481],[12.037,.074,23.84],[10.757,.074,14.47],[6.849,.074,14.47],66,0xd2c8b5)
    m.place(street)
    m.box(-1.76,-.035,8.088,35.93,.061,2.73,0x555454,0,3)
    courses(m,11.723,.083,6.741,6.192,2.972,red)
    panes(m,13.011,.786,6.831,3.214,1.94,7,black,5,83)
    entrance(m,9.957,.055,6.82,1.094,2.087,black,false)
    awning(m,9.957,2.78,6.846,2.083,.732,.293,black,.079)
    m.box(9.957,2.152,6.826,1.113,.64,.137,black)
    for(const [i,text] of ['DRIVE','THRU','OPEN'].entries())
      m.sign(9.957,2.663-i*.202,6.905,.661,.222,{text,ink:'#ff79d2'})
    for(const x of [-16.067,-4.41,6.167]){
      m.box(x,.062,6.768,1.202,2.156,.102,black)
      for(const s of [-1,1])m.box(x+s*.768,.091,6.813,.279,2.101,.089,iron,16)
    }
    panes(m,-10.713,1.019,6.812,1.583,1.104,2)
    board(m,.406,2.229,6.842,2.193,.872,{text:'COFFEE',sub:'DRIVE-THRU',paper:'#322e2e'})
    // Gold trim and counter around the sliding pickup window.
    m.box(1.46,1.021,6.808,1.391,.939,.122,0xb38a43)
    panes(m,1.46,1.113,6.912,1.246,.745,2,black)
    m.box(1.459,1.024,7.008,1.48,.091,.541,0xc09e57)
    for(const x of [-18.93,-8,4.791,14.726])m.box(x,.061,6.803,.096,2.977,.082,cream)
    return
  }
  const {rod}=sculpture(m,0,0)
  for(const x of patioPosts){
    for(const z of patioZ){
      rod([x,2.446,z],[x+(x<0?.693:-.693),3.158,z],.059,.059,0x443123)
      rod([x,2.446,z],[x,3.158,z+(z<18?.714:-.714)],.059,.059,0x443123)
    }
    for(let i=0;i<12;i++)m.box(x,2.983,15.497+i*.39,.051,.107,.051,0xffdb8d)
  }
  for(let i=0;i<18;i++)m.box(-5.867+.391*i,3.032,19.883,.058,.101,.058,0xffdd9e)
  for(const [x,z] of tables)cafeTable(m,x,z,z>20)
  for(const [x,z] of [[-6.38,20.19],[1.165,20.232],[-5.92,15.384],[-1.423,15.451],[3.722,15.497],[6.146,15.502]])
    pot(m,x,.098,z,.312,true)
  for(const x of [2.543,5.542]){
    m.box(x,.098,18.28,.915,.363,2.417,0x533b31,72)
    m.box(x,.461,18.28,.918,.178,2.404,0xb1a698)
    m.box(x+(x>4?.39:-.39),.581,18.28,.169,.545,2.412,0x665044)
    for(const z of [17.124,19.433])m.box(x,.46,z,.907,.342,.137,0x604638)
  }
  m.box(4.041,.105,18.259,.779,.474,1.343,0x624738,72)
  pot(m,4.041,.58,18.259,.132,true)
  // The drive-through flag and suspended sign share the small lawn at the corner.
  m.box(-3.113,.043,25.331,.088,4.119,.088,iron)
  m.box(-2.568,4.063,25.331,1.291,.062,.079,black)
  for(const x of [-2.703,-2.108])m.box(x,3.833,25.331,.024,.242,.029,black)
  board(m,-2.407,3.489,25.331,.982,.834,navy)
  for(const x of [-5.932,1.019]){
    m.box(x,2.48,19.711,.022,.647,.022,black)
    pot(m,x,2.106,19.711,.211,true)
  }
  for(const face of [0,Math.PI]){
    m.place(shift(front,-1.786,24.931,.375+face))
    m.sign(0,1.904,.009,.811,3.118,driveFlag)
  }
  m.place(front)
  rod([-2.236,.074,25.103],[-2.037,3.416,25.037],.022,.014,black,5)
  m.sign(-4.94,1.907,15.036,1.106,.468,{text:'OPEN',ink:'#aae4ff'})
  m.box(1.045,5.792,14.897,.725,.391,.06,cream)
  for(let i=0;i<5;i++)m.box(1.045,5.836+.066*i,14.935,.648,.037,.028,pewter)
  m.place(street)
  for(const s of [-1,1]){
    m.box(9.957+s*.741,.212,6.777,.36,1.928,.119,iron,16)
    rod([9.957+s*.702,2.221,6.859],[9.957+s*.702,2.859,7.457],.042,.042,black,4)
  }
  m.sign(13.011,2.429,6.921,1.229,.348,{text:'Coffee',ink:'#ffcf86',font:'italic 1em Georgia'})
  flowerBox(m,13.018,.147,7.067,3.19)
  for(const x of [11.15,14.881])pot(m,x,.053,7.191,.276,true)
  for(const x of [-18.33,-13.28,-7.4,-2.43,2.8,7.8]){
    m.box(x,.027,8.251,.81,.008,.11,white)
    m.face([x-.34,.038,8.56],[x-.34,.038,7.943],[x-.93,.038,8.251],null,0,white)
  }
  for(const x of [7.461,7.877,8.301]){
    m.box(x,1.368,6.826,.31,.394,.178,0x827e73)
    m.box(x,1.762,6.805,.041,1.39,.042,0x8d8b84)
  }
  for(const x of [-16.067,-4.41,6.167]){
    for(const y of [.593,1.483])m.box(x,y,6.839,.81,.578,.06,0x29282c)
    m.box(x+.38,.964,6.934,.063,.074,.148,0xd3d0c6)
  }
  // Turned sheet metal vents along the dark shingle ridge.
  for(const [x,z] of [[-13.33,.38],[-7.131,.621],[-2.857,.676],[2.704,.407]]){
    rod([x,5.926,z],[x,6.637,z],.158,.142,pewter,8)
    rod([x,6.579,z],[x,6.717,z],.296,.232,iron,8)
  }
}

// The hipped upper storey runs behind a short gabled shop. The survey
// anchor is the centre of the older outline, west of the actual ridge.
const graceX=1.36,graceZ=.33,stairX=-5.51
function grace(m,b,near){
  const house=shift(b,graceX,graceZ)
  m.place(house)
  const paint=0x92969f
  if(!near){
    m.box(0,-.06,0,9.66,8.68,17.14,paint,16)
    for(const x of [-4.78,4.78])for(const z of [-8.52,8.52])
      m.box(x,.04,z,.18,8.52,.19,white)
    m.place(shift(house,0,0,turn))
    hip(m,0,0,17.95,10.41,8.696,2.91,0x80838a,shingle,white)
    m.place(house)
    for(const y of [8.31,8.47])m.box(0,y,0,9.91,.081,17.36,white)
    for(const x of [-2.28,2.28])panes(m,x,5.502,8.616,2.01,1.99,1,white)
    m.box(0,-.04,10.068,9.62,2.864,3.044,0xaa6950,brick)
    courses(m,0,.073,11.608,9.597,2.736,0x994e37)
    gable(m,0,10.18,10.07,3.516,2.778,2.71,0x86868c,0x7c7f88,cream,63)
    for(const x of [-2.79,2.79])panes(m,x,.356,11.676,3.35,2.284,2,white,1,x>0?82:81)
    entrance(m,0,.114,11.695,1.37,2.396,black,false)
    awning(m,0,2.77,11.814,2.89,1.122,1.096,black,.269)
    m.sign(0,2.639,12.987,2.42,.229,{text:'156',font:'bold 1em Georgia'})
    m.sign(0,3.345,12.378,2.806,.89,{text:'Grace',sub:'O N   M A I N',ink:'#efd390',font:'italic bold 1em Georgia'},-1.024)
    m.sign(3.13,2.314,11.795,1.073,.315,{text:'OPEN'})
    m.box(0,.037,12.786,9.88,.047,2.426,0xb07c64,0,brick)
    m.place(shift(house,4.83,0,turn))
    for(const x of [-5.41,3.47])panes(m,x,5.57,.038,1.113,1.552,1,cream,2)
    panes(m,-10.231,.489,.048,2.22,2.06,2,white,1,82)
    m.place(shift(house,0,-8.57,2*turn))
    for(const x of [-2.52,1.92])panes(m,x,5.49,.044,1.22,1.75,1,white,2)
    panes(m,-1.128,1.257,.057,1.54,1.09,2,cream)
    entrance(m,-3.55,.086,.045,1.031,2.126,white,false)
    m.place(shift(house,-4.83,0,-turn))
    for(const x of [-5.12,1.25])panes(m,x,5.48,.04,1.17,1.388,1,cream,2)
    entrance(m,4.683,3.818,.04,1.198,2.39,black,false)
    return
  }
  for(const x of [-3.66,-1.96,1.96,3.66]){
    flowerBox(m,x,.252,11.953,1.496)
    for(const dx of [-.633,.633])m.box(x+dx,.086,11.953,.042,.188,.082,black)
  }
  for(const x of [-1.12,1.12,4.643])pot(m,x,.089,12.016,.207,true)
  const {rod}=sculpture(m,0,0)
  for(const side of [-1,1]){
    const cord=t=>[side*(4.692-t*3.272),2.783-.932*t*(1-t),11.919+t*.36]
    for(let i=0;i<5;i++){
      rod(cord(i/5),cord((i+1)/5),.011,.011,black,4)
      const [x,y,z]=cord((i+.5)/5)
      m.box(x,y-.087,z,.047,.096,.055,0xffd78c)
    }
  }
  // Street stair, porch and lean-to roof at the upper door.
  const step=.269,rise=.177,front=11.408
  for(let j=0;j<21;j++)m.box(stairX,.087+j*rise,front-j*step,1.28,rise,.27,iron)
  m.box(stairX,3.56,4.68,1.337,.244,2.434,iron,0,0,true)
  for(const x of [stairX-.6,stairX+.6]){
    rod([x,1.209,11.537],[x,4.763,5.843],.039,.039,iron)
    for(let i=0;i<21;i++)m.box(x,.214+i*rise,front-i*step,.038,1.047,.038,black)
    for(const z of [3.51,5.832])m.box(x,0,z,.092,6.315,.092,iron)
  }
  rail(m,stairX,3.804,3.51,1.2,.966,black)
  m.place(shift(house,stairX-.6,4.67,-turn))
  rail(m,0,3.804,0,2.32,.966,black)
  m.place(house)
  shedRoof(m,stairX-.87,stairX+.778,6.149,3.21,6.36,6.39,metal,black,iron)
  for(let i=0;i<3;i++)m.box(0,.08+i*.028,12.407-i*.271,1.66,.031,.274,0xb9977b)
}

// The wall separates the raised brick walk from the delivery yard. Only
// the wall and its two piers are solid. The three steps stay traversable.
const mingusWall=[[-20.04,12.275,3.82,.318],[-21.95,12.225,.586,.552],[-18.2,12.225,.36,.426]]
function mingusSteps(m){
  const back=12.42,cx=-20.69,left=-22.29,end=-6.34,stone=0xb3a391
  // Follow the slight angle of the Bardstown curb. The outer strip stays
  // below the first tread and stops short of the service drive to the left.
  const edge=x=>14.44+.04*(x+22)
  for(let i=0;i<8;i++){
    const l=left+(end-left)*i/8,r=left+(end-left)*(i+1)/8
    const a=[l,.118,edge(l)],b=[r,.118,edge(r)]
    m.face(a,b,[r,.118,back],[l,.118,back],brick,0xbf9079)
    m.face([l,.007,edge(l)],[r,.007,edge(r)],b,a,0,stone)
  }
  m.face([left,.007,back],[left,.007,edge(left)],[left,.118,edge(left)],[left,.118,back],0,stone)
  m.face([end,.007,edge(end)],[end,.007,back],[end,.118,back],[end,.118,edge(end)],0,stone)
  m.face([end,.007,back],[left,.007,back],[left,.118,back],[end,.118,back],0,stone)
  // Concentric quarter circles keep the nosing and riser of each tread
  // together. The top landing has brick paving inside a narrow stone border.
  const arc=(i,r,y)=>[cx-r*Math.sin(i*Math.PI/16),y,back+r*Math.cos(i*Math.PI/16)]
  for(let j=0;j<3;j++){
    const y=.19+j*.073,low=j?y-.073:.118,r=1.577-.263*j,inner=r-(j===2?.087:.263)
    for(let i=0;i<8;i++){
      const a=arc(i+1,r,y),b=arc(i,r,y),c=arc(i,inner,y),d=arc(i+1,inner,y)
      m.face(arc(i+1,r,low),arc(i,r,low),b,a,0,0x897864)
      m.face(a,b,c,d,0,stone)
      if(j===2)m.face(d,c,[cx,y,back],null,brick,0xb88e74)
    }
    m.face([cx,low,back],[cx-r,low,back],[cx-r,y,back],[cx,y,back],0,stone)
    m.face([end,low,back+r],[end,low,back],[end,y,back],[end,y,back+r],0,stone)
    for(let i=0;i<7;i++){
      const l=cx+(end-cx)*i/7,u=cx+(end-cx)*(i+1)/7
      const a=[l,y,back+r],b=[u,y,back+r],c=[u,y,back+inner],d=[l,y,back+inner]
      m.face([l,low,back+r],[u,low,back+r],b,a,0,i%2?0x92816e:0x8d7c69)
      m.face(a,b,c,d,0,i%2?stone:0xb6a695)
      if(j===2)m.face(d,c,[u,y,back],[l,y,back],brick,0xb88e74)
    }
  }
}

function mingusTerrace(m,near){
  const [wall,pier]=mingusWall,[x,z]=pier
  if(!near){
    mingusSteps(m)
    for(const [i,[u,v,w,d]] of mingusWall.entries()){
      const top=i?1.388:.472
      m.box(u,-.015,v,w,top+.015,d,0x989798,brick)
      m.box(u,top,v,w+.085,.081,d+.074,0xece5d7,0,66)
    }
    // Two iron panels and a heavier center post between the masonry piers.
    m.box(-19.99,.553,z,.066,.865,.066,black)
    for(const y of [.593,1.344])m.box(wall[0],y,z,3.47,.036,.052,black)
    return
  }
  for(const side of [-1,1]){
    for(let i=1;i<14;i++)m.box(-19.99+side*i*.116,.629,z,.019,.715,.019,black)
    m.box(-19.99+side*1.598,.553,z,.052,.833,.052,black)
    // Small open diamonds in the ironwork, visible from both approaches.
    for(const offset of [.58,1.16]){
      const point=(j,r)=>[-19.99+side*offset+r*Math.cos(j*turn),.974+1.72*r*Math.sin(j*turn),z+.013]
      for(let j=0;j<4;j++){
        const a=point(j,.1),b=point(j+1,.1),c=point(j+1,.08),d=point(j,.08)
        m.face(a,b,c,d,0,black)
        m.face(d,c,b,a,0,black)
      }
    }
  }
  m.box(-19.99,1.409,z,.096,.038,.096,black)
  // Tapered lantern with four glazed sides, a peaked cap and a small finial.
  m.box(x,1.469,z,.166,.05,.166,black)
  m.box(x,1.519,z,.087,.084,.087,black)
  m.box(x,1.603,z,.26,.036,.26,black)
  const corner=(i,r,y)=>[x+(i===1||i===2?r:-r),y,z+(i<2?r:-r)]
  const {rod}=sculpture(m,0,0)
  for(let i=0;i<4;i++){
    const k=(i+1)%4,a=corner(i,.111,1.639),b=corner(i,.173,1.947)
    m.face(a,corner(k,.111,1.639),corner(k,.173,1.947),b,0,0xe4dbc1)
    rod(a,b,.018,.018,black,4)
    m.face(corner(i,.209,1.978),corner(k,.209,1.978),[x,2.083,z],null,0,black)
  }
  m.box(x,1.947,z,.418,.031,.418,black,0,0,true)
  m.box(x,2.054,z,.047,.093,.047,black)
}

// Three different roof lines share one cadastral footprint. Preserve the rear
// notch and the alley to the pub, including the white wings on the dark wall.
function row(m,b,near){
  m.place(b)
  mingusTerrace(m,near)
  if(!near){
    // Mingus Electric and the adjoining realty office.
    // The low rear service wing occupies the west edge of the alley.
    m.box(-12.098,-.03,5.504,11.844,5.61,13.901,0xc8c6c1,16)
    gable(m,-12.085,5.493,12.23,14.526,5.491,1.51,0xd3d2cd,0xc9c7c4,cream,16,metal)
    m.box(-15.202,-.03,-6.922,5.548,2.526,11.064,0xd6d3ce,16)
    m.place(shift(b,-15.224,-6.922,-turn))
    shedRoof(m,-5.673,5.589,2.946,-2.96,2.52,3.099,metal,0xcecdca,white)
    for(const side of [-1,1]){
      const x=side*5.519
      m.face([x,2.49,side*2.868],[x,2.49,-side*2.868],[x,3.01,-2.868],null,16,white)
    }
    m.place(b)
    m.box(-12.452,2.478,-6.958,.096,.571,10.95,white,16)
    courses(m,-12.12,.32,12.468,11.71,3.31,0xad694f)
    courses(m,-12.12,3.57,12.48,11.71,1.984,0xc6c8c7,16)
    for(const x of [-15.37,-8.62])panes(m,x,3.957,12.545,1.988,1.393,2,white,2)
    for(const x of [-16.19,-11.18])panes(m,x,.992,12.55,1.99,2.015,4,cream,4)
    for(const s of [-1,1]){
      m.box(-13.73+s*.45,.337,12.569,.89,2.23,.167,0x2256ac)
      panes(m,-13.73+s*.45,1.424,12.66,.828,1.11,3,0x1f4a91,3)
    }
    panes(m,-13.73,2.61,12.567,1.84,.374,4,cream)
    m.box(-7.032,.331,12.57,1.01,2.47,.175,0xf16c50)
    panes(m,-7.032,1.474,12.657,.886,1.17,1,0xdb604a)
    board(m,-8.77,1.99,12.583,1.91,1.95,{paper:'#faf9f4',text:'TC REALTY',ink:'#292f36',sub:'MOUNT WASHINGTON',second:'#c54927'},white)
    m.sign(-7.038,2.94,12.593,.94,.287,{text:'135',paper:'#252326'})
    awning(m,-12.088,3.476,12.464,11.92,.437,.16,pewter,.112)
    m.box(-12.08,3.318,12.91,11.93,.16,.193,white)
    // Entourage, deep gray board and batten above an exposed timber header.
    m.box(.035,-.02,1.34,11.11,5.689,22.12,0x5c6268,63)
    m.box(-5.822,-.02,5.46,.78,5.689,13.86,pewter,63)
    gable(m,-.265,1.3,12.21,22.94,5.585,1.45,0x86858c,0x5c6268,iron,63)
    m.box(-.266,4.18,12.456,11.73,1.464,.081,0x5c6268,63)
    for(const x of [-3.68,-.288,3.1])panes(m,x,4.122,12.556,x===-.288?.993:1.991,1.331,x===-.288?1:2,black,2)
    m.box(-.27,3.112,12.668,11.88,.334,.53,0xc38d68,72,0,true)
    board(m,-2.32,3.748,12.81,2.818,.774,{text:'ENTOURAGE',sub:'H A I R   L O U N G E',font:'1em Georgia'},0x232325)
    m.box(-.246,.102,12.5,11.67,2.993,.138,0x28282a)
    for(const x of [-5.975,-4.23,5.45])m.box(x,.092,12.657,.253,3.033,.323,0x474b4e)
    for(const x of [-3.52,-2.439,-.013,1.136,2.273,4.773])panes(m,x,.253,12.625,1.171,2.754,1,black,1,x===-.013||x===-3.52?84:81)
    for(const x of [-1.213,3.516])entrance(m,x,.149,12.653,1.277,2.814,black,false)
    // Modern Market occupies the taller part of the old brick building.
    m.box(11.844,-.02,1.34,12.25,3.149,22.149,0xb87956,brick)
    m.box(9.663,3.028,1.34,7.55,2.695,22.16,0xe6dace,16)
    // Steep tan hip above the tall bay. A short green metal roof covers
    // the rear rooms and another drains toward the alley beside Gallant Fox.
    const a=[5.797,5.844,12.64],c=[13.596,5.844,12.64],d=[13.596,5.844,-4.166],e=[5.797,5.844,-4.166]
    const p=[9.69,8.483,9.144],q=[9.69,8.483,-.803]
    m.face(a,c,p,null,metal,0xd3ac80);m.face(c,d,q,p,metal,0xcdaa78)
    m.face(d,e,q,null,metal,0xd4b98c);m.face(e,a,p,q,metal,0xc5a67a)
    m.box(9.694,5.691,4.227,7.811,.154,16.849,cream)
    shedRoof(m,5.802,13.52,-4.149,-9.918,5.822,5.804,metal,0x87a098,cream)
    m.place(shift(b,15.74,1.3,turn))
    shedRoof(m,-11.218,11.248,2.388,-2.341,3.213,3.647,metal,0x7e9c90,cream)
    m.face([11.075,3.112,2.204],[11.075,3.112,-2.321],[11.075,3.576,-2.321],[11.075,3.145,2.204],brick,0xb87956)
    m.place(b)
    courses(m,11.89,.064,12.485,12.15,3.21,0x9f6245)
    courses(m,9.716,3.26,12.479,7.548,2.46,0xe7d9ca,16)
    for(const x of [7.433,11.861]){
      panes(m,x,.47,12.556,2.646,2.364,2,cream,2,82)
      flowerBox(m,x,.165,12.864,2.47)
    }
    entrance(m,9.631,.118,12.601,1.33,2.672,cream,false)
    awning(m,11.8,3.14,12.39,12.699,1.274,.83,pewter,.112)
    board(m,9.71,2.842,13.565,5.862,.45,{text:'THE  MODERN  MARKET',font:'bold 1em Georgia',ink:'#f4e7d6'},0x373936)
    entrance(m,13.965,.142,12.601,1.079,2.49,0xb63732,false)
    panes(m,16.177,.676,12.614,2.73,1.889,2,cream,1,84)
    m.box(15.741,2.588,12.813,4.55,.43,.19,0x273445)
    // The September 2024 view shows white lettering beside the red door.
    for(const [i,text] of ['TATTOO','&','PIERCING'].entries())
      m.sign(16.177,2.135-.373*i,12.711,2.428,.366,{text,font:'1em Georgia'})
    // The end panel with painted wings turns the corner toward the pub.
    m.place(shift(b,17.985,9.94,turn))
    m.box(0,.061,.053,4.82,2.761,.135,0x36232a)
    m.place(b)
    return
  }
  for(let j=0;j<14;j++){
    const x=-16.75+j*2.571,edge=14.84+x*.005
    m.box(x,-.045,(12.408+edge)/2,2.571,.136,edge-12.408,0xe4dacf,0,66)
    m.box(x+1.227,.092,(12.408+edge)/2,.022,.009,edge-12.408,0x887768)
  }
  const {rod}=sculpture(m,0,0)
  m.box(-11.39,3.837,13.396,.063,.064,1.847,iron)
  for(const z of [13.093,14.091])m.box(-11.39,3.71,z,.042,.138,.042,iron)
  for(const side of [-1,1]){
    rod([-11.39+side*.96,4.478,12.465],[-11.39,3.869,14.277],.018,.018,iron,4)
    m.place(shift(b,-11.39,13.592,side*turn))
    board(m,0,3.191,.073,1.434,1.059,{paper:'#f5f4eb',text:'ME',sub:'MINGUS ELECTRIC',ink:'#314589',second:'#2c5446'},white)
    m.place(b)
  }
  for(const x of [-5.36,-3.11,1.49,4.893,14.789])pot(m,x,.109,13.12,.246,false)
  for(let i=0;i<7;i++)m.box(-5.135,.152+i*.181,12.775-i*.072,1.237,.127,.195,0x754b37)
  m.box(15.718,2.97,13.65,4.39,.022,.022,black)
  for(const x of [13.555,17.881])m.box(x,2.97,13.65,.022,.068,.022,black)
  for(let i=0;i<20;i++)m.box(13.619+i*.221,2.882,13.65,.053,.092,.059,0xffdc8d)
  for(const x of [13.3,17.954]){
    m.box(x,2.589,12.973,.124,.071,.291,iron)
    m.box(x,2.412,13.086,.124,.177,.124,0xffda9c)
    m.box(x,2.389,13.086,.153,.032,.153,black)
  }
  for(const x of [5.797,13.3,17.954])m.box(x,.103,12.824,.096,3.161,.105,cream)
  vent(m,-15.692,2.691,-5.19,1.033,.87,.382)
  vent(m,14.729,3.499,-5.19,1.186,.946,.446)
  for(const x of [-15.58,-10.31,4.182,13.769]) {
    m.place(shift(b,x,x< -12?-12.467:x< -6?-1.52:-9.775,Math.PI))
    entrance(m,0,.04,.06,1.033,2.114,cream,false)
  }
}

const sides=[[-47,15.98,24.7,15.98],[24.7,15.98,26.24,13.83],[26.24,13.83,30.1,-13.18],[-47,15.98,-47,-3.6]]
function lot(m,b,near){
  // Temporary fence around the cleared northwest corner of Old Mill.
  for(const [x,z,u,v] of sides){
    const n=Math.ceil(Math.hypot(u-x,v-z)/3.36),w=Math.hypot(u-x,v-z)/n
    const a=-Math.atan2(v-z,u-x)
    for(let i=0;i<n;i++){
      const px=x+(u-x)*(i+.5)/n,pz=z+(v-z)*(i+.5)/n
      if(!near){
        m.place(shift(b,px,pz,a))
      m.box(-w/2,.025,0,.049,1.911,.05,0x9c9d99)
      m.box(-w/2,0,0,.34,.136,.53,0xb1aca2)
      for(const y of [.153,1.924])m.box(0,y,0,w,.041,.045,0x9b9c9a)
        continue
      }
      for(const side of [0,Math.PI]){
        m.place(shift(b,px,pz,a+side))
        m.sign(0,1.027,.003,w,1.79,chainLink)
        if(!side&&i%5===2)board(m,0,1.28,.03,.7,.209,{paper:'#197868',text:'F E N C E'},white,.034)
      }
    }
  }
}
function lotFence(solid){
  for(const [x,z,u,v] of sides)
    solid((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z),.086,-Math.atan2(v-z,u-x))
}

export const mainStreet=[
  {x:215.42,z:131.44,draw:florist,open:true,rotation:-.04883,
    outline:[-2.165,-coffeeOffset,33.97,13.46],
    revision:{name:'Mt. Washington Florist & Coffee Bar',type:'shop',height:6.79,roofColor:0x616168},
    collide(solid,post){
      solid(-2.165,-coffeeOffset,33.97,13.46)
      for(const x of patioPosts)for(const z of patioZ)post(z,-x-coffeeOffset,.114)
      for(const [x,z] of tables)solid(z,-x-coffeeOffset,.93,1.99)
      for(const x of [2.543,5.542])solid(18.28,-x-coffeeOffset,2.417,.915)
      solid(18.259,-4.041-coffeeOffset,1.343,.779)
      post(25.331,3.113-coffeeOffset,.078)
      post(25.103,2.236-coffeeOffset,.05)
    }},
  {x:222.85,z:146.88,draw:grace,rotation:-.05365,outline:[graceX,graceZ+1.51,9.66,20.16],
    revision:{name:'Grace on Main Boutique',type:'shop',height:11.606,roofColor:0x53555b},
    collide(solid,post){
      solid(graceX+stairX,graceZ+7.5,1.31,8.08)
      for(const x of [-1.12,1.12,4.643])post(graceX+x,graceZ+12.016,.197)
    }},
  {x:222.1,z:194.13,draw:row,collide(solid){
    for(const wall of mingusWall)solid(...wall)
  }},
  {x:274.57,z:166.36,cleared:true,draw:lot,open:true,collide:lotFence},
]
