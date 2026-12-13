import {readdirSync,writeFileSync,readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import sharp from 'sharp'
export async function writeOfflineWorker(outputs){
if(!existsSync('public/runtime/dotnet.js'))throw Error('Run npm run compiler before building the app.')
for(const size of [192,512])await sharp('public/mark.svg').resize(size).png().toFile('dist/icon-'+size+'.png')
// Repeated builds leave old fingerprinted assets on disk. Cache only this
// bundle and the assemblies referenced by the current .NET boot manifest.
const boot=readFileSync('dist/runtime/dotnet.js','utf8')
const runtime=readdirSync('public/runtime',{recursive:true,withFileTypes:true})
 .filter(d=>d.isFile()&&(d.name==='dotnet.js'||d.name==='notices.txt'||d.name.endsWith('.rtf')||boot.includes('"'+d.name+'"')))
 .map(d=>(d.parentPath+'/'+d.name).replaceAll('\\','/').slice('public'.length))
const shell=['/index.html','/icon-192.png','/icon-512.png',
 ...readdirSync('dist/licenses').map(name=>'/licenses/'+name),
 ...readdirSync('public',{withFileTypes:true}).filter(d=>d.isFile()).map(d=>'/'+d.name),
 ...outputs.map(path=>path.replaceAll('\\','/').slice('dist'.length))]
function fingerprint(files){
 const hash=createHash('sha256')
 for(const file of files.sort())hash.update(file).update(readFileSync('dist'+file))
 return hash.digest('hex').slice(0,12)
}
const version='sharptrail-'+fingerprint(shell)
const compiler='sharptrail-compiler-'+fingerprint(runtime)
writeFileSync('dist/sw.js',`
const version='${version}', compiler='${compiler}'
const shell=${JSON.stringify(shell)}, runtime=${JSON.stringify(runtime)}
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll([...shell,'/'])))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sharptrail-')&&k!==version&&k!==compiler).map(k=>caches.delete(k))))]))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const cacheName=runtime.includes(u.pathname)?compiler:version
 if(cacheName===version&&u.pathname!=='/'&&!shell.includes(u.pathname))return
 e.respondWith(caches.match(u.pathname,{cacheName}).then(r=>r||fetch(e.request)))
}
self.onmessage=e=>{
 if(e.data!=='cache-runtime')return
 e.waitUntil(caches.open(compiler).then(c=>c.addAll(runtime)).then(()=>e.ports[0].postMessage('Ready offline')).catch(()=>e.ports[0].postMessage('Retry download')))
}
`)
}

