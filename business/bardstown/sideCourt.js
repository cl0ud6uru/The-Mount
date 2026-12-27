import {shift,turn,white,metal,iron,concrete,rail,shedRoof,gable,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {home,sash,door} from './architecture.js'
import {parcel} from './survey.js'

const timber=0x86634c,cream='#f2eee3'

// One curb cut serves both the flush garage and the white metal carport.
// The outer gravel bay ends well before the edge of East Lakeview Drive.
const lake=home(217,{
  turns:.114/turn,skin:'brick',wall:'#b87956',roof:'#827870',trim:cream,door:'#59483a',garage:'#f3efe9',infill:false,
  blocks:[[-3.453,1.435,14.553,9.041,2.893,1.811,'side'],[7.539,.353,7.715,7.15,2.633,1.563,'side']],
  windows:[sash(-9.114,5.956,1.794,1.319,.86,2),sash(-5.65,5.956,1.562,1.303,.88,2),sash(2.134,5.956,1.739,1.312,.84,2),
    sash(-10.73,-.837,.941,1.187,.846,1,'plain',-1),sash(-10.73,3.508,.927,1.211,.868,1,'plain',-1),
    sash(-6.469,-3.086,1.598,1.302,.84,2,'plain',2),sash(-.543,-3.086,1.46,1.35,.781,2,'plain',2)],
  doors:[door(-2.584,5.956,.475,'storm',1.038),door(4.625,3.928,.157,'glass',.921,2.036),door(8.278,-3.222,.476,'glass',1.367,2.106,2)],
  garages:[[8.188,3.928,4.916,2.176,'panel',0]],
  drive:[[8.243,3.832,5.605],[8.224,21.322,5.474],[8.188,28.547,5.38],[8.21,29.924,6.058]],
  walk:[[2.178,7.512,1.253],[5.633,7.528,1.251]],
  shrubs:[[4.22,10.128,.916,1.257],[-1.52,9.482,.518,.438]],
  extra:{
    plan({patch,area,park}){
      patch([[10.966,4.114],[15.805,4.147],[15.536,20.975],[10.901,27.415]],.008,0xbeb6a8,surface.gravel)
      area(13.625,1.198,4.472,6.257,0,0xc0beb5,surface.stone,.009)
      park(11.971,10.139,.072)
      park(14.553,7.286,-.016)
    },
    collide(solid,post){
      for(const z of [-1.304,2.276,5.866])post(15.713,z,.074)
      solid(-1.123,8.863,5.817,.118)
      solid(-3.963,7.412,.116,2.934)
      solid(8.212,-5.257,4.711,4.078)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.box(-1.073,.005,7.419,5.914,.467,2.949,timber,72,72)
        m.box(8.212,.004,-5.257,4.711,.467,4.078,timber,72,72)
        for(const z of [-1.304,2.276,5.866])m.box(15.713,0,z,.11,2.323,.111,white)
        m.place(shift(b,13.585,2.279,turn))
        shedRoof(m,-3.844,3.844,2.266,-2.284,2.4,2.786,metal,white,white)
      }else{
        rail(m,-1.123,.471,8.863,5.817,.92,timber,.224)
        rail(m,8.212,.471,-7.227,4.711,.91,timber,.241)
        m.place(shift(b,-3.963,7.412,turn))
        rail(m,0,.471,0,2.934,.92,timber,.232)
        m.place(b)
        for(let i=0;i<2;i++)m.box(2.042+.298*i,0,7.512,.306,.315-i*.154,1.378,0xb2a092,concrete)
        for(const x of [-8.355,-6.842,-.527])m.box(x,4.574,1.775,.211,.462,.224,iron)
      }
    }
  }
})

// Narrow white rails on the 1st Street approach. Only the two side
// rails obstruct movement. Leave the ramp and both landings open.
const first=home(218,{
  turns:.047/turn,skin:'brick',wall:'#a46349',roof:'#66696c',trim:cream,door:'#574334',garage:'#d7d2c5',infill:false,
  blocks:[[-.642,.655,22.964,9.578,2.889,1.233,'side'],[.667,4.755,9.834,3.861,2.85,.936,'hip']],
  windows:[sash(-9.333,5.444,1.648,1.286,.864,2),sash(-5.839,5.444,1.546,1.276,.884,2),sash(-.336,6.686,1.82,1.377,.805,2),
    sash(10.84,-1.698,1.046,1.098,1.129,1,'plain',1),sash(10.84,2.29,1.109,1.152,1.067,1,'plain',1),
    sash(-12.124,-1.331,1.644,1.087,1.045,2,'plain',-1),sash(-12.124,2.872,1.023,1.112,1.042,1,'blind',-1),
    sash(-8.102,-4.134,1.614,1.02,1.304,2,'plain',2),sash(-4.743,-4.134,1.026,1.022,1.289,1,'plain',2)],
  doors:[door(2.398,6.686,.434,'glass',1.036,2.102),door(2.115,-4.134,.454,'glass',1.218,2.104,2)],
  garages:[[8.319,5.444,4.082,2.248,'panel',0]],
  chimneys:[[-2.775,5.169,.767,1.394,4.714]],
  drive:[[8.624,5.345,6.046],[8.39,14.726,5.972],[7.388,23.129,5.431],[7.624,28.325,8.703]],
  walk:[[2.398,7.027,1.222],[2.398,11.058,1.222],[5.977,11.046,1.22]],
  trees:[[3.152,15.737,5.579,0],[-3.408,13.735,4.918,0]],
  extra:{
    plan({park,walk}){
      park(10.326,8.916,-.021)
      walk(11.433,.184,1.219,10.821)
    },
    collide(solid){
      for(const s of [-1,1])solid(2.399+s*.646,8.847,.068,3.653)
      solid(2.257,-6.224,6.341,4.076)
      solid(-2.239,-4.847,1.287,1.131)
      solid(-12.553,-12.215,.106,16.154,.013)
      solid(13.772,-13.908,.109,21.215,-.012)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        m.face([1.758,.054,10.678],[3.04,.054,10.678],[3.04,.433,7.262],[1.758,.433,7.262],0,white)
        m.box(2.399,.008,6.962,1.314,.422,.663,white)
        for(const s of [-1,1]){
          const x=2.399+s*.646
          for(let i=0;i<4;i++)m.box(x,.022,7.27+i*1.128,.065,1.306-.121*i,.065,white)
          for(const y of [.168,.912]){
            const a=[x,y+.439,7.269],q=[x,y+.066,10.672],c=[x,y+.011,10.672],d=[x,y+.384,7.269]
            m.face(a,q,c,d,0,white);m.face(d,c,q,a,0,white)
          }
        }
        m.box(2.257,.024,-6.224,6.341,.426,4.076,timber,72,72)
        for(const x of [-.824,5.348])for(const z of [-8.131,-4.344])m.box(x,.45,z,.143,2.496,.14,timber)
        gable(m,2.257,-6.224,6.628,4.428,2.896,.803,0x8f9397,timber,white,metal,metal)
        for(const [x,z,d,a] of [[-12.553,-12.215,16.154,.013],[13.772,-13.908,21.215,-.012]]){
          m.place(shift(b,x,z,turn+a))
          m.box(0,.028,0,d,1.235,.093,0x786459,63)
        }
      }else{
        rail(m,2.257,.452,-8.179,6.194,.902,timber,.218)
        vent(m,-2.239,.012,-4.847,1.287,1.131,.947)
      }
    }
  }
})

// The narrow strip in the original survey is the high end of a much
// deeper shed. Its shallow green slope runs down towards the tree line.
const barn=parcel(219,{
  turns:-.037/turn,open:true,type:'shed',height:3.927,roofColor:0x47645c,outline:[1.538,2.556,12.247,9.314],
  plan({patch,area}){
    area(1.56,2.521,12.182,9.211,0,0x867765,surface.gravel,-.01)
    patch([[-4.596,-2.026],[-.668,-13.57],[9.113,-9.718],[8.8,-2.026]],-.011,0xab9f86,surface.gravel)
  },
  collide(solid,post){
    for(const x of [-4.51,7.586])solid(x,2.591,.153,9.12)
    solid(1.538,7.126,12.159,.152)
    for(const x of [-.537,3.556])post(x,-1.936,.119)
  },
  draw(m,b,near){
    const grey=0x807a6b,roof=0x47645c,beam=0x615346
    m.place(b)
    if(!near){
      shedRoof(m,-4.773,7.844,7.424,-.847,2.646,3.924,metal,roof,beam)
      shedRoof(m,-4.773,7.844,-.847,-2.314,3.924,3.301,metal,0x3e534c,beam)
      for(const x of [-4.51,7.586]){
        m.box(x,.003,2.591,.153,2.527,9.12,grey,63)
        for(const [a,u,c,v] of [[-1.972,3.391,-.847,3.862],[-.847,3.862,7.151,2.572]]){
          const p=[x,2.529,a],q=[x,2.529,c],r=[x,v,c],t=[x,u,a]
          m.face(p,q,r,t,63,grey);m.face(t,r,q,p,63,grey)
        }
      }
      m.box(1.538,0,7.126,12.159,2.594,.152,grey,63)
      for(const x of [-4.51,-.537,3.556,7.586])m.box(x,.015,-1.936,.189,3.331,.187,beam)
      m.box(1.538,3.096,-1.933,12.247,.278,.193,beam)
      // Loose sheet metal on the barn side of the lane.
      for(let i=0;i<3;i++)m.box(7.922,.012+i*.054,2.652+i*.334,.463,.053,4.624-i*.48,i===2?white:0x91978f,metal,metal)
    }else{
      for(const x of [-4.612,7.686])for(let i=0;i<13;i++)m.box(x,.018,-1.824+i*.726,.053,2.494,.042,beam)
      m.box(1.54,3.913,-.847,12.64,.057,.178,roof)
    }
  }
})
export const sideCourt=[lake,first,barn]
