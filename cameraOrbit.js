// Only a pointer that started on the game canvas may turn the camera.
// Button presses and a second finger on the canvas keep their own lifetimes.
export function bindCameraOrbit(canvas,win,move){
  let owner=null
  function clear(){
    const p=owner
    owner=null
    try{if(p&&canvas.hasPointerCapture(p.id))canvas.releasePointerCapture(p.id)}catch{}
  }
  canvas.addEventListener('pointerdown',e=>{
    if(owner&&owner.id!==e.pointerId)return
    owner={id:e.pointerId,type:e.pointerType,x:e.clientX,y:e.clientY}
    try{canvas.setPointerCapture(e.pointerId)}catch{}
  })
  // Window listeners keep the drag working over the HUD without capture.
  win.addEventListener('pointermove',e=>{
    if(!owner||owner.id!==e.pointerId)return
    if(owner.type==='mouse'&&e.buttons===0)return clear()
    move(owner.x-e.clientX,e.clientY-owner.y)
    owner.x=e.clientX;owner.y=e.clientY
  },true)
  const end=e=>{if(owner?.id===e.pointerId)owner=null}
  canvas.addEventListener('lostpointercapture',end)
  for(const name of ['pointerup','pointercancel'])win.addEventListener(name,end,true)
  // Safari may omit a pointer end while a thumb still holds a button.
  const onCanvas=list=>Array.prototype.some.call(list??[],p=>p.target===canvas)
  for(const name of ['touchend','touchcancel'])win.addEventListener(name,e=>{
    if(owner?.type==='touch'&&(!e.touches?.length||
      onCanvas(e.changedTouches)&&!onCanvas(e.touches)))clear()
  },{capture:true,passive:true})
  return {clear,get active(){return !!owner}}
}
