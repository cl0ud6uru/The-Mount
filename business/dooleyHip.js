import {shift,turn,hip,shingle,panel,glass,shrub} from './kit.js'

// The square outline follows the eaves. The slider and lawn face Snapp,
// opposite the illustrated panel seen from Bardstown.
const width=7.34,depth=7.16,white=0xf4f2e8,aluminum=0xc1c1b8,reveal=0x565851
// The three views of the corners give a slightly different bearing from
// the extracted square. Keep the apron and access routes in survey space.
const fit=[.384,-.289,-.13056]
const eaves=2.54,stucco=62

function shell(m){
  m.box(0,-.055,0,width+.024,.145,depth+.024,0xaca599)
  m.box(0,.086,0,width,2.292,depth,0xf9f6ee,stucco)
  hip(m,0,0,8.68,8.65,eaves,1.035,0x968075,shingle,white)
  m.box(0,eaves-.039,0,8.723,.043,8.692,0xa1998c)
}

function slider(m,near){
  const x=-.067,z=depth/2
  if(!near){
    m.box(x,1.045,z+.016,1.278,.966,.056,reveal)
    panel(m,x,1.084,z+.049,1.204,.896,glass)
    m.box(x,1.079,z+.066,.046,.909,.042,aluminum)
    m.box(x,.991,z+.047,1.344,.068,.179,aluminum)
    return
  }
  for(const s of [-1,1])m.box(x+s*.609,1.046,z+.052,.03,.965,.039,aluminum)
  for(const y of [1.062,1.993])m.box(x,y,z+.049,1.193,.022,.032,aluminum)
  m.box(x-.242,1.076,z+.068,.506,.017,.018,white)
  m.box(x-.042,1.467,z+.084,.032,.087,.044,reveal)
}

// A small light sign on the bank side. Only the color blocks are resolved.
function lanePanel(m){
  m.box(.22,1.018,.044,2.39,.914,.109,0x918e83)
  panel(m,.22,1.057,.105,2.319,.838,0,white)
  panel(m,-.565,1.272,.112,.436,.434,0,0x344c74)
  panel(m,-.565,1.18,.112,.436,.086,0,0xb75552)
  panel(m,.447,1.227,.112,1.331,.06,0,0x404f66)
}

function lawn(m){
  shrub(m,3.23,8.71,.72,1.23)
  shrub(m,2.83,8.56,.889,1.172,.735)
  shrub(m,3.88,8.92,.842,.843,.821)
}

// Original silhouettes in the observed blue and white field. The wording
// and small illustrations were indistinct from across Bardstown.
function illustration(c,w,h){
  c.save()
  c.scale(w/440,h/200)
  const ink='#28445c',blue='#417cae',light='#96bcce',paper='#e5e6df'
  const disk=(x,y,r,color)=>{
    c.fillStyle=color
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  c.fillStyle=paper;c.fillRect(0,0,440,200)
  c.fillStyle='#cdd7d8';c.fillRect(0,0,440,19)
  for(const [x,y,r] of [[54,52,32],[32,76,25],[76,78,26],[58,86,26]])disk(x,y,r,ink)
  c.strokeStyle=light;c.lineWidth=6
  c.beginPath()
  c.moveTo(54,130);c.lineTo(54,40)
  for(const [x,y] of [[34,68],[75,57],[74,83]]){
    c.moveTo(54,y+21);c.lineTo(x,y)
  }
  c.stroke()
  for(const [x,y,s,color] of [[123,72,.67,light],[203,70,.73,ink],[164,48,1,blue]]){
    c.fillStyle=color;c.fillRect(x-33*s,y+14*s,66*s,62*s)
    c.beginPath();c.moveTo(x-44*s,y+15*s);c.lineTo(x,y-18*s);c.lineTo(x+44*s,y+15*s);c.fill()
    c.fillStyle=paper;c.fillRect(x-8*s,y+39*s,16*s,37*s)
  }
  c.fillStyle=blue;c.beginPath();c.arc(293,70,46,Math.PI,2*Math.PI);c.fill()
  for(const x of [262,293,324])disk(x,76,16,paper)
  c.strokeStyle=ink;c.lineWidth=5
  c.beginPath();c.moveTo(293,58);c.lineTo(293,101);c.arc(283,101,10,0,Math.PI);c.stroke()
  c.fillStyle=ink;c.fillRect(365,22,49,23)
  c.fillStyle='#aa5b5c';c.fillRect(365,48,49,6)
  c.fillStyle=blue;c.beginPath();c.moveTo(0,126)
  c.bezierCurveTo(159,106,245,146,440,132);c.lineTo(440,200);c.lineTo(0,200);c.fill()
  c.strokeStyle=light;c.lineWidth=5
  c.beginPath();c.moveTo(0,165);c.lineTo(440,165);c.stroke()
  for(const x of [62,164,293,391])disk(x,165,6,paper)
  c.restore()
}

function display(m,near){
  if(!near){
    m.box(0,.045,.029,4.923,2.263,.084,aluminum)
    m.sign(0,1.177,.079,4.866,2.214,illustration)
    return
  }
  for(const s of [-1,1]){
    m.box(2.459*s,.043,.057,.044,2.272,.075,white)
    m.box(0,1.177+1.129*s,.063,4.85,.036,.064,white)
  }
}

function garage(m,near){
  if(!near){
    m.box(0,.008,.011,4.99,2.298,.055,0x8e8980)
    m.box(0,.054,.049,4.817,2.172,.052,0xeaeae6)
    m.box(0,.024,.067,4.841,.042,.047,0x76736d)
    for(const s of [-1,1])m.box(2.474*s,.017,.046,.096,2.283,.134,0xd0cbbd)
    m.box(0,2.262,.061,5.087,.099,.152,0xd7d2c8,0,0,true)
    return
  }
  for(let i=1;i<20;i++){
    const y=.054+2.172*i/20
    panel(m,0,y,.08,4.808,i%5 ? .009 : .018,0,i%5 ? 0xd5d5d1 : 0xc2c3bf)
  }
  for(const s of [-1,1])m.box(2.418*s,.07,.089,.027,2.171,.024,aluminum)
}

function draw(m,b,near){
  m.place(b)
  if(near)lawn(m)
  const frame=shift(b,...fit)
  m.place(frame)
  if(!near)shell(m)
  slider(m,near)
  m.place(shift(frame,0,-depth/2,Math.PI))
  display(m,near)
  m.place(shift(frame,-width/2,-.1,-turn))
  garage(m,near)
  if(!near){
    m.place(shift(frame,width/2,0,turn))
    lanePanel(m)
  }
  m.place(b)
}

export const lowHip={
  x:414.77,z:198.84,angle:2.74352,open:true,draw,
  collide(solid){
    solid(fit[0],fit[1],width,depth,fit[2])
  }
}
