// Attach after Three has installed its own GL cache restoration listeners.
// Keep the scene, player, controls and the original animation loop alive.
export function watchContext(canvas,loading,{onLost,onRestore}){
  const label=loading.querySelector('span'),progress=loading.querySelector('progress')
  const reload=loading.querySelector('button')
  const title=label.textContent
  let gate,resume,timer,hidden,waiting=false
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
  function lost(event){
    event.preventDefault()
    if(gate&&!waiting)return
    // Some mobile browsers never restore. Leave retry in the player's hands.
    timer=setTimeout(retry,12000)
    if(waiting){waiting=false;return}
    suspend()
    label.textContent='Restoring graphics…'
    onLost()
  }
  function restored(){
    if(!gate)return
    clearTimeout(timer)
    // The first upload can fail. Keep it inside the recovery guard after unlock.
    if(canvas.ownerDocument?.hidden){waiting=true;return}
    waiting=false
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
  }
  canvas.addEventListener('webglcontextlost',lost)
  canvas.addEventListener('webglcontextrestored',restored)
  return {
    onVisible(){if(waiting)restored()},
    dispose(){
      waiting=false
      clearTimeout(timer)
      canvas.removeEventListener('webglcontextlost',lost)
      canvas.removeEventListener('webglcontextrestored',restored)
    },
    get lost(){return !!gate},
    async wait(){while(gate)await gate}
  }
}
