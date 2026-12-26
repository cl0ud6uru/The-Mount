// One low-resolution environment strip for all the shopfronts. The reflection
// moves with the eye, including across the faceted sweep of the bank entrance.
// No live reflection camera, readback, or separate glass draw calls.
import * as THREE from 'three'
import {winterShader} from './christmas.js'

function streetscape(){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=256
  const ctx=canvas.getContext('2d')
  let seed=315
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const sky=ctx.createLinearGradient(0,0,0,256)
  for(const [s,c] of [[0,'#93bce3'],[.46,'#f0e8d6'],[.503,'#c9c7ac'],[.505,'#626552'],[.57,'#91918a'],[1,'#77776c']])sky.addColorStop(s,c)
  ctx.fillStyle=sky;ctx.fillRect(0,0,1024,256)
  function block(x,y,w,h,color){
    ctx.fillStyle=color;ctx.fillRect(x,y,w,h)
  }
  for(let x=6;x<1000;x+=55+rand()*80){
    const h=7+rand()*10
    block(x,128-h,45,h,'#8a7969')
    block(x,127-h,45,3,'#494e4b')
    for(let i=0;i<5;i++)block(x+i*8+2,119,6,8,'#363f40')
  }
  for(let i=0;i<48;i++){
    const x=24+rand()*975,y=118-rand()*14,r=6+rand()*8
    block(x,114,1,16,'#3f382c')
    for(let j=0;j<40;j++){
      ctx.fillStyle=j<15?'#3f4d33':'#56673dad'
      ctx.beginPath();ctx.arc(x+(rand()-.5)*r*1.6,y+(rand()-.5)*r*1.3,1+rand()*r*.45,0,Math.PI*2);ctx.fill()
    }
  }
  for(let i=0;i<22;i++){
    const x=18+rand()*972
    block(x,129,15,5,['#3b464e','#beb6ae','#69594f'][i%3])
    block(x+3,126,9,4,'#394246')
  }
  const map=new THREE.CanvasTexture(canvas)
  map.wrapS=THREE.RepeatWrapping
  map.colorSpace=THREE.SRGBColorSpace
  return map
}

export function buildingMaterial(atlas,glass,door,smoked,plain,sash){
  const material=new THREE.MeshLambertMaterial({map:atlas,vertexColors:true})
  const environment=streetscape()
  material.onBeforeCompile=shader=>{
    winterShader(shader,'vertexShader')
    shader.uniforms.streetReflection={value:environment}
    // Snow clings to upper, upward-facing surfaces. Retain the roof texture.
    shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`
      #include <color_vertex>
      float cover=smoothstep(.54,.97,normal.y)*smoothstep(2.1,2.8,position.y);
      if(winter)vColor.rgb=mix(vColor.rgb,vec3(.84,.91,1.),cover*.82);
    `)
    shader.fragmentShader='uniform sampler2D streetReflection;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 cell=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(8.,${8*atlas.image.height/atlas.image.width}.));
      float tileId=cell.x+8.*cell.y;
      if(tileId==${glass}. || tileId==${door}. || tileId==${smoked}. || tileId==${sash}. || (tileId>=${plain}.&&tileId<=85.)){
        vec3 eye=normalize(vViewPosition);
        vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
        vec2 t=vec2(atan(ray.x,ray.z)*.159155+.5, .5+.625*ray.y);
        vec3 reflected=texture2D(streetReflection,t).rgb;
        float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
        // Preserve black frame members and the lettering on entrance doors.
        float mask=smoothstep(.012,.029,sampledDiffuseColor.r)*(1.-smoothstep(.38,.66,sampledDiffuseColor.r));
        float strength=tileId==${smoked}.?.124:.196;
        outgoingLight+=reflected*vec3(.79,.927,1.01)*mask*(strength+.19*grazing);
      }
      #include <opaque_fragment>
    `)
  }
  return material
}
