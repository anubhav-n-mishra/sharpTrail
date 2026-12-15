import guides from '../src/labGuides.json' with {type:'json'}
import {teachingTopics,topics,quizFor,sections} from '../src/fundamentals.js'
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
assert.equal(guides.length,lessons.length)
for(const [i,g] of guides.entries()){
  assert(g.trace && g.solution && (g.code!==lessons[i].code || lessons[i].input))
  labs.push({code:g.code,input:'',answer:g.answer})
}
for(const c of challenges)for(const [input,answer] of c.cases)labs.push({input,answer,code:c.solution})
assert.equal(topics.length,42)
assert.equal(new Set(teachingTopics.map(t=>t.id)).size,43)
const expectedTopics=`visual-studio compilation types arrays console classes methods constructors
expression-constructors primary-constructors structs enums boxing access properties
auto-properties field-properties indexers static-state static-methods ref out params
overloads constructor-overloads this-chain ownership association inheritance protected
base-chain overriding dispatch abstract interfaces explicit-interface sealed debugger
mstest xunit analyzers sonarqube bank-accounts`.split(/\s+/)
assert.deepEqual(teachingTopics.map(t=>t.id),expectedTopics)
const positions=new Set()
const invalid=[]
for(const topic of teachingTopics){
  assert(lessons[topic.lesson])
  if(topic!==teachingTopics.at(-1))assert(sections.includes(topic.section))
  for(const field of ['title','what','how','syntax','trap','exercise','solution','reference'])assert(topic[field],topic.id+' '+field)
  const quiz=quizFor(topic)
  assert.equal(new Set(quiz.options).size,4,topic.id)
  assert(quiz.options.includes(quiz.correct)&&quiz.reason)
  positions.add(quiz.options.indexOf(quiz.correct))
  for(const example of [topic,topic.variant]){
    assert(example.code&&example.answer)
    labs.push({code:example.code,input:example.input??'',answer:example.answer})
  }
  if(topic.mistake){
    assert.equal(quiz.correct,topic.mistake.diagnostic??topic.mistake.runtimeError)
    invalid.push(topic.mistake)
  }else assert.equal(quiz.correct,topic.quiz.correct)
}
assert.equal(positions.size,4)
const server=await createServer({server:{port:5374,watch:null}})
await server.listen()
const b=await chromium.launch({channel:process.env.TRAIL_BROWSER||'chrome'})
try{
const p=await b.newPage()
await p.goto(server.resolvedUrls.local[0]+'mark.svg')
const failed=await p.evaluate(async ({labs,invalid})=>{
const engine=(await import('/src/engine.js')).createEngine()
const failures=[]
for(let [i,lab] of labs.entries()){
if(i&&i%35===0)engine.stop()
const res=await engine.send({files:{'Program.cs':lab.code},input:lab.input})
if(!res.ok||res.output.trim()!==lab.answer) failures.push([i+1,lab.answer,res])
if(failures.length>10) break
}
engine.stop()
for(const example of invalid){
  const res=await engine.send({files:{'Program.cs':example.code},input:''})
  const expected=example.diagnostic?res.diagnostics?.some(d=>d.includes('error '+example.diagnostic+':')):res.error?.includes(example.runtimeError)
  if(res.ok||!expected)failures.push([example,res])
}
engine.stop()
return failures},{labs,invalid})
if(failed.length){
 console.error(JSON.stringify(failed))
 process.exitCode=1
}
else console.log(labs.length+' runnable cases and '+invalid.length+' intentional errors passed')
}finally{await b.close();await server.close()}
