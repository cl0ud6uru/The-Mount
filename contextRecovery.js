// Attach after Three has installed its own GL cache restoration listeners.
// Keep the scene, player, controls and the original animation loop alive.
export function watchContext(canvas,loading,{onLost,onRestore}){
  const label=loading.querySelector('span'),progress=loading.querySelector('progress')
  const reload=loading.querySelector('button')
  const title=label.textContent
  let gate,resume,timer,hidden
  function retry(){
    label.textContent='Still waiting for graphics. You can wait or reload the game.'
    reload.hidden=false
  }
  function suspend(){
    gate=new Promise(resolve=>{resume=resolve})
    hidden=loading.hidden
    loading.hidden=false
    progress.hidden=true
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    if(gate)return
    suspend()
    label.textContent='Restoring graphics…'
    // Some mobile browsers never restore. Leave retry in the player's hands.
    timer=setTimeout(retry,12000)
    onLost()
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    if(!gate)return
    clearTimeout(timer)
    const done=resume
    gate=resume=null
    label.textContent=title
    reload.hidden=true
    progress.hidden=false
    loading.hidden=hidden
    try{onRestore()}
    catch(error){
      console.error(error)
      if(!gate){suspend();retry()}
    }
    done()
  })
  return {
    get lost(){return !!gate},
    async wait(){while(gate)await gate}
  }
}
