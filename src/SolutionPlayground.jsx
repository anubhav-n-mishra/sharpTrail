import React,{useState} from 'react'
import {zipSync,strToU8} from 'fflate'
import {saveFile,useApp,key,safeProjectPath} from './state'

const ignored=new Set(['.git','.vs','bin','obj','node_modules'])
const sizeLimit=1024*1024
const folderOf=path=>path.slice(0,path.lastIndexOf('/')+1)
const xml=(text,root,path)=>{
 const doc=new DOMParser().parseFromString(text,'application/xml')
 if(doc.documentElement.localName!==root||doc.querySelector('parsererror')||doc.doctype)throw Error('Invalid XML in '+path)
 return doc.documentElement
}

function buildRestriction(project,root,paths){
 if(project.getAttribute('Sdk')!=='Microsoft.NET.Sdk'||project.querySelector('OutputType')?.textContent.trim()!=='Exe')
   return 'Browser Run requires an SDK-style console project.'
 if(project.querySelector('PackageReference, ProjectReference, Reference, FrameworkReference'))
   return 'This project has dependencies. Export the solution and build it with the .NET SDK.'
 const allowed=new Set(['PropertyGroup','OutputType','TargetFramework','ImplicitUsings','Nullable'])
 if([...project.querySelectorAll('*')].some(node=>!allowed.has(node.localName)||node.hasAttribute('Condition'))||
    paths.some(path=>/^(Directory\.Build\.(props|targets))$/i.test(path.split('/').at(-1))&&root.startsWith(folderOf(path))))
   return 'This project uses build settings that require the .NET SDK.'
 return ''
}

async function readFolder(selection){
 const paths=new Map()
 let size=0
 for(const file of selection){
   const path=file.webkitRelativePath.split('/').slice(1).join('/')
   if(!safeProjectPath(path)||path.split('/').some(part=>ignored.has(part.toLowerCase())))continue
   size+=file.size
   if(size>sizeLimit||paths.size>=1000)throw Error('Choose a solution folder with at most 1 MB and 1,000 files after build folders are excluded.')
   paths.set(path,file)
 }
 const solutions=[...paths.keys()].filter(path=>path.toLowerCase().endsWith('.slnx'))
 const solution=solutions.find(path=>!path.includes('/'))
 if(!solution||solutions.filter(path=>!path.includes('/')).length!==1)
   throw Error('Choose the folder containing exactly one .slnx file at its top level.')
 const manifest=xml(await paths.get(solution).text(),'Solution',solution)
 const projectPaths=[...new Set([...manifest.querySelectorAll('Project[Path]')].map(node=>node.getAttribute('Path').replaceAll('\\','/')))]
   .filter(path=>path.toLowerCase().endsWith('.csproj'))
 if(!projectPaths.length)throw Error('The solution contains no C# projects.')
 const entries=[...paths.keys()]
 const owned=new Set()
 const projects=[]
 for(const path of projectPaths){
   if(!safeProjectPath(path)||!paths.has(path))throw Error('Missing project in the selected folder: '+path)
   const project=xml(await paths.get(path).text(),'Project',path)
   const root=folderOf(path)
   const children=projectPaths.filter(other=>folderOf(other)!==root&&folderOf(other).startsWith(root))
   const sources=entries.filter(name=>name.startsWith(root)&&name.toLowerCase().endsWith('.cs')&&
     !children.some(other=>name.startsWith(folderOf(other))))
   if(!sources.length)continue
   if(sources.some(name=>owned.has(name)))throw Error('Projects sharing the same source folder are unsupported.')
   sources.forEach(name=>owned.add(name))
   const files=Object.fromEntries(await Promise.all(sources.sort().map(async name=>[name.slice(root.length),await paths.get(name).text()])))
   const restriction=children.length?'Nested projects require the .NET SDK to build.':buildRestriction(project,root,entries)
   projects.push({path,files,restriction,input:''})
 }
 if(!projects.length)throw Error('No C# source files were found for the projects in the solution.')
 const assets=Object.fromEntries(await Promise.all(entries.filter(path=>!owned.has(path)).map(async path=>{
   const bytes=new Uint8Array(await paths.get(path).arrayBuffer())
   let binary=''
   for(const byte of bytes)binary+=String.fromCharCode(byte)
   return [path,btoa(binary)]
 })))
 return {name:solution,projects,assets}
}

function download(solution){
 const assets=Object.entries(solution.assets).map(([path,encoded])=>[path,Uint8Array.from(atob(encoded),char=>char.charCodeAt(0))])
 const sources=solution.projects.flatMap(project=>Object.entries(project.files)
   .map(([path,source])=>[folderOf(project.path)+path,strToU8(source)]))
 saveFile(solution.name.replace(/\.slnx$/i,'.zip'),zipSync(Object.fromEntries([...assets,...sources])))
}

export function SolutionPlayground({Editor,...props}){
 const {s,act}=useApp()
 const [showSolution,setShowSolution]=useState(!!s.solution)
 const [index,setIndex]=useState(0)
 const [revision,setRevision]=useState(0)
 const [loading,setLoading]=useState(false)
 const [error,setError]=useState('')
 const solution=s.solution
 const project=solution?.projects[index]
 async function open(e){
   const files=Array.from(e.target.files)
   e.target.value=''
   if(!files.length)return
   setLoading(true)
   setError('')
   try{
     if(solution&&!confirm('Replace the open solution? Export it first to keep your edits.'))return
     const imported=await readFolder(files)
     localStorage.setItem(key,JSON.stringify({...s,solution:imported}))
     act({solution:imported})
     setIndex(0)
     setRevision(value=>value+1)
     setShowSolution(true)
   }catch(err){
     setError(err.name==='QuotaExceededError'?'Browser storage is full. Export your work and free up space first.':err.message)
   }finally{setLoading(false)}
 }
 function patch(update){
   act(old=>({solution:{...old.solution,projects:old.solution.projects.map((item,i)=>i===index?{...item,...update}:item)}}))
 }
 return <div className="solutionWorkspace">
   <div className="solutionBar">
     <label className="btn">Open solution folder<input type="file" aria-label="Open solution folder" webkitdirectory="" disabled={loading} onChange={open}/></label>
     {solution&&<button className="btn" onClick={()=>setShowSolution(!showSolution)}>{showSolution?'Playground':solution.name}</button>}
     {showSolution&&project&&<>
       <select aria-label="C# project" value={index} onChange={e=>setIndex(Number(e.target.value))}>
         {solution.projects.map((item,i)=><option key={item.path} value={i}>{item.path}</option>)}
       </select>
       <button className="btn" onClick={()=>download(solution)}>Export solution ZIP</button>
     </>}
     {loading&&<span role="status">Reading solution…</span>}
   </div>
   {!solution&&!loading&&<p className="solutionHint">Select the folder containing your .slnx file. Files stay on this device.</p>}
   {error&&<p role="alert">{error}</p>}
   {showSolution&&project&&project.restriction&&<p className="solutionHint">{project.restriction}</p>}
   {showSolution&&project?
     <Editor key={revision+':'+project.path} {...props} imported={project} updateImported={patch} exportImported={()=>download(solution)}/>:
     <Editor key="playground" {...props}/>}
 </div>
}
