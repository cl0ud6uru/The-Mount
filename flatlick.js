// The Flatlick Road body shops. Dimensions follow the survey's stepped
// footprints. The projecting office and inspection door face different ways.
const tan=0xdac0a1, green=0x254538, ivory=0xf4ede1, black=0x262629;
const ribbed=63, glass=64, overhead=58;

function panel(m,x,y,z,w,h,skin,tint=ivory) {
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,tint);
}

function shed(m,left,right,back,front,h,rise) {
  const x=(left+right)/2,z=(back+front)/2,w=right-left,d=front-back;
  m.box(x,-.06,z,w,h+.06,d,tan,ribbed);
  m.box(x,h-.14,z,w+.19,.18,d+.18,green);
  for(const s of [-1,1])m.box(x+s*w/2,0,front,.137,h,.141,green);
  if(!rise)return;
  const a=[left-.11,h+.04,front+.11],b=[right+.11,h+.04,front+.11];
  const c=[right+.11,h+.04,back-.11],d0=[left-.11,h+.04,back-.11];
  const f=[x,h+rise,front+.11],g=[x,h+rise,back-.11];
  m.face(a,b,f,null,ribbed,tan);
  m.face(c,d0,g,null,ribbed,tan);
  m.face(a,f,g,d0,ribbed,0xe3d1b4);
  m.face(f,b,c,g,ribbed,0xceb895);
  m.box(x,h+rise-.054,z,.153,.1,d+.29,0xd4c2a4);
}

function bay(m,x,z,w,open=false) {
  m.box(x,.01,z,w+.22,3.14,.123,0x6d645b);
  panel(m,x,.023,z+.075,w,3.01,open?0:overhead,open?0x201d1c:0xe7d9c4);
  if(open){
    // Recessed-looking shadow and work bench behind the opening.
    panel(m,x,.03,z+.082,w,.29,0,0x655d51);
    panel(m,x,.33,z+.086,w*.69,.39,0,0x463936);
    panel(m,x,.73,z+.09,w*.74,.071,0,0x786f61);
  }else {
    for(let i=-1;i<=1;i++)panel(m,x+i*.92,2.12,z+.091,.73,.362,glass);
  }
}

function office(m,b,detail) {
  m.place(b);
  if(!detail) {
    shed(m,-20.85,-11.66,-15.89,17.72,3.98,0);
    shed(m,-11.66,-2.16,-15.89,-2.98,4.16,.95);
    shed(m,-2.16,20.86,-17.72,.7,4.31,1.35);
    m.box(-16.3,2.91,17.777,3.13,.796,.107,ivory);
    m.box(-14.43,.023,17.778,1.12,2.36,.117,ivory);
    panel(m,-14.43,.278,17.854,.79,1.889,glass);
    for(const x of [-19.17,-13.1]){
      m.box(x,1.14,17.77,1.18,1.29,.131,green);
      panel(m,x,1.2,17.847,1.05,1.16,glass);
      m.box(x,1.818,17.86,1.09,.049,.052,ivory);
      for(const s of [-1,1])m.box(x+.181*s,1.206,17.86,.042,1.152,.051,ivory);
    }
    for(const x of [.91,5.82,10.73,15.64])bay(m,x,.735,4.13);
  }else {
    m.box(-14.83,1.13,17.892,.171,.052,.082,0xbead8c);
    m.box(-16.28,-.054,18.11,9.57,.084,.82,0xa99f8f);
    for(const x of [-19.93,-11.98]){
      m.box(x,3.64,17.87,.278,.143,.326,black);
      m.box(x,3.592,17.916,.246,.072,.23,ivory);
    }
  }
  // On the east wall, positive local X runs away from the street.
  m.place({x:b.x-11.66*Math.cos(b.angle),z:b.z+11.66*Math.sin(b.angle),angle:b.angle+Math.PI/2});
  if(!detail) {
    m.box(-14.12,2.668,.045,2.19,1.004,.111,ivory);
    bay(m,-8.23,.051,3.93,true);
    bay(m,-3.51,.051,3.94);
    m.box(-8.23,3.28,.061,3.11,.369,.108,ivory);
  }else {
    m.box(-14.11,1.17,.081,1.12,.602,.173,0x958777,5);
    m.box(-11.32,.032,.071,.089,3.83,.101,green);
    m.box(-10.77,.39,.154,.142,.43,.194,0x8b8178);
    m.box(-8.25,-.055,1.87,9.44,.071,3.74,0xb0a494);
  }
}

function workshop(m,b,detail) {
  // The bounding box is slightly skewed relative to the actual long eave.
  m.place({...b,angle:-.469});
  if(!detail) {
    shed(m,-25.1,-15.9,-7.77,1.22,3.69,.9);
    shed(m,-15.9,-10.16,-7.77,10,3.83,.79);
    shed(m,-10.16,-4.59,-7.77,6.45,3.89,.71);
    shed(m,-4.59,-2.08,-7.77,2.25,3.71,0);
    shed(m,-2.08,12.7,-7.77,8.34,4.18,1.22);
    shed(m,12.7,24.58,-9.65,4.77,4.04,1.13);
    for(const [x,z] of [[-19.86,1.22],[-13.03,10],[-7.29,6.45],[1.62,8.34],[7.69,8.34],[17.21,4.77]])
      bay(m,x,z+.027,3.91,x===7.69);
    return;
  }
  // Red steel storage container, blue dumpster and timber enclosure.
  m.box(-3.61,-.041,11.48,2.48,2.65,6.13,0xad4630,ribbed);
  for(const x of [-4.71,-4.18,-3.04,-2.51])m.box(x,.134,14.59,.068,2.32,.063,0x998675);
  for(const y of [.24,1.22,2.25])m.box(-3.61,y,14.58,2.32,.072,.052,0x842f22);
  m.box(4.23,-.036,11.69,2.66,1.62,1.73,0x365670);
  m.box(4.23,1.54,11.69,2.79,.213,1.83,black);
  m.box(-12.2,-.05,17.5,5.93,1.98,.116,0xae9880,72);
  for(const s of [-1,1])m.box(-12.2+2.92*s,-.05,15.8,.13,1.98,3.5,0xae9880,72);
}

export function buildFlatlick(m,{b},layer) {
  const draw=b.x===-590.71&&b.z===-268.34?office:
    b.x===-632.7&&b.z===-302.16?workshop:null;
  if(!draw)return false;
  if(layer==='shell'||layer==='details')draw(m,b,layer==='details');
  return true;
}
