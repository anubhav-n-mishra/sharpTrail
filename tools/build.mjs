import {build,context} from 'esbuild'
import {readFileSync,writeFileSync,cpSync,mkdirSync,existsSync} from 'node:fs'
const dev=process.argv.includes('--dev'),outdir=dev?'tmp/dev':'dist'
// A fresh checkout has no generated runtime. Prepare it before copying public/.
if(!existsSync('public/runtime/dotnet.js'))await import('./compiler.mjs')
const options={entryPoints:['src/main.jsx'],bundle:true,loader:{'.md':'text','.woff2':'file'},define:{'import.meta.env.PROD':String(!dev),'process.env.NODE_ENV':'"production"'},outdir,minify:!dev,format:'esm',splitting:true,chunkNames:'chunks/[name]-[hash]',assetNames:'fonts/[name]'}
mkdirSync(outdir,{recursive:true})
cpSync('public',outdir,{recursive:true})
writeFileSync(outdir+'/index.html',readFileSync('index.html','utf8').replace('/src/main.jsx','/main.js').replace('</head>','<link rel="stylesheet" href="/main.css"></head>'))
if(dev){
 const ctx=await context(options)
 await ctx.watch()
 await ctx.serve({host:'127.0.0.1',port:5173,servedir:outdir})
 console.log('SharpTrail at http://127.0.0.1:5173')
}else{
 const {metafile}=await build({...options,metafile:true})
 const {writeBrowserNotices}=await import('./notices.mjs')
 writeBrowserNotices(Object.keys(metafile.inputs))
 const {writeOfflineWorker}=await import('./offline.mjs')
 await writeOfflineWorker(Object.keys(metafile.outputs))
}
