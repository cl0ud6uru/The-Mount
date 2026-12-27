import {shift,turn,white,black,iron,metal,concrete,panel,panes,entrance,board,fence} from '../kit.js'
import {type} from '../lettering.js'
import {surface} from '../../pavement.js'
import {parcel} from './survey.js'
import {hall,bay,serviceDoor} from './architecture.js'

const charcoal=0x48494b,trim=0x353537
const streetWindows=[1.675,3.891,6.085]
function partsSign(c,w,h){
  c.fillStyle='#252428';c.fillRect(0,0,w,h)
  c.strokeStyle='#b1aea5';c.lineWidth=h*.022;c.strokeRect(h*.032,h*.032,w-h*.064,h*.936)
  type(c,'BUMPER',w*.168,h*.326,w*.267,h*.239)
  type(c,'BUMPER',w*.168,h*.693,w*.267,h*.239)
  c.fillStyle='#bf3b32';c.fillRect(.035*w,.476*h,w*.262,h*.054)
  c.fillStyle='#e8d8a3';c.fillRect(w*.324,h*.098,w*.005,h*.788)
  type(c,'AUTO PARTS',w*.665,h*.5,w*.609,h*.411,'#f3c33c','italic 900 1em Arial')
}
const partsStore=parcel('138a',{
  type:'shop',name:'Bumper to Bumper Auto Parts',height:5.34,roofColor:0xe2ded4,
  plan({area,row,walk,park}){
    area(6.436,21.486,30.624,11.711,.057,0x9b9992,surface.old,-.004)
    // The front stalls back toward the shared drive. The shop door is
    // around the corner, beyond the narrow strip of lawn.
    area(1.171,16.236,13.282,1.387,0,0x78804c,surface.grass,.004)
    row(-3.579,22.037,4,turn,[1],2.794)
    area(15.317,-6.23,15.849,44.826,0,0x96938a)
    area(17.163,29.589,7.936,10.566,-.09,0x93908b)
    walk(8.614,.041,1.169,30.441)
    row(11.785,-6.509,6,-turn,[0,1,3,5],2.939)
    row(11.785,4.353,1,-turn,[],2.944,0)
    park(11.758,13.229,turn+.016)
    area(3.406,-24.546,19.612,18.543,.038,0xa7a197,surface.gravel,-.005)
    row(2.623,-26.222,5,.323,[0,1,3,4],2.947)
  },
  collide(solid){
    solid(-6.673,21.122,.131,11.976,-.035)
    solid(24.478,9.583,.122,23.976,-.046)
    solid(-6.669,-24.991,2.762,17.916)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,16.01,31.08,4.081,1.147,{wall:charcoal,trim,roof:0xe8e4da,cover:metal})
      for(const [i,x] of streetWindows.entries())panes(m,x,.854,15.628,1.422,1.806,i<2?3:1,white,i<2?3:1)
      // Six pale roof lights on each slope, running down the corrugations.
      for(const z of [3.71,-.034,-3.68,-7.42,-11.09,-13.934])for(const a of [-5.187,2.081]){
        const p=(x,t)=>[x,4.232+1.147*(1-Math.abs(x)/8.185),z+t]
        m.face(p(a,.416),p(a+3.106,.416),p(a+3.106,-.416),p(a,-.416),0,0xc4c2b5)
      }
      board(m,-.223,4.009,15.64,5.802,1.097,partsSign,iron,.113)
      m.place(shift(b,8.011,0,turn))
      entrance(m,-11.428,.052,.115,1.178,2.289,iron,false)
      for(const x of [-9.482,-6.975])panes(m,x,.804,.067,1.676,1.691,1,white)
      // Rounded fabric canopy above the side entrance.
      for(let i=0;i<10;i++){
        const a=Math.PI*i/20,c=Math.PI*(i+1)/20
        const v=(x,t)=>[x,2.459+.891*Math.sin(t),.025+1.091*Math.cos(t)]
        m.face(v(-12.753,a),v(-10.131,a),v(-10.131,c),v(-12.753,c),0,black)
        for(const s of [-1,1]){
          const x=s>0?-10.131:-12.753
          m.face(v(x,s>0?a:c),v(x,s>0?c:a),[x,2.458,.021],null,0,black)
        }
      }
      m.box(-11.442,2.244,1.106,2.619,.247,.063,black)
      m.sign(-11.442,2.711,1.108,2.128,.367,partsSign)
      m.place(shift(b,0,-15.548,Math.PI))
      bay(m,2.31,.012,4.304,3.258,0x565457)
      serviceDoor(m,-2.281,.011,iron,true)
      m.place(shift(b,-6.673,21.122,turn-.035))
      fence(m,0,0,11.976,1.212,black,3)
      m.place(shift(b,24.478,9.583,turn-.046))
      fence(m,0,0,23.976,1.144,black,3)
      m.place(b)
      m.box(-6.669,-.043,-24.991,2.762,2.672,17.916,0x626977,metal,metal)
    }else{
      m.sign(streetWindows[1],2.129,15.701,.746,.226,{text:'OPEN',paper:'#312e37',ink:'#b15a85'})
      for(const x of [streetWindows[0],streetWindows[2]])panel(m,x,2.15,15.698,.779,.232,0,0xeee6cc)
      for(const z of [3.726,-6.891,-14.823])m.box(8.03,.021,z,.131,4.084,.139,trim)
      for(let j=0;j<6;j++)m.box(9.91,.017,-13.857+j*2.939,.176,.116,1.723,0xa09c90,concrete)
      m.box(8.62,.03,11.441,1.203,.067,1.041,0x575249)
    }
  }
})

const rear=parcel(141,{
  type:'garage',turns:1,height:5.318,roofColor:0x4f5053,
  plan({area,park}){
    area(.665,14.831,25.896,22.731,.036,0x968e86,surface.gravel,-.019)
    area(-13.118,.275,16.874,43.591,.037,0x948b7f,surface.gravel)
    for(const u of [-3.403,-6.637,-9.863,-13.079])park(u,-8.114,-2.948)
    park(6.842,9.761,Math.PI-.019)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,0,0,18.519,9.886,3.818,1.373,{shape:'side',wall:0x646569,trim,roof:0x535455})
      for(const x of [-7.104,-2.998,1.069])bay(m,x,4.949,3.378,2.859,white)
      serviceDoor(m,4.774,4.949,white,true)
      panes(m,7.301,1.053,5.049,2.398,1.273,2,white)
      board(m,5.338,3.364,5.031,5.611,.669,{text:'AUTO SERVICE',paper:'#d9d8cd',ink:'#372e32'},trim,.107)
      m.box(-2.129,4.493,-3.266,.206,.847,.23,iron)
    }else{
      for(const x of [-4.711,-.838,3.141])m.box(x,2.968,5.111,.35,.174,.21,iron)
    }
  }
})
export const parts=[partsStore,rear]
