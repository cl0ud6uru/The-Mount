import {shift,turn,iron,black,white,metal,concrete,courses,panel,panes,entrance,fence,gable,vent} from '../kit.js'
import {type} from '../lettering.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'
import {garage,serviceDoor} from './architecture.js'
import {playground} from './display.js'

const carLot=garage(49,{
  type:'shop',shape:'hip',eave:2.659,rise:.938,wall:0x906956,roof:0x454344,skin:finish.brick,cover:finish.shingle,
  trim:0x413e39,entry:[-1.74,0x57433b,true],windows:[[.628,1.534,.896,1.36,2]],
  plan({area,row,walk}){
    area(-9.61,3.06,26.11,34.52,-.012,0x77736f)
    walk(-3.48,1.561,1.143,15.259)
    row(-6.76,.14,5,-turn,[0,1,3,4],2.935)
    row(-18.56,1.13,7,turn,[0,1,2,4,5,6])
  },
  extra(m,b,near){
    m.place(shift(b,0,0,-turn))
    if(!near){
      for(const x of [-6.471,-4.16,.033,2.257,5.945])panes(m,x,.826,3.018,1.796,1.543,2,0x504a43)
      serviceDoor(m,-1.937,3,white,true)
      m.place(b)
      m.box(1.452,1.823,8.676,.095,1.695,.105,iron)
      m.sign(1.452,3.234,8.747,1.17,.772,{text:'AUTO SALES',paper:'#eee8da',ink:'#373949'})
    }else{
      m.box(-1.99,.013,3.11,.495,1.02,.385,0x727272)
      m.box(-1.99,.846,3.313,.394,.066,.169,0x1d1d21)
    }
  }
})

const paints=['#e5434c','#f9ad4a','#58c263','#3487ee','#ffcd37','#b077cb']
function rainbow(c,w,h){
  for(const [words,y,pitch,base] of [['BRIGHT BEGINNERS',.256,.0585,0],['MONTESSORI',.744,.06,2]]){
    Array.from(words).forEach((ch,j)=>{
      const u=w*(.5+(j+.5-words.length/2)*pitch)
      type(c,ch,u+1,h*y+2,w*pitch*.926,h*.382,'#3a241b')
      type(c,ch,u,h*y,w*pitch*.926,h*.382,paints[(j+base)%paints.length])
    })
  }
}

const school=parcel(50,{
  turns:-1,name:'Bright Beginners Montessori',height:5.89,type:'school',roofColor:0x517160,open:true,
  plan({area,row,walk,patch}){
    area(4.66,-2.11,41.41,46.89,0,0x807b76)
    patch([[-14.24,17.39],[22.42,15.86],[20.224,27.22],[-11.71,31.04]],-.009,0x736f6a,surface.old)
    area(-18.42,-.031,15.19,27.327,0,0x4c977a,surface.grass,.017)
    walk(-.831,15.389,21.555,2.722)
    row(.344,20.511,8,.317,[2,5],2.853,3)
    row(16.823,-.024,13,turn,[],2.947)
    row(3.823,-19.615,8,0,[0,1,3,6])
  },
  collide(solid,post){
    solid(0,-.782,21.64,30.396)
    for(const x of [-10.47,-5.925,5.925,10.47])post(x,15.776,.106)
    solid(-18.335,.382,14.924,27.819)
    solid(-17.906,26.279,14.669,.148,-.201)
  },
  draw(m,b,near){
    const wood=0x704737,trim=0x422d24,green=0x4c6b52
    m.place(b)
    if(!near){
      m.box(0,-.08,-.782,21.64,2.994,30.396,0xbcaa93,metal)
      for(const a of [turn,-turn]){
        m.place(shift(b,0,0,a))
        for(const x of [-12.98,-5.645,2.86,10.456])
          serviceDoor(m,x,10.826,0xdfd6c3)
        m.box(0,2.712,10.99,32.381,.196,.216,trim)
      }
      m.place(shift(b,0,0,Math.PI))
      serviceDoor(m,-6.23,15.997,white)
      m.place(b)
      gable(m,0,0,22.18,32.467,2.886,2.88,green,wood,trim,metal,metal)
      m.box(0,2.761,15.173,21.76,.16,1.842,trim,0,0,true)
      courses(m,0,.022,14.438,21.654,2.862,wood,72,2.44)
      courses(m,0,.022,14.462,11.975,1.068,0xbcb09f,finish.ashlar)
      m.box(0,1.067,14.479,12.17,.069,.144,0xc6b9a9)
      for(const x of [-10.47,-5.925,5.925,10.47]){
        m.box(x,0,15.776,.21,2.86,.211,trim)
        m.box(x,0,15.776,.298,.182,.297,0xa69883,concrete)
      }
      for(const x of [-4.012,-1.328,1.328,4.012])panel(m,x,1.188,14.502,1.214,1.267,finish.blinds,0xc1aea0)
      for(const x of [-7.31,7.306])entrance(m,x,.06,14.55,1.43,2.352,trim,false)
      panes(m,-9.25,1.15,14.498,1.354,1.161,2,trim)
      m.sign(0,4.379,16.098,6.225,1.437,rainbow)
      for(const [x,z,y] of [[-6.14,-10.07,4.298],[5.87,-6.93,4.422],[-6.93,6.51,4.15]])
        vent(m,x,y,z,1.069,1.161,.455)
      fence(m,-18.315,14.284,14.994,1.312,iron,2)
      m.place(shift(b,-17.906,26.279,-.201))
      fence(m,0,0,14.669,1.299,0x352e26,3)
      m.place(shift(b,-25.792,0,turn))
      for(let i=0;i<8;i++)m.box(i*3.479-12.18,.017,0,3.472,1.952,.122,0xdad1b7,metal)
      m.place(shift(b,-18.34,-13.552,0))
      fence(m,0,0,14.973,1.325,black,2)
    }else{
      for(let i=0;i<5;i++){
        const x=(i-2)*2.634
        m.place(shift(b,x,14.536))
        const crayon=[0xffce46,0x41b96e,0xea4051,0x4989e6,0xd669a5][i]
        for(let j=0;j<4;j++){
          const s=j*.19
          m.face([s*.397-.219,1.461+s,0],[s*.397-.035,1.461+s,0],[s*.397+.042,1.652+s,0],[s*.397-.142,1.652+s,0],0,crayon)
        }
        m.face([.083,2.221,0],[.268,2.221,0],[.237,2.41,0],null,0,0xe6c28b)
      }
      m.place(b)
      for(let j=1;j<74;j++)m.box(-25.8+j*.202,.038,14.278,.029,1.188,.031,iron)
    }
    playground(m,shift(b,-19.471,-6.185,-turn),near,0xe77924)
    if(near)return
    m.place(b)
    // Two fabric sails over the rubber play surface, each with its own
    // three anchor heights. Their undersides show from the road.
    for(const [a,d,e,shade] of [
      [[-22.13,3.014,2.054],[-16.576,2.266,8.41],[-14.14,3.023,1.163],0x74b651],
      [[-21.333,2.988,7.816],[-15.97,2.467,12.441],[-13.16,3.16,6.368],0x638ac0]]){
      for(const [x,y,z] of [a,d,e])m.box(x,0,z,.077,y+.15,.077,iron)
      const center=[(a[0]+d[0]+e[0])/3,2.438,(a[2]+d[2]+e[2])/3]
      for(const [p,q] of [[a,d],[d,e],[e,a]]){
        m.face(p,q,center,null,0,shade)
        m.face(q,p,center,null,0,shade)
      }
    }
  }
})

export const owen=[carLot,school]
