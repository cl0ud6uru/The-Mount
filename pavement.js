// Tileable aggregate, dust and meandering repair seams. Pack the three scales
// in one map so the whole street network can still use a single material.
import * as T from 'three'
import {winterShader} from './christmas.js'

export const surface={stone:0,road:1,old:2,paint:3,brick:4,grass:5,gravel:6}

function pavementMap(){
  const n=1024
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=n
  const g=canvas.getContext('2d',{willReadFrequently:true})
  let seed=49853
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  g.fillStyle='white';g.fillRect(0,0,n,n)
  g.lineCap=g.lineJoin='round'
  // Wrap the branches over both seams, with a dusty edge around the tar.
  function crack(x,y,a,count,width,branch){
    const points=new Path2D()
    points.moveTo(x,y)
    for(let k=0;k<count;k++){
      const step=2+rand()*8
      a+=(rand()-.5)*.69
      x+=step*Math.cos(a)+(rand()-.5)*3
      y+=step*Math.sin(a)+(rand()-.5)*3
      points.lineTo(x,y)
      if(branch&&rand()<.067)crack(x,y,a+(rand()<.5?1:-1),4+rand()*19,width*.55,false)
    }
    for(const dx of [-n,0,n])for(const dy of [-n,0,n]){
      g.setTransform(1,0,0,1,dx,dy)
      g.strokeStyle='rgba(24,20,18,.18)';g.lineWidth=width*3;g.stroke(points)
      g.strokeStyle='rgba(15,10,8,.79)';g.lineWidth=width;g.stroke(points)
    }
  }
  for(let i=0;i<44;i++)crack(rand()*n,rand()*n,rand()*6.28,12+rand()*57,.49+1.36*rand(),true)
  const im=g.getImageData(0,0,n,n),pixels=im.data
  for(let k=0;k<pixels.length;k+=4){
    pixels[k+2]=pixels[k]
    pixels[k]=128+(rand()+rand()+rand()-1.5)*84
    pixels[k+1]=128
  }
  // Interpolate across power-of-two grids; avoid abrupt changes at tile edges.
  for(const [cells,weight] of [[8,84],[32,59],[128,38],[256,34]]){
    const v=Float32Array.from({length:cells*cells},()=>rand()-.5)
    for(let y=0;y<n;y++){
      const b=y*cells/n,j=Math.floor(b),t=b-j,lo=j*cells,hi=((j+1)%cells)*cells
      for(let x=0;x<n;x++){
        const a=x*cells/n,i=Math.floor(a),r=(i+1)%cells,s=a-i
        pixels[(y*n+x)*4+1]+=weight*((1-t)*(v[lo+i]*(1-s)+v[lo+r]*s)+t*(v[hi+i]*(1-s)+v[hi+r]*s))
      }
    }
  }
  g.putImageData(im,0,0)
  const map=new T.CanvasTexture(canvas)
  map.wrapT=map.wrapS=T.RepeatWrapping
  map.anisotropy=8
  return map
}

export function streetMaterial(){
  const material=new T.MeshLambertMaterial({map:pavementMap(),vertexColors:true,side:T.DoubleSide})
  material.userData.worldUV=true
  material.onBeforeCompile=shader=>{
    winterShader(shader)
    shader.vertexShader='attribute float surface; varying float finish;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vMapUv=position.xz;
      finish=surface;
    `)
    shader.fragmentShader='varying float finish;\n'+shader.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=vMapUv;
      vec3 detail=texture2D(map,p*.086).rgb;
      vec3 broad=texture2D(map,p.yx*.034+vec2(.11,.43)).rgb;
      float grit=detail.r-.5;
      float stain=(detail.g-.5)*.52+(broad.g-.5)*.66;
      float fissure=1.-detail.b*broad.b;
      float fade=1.+grit*.53+stain;
      if(finish<.5){
        fade=1.+grit*.35+stain*.54;
      }else if(finish<2.5){
        float age=finish-1.;
        float damage=smoothstep(.24,.61,broad.g);
        fade*=1.-fissure*(.22+age*.40)*damage;
        fade+=age*(.33*stain+.08*grit);
      }else if(finish<3.5){
        // Scuffed thermoplastic paint. The cracks continue through the stripe.
        fade*=.96-.49*fissure-.48*(1.-smoothstep(.14,.39,detail.g+grit*.47));
      }else if(finish<4.5){
        vec2 blocks=mat2(.8996,-.4368,.4368,.8996)*p/vec2(.236,.112);
        float pixel=max(fwidth(blocks.x),fwidth(blocks.y));
        blocks.x+=.5*mod(floor(blocks.y),2.);
        vec2 gap=abs(fract(blocks)-.5);
        float mortar=smoothstep(.44,.49,max(gap.x,gap.y));
        float tone=fract(sin(dot(floor(blocks),vec2(1.52,7.31)))*119.73);
        fade*=1.+(.27*(tone-.5)-.42*mortar)*(1.-smoothstep(.24,1.5,pixel));
      }else if(finish>5.5){
        // Loose stone. Magnify the existing aggregate without the tar seams.
        vec2 pebbles=texture2D(map,p*.028).rg-.5;
        fade=1.+grit*.86+pebbles.r*.87+pebbles.g*.68+stain*.78;
        if(winter){
          float dust=smoothstep(-.11,.19,stain+pebbles.g*.6);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.81,.91),.07+.48*dust);
        }
      }else if(winter){
        // Match the dusting on the surrounding lawns along raised grass verges.
        float cover=smoothstep(-.26,.11,stain+.25*grit);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.81,.91),.36+.6*cover);
        fade=1.+grit*.22+stain*.24;
      }else{
        fade=1.+grit*1.06+stain*1.45;
      }
      diffuseColor.rgb*=max(.22,fade);
    `)
  }
  return material
}
