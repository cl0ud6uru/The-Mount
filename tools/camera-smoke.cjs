// Optional test against the built file. Run with Playwright and either engine:
// node tools/camera-smoke.cjs webkit
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const [engine='chromium',file='dist/Mount-Washington.html',run='game']=process.argv.slice(2)
const out='scratch/mobile26/rotate/'+run+'-'+engine
const P={width:390,height:844},L={width:844,height:390}
const frames=(page,n)=>page.evaluate(n=>new Promise(done=>{
  const step=()=>--n>0?requestAnimationFrame(step):done()
  requestAnimationFrame(step)
}),n)
async function exercise(browser,initial){
  const page=await browser.newPage({viewport:initial,isMobile:true,hasTouch:true,deviceScaleFactor:3})
  const errors=[],sizes=[]
  try{
    page.setDefaultTimeout(60000)
    page.on('pageerror',e=>errors.push(e.message))
    await page.clock.setFixedTime(new Date('2026-12-29T10:00:00-05:00'))
    await page.addInitScript(()=>{
      // Observe the projection sent to WebGL without exposing the game camera.
      const gl=WebGL2RenderingContext.prototype,upload=gl.uniformMatrix4fv
      gl.uniformMatrix4fv=function(loc,transpose,m,...rest){
        if(m[11]===-1&&m[15]===0&&m[0]>0&&m[5]>0)window.projection=[m[5]/m[0],360/Math.PI*Math.atan(1/m[5])]
        return upload.call(this,loc,transpose,m,...rest)
      }
      // Model a rotation in which the resize arrives before the CSS layout settles.
      window.addEventListener('resize',e=>{if(window.missResize)e.stopImmediatePropagation()},true)
    })
    await page.goto(pathToFileURL(path.resolve(file)).href,{waitUntil:'domcontentloaded'})
    await page.locator('#loading').waitFor({state:'hidden'})
    const shot=async(label,snap=true)=>{
      await frames(page,5)
      const r=await page.evaluate(()=>{
        const canvas=document.querySelector('#game canvas'),box=canvas.getBoundingClientRect()
        const gl=canvas.getContext('webgl2')
        const {width:w,height:h}=box
        return {w,h,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],viewport:[...gl.getParameter(gl.VIEWPORT)],projection:window.projection}
      })
      const id=(initial===P?'p':'l')+'-'+label
      if(snap){
        const bytes=await page.screenshot({path:out+'/'+id+'.png',scale:'css'})
        // Measure the red bodywork in the middle of the play area in CSS pixels.
        r.car=await page.evaluate(async b64=>{
          const bitmap=await createImageBitmap(new Blob([Uint8Array.from(atob(b64),s=>s.charCodeAt(0))],{type:'image/png'}))
          const w=bitmap.width,h=bitmap.height,canvas=document.createElement('canvas')
          canvas.width=w;canvas.height=h
          const ctx=canvas.getContext('2d')
          ctx.drawImage(bitmap,0,0);bitmap.close()
          const pixels=ctx.getImageData(0,0,w,h).data
          const rows=new Uint16Array(h),cols=new Uint16Array(w)
          const half=Math.min(w*.2,h*.19)
          for(let y=Math.floor(h*(w<h?.5:.4));y<h*.82;y++)for(let x=Math.floor(w/2-half);x<w/2+half;x++){
            const i=(x+y*w)*4
            if(pixels[i]>155&&pixels[i+1]>25&&pixels[i]>pixels[i+1]*2.4&&pixels[i]>pixels[i+2]*2.7){
              rows[y]++;cols[x]++
            }
          }
          // A distant brake light can enter the crop on a slow frame.
          // Keep the densest band on each axis, spanning short gaps in
          // the paint at the rear window and trim. Do not assume a ratio.
          function span(counts){
            let first=0,last=-1,total=0,best=0,range=[0,-1]
            for(let i=0;i<counts.length;i++)if(counts[i]){
              if(!total||i-last>12){total=0;first=i}
              last=i
              total+=counts[i]
              if(total>best){best=total;range=[first,last]}
            }
            return range
          }
          const [l,r]=span(cols),[t,b]=span(rows)
          return [r-l+1,b-t+1,l,t]
        },bytes.toString('base64'))
        r.exitTop=(await page.locator('#mobileExit').boundingBox()).y
        r.map=await page.locator('#mini').boundingBox()
      }
      sizes.push({id,...r})
      console.log(id,JSON.stringify(r))
      fs.writeFileSync(out+'/'+(initial===P?'portrait':'landscape')+'.json',JSON.stringify(sizes,null,2))
    }
    await shot('initial')
    const other=initial===P?L:P
    for(let round=1;round<=2;round++){
      await page.setViewportSize(other);await shot('rotate'+round)
      await page.setViewportSize(initial);await shot('return'+round)
    }
    await page.evaluate(()=>{window.missResize=true})
    await page.setViewportSize(other);await shot('late')
    await page.evaluate(()=>{window.missResize=false})
    await page.setViewportSize(initial);await shot('settled')
    // A delayed CSS change can land after every viewport event, even in pause.
    const height=h=>page.locator('#game').evaluate((el,h)=>{el.style.height=h},h)
    await height('0px');await frames(page,2)
    await height((initial.height-62)+'px');await shot('toolbar',false)
    await page.tap('#pauseBtn')
    await height((initial.height-37)+'px');await shot('paused',false)
    await height('');await frames(page,3);await page.tap('#play')
    await shot('resumed')
    for(const key of ['A','D','W','S']){
      const rect=await page.locator('[data-key="Key'+key+'"]').boundingBox()
      assert(rect&&rect.width>=44&&rect.height>=44&&rect.x>=0&&rect.x+rect.width<=initial.width+1&&rect.y+rect.height<=initial.height+1,key+' touch target')
    }
    await page.tap('#mobileExit')
    await page.locator('#dash').waitFor({state:'hidden'})
    await page.setViewportSize(other);await shot('walk',false)
    await page.tap('#mobileExit')
    await page.locator('#dash').waitFor({state:'visible'})
    if(initial===P){
      await page.addStyleTag({content:':root{--foot:28px!important}'})
      for(const [width,height] of [[844,320],[393,688],[320,568],[568,320]]){
        await page.setViewportSize({width,height})
        await shot('bars'+width)
      }
    }
    assert.deepEqual(errors,[])
    return sizes
  }finally{await page.close()}
}
;(async()=>{
  fs.mkdirSync(out,{recursive:true})
  const browser=await require('playwright')[engine].launch(engine==='chromium'?{args:['--enable-unsafe-swiftshader']}:{})
  try{
    const results=[...await exercise(browser,P),...await exercise(browser,L)]
    const reference=results[0].car[0]/results[0].car[1]
    for(const {id,w,h,car,exitTop,map,projection:[aspect],buffer:[x,y],viewport:[,,vw,vh]} of results){
      assert(Math.abs(aspect*h/w-1)<.003,id+' projection does not match the canvas')
      assert(Math.abs(x/y*h/w-1)<.006,id+' buffer shape does not match the canvas')
      assert(Math.abs(vw-x)<=1&&Math.abs(vh-y)<=1,id+' unexpected graphics viewport')
      if(car){
        const [width,height,left,top]=car
        assert(width>40&&height>40,id+' missing car')
        assert(Math.abs(width/height/reference-1)<.09,id+' stretched car')
        if(w<h)assert(width/w<.3,id+' portrait view too tight')
        assert(top+height<exitTop,id+' car behind the touch controls')
        assert(top+height<map.y||left>map.x+map.width,id+' car behind the minimap')
      }
      if(id.endsWith('-toolbar')||id.endsWith('-paused')){
        const initial=id.startsWith('p-')?P:L
        assert.equal(h,initial.height-(id.endsWith('-toolbar')?62:37))
      }
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
