// Keep touch and physical keyboard inputs separate. Each pointer owns its
// button until it ends, loses capture, or the game leaves the foreground.
export function bindTouchControls({doc,win,buttons,onInterrupt=()=>{}}){
  const active=new Map()
  const any=matches=>{
    for(const p of active.values())if(matches(p))return true
    return false
  }
  const refresh=button=>button.classList.toggle('active',any(p=>p.button===button))
  function release(id){
    const p=active.get(id)
    if(!p)return
    active.delete(id)
    refresh(p.button)
    // Capture may already have been released by Safari.
    try{if(p.button.hasPointerCapture(id))p.button.releasePointerCapture(id)}catch{}
  }
  function clear(){for(const id of active.keys())release(id)}
  function interrupt(){clear();onInterrupt()}
  function end(e){release(e.pointerId)}
  for(const button of buttons){
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0)return
      e.preventDefault()
      release(e.pointerId)
      active.set(e.pointerId,{button,key:button.dataset.key,type:e.pointerType})
      refresh(button)
      try{button.setPointerCapture(e.pointerId)}catch{}
    })
    button.addEventListener('lostpointercapture',e=>{
      if(active.get(e.pointerId)?.button===button)end(e)
    })
  }
  // Window capture is a fallback for release outside the button when capture
  // could not be established. Duplicate end events are harmless.
  for(const event of ['pointerup','pointercancel'])win.addEventListener(event,end,true)
  // A browser gesture can consume the pointer end. When the final finger
  // lifts, no touch input is valid even if Safari omitted its pointer event.
  win.addEventListener('touchend',e=>{
    if(e.touches.length===0)for(const [id,p] of active)if(p.type==='touch')release(id)
  },{capture:true,passive:true})
  win.addEventListener('touchcancel',()=>{
    for(const [id,p] of active)if(p.type==='touch')release(id)
  },{capture:true,passive:true})
  win.addEventListener('blur',interrupt)
  win.addEventListener('pagehide',interrupt)
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)interrupt()})
  // Block WebKit selection/callouts only on the game. Map/pause text, search
  // and external links keep their normal behavior.
  const gameSurface=e=>e.target.closest?.('#game, #hud, #show')
  doc.addEventListener('selectstart',e=>{if(gameSurface(e))e.preventDefault()},true)
  doc.addEventListener('contextmenu',e=>{
    if(gameSurface(e)){e.preventDefault();interrupt()}
  },true)
  return {has:key=>any(p=>p.key===key),clear}
}
