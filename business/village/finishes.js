// The last row of the shared building atlas. Neutral bases let each lot
// retain its own paint, masonry and roof colors without new draw calls.
export const finish={
  brick:88,siding:89,shingle:90,shutter:91,blinds:92,panel:93,door:94,gable:95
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
  if(id===finish.brick||id===finish.gable){
    // Mortar joints run through the corners. The wider gables need more
    // stretchers per row than a rectangular bay of the wall below them.
    const pitch=id===finish.gable?8:23.28
    rect(0,0,256,256,'#fffffa')
    for(let j=0;j<32;j++)for(let i=0;i<256/pitch+1;i++){
      const x=(i-.5*(j%2))*pitch,y=j*8
      rect(x,y,pitch-.77,7.04,gray(177+rand()*64))
      rect(x,y,pitch-.77,.85,'#2516094b')
      rect(x,y+6.11,pitch-.95,.83,'#fff7de3d')
      for(let k=0;k<6;k++)rect(x+rand()*(pitch-3),y+1+rand()*5,2.35,.94,
        rand()<.42?'#461d0c33':'#fff6ed44')
    }
  }else if(id===finish.siding){
    for(let y=0;y<256;y+=16){
      rect(0,y,256,16,grad(y,16,'#c7c4bd','#fffef9'))
      rect(0,y,256,1,'#888681')
      rect(0,y+1,256,2,'#88868146')
    }
  }else if(id===finish.shingle){
    for(let y=0;y<256;y+=16){
      let x=-rand()*32
      while(x<256){
        const w=16+Math.floor(rand()*23)
        rect(x,y,w,16,gray(208+rand()*45))
        rect(x,y,1.1,16,'#22171369')
        rect(x,y,w,2.1,'#140e0d6a')
        if(rand()<.37)rect(x,y+2,w,6,'#493e373b')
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
