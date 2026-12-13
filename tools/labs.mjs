import {createServer} from 'vite'
import {chromium} from 'playwright-core'
import { build } from 'esbuild'
import assert from 'node:assert/strict'
await build({entryPoints:['src/course.js'],outfile:'tmp/course.mjs',bundle:true,format:'esm',loader:{'.md':'text'}})
const {challenges,lessons,projects}=await import('../tmp/course.mjs')
assert.equal(lessons.length,90)
assert.equal(challenges.length,18)
assert.equal(projects.length,7)
assert(projects.every(p=>p.title&&p.brief&&p.steps.length))
const labs=lessons.map(({code,input,answer})=>({code,input,answer}))
for(const c of challenges)for(const [input,answer] of c.cases)labs.push({input,answer,code:c.solution})
const server=await createServer({server:{port:5374,watch:null}})
await server.listen()
const b=await chromium.launch({channel:process.env.TRAIL_BROWSER||'chrome'})
try{
const p=await b.newPage()
await p.goto(server.resolvedUrls.local[0]+'mark.svg')
const failed=await p.evaluate(async labs=>{
const engine=(await import('/src/engine.js')).createEngine()
const failures=[]
for(let [i,lab] of labs.entries()){
if(i&&i%35===0)engine.stop()
const res=await engine.send({files:{'Program.cs':lab.code},input:lab.input})
if(!res.ok||res.output.trim()!==lab.answer) failures.push([i+1,lab.answer,res])
if(failures.length>10) break
}
return failures},labs)
if(failed.length){
 console.error(JSON.stringify(failed))
 process.exitCode=1
}
else console.log(labs.length+' examples passed')
}finally{await b.close();await server.close()}
