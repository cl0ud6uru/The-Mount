import {shift,turn,white,iron,panel} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {grounds} from '../village/paths.js'
import {home,garage,door,sash,stoop,windowBay} from './architecture.js'

// The closed fence follows the field edge. Leave a gap at the end for the
// gate onto the boardwalk. Each screen has the same footprint as its posts.
const field=[[-6.62,2.41,18.25,turn],[-3.87,-8.046,5.849,.415]]
const garden=[[9.638,-10.032,15.78,turn-.04],[-9.001,-16.116,10.951,turn+.072]]
function screens(m,b,runs,tint,near){
  for(const [x,z,w,a] of runs){
    m.place(shift(b,x,z,a))
    if(!near){
      m.box(0,.045,0,w,1.534,.077,tint)
      m.box(0,1.573,0,w+.024,.068,.139,0x917c6a)
    }else{
      const n=Math.ceil(w/2.32)
      for(let j=0;j<=n;j++)m.box(w*(j/n-.5),.002,0,.109,1.683,.119,0x715d51)
      for(const y of [.32,1.182])m.box(0,y,.049,w,.082,.052,0x948071)
    }
  }
}
function boundary(solid,runs){
  for(const [x,z,w,a] of runs)solid(x,z,w+.109,.153,a)
}

// The short gable faces the adjoining Shawnee back yard. There is no
// vehicular opening onto B Clark Lane. The deck wraps around two walls.
const clark=garage(245,{
  turns:3.25713/turn,type:'shed',outline:[-1.732,.414,8.452,9.862],
  eave:2.596,rise:2.046,cover:finish.shingle,roof:0xb5a994,skin:finish.siding,wall:0xe9e3d8,
  entry:[-.771,white,true,.117,2.119],windows:[[-3.616,1.012,1.236,.778,1]],
  plan({patch,tree}){
    patch([[-6.28,5.21],[2.423,5.21],[2.423,10.48],[-6.28,11.39]],.021,0x72615a,surface.old)
    patch([[2.423,-1.129],[6.157,-1.129],[6.157,6.209],[2.423,7.786]],.021,0x72615a,surface.old)
    tree(3.927,-4.658,6.31,0,.827)
  },
  collide(solid){
    boundary(solid,field)
    solid(6.039,2.19,.104,6.378)
    solid(-4.468,9.467,1.475,1.012)
  },
  extra(m,b,near){
    screens(m,b,field,0x6b5850,near)
    if(!near){
      m.place(shift(b,2.494,0,turn))
      for(const z of [-1.63,3.028])windowBay(m,-z,0,.936,1.24,.72)
      m.place(b)
      m.box(6.039,.899,2.19,.123,.091,6.378,0x6c5952)
      for(const v of [-.94,.626,2.19,3.754,5.32])m.box(6.039,.018,v,.096,.949,.099,0x746259)
      m.box(-4.468,.73,9.467,1.475,.079,1.012,0x5f6464)
      m.box(-4.468,.017,9.467,.196,.713,.193,iron)
      m.box(-.771,.026,5.544,1.357,.098,.403,0xafaa9e)
    }else{
      m.place(b)
      m.box(6.039,.274,2.19,.077,.061,6.378,0x645349)
      for(let i=0;i<6;i++)m.box(-2.342,4.474,-3.438+i*1.551,.33,.157,.391,0x826f61)
      panel(m,-1.732,3.309,5.376,.502,.412,finish.shutter,0xf1eee3)
    }
  }
})

const rearLane=[[-13.808,14.041,4.112],[-12.342,5.266,3.334],[-10.984,-1.718,3.151],[-10.339,-6.782,2.97],[-10.293,-10.23,2.868]]
const appollo=home(246,{
  turns:.032/turn,skin:'brick',wall:'#9e624b',roof:'#81868b',trim:'#f1eee4',door:'#655149',infill:false,
  blocks:[[.289,-1.339,13.83,8.16,2.936,1.342,'side'],
    [.071,-5.592,2.506,2.094,2.593,.516,'gable','siding','#e3e0da']],
  doors:[door(2.237,2.741,.287,'storm',1.069,2.108),door(7.204,-4.311,.258,'plain',.986,2.028,1),
    door(-.221,-6.639,.198,'glass',.998,2.097,2)],
  porches:[stoop(2.312,2.741,3.121,1.746,.283,2.729,.836,'gable',2,'open')],
  windows:[sash(-4.912,2.741,1.44,1.303,.913,2,'plain'),sash(-1.537,2.741,1.928,1.318,.886,2,'plain'),
    sash(5.362,2.741,1.314,1.272,.916,2,'plain'),sash(-6.626,-.653,.823,1.118,1.117,1,'plain',-1),
    sash(-4.798,-5.419,1.231,1.02,1.094,1,'plain',2),sash(3.507,-5.419,1.598,1.209,.937,2,'plain',2)],
  drive:[[7.503,17.224,3.395],[7.651,6.188,3.184],[8.12,3.29,2.669],[8.38,.219,2.261]],
  walk:[[6.709,5.881,.958],[2.23,5.881,.956],[2.23,4.442,.96]],
  shrubs:[[-4.103,3.743,.705,1.321],[-.789,3.721,.649,1.238],[4.881,3.79,.637,1.227],[-7.71,-3.289,.56,1.727]],
  trees:[[.714,9.851,5.577,0,.927],[5.949,-14.962,8.318,0,.957]],
  extra:{
    plan(layout){
      grounds(layout,{drive:rearLane,paving:'gravel'})
      layout.patch([[-10.451,-5.787],[-6.781,-5.786],[-2.552,-7.53],[-2.558,-11.734]],-.006,0xaa9d8a,surface.old)
      layout.patch([[-10.451,-5.787],[-2.558,-11.734],[-6.99,-12.675],[-10.415,-10.322]],-.006,0xaa9d8a,surface.old)
      layout.walk(-1.715,-7.389,3.029,1.197)
      layout.walk(8.252,-2.313,1.478,5.276)
    },
    collide(solid){
      boundary(solid,garden)
      solid(8.997,-2.307,.088,5.237)
    },
    draw(m,b,near){
      screens(m,b,garden,0x806652,near)
      m.place(b)
      if(!near){
        m.box(8.231,.016,-4.388,1.886,.242,1.164,0xb89260)
        m.box(8.997,.966,-2.307,.087,.08,5.237,0xb68e60)
        for(const v of [-4.883,-2.31,.275])m.box(8.997,.014,v,.092,1.029,.091,0xba9465)
        m.box(8.997,.324,-2.307,.055,.056,5.237,0xc19e6b)
      }else{
        for(const u of [-3.912,-.841,3.467])m.box(u,4.066,-2.214,.32,.156,.321,0x747e80)
      }
    }
  }
})
export const clarkAppollo=[clark,appollo]
