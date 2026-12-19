import * as T from 'three'

// Fictional scenery on the simulated road network, not a real-camera overlay.
export const flockCameraSites=[
  [104.12,105.66,-.45281],[-422.1,-833.32,1.90295],
  [428.93,-11.79,.99064],[-275.41,762.67,.49523],
  [-685.48,-1727.18,1.39926],[681.94,405.47,2.09601],
  [1508.95,2015.3,2.3119],
]
export const flockLookDistance=160
function satiricalBadge(){
  const canvas=document.createElement('canvas')
  canvas.width=320;canvas.height=320
  const ctx=canvas.getContext('2d')
  ctx.translate(160,160)
  ctx.fillStyle='#111e20';ctx.strokeStyle='#f2bd73';ctx.lineWidth=8
  ctx.beginPath();ctx.moveTo(-118,-96);ctx.lineTo(118,-96);ctx.quadraticCurveTo(139,-96,139,-75)
  ctx.lineTo(139,61);ctx.quadraticCurveTo(139,77,123,77);ctx.lineTo(24,77)
  ctx.lineTo(0,114);ctx.lineTo(-24,77);ctx.lineTo(-123,77);ctx.quadraticCurveTo(-139,77,-139,61)
  ctx.lineTo(-139,-75);ctx.quadraticCurveTo(-139,-96,-118,-96);ctx.closePath();ctx.fill();ctx.stroke()
  ctx.fillStyle='#f5c983';ctx.beginPath();ctx.moveTo(-77,-25);ctx.quadraticCurveTo(0,-91,77,-25)
  ctx.quadraticCurveTo(0,41,-77,-25);ctx.fill()
  ctx.fillStyle='#102525';ctx.beginPath();ctx.arc(0,-25,24,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#f99767';ctx.beginPath();ctx.arc(0,-25,9,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#f5c983';ctx.font='900 28px sans-serif';ctx.textAlign='center';ctx.fillText('BIG BROTHER',0,41)
  ctx.font='700 19px monospace';ctx.fillText('1984 • NICE PLATE',0,65)
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
  return texture
}

export function addFlockCameras(scene,makeBadge=satiricalBadge){
  const poleGeo=new T.CylinderGeometry(.043,.064,3.15,7)
  const boxGeo=new T.BoxGeometry(1,1,1)
  const lensGeo=new T.CylinderGeometry(.066,.066,.038,12)
  const steel=new T.MeshStandardMaterial({color:0x374147,roughness:.83})
  const cameraShell=new T.MeshStandardMaterial({color:0x19252a,roughness:.63})
  const solar=new T.MeshStandardMaterial({color:0x203953,metalness:.25,roughness:.42})
  const glass=new T.MeshStandardMaterial({color:0x224951,roughness:.2,metalness:.55})
  const marker=new T.SpriteMaterial({map:makeBadge(),depthWrite:false,toneMapped:false})
  const units=flockCameraSites.map(([x,z,angle],i)=>{
    const base=new T.Group()
    base.name='Fictional plate reader '+(i+1);base.position.set(x,0,z);base.rotation.y=angle
    const mesh=(geo,material,x,y,z,w=1,h=1,d=1)=>{
      const object=new T.Mesh(geo,material);object.position.set(x,y,z);object.scale.set(w,h,d);base.add(object);return object
    }
    mesh(poleGeo,steel,0,1.57,0)
    mesh(boxGeo,steel,0,3,0, .18,.15,.19)
    mesh(boxGeo,cameraShell,0,2.98,.15,.22,.21,.29)
    const lens=mesh(lensGeo,glass,0,2.98,.302);lens.rotation.x=Math.PI/2
    const panel=mesh(boxGeo,solar,0,3.3,-.08,.5,.053,.64);panel.rotation.x=.25
    const badge=new T.Sprite(marker);badge.position.set(0,4.98,0);badge.scale.set(4.35,4.35,1);base.add(badge)
    base.visible=false;scene.add(base)
    return {base,badge,x,z}
  })
  return (dt,player)=>{
    if(!player)return
    for(const {base,badge,x,z} of units){
      const d2=(player.x-x)**2+(player.z-z)**2
      base.visible=d2<flockLookDistance**2
      badge.visible=d2<120**2
    }
  }
}
