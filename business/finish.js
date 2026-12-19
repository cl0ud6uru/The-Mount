// Shop interiors behind the reflective panes. They are drawn once with the
// other wall finishes, so additional window bays do not add draw calls.
export function shopFinish(c,k){
  let seed=732+k
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const orb=(x,y,w,h,color)=>{
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()
  }
  const gradient=c.createLinearGradient(0,0,0,256)
  for(const [t,color] of [[0,'#232322'],[.42,'#3b3530'],[.84,'#55483e'],[1,'#282722']])gradient.addColorStop(t,color)
  rect(0,0,256,256,gradient)
  rect(0,38,256,5,'#242422')
  for(let i=0;i<5;i++){
    const x=15+rand()*220,y=44+rand()*46
    rect(x,1,1.8,y,'#191a18')
    orb(x,y,8,3,'#271e14')
    orb(x,y+3,4,3.5,'#ffd89e')
    const glow=c.createRadialGradient(x,y,1,x,y,19)
    glow.addColorStop(0,'#ffac5375');glow.addColorStop(1,'#ffbd6300')
    rect(x-19,y-19,38,38,glow)
  }
  for(let j=0;j<3;j++){
    rect(3,122+j*23,250,5,'#30251e')
    for(let i=0;i<19;i++){
      const h=5+rand()*12
      rect(6+13*i,122+j*23-h,7+3*rand(),h,['#5b6550','#896646','#7f6458','#856b4f','#75756f'][i%5])
    }
  }
  if(k===82){
    rect(5,120,246,3,'#958572')
    for(let i=0;i<15;i++)rect(7+i*16,126,13,66+rand()*8,['#836758','#5a5951','#465058','#747067','#453937'][i%5])
    // Two half mannequins and a scarf.
    for(let i=0;i<2;i++){
      const x=66+119*i
      rect(x-5,167,10,81,'#171919');rect(x-25,245,50,6,'#171919')
      rect(x-10,92,20,24,'#bda680')
      orb(x,119,34,13,'#cab491')
      c.fillStyle=i?'#9e7c5d':'#a79d89'
      c.beginPath();c.moveTo(x-39,118);c.lineTo(x-15,108);c.lineTo(x+16,108);c.lineTo(x+39,118)
      for(const [u,y] of [[53,152],[35,157],[27,143],[28,201],[-27,201],[-29,144],[-39,159],[-56,152]])c.lineTo(x+u,y)
      c.closePath();c.fill()
      orb(x,111,10,5,'#463d33')
      if(i)rect(x-13,111,12,59,'#6e3d32')
    }
  }else if(k===83){
    rect(0,177,256,7,'#73553a')
    rect(15,184,11,69,'#181915');rect(203,184,11,69,'#181915')
    for(let i=0;i<3;i++){
      const x=3+i*86
      rect(x,164,69,8,'#241e19');rect(x,201,63,9,'#241e19')
      for(const dx of [0,57])rect(x+dx,167,7,87,'#201c18')
    }
  }else if(k===85){
    for(let i=0;i<3;i++){
      const y=193+i*26
      for(let j=0;j<17;j++){
        const h=10+rand()*11
        rect(3+14.8*j,y-h,11+rand()*3,h,['#416678','#c09c52','#b76251','#849b70','#cbc7ac'][Math.floor(rand()*5)])
      }
      rect(0,y,256,5,'#3c3430')
      for(let j=0;j<7;j++)rect(j*36+8,y,12,4,'#e7c371')
    }
  }else{
    for(let j=0;j<3;j++){
      const x=28+j*89
      rect(x-23,117,52,68,'#534b40')
      rect(x-19,121,44,60,'#323636')
      orb(x+3,193,29,25,'#242525');rect(x-1,212,8,26,'#85817b')
      orb(x+2,239,27,5,'#625e51')
    }
  }
  rect(0,0,256,256,'#1d302f42')
  rect(4,0,3,256,'#f0e3d332')
  rect(0,247,256,9,'#292c2c')
}
