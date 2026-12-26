import {shopFinish} from './business/finish.js';
import {finish,houseFinish} from './business/village/finishes.js';
import {peoplesEntry} from './local.js';
import {sculpture} from './sissyPatio.js';
// Each wall bay has one UV rectangle, including the trim, inset windows and
// masonry. All buildings in a neighborhood can share one material and mesh.
import {siteFor,siteFrame} from './business/index.js';
import {signShop} from './business/lettering.js';
import * as THREE from 'three';
import { buildingMaterial } from './glazing.js';
import {winter} from './christmas.js';
import { buildFlatlick } from './flatlick.js';
import { buildEastBrooke } from './eastBrooke.js';
import { buildWestStreet } from './westStreet.js';
import { buildNorthBlock } from './northBlock.js';
import { buildSissyNeighbors } from './sissyNeighbors.js';
import { buildSissys } from './sissys.js';
import { buildDowntown } from './downtown.js';
import { ranchStyle, frontGarden, snappModel, isDoverShed, doverShed, doverYard } from './residential.js';

function randomSource(seed) {
  let n = seed >>> 0;
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296);
}

function canvas(width, height) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  return element.getContext('2d', {alpha:false,willReadFrequently:width===256});
}

function texture(ctx) {
  const map = new THREE.CanvasTexture(ctx.canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

const SHINGLE = 1, METAL = 2, TAR = 3, STONE = 4, LOUVER = 5, FAN = 6, ATTIC = 7;
const SHOP = 56, ENTRY = 57, LOADING = 58, SCHOOL = 59, ARCH = 60, CHAPEL = 61, STUCCO = 62, BOARD = 63;
const BANK_GLASS=64, BANK_DOOR=65, CONCRETE=66, SALMON=67, WHITE_DOOR=68, OCULUS=69,
  BELFRY=70, BLACK_GLASS=71, CEDAR=72, GRAVEL=73, MEDALLION=74, FLAG=75,
  ARCHED_PANE=76, BASEMENT=77, LEAVES=78, FLOWERS=79;
const WHITE_BRICK=80, CLEAR_PANE=81, LEADED_PANE=86, SASH=87;
const lastTile=Math.max(...Object.values(finish));
const atlasHeight=256*(1+(lastTile>>3));
const skins = [
  ['#a15f43', '#513c31', '#e7e1cf', '#203b35'],
  ['#e2dfd3', '#203f37', '#faf8ee', '#782f2d'],
  ['#844737', '#422b25', '#ede7d3', '#304758'],
  ['#cec0a5', '#413a2a', '#f4efe2', '#524032'],
  ['#96a7ae', '#2c343b', '#f6f3e5', '#30404e'],
  ['#a2ac98', '#494135', '#eeebdf', '#483a31']
];

function makeAtlas(compact) {
  const resolution=compact?.5:1;
  const atlas = canvas(2048*resolution, atlasHeight*resolution), c = canvas(256, 256);
  if(compact)atlas.scale(resolution,resolution);
  const rand = randomSource(7453);
  const rect = (x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(x,y,w,h);
  };
  function gradient(x,y,w,h,a,b) {
    const g = c.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,a);
    g.addColorStop(1,b);
    rect(x,y,w,h,g);
  }
  function glass(x,y,w,h,cols,rows,frame,blinds=false) {
    rect(x-5,y-5,w+10,h+10,'#253037');
    gradient(x,y,w,h,'#587587','#283c47');
    // Glints of sky and soft tree silhouettes along the lower panes.
    c.save();
    c.beginPath(); c.rect(x,y,w,h); c.clip();
    c.fillStyle = '#18292f94';
    for (let i=0;i<13;i++) {
      c.beginPath();
      c.arc(x+i*w/12, y+h*(.65+rand()*.26), h*(.14+.09*rand()),0,2*Math.PI);
      c.fill();
    }
    if (blinds) {
      for (let yy=y;yy<y+h*.72;yy+=5) rect(x,yy,w,3,'#e8d6af7a');
    }
    c.transform(1,0,-.32,1,0,0);
    rect(x+y*.32+w*.53,y,w*.15,h,'#b5d3e520');
    rect(x+y*.32+w*.71,y,w*.04,h,'#c5d8e91c');
    c.restore();
    for (let i=0;i<=cols;i++) rect(x+i*w/cols-1.5,y,3,h,frame);
    for (let j=0;j<=rows;j++) rect(x,y+j*h/rows-1.5,w,3,frame);
    gradient(x+2,y+1,w-4,h*.2,'#10131a70','#10131a00');
  }
  function cladding(color, brick) {
    rect(0,0,256,256,color);
    if (brick) {
      rect(0,0,256,256,'#d7c7aa77');
      for (let row=0;row<32;row++) {
        for(let x=(row%2)*-16;x<256;x+=32) {
          const y = row*8;
          rect(x,y,31,7,color);
          const tone = Math.floor(rand()*15);
          rect(x,y,31,7,(tone<8?'#180c06':'#f7c08e')+'1'+tone.toString(16));
          rect(x,y+6,31,1,'#27171431');
        }
      }
    } else {
      for (let y=0;y<256;y+=16) {
        gradient(0,y,256,16,'#38271f22','#fff5e016');
        rect(0,y,256,1,'#33262165');
        rect(0,y+15,256,1,'#fffae72b');
      }
    }
  }
  function residential(id,style) {
    const [paint,shutter,trim,accent] = skins[id];
    cladding(paint,id===0 || id===2);
    if (style===0) return;
    gradient(0,0,256,34,'#2c222050','#2c222000');
    gradient(0,231,256,25,'#221c1800','#221c1835');
    if (style<4 || style===7) {
      const wide = style===3;
      const narrow=id===1 && style===2;
      const x=wide?40:narrow?99:85, y=narrow?34:53, w=256-2*x, h=narrow?154:121;
      rect(x-13,y-8,w+24,h+23,'#1c12124d');
      if (style===1 || style===7) {
        for(const sx of [x-40,x+w+10]) {
          rect(sx,y-6,30,h+12,shutter);
          for (let i=y+2;i<y+h;i+=4) rect(sx+4,i,22,1,'#0005');
          rect(sx+1,y+h/2,27,5,shutter);
        }
      }
      rect(x-8,y-8,w+16,h+16,trim);
      glass(x,y,w,h,wide?6:3,4,trim,style===7 || style===2);
      rect(x-1,y+h*.5-3,w+2,6,trim);
      if (wide) rect(125,y,6,h,trim);
      rect(x-12,y+h+6,w+24,6,trim);
    } else if (style===6) {
      rect(5,48,246,209,'#211e1d65');
      rect(9,50,238,206,trim);
      rect(14,56,228,200,'#2e3031');
      rect(17,62,222,191,paint);
      rect(17,62,222,191,'#efece298');
      for (let row=0;row<4;row++) for(let col=0;col<4;col++) {
        const x = 23+col*55,y=68+row*47;
        rect(x,y,45,35,'#37302759');
        if (row===0) glass(x+7,y+6,31,22,2,1,trim);
        else {
          rect(x+2,y+2,43,34,'#fdf9e7a8');
          rect(x+5,y+4,36,28,'#55473420');
        }
      }
    } else {
      rect(73,45,110,211,'#231e1d55');
      rect(78,52,100,204,trim);
      rect(86,60,84,196,style===4?shutter:accent);
      glass(96,71,64,74,3,3,trim);
      for (let x=95;x<159;x+=33) {
        rect(x,164,30,72,'#0003'); rect(x+3,167,25,66,'#fff1');
      }
      rect(158,159,6,7,'#ffc97d');
      rect(64,43,128,9,trim);
      rect(52,86,10,23,'#43392c');
      rect(50,91,14,12,'#ffda9a');
      rect(74,249,108,7,'#675745');
    }
  }

  // Warm glass in the education wing. The roundel only appears upstairs.
  function leadedPane(arched) {
    rect(0,0,256,256,'#e8e5db');
    rect(11,9,234,238,'#454b50');
    for(const x of [16,206])rect(x,14,34,228,'#9eab8f');
    gradient(61,14,134,228,'#cfb88c','#a08457');
    c.lineWidth=3;c.strokeStyle='#6e6350';
    for(const x of [94,162])for(const y of [70,184]){
      c.beginPath();c.moveTo(x,y-56);c.lineTo(x+33,y);
      c.lineTo(x,y+56);c.lineTo(x-33,y);c.closePath();c.stroke();
    }
    for(const x of [51,196])rect(x,8,9,241,'#efe9dd');
    if(arched){
      c.beginPath();c.ellipse(128,112,45,33,0,0,Math.PI*2);
      c.fillStyle='#364455';c.fill();c.strokeStyle='#ceb98e';c.lineWidth=6;c.stroke();
    }
  }

  function landmarkTile(k) {
    const chalk='#f8f5ee', black='#131c2a';
    if(k>=finish.brick){
      houseFinish(c,k);
    }else if(k===SASH){
      // Dark interior behind the reflected sky. The glass shader adds the
      // changing reflection as the player moves past each sash.
      gradient(0,0,256,256,'#334047','#54636a');
      for(let i=0;i<12;i++){
        const x=i*24-6,y=158+Math.sin(i*.85)*30;
        c.fillStyle='#26363392';
        c.beginPath();c.arc(x,y,26+10*Math.sin(i),0,Math.PI*2);c.fill();
        rect(x-12,y,24,256-y,'#2c3739');
      }
      gradient(0,175,256,81,'#19222100','#15202299');
      rect(7,0,3,256,'#c1dcd721');
    }else if(k===LEADED_PANE){
      leadedPane(false);
    }else if(k>=82){
      shopFinish(c,k);
    }else if(k===WHITE_BRICK){
      cladding('#dfded8',true);
    }else if(k===CLEAR_PANE){
      gradient(0,0,256,256,'#3d4444','#303534');
      rect(1,1,3,255,black);rect(252,1,3,255,black);
    }else if (k===BANK_GLASS || k===BANK_DOOR || k===BLACK_GLASS) {
      const entry=k===BANK_DOOR;
      gradient(0,0,256,256,'#4c4b48','#343635');
      rect(0,0,256,52,'#363935');
      rect(0,52,256,4,black);
      rect(0,0,6,256,black);rect(250,0,6,256,black);
      rect(0,251,256,5,black);
      rect(6,0,2,256,'#c7c4ad4a');
      if(entry) {
        rect(0,92,256,7,black);rect(122,94,12,162,black);
        rect(0,243,256,13,black);
        rect(108,161,4,27,black);rect(141,161,4,27,black);
        c.save();c.textAlign='center';c.font='bold 18px Arial';c.fillStyle=chalk;
        c.fillText('201',128,80);c.font='bold 9px Arial';
        c.fillText('Peoples Bank',62,141);c.fillText('Peoples Bank',192,141);
        c.restore();
      } else if(k===BLACK_GLASS){
        rect(0,0,256,256,'#221d197a');
        rect(0,170,256,6,black);rect(125,0,6,256,black);
        rect(0,175,256,1,'#b1a899');
      }
    } else if(k===CONCRETE || k===CEDAR){
      if(k===CEDAR){
        rect(0,0,256,256,'#c39768');
        for(let x=0;x<256;x+=16){
          rect(x,0,1,256,'#71462a77');
          rect(x+1,0,1,256,'#fffffd28');
        }
      }else{
        // Buff precast, form joints and rain streaks under the coping.
        gradient(0,0,256,256,'#b1a797','#c5bbad');
        for(let i=0;i<350;i++){
          const x=rand()*256;
          gradient(x,0,1+rand()*2,4+rand()*151,'#503a2615','#503a2600');
        }
        for(let x=0;x<256;x+=51.2)rect(x,0,.64,256,'#423b334d');
        rect(0,133,256,.8,'#79695559');
        gradient(0,221,256,35,'#5f504000','#5f504042');
      }
    } else if(k===SALMON){
      // Irregular iron-fired reds, with dark headers amongst the stretchers.
      rect(0,0,256,256,'#ae9380');
      const clay=['#824231','#9d5237','#b5603e','#a75734','#783b2c','#5c362a','#b26445','#93452e'];
      for(let j=0;j<32;j++)for(let x=j%2?-12:0;x<256;x+=24){
        const y=j*8;
        rect(x,y,23.4,7.3,clay[Math.floor(rand()*clay.length)]);
        rect(x,y,23,1,'#40212077');
        for(let i=0;i<7;i++)rect(x+rand()*20,y+rand()*6,rand()*4,1.4,rand()<.5?'#efab7b42':'#32191549');
      }
    }
    else if(k===WHITE_DOOR) {
      rect(0,0,256,256, chalk);
      rect(13,16,230,240,'#a99f94');rect(16,19,224,237,'#ece9e2');
      rect(126,15,4,241,'#a39993');
      for(let s of [0,1]) {
        for(let j=0;j<2;j++)for(let row=0;row<4;row++) {
          const x=24+112*s+49*j, y=29+55*row;
          rect(x,y,44,47,'#c6bcb4');rect(x+2,y+3,42,44,'#fcfff5');rect(x+5,y+5,35,38,'#e8e2dc');
        }
        rect(117+17*s,129,5,22,'#705746');
      }
    } else if([OCULUS,MEDALLION,BELFRY,ARCHED_PANE].includes(k)){
      const round=k===OCULUS||k===MEDALLION;
      if(k===OCULUS||k===ARCHED_PANE)cladding(k===OCULUS?'#ad6246':'#874535',true);
      else rect(0,0,256,256,chalk);
      c.save(); c.beginPath();c.arc(128,round?128:81,round?85:65,Math.PI,round?3*Math.PI:2*Math.PI);
      if(!round){c.lineTo(193,232);c.lineTo(63,232);c.closePath();}
      c.strokeStyle=k===MEDALLION?'#b7b0a3':chalk;c.lineWidth=14;c.stroke();c.clip();
      if(k===MEDALLION){
        rect(0,0,256,256,'#fffefa');
        c.strokeStyle='#e0dbd1';c.lineWidth=7;c.stroke();
      } else glass(44,16,168,216,k===OCULUS?3:6,k===OCULUS?3:9,chalk);
      if(k===ARCHED_PANE){
        c.translate(63,16);c.scale(130/256,216/256);c.globalAlpha=.85;leadedPane(true);
      }
      c.restore();
    } else if(k===FLAG){
      for(let i=0;i<13;i++)rect(0,i*256/13,256,21,i%2?chalk:'#ad243a');
      rect(0,0,111,138,'#2f426d');
      for(let row=0;row<9;row++)for(let j=0;j<6-row%2;j++)
        rect(8+j*18+row%2*9,8+row*15,4,5,'#fff');
    } else if(k===BASEMENT) {
      cladding('#ae9b80',true);glass(72,26,112,204,2,1,chalk);
    } else {
      const rock=k===GRAVEL;
      rect(0,0,256,256,rock?'#8a827a':'#334b29');
      for(let i=0;i<2500;i++){
        c.fillStyle=rock?'hsl(36 9% '+(45+43*rand())+'%)':
          k===FLOWERS&&rand()<.54?'#c53138':'hsl('+(65+rand()*38)+' 36% '+(19+rand()*24)+'%)';
        c.beginPath();c.arc(rand()*256,rand()*256,2+rand()*4,0,Math.PI*2);c.fill();
      }
    }
  }

  function paintTile(k) {
    rect(0,0,256,256,'#fff');
    if (k>=64) landmarkTile(k);
    if (k>=8 && k<56) residential((k>>3)-1,k%8);
    if (k===SHINGLE) {
      rect(0,0,256,256,'#727272');
      for (let row=0;row<16;row++) {
        for(let x=(row%2)*-16;x<256;x+=32) {
          const y = row*16, l=70+Math.floor(rand()*22);
          rect(x,y,31,15,'hsl(0 0% '+l+'%)');
          rect(x,y,31,2,'#231b1a2d');
        }
      }
    } else if (k===METAL || k===BOARD) {
      rect(0,0,256,256,'#f6f6f6');
      for(let x=0;x<256;x+=16) {
        rect(x,0,2,256,'#37373c60'); rect(x+2,0,2,256,'#fff');
      }
    } else if (k===STONE || k===STUCCO) {
      rect(0,0,256,256,'#d8d6c9');
      if (k===STONE) for (let i=0;i<8;i++) {
        rect(0,i*32,256,2,'#84776677');
        for(let x=(i%2)*32;x<256;x+=64) rect(x,i*32,2,32,'#84776677');
      }
    } else if (k===TAR || k===FAN) {
      rect(0,0,256,256,k===TAR?'#f3f2ee':'#aaa9a3');
      if (k===FAN) {
        c.lineWidth=4;
        for(let r=110;r>0;r-=7) {
          c.beginPath(); c.arc(128,128,r,0,Math.PI*2);
          c.strokeStyle='#333632';c.stroke();
        }
        rect(12,125,232,6,'#30332d');rect(125,12,6,232,'#30332d');
      }
    } else if (k===LOUVER || k===LOADING || k===ATTIC) {
      rect(0,0,256,256,'#d3d1c7');
      const margin = k===ATTIC?35:9;
      const step = k===LOADING?9:16;
      for(let y=margin;y<256-margin;y+=step)
        gradient(margin,y,256-margin*2,step,k===LOADING?'#817e77':'#292921','#c4c2b8');
    } else if (k===SHOP || k===ENTRY || k===SCHOOL) {
      const high = k===SCHOOL;
      const frame='#b3b1a5';
      cladding('#945439',true);
      if (k===ENTRY) {
        glass(3,6,250,245,2,1,frame);
        rect(0,51,256,5,frame);rect(0,235,256,17,frame);
        for(let x of [114,138]) rect(x,129,4,34,'#eee8d6');
        rect(0,136,256,5,'#e0dbcd6b');
      } else {
        const y=high?45:8, h=high?130:220;
        glass(3,y,250,h,high?5:3,1,'#232b2b',high);
        rect(0,y+37,256,4,'#202321');
        rect(0,y+h+4,256,6,'#c7c3b7');
        if(!high) rect(0,y+136,256,6,'#ded7bc66');
      }
    } else if(k===ARCH || k===CHAPEL) {
      cladding('#9c5941',true);
      const arch = k===ARCH;
      const y=arch?85:124;
      const w=arch?60:83;
      c.save();
      c.beginPath(); c.arc(128,y,w,Math.PI,Math.PI*2);
      c.lineTo(128+w,arch?225:256);c.lineTo(128-w,arch?225:256);c.closePath();
      c.fillStyle='#2e3e4b';c.fill();c.clip();
      glass(128-w,y-w,w*2,235,6,7,'#dad8ca');
      if (!arch) {
        rect(43,y,170,150,'#583728');
        for(let x of [55,140]) for(let yy of [y+6,y+67]) {
          rect(x,yy,61,55,'#30190f');rect(x+3,yy+3,55,49,'#764b32');
        }
        rect(126,y,4,140,'#26140d');rect(117,195,22,6,'#d7b978');
      }
      c.restore(); c.lineWidth=7;c.strokeStyle='#eee8d9';
      c.beginPath(); c.moveTo(128-w,arch?225:256);c.arc(128,y,w,Math.PI,Math.PI*2);
      c.lineTo(128+w,arch?225:256);c.stroke();
    }
    if (k) {
      const image = c.getImageData(0,0,256,256);
      for(let i=0;i<image.data.length;i+=4) {
        const noise = (rand()-.5)*(k===SHINGLE?46:15);
        image.data[i]+=noise; image.data[i+1]+=noise; image.data[i+2]+=noise;
      }
      c.putImageData(image,0,0);
    }
  }
  for(let k=0;k<=lastTile;k++) {
    paintTile(k);
    const x=(k%8)*256, y=(k>>3)*256;
    atlas.drawImage(c.canvas,x+8,y+8,240,240);
    // Padding prevents neighboring tiles bleeding into lower mip levels.
    for(let i=0;i<2;i++) {
      atlas.drawImage(c.canvas,i*255,0,1,256,x+i*248,y+8,8,240);
      atlas.drawImage(c.canvas,0,i*255,256,1,x,y+i*248,256,8);
    }
  }
  return texture(atlas);
}

const colorCache = new Map();
const white = 0xffffff;
const trim = 0xe8e5d9;
const dark = 0x4a4744;
function linearRGB(hex) {
  let rgb = colorCache.get(hex);
  if(!rgb) {
    const c = new THREE.Color(hex);
    rgb = [Math.round(c.r*255),Math.round(c.g*255),Math.round(c.b*255)];
    colorCache.set(hex,rgb);
  }
  return rgb;
}

class Batch {
  constructor() {
    this.pos=[]; this.uv=[]; this.color=[]; this.index=[];
  }
  place(b) {
    this.x=b.x; this.z=b.z;
    this.c=Math.cos(b.angle); this.s=Math.sin(b.angle);
  }
  vertex(p,tint,light=1) {
    this.pos.push(this.x+p[0]*this.c+p[2]*this.s,p[1],this.z-p[0]*this.s+p[2]*this.c);
    this.color.push(tint[0]*light,tint[1]*light,tint[2]*light);
  }
  face(a,b,c,d,skin=0,col=white,light) {
    const n=this.pos.length/3;
    const tint=linearRGB(col);
    const x=((skin%8)*256+8)/2048, y=1-((skin>>3)*256+248)/atlasHeight, step=240/2048, v=240/atlasHeight;
    this.vertex(a,tint,light?.[0]);this.vertex(b,tint,light?.[1]);this.vertex(c,tint,light?.[2]);
    this.uv.push(x,y,x+step,y);
    this.index.push(n,n+1,n+2);
    if (d) {
      this.vertex(d,tint,light?.[3]);
      this.uv.push(x+step,y+v,x,y+v);
      this.index.push(n,n+2,n+3);
    } else this.uv.push(x+step*.5,y+v);
  }
  // Keep temporary faces at the end of the same draw, so a cached
  // building can shed its winter details without rebuilding the street.
  winterFace(...args) {
    if(!winter.value)return;
    const start=this.index.length;
    this.face(...args);
    this.seasonal??=[];
    this.seasonal.push(...this.index.splice(start));
  }
  // Box with its base at y. Most architectural details never expose the bottom.
  box(cx,y,cz,w,h,d,col=white,skin=0,top=0,bottom=false) {
    const x=cx-w*.5,X=cx+w*.5,z=cz-d*.5,Z=cz+d*.5,Y=y+h;
    const a=[x,y,Z],b=[X,y,Z],c=[X,y,z],e=[x,y,z];
    const A=[x,Y,Z],B=[X,Y,Z],C=[X,Y,z],E=[x,Y,z];
    this.face(a,b,B,A,skin,col);this.face(b,c,C,B,skin,col);
    this.face(c,e,E,C,skin,col);this.face(e,a,A,E,skin,col);
    this.face(A,B,C,E,top,col);
    if(bottom)this.face(e,c,b,a,0,col);
  }
  mesh(material,label,mobile=false) {
    if (!this.index.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.pos,3));
    // The atlas coordinates stay in [0,1]. Keep them unquantized until
    // the last custom shop has finished adjusting its window UVs.
    if(mobile){
      const uv=new Uint16Array(this.uv.length);
      for(let i=0;i<uv.length;i++)uv[i]=Math.round(this.uv[i]*65535);
      g.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));
    }else g.setAttribute('uv',new THREE.Float32BufferAttribute(this.uv,2));
    g.setAttribute('color',new THREE.Uint8BufferAttribute(this.color,3,true));
    g.setIndex(this.seasonal?this.index.concat(this.seasonal):this.index);
    g.computeVertexNormals();
    if(mobile){
      const src=g.attributes.normal.array,normal=new Int8Array(src.length);
      for(let i=0;i<src.length;i++)normal[i]=Math.round(src[i]*127);
      g.setAttribute('normal',new THREE.BufferAttribute(normal,3,true));
    }
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g,material);
    if(this.seasonal){
      const permanent=this.index.length;
      m.onBeforeRender=m.onBeforeShadow=()=>{
        g.drawRange.count=winter.value?g.index.count:permanent;
      };
    }
    m.name=label;
    m.receiveShadow=true; m.castShadow=true;
    return m;
  }
}

function outline(b) {
  const {w,d,p}=b;
  const rectangle = [[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]];
  if (!p || p.length<3) return rectangle;
  const co=Math.cos(b.angle),si=Math.sin(b.angle);
  const ring = p.map(([x,z])=>[(x-b.x)*co-(z-b.z)*si,(x-b.x)*si+(z-b.z)*co]);
  const n=ring.length;
  if(n>3 && Math.hypot(ring[0][0]-ring[n-1][0],ring[0][1]-ring[n-1][1])<.01)ring.pop();
  let area=0;
  for(let i=0;i<ring.length;i++){
    const a=ring[i], c=ring[(i+1)%ring.length];
    area+=a[0]*c[1]-a[1]*c[0];
  }
  if (ring.length===4 && Math.abs(area) > 1.998*w*d) return rectangle;
  if (area>0) ring.reverse();
  return ring;
}

function frontEdge(ring) {
  let front=0, best=-Infinity;
  for(let i=0;i<ring.length;i++) {
    const a=ring[i], b=ring[(i+1)%ring.length];
    const score=b[0]-a[0]-.75*Math.abs(b[1]-a[1])+.38*(b[1]+a[1]);
    if(score>best){ best=score;front=i; }
  }
  return front;
}

function frontFrame(b,a,c){
  const co=Math.cos(b.angle),si=Math.sin(b.angle);
  const x=(a[0]+c[0])*.5,z=(a[1]+c[1])*.5;
  return {
    x:b.x+x*co+z*si, z:b.z-x*si+z*co,
    angle:b.angle-Math.atan2(c[1]-a[1],c[0]-a[0])
  };
}

function offsetFrame(f,x,z,angle=0) {
  const c=Math.cos(f.angle),s=Math.sin(f.angle);
  return {x:f.x+x*c+z*s,z:f.z+z*c-x*s,angle:f.angle+angle};
}

function panel(m,x,y,z,w,h,skin,col=white) {
  m.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],skin,col);
}

function drum(m,x,y,z,r,R,h,col=white,sides=12,skin=0) {
  const point=(j,rad,Y)=>[x+rad*Math.sin(j*2*Math.PI/sides),Y,z+rad*Math.cos(j*2*Math.PI/sides)];
  for(let i=0;i<sides;i++) {
    const a=point(i,r,y),b=point(i+1,r,y),c=point(i+1,R,y+h),d=point(i,R,y+h);
    m.face(a,b,c,d,skin,col);
    m.face(d,c,[x,y+h,z],null,skin,col);
  }
}

function beam(m,a,b,w,col) {
  const axis=new THREE.Vector3().fromArray(b).sub(new THREE.Vector3().fromArray(a)).normalize();
  const right=new THREE.Vector3().crossVectors(axis,Math.abs(axis.y)>.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).normalize().multiplyScalar(w/2);
  const up=new THREE.Vector3().crossVectors(axis,right);
  const rim=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>new THREE.Vector3().fromArray(p).addScaledVector(right,x).addScaledVector(up,y).toArray());
  const A=rim(a),B=rim(b);
  for(let i=0;i<4;i++)m.face(A[i],A[(i+1)%4],B[(i+1)%4],B[i],0,col);
}

// Orthogonal footprints are partitioned into intersecting roof sections,
// preserving L-shaped wings and offsets instead of roofing the entire bounds.
function wings(ring) {
  const xs=[],zs=[];
  function line(lines,a){
    if(!lines.some(v=>Math.abs(v-a)<.45)) lines.push(a);
  }
  for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length];
    if(Math.min(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))>.55)return null;
    line(xs,a[0]); line(zs,a[1]);
  }
  xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);
  if(xs.length*zs.length>90)return null;
  const fill=[];
  for(let j=0;j<zs.length-1;j++){
    fill[j]=[];
    const z=(zs[j]+zs[j+1])*.5;
    for(let i=0;i<xs.length-1;i++){
      const x=(xs[i]+xs[i+1])*.5;
      let inside=false;
      for(let m=0;m<ring.length;m++){
        const a=ring[m],b=ring[(m+1)%ring.length];
        if((a[1]>z)!==(b[1]>z) && x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) inside=!inside;
      }
      fill[j][i]=inside;
    }
  }
  const out=[];
  for(;;){
    let largest=0,choice;
    for(let j=0;j<fill.length;j++)for(let i=0;i<fill[j].length;i++){
      if(!fill[j][i]) continue;
      let end=fill[j].length;
      for(let k=j;k<fill.length && fill[k][i];k++){
        let e=i;
        while(e<end && fill[k][e])e++;
        end=e;
        const area=(xs[e]-xs[i])*(zs[k+1]-zs[j]);
        if(area>largest){ largest=area;choice=[i,j,e,k+1]; }
      }
    }
    if(!choice)break;
    const [x,z,X,Z]=choice;
    for(let j=z;j<Z;j++) for(let i=x;i<X;i++)fill[j][i]=false;
    out.push([(xs[x]+xs[X])*.5,(zs[z]+zs[Z])*.5,xs[X]-xs[x],zs[Z]-zs[z]]);
  }
  return out.length?out:null;
}

function deck(m,ring,h,skin,col) {
  const shape=ring.map(([x,z])=>new THREE.Vector2(x,z));
  const point=i=>[ring[i][0],h,ring[i][1]];
  for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(shape,[])) {
    m.face(point(c),point(b),point(a),null,skin,col);
  }
}

function roof(m,cx,cz,w,d,h,rise,col,skin,gable,endSkin,forceLong=false) {
  const alongX = forceLong || w>=d;
  const a=(alongX?w:d)*.5+.28, b=(alongX?d:w)*.5+.28;
  const pt=(u,y,v)=>alongX?[cx+u,y,cz+v]:[cx-v,y,cz+u];
  const ridge = gable?a:Math.max(.14,a-b*.84);
  const left=pt(-ridge,h+rise,0),right=pt(ridge,h+rise,0);
  const A=pt(-a,h,b), B=pt(a,h,b), C=pt(a,h,-b), D=pt(-a,h,-b);
  m.face(A,B,right,left,skin,col); m.face(C,D,left,right,skin,col);
  m.face(B,C,right,null,gable?endSkin:skin,gable?white:col);
  m.face(D,A,left,null,gable?endSkin:skin,gable?white:col);
  const corners=[A,B,C,D];
  for(let i=0;i<4;i++){
    const p=corners[i],q=corners[(i+1)%4];
    m.face([p[0],p[1]-.17,p[2]],[q[0],q[1]-.17,q[2]],q,p,0,trim);
  }
  m.face(D,C,B,A,0,0xb6afa0);
}

const palette=[0x344653,0x7f4138,0x475e52,0x383b43,0x345772,0x795639];
const roofs=[0x635b55,0x55575c,0x5e5a53,0x534a47,0x43494e,0x6e645a];
const pick=(arr,rand)=>arr[Math.floor(rand()*arr.length)];
const clamp=THREE.MathUtils.clamp;

function makeSigns(buildings) {
  // Custom sites and downtown models already paint their own lettering.
  // Retain each legacy panel's color while packing only the labels in use.
  const named=buildings.filter(b=>b.name).map((b,i)=>({b,i}))
    .filter(({b})=>b.w>.2&&b.d>.2&&!siteFor(b)&&!buildDowntown(null,{b},'signs'));
  if(!named.length)return null;
  const cols=Math.max(1,Math.ceil(Math.sqrt(named.length/4)));
  const rows=Math.ceil(named.length/cols);
  const tw=Math.min(512,Math.floor(4096/cols)),th=Math.min(128,Math.floor(4096/rows));
  const ctx=canvas(tw*cols,th*rows);
  const batch=new Batch();
  const index=new Map();
  named.forEach(({b,i},slot)=>{
    const x=tw*(slot%cols),y=th*Math.floor(slot/cols);
    index.set(b,[x,y]);
    if(/peoples bank/i.test(b.name)&&b.x<200){
      ctx.save();
      ctx.fillStyle='#f3f2ea';ctx.fillRect(x,y,tw,th);
      ctx.translate(x,y);ctx.scale(tw/512,th/128);
      ctx.save();
      ctx.translate(74,56);ctx.scale(2.35,1);
      ctx.strokeStyle='#ad2537';ctx.lineWidth=5;ctx.lineCap='round';
      for(let i=0;i<2;i++){
        ctx.beginPath();ctx.moveTo(-17,-2);ctx.lineTo(-17,-23);
        ctx.arc(0,-23,17,Math.PI,2.5*Math.PI);ctx.stroke();ctx.rotate(Math.PI);
      }
      ctx.fillStyle='#ad2537';ctx.fillRect(-3,-24,6,48);ctx.restore();
      ctx.fillStyle='#173c79';ctx.font='bold 52px Arial';ctx.textBaseline='middle';ctx.textAlign='left';
      ctx.scale(1.82,1);ctx.fillText('Peoples',74,33,190);ctx.fillText('Bank',74,79,190);ctx.scale(1/1.82,1);
      ctx.fillStyle='#a42635';ctx.font='bold 16px Arial';ctx.fillText('MT. WASHINGTON',135,111);
      ctx.restore();return;
    }
    if(b.name==='First Baptist Church'){
      // Fixed title and changeable letter tracks, without dated service times.
      ctx.save();ctx.translate(x,y);ctx.scale(tw/512,th/128);
      ctx.fillStyle='#482b25';ctx.fillRect(0,0,512,128);
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#fff3d7';ctx.font='bold 25px Georgia';
      ctx.save();ctx.translate(256,0);ctx.scale(2.1,1);
      ctx.fillText('First Baptist',0,19);ctx.fillText('Church',0,42);ctx.restore();
      ctx.fillStyle='#e3d1aa';ctx.fillRect(12,56,488,64);
      ctx.fillStyle='#bba984';
      for(let row=72;row<120;row+=16)ctx.fillRect(12,row,488,1);
      ctx.fillStyle='#42352e';ctx.font='bold 13px Arial';ctx.fillText('SERVICES',256,65);
      ctx.restore();return;
    }
    if(/farmers.? market/i.test(b.name)){
      ctx.save();ctx.fillStyle='#b33727';ctx.fillRect(x,y,tw,th);
      ctx.fillStyle='#ffd96a';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 37px Arial';
      ctx.fillText('Mt. Washington',x+tw/2,y+th*.26,tw*.86);
      ctx.font='bold 60px Georgia';ctx.fillText('Farmer’s Market',x+tw/2,y+th*.67,tw*.9);
      ctx.restore();return;
    }
    if(/city hall/i.test(b.name)) {
      ctx.save();ctx.translate(x,y);ctx.scale(tw/512,th/128);
      ctx.fillStyle='#8d4630';ctx.fillRect(0,0,512,128);
      ctx.fillStyle='#fff6df';ctx.font='54px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
      Array.from('CITY HALL').forEach((letter,j)=>{
        ctx.save();ctx.translate(256,645);ctx.rotate((j-4)*.079);ctx.fillText(letter,0,-600);ctx.restore();
      });
      ctx.restore();return;
    }
    const museum=/lloyd|stansbury/i.test(b.name);
    const ink=museum?'#241e1b':'#fffae5';
    const panel=/state farm/i.test(b.name)?'#c4343a':museum?'#e5e1d4':/peoples bank/i.test(b.name)?'#254669':/wesbanco/i.test(b.name)?'#18464b':b.type==='church'?'#34302b':
      b.type==='school'?'#24395a':'#'+palette[i%palette.length].toString(16);
    ctx.fillStyle=panel;ctx.fillRect(x,y,tw,th);
    ctx.fillStyle=ink;ctx.strokeStyle=ink;ctx.lineWidth=2;
    ctx.strokeRect(x+10,y+9,tw-20,th-18);
    ctx.textAlign='center';ctx.textBaseline='middle';
    const words=b.name.toUpperCase().split(/\s+/);
    const multi=b.name.length>15 && words.length>1;
    const size=Math.floor(th*(multi?.36:.57));
    ctx.font='bold '+size+'px '+(museum || b.type==='church'?'Georgia,serif':'Arial,sans-serif');
    const line=(s,f)=>ctx.fillText(s,x+tw*.5,y+th*f,tw*.88);
    if(multi) {
      let split=1;
      while(split<words.length-1 && words.slice(0,split).join(' ').length < b.name.length*.43)split++;
      line(words.slice(0,split).join(' '),.33);
      line(words.slice(split).join(' '),.7);
    } else line(b.name.toUpperCase(),.53);
  });
  return {
    batch,
    has:b=>index.has(b),
    material:new THREE.MeshLambertMaterial({map:texture(ctx)}),
    put(b,frame,x,y,z,w,h) {
      if(!index.has(b))return;
      const [u,v]=index.get(b);
      batch.place(frame);
      batch.face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
      const a=(u+4)/ctx.canvas.width, c=(u+tw-4)/ctx.canvas.width;
      const d=1-(v+4)/ctx.canvas.height, e=1-(v+th-4)/ctx.canvas.height;
      batch.uv.splice(-8,8,a,e,c,e,c,d,a,d);
    }
  };
}

function design(b,index) {
  const rand=randomSource(Math.imul(Math.round(b.x*100),15485863)^Math.round(b.z*100));
  const baptist=Math.abs(b.x-23)<12 && Math.abs(b.z-16)<12 && b.w*b.d>2000;
  const city=/city hall/i.test(b.name) || Math.abs(b.x-192)<5 && Math.abs(b.z-20)<5;
  if(city&&b.w<b.d)b={...b,w:b.d,d:b.w,angle:b.angle-Math.PI/2};
  const bank=/bank|wesbanco/i.test(b.name);
  const peoples=bank&&Math.hypot(b.x-130,b.z-156)<9;
  const canopy=b.type==='roof'||/farmers.? market/i.test(b.name);
  const historicName=String(b.name||'');
  const library=/library/i.test(historicName);
  const ring=outline(b);
  let front=frontEdge(ring);
  if(baptist) {
    let best=Infinity;
    for(let i=0;i<ring.length;i++){
      const f=frontFrame(b,ring[i],ring[(i+1)%ring.length]);
      const d=(f.x+20)**2+(f.z-35)**2;
      if(d<best){front=i;best=d;}
    }
  } else if(library && ring.length>4) {
    // The library entrance is recessed between two cross-gabled wings.
    let best=-Infinity;
    for(let i=0;i<ring.length;i++) {
      const a=ring[i],c=ring[(i+1)%ring.length];
      const score=(a[1]+c[1])*.5-Math.abs(a[0]+c[0])*.5;
      if(c[0]-a[0]>5&&score>best){best=score;front=i;}
    }
  }
  const a=ring[front],c=ring[(front+1)%ring.length];
  const frame=city?offsetFrame(b,.9,11):frontFrame(b,a,c),width=Math.hypot(c[0]-a[0],c[1]-a[1]);
  if(baptist) {
    // The survey line at the road end of the sanctuary includes most of
    // the portico. Recess the wall, preserving the annex and rear corners.
    const nx=(a[1]-c[1])/width, nz=(c[0]-a[0])/width;
    for(const p of [a,c]){p[0]-=nx*4;p[1]-=nz*4;}
  }
  const lloyd=/lloyd house/i.test(b.name),stansbury=/stansbury/i.test(b.name);
  const historic=lloyd||stansbury;
  const church=b.type==='church'||baptist,school=b.type==='school';
  const shed=b.type==='shed' || (b.type==='house' && b.w*b.d<50 && !b.name);
  const house=(b.type==='house' && !shed && !city && !church)||historic;
  const ranch=house&&!historic?ranchStyle(b,index,rand):null;
  const industry=b.type==='industrial';
  const civic=b.type==='civic'||city;
  const mass=b.w*b.d;
  const height=Number(b.height)||0;
  const floors=historic?2:ranch?1:house?((height?height>5.65:rand()<.32)?2:1):
    (school||civic) && height>6.8?2:1;
  const base=house?.32:shed?.12:.17;
  const wall=ranch?ranch.wall:city?4.14:canopy?4.8:baptist?11.1:historic?7:house?(floors===2?clamp(height*.75||5.7,5.4,6.7):clamp(height*.66||3.1,2.87,3.55)):
    shed?clamp(height*.78||2.65,2.25,3.4):library?6.8:church?clamp(height*.75||6.8,5.6,10.5):
    school||civic?clamp(height||6,5.15,12):industry?clamp(height||6.8,5.1,14):
    clamp(height||(mass>1800?7.8:5.25),mass>1800?6.8:4.65,11);
  const skin=ranch?ranch.skin:historic?16:bank?24:church?8:house?(1+Math.floor(rand()*6))*8:shed?BOARD:
    industry?METAL:school||library?8:civic?STUCCO:pick([8,24,STUCCO,STUCCO,STONE],rand);
  const accent=library?trim:pick(palette,rand);
  const roofColor=lloyd?0x42695b:stansbury?0x963b39:b.roofColor??pick(roofs,rand);
  const gable=ranch?ranch.gable:historic||church||shed||library||rand()<.56;
  const sections=!baptist && (house||church||shed)?wings(ring):null;
  const rise=ranch?ranch.rise:historic?2.1:church?3.7:shed?.91:clamp((height||5.45)-wall,1.28,3.8);
  const entrance=lloyd||library?3:bank?2*Math.floor(width/8)+1:stansbury||baptist?5:Math.max(1,Math.round(width/(house?3.5:4)));
  const door=Math.floor((entrance-1)*.5);
  const doorX=width*((door+.5)/entrance-.5);
  return {b,rand,ring,front,frame,width,lloyd,stansbury,historic,library,church,school,shed,house,industry,civic,mass,canopy,baptist,city,
    floors,base,wall,skin,accent,roofColor,gable,sections,rise,entrance,door,doorX,bank,peoples,ranch,snapp:snappModel(b)};
}

function marketPavilion(m,b) {
  const half=b.w/2, end=b.d/2, post=half-.9;
  const green=0x3c7167, wood=0x8b6041, iron=0x282622;
  m.place(b);
  // A cut-in at the north end leaves room beside the parking lot.
  m.box(0,-.06,6.5,b.w,.17,b.d-13,0x97978e);
  m.box(1.625,-.06,-end+6.5,b.w-3.25,.17,13,0x97978e);
  m.box(0,4.57,6.5,b.w,.36,b.d-13,green);
  m.box(1.625,4.57,-end+6.5,b.w-3.25,.36,13,green);
  const corners=[
    [-half-.25,4.92,end+.25],[half+.25,4.92,end+.25],
    [half+.25,4.92,-end-.25],[-half+3,4.92,-end-.25],
    [-half+3,4.92,13-end],[-half-.25,4.92,13-end]
  ];
  const S=[0,7.59,end-7],N=[1.625,7.59,5.5-end],M=[0,7.59,15.5-end];
  const [A,B,C,D,E,F]=corners;
  m.face(A,B,S,null,METAL,green);
  m.face(B,C,N,S,METAL,green);
  m.face(C,D,N,null,METAL,green);
  m.face(D,E,M,N,METAL,green);
  m.face(E,F,M,null,METAL,green);
  m.face(F,A,S,M,METAL,green);
  m.face(N,M,S,null,METAL,green);
  for(const p of [A,B,C,D,E,F])p[1]=4.54;
  m.face(B,A,S,null,CEDAR);
  m.face(C,B,S,N,CEDAR);
  m.face(D,C,N,null,CEDAR);
  m.face(E,D,N,M,CEDAR);
  m.face(F,E,M,null,CEDAR);
  m.face(A,F,M,S,CEDAR);
  for(const z of [1.7,10.4]) {
    m.box(0,6.75,z,2.8,1.85,2.8,0xe5e1d3);
    m.box(0,7.38,z,2.92,1.0,2.92,white,LOUVER);
    roof(m,0,z,3.6,3.6,8.65,.98,green,METAL,false,BOARD);
    roof(m,0,z,1.12,1.12,9.58,.57,green,METAL,false,BOARD);
    drum(m,0,10.04,z,.072,.037,.64,iron,6);
    beam(m,[-.46,10.63,z],[.46,10.63,z],.05,iron);
  }
  function column(x,z) {
    m.box(x,.09,z,.6,4.49,.6,white,24);
    for(const y of [1.15,3.31]){
      m.box(x,y,z,.633,.32,.633,0xe2d9c3);
      m.box(x,y-.055,z,.687,.08,.687,0x834638);
      m.box(x,y+.295,z,.687,.08,.687,0x834638);
    }
  }
  for(let j=0;j<7;j++){
    const z=(b.d-2.4)*(j/6-.5),west=z< -10?-post+3.25:-post;
    column(west,z);column(post,z);
    m.box((west+post)/2,4.3,z,post-west+.65,.29,.27,wood,0,0,true);
    if(!j||j===6)continue;
    for(const x of [west,post]) {
      beam(m,[x,4.45,z],[(west+post)/2,6.32,z],.19,wood);
      const lampX=x*.51;
      m.box(lampX,3.98,z,.036,1.34,.036,iron);
      drum(m,lampX,3.93,z,.28,.09,.24,iron,8);
      drum(m,lampX,3.86,z,.08,.18,.085,0xffe4ac,8);
    }
    m.box(0,4.12,z,.1,1.82,.1,iron);
    for(let k=0;k<3;k++){
      const a=k*Math.PI/3;
      beam(m,[-1.13*Math.sin(a),4.19,z-1.13*Math.cos(a)],[1.13*Math.sin(a),4.19,z+1.13*Math.cos(a)],.109,iron);
    }
  }
  for(const x of [-post/2,0,post/2])column(x,end-1.2);
  column(1.625,1.2-end);
}

function shelter(m,o) {
  const {b,wall}=o;
  if(/market/i.test(b.name))return marketPavilion(m,b);
  const color=0x355684;
  const w=Math.max(b.w,b.d),d=Math.min(b.w,b.d);
  m.place({x:b.x,z:b.z,angle:b.angle+(b.w<b.d?Math.PI*.5:0)});
  m.box(0,-.01,0,w,.14,d,0xb9b5ab);
  m.box(0,wall-.48,0,w,.48,d,color,0,0,true);
  const spans=Math.max(1,Math.round(w/9));
  for(let i=0;i<=spans;i++){
    const x=(w-2.4)*(i/spans-.5);
    for(let side of [-1,1]){
      const z=(d/2-.9)*side;
      m.box(x,0,z,.38,wall,.38,trim);
      m.box(x,0,z,.64,.94,.64,0xafa498,STONE);
    }
    m.box(x,wall-.64,0,.24,.2,d-.48,dark);
    if(i<spans) {
      const mid=x+(w-2.4)*.5/spans;
      m.box(mid,.12,0,1.56,1.75,.81,trim);
      m.box(mid,1.58,0,1.59,.4,.84,color);
      for(let sign of [-1,1]) m.box(mid,1.04,sign*.41,.75,.39,.05,dark);
    }
  }

}

// Main office at 201 N Bardstown. The front is a low, curved glazed drum.
// The tall glazing is a separate wing behind the street-facing volume.
function peoplesBank(m,o) {
  const {frame}=o;
  const {glass,sign}=peoplesEntry;
  const rim=0x242c39,stone=0xe1dfd6;
  m.place(frame);
  m.box(0,-.03,-6.6,25.6,4.93,13.2,white,CONCRETE,TAR);
  m.box(0,4.86,-6.6,25.79,.19,13.34,stone);
  m.box(.25,.035,1.39,19.3,.06,3.72,white,0,GRAVEL);
  m.box(0,.041,3.55,4.81,.071,2.53,0xbab5aa);
  for(let i=0;i<glass.length-1;i++){
    const [x,z]=glass[i],[X,Z]=glass[i+1];
    const strip=(lo,hi,id,col)=>m.face([x,lo,z],[X,lo,Z],[X,hi,Z],[x,hi,z],id,col);
    strip(.04,.2,0,rim);
    strip(.20,4.61,i===3?BANK_DOOR:BANK_GLASS,i%3?white:0xe2edf5);
    strip(4.61,5.03,0,rim);
    strip(5.03,5.11,0,0x3e464c);
    m.face([x,5.11,z],[X,5.11,Z],[0,5.11,-1.4],null,TAR,white);
  }
  for(let s of [-1,1]){
    // The stone border and short landscape lights run along both wings.
    m.box(s*8.85,.095,.48,7.68,.05,.86,0x8e4937,0,GRAVEL);
    m.box(s*8.85,.015,1.59,7.56,.086,1.32,0xe7dcce,0,GRAVEL);
    for(let j=0;j<6;j++)m.box(s*(5.36+j*1.24),.03,.012,.024,4.82,.029,0x999284);
  }
  // Glazed mezzanine, masonry piers, west-facing entrance, and service bay.
  m.box(-.25,.05,-19.62,30.8,8.83,12.86,0xf5f5f5,CONCRETE,TAR);
  for(let i=0;i<30;i++) {
    panel(m,(i-14.5)*1.02-.25,4.97,-13.16,1.02,3.57,BANK_GLASS,0xc9ddf0);
  }
  m.box(13.33,4.91,-13.11,.72,3.98,.4,white,CONCRETE);
  m.box(13.33,8.87,-13.11,.81,.18,.47,stone);
  m.box(-.25,8.54,-13.15,30.82,.43,.37,rim);
  m.box(-2,.02,-27.9,30.1,5.36,6.1,white,CONCRETE,TAR);
  m.box(-15.94,.01,-19.5,8.8,4.82,13.1,white,CONCRETE,TAR);
  m.place(offsetFrame(frame,12.8,0,Math.PI/2));
  panel(m,5.65,.08,.04,5.48,4.72,BANK_GLASS);
  m.box(10.68,.01,1.72,6.81,5.08,3.46,white,CONCRETE,TAR);
  m.box(10.68,4.98,1.72,7,.2,3.69,stone);
  m.box(7.28,1.39,2.07,.14,2.16,1.05,0xb6b7b3);
  for(let j=0;j<7;j++) {
    const x=15.03+1.68*j;
    panel(m,x,.08,2.39,1.68,3.94,BANK_GLASS);
    panel(m,x,4.02,2.39,1.68,4.54,BANK_GLASS,0xc9dbec);
  }
  m.box(20.05,8.56,2.35,11.87,.34,.37,rim);
  m.box(2.05,2.98,.11,3.35,1.76,.18,0x80807d);
  // West Street parking elevation: tall bay of smoked glass between the
  // two stair towers. The low service room sits in front of the upper bay.
  m.place(offsetFrame(frame,-20.34,0,-Math.PI/2));
  m.box(-22.41,4.82,-2.42,7.18,4.01,4.84,white,CONCRETE,TAR);
  m.box(-15.94,4.82,-2.44,5.78,3.98,4.88,rim);
  m.place(offsetFrame(frame,-17.69,-13.01));
  for(let j=-1;j<=1;j++)panel(m,j*1.69,4.89,.02,1.687,3.75,BANK_GLASS);
  m.place(offsetFrame(frame,-20.34,0,-Math.PI/2));
  m.box(-14.81,.05,.01,3.64,8.76,.11,white,CONCRETE,TAR);
  for(let i=0;i<6;i++){
    const x=-25.16+i*1.66;
    panel(m,x,.09,.089,1.66,4.21,i===2?BANK_DOOR:BANK_GLASS);
    panel(m,x,4.32,.089,1.66,4.36,BANK_GLASS,0xf3f1e7);
    m.box(x-.825,.09,.103,.048,8.65,.059,rim);
  }
  for(const y of [2.42,4.29,6.25,8.66])m.box(-21.01,y,.096,10.04,.075,.066,rim);
  m.box(-21.04,8.73,0,10.23,.138,.23,rim);
  m.box(-21.85,2.98,.53,4.71,.136,1.05,rim,0,0,true);
  // Narrow entrance return and sign on the buff wall facing the parking lot.
  m.place(offsetFrame(frame,-12.8,0,-Math.PI/2));
  for(const x of [-12.91,-10.33,-7.75,-5.17,-2.59])m.box(x,.07,.02,.036,4.79,.04,0x9d9082);
  m.box(-4.12,3.54,.094,2.49,.96,.19,0x85807c);
  // Roadside directory with an actual circular opening through its base.
  m.place(offsetFrame(frame,...sign));
  const circle=(j,r,z)=>[Math.cos(j*Math.PI/16)*r,1.46+Math.sin(j*Math.PI/16)*r,z];
  const edge=(j,z)=>circle(j,1.38/Math.max(Math.abs(Math.cos(j*Math.PI/16)),Math.abs(Math.sin(j*Math.PI/16))),z);
  for(let j=0;j<32;j++){
    const A=circle(j,.72,.18),B=circle(j+1,.72,.18),C=circle(j+1,.72,-.18),D=circle(j,.72,-.18);
    m.face(A,edge(j,.18),edge(j+1,.18),B,0,stone);
    m.face(D,C,edge(j+1,-.18),edge(j,-.18),0,stone);
    m.face(A,B,C,D,0,0x928d87);
    m.face(edge(j,.18),edge(j,-.18),edge(j+1,-.18),edge(j+1,.18),0,stone);
  }
  m.box(0,2.84,0,2.76,1.17,.37,0x2e3940);
  m.box(0,4.01,0,2.79,1.74,.4,0xd2d4d4);
  panel(m,0,2.89,.19,2.68,1.07,FLAG);
  m.face([1.34,2.89,-.19],[-1.34,2.89,-.19],[-1.34,3.96,-.19],[1.34,3.96,-.19],FLAG);
}

function peoplesDetails(m,{frame}) {
  const {glass,urns,jockey}=peoplesEntry;
  m.place(frame);
  m.box(0,.112,3.61,1.76,.014,.81,0x272729);
  for(const s of [-1,1])m.box(s*.125,1.37,2.942,.036,.46,.072,0xaa8653);
  for(const [x,z] of urns){
    drum(m,x,.11,z,.211,.081,.18,trim,8);
    drum(m,x,.29,z,.081,.25,.423,white,8);
    drum(m,x,.713,z,.261,.263,.046,trim,8);
    drum(m,x,.759,z,.233,.138,.18,0xffcf96,8,FLOWERS);
  }
  for(const x of [-12.35,-8.04,7.42,11.77]){
    drum(m,x,.096,1.89,.032,.032,.315,0x262426,6);
    m.box(x,.41,1.89,.253,.127,.171,0x343235);
    m.box(x,.463,1.805,.197,.069,.046,0xb1a890);
  }
  for(const x of [5.95,6.72,7.39,8.37,9.69,10.27,11.48,12.32])
    drum(m,x,.145,.51,.34,.176,.23+.097*Math.sin(8*x),white,7,LEAVES);

  // Blue and white jockey on a small green plinth in the stone bed.
  const [u,v]=jockey,blue=0x215dc6,boot=0x302527,paint=0xe2b082;
  const {rod,round}=sculpture(m,u,v,.29);
  m.box(u,.094,v,.389,.057,.328,0x638033);
  for(const s of [-1,1]){
    round(s*.103,.18,.036,.055,.039,.096,boot,6,3);
    rod([s*.103,.18,0],[s*.079,.44,0],.04,.052,boot);
    rod([s*.079,.44,0],[s*.057,.747,0],.061,.079,trim);
  }
  rod([0,.718,0],[0,.978,0],.122,.15,blue,8);
  rod([-.109,.958,0],[-.229,.816,0],.057,.045,blue);
  rod([-.229,.816,0],[-.129,.735,.059],.044,.035,blue);
  rod([.111,.958,0],[.289,.929,.025],.055,.042,blue);
  rod([.289,.929,.025],[.454,1.017,.054],.042,.034,blue);
  round(.455,1.023,.054,.047,.047,.047,paint,6,3);
  round(0,1.061,0,.084,.115,.091,paint,7,4);
  round(0,1.132,0,.1,.084,.101,blue,7,4);
  round(0,1.119,.092,.094,.014,.082,white,6,3);

  // The hours decal sits flush against the angled pane beside the doors.
  const [x,z]=glass[4],[X,Z]=glass[5];
  m.place(offsetFrame(frame,(x+X)/2,(z+Z)/2,Math.atan2(z-Z,X-x)));
  m.sign(0,1.72,.014,.66,.12,{text:'HOURS'});
  for(const [y,w] of [[1.58,.92],[1.47,.59],[1.18,1.04],[1.05,.89],[.94,.75],[.83,.66]])
    panel(m,0,y,.016,w,.029,0,trim);
}

function gableFace(m,x,y,z,w,rise,depth,id=0,color=trim) {
  const a=[x-w/2,y,z],b=[x+w/2,y,z],c=[x,y+rise,z];
  const A=[x-w/2,y,z-depth],B=[x+w/2,y,z-depth],C=[x,y+rise,z-depth];
  m.face(a,b,c,null,id,color);
  m.face(a,c,C,A,SHINGLE,0x95959a);m.face(c,b,B,C,SHINGLE,0x95959a);
  beam(m,a,c,.28,trim);beam(m,c,b,.28,trim);
  m.box(x,y-.22,z-.02,w+.2,.32,.4,trim,0,0,true);
  m.box(x,y-.28,z-depth*.5,w,.28,depth,color,0,0,true);
}

function firstBaptist(m,o) {
  const frame=offsetFrame(o.frame,0,-4),wall=o.wall;
  m.place(frame);
  const front=5.14, step=.188, landing=step*12;
  // Red brick stairs, iron rails and three pairs of panelled sanctuary doors.
  m.box(0,.01,2.56,18.65,landing,5.14,white,SALMON,0);
  for(let i=0;i<12;i++) {
    const y=(12-i)*step;
    m.box(0,0,front+(i+.5)*.29,18.35,y,.296,0xb4654c);
    m.box(0,y-.047,front+(i+1)*.29,18.38,.05,.08,0xcf8361);
  }
  for(const x of [-9,-2.82,2.82,9]) {
    for(const i of [0,5.5,11]){
      m.box(x,(11.85-i)*step,5.29+i*.29,.063,1.0,.063,0x3a3531);
    }
    beam(m,[x,landing+.98,5.29],[x,step+.98,8.48],.075,0x3a3531);
  }
  for(const x of [-8.26,-2.79,2.79,8.26]){
    m.box(x,landing,4.52,1.13,.27,1.13,white);
    drum(m,x,landing+.24,4.52,.55,.48,.23,white,16);
    drum(m,x,landing+.47,4.52,.45,.36,7.65,trim,16);
    drum(m,x,landing+8.12,4.52,.41,.55,.22,white,16);
    m.box(x,landing+8.31,4.52,1.13,.4,1.13,white);
  }
  for(const x of [-5.5,0,5.5]){
    const h=x?3.37:4.11;
    panel(m,x,landing,.082,2.76,h,WHITE_DOOR);
    for(const sign of [-1,1])m.box(x+sign*1.42,landing,.168,.22,h,.26,trim);
    m.box(x,landing+h-.03,.16,3.36,.29,.51,white,0,0,true);
    m.box(x,landing+h+.28,.15,3.64,.1,.53,trim,0,0,true);
  }
  // Split scroll pediment over the central doors.
  for(const s of [-1,1]){
    beam(m,[s*1.65,6.71,.24],[s*.72,7.64,.24],.22,white);
    for(let i=0;i<12;i++){
      const a=j=>[s*(.63+Math.cos(j*.41)*.34),7.32+Math.sin(j*.41)*.34,.24];
      beam(m,a(i),a(i+1),.17,white);
    }
  }
  drum(m,0,6.69,.32,.17,.14,.72,white,8);
  drum(m,0,7.39,.32,.27,.01,.4,trim,8);
  gableFace(m,0,11.13,5.19,18.62,5.01,5.42,0,white);
  panel(m,0,11.32,5.212,3.27,3.27,MEDALLION);
  m.box(0,11.6,5.255,6.16,.12,.13,trim);
  // The tower has a brick oculus stage, a white octagonal lantern and a
  // slender weathered metal spire. Its axis follows the sanctuary ridge.
  m.box(0,wall,-10.08,6.97,10.84,6.96,white,SALMON);
  for(let i=0;i<4;i++){
    m.place(offsetFrame(frame,0,-10.08,i*Math.PI/2));
    panel(m,0,18.61,3.49,2.25,2.25,OCULUS);
  }
  m.place(frame);
  m.box(0,21.65,-10.08,7.47,.29,7.47,0xc4c2bb);
  m.box(0,21.94,-10.08,7.72,.15,7.72,0x66605c);
  const level=(y,r,R,h,col)=>drum(m,0,y,-10.08,r,R,h,col,8);
  level(22.09,2.18,2.18,1.47,trim);
  level(23.56,2.27,2.27,.17,white);
  level(23.73,2.06,2.06,3.56,white);
  for(let i=0;i<8;i++){
    m.place(offsetFrame(frame,0,-10.08,(i+.5)*Math.PI/4));
    panel(m,0,23.72,1.913,1.57,3.56,BELFRY);
  }
  m.place(frame);
  level(27.29,2.21,2.21,.37,trim);
  level(27.66,2.35,1.52,.89,0x788485);
  level(28.55,1.53,1.53,.86,white);
  level(29.41,1.66,1.31,.74,0x828e8e);
  level(30.15,1.31,.045,12.63,0x718586);
  for(let j=1;j<=8;j++){
    const r=1.34-.143*j;
    level(30.15+j*1.4,r,r,.075,0x535e61);
  }
  level(42.78,.12,.02,.55,0xb29b69);
  // The school wing is stepped back from the sanctuary.
  const wing=offsetFrame(o.frame,32.57,-6.55,-.054);
  m.place(wing);
  gableFace(m,0,wall+.03,.32,16.4,3.97,18.2,24,white);
  m.box(0,0,.025,16.17,1.39,.17,white,STONE);
  m.box(0,1.28,.12,16.23,.15,.26,trim);
  for(const x of [-7.15,0,7.15]){
    for(let j=0;j<3;j++)m.box(x,1.43+j*3.07,.15,.79,3.07,.29,white,24);
    m.box(x,10.64,.15,.91,.22,.39,trim);
  }
  for(const s of [-1,1]){
    const x=s*3.34;
    for(const u of [2.1,5.14])panel(m,s*u,.09,.14,2.59,1.12,BASEMENT);
    panel(m,x,2.28,.16,2.11,2.47,LEADED_PANE);
    panel(m,x,6.26,.13,3.92,3.25,ARCHED_PANE);
    m.box(x,2.13,.16,2.4,.17,.38,trim);
    m.box(x,6.43,.16,2.67,.17,.36,trim);
  }
  for(let j=-1;j<=1;j++)panel(m,j*.85,11.82,.36,.84,.89,LEADED_PANE);
  m.box(0,11.73,.38,2.71,.1,.16,trim);
  const annex=offsetFrame(o.frame,46.9,-14.7);
  m.place(annex);
  porch(m,0,7.1,3.73,4.17,2,trim,true,.49);
  panel(m,0,.26,.19,3.78,3.2,ENTRY);

  // Keep the brick monument with its sign face beyond the near-detail range.
  m.place(o.frame);
  const {x,y,z,w,h}=marker(o);
  m.box(x,0,z-.26,4.22,y,.68,white,24);
  m.box(x,y-.04,z-.13,w+.08,h+.08,.22,0x482b25,0,0,true);
  for(const s of [-1,1]){
    const u=x+s*2.18;
    m.box(u,0,z-.22,.61,2.38,.78,white,24);
    m.box(u,2.38,z-.22,.69,.12,.83,0xb6a788);
    drum(m,u,2.5,z-.22,.16,.26,.22,0xab9b7d,8);
    drum(m,u,2.72,z-.22,.26,.07,.27,0xb6a788,8);
  }
}

function cityHall(m,o) {
  const {b,ring,wall}=o;
  m.place(b);
  for(let i=0;i<ring.length;i++) {
    const a=ring[i],c=ring[(i+1)%ring.length];
    const len=Math.hypot(c[0]-a[0],c[1]-a[1]);
    const edge=frontFrame(b,a,c);
    m.place(edge);
    const n=Math.max(1,Math.round(len/4.36));
    const entrance=a[0]>6&&c[0]>6&&a[1]>9&&c[1]>9;
    for(let j=0;j<n;j++) {
      const x=(j-(n-1)/2)*len/n;
      panel(m,x,0,0,len/n,wall,24);
      if(len/n>2.75) {
        if(entrance&&j===1)
          panel(m,x,.09,.06,2.51,2.9,ENTRY);
        else panel(m,x,1.02,.033,Math.min(2.51,len/n*.7),2.04,BLACK_GLASS);
      }
    }
    if(!entrance)m.box(0,.91,.026,len,.13,.078,0xe5dfca);
    m.box(0,3.13,.026,len,.12,.078,0xe5dfca);
    m.box(0,wall-.21,.068,len+.03,.21,.22,trim);
    if(len>5)for(const s of [-1,1]) {
      for(let j=0;j<8;j++)m.box((len/2-.14)*s,.1+.461*j,.037,j%2?.54:.28,.36,.093,0xe9decc);
    }
  }
  m.place(b);
  const zinc=0x869e98;
  deck(m,ring,wall,METAL,zinc);
  roof(m,0,-.85,32.2,18.51,wall+.09,3.87,zinc,METAL,false,24);
  roof(m,.9,0,11.29,22.14,wall+.14,3.91,zinc,METAL,true,24);
  // Cross gable, contrasting bronze trim, and small civic medallion.
  m.place(o.frame);
  const a=[-5.84,4.17,.29],c=[0,8.21,.29],d=[5.84,4.17,.29];
  beam(m,a,c,.32,0x668079);beam(m,c,d,.32,0x668079);
  for(let i=0;i<20;i++) {
    const pt=(j,r,z)=>[Math.cos(j*Math.PI/10)*r,6.29+Math.sin(j*Math.PI/10)*r,z];
    m.face(pt(i,.81,.386),pt(i+1,.81,.386),[0,6.29,.386],null,0,0xeee8cf);
    m.face(pt(i,.61,.4),pt(i+1,.61,.4),[0,6.29,.4],null,0,i<10?0x54748b:0x60805a);
  }
  m.face([-.45,6.22,.41],[.47,6.22,.41],[.1,6.64,.41],null,0,0xffdb83);
  m.box(0,4.38,.345,6.08,1.05,.06,0x8d4630);
  m.place(b);
  m.box(11.46,2.95,10.55,9.1,.27,2.7,0x687e76,0,METAL,true);
  m.box(15.61,0,11.34,.29,3.12,.29,0x2e4540);
  m.box(-19.54,2.56,-1.88,7.3,.25,16.11,0x365b50,METAL,METAL,true);
  for(const z of [-9.56,-2.1,5.73])m.box(-22.82,0,z,.14,2.69,.14,trim);
}

function shell(m,o) {
  if(o.snapp)return o.snapp(m,o.b,roof);
  if(isDoverShed(o.b))return doverShed(m,o.b);
  if(o.city)return cityHall(m,o);
  if(o.peoples)return peoplesBank(m,o);
  if(o.canopy)return shelter(m,o);
  const {b,rand,ring,front,lloyd,historic,library,church,school,shed,house,industry,civic,
    floors,base,wall,skin,accent,roofColor,gable,sections,rise,entrance,door}=o;
  m.place(b);
  const window=lloyd?2:historic?1:pick([1,1,2,3,7],rand);
  const addGarage=house&&!historic&&!o.ranch?.local&&entrance>=4&&rand()<.52;
  for(let i=0;i<ring.length;i++) {
    const a=ring[i],c=ring[(i+1)%ring.length],main=i===front;
    const dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz);
    if(len<.02)continue;
    function bay(left,right,y,h,tile,col=white) {
      const x=a[0]+dx*left,z=a[1]+dz*left,X=a[0]+dx*right,Z=a[1]+dz*right;
      m.face([x,y,z],[X,y,Z],[X,h,Z],[x,h,z],tile,col);
    }
    bay(0,1,-.06,base,0,house?0x7b7063:0xa49f96);
    const n=main?entrance:Math.max(1,Math.round(len/(house?3.8:industry?6:4.1)));
    const blank=len<1.85;
    if(o.bank) {
      const sill=.88,head=wall-(o.peoples?2.22:1.02);
      for(let j=0;j<n;j++){
        const left=j/n,right=(j+1)/n;
        const gap=.185/n;
        if(blank || len/n<1.9)bay(left,right,base,wall-.4,skin);
        else if(main&&j===door) {
          bay(left,right,base,head,ENTRY);
          bay(left,right,head,wall-.4,skin);
        } else {
          bay(left,right,base,sill,STONE);
          bay(left,left+gap,sill,head,skin);
          bay(right-gap,right,sill,head,skin);
          bay(left+gap,right-gap,sill,head,SHOP);
          bay(left,right,head,wall-.4,skin);
        }
      }
      bay(0,1,wall-.4,wall-.30,0,0x827c6c);
      bay(0,1,wall-.30,wall,0,0xe9dfce);
    } else if(house) {
      for(let j=0;j<n;j++) for(let f=0;f<floors;f++){
        let id=blank?0:main?window:rand()<.28?0:pick([1,2,2,7],rand);
        if(o.ranch && main) {
          // One picture window beside the entry, with smaller sash windows
          // along the bedroom wing. The Woodpointe rows have multiple entries.
          id=j===door+1?3:window===3?2:window;
          if(o.ranch.wood && (j===1 || j===n-2))id=4;
          if(o.ranch.drive!==undefined && ring.length===4 && Math.abs(len*((j+.5)/n-.5)-o.ranch.drive)<1.65)id=6;
        }
        if(main&&j===door&&(!f||lloyd))id=historic?4:5;
        if(main&&j===n-1&&!f&&addGarage)id=6;
        const ht=(wall-base)/floors;
        bay(j/n,(j+1)/n,base+f*ht,base+(f+1)*ht,skin+id);
      }
    } else if(shed) {
      bay(0,1,base,wall,main?LOADING:BOARD,main?trim:0xb7aca0);
    } else if(o.baptist&&(main || (Math.abs(dx)>14 && len<18))) {
      for(let j=0;j<n;j++)for(let k=0;k<3;k++)
        bay(j/n,(j+1)/n,base+k*(wall-base)/3,base+(k+1)*(wall-base)/3,main?SALMON:24);
    } else if(church) {
      for(let j=0;j<n;j++) {
        if(o.baptist && !main && Math.max(a[0],c[0])>-20){
          const mid=(wall+base)*.5;
          for(let f=0;f<2;f++){
            const y=f?mid:base,Y=f?wall:mid;
            if(blank||j%4===1)bay(j/n,(j+1)/n,y,Y,8);
            else {
              bay(j/n,(j+1)/n,y,y+1.22,8);
              bay(j/n,(j+1)/n,y+3.55,Y,8);
              bay(j/n,(j+.15)/n,y+1.22,y+3.55,8);
              bay((j+.85)/n,(j+1)/n,y+1.22,y+3.55,8);
              bay((j+.15)/n,(j+.85)/n,y+1.22,y+3.55,BLACK_GLASS);
            }
          }
        } else bay(j/n,(j+1)/n,base,wall,blank?skin:main&&j===door?CHAPEL:ARCH);
      }
    } else if(library&&!main&&Math.max(a[1],c[1])< -11) {
      // Facing Snapp the library has two rows of narrow punched windows
      // and a recessed back entrance.
      const rear=frontFrame(b,a,c),center=a[0]>6&&c[0]<-4&&dx< -10;
      const parapet=wall+(center?0:.47);
      for(let j=0;j<n;j++)for(let f=0;f<2;f++)
        bay(j/n,(j+1)/n,base+(parapet-base)*f/2,base+(parapet-base)*(f+1)/2,8,0xd6c8bf);
      bay(0,1,parapet,parapet+.1,0,0x656467);
      m.place(rear);
      if(dx< -4){
        for(let k=0;k<3;k++){
          const x=(k-1)*len*.305;
          for(const y of [.91,4.28]){
            if(center&&y<2)continue;
            m.box(x,y,.067,.98,1.62,.12,0x6f5145);
            panel(m,x,y+.05,.138,.86,1.518,CLEAR_PANE);
            m.box(x,y-.04,.107,1.13,.1,.26,0xb09483);
            m.box(x,y,.152,.039,1.59,.043,0x64584e);
          }
        }
      }
      if(center){
        m.box(0,.01,1.26,len,.083,2.49,0xbeb19f);
        m.box(0,.072,.054,4.98,2.84,.18,trim);
        for(let i=-2;i<=2;i++)panel(m,i*.97,.16,.154,.919,2.64,BLACK_GLASS);
        m.box(0,2.89,.79,5.8,.21,1.62,trim,0,TAR,true);
        for(const side of [-1,1]){
          const x=side*3.72;
          for(const end of [-.73,.73])m.box(x+end,.085,.74,.072,.87,.082,0x22232a);
          for(let j=0;j<4;j++){
            m.box(x,.53,.65+j*.116,1.76,.062,.108,0x303238);
            m.box(x,.628+j*.105,.676,1.76,.083,.046,0x323438);
          }
        }
      }
      m.place(b);
    } else if(school&&b.name==='Mt. Washington Middle School'&&!main&&a[1]>8&&c[1]>8){
      // Water Street has broad stretches of unbroken brick below a raised
      // buff parapet, interspersed with narrow groups of classroom windows.
      for(let j=0;j<n;j++){
        for(let f=0;f<2;f++)bay(j/n,(j+1)/n,base+(wall-1.32-base)*f/2,base+(wall-1.32-base)*(f+1)/2,24);
        bay(j/n,(j+1)/n,wall-1.32,wall,STONE,0xc7b69d);
      }
      bay(0,1,wall,wall+.1,0,0x767169);
      if(len>8&&len<22){
        m.place(frontFrame(b,a,c));
        for(let j=0;j<4;j++)panel(m,(j-1.5)*1.47,1.69,.046,1.02,1.88,SCHOOL,0xdedcce);
        m.place(b);
      }
    } else if(library && !main && dx>8 && a[1]>9 && c[1]>9) {
      for(let j=0;j<3;j++){
        const left=j/3,right=(j+1)/3;
        bay(left,right,base,1.18,STONE);
        bay(left,left+.07,1.18,wall,8);
        bay(right-.07,right,1.18,wall,8);
        bay(left+.07,right-.07,1.18,5.77,SHOP);
        bay(left+.07,right-.07,5.77,wall,8);
      }
    } else if(!main && !school && !civic && !industry && !blank) {
      // Brick piers and inset panes on the side elevations. Leave the
      // service side of large stores mostly solid, with vents and loading bays.
      const street=len<30 || o.mass<850;
      const head=Math.min(3.55,wall-1.16);
      for(let j=0;j<n;j++){
        const left=j/n,right=(j+1)/n;
        const gap=.14/n;
        if(!street && j===1)bay(left,right,base,head,LOADING);
        else if(street && (j+i)%4!==0){
          bay(left,right,base,.91,skin);
          bay(left,left+gap,.91,head,skin);
          bay(right-gap,right,.91,head,skin);
          bay(left+gap,right-gap,.91,head,SHOP);
        } else bay(left,right,base,head,skin);
        bay(left,right,head,wall-.41,skin);
      }
      bay(0,1,wall-.41,wall-.26,0,0xe4d9c5);
      bay(0,1,wall-.26,wall,0,accent);
    } else {
      const lintel=school||civic?wall-.9:Math.min(wall-1.15,industry?4.6:3.56);
      for(let j=0;j<n;j++){
        let id=skin;
        if(!blank) {
          if(main&&j===door)id=ENTRY;
          else if(industry)id=(j%3===0&&len>10)?LOADING:METAL;
          else if(school||civic)id=(j%5===4)?skin:SCHOOL;
          else if(main && (n<=10||Math.abs(j-door)<5))id=SHOP;
          else if(!main&&n>6&&j===1)id=LOADING;
        }
        for(let f=0;f<floors;f++){
          const ht=(lintel-base)/floors;
          bay(j/n,(j+1)/n,base+f*ht,base+(f+1)*ht,f&&id===ENTRY?SCHOOL:id);
        }
        bay(j/n,(j+1)/n,lintel,wall-.21,skin,skin===METAL?0xacaeaf:white);
      }
      bay(0,1,wall-.21,wall,0,accent);
    }
  }
  deck(m,ring,wall,TAR,o.baptist?white:b.roofColor??(house?roofColor:0xa4a39d));

  if(o.baptist) {
    // The sanctuary sits along the west side of the larger annex.
    m.place(o.frame);
    roof(m,0,-25.15,23.2,42.3,wall+.08,5.95,0x999a9a,SHINGLE,true,SALMON);
    m.place({x:56.4,z:16.6,angle:-.469});
    roof(m,0,0,23.9,34.7,wall+.08,2.94,0x77858a,METAL,true,8);
    firstBaptist(m,o);
  }
  if(sections)for(let i=0;i<sections.length;i++){
    const [cx,cz,w,d]=sections[i];
    const localRise=i?Math.min(rise*.79,.35*Math.min(w,d)):rise;
    // Stagger eaves on smaller sections to avoid coplanar roof surfaces.
    roof(m,cx,cz,w,d,wall+.035-i*.018,localRise,roofColor,historic||church||shed?METAL:SHINGLE,
      gable&&i===0,skin,historic);
  }
  if(library) {
    roof(m,-b.w*.313,-b.d*.029,b.w*.303,b.d*.829,wall+.03,2.85,0x565f65,METAL,true,8);
    roof(m,b.w*.296,b.d*.049,b.w*.328,b.d*.796,wall+.03,2.85,0x565f65,METAL,true,8);
  }
  if(church && !o.baptist && o.width>=5) {
    m.place(o.frame);
    const sw=clamp(o.width*.19,1.9,3.6);
    const top=wall+rise+2.8;
    const z=-Math.min(b.d*.36,sw*.8);
    m.box(o.doorX,wall-.1,z,sw,top-wall+.1,sw,trim,BOARD);
    m.box(o.doorX,top-.29,z,sw+.34,.32,sw+.34,white);
    m.box(o.doorX,top,z,sw*.76,2.5,sw*.76,white,LOUVER);
    m.box(o.doorX,top+2.48,z,sw*.93,.21,sw*.93,trim);
    const tip=[o.doorX,top+8.2,z];
    const basePoint=k=>[o.doorX+Math.sin(k*Math.PI*.25)*sw*.47,top+2.68,z+Math.cos(k*Math.PI*.25)*sw*.47];
    for(let k=0;k<8;k++) m.face(basePoint(k),basePoint(k+1),tip,null,0,0x515657);
    m.box(o.doorX,tip[1]-.08,z,.12,1.65,.12,trim);
    m.box(o.doorX,tip[1]+.9,z,1.04,.12,.12,trim);
  }
}

function porch(m,cx,width,h,depth,count,color,pitched=false,postWidth=0) {
  m.box(cx,.015,depth*.5,width,.26,depth+.08,0xada798);
  m.box(cx,.012,depth+.24,Math.min(width,1.87),.14,.56,0xc4bfb7);
  for(let j=0;j<count;j++){
    const x=cx+(width-.42)*(j/(count-1)-.5);
    const z=depth-.21;
    const side=postWidth || (count>2?.2:.15);
    m.box(x,.25,z,side,h-.23,side,trim);
    m.box(x,.25,z,side+.13,.24,side+.13,white);
    m.box(x,h-.21,z,side+.15,.21,side+.15,white);
  }
  m.box(cx,h-.05,depth*.5,width+.19,.18,depth+.2,color,0,0,true);
  if(pitched) {
    const X=width*.5+.25,y=h+.14;
    const a=[cx-X,y,depth+.15],b=[cx+X,y,depth+.15],c=[cx,y+.83,depth+.15];
    const A=[cx-X,y,-.12],B=[cx+X,y,-.12],C=[cx,y+.83,-.12];
    m.face(a,b,c,null,0,trim);
    m.face(a,c,C,A,SHINGLE,dark);m.face(c,b,B,C,SHINGLE,dark);
    m.face([cx-.25,y+.07,depth+.16],[cx+.25,y+.07,depth+.16],[cx+.25,y+.56,depth+.16],[cx-.25,y+.56,depth+.16],ATTIC);
  } else {
    m.face([cx-width*.5-.11,h+.14,depth+.1],[cx+width*.5+.11,h+.14,depth+.1],
      [cx+width*.5+.11,h+.38,-.07],[cx-width*.5-.11,h+.38,-.07],METAL,0x5d625e);
  }
}

function marker(o) {
  const {doorX,width,lloyd,stansbury,church,school,library,civic,industry,wall}=o;
  if(o.city)return {x:0,y:4.31,z:.39,w:6.11,h:1.24};
  if(o.canopy&&/market/i.test(o.b.name))return {x:0,y:2.85,z:-.81,w:6.36,h:1.34};
  if(o.canopy)return {x:0,y:wall-1.19,z:.42,w:Math.min(7,width*.85),h:1.06};
  if(o.baptist)return {x:22.45,y:.71,z:1.32,w:3.76,h:1.76,stand:true};
  if(o.bank)return {x:0,y:3.43,z:1.95,w:Math.min(width*.82,6.06),h:1.02};
  const stand=lloyd||stansbury||church;
  const w=stand?clamp(width*.42,2.1,3.8):clamp(width*.67,2.2,school||civic?10.4:8.25);
  const h=stand?w*.29:Math.min(w*.245,wall*.205);
  const y=stand?1.02:library?4.02:school||civic?3.9:wall-h-.28;
  const z=stand?3.9:library?3.54:school||civic?2.62:.19;
  return {x:stand?-width*.35:doorX,y,z,w,h,stand};
}

function commercialEdges(m,o) {
  const {b,ring,wall,industry,front,bank,accent}=o;
  for(let i=0;i<ring.length;i++){
    const a=ring[i],c=ring[(i+1)%ring.length];
    const len=Math.hypot(c[0]-a[0],c[1]-a[1]);
    if(len<4.5)continue;
    m.place(frontFrame(b,a,c));
    if(bank) {
      const n=i===front?o.entrance:Math.max(1,Math.round(len/4.1));
      m.box(0,wall-.36,.084,len+.09,.27,.32,0xe6dbcd,0,0,true);
      for(let j=0;j<n;j++){
        const x=(j-(n-1)/2)*len/n;
        if(i===front&&(o.peoples?Math.abs(x)<6.5:j===o.door))continue;
        m.box(x,.79,.065,len/n*.72,.12,.31,0xece0c7);
        m.box(x,wall-(o.peoples?2.24:1.05),.078,len/n*.74,.19,.25,0xece0c7,0,0,true);
      }
      continue;
    }
    if(i===front)continue;
    const street=!industry&&(len<30||o.mass<850);
    const head=Math.min(3.55,wall-1.16);
    const n=Math.max(1,Math.round(len/(industry?6:4.1)));
    const step=len/n;
    const steel=0x7e8181;
    m.box(0,wall-.1,.034,len+.06,.14,.18,0xbeb8ae);
    if(street) {
      for(let j=0;j<n;j++){
        if((j+i)%4===0)continue;
        const x=(j-(n-1)/2)*step;
        m.box(x,.81,.06,step*.8,.16,.31,0xb9b7aa);
        m.box(x,head,.06,step*.79,.17,.24,accent);
      }
    }
    // Downspout, wall-mounted lights, and a metal side door with a transom.
    m.box(-len*.5+.27,0,.075,.135,wall-.1,.15,steel);
    for(let j=1;j<n;j+=3) {
      const x=(j-n/2)*step;
      m.box(x,head+.24,.14,.52,.23,.31,0x343534);
      m.box(x,head+.18,.18,.41,.073,.24,0xffda99,0,0,true);
    }
    if(len<9)continue;
    const slot=street?(4-i%4)%4:industry?1:Math.max(2,n-2);
    if(slot>=n)continue;
    const x=(slot-(n-1)/2)*step;
    m.box(x,.055,.048,1.34,2.51,.11,0x3e4144);
    m.box(x,.08,.11,1.17,2.34,.062,0x777b77);
    m.box(x,1.69,.15,.63,.45,.042,0x22343b);
    m.box(x+.38,1.13,.16,.22,.043,.07,trim);
    m.box(x,.014,.39,1.74,.1,.87,0xbfbab1);
    if(!street){
      const z=.124;
      m.box(x+1.15,.82,z,.56,1.09,.24,0x92948c,LOUVER);
      m.box(x+1.12,0,.06,.08,wall-.1,.12,steel);
      m.box(x-1.11,2.42,z,.75,.8,.23,0xb6bbb8,LOUVER);
    }
  }
}

function details(m,o,index) {
  const {b,rand,width,frame,doorX,wall,rise,sections,lloyd,historic,house,shed,industry,church,school,library,civic,accent}=o;
  if(isDoverShed(b))return doverYard(m);
  if(o.peoples)return peoplesDetails(m,o);
  if(shed||o.city||o.snapp||o.baptist)return;
  m.place(frame);
  if(o.canopy) {
    const {x,y,z,w,h}=marker(o);
    if(b.name)m.box(x,y-.04,z-.13,w+.08,h+.08,.22,dark,0,0,true);
    return;
  } else if(house) {
    if(width>2.05){
      const broad=lloyd||(!historic&&!o.ranch&&rand()<.3);
      const span=broad?width*.78:Math.min(width-.14,historic?3.7:2.9);
      const pitched=o.ranch?o.ranch.snapp||o.ranch.wood||rand()<.24:!broad&&!historic;
      porch(m,doorX,span,historic?3.4:2.63,broad?1.95:1.5,broad&&span>5?4:2,trim,pitched);
      for(let sign of [-1,1])m.box(sign*(width*.5-.074),.16,.026,.13,wall-.25,.104,trim);
      if(o.ranch)frontGarden(m,o,span,index);
      if(lloyd){
        for(let sign of [-1,1]){
          const len=Math.max(.6,span*.5-1.22);
          m.box(doorX+sign*(1.2+len*.5),.04,2.53,len,.84,.89,0x567039,SHINGLE,SHINGLE);
        }
      }
    }
    if(sections && (historic||rand()<.38)){
      m.place(b);
      const [cx,cz,w,d]=sections[0];
      for(let j=0;j<(lloyd?2:1);j++){
        const x=cx+(lloyd?(j-.5)*1.7:w*.24);
        const z=cz+(lloyd?.29:d*.18);
        m.box(x,wall,z,.82,rise+.7,.72,0xead5c5,8);
        m.box(x,wall+rise+.68,z,.98,.14,.88,0x874b3c);
        m.box(x,wall+rise+.82,z,.63,.19,.5,0x6a5242);
      }
    }
  } else if(o.bank) {
    if(!o.peoples){
      const span=Math.min(7,width*.93);
      porch(m,0,span,3.3,1.69,span>6?4:2,trim,false,.41);
      m.box(0,3.34,1.61,span+.21,1.23,.4,0xe9e0ca);
    }
  } else if(church || school || civic) {
    const span=Math.min(width*(library?1.06:.82),library?13:church?7.2:9.1);
    const z=library?3.18:2.4;
    const canopy=library?4.48:school||civic?4.21:3.6;
    if(span>2.25){
      porch(m,doorX,span,canopy,z,span>5?4:2,trim,church,library?.54:.26);
      if(!church)m.box(doorX,3.71,z-.07,span+.36,canopy-3.61,.28,accent);
      if(library)m.box(doorX,canopy+.15,z*.5,span+.58,.26,z+.45,trim);
    }
  } else if(!industry && width>2.5) {
    const n=Math.max(1,Math.min(4,Math.floor(width/4)));
    for(let k=0;k<n;k++){
      const span=Math.min(17,width)/n;
      const c=doorX+(k-(n-1)*.5)*span;
      const x=c-span*.485, X=c+span*.485;
      const y=Math.min(3.35,wall-1.4);
      m.face([x,y-.34,1.1],[X,y-.34,1.1],[X,y+.24,0],[x,y+.24,0],0,accent);
      m.face([x,y-.57,1.1],[X,y-.57,1.1],[X,y-.34,1.1],[x,y-.34,1.1],0,accent);
      m.face([x,y-.53,1.104],[X,y-.53,1.104],[X,y-.485,1.104],[x,y-.485,1.104],0,trim);
      m.face([X,y-.34,1.1],[x,y-.34,1.1],[x,y+.24,0],[X,y+.24,0],0,dark);
    }
    m.box(doorX,.018,.82,Math.min(width,16),.13,1.74,0xb9b2a4);
  }
  if(!house&&!church&&!civic&&!school)commercialEdges(m,o);
  if(b.name){
    m.place(frame);
    const {x,y,z,w,h,stand}=marker(o);
    m.box(x,y-.04,z-.13,w+.08,h+.08,.22,stand?trim:dark,0,0,true);
    if(stand)for(let s of [-1,1])
      m.box(x+s*(w*.5+.05),0,z-.14,.16,y+h+.21,.16,trim);
  }
  if(!house&&!church&&!o.bank&&!o.city&&width>6&&b.d>6){
    m.place(frame);
    for(let k=0;k<Math.min(5,Math.floor(width/7));k++){
      const x=(k%2===0?1:-1)*(1.33+Math.floor(k/2)*2.45);
      const z=-Math.min(b.d*.4,3.5+rand()*2.4);
      m.box(x,wall,z,1.9,.22,1.9,dark);
      m.box(x,wall+.2,z,1.72,1.08,1.72,0xd6d4c9,LOUVER,FAN);
    }
  }
}

export function addBuildings(scene,buildings,index,{mobile=false,compactTextures=mobile}={}) {
  const material=buildingMaterial(makeAtlas(compactTextures),BANK_GLASS,BANK_DOOR,BLACK_GLASS,CLEAR_PANE,SASH);
  const signs=makeSigns(buildings),attachSigns=signShop(compactTextures,mobile);
  const size=mobile?112:176;
  const groups=new Map();
  for(const b of buildings) {
    if(!(b.w>.2 && b.d>.2))continue;
    const u=Math.floor(b.x/size),v=Math.floor(b.z/size),key=u+','+v;
    if(!groups.has(key))groups.set(key,{x:(u+.5)*size,z:(v+.5)*size,items:[]});
    const group=groups.get(key);
    group.items.push(b);
    if(b.name&&signs?.has(b)){
      if(buildEastBrooke(null,{b},'signs')){
        for(const side of [-1,1])signs.put(b,offsetFrame(b,-6.7,19.8,side*Math.PI/2),0,3.42,.205,3.4,1.35);
        continue;
      }
      const o=design(b,index);
      const {x,y,z,w,h}=marker(o);
      if(o.peoples) {
        signs.put(b,offsetFrame(o.frame,-12.8,0,-Math.PI/2),-4.12,3.565,.197,2.42,.91);
        signs.put(b,offsetFrame(o.frame,12.8,0,Math.PI/2),2.05,3,.212,3.27,1.71);
        const [sx,sz,yaw]=peoplesEntry.sign;
        for(const a of [yaw,Math.PI+yaw])signs.put(b,offsetFrame(o.frame,sx,sz,a),0,4.05,.213,2.72,1.66);
      } else signs.put(b,o.frame,x,y,z,w,h);
    }
  }
  if(signs) {
    const mesh=signs.batch.mesh(signs.material,'Local signs');
    if(mesh){mesh.castShadow=false;scene.add(mesh);}
  }

  function build(group,layer,draw) {
    const batch=new Batch(),finishSigns=attachSigns(batch);
    for(const b of group.items) {
      const site=siteFor(b);
      if(site){site.draw(batch,siteFrame(site,b),layer==='details');continue;}
      const o=design(b,index);
      if(buildSissyNeighbors(batch,o,layer)||buildSissys(batch,o,layer)||
        buildDowntown(batch,o,layer)||buildNorthBlock(batch,o,layer)||
        buildWestStreet(batch,o,layer)||buildEastBrooke(batch,o,layer)||buildFlatlick(batch,o,layer))continue;
      draw(batch,o,index);
    }
    const mesh=batch.mesh(material,layer,mobile);
    if(mesh){finishSigns(mesh);scene.add(mesh);}
    group[layer]=mesh||null;
  }

  // Generate nearby neighborhoods on demand. Keep a wider ring in memory
  // so reversing or circling a block doesn't rebuild geometry every frame.
  const shellRange=(mobile?500:895)**2,detailRange=(mobile?224:365)**2;
  const shellKeep=(mobile?584:1500)**2,detailKeep=(mobile?296:1500)**2;
  function release(group,key) {
    const mesh=group[key];
    if(mesh){
      scene.remove(mesh);
      mesh.traverse(child=>child.geometry.dispose());
    }
    group[key]=undefined;
  }
  let lastX=Infinity,lastZ=Infinity;
  function update(x,z) {
    if((lastX-x)**2+(lastZ-z)**2<18**2)return;
    lastX=x;lastZ=z;
    for(const group of groups.values()){
      const d=group.dist=(group.x-x)**2+(group.z-z)**2;
      if(d>detailKeep&&group.details!==undefined)release(group,'details');
      if(d>shellKeep&&group.shell!==undefined)release(group,'shell');
    }
    // Free departed neighborhoods before allocating a fast-travel destination.
    for(const group of groups.values()){
      const d=group.dist;
      if(d<shellRange && group.shell===undefined)build(group,'shell',shell);
      if(d<detailRange && group.details===undefined)build(group,'details',details);
      if(group.shell)group.shell.visible=d<shellRange;
      if(group.details)group.details.visible=d<detailRange;
    }
  }
  // The first main render supplies the real spawn. Avoid building two
  // overlapping neighborhoods in succession on phones.
  if(!mobile)update(0,0);
  return update;
}
