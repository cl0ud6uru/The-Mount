import {turn,shift,rectangle,white,metal,panel,rail,gable,vent} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {home,hall,sash,door,stoop} from './architecture.js'

// The two courts end at single road nodes. Carry the paving round the
// turning heads, below the road and the neighboring concrete approaches.
function court(patch,x,z,r){
  const rim=i=>[x+r*Math.cos(i*Math.PI/10),z+r*Math.sin(i*Math.PI/10)]
  for(let i=0;i<20;i++)patch([[x,z],rim(i),rim(i+1),[x,z]],-.004,0x878581,surface.old)
}

// Both rear decks have steps dropping to the driveway side. Use the thin
// rails only at pedestrian range. Keep the opening at the foot of the steps.
function yard({deck:[x,z,w,d,h],fence:[u,v,length],front:[cx,cz,span,y],unit,drive}){
  const wood=0x935941,edge=x+w/2
  return {
    plan:drive.plan,
    collide(solid,post){
      solid(x,z-d/2,w,d)
      solid(u,v,length,.13)
      solid(unit[0],unit[1],.79,.78)
      for(const s of [-1,1])post(cx+s*span/2,cz,.085)
      drive.collide(solid,post)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        for(const s of [-1,1])m.box(cx+s*span/2,.2,cz,.148,y-.2,.148,white)
        m.box(cx,y-.18,cz,span+.16,.207,.19,white)
        m.box(x,h-.154,z-d/2,w,.154,d,wood,72,72,true)
        for(const s of [-1,1])for(const t of [.081,d-.081])
          m.box(x+s*(w/2-.072),0,z-t,.12,h+.89,.12,wood)
        m.box(u,0,v,length,1.78,.113,0x786559,72)
      }else{
        const n=Math.ceil(length/2.4)
        for(let i=0;i<=n;i++)m.box(u+length*(i/n-.5),0,v,.138,1.87,.164,0x674f40)
        rail(m,x,h,z-d+.063,w-.14,.86,wood,.23)
        m.place(shift(b,x-w/2+.071,z-d/2,turn))
        rail(m,0,h,0,d-.13,.86,wood,.23)
        m.place(shift(b,edge-.071,z-(d+1.32)/2,turn))
        rail(m,0,h,0,d-1.39,.86,wood,.23)
        m.place(b)
        const count=Math.ceil(h/.175)
        for(let i=1;i<count;i++)m.box(edge+i*.149,.01,z-.7,i*.298,(count-i)*h/count,1.13,wood)
        vent(m,unit[0],.012,unit[1],.73,.72,.69)
      }
      drive.draw(m,b,near)
      m.place(b)
    }
  }
}

const shed=[9.89,-3.45,2.46,2.53]
const tiffany=home(204,{
  skin:'brick',wall:'#884d3d',roof:'#3b685e',metal:true,infill:false,
  blocks:[[1.32,.39,13.28,9.52,3.02,2.3,'side']],
  gables:[[4.58,6.25,6.54,5.04,3.015,1.62,'siding','#f5f2e9']],
  doors:[door(2.24,5.15,.24),door(3.25,-4.37,.41,'glass',1.067,2.09,2)],
  windows:[sash(-3.84,5.15),sash(-.68,5.15),sash(5.69,5.15,1.71,1.34,.92,2),
    sash(7.96,-2.44,.86,1.05,1.24,1,'plain',1),sash(-2.15,-4.37,1.43,1.31,.95,2,'blind',2)],
  porches:[stoop(4.58,5.15,6.54,1.1,.24,3,0,'none',0)],
  drive:[[9.91,-2.16,3.09],[9.64,7.31,3.16],[7.75,13.07,3.13],[.76,25.71,3.62]],
  walk:[[9.41,7.62],[2.24,7.62],[2.24,6.25]],
  shrubs:[[-5.01,5.86,.71,.84],[-2.78,5.78,.56,.66],[.54,5.76,.53,.68],
    [3.89,6.81,.49,.64],[5.29,6.79,.46,.57],[6.77,6.8,.51,.69],[7.64,6.73,.54,.77]],
  extra:yard({deck:[3.12,-4.37,3.53,2.43,.41],fence:[.92,-11.14,24],front:[4.58,6.113,6.18,3.02],unit:[-5.81,-1.58],
    drive:{
      plan({patch}){court(patch,-1.76,33.12,9.56)},
      collide(solid){solid(...shed)},
      draw(m,b,near){
        if(!near)hall(m,b,...shed,1.86,.48,{wall:0xb1b2ad,roof:0x656764,skin:finish.siding})
        else{
          m.place(b)
          m.box(9.89,.032,-2.157,1.77,1.753,.097,white)
          for(const x of [9.486,10.294])panel(m,x,.064,-2.104,.768,1.639,finish.door,0x999b97)
        }
      }
    }})
})
tiffany.revision.outlines.push(rectangle(tiffany,...shed))

const canopy=[7.47,-1.08,3.14,7.37]
const federick=home(205,{
  turns:2,skin:'brick',wall:'#a7674d',roof:'#817973',infill:false,
  blocks:[[-1.17,-.39,13.12,9.21,2.91,2.31,'side']],
  gables:[[2.07,5.745,6.36,5.47,2.915,1.61,'siding','#eeeae1']],
  doors:[door(.27,4.215,.24),door(1.92,-4.995,.63,'glass',1.09,2.06,2)],
  windows:[sash(-5.98,4.215),sash(-2.91,4.215),sash(3.16,4.215,1.69,1.36,.93,2),
    sash(-5.75,-4.995,1.13,1.29,.92,1,'blind',2),sash(-.48,-4.995,1.25,1.2,1.12,1,'plain',2),
    sash(5.39,-2.63,.84,.87,1.28,1,'plain',1)],
  porches:[stoop(2.07,4.215,6.36,1.53,.24,2.91,0,'none',0)],
  drive:[[7.47,-6.42,3.4],[7.51,3.72,3.33],[7.23,8.01,3.09],[7.64,17.61,3.1],[7.31,23.99,3.87]],
  walk:[[7.25,6.67],[.27,6.67],[.27,5.74]],
  extra:yard({deck:[1.04,-4.995,5.2,3.8,.63],fence:[-2.18,-17.57,18.86],front:[2.07,5.61,6.04,2.91],unit:[-8.28,-2.76],
    drive:{
      plan({patch,area}){
        court(patch,-12.09,26.33,9.34)
        area(4.71,-5.97,2.36,1.96,0,0xbeb8af,surface.stone,.012)
      },
      collide(solid,post){
        for(const x of [6,8.94])for(const z of [-4.53,-1.08,2.37])post(x,z,.069)
      },
      draw(m,b,near){
        if(near)return
        gable(m,...canopy,2.02,.33,0xa9acaf,0xb7b8b5,white,0,metal)
        for(const x of [6,8.94]){
          for(const z of [-4.53,-1.08,2.37])m.box(x,0,z,.088,2.03,.094,0xbcbdb9)
          m.box(x,1.928,-1.08,.112,.116,7.34,white)
        }
      }
    }})
})
federick.revision.outlines.push(rectangle(shift(federick,0,0,federick.rotation),...canopy))

// The older Owen outline follows the combined roof. Follow the longer ridge
// for the gable walls and keep the rear hipped canopy open on three sides.
const owen=home(206,{
  turns:(.56-.44502)/turn,skin:'brick',wall:'#bc9d7a',roof:'#836d5f',trim:'#e6dfd2',infill:false,
  blocks:[[-.56,2.44,14.92,12.6,2.82,3.18,'side']],
  covers:[[-.65,-2.42,6.49,9.48,2.78,1.78,'hip',[[-3.68,-6.91,.22],[2.38,-6.91,.22]]]],
  doors:[door(-.77,8.74,.105,'glass',1.26,2.25),door(-.64,-3.86,.107,'glass',1.23,2.18,2)],
  windows:[sash(-6.38,8.74,.79,1.53,.76),sash(4.78,8.74,.79,1.53,.76),
    sash(-2.74,-3.86,1.59,1.26,.94,2,'plain',2),sash(1.41,-3.86,1.59,1.26,.94,2,'plain',2)],
  downspouts:[[-7.88,8.74,2.79],[6.72,8.74,2.79],[-7.87,-3.86,2.79,2],[6.73,-3.86,2.79,2]],
  shrubs:[[5.47,-4.64,.82,1.42]],
  trees:[[8.77,12.23,10.75,0,.93]],
  extra:{
    plan({patch,walk,area}){
      // Narrow return to the rear hardstand, separate from the school lot.
      patch([[-13.18,10.37],[6.84,10.37],[7.71,28.18],[-13.54,28.27]],-.005,0x787575,surface.old)
      patch([[-12.95,-7.58],[-8.14,-7.58],[-8.14,10.37],[-13.18,10.37]],-.005,0x89857f,surface.old)
      patch([[-12.5,-26.17],[5.66,-26.17],[5.3,-7.58],[-12.95,-7.58]],-.005,0x969088,surface.old)
      patch([[5.66,-26.17],[20.39,-26.17],[20.56,-8.21],[5.3,-7.58]],-.005,0x777573,surface.old)
      area(-.56,9.55,15.24,1.72,0,0xc4b8a1,surface.gravel,.007)
      area(-1.46,-5.73,13.53,3.89,0,0xb4a890,surface.gravel,.007)
      walk(-.68,9.55,6.35,1.76)
      walk(-.65,-5.73,6.42,3.84)
    },
    collide(solid,post){
      for(const x of [-3.65,2.29])post(x,9.98,.098)
    },
    draw(m,b,near){
      m.place(b)
      if(!near){
        // Extended center slope spans the landing above the front doors.
        const l=-3.92,r=2.56,z=10.39,edge=0xe6dfd2
        m.face([l,2.915,z],[r,2.915,z],[r,6.043,2.51],[l,6.043,2.51],finish.shingle,0x836d5f)
        m.face([l,2.782,z],[l,5.91,2.51],[r,5.91,2.51],[r,2.782,z],0,edge)
        const soffit=2.782+(5.91-2.782)*(z-8.74)/(z-2.51)
        m.face([l,2.782,z],[l,2.915,z],[l,6.043,2.51],[l,5.91,2.51],0,edge)
        m.face([r,5.91,2.51],[r,6.043,2.51],[r,2.915,z],[r,2.782,z],0,edge)
        m.face([l,2.782,8.74],[l,2.782,z],[l,soffit,8.74],null,finish.siding,edge)
        m.face([r,2.782,z],[r,2.782,8.74],[r,soffit,8.74],null,finish.siding,edge)
        m.box(-.68,2.733,z-.078,6.53,.19,.164,edge)
        for(const x of [-3.65,2.29])m.box(x,.013,9.98,.166,2.761,.166,edge)
        m.box(-.65,2.413,-6.91,6.362,.327,.256,0x794b39)
      }else{
        for(const side of [-1,1]){
          m.place(shift(b,side<0?-8.02:6.9,2.44,side*turn))
          for(const x of [-1.89,1.89]){
            panel(m,x,.676,.03,.58,1.71,0,0x8e795f)
            panel(m,x,.713,.042,.509,1.63,finish.panel,0xe8dfce)
          }
        }
        m.place(b)
        for(const x of [-3.68,2.38])m.box(x,.04,-6.91,.358,2.396,.358,0x85523c,72)
        for(const x of [-1.91,.44])panel(m,x,.19,8.775,.68,2.125,87)
      }
    }
  }
})

export const sideNorth=[tiffany,federick,owen]
