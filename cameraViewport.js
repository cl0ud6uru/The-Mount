// The visible canvas is the projection surface. The browser can announce
// rotation before layout finishes, or resize its toolbars without rotating.
export function observeViewport(canvas,win,resize){
  win.addEventListener('resize',resize)
  win.addEventListener('orientationchange',resize)
  win.visualViewport?.addEventListener('resize',resize)
  if(win.ResizeObserver)new win.ResizeObserver(resize).observe(canvas)
}

// Hold a useful horizontal field of view on narrow phones and limit
// peripheral distortion on extra-wide ones. Three takes a vertical FOV.
export function cameraFraming(aspect,mobile,screenHeight){
  if(!mobile)return aspect<1?{fov:73,distance:1.35,height:1.17,tilt:0}:{fov:58,distance:1,height:1,tilt:0}
  const radians=Math.PI/180
  const halfWidth=Math.max(Math.tan(24*radians),Math.min(Math.tan(50*radians),aspect*Math.tan(29*radians)))
  const fov=Math.max(50,Math.min(88,2*Math.atan(halfWidth/aspect)/radians))
  // Scale height and distance together to preserve the angle to the car.
  const distance=1+.3*Math.max(0,Math.min(1,(1-aspect)/.54))
  // Keep the player above the center touch control when Safari shows its bars.
  const tilt=Math.min(.12,Math.max(0,(430-screenHeight)*.001))
  return {fov,distance,height:distance,tilt}
}
