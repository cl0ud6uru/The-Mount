import * as T from 'three'
import {winter} from './christmas.js'

export function addSnow(scene){
  const count=6800,geometry=new T.BufferGeometry()
  let seed=1225
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from({length:count*3},random),3))
  geometry.setAttribute('flake',new T.BufferAttribute(Float32Array.from({length:count},random),1))

  // Wrap a single field around the camera. Subtract its world position before
  // wrapping so driving through the snow leaves each flake on its own path.
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{time:{value:0},heightPx:{value:0}},
    vertexShader:`
      uniform float time, heightPx;
      attribute float flake;
      varying float opacity;
      void main(){
        float phase = position.x*93. + position.z*47. + time*(1.2 + flake);
        vec2 wind = vec2(.43, .14)*time + vec2(.52, -.28)*sin(time*.62);
        vec2 drift = wind + .17*vec2(sin(phase), cos(phase*.73));
        vec3 p;
        p.xz = mod(position.xz*36. + drift - modelMatrix[3].xz + 18., 36.) - 18.;
        p.y = mod(position.y*22. - time*(.86 + flake*.86), 22.);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;

        float depth = max(1., -view.z);
        float diameter = (.018 + .045*flake)*heightPx*.5*projectionMatrix[1][1]/depth;
        gl_PointSize = clamp(diameter, 2., max(3., heightPx*.011));
        opacity = (.64 + .29*flake)*smoothstep(1., 3., depth);
        opacity *= smoothstep(0., .28, p.y)*(1. - smoothstep(19., 22., p.y));
        opacity *= 1. - smoothstep(12., 18., length(p.xz));
      }
    `,
    fragmentShader:`
      varying float opacity;
      void main(){
        vec2 uv = gl_PointCoord*2. - 1.;
        float alpha = opacity*(1. - smoothstep(.09, 1., dot(uv, uv)));
        gl_FragColor = vec4(.94, .98, 1., alpha);
        #include <colorspace_fragment>
      }
    `
  })
  const snow=new T.Points(geometry,material),size=new T.Vector2()
  snow.name='Snowfall'
  snow.frustumCulled=false
  snow.renderOrder=1
  snow.onBeforeRender=renderer=>{
    material.uniforms.heightPx.value=renderer.getDrawingBufferSize(size).y
  }
  scene.add(snow)
  return (camera,elapsed,performanceMode)=>{
    snow.visible=winter.value
    if(!snow.visible)return
    snow.position.set(camera.position.x,0,camera.position.z)
    material.uniforms.time.value=elapsed
    geometry.setDrawRange(0,performanceMode?count/2:count)
  }
}
