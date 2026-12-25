// Neutral tiles in the shared building atlas let each lot
// retain its own paint, masonry and roof colors without new draw calls.
export const finish={
  brick:88,siding:89,shingle:90,shutter:91,blinds:92,panel:93,door:94,gable:95,
  arch:96,pier:97,ashlar:98,soldier:99,blend:100,hip:101,hipEnd:102,poolCover:103
}
export function houseFinish(c,id){
  let seed=91+id
  const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const rect=(x,y,w,h,col)=>{
    c.fillStyle=col
    c.fillRect(x,y,w,h)
  }
  const gray=v=>'rgb('+v+','+v+','+v+')'
  const grad=(y,h,a,b)=>{
    const g=c.createLinearGradient(0,y,0,y+h)
    g.addColorStop(0,a)
    g.addColorStop(1,b)
    return g
  }
  if(id===finish.poolCover){
    rect(0,0,256,256,'#adb1b2')
    c.fillStyle=grad(12,232,'#879b92','#a7b8af')
    c.beginPath()
    c.roundRect(18,18,220,220,[{x:48,y:24}])
    c.fill()
    for(let i=0;i<=7;i++)rect(18+31.25*i,0,2.2,256,'#5e6866')
    for(let i=0;i<=13;i++)rect(0,18+16.85*i,256,1.3,'#606b69')
    for(let i=0;i<1600;i++)rect(rand()*255,rand()*255,2.7,1.3,'#f9fbff45')
  }else if(id===finish.ashlar){
    rect(0,0,256,256,'#9d9488')
    let y=0
    for(const h of [14,23,11,16,17,12,23,12,19,14,21,10,16,18,16,14]){
      let x=-rand()*26
      while(x<256){
        const w=18+Math.round(rand()*44),v=179+rand()*71
        rect(x,y,w-1,h-1,gray(v))
        rect(x+1,y,w-2,1.75,'#fffceb72')
        rect(x+1,y+h-3,w-2,2,'#2e221534')
        for(let i=0;i<18;i++)rect(x+rand()*(w-7),y+rand()*(h-3),1+rand()*6,1.6,
          rand()<.5?'#634c3824':'#fffde93b')
        x+=w
      }
      y+=h
    }
  }else if(id===finish.soldier||id===finish.arch){
    const count=id===finish.arch?3:22
    rect(0,0,256,256,'#fff8ef')
    for(let i=0;i<count;i++){
      const x=(i+.053)*256/count,w=.89*256/count
      rect(x,7,w,244,grad(7,244,gray(164+rand()*62),gray(189+rand()*64)))
      rect(x,9,w*.087,239,'#5336244d')
    }
  }else if([finish.brick,finish.gable,finish.blend,finish.pier].includes(id)){
    // Mortar joints run through the corners. The wider gables need more
    // stretchers per row than a rectangular bay of the wall below them.
    const pitch=id===finish.gable?8:id===finish.pier?128:23.28
    rect(0,0,256,256,'#fffffa')
    for(let j=0;j<32;j++)for(let i=0;i<256/pitch+1;i++){
      const x=(i-.5*(j%2))*pitch,y=j*8
      const width=pitch*.967
      let col=gray(177+rand()*64)
      if(id===finish.blend&&rand()<.23)col=rand()<.43?'#98877d':'#ffecce'
      rect(x,y,width,7.04,col)
      rect(x,y,width,.85,'#2516094b')
      rect(x,y+6.11,width-.18,.83,'#fff7de3d')
      for(let k=0;k<6;k++)rect(x+rand()*(pitch-3),y+1+rand()*5,2.35,.94,
        rand()<.42?'#461d0c33':'#fff6ed44')
    }
  }else if(id===finish.siding){
    for(let y=0;y<256;y+=16){
      rect(0,y,256,16,grad(y,16,'#c7c4bd','#fffef9'))
      rect(0,y,256,1,'#888681')
      rect(0,y+1,256,2,'#88868146')
    }
  }else if(id===finish.shingle||id===finish.hip||id===finish.hipEnd){
    const large=id!==finish.shingle,h=large?9:16
    for(let y=0;y<256;y+=h){
      let x=-rand()*32
      while(x<256){
        const w=large?(id===finish.hipEnd?6:4)+Math.floor(rand()*6):16+Math.floor(rand()*23)
        rect(x,y,w,h,gray(228+rand()*27))
        rect(x,y,large?.63:1.1,h,'#22171353')
        rect(x,y,w,large?1.25:2.1,'#140e0d55')
        if(rand()<.37)rect(x,y+2,w,h*.375,'#493e373b')
        x+=w
      }
    }
    for(let i=0;i<4700;i++)rect(rand()*256,rand()*256,1.35,1.66,rand()<.5?'#1814114a':'#fff9eb46')
  }else if(id===finish.shutter||id===finish.blinds){
    const outside=id===finish.shutter
    rect(0,0,256,256,'#e4e1dc')
    for(let y=0;y<256;y+=8)
      rect(0,y,256,8,grad(y,8,outside?'#8a8885':'#888178',outside?'#f6f5ee':'#e4dfd4'))
    if(outside)for(const x of [0,231]){
      rect(x,0,25,256,'#f4f2ed')
      rect(x+2,0,4,256,'#aaa6a0')
    }
  }else{
    const inset=(x,y,w,h)=>{
      rect(x,y,w,h,'#aba8a3')
      rect(x+3,y+4,w-6,h-6,'#fffefb')
      rect(x+8,y+9,w-11,h-12,'#c4c2bc')
      rect(x+8,y+9,w-14,h-17,grad(y,h,'#fbfafa','#e9e7e2'))
    }
    rect(0,0,256,256,'#eeede8')
    if(id===finish.panel){
      inset(12,15,232,226)
      rect(0,0,256,4,'#918c86')
    }else{
      for(const x of [22,139]){
        inset(x,18,95,39)
        inset(x,68,95,66)
        inset(x,148,95,86)
      }
    }
  }
}
