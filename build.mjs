import {build} from 'esbuild'
import fs from 'node:fs'
const result = await build({entryPoints:['main.js'],bundle:true,loader:{'.png':'dataurl','.jpg':'dataurl'},write:false,format:'iife',target:'es2020',minify:true,legalComments:'inline'})
const read=p=>fs.readFileSync(p,'utf8')
let html=read('index.html').replace('/*CSS*/',()=>read('style.css')).replaceAll(/font-url\((.*?)\)/g,(_,family)=>{
  const path='node_modules/@fontsource/'+family.split('-latin')[0]+'/files/'+family+'.woff2'
  return 'url(data:font/woff2;base64,'+fs.readFileSync(path).toString('base64')+')'
})
html=html.replace('/*GAME*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('<!--licenses-->',()=>'<template>'+read('node_modules/three/LICENSE')+read('node_modules/@fontsource/barlow/LICENSE')+['places','architecture','downtown','elevation','roads','footprints'].map(name=>read('tools/'+name+'-sources.md').replaceAll('&','&amp;').replaceAll('<','&lt;')).join('\n\n')+'</template>')
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/Mount-Washington.html',html)
console.log('Game size',html.length)
