// Keep keyboard and screen controls separate. Capture stays on the original
// button while a thumb can move between the two controls on its own pad.
export function bindTouchControls({doc,win,buttons,onInterrupt=()=>{}}){
  const active=new Map(),controls=new Map()
  const mate={KeyA:'KeyD',KeyD:'KeyA',KeyS:'KeyW',KeyW:'KeyS'}
  for(const b of buttons)controls.set(b.dataset.key,b)
  const any=matches=>{
    for(const p of active.values())if(matches(p))return true
    return false
  }
  const refresh=button=>button?.classList.toggle('active',any(p=>p.button===button))
  function select(p,button){
    const prev=p.button
    if(prev===button)return
    p.button=button;p.key=button?.dataset.key
    refresh(prev);refresh(button)
  }
  function release(id){
    const p=active.get(id)
    if(!p)return
    active.delete(id)
    refresh(p.button)
    // Capture may already have been released by Safari.
    try{if(p.owner.hasPointerCapture(id))p.owner.releasePointerCapture(id)}catch{}
  }
  function clear(){for(const id of active.keys())release(id)}
  function interrupt(){clear();onInterrupt()}
  function end(e){release(e.pointerId)}
  for(const button of controls.values()){
    const other=controls.get(mate[button.dataset.key])
    button.addEventListener('pointerdown',e=>{
      if(e.button!==0)return
      e.preventDefault()
      release(e.pointerId)
      const p={owner:button,other,type:e.pointerType,x:e.clientX,y:e.clientY}
      active.set(e.pointerId,p)
      select(p,button)
      try{button.setPointerCapture(e.pointerId)}catch{}
    })
    button.addEventListener('lostpointercapture',e=>{
      if(active.get(e.pointerId)?.owner===button)end(e)
    })
  }
  // Read layout once per drag, never on each frame or move.
  const resize=()=>{for(const p of active.values())p.pad=null}
  win.addEventListener('resize',resize)
  win.visualViewport?.addEventListener('resize',resize)
  // A rotation can relocate both pads without a final pointer event.
  // Ordinary toolbar resizes only invalidate the cached button rectangles.
  win.addEventListener('orientationchange',interrupt)
  win.screen?.orientation?.addEventListener?.('change',interrupt)
  win.addEventListener('pointermove',e=>{
    const p=active.get(e.pointerId)
    if(!p)return
    if(p.type!=='touch'&&e.buttons===0)return end(e)
    if(!p.other)return
    p.pad||=[p.owner,p.other].map(b=>({button:b,rect:b.getBoundingClientRect()}))
    const {clientX:x,clientY:y}=e
    const inside=({left,right,top,bottom},margin)=>
      x>=left-margin&&x<=right+margin&&y>=top-14&&y<=bottom+14
    // Keep the previous direction in the narrow divider to avoid jitter.
    // Further off the pad, coast or straighten up without needing to lift.
    const current=p.pad.find(b=>b.button===p.button)
    if(current&&inside(current.rect,3))return
    for(const {button,rect} of p.pad)if(inside(rect,0))return select(p,button)
    if(current&&!inside(current.rect,14))select(p,null)
  },{capture:true,passive:true})
  // Window capture also works if setPointerCapture failed.
  for(const event of ['pointerup','pointercancel'])win.addEventListener(event,end,true)
  // iOS can omit a pointer end. A native touch keeps its original target,
  // but its identifier need not match the pointer ID. Preserve other fingers.
  const owns=(b,t)=>t.target===b||b.contains?.(t.target)
  // Two fingers can start on one button, then slide to different pedals.
  // Match the original contact before they move. Older event streams
  // without a matching start retain the button-level fallback.
  win.addEventListener('touchstart',e=>{
    for(let i=0;i<e.changedTouches?.length;i++)for(const p of active.values()){
      const t=e.changedTouches[i]
      if(p.type==='touch'&&p.nativeId===undefined&&owns(p.owner,t)&&
        Math.hypot(t.clientX-p.x,t.clientY-p.y)<2){
        p.nativeId=t.identifier
        break
      }
    }
  },{capture:true,passive:true})
  function onButton(list,p){
    for(let i=0;i<list?.length;i++){
      const t=list[i]
      if(owns(p.owner,t)&&(p.nativeId===undefined||p.nativeId===t.identifier))return true
    }
    return false
  }
  function reconcile(e){
    for(const [id,p] of active)if(p.type==='touch'&&(!e.touches?.length||
      onButton(e.changedTouches,p)&&!onButton(e.touches,p)))release(id)
  }
  for(const event of ['touchend','touchcancel'])win.addEventListener(event,reconcile,{capture:true,passive:true})
  win.addEventListener('blur',interrupt)
  win.addEventListener('pagehide',interrupt)
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)interrupt()})
  // A suppressed long-press callout on a pad must not drop a held pedal.
  const gameSurface=e=>e.target.closest?.('#game, #hud, #show')
  doc.addEventListener('selectstart',e=>{if(gameSurface(e))e.preventDefault()},true)
  doc.addEventListener('contextmenu',e=>{
    if(gameSurface(e)){
      e.preventDefault()
      if(!e.target.closest('#touch'))interrupt()
    }
  },true)
  return {has:key=>any(p=>p.key===key),clear}
}
