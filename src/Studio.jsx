import React,{useState,useEffect,useLayoutEffect,useRef,useMemo,useId} from 'react'
import {EditorView,keymap,lineNumbers,highlightActiveLine,drawSelection,highlightActiveLineGutter,hoverTooltip} from '@codemirror/view'
import {EditorState} from '@codemirror/state'
import {StreamLanguage,syntaxHighlighting,HighlightStyle,bracketMatching,indentOnInput} from '@codemirror/language'
import {tags as t} from '@lezer/highlight'
import {csharp} from '@codemirror/legacy-modes/mode/clike'
import {history,historyKeymap,defaultKeymap,indentWithTab} from '@codemirror/commands'
import {searchKeymap} from '@codemirror/search'
import {autocompletion,completionKeymap,closeBrackets,closeBracketsKeymap} from '@codemirror/autocomplete'
import {Play,Square,RotateCcw,Copy,Download,FilePlus2,Trash2,Maximize,Minimize,FolderOpen,Hammer,CheckCheck,FileCode2,ChevronRight,PenLine,Folder,FolderPlus} from 'lucide-react'
import {useApp,exportProject,safeProjectPath} from './state'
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

const parentFolder=path=>path.slice(0,Math.max(0,path.lastIndexOf('/')))
const baseName=path=>path.split('/').at(-1)
const identifier=/^[_\p{L}][_\p{L}\p{N}\p{M}]*$/u
const keywords=new Set('abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using virtual void volatile while'.split(' '))
const escapeIdentifier=name=>keywords.has(name)?'@'+name:name
const validNamespace=name=>!name||name.split('.').every(part=>identifier.test(part.replace(/^@/,'')))
const escapeNamespace=name=>name.split('.').map(escapeIdentifier).join('.')

function FolderContents({folder,folders,files,active,select,requestDelete}){
 return <>
   {folders.filter(path=>parentFolder(path)===folder).map(path=><div key={path} className="explorerFolder">
     <details open>
       <summary title={path}><Folder/><span>{baseName(path)}</span></summary>
       <div className="folderContents"><FolderContents folder={path} folders={folders} files={files} active={active} select={select} requestDelete={requestDelete}/></div>
     </details>
     <button type="button" className="deleteFolder" title={'Delete folder '+path} aria-label={'Delete folder '+path}
       onClick={()=>requestDelete(path)}><Trash2/></button>
   </div>)}
   {files.filter(path=>parentFolder(path)===folder).map(path=><button key={path} title={path}
     className={active===path?'chosen':''} onClick={()=>select(path)}><FileCode2/>{baseName(path)}</button>)}
 </>
}

export default function Workspace(props){
 return props.workspace==='sandbox'?<SolutionPlayground Editor={Studio} {...props}/>:<Studio {...props}/>
}

function Studio({workspace,start,input='',challenge,readme,imported,updateImported,exportImported,openSolution,projectPicker,solutionStatus,containsSolutionAssets}){
 const {s,act,notify}=useApp()
 const initial=useMemo(()=>({files:{'Program.cs':start},input}),[start,input])
 const data=imported??s.work[workspace]??initial
 const firstFile=Object.keys(imported?.files??initial.files).find(name=>name==='Program.cs')??Object.keys(imported?.files??initial.files)[0]
 const {files}=data
 const [active,select]=useState(firstFile),[busy,setBusy]=useState(false),[panel,show]=useState('Output'),[result,setResult]=useState(null),[full,expand]=useState(false),[tree,toggle]=useState(()=>workspace==='sandbox'&&matchMedia('(min-width: 701px)').matches)
 const editor=useRef(),engine=useMemo(()=>createEngine(),[]),running=useRef(false)
 const deleteFolderDialog=useRef()
 const [folderToDelete,setFolderToDelete]=useState('')
 const newFileDialog=useRef(),fileNameInput=useRef(),fileNameId=useId()
 const [fileName,setFileName]=useState(''),[fileNameError,setFileNameError]=useState('')
 const [entryType,setEntryType]=useState('file'),[location,setLocation]=useState(''),[namespace,setNamespace]=useState('')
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
 useEffect(()=>{const esc=e=>{if(e.key==='Escape'&&!newFileDialog.current?.open&&!deleteFolderDialog.current?.open)expand(false)};window.addEventListener('keydown',esc);return()=>{engine.stop();window.removeEventListener('keydown',esc)}},[])
 function patch(p){if(imported)return updateImported(p);act(old=>({work:{...old.work,[workspace]:{...(old.work[workspace]??data),...p}}}))}
 const names=Object.keys(files)
 const folderSet=new Set(data.folders??[])
 for(const path of [...names,...folderSet]){
   for(let folder=parentFolder(path);folder;folder=parentFolder(folder))folderSet.add(folder)
 }
 const folders=[...folderSet].sort()
 function suggestedNamespace(folder){
   return [imported?.rootNamespace,...folder.split('/').filter(part=>identifier.test(part))]
     .filter(Boolean).join('.')
 }
 function openEntry(type){
   const folder=parentFolder(active)
   setLocation(folder)
   setNamespace(suggestedNamespace(folder))
   setEntryType(type)
   setFileName(type==='file'?'Helper.cs':'')
   setFileNameError('')
   newFileDialog.current.showModal()
   fileNameInput.current.focus()
   requestAnimationFrame(()=>{if(newFileDialog.current?.open)fileNameInput.current?.select()})
 }
 function createEntry(e){
   e.preventDefault()
   const entered=fileName.trim()
   const isFolder=entryType==='folder'
   const stem=isFolder?entered:entered.replace(/\.cs$/i,'')
   const name=isFolder?stem:stem+'.cs'
   const path=location?location+'/'+name:name
   const ns=namespace.trim()
   const exists=[...names,...folders].some(existing=>existing.toLowerCase()===path.toLowerCase())
   if(!identifier.test(stem)||!safeProjectPath(path)||exists||(isFolder&&/^(bin|obj)$/i.test(stem))){
     setFileNameError(isFolder?'Enter a unique folder name such as Models.':'Enter a unique C# file name such as Book.cs.')
     fileNameInput.current.focus()
     return
   }
   if(!isFolder&&!validNamespace(ns)){
     setFileNameError('Enter a namespace such as Models.Inventory, or leave it blank.')
     return
   }
   if(isFolder){
     patch({folders:[...(data.folders??[]),path]})
     toggle(true)
   }else{
     const declaration=ns?'namespace '+escapeNamespace(ns)+';\n\n':''
     states.current.delete(path)
     patch({files:{...files,[path]:declaration+'public class '+escapeIdentifier(stem)+'\n{\n}\n'}})
     select(path)
   }
   newFileDialog.current.close()
 }
 const withinFolder=(path,folder)=>path===folder||path.startsWith(folder+'/')
 const folderFileCount=names.filter(name=>withinFolder(name,folderToDelete)).length
 function requestDelete(folder){
   if(containsSolutionAssets?.(folder)){
     notify('This folder contains other solution files. Export the solution to manage them locally.')
     return
   }
   if(names.every(name=>withinFolder(name,folder))){
     notify('Keep at least one C# file in the project.')
     return
   }
   setFolderToDelete(folder)
   deleteFolderDialog.current.showModal()
 }
 function deleteFolder(e){
   e.preventDefault()
   const remaining=names.filter(name=>!withinFolder(name,folderToDelete))
   if(!remaining.length)return
   for(const name of names)if(withinFolder(name,folderToDelete))states.current.delete(name)
   if(!remaining.includes(active))select(remaining.includes('Program.cs')?'Program.cs':remaining[0])
   patch({files:Object.fromEntries(remaining.map(name=>[name,files[name]])),
     folders:(data.folders??[]).filter(folder=>!withinFolder(folder,folderToDelete))})
   deleteFolderDialog.current.close()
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
   if(newFileDialog.current?.open||deleteFolderDialog.current?.open)return
   if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='f'){
     e.preventDefault()
     e.stopPropagation()
     find()
   }
 }}>
 <dialog ref={newFileDialog} className="newFileDialog" aria-label={entryType==='folder'?'New folder':'New C# file'}>
   <form onSubmit={createEntry}>
     <h3>{entryType==='folder'?'New folder':'New C# file'}</h3>
     <label htmlFor={fileNameId}>{entryType==='folder'?'Folder name':'File name'}</label>
     <input ref={fileNameInput} id={fileNameId} value={fileName}
       aria-invalid={!!fileNameError} aria-describedby={fileNameError?fileNameId+'-error':undefined}
       onChange={e=>{setFileName(e.target.value);setFileNameError('')}}/>
     <label>Location
       <select value={location} onChange={e=>{setLocation(e.target.value);setNamespace(suggestedNamespace(e.target.value));setFileNameError('')}}>
         <option value="">Project root</option>
         {folders.map(folder=><option key={folder} value={folder}>{folder}</option>)}
       </select>
     </label>
     {entryType==='file'&&<label>Namespace (optional)<input value={namespace}
       onChange={e=>{setNamespace(e.target.value);setFileNameError('')}}/></label>}
     {fileNameError&&<div className="fileNameError" id={fileNameId+'-error'} role="alert">{fileNameError}</div>}
     <div className="newFileActions">
       <button type="button" onClick={()=>newFileDialog.current.close()}>Cancel</button>
       <button type="submit" className="run">{entryType==='folder'?'Create folder':'Create file'}</button>
     </div>
   </form>
 </dialog>
 <dialog ref={deleteFolderDialog} className="newFileDialog" aria-label="Delete folder">
   <form onSubmit={deleteFolder}>
     <h3>Delete folder?</h3>
     <p>Delete <strong>{folderToDelete}</strong> and its contents ({folderFileCount} C# {folderFileCount===1?'file':'files'})?</p>
     <div className="newFileActions">
       <button type="button" onClick={()=>deleteFolderDialog.current.close()}>Cancel</button>
       <button type="submit" className="confirmFolderDelete">Delete folder</button>
     </div>
   </form>
 </dialog>
 <div className="editBar">
 <button title="Solution Explorer" aria-expanded={tree} onClick={()=>toggle(!tree)}><FolderOpen/></button>{openSolution}<span className="grow studioTitle">{projectPicker||<>SharpTrail <ChevronRight/> C# 14</>}</span>
 <button title="Copy code" onClick={async()=>{try{await navigator.clipboard.writeText(files[active]);notify('Copied')}catch{notify('Clipboard unavailable')}}}><Copy/></button>
 {!imported&&<button title="Reset current file" onClick={()=>{if(confirm('Reset this file? Undo with Ctrl+Z.'))replace(active==='Program.cs'?start:'')}}><RotateCcw/></button>}
 <button title={imported?'Export solution ZIP':'Export .NET project'} onClick={()=>exportImported?exportImported():exportProject(files,readme,false,data.folders)}><Download/></button>
 <button title={full?'Exit full screen':'Full screen'} onClick={()=>expand(!full)}>{full?<Minimize/>:<Maximize/>}</button>
 </div>
 <div className="workspace">
 {tree&&<aside><small>EXPLORER</small><b><ChevronRight/>{imported?baseName(imported.path).replace(/\.csproj$/i,''):'SharpTrail'}</b>
 <FolderContents folder="" folders={folders} files={names} active={active} select={select} requestDelete={requestDelete}/>
 <button onClick={()=>openEntry('file')}><FilePlus2/>New file</button>
 <button onClick={()=>openEntry('folder')}><FolderPlus/>New folder</button></aside>}
 <div className="files"><div className="fileTabs">{names.map(n=><button key={n} className={active===n?'chosen':''} onClick={()=>select(n)}><span>C#</span>{n}</button>)}
 <button title="Add file" onClick={()=>openEntry('file')}><FilePlus2/></button>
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
 solutionStatus||imported?.restriction|| (busy?'Compiling… The first run loads .NET in your browser.':!result?'Press Run or Ctrl + Enter to execute your code.':<><pre>{result.output}{result.stderr}</pre><span className={result.ok?'ok':'bad'}>{result.error||(!result.ok?'Check failed':result.mode==='build'?'Build succeeded':result.mode==='test'?'All tests passed':'Process exited with code 0')}</span></>)}</div>
 </section>
}
