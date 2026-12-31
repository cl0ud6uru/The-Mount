import {turn,shift,metal,hip,iron,panes,panel,entrance,courses,vent} from '../kit.js'
import {finish} from '../village/finishes.js'
import {gable} from '../village/roofs.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {surface} from '../../pavement.js'

// The parking aisles follow the road. The building is turned about five
// degrees farther, with the lantern diagonal to both sets of ridges.
const clay=0x825342,trim=0xe3d9ca,stone=0xd0b897,roof=0x89878a,edge=0x565154,bronze=0x312b28
const yaw=-.0875,overhang=.164,span=9.35,cx=1.25,cz=.862
const sides=[-9.08,11.65],rear=-15.58,front=14.77
const decks=[
  [cx,.55,42.43,27.56],      // 4 m membrane beneath the three higher ridges
  [cx,15.79,10.89,3.04],     // lobby
  ...sides.map(x=>[x,(front+rear)/2,span,front-rear]),
  [cx,cz,43.69,span]
]
// Transpose the walls and railings back into the original parking frame.
const orient=([x,z,w,d])=>[x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw),w,d,yaw]
const footprints=decks.map(orient)
const libraryTitle=(c,w,h)=>{
  for(const [i,t] of ['MT. WASHINGTON','BRANCH LIBRARY'].entries()){
    const face='bold 1em Arial'
    type(c,t,w*.5,h*(.229+i*.52),w*.965,h*.385,'#69574b',face)
  }
}

function tallWindows(m){
  for(const x of [-2.79,0,2.79]){
    m.box(x,.812,.078,1.92,3.94,.13,bronze)
    for(const y of [.913,2.91]){
      panel(m,x,y,.146,1.778,1.67,81,0x88eeff)
      for(const s of [-1,1]){
        m.box(x+s*.294,y,.158,.023,1.608,.017,0x253339)
        m.box(x,y+.804+s*.268,.158,1.774,.023,.017,0x253339)
      }
      m.box(x,y+1.581,.17,1.786,.067,.045,bronze)
    }
    m.box(x,.728,.118,1.985,.126,.252,stone)
  }
}

function arm(m,b,[x,z,w,d],angle){
  const center=shift(b,x,z,angle)
  const length=angle?w:d
  for(const side of [-1,1]){
    m.place(shift(center,0,side*length/2,side>0?0:Math.PI))
    courses(m,0,-.045,0,span,5.376,clay,finish.brick,2.39)
    m.box(0,.004,.02,span+.093,.807,.195,stone,finish.ashlar)
    tallWindows(m)
    m.box(0,4.981,.114,.162,.191,.179,trim)
    // White clerestory strip above the black roofs between the arms.
    m.place(shift(center,side*span/2,0,turn*side))
    courses(m,0,-.043,0,length,5.37,clay,finish.brick,2.64)
    m.box(0,4.014,.045,length-.016,1.288,.094,trim,62)
    for(let i=1;i<length/1.84;i++){
      const x=i*1.84-length/2
      if(x>length/2-.7)break
      panes(m,x,4.468,.134,.675,.556,1,bronze,1,71)
    }
  }
  m.place(center)
  gable(m,span,length,5.28,2.371,roof,'brick',clay,edge,overhang,false,metal)
}

function back(m,b){
  m.place(shift(b,cx,-13.23,Math.PI))
  m.box(0,.014,1.274,10.21,.085,2.48,0xbbafa1)
  panes(m,0,.084,.082,5.032,2.806,5,bronze)
  entrance(m,0,.089,.146,1.939,2.451,bronze)
  m.box(0,2.882,.8,5.85,.204,1.602,edge,0,3,true)
  for(const s of [-1,1])panes(m,s*3.81,1.1,.092,1.181,1.585,1,bronze)
  for(const x of [-16.857,19.395]){
    m.place(shift(b,x,-13.23,Math.PI))
    for(const s of [-1,1])panes(m,s*1.49,1.102,.084,1.09,1.668,1,bronze)
  }
}

function lantern(m,b){
  const center=shift(b,cx,cz,turn/2)
  m.place(center)
  m.box(0,5.159,0,6.259,3.955,6.256,trim,63)
  m.box(0,7.804,0,6.402,.129,6.438,edge)
  m.box(0,9.006,0,6.525,.188,6.529,bronze)
  hip(m,0,0,6.958,6.957,9.19,1.703,roof,metal,edge)
  m.box(0,10.82,0,.062,1.555,.063,iron)
  m.box(0,11.925,0,1.057,.052,.06,iron)
  m.box(-.382,11.81,0,.263,.269,.071,iron)
  for(let i=0;i<4;i++){
    m.place(shift(center,0,0,i*turn))
    for(const x of [-1.78,0,1.78])panes(m,x,8.179,3.162,.975,.68,2,bronze,1,71)
  }
}

function entranceBay(m,b){
  m.place(shift(b,cx,17.31))
  panes(m,0,.104,.107,7.306,2.812,6,bronze)
  entrance(m,0,.089,.195,2.458,2.527,bronze)
  for(const s of [-1,1]){
    m.box(4.263*s,.018,.302,.834,3.27,.789,trim)
    m.box(4.263*s,.035,.302,1.028,.728,.966,stone,finish.ashlar)
    m.box(4.387*s,3.14,.086,1.74,3.036,.315,clay,finish.brick)
    m.box(4.387*s,6.151,.086,1.819,.093,.391,edge)
  }
  m.box(0,2.932,.295,8.703,.649,.745,trim,0,0,true)
  m.box(0,3.541,.215,7.308,2.61,.659,stone,62)
  m.box(0,6.14,.215,7.449,.116,.717,0x937864)
  m.sign(0,4.879,.556,5.93,1.46,libraryTitle)
}

function perimeter(m,b){
  for(const [x,z,w,d] of decks.slice(0,2)){
    const center=shift(b,x,z)
    for(let i=0;i<4;i++){
      const len=i%2?d:w
      m.place(shift(center,0,0,i*turn))
      const face=i%2?w/2:d/2
      courses(m,0,-.044,face,len,4.093,clay,finish.brick,2.639)
      m.box(0,-.047,face-.05,len,.591,.148,stone,finish.ashlar)
      m.box(0,4.027,face-.04,len+.036,.136,.143,edge)
    }
    m.place(center)
    const cut=w>20?.06:.119
    m.box(0,3.907,cut/2-.023,w-.048,.116,d-cut,0x46444a,0,3)
  }
  for(const x of [-16.857,19.395]){
    m.place(shift(b,x,14.33))
    m.box(0,3.04,.057,6.18,1.108,.176,trim,62)
    m.box(0,2.951,.103,6.19,.246,.181,stone,finish.ashlar)
    m.box(0,4.127,.107,6.17,.115,.19,edge)
    panes(m,0,.852,.096,1.837,1.726,1,bronze)
    for(const s of [-1,1])panes(m,s*.821,3.441,.193,.734,.49,1,bronze,1,71)
  }
  m.place(b)
  for(const x of [-2.82,4.39])vent(m,x,4.014,-10.26,.617,.636,.52)
}

const branch=parcel(169,{
  type:'civic',height:10.893,roofColor:roof,footprints,open:true,
  plan({tree,patch,row,walk}){
    // The downtown mask carries the grass islands into the bays. Keep
    // the concrete below the existing stripes and clear of the brick path.
    const slab=points=>patch(points,-.027,0x999892,surface.stone)
    slab([[4.43,15.51],[4.43,23.76],[21.38,23.76],[21.38,15.51]])
    // Set the two marked bays back from the gable. Leave a continuous
    // pavement between the glass and a full-length parked pickup.
    row(13.19,20.814,2,yaw,[0,1],2.83)
    walk(...orient([14.53,15.732,15.668,1.88]))
    slab([[21.79,-11.1],[21.79,14.72],[26.85,14.72],[25.24,-11.1]])
    slab([[33.06,-1.24],[33.19,8.85],[35.32,8.85],[35.32,-1.24]])
    slab([[-9.06,27.59],[-10.16,40.66],[-5.56,40.66],[-4.43,27.59]])
    slab([[7.07,28.03],[6,42.02],[10.39,42.02],[11.52,28.03]])
    // Retain the tapered end bed and the two narrow planted dividers.
    const bed=points=>patch(points,.004,0x788849,surface.grass)
    bed([[16.76,17.57],[17.01,22.46],[17.57,22.41],[20.94,17.57]])
    bed([[-4.78,32.13],[-5.57,39.95],[-4.04,40.11],[-3.95,32.18]])
    bed([[11.13,30.69],[10.32,40.86],[11.34,40.98],[12.87,30.89]])
    // Continue the west walk to the circular paving over the raised lawn.
    slab([[-18,13.48],[-18,16.3],[-6.68,16.3],[-6.68,13.48]])
    patch([[-25.52,14.53],[-23.81,16.31],[-22.48,16.24],[-22.57,14.38]],.055,0xbeb7a5,surface.stone)

    // Two low ornamental trees inside the hedges flanking the brick walk.
    tree(-8.024,49.634,2.59,0,1.142)
    tree(-2.981,50.137,2.472,0,1.115)
  },
  collide(solid){
    for(const part of footprints)solid(...part)
    for(const s of [-1,1]){
      solid(...orient([cx+4.263*s,17.612,1.028,.966]))
      solid(...orient([cx+3.72*s,-13.956,1.775,.618]))
    }
  },
  draw(m,site,near){
    const b=shift(site,0,0,yaw)
    if(!near){
      perimeter(m,b)
      arm(m,b,decks[2],0)
      arm(m,b,decks[3],0)
      arm(m,b,decks[4],turn)
      entranceBay(m,b)
      back(m,b)
      lantern(m,b)
    }else{
      for(const s of [-1,1]){
        m.place(shift(b,cx+s*3.72,-13.956,Math.PI))
        for(const x of [-.73,.73])m.box(x,.084,0,.077,.871,.116,iron)
        for(let j=0;j<4;j++){
          m.box(0,.536,.241-j*.121,1.766,.067,.109,iron)
          m.box(0,.638+j*.106,-.195,1.766,.076,.057,iron)
        }
      }
    }
  }
})
export const library=[branch]
