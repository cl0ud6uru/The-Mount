import {turn,white,metal,iron,black,brick,courses,panes,entrance,awning,board,
  vent,bollard,lantern,pylon,shift} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'
import {surface} from '../pavement.js'

const sandstone=0xd7c9af,flute=0x96897b,cap=0x706459,shell=0xbba78c,glassTrim=0x363338
function family(c,w,h){
  const red='#d23328',orange='#f06924',font='900 1em Arial'
  const disk=(x,y,r,tint)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=tint;c.fill()}
  const text=(t,x,color)=>{
    for(const [i,ink] of ['#552f22','#fffaed',color].entries())
      type(c,t,x,h*(i? .514:.579),w*(i===2?.392:.418),h*(i===2?.663:.79),ink,font)
  }
  text('FAMILY',w*.211,red);text('DOLLAR',w*.786,orange)
  disk(.491*w,.538*h,h*.474,'#693932')
  disk(.491*w,h*.492,h*.47,'#f7eac8')
  disk(.491*w,h*.492,h*.426,red)
  for(const [x,y,r,col] of [[-.15,.342,.094,'#fff'],[.084,.304,.105,'#ffa046'],[-.024,.544,.069,'#fff5e7']]){
    disk(w*.491+h*x,y*h,r*h,col)
    c.fillStyle=col;c.fillRect(w*.491+(x-r*.838)*h,(y+r)*h,r*1.685*h,h*(.736-y-r))
  }
}
function fitness(c,w,h){
  c.fillStyle='#1c2225';c.fillRect(0,0,w,h)
  c.beginPath();c.strokeStyle='#a3c4d7';c.lineWidth=h*.052
  c.arc(w*.514,h*.484,h*.375,.45,5.873);c.stroke()
  c.strokeStyle='#727aad';c.lineWidth=h*.039
  c.beginPath();c.ellipse(w*.498,h*.516,w*.441,h*.151,-.85,0,Math.PI*2);c.stroke()
  type(c,'CLUB',w*.49,h*.426,w*.85,h*.222,'#d1def3','italic bold 1em Arial')
  type(c,'FITNESS',w*.524,h*.64,w*.891,h*.183,'#bdd284','italic bold 1em Arial')
}
function papa(c,w,h){
  c.fillStyle='#145536';c.fillRect(0,h*.675,w,h*.215)
  c.fillStyle='#fff8e2'
  c.beginPath();c.moveTo(.03*w,.682*h);c.lineTo(.044*w,.276*h)
  c.quadraticCurveTo(.51*w,-.179*h,.966*w,.278*h)
  c.lineTo(.98*w,.707*h);c.fill()
  type(c,'PAPA JOHNS',w*.501,h*.436,w*.861,h*.386,'#c83326')
  type(c,'P I Z Z A',w*.5,h*.806,w*.809,h*.173,'#fff8e5')
}
const salon={text:'Oak & Willow',sub:'H A I R   S A L O N',ink:'#fff8e9',font:'italic bold 1em Georgia'}
const outfitter={text:'BULLITT COUNTY',sub:'O U T F I T T E R S',paper:'#364541',ink:'#f7edcf',border:'#d9c594',font:'bold 1em Georgia'}
function directory(c,w,h){
  c.fillStyle='#ebe1c8';c.fillRect(0,0,w,h)
  c.fillStyle='#3b3a39';c.fillRect(.012*w,.014*h,.976*w,.241*h)
  type(c,'MOUNT WASHINGTON',.5*w,.099*h,.928*w,.121*h,'#fdf5e1','bold 1em Georgia')
  type(c,'C E N T E R',.5*w,.194*h,.79*w,.064*h,'#ebe3d5')
  for(const [i,text] of ['FAMILY DOLLAR','CLUB FITNESS','PAPA JOHNS','OAK & WILLOW','BULLITT COUNTY OUTFITTERS'].entries()){
    c.fillStyle='#93816f';c.fillRect(0,h*(.263+.147*i),w,.014*h)
    type(c,text,w*.5,h*(.345+.147*i),w*.936,h*.103,['#d13326','#263d62','#b3201a','#544437','#425137'][i])
  }
}
function fascia(m,l,r,h){
  const x=(l+r)/2,w=r-l
  m.box(x,3.133,17.579,w,h-3.133,2.059,flute,63,0,true)
  m.box(x,h-.073,17.584,w+.092,.119,2.117,cap)
  m.box(x,3.119,18.656,w,.114,.131,cap)
}
const piers=[-44.32,-32.786,-24.646,-18.5,-5.381,3.432,17.323,32.438,45.195]
function center(m,b,near){
  m.place(b)
  if(!near){
    // The footprint steps back behind the three smaller units. All five
    // entrances open under the same continuous shaded walk.
    m.box(9.55,-.074,-1.054,71.9,5.698,35.012,shell,brick)
    m.box(-35.751,-.063,6.714,18.784,5.718,19.477,shell,brick)
    m.box(9.516,5.599,-1.052,72.036,.152,35.261,cap,0,3)
    m.box(-35.72,5.601,6.689,18.922,.156,19.631,cap,0,3)
    courses(m,.187,.031,16.474,90.615,3.294,0xc3af94,brick)
    for(const [l,r,h] of [[-45.14,-32.79,6.066],[-32.79,-24.64,5.981],
      [-24.64,-5.381,5.717],[-5.381,3.432,6.43],[3.432,17.323,5.731],
      [17.323,32.438,6.462],[32.438,45.472,5.687]])fascia(m,l,r,h)
    for(const x of piers){
      const h=x>=-5.4&&x<33?6.761:6.263
      m.box(x,.032,18.343,.67,h,.677,sandstone,brick)
      m.box(x,h-.034,18.34,.771,.118,.787,0xe2d4bf)
      m.box(x,.018,18.344,.746,.23,.727,cap)
    }
    // The three south bays have different sill heights and door reveals.
    panes(m,-39.566,.437,16.568,6.071,2.37,5,glassTrim,1,83)
    entrance(m,-35.916,.051,16.673,1.229,2.776,glassTrim,false)
    panes(m,-34.83,.437,16.568,.943,2.37,1,glassTrim,1,83)
    m.sign(-38.493,4.705,18.628,5.131,2.089,papa)

    // A masonry return separates the outfitter's door and right display.
    panes(m,-30.65,.625,16.568,2.79,2.202,2,glassTrim,1,82)
    entrance(m,-28.64,.051,16.673,1.229,2.776,glassTrim,false)
    panes(m,-26.278,.625,16.568,1.341,2.202,1,glassTrim,1,82)
    board(m,-30.65,2.39,16.65,2.494,.669,outfitter,iron,.055)

    awning(m,-21.573,3.307,18.592,5.52,.85,2.409,0x90938b)
    panes(m,-22.342,.964,16.568,3.412,1.863,2,glassTrim,1,84)
    entrance(m,-20.021,.051,16.673,1.229,2.776,glassTrim,false)
    m.sign(-22.342,2.384,16.641,3.073,.764,salon)
    // Family Dollar's paired orange cards sit above a raised masonry sill
    // to the left of the offset doors in the September 2024 view.
    panes(m,-3.208,.906,16.509,3.145,1.989,3,glassTrim,1,85)
    panes(m,1.765,.046,16.509,2.19,2.849,2,glassTrim,1,85)
    entrance(m,-.483,.048,16.524,2.309,2.847,iron)
    for(const x of [-4.235,-3.208])board(m,x,1.35,16.57,.92,.63,
      {text:'$1',sub:'EVERYDAY',paper:'#e86a21',ink:'#fff2ca'},white,.018)
    m.sign(-.959,4.763,18.628,7.441,1.41,family)
    // The pale divider under the fitness sign sits just right of the doors.
    panes(m,17.691,.814,16.549,10.829,2.083,8,glassTrim)
    entrance(m,24.288,.054,16.684,2.365,2.869,glassTrim)
    m.box(25.795,.033,16.562,.648,3.101,.182,sandstone,brick)
    panes(m,31.038,.814,16.549,9.838,2.083,7,glassTrim)
    m.box(24.117,2.897,16.563,23.681,.219,.212,sandstone)
    board(m,24.876,4.875,18.693,3.033,2.955,fitness,iron,.178)
    // One pylon close to the shared entrance, visible in both directions.
    pylon(m,b,44.557,91.363,-turn,4.338,4.171,2.769,directory,iron,.235,1.309)
    return
  }
  for(const x of [-42,-32,-23,-15,-6,3,12,21,30,39]){
    m.box(x,3.036,17.56,.603,.104,.301,0xfff4da,0,0,true)
    vent(m,x,5.751,4.46,1.884,1.401,.872)
  }
  for(const x of [-25.371,-18.199,-11.904,-5.677,3.958,11.97,34.91,40.828])bollard(m,x,19.541,0xe7bd54)
  carts(m,5.522,17.181,7,0xc4422c)
  for(const x of [-40.767,-38.365])board(m,x,1.381,16.647,1.119,.894,{text:'PIZZA',sub:'CARRYOUT',paper:'#176142'},white,.033)
  for(const [x,z] of lightPosts)lantern(m,x,z,8.757,true)
  // Loading doors are on the back wall, well away from the covered walk.
  m.place(shift(b,9.55,-18.584,Math.PI))
  for(const x of [-24.83,3.719,28.355])m.box(x,.042,.029,3.348,3.911,.193,0x988e82,58)
}
const lightPosts=[[-22.319,39.701],[27.437,56.478],[43.751,80.481]]
export const washingtonCenter={
  x:-335.15,z:-285.63,angle:1.89602,open:true,draw:center,
  collide(solid,post){
    solid(9.55,-1.054,71.9,35.012)
    solid(-35.751,6.714,18.784,19.477)
    for(const x of piers)solid(x,18.343,.692,.689)
    for(const x of [-25.371,-18.199,-11.904,-5.677,3.958,11.97,34.91,40.828])post(x,19.541,.106)
    for(const [x,z] of lightPosts)post(x,z,.301)
    for(const i of [-1,1])post(44.557,91.363+i*1.309,.17)
    solid(6.161,17.181,2.911,.592)
  },
  plan({area,walk,lawn}){
    const lot=(x,z,w,d,a=0)=>area(x,z,w,d,a,0x918a81,surface.old,-.019)
    lot(-.142,36.47,102.841,36.086)
    lot(24.33,65.601,45.854,28.311)
    lot(-4.088,64.43,10.233,43.036,.697)
    lot(31.909,85.471,29.908,22.495)
    lot(-50.826,11.134,10.886,54.774)
    lot(50.798,4.382,10.821,51.867)
    lot(2.517,-23.168,89.21,10.285)
    walk(.12,18.122,91.109,3.238)
    walk(36.98,97.44,13.23,6.721)
    lawn(46.467,88.104,6.755,10.801)
  }
}
