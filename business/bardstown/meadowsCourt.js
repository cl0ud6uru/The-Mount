import {turn,shift,iron,metal,concrete,courses,panes,entrance,rail,shedRoof} from '../kit.js'
import {surface} from '../../pavement.js'
import {finish} from '../village/finishes.js'
import {parcel} from './survey.js'

// Two taller rear hips join the shallow ridge across the recessed court.
// The front eaves step back at the center walk and both utility enclosures.
const center=1.06,brick=0xa57460,roof=0x817b75,timber=0x775a46,trim=0xe1d9ce
const walls=[
  [center,2.89,35.62,5.06],[center,7.41,30.42,3.98],
  ...[-1,1].flatMap(s=>[[center+s*12.28,-4.73,11.06,10.18],[center+s*8.745,10.32,12.93,1.84]])
]
function wing(m,b,s){
  const pt=(x,z,y=3.362)=>[center+s*x,y,z]
  const a=pt(0,.02),b0=pt(6.42,.02),c=pt(6.42,-10.15),d=pt(18.14,-10.15)
  const e=pt(18.14,5.75),f=pt(15.54,5.75),g=pt(15.54,11.57),h=pt(1.95,11.57)
  const i=pt(1.95,9.73),j=pt(0,9.73)
  const k=pt(12.28,-4.29,6.286),l=pt(12.28,-.06,6.286),v=pt(11.14,3.08,5.65)
  const n=pt(8.04,5.39,6.071),o=pt(0,4.57,5.63),p=pt(12.36,8.39,4.942),q=pt(5.09,8.43,4.946)
  function slope(A,B,C,D=null){
    if(s>0)m.face(C,B,A,D,finish.shingle,roof)
    else m.face(A,B,C,D,finish.shingle,roof)
  }
  slope(a,b0,n,o)
  slope(b0,c,k,l)
  slope(b0,l,v)
  slope(b0,v,n)
  slope(c,d,k)
  slope(d,e,l)
  slope(e,v,l)
  slope(d,l,k)
  slope(e,f,v)
  slope(f,g,p)
  slope(f,p,v)
  slope(g,h,q,p)
  slope(h,i,q)
  slope(i,j,o,q)
  slope(o,n,q)
  slope(n,v,p,q)
  m.place(b)
  const rim=[a,b0,c,d,e,f,g,h,i,j]
  const edge=[[0,.36],[6.75,.36],[6.75,-9.82],[17.81,-9.82],[17.81,5.42],
    [15.21,5.42],[15.21,11.24],[2.28,11.24],[2.28,9.4],[0,9.4]]
  for(let t=1;t<edge.length;t++){
    const [x,z]=edge[t-1],[u,w]=edge[t],width=Math.hypot(x-u,z-w)
    const A=rim[t-1],B=rim[t],C=[B[0],3.182,B[2]],D=[A[0],3.182,A[2]]
    const U=pt(u,w,3.182),V=pt(x,z,3.182)
    if(s>0){
      m.face(A,B,C,D,0,trim)
      m.face(D,C,U,V,0,trim)
    }else{
      m.face(B,A,D,C,0,trim)
      m.face(C,D,V,U,0,trim)
    }
    m.place(shift(b,center+s*(x+u)/2,(z+w)/2,Math.atan2(s*(w-z),x-u)))
    courses(m,0,.087,0,width,3.166,brick,finish.brick)
    m.box(0,-.047,.002,width,.145,.044,0x94877b,concrete)
    m.place(b)
  }
}

const enclosures=[[-15.61,7.649,2.79,4.46],[17.782,7.66,2.996,4.48]]
const court=parcel(238,{
  turns:-.05/turn,type:'house',height:6.286,roofColor:roof,open:true,footprints:walls,
  plan({patch,area,row,walk,tree}){
    // The coarse ground mask includes the two tree shadows in the pavement.
    // Leave the actual service lanes and walks above the planted island.
    patch([[-18.796,8.44],[28.163,8.44],[22.814,27.674],[-21.204,27.615]],-.026,0x77854a,surface.grass)
    patch([[17.41,-10.17],[31.26,-10.17],[28.163,8.44],[17.41,8.44]],-.026,0x77854a,surface.grass)
    // Both ends of the arrival loop and its eastern branch use the existing
    // service lanes. The lot pavement sits below the service asphalt.
    patch([[3.84,-14.42],[4.21,-34.92],[30.74,-36.24],[29.31,-14.42]],-.016,0x938d84,surface.old)
    patch([[8.134,-9.71],[8.134,-14.42],[29.31,-14.42],[25.04,-9.71]],-.016,0x938d84,surface.old)
    row(6.786,-21.421,5,turn,[0,2,3],2.796)
    row(17.22,-32.678,5,0,[1,2,3],2.975)
    row(19.739,-17.405,2,-turn,[],2.86)
    walk(20.986,-5.683,5.127,1.421)
    walk(-18.483,8.317,1.471,13.836)
    patch([[-19.218,15.235],[-17.748,15.235],[-14.782,17.395],[-15.729,18.591]],.018,0xc8bfae,surface.stone)
    for(const x of [-4.142,5.462])walk(x,12.195,1.674,1.942)
    walk(center,10.524,4.52,2.255)
    walk(center,12.304,1.674,1.305)
    // The short brick threshold meets the flare at the east corner.
    patch([[12.111,13.635],[19.76,13.379],[18.443,17.905],[12.111,15.66]],-.016,0x716f69,surface.old)
    walk(16.88,10.888,1.21,2.034)
    area(16.88,12.791,1.21,1.772,0,0xb5806a,surface.brick,.018)
    tree(-6.173,21.512,6.12,0,.795)
    tree(8.295,21.781,6.753,0,.816)
  },
  collide(solid){
    for(const box of walls)solid(...box)
    for(const box of enclosures)solid(...box)
    solid(center,-1.417,13.446,3.554)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const s of [-1,1])wing(m,b,s)
      // Recessed doors between the projecting front hips.
      entrance(m,center,.032,9.456,2.065,2.325,iron)
      for(const s of [-1,1]){
        const x=s>0?5.462:-4.142
        entrance(m,x,.034,11.296,1.139,2.218,trim,false)
        for(const u of [7.55,11.47])panes(m,center+s*u,.827,11.297,2.307,1.534,2,trim)
        m.place(shift(b,center+s*17.81,0,s*turn))
        if(s>0)entrance(m,5.679,.042,.062,1.146,2.164,trim,false)
        for(const z of [-2.819,.778])panes(m,s*z,.862,.056,1.57,1.41,2,trim)
        m.place(shift(b,center+s*12.28,-9.82,Math.PI))
        for(const x of [-2.536,2.581])panes(m,x,1.052,.063,1.734,1.233,2,trim)
        m.place(b)
      }
      m.place(shift(b,center,.36,Math.PI))
      m.box(0,.014,1.777,13.446,.574,3.554,timber,72,72)
      for(const x of [-4.284,4.284])panes(m,x,1.203,.059,2.123,1.44,2,trim)
      entrance(m,0,.596,.065,1.864,2.185,trim)
      for(const x of [-2.349,2.349])m.box(x,.588,3.066,.137,2.423,.137,timber)
      shedRoof(m,-2.541,2.541,3.248,.027,3.067,3.161,0,0xf2ecda,trim)
      m.place(b)
      for(const [x,z,w,d] of enclosures){
        for(const s of [-1,1])m.box(x+s*(w-.087)/2,.015,z,.087,1.606,d,0x967962,72)
        m.box(x,.015,z+d/2+.049,w,1.601,.098,0x967962,72)
        m.box(x,.025,z,1.026,1.132,1.316,0x8c8b88,metal,6)
      }
    }else{
      rail(m,center,.584,-3.123,13.23,.99,timber,.263)
      for(const s of [-1,1]){
        const x=center+s*12.28
        m.box(x,6.085,-2.674,.313,.594,.312,iron)
        m.box(x,6.672,-2.674,.403,.074,.408,trim)
        for(const u of [5.879,9.71])m.box(center+s*u,5.62,4.764,.137,.534,.133,iron)
        for(const dx of [-.681,.681])m.box((s>0?5.462:-4.142)+dx,.022,11.32,.088,2.423,.128,trim)
      }
    }
  }
})
export const meadowsCourt=[court]
