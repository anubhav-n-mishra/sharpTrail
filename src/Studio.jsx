import React,{useState,useEffect,useLayoutEffect,useRef,useMemo,useId} from 'react'
import {EditorView,keymap,lineNumbers,highlightActiveLine,drawSelection,highlightActiveLineGutter,hoverTooltip} from '@codemirror/view'
import {EditorState} from '@codemirror/state'
import {StreamLanguage,syntaxHighlighting,HighlightStyle,bracketMatching,indentOnInput} from '@codemirror/language'
import {tags as t} from '@lezer/highlight'
import {csharp} from '@codemirror/legacy-modes/mode/clike'
import {history,historyKeymap,defaultKeymap,indentWithTab} from '@codemirror/commands'
import {searchKeymap} from '@codemirror/search'
import {autocompletion,completionKeymap,closeBrackets,closeBracketsKeymap} from '@codemirror/autocomplete'
import {Play,Square,RotateCcw,Copy,Download,FilePlus2,Trash2,Maximize,Minimize,FolderOpen,Hammer,CheckCheck,FileCode2,ChevronRight,PenLine} from 'lucide-react'
import {useApp,exportProject} from './state'
import {SolutionPlayground} from './SolutionPlayground'
import {createEngine} from './engine'
import {FindPanel,SymbolPanel} from './Navigation'
const styles=HighlightStyle.define([
 {tag:[t.keyword,t.modifier,t.bool],color:'#c1a0ff'},
 {tag:[t.typeName,t.className,t.standard(t.variableName)],color:'#67e0d3'},
 {tag:[t.string,t.special(t.string)],color:'#f1ba91'},
 {tag:t.number,color:'#c2e9a7'},
 {tag:t.comment,color:'#90a5a0',fontStyle:'italic'},
 {tag:[t.function(t.variableName),t.propertyName],color:'#ffe194'}
])
const basics='Console Console.WriteLine Console.ReadLine string int var decimal bool true false double List Dictionary HashSet public private void class record static return namespace using foreach for while if else async await Task new null'.split(' ').map(label=>({label}))
function Code({source,change,active,run,complete,editor,states,inspect,hover}){
 const ref=useRef(),current=useRef()
 current.current={change,run,complete,inspect,hover}
 useLayoutEffect(()=>{
 async function suggestions(ctx){
 const prefix=ctx.matchBefore(/[\w]*$/)
 if(!prefix)return null
 const pos=prefix.from
 if(pos&&ctx.state.sliceDoc(pos-1,pos)==='.'){
 const results=await current.current.complete(pos)
 if(Array.isArray(results))return {from:pos,options:results,validFor:/^\w*$/}
 }
 if(!ctx.explicit&&prefix.text.length<2)return null
 return {from:pos,options:basics,validFor:/^\w*$/}
 }
 const tip=hoverTooltip(async(view,pos,side)=>{
   const word=view.state.wordAt(pos)
   if(!word || (pos===word.from&&side<0) || (pos===word.to&&side>0))return null
   const info=await current.current.hover(word.from)
   if(!info?.signature)return null
   return {pos:word.from,end:word.to,above:true,create(){
     const dom=document.createElement('div')
     dom.className='signature'
     dom.textContent=info.kind+' · '+info.signature
     return {dom}
   }}
 },{hoverTime:500})
 const state=states.current.get(active)??EditorState.create({doc:source,extensions:[
 EditorView.contentAttributes.of({'aria-label':'C# source','spellcheck':'false'}),EditorView.theme({},{dark:true}),
 lineNumbers(),history(),drawSelection(),highlightActiveLine(),highlightActiveLineGutter(),StreamLanguage.define(csharp),syntaxHighlighting(styles),bracketMatching(),indentOnInput(),closeBrackets(),autocompletion({override:[suggestions]}),tip,
 keymap.of([
   {key:'Mod-Enter',run:()=>{current.current.run();return true}},
   {key:'F12',run:()=>{current.current.inspect(true);return true}},
   {key:'Shift-F12',run:()=>{current.current.inspect();return true}},
   ...completionKeymap,...closeBracketsKeymap,...defaultKeymap,...historyKeymap,...searchKeymap,indentWithTab]),
 EditorView.updateListener.of(update=>{if(update.docChanged)current.current.change(update.state.doc.toString())})]})
 const view=new EditorView({parent:ref.current,state})
 editor.current=view
 return ()=>{states.current.set(active,view.state);view.destroy();editor.current=null}
 },[active])
 return <div ref={ref} className="source"/>
}
const messages={CS1002:'Look for a missing semicolon at the end of this statement.',CS0103:'Check capitalization, spelling and whether the variable is in scope.',CS0029:'The value and its destination have different types. Check for a missing conversion.',CS1513:'A block needs its closing brace.',CS8602:'This expression could be null. Check the value before accessing a member.',CS5001:'Add top-level statements in Program.cs or define a static Main method.'}
export default function Workspace(props){
 return props.workspace==='sandbox'?<SolutionPlayground Editor={Studio} {...props}/>:<Studio {...props}/>
}

function Studio({workspace,start,input='',challenge,readme,imported,updateImported,exportImported}){
 const {s,act,notify}=useApp()
 const initial=useMemo(()=>({files:{'Program.cs':start},input}),[start,input])
 const data=imported??s.work[workspace]??initial
 const firstFile=Object.keys(imported?.files??initial.files).find(name=>name==='Program.cs')??Object.keys(imported?.files??initial.files)[0]
 const {files}=data
 const [active,select]=useState(firstFile),[busy,setBusy]=useState(false),[panel,show]=useState('Output'),[result,setResult]=useState(null),[full,expand]=useState(false),[tree,toggle]=useState(()=>workspace==='sandbox'&&matchMedia('(min-width: 701px)').matches)
 const editor=useRef(),engine=useMemo(()=>createEngine(),[]),running=useRef(false)
 const newFileDialog=useRef(),fileNameInput=useRef(),fileNameId=useId()
 const [fileName,setFileName]=useState('Helper.cs'),[fileNameError,setFileNameError]=useState('')
 const states=useRef(new Map()),inspectionId=useRef(0)
 const [target,move]=useState(null),[inspection,report]=useState(null)
 const [search,updateSearch]=useState({query:'',matchCase:false,request:0})
 useLayoutEffect(()=>{
   if(!target)return
   const view=editor.current,doc=view.state.doc
   const line=doc.line(Math.min(doc.lines,target.line))
   const anchor=Math.min(line.to,line.from+target.column-1)
   view.dispatch({selection:{anchor,head:Math.min(line.to,anchor+(target.length||0))},scrollIntoView:true})
   view.focus()
 },[target])
 useLayoutEffect(()=>{inspectionId.current++;report(null)},[files])
 useEffect(()=>{const esc=e=>{if(e.key==='Escape'&&!newFileDialog.current?.open)expand(false)};window.addEventListener('keydown',esc);return()=>{engine.stop();window.removeEventListener('keydown',esc)}},[])
 function patch(p){if(imported)return updateImported(p);act(old=>({work:{...old.work,[workspace]:{...(old.work[workspace]??data),...p}}}))}
 const names=Object.keys(files)
 function openNewFile(){
   newFileDialog.current.showModal()
   fileNameInput.current.focus()
   fileNameInput.current.select()
 }
 function createFile(e){
   e.preventDefault()
   const entered=fileName.trim()
   const name=entered.endsWith('.cs')?entered:entered+'.cs'
   if(!/^[a-zA-Z_]\w*\.cs$/.test(name)||names.some(file=>file.toLowerCase()===name.toLowerCase())){
     setFileNameError('Enter a unique C# file name such as Book.cs.')
     fileNameInput.current.focus()
     return
   }
   states.current.delete(name)
   patch({files:{...files,[name]:'public class '+name.slice(0,-3)+'\n{\n}\n'}})
   select(name)
   newFileDialog.current.close()
 }
 function fileOp(op){
 let next={...files}
 if(op==='delete'){
 if(!confirm('Delete '+active+'?'))return
 delete next[active];select(firstFile)
 }else{
 const slash=active.lastIndexOf('/')+1
 let name=prompt('Rename file',active.slice(slash))?.trim()
 if(!name||name===active.slice(slash))return
 if(!name.endsWith('.cs'))name+='.cs'
 if(!/^[a-zA-Z_]\w*\.cs$/.test(name)||names.some(f=>f.toLowerCase()===(active.slice(0,slash)+name).toLowerCase()))return notify('Use a unique C# file name such as Book.cs.')
 name=active.slice(0,slash)+name
 next[name]=next[active]
 states.current.delete(name)
 states.current.set(name,editor.current.state)
 delete next[active]
 select(name)
 }
 patch({files:next})
 }
 function replace(text){const ed=editor.current;ed.dispatch({changes:{from:0,to:ed.state.doc.length,insert:text}})}
 async function run(mode='run'){
 if(imported?.restriction)return notify(imported.restriction)
 if(running.current)return
 inspectionId.current++
 running.current=true;setBusy(true);show('Output');setResult(null)
 let result
 if(mode==='test'){
 let tests=[]
 for(const [i,o] of challenge.cases){
 const res=await engine.send({files,input:i,mode:'run'})
 if(!res.ok){result=res;break}
 tests.push({i,o,actual:res.output.trim(),pass:res.output.trim()===o})
 }
 if(!result){
 let ok=tests.every(t=>t.pass)
 result={ok,output:tests.map(t=>(t.pass?'✓':'✗')+'  Input '+t.i+'  →  '+(t.actual||'(empty)')+(t.pass?'':'  (expected '+t.o+')')).join('\n')+'\n\n'+tests.filter(t=>t.pass).length+' / '+tests.length+' passed'}
 if(ok)act(old=>({solved:[...new Set([...old.solved,challenge.id])]}),true)
 }
 }else result=await engine.send({files,input:data.input,mode})
 running.current=false;setBusy(false);setResult({...result,mode});show(!result.ok&&result.diagnostics?.length?'Problems':'Output')
 }
 const errors=result?.diagnostics||[]
 function jump({file,line,column,length}){
   if(!Object.hasOwn(files,file))return
   select(file)
   move({line,column,length})
 }
 function jumpDiagnostic(d){
 const match=d.match(/^(.+\.cs)\((\d+),(\d+)\)/i)
 if(match)jump({file:match[1],line:+match[2],column:+match[3]})
 }
 function find(){
   inspectionId.current++
   const state=editor.current.state,{from,to}=state.selection.main
   const selection=state.sliceDoc(from,to)
   updateSearch(prev=>({...prev,query:selection&&!selection.includes('\n')?selection:prev.query,request:prev.request+1}))
   show('Find')
 }
 async function inspect(definition=false){
   if(running.current)return
   const id=++inspectionId.current
   const view=editor.current,pos=view.state.selection.main.from
   show('Symbol')
   report({files,message:'Looking up the symbol in this project…'})
   const symbol=await engine.send({mode:'inspect',files,file:active,pos})
   if(id!==inspectionId.current||editor.current!==view)return
   if(!symbol?.signature){
     report({files,message:symbol?.error||'Place the cursor on a C# name. Press F12 for its definition or Shift+F12 for references.'})
     return
   }
   report({files,symbol})
   if(definition&&view.state.selection.main.from===pos&&symbol.definitions.length)jump(symbol.definitions[0])
 }
 function switchPanel(tab){
   if(tab==='Find')return find()
   if(tab==='Symbol')return inspect()
   inspectionId.current++
   show(tab)
 }
 return <section className={'studio '+(full?'full':'')} onKeyDownCapture={e=>{
   if(newFileDialog.current?.open)return
   if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='f'){
     e.preventDefault()
     e.stopPropagation()
     find()
   }
 }}>
 <dialog ref={newFileDialog} className="newFileDialog" aria-label="New C# file"
   onClose={()=>{setFileName('Helper.cs');setFileNameError('')}}>
   <form onSubmit={createFile}>
     <h3>New C# file</h3>
     <label htmlFor={fileNameId}>File name</label>
     <input ref={fileNameInput} id={fileNameId} value={fileName}
       aria-invalid={!!fileNameError} aria-describedby={fileNameError?fileNameId+'-error':undefined}
       onChange={e=>{setFileName(e.target.value);setFileNameError('')}}/>
     {fileNameError&&<div className="fileNameError" id={fileNameId+'-error'} role="alert">{fileNameError}</div>}
     <div className="newFileActions">
       <button type="button" onClick={()=>newFileDialog.current.close()}>Cancel</button>
       <button type="submit" className="run">Create file</button>
     </div>
   </form>
 </dialog>
 <div className="editBar">
 <button title="Solution Explorer" aria-expanded={tree} onClick={()=>toggle(!tree)}><FolderOpen/></button><span className="grow">SharpTrail <ChevronRight/> C# 14</span>
 <button title="Copy code" onClick={async()=>{try{await navigator.clipboard.writeText(files[active]);notify('Copied')}catch{notify('Clipboard unavailable')}}}><Copy/></button>
 {!imported&&<button title="Reset current file" onClick={()=>{if(confirm('Reset this file? Undo with Ctrl+Z.'))replace(active==='Program.cs'?start:'')}}><RotateCcw/></button>}
 <button title="Export .NET project" onClick={()=>exportImported?exportImported():exportProject(files,readme)}><Download/></button>
 <button title={full?'Exit full screen':'Full screen'} onClick={()=>expand(!full)}>{full?<Minimize/>:<Maximize/>}</button>
 </div>
 <div className="workspace">
 {tree&&<aside><small>EXPLORER</small><b><ChevronRight/>SharpTrail</b>{names.map(n=><button key={n} className={active===n?'chosen':''} onClick={()=>select(n)}><FileCode2/>{n}</button>)}
 <button onClick={openNewFile}><FilePlus2/>New file</button></aside>}
 <div className="files"><div className="fileTabs">{names.map(n=><button key={n} className={active===n?'chosen':''} onClick={()=>select(n)}><span>C#</span>{n}</button>)}
 <button title="Add file" onClick={openNewFile}><FilePlus2/></button>
 {active!==firstFile&&<><button title="Rename file" onClick={()=>fileOp('rename')}><PenLine/></button><button title="Delete file" onClick={()=>fileOp('delete')}><Trash2/></button></>}</div>
 <Code active={active} source={files[active]} editor={editor} states={states} inspect={inspect}
   hover={pos=>!busy&&engine.ready?engine.send({mode:'hover',pos,files,file:active}):null}
   change={text=>patch({files:{...files,[active]:text}})} run={()=>run()} complete={pos=>busy?null:engine.send({mode:'members',pos,files,file:active})}/>
 </div></div>
 <div className="runBar"><span className="grow">.NET 10 · Browser</span><button disabled={busy||!!imported?.restriction} onClick={()=>run('build')}><Hammer/>Build</button>
 {challenge&&<button disabled={busy} onClick={()=>run('test')}><CheckCheck/>Check</button>}
 {busy?<button className="run" onClick={()=>engine.stop()}><Square/>Stop</button>:<button className="run" disabled={!!imported?.restriction} title="Run (Ctrl+Enter)" onClick={()=>run()}><Play fill="currentColor"/>Run</button>}</div>
 <div className="consoleTabs">{['Output','Input','Problems','Find','Symbol'].map(t=><button key={t} className={panel===t?'chosen':''} aria-pressed={panel===t}
   title={t==='Find'?'Find in files (Ctrl+Shift+F)':t==='Symbol'?'Inspect symbol (Shift+F12) · Go to definition (F12)':undefined}
   disabled={busy&&t==='Symbol'} onClick={()=>switchPanel(t)}>{t}{t==='Problems'&&errors.length>0?' ('+errors.length+')':''}</button>)}</div>
 <div className={'console '+(panel==='Find'||panel==='Symbol'?'navigating':'')} aria-live="polite">
 {panel==='Find'?<FindPanel files={files} search={search} update={updateSearch} jump={jump} close={()=>{show('Output');editor.current.focus()}}/>:
 panel==='Symbol'?<SymbolPanel files={files} inspection={inspection} jump={jump} inspect={inspect} busy={busy}/>:
 panel==='Input'?<textarea aria-label="Standard input" placeholder="One input per line, then press Run" value={data.input} onChange={e=>patch({input:e.target.value})}/>:
 panel==='Problems'?errors.length?errors.map((d,i)=><button key={i} onClick={()=>jumpDiagnostic(d)}>{d} {messages[d.match(/CS\d+/)?.[0]]}</button>):'No diagnostics.':
 busy?'Compiling… The first run loads .NET in your browser.':!result?'Press Run or Ctrl + Enter to execute your code.':<><pre>{result.output}{result.stderr}</pre><span className={result.ok?'ok':'bad'}>{result.error||(!result.ok?'Check failed':result.mode==='build'?'Build succeeded':result.mode==='test'?'All tests passed':'Process exited with code 0')}</span></>}</div>
 </section>
}
