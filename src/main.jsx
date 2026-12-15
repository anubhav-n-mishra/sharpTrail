import React,{useState,useEffect,lazy,Suspense,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen,SquareTerminal,Target,FolderCode,ChartNoAxesColumn,Search,Moon,Sun,Bookmark,ArrowRight,Layers,ChevronRight,ChevronDown,Check,Clock3,Flame,Download,Upload,X,Play,Mountain,Compass,CodeXml,Braces,Boxes,Map,Database,Cloud,Route,GitBranch,Terminal,ShieldCheck,Settings,Workflow,FileCode2,BookMarked,Trophy,ArrowUpRight,ChevronLeft,Menu,WifiOff,CheckCircle2} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/jetbrains-mono'
import {stages,groups,lessons,projects,challenges,pad,rubric} from './course'
import {Store,useApp,toggle,initial,key,date,load,saveFile,projectStarter,exportProject,validSolution,safeProjectPath,validFolders} from './state'
import Alpine from './Alpine'
import {Heart} from 'lucide-react'
import './style.css'
import {Topic,Roadmap,TrackLink,LabPrediction,LabReview,LabEditor} from './Teaching'
import {teachingTopics} from './fundamentals'
const Studio=lazy(()=>import('./Studio'))
const nav=[['learn','Learn',BookOpen],['playground','Playground',SquareTerminal],['practice','Practice',Target],['projects','Projects',FolderCode],['progress','Progress',ChartNoAxesColumn]]
const icons=[Compass,Braces,CodeXml,Boxes,Layers,Workflow,FileCode2,GitBranch,Terminal,Settings,Database,Database,Route,ShieldCheck,Cloud,Map,Cloud,Mountain]
const count=(s,m)=>m.items.filter(l=>s.done.includes(l.id)).length
function Navigation({active}){
 return <nav aria-label="Main">
   {nav.map(([path,title,Icon])=>
     <a key={path} href={'#'+path} className={path===active?'active':''}
       onClick={()=>{if(location.hash==='#'+path||(!location.hash&&path==='learn'))window.scrollTo(0,0)}}
       aria-current={path===active?'page':undefined}>
       <Icon aria-hidden="true"/><span>{title}</span>
     </a>
   )}
   <a className="donate sponsor" href="https://github.com/sponsors/anubhav-n-mishra"
      target="_blank" rel="noopener noreferrer" title="GitHub Sponsors" aria-label="GitHub Sponsors">
     <img className="badge" src="/github-sponsors.svg" alt=""/>
     <Heart className="supportIcon" aria-hidden="true"/><span>Sponsor</span>
   </a>
   <a className="donate coffee" href="https://buymeacoffee.com/anubhav_mishra"
      target="_blank" rel="noopener noreferrer" title="Buy Me a Coffee" aria-label="Buy Me a Coffee">
     <img className="badge" src="/bmc-button.svg" alt=""/>
     <img className="supportIcon" src="/bmc-logo.svg" alt=""/><span>Coffee</span>
   </a>
 </nav>
}
function App(){
 const [s,set]=useState(load),[route,change]=useState(location.hash.slice(1)||'learn'),[modal,open]=useState(''),[toast,notify]=useState(''),[online,network]=useState(navigator.onLine)
 const act=(patch,study=false)=>set(old=>({...old,...(typeof patch==='function'?patch(old):patch),...(study?{days:[...new Set([...old.days,date()])]}:{})}))
 const current=!s.done.includes(s.last)?s.last:lessons.find(l=>!s.done.includes(l.id))?.id??89
 const [part,id]=route.split('/'),active=({fundamentals:'learn',lesson:'learn',challenge:'practice',project:'projects'})[part]||part
 useEffect(()=>{
   document.documentElement.dataset.theme=s.dark?'dark':'light'
   document.querySelector('meta[name="theme-color"]').content=s.dark?'#1a1c2a':'#ffffff'
 },[s.dark])
 useEffect(()=>{
 try{localStorage.setItem(key,JSON.stringify(s))}catch{notify('Storage full. Save a backup from Progress.')}},[s])
 useEffect(()=>{
 const hash=()=>{change(location.hash.slice(1)||'learn');open('');window.scrollTo(0,0)}
 const keys=e=>{if(e.key==='Escape')open('');if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();open('Search')}}
 const net=()=>network(navigator.onLine)
 const listeners={hashchange:hash,keydown:keys,online:net,offline:net}
 for(const [k,f] of Object.entries(listeners))window.addEventListener(k,f)
 if(import.meta.env.PROD && 'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>notify('Offline mode unavailable'))
 return ()=>{for(const [k,f] of Object.entries(listeners))window.removeEventListener(k,f)}
 },[])
 useEffect(()=>{if(toast){let t=setTimeout(()=>notify(''),3500);return()=>clearTimeout(t)}},[toast])
 const topic=teachingTopics.find(t=>t.id===id)
 const context={s,act,open,notify,current}
 return <Store.Provider value={context}>
 <header><div className="bar wrap">
 <a className="brand" href="#learn"><img src="/mark.svg" alt=""/><span>SharpTrail<small>by Amvelt</small></span></a>
 <Navigation active={active}/>
 <div className="tools">{!online&&<WifiOff aria-label="Offline"/>}
 <a className="mobileProjects" href="#projects" aria-label="Projects" title="Projects" aria-current={active==='projects'?'page':undefined}><FolderCode/></a>
 <button className="searchBtn" title="Search (Ctrl K)" onClick={()=>open('Search')}><Search/><kbd>Ctrl K</kbd></button>
 <button title="Saved lessons" onClick={()=>open('Saved lessons')}><Bookmark/></button>
 <button title={s.dark?'Light mode':'Dark mode'} onClick={()=>act({dark:!s.dark})}>{s.dark?<Sun/>:<Moon/>}</button></div></div></header>
 <main key={route} className={'wrap '+part}>
 {part==='fundamentals'?(topic?<Topic topic={topic} Editor={Editor}/>:<Roadmap/>):part==='lesson'&&lessons[id]?<Lesson l={lessons[id]}/>:part==='playground'?<Editor workspace="sandbox" start={starter}/>:part==='challenge'&&challenges[id]?<Challenge task={challenges[id]}/>:part==='practice'?<Practice/>:part==='projects'?<Projects/>:part==='project'&&projects[id]?<Project i={+id}/>:part==='progress'?<Progress/>:<Home/>}
 </main>{modal&&<Dialog title={modal}/>}{toast&&<div role="status" className="toast">{toast}</div>}
 </Store.Provider>
}
const starter='// Welcome to SharpTrail\nstring language = "C#";\nConsole.WriteLine($"Hello, {language}!");\n'
function Editor(props){return <Suspense fallback={<p>Opening editor…</p>}><Studio {...props}/></Suspense>}
function Save({id}){const {s,act}=useApp();let on=s.saved.includes(id)
return <button className={'save '+(on?'purple':'')} title={on?'Remove bookmark':'Bookmark lesson'} aria-pressed={on} onClick={()=>act({saved:toggle(s.saved,id)})}><Bookmark fill={on?'currentColor':'none'}/></button>}
function Home(){
 const {s,current}=useApp()
 const [idx,set]=useState(lessons[current].idx),[group,tab]=useState(Math.floor(idx/3))
 const done=s.done.length===90
 return <>
 <section className="hero"><Alpine/><div className="heroText">
 <h1>Learn <span>C# &amp; .NET</span></h1>
 <p>From your first line of C# to production-ready backends.</p>
 <div className="meta"><span><Layers/>18 stages</span><i/><span><BookOpen/>90 lessons</span><i/><span><FolderCode/>7 projects</span></div>
 <a className="primary" href={done?'#practice':'#lesson/'+current}>{done?'Practice C#':s.days.length?'Continue learning':'Start learning'}<ArrowRight/></a>
 </div></section>
 <TrackLink/>
 <div className="dashboard"><div className="path">
 <div className="between"><h2>Learning path</h2><div className="jump"><select aria-label="Jump to stage" value="" onChange={e=>{let v=+e.target.value;set(v);tab(Math.floor(v/3))}}><option value="" disabled>Jump to stage</option>{stages.map(m=><option key={m.idx} value={m.idx}>{pad(m.idx+1)} · {m.title}</option>)}</select><ChevronDown/></div></div>
 <div className="tabs" role="group" aria-label="Course section">{groups.map((g,i)=><button key={g} aria-pressed={group===i} className={group===i?'active':''} onClick={()=>{tab(i);set(i*3)}}>{g}</button>)}</div>
 {stages.slice(group*3,group*3+3).map(m=>{
 const expanded=m.idx===idx,I=icons[m.idx]
 return <section className="card stage" key={m.idx}><button className="stageHead" aria-expanded={expanded} onClick={()=>set(expanded?-1:m.idx)}>
 <span className={'tile c'+m.idx%3}><I/></span><span className="grow"><small>STAGE {pad(m.idx+1)}</small><b>{m.title}</b></span>
 <span className="muted">{count(s,m)} / 5</span><ChevronDown className={expanded?'up':''}/></button>
 {expanded&&<div className="lessonRows">{m.items.map(l=><div key={l.id} className={'row '+(l.id===current?'current':'')}><a href={'#lesson/'+l.id}>
 <span className={'dot '+(s.done.includes(l.id)?'complete':'')}>{s.done.includes(l.id)?<Check/>:current===l.id?<Play fill="currentColor"/>:null}</span>
 <span className="grow">{l.title}</span><span className="duration"><Clock3/>{minutes(l)} min</span></a><Save id={l.id}/></div>)}</div>}</section>})}
 <div className="between"><button disabled={!group} onClick={()=>{tab(group-1);set((group-1)*3)}}><ChevronLeft/>Previous</button><button disabled={group===5} onClick={()=>{tab(group+1);set((group+1)*3)}}>Next section<ChevronRight/></button></div>
 </div><aside><Overview/><a className="card shortcut" href="#playground"><span className="tile"><SquareTerminal/></span><span className="grow"><b>Open playground</b><small>Try a C# idea in your browser</small></span><ArrowUpRight/></a>
 <a className="card shortcut" href="#practice"><span className="tile c1"><Target/></span><span className="grow"><b>Practice problems</b><small>{s.solved.length} of 18 solved</small></span><ChevronRight/></a>
 <a className="card shortcut" href="#projects"><span className="tile c2"><FolderCode/></span><span className="grow"><b>Portfolio projects</b><small>Six projects and a capstone</small></span><ChevronRight/></a>
 <section className="card panel support" aria-labelledby="support-title">
   <h3 id="support-title">Support SharpTrail</h3>
   <p>SharpTrail is free and open source. Help Anubhav Mishra build more C# lessons and tools.</p>
   <div className="funding">
     <a href="https://github.com/sponsors/anubhav-n-mishra" target="_blank" rel="noopener noreferrer"><img src="/github-sponsors.svg" alt="GitHub Sponsors"/></a>
     <a href="https://buymeacoffee.com/anubhav_mishra" target="_blank" rel="noopener noreferrer"><img src="/bmc-button.svg" alt="Buy Me a Coffee"/></a>
   </div>
   <a className="ref" href="https://github.com/anubhav-n-mishra/sharpTrail" target="_blank" rel="noopener noreferrer">Contribute on GitHub <ArrowUpRight/></a>
 </section>
 </aside></div></>
}
function minutes(l){return 5+l.idx+Math.floor(l.code.length/40)}
function Overview(){
 const {s}=useApp(),percent=Math.round(s.done.length/90*100)
 function day(i){const d=new Date();d.setDate(d.getDate()+i);return d}
 let streak=0
 for(let i=s.days.includes(date())?0:-1;s.days.includes(date(day(i)));i--)streak++
 const offset=(day(0).getDay()+6)%7
 return <section className="card summary">
 <div className="between"><h3>Your progress</h3><a className="purple" href="#progress" title="View progress"><ArrowUpRight/></a></div>
 <div className="stats"><div className="ring" style={{'--angle':percent*3.6+'deg'}}><b>{percent}%</b></div><div><b>{s.done.length} <em>/ 90</em></b><div className="muted">Lessons completed</div></div></div>
 <div className="streak"><Flame fill="#ff9a52"/><b>{streak} day streak</b></div>
 <div className="week">{'MTWTFSS'.split('').map((d,i)=><div key={i}>{d}<span className={s.days.includes(date(day(i-offset)))?'complete':i===offset?'today':''}>{s.days.includes(date(day(i-offset)))?<Check/>:''}</span></div>)}</div>
 </section>
}
function Lesson({l}){
 const {s,act}=useApp(),m=stages[l.idx],done=s.done.includes(l.id)

 useEffect(()=>act({last:l.id},true),[])

 const next=l.id===89?'#progress':'#lesson/'+(l.id+1)
 return <>
 <div className="crumb"><a href="#learn"><ChevronLeft/>Learning path</a> / Stage {pad(l.idx+1)} / Lesson {l.id%5+1} of 5 <Save id={l.id}/></div>
 <div className="split">
 <article><h2>{l.title}</h2><p>{l.explain}</p>
 <h3>Predict the output</h3><p className="muted">What will the original example print?</p>
 <LabPrediction lesson={l}/>
 <div className="tip"><b>Try it yourself</b><p>{l.exercise}</p></div>
 <LabReview lesson={l}/>
 <details><summary>Study checklist &amp; references</summary><p>{l.scope}</p>{m.refs.map(r=><a className="ref" key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.label}<ArrowUpRight/></a>)}</details>
 <details><summary>My notes</summary><textarea aria-label="My notes" value={s.notes[l.id]||''} onChange={e=>act({notes:{...s.notes,[l.id]:e.target.value}})}/></details>
 {l.id%5===4&&<div className="tip"><b>Stage check</b><p>{m.check}</p>{projects.map((p,i)=>p.stage===m.idx+1&&<a key={i} className="ref" href={'#project/'+i}>{p.title}<ArrowRight/></a>)}</div>}
 <div className="between actions">{l.id>0&&<a className="btn" title="Previous lesson" href={'#lesson/'+(l.id-1)}><ChevronLeft/></a>}<button className="primary" onClick={()=>{if(!done)act({done:[...s.done,l.id]},true);location.hash=next}}>{done?'Next':l.id===89?'Finish course':'Complete & continue'}<ArrowRight/></button></div>
 </article><LabEditor lesson={l} Editor={Editor}/></div></>
}
function Practice(){
 const {s}=useApp(),[filter,set]=useState('All')
 return <><h2>Practice problems</h2><p>Write a console program and check it against multiple inputs.</p>
 <div className="tabs">{['All','Easy','Intermediate','Applied','Unsolved'].map(f=><button key={f} className={f===filter?'active':''} onClick={()=>set(f)}>{f}</button>)}</div>
 <section className="card">{challenges.filter(t=>filter==='All'||t.level===filter||filter==='Unsolved'&&!s.solved.includes(t.id)).map(t=><a key={t.id} className="listItem" href={'#challenge/'+t.id}>{s.solved.includes(t.id)?<CheckCircle2 className="purple"/>:pad(t.id+1)}<b className="grow">{t.title}</b><span className="muted">{t.level}</span><ChevronRight/></a>)}{filter==='Unsolved'&&s.solved.length===18&&<p>All problems solved.</p>}</section></>
}
function Challenge({task:t}){
 return <><a className="crumb" href="#practice"><ChevronLeft/>Practice / {t.level}</a><div className="split">
 <article><h2>{t.title}</h2><p>{t.brief}</p><h3>Test cases</h3><table><thead><tr><th>Input</th><th>Expected</th></tr></thead><tbody>{t.cases.map(([i,o])=><tr key={i}><td>{i}</td><td>{o}</td></tr>)}</tbody></table>
 <details><summary>Show a hint</summary><p>{t.hint}</p></details><details><summary>View one solution</summary><pre>{t.solution}</pre></details>
 <a className="ref" href={t.id<17?'#challenge/'+(t.id+1):'#progress'}>Next<ArrowRight/></a></article>
 <Editor workspace={'challenge'+t.id} start={t.starter} input={t.cases[0][0]} challenge={t}/></div></>
}
function Projects(){return <><h2>Portfolio projects</h2><p>Build six projects, then take on the independent capstone.</p><div className="grid">{projects.map((p,i)=><a key={i} className="card projectLink" href={'#project/'+i}><small>{i===6?'CAPSTONE':'PROJECT '+pad(i+1)} · STAGE {p.stage}</small><h3>{p.title}</h3><p>{p.brief}</p><b className="ref">View brief <ArrowRight/></b></a>)}</div></>}
function Project({i}){
 const p=projects[i],{s,act}=useApp(),web=i>3,start=projectStarter(i)
 const tasks=[['Build the project',p.brief],...p.steps,...(i===6?rubric:[])]
 return <><a className="crumb" href="#projects"><ChevronLeft/>Projects / Stage {p.stage}</a>
 <div className="split"><article><h2>{p.title}</h2>
 {tasks.map(([label,task],j)=>{let k=i+'.'+j;return <label className="task" key={k}><input type="checkbox" checked={s.steps.includes(k)} onChange={()=>act({steps:toggle(s.steps,k)},true)}/><div><b>{label}</b><p>{task}</p></div></label>})}</article>
 {web?<section className="card panel"><h3>ASP.NET Core starter</h3><p>Use the .NET 10 SDK locally for web hosting, packages and SQL Server. Extract the starter, open the folder in your IDE and run <code>dotnet run</code>.</p><pre>{start}</pre>
 <button className="primary" onClick={()=>exportProject({'Program.cs':start},tasks.flat().join('\n\n'),true)}><Download/>Download starter</button></section>:<Editor workspace={'project'+i} start={start} readme={tasks.flat().join('\n\n')}/>}</div></>
}
function Progress(){
 const {s,act,notify}=useApp()
 async function restore(file){
 if(!file)return
 try{
 const data=JSON.parse(await file.text())
 for(const [k,v] of Object.entries(initial)){
 if(typeof data[k]!==typeof v||data[k]===null||Array.isArray(data[k])!==Array.isArray(v))throw Error()
 }
 if(data.fundamentals){
   const {done=[],answers={}}=data.fundamentals
   if(!Array.isArray(done)||done.some(id=>!teachingTopics.some(t=>t.id===id))||
      new Set(done).size!==done.length||!answers||typeof answers!=='object'||Object.values(answers).some(a=>typeof a!=='string'))throw Error()
 }
 if(data.solution!==undefined&&!validSolution(data.solution))throw Error()
 if(!lessons[data.last]||!Number.isInteger(data.last)||[...data.done,...data.saved].some(x=>!Number.isInteger(x)||!lessons[x])||data.solved.some(x=>!Number.isInteger(x)||!challenges[x]))throw Error()
 for(const field of ['days','steps','notes','answers'])if(Object.values(data[field]).some(x=>typeof x!=='string'))throw Error()
 for(const w of Object.values(data.work)){
 if(typeof w.input!=='string'||typeof w.files?.['Program.cs']!=='string'||!validFolders(w.folders)||Object.entries(w.files).some(([n,t])=>!safeProjectPath(n)||!/\.cs$/i.test(n)||typeof t!=='string'))throw Error()
 }
 if(confirm('Replace progress, notes and projects with this backup?')){localStorage.setItem(key,JSON.stringify(data));location.reload()}
 }catch{notify('Could not restore this backup. Check the file and storage space.')}
 }
 return <><h2>Your progress</h2><TrackLink/><div className="dashboard"><section className="card">{stages.map(m=><a className="listItem" key={m.idx} href={'#lesson/'+(m.items.find(l=>!s.done.includes(l.id))??m.items[0]).id}>{pad(m.idx+1)}<b className="grow">{m.title}</b>{count(s,m)} / 5<ChevronRight/></a>)}</section>
 <aside><Overview/><div className="card panel"><h3>Practice &amp; review</h3><p>{s.solved.length} problems solved · {lessons.filter(l=>s.answers[l.id]===l.answer).length} correct predictions</p>
 {lessons.filter(l=>s.answers[l.id]!==undefined&&s.answers[l.id]!==l.answer).map(l=><a className="ref" key={l.id} href={'#lesson/'+l.id}>{l.title}<ArrowRight/></a>)}</div>
 <div className="card panel"><h3>On this device</h3><p>Save your progress, notes and code together.</p>
 <button className="btn" onClick={()=>saveFile('SharpTrail-'+date()+'.json',JSON.stringify(s))}><Download/>Back up</button> <label className="btn"><Upload/>Restore<input type="file" hidden accept=".json" onChange={e=>{restore(e.target.files[0]);e.target.value=''}}/></label></div>
 <Offline/></aside></div></>
}
function Offline(){
 const [status,set]=useState('')
 useEffect(()=>{if('caches' in window)caches.match('/runtime/dotnet.js').then(res=>res&&set('Ready offline'))},[])
 async function cache(){
 try{set('Saving…');const registration=await navigator.serviceWorker.ready
 const ch=new MessageChannel()
 ch.port1.onmessage=e=>set(e.data)
 registration.active.postMessage('cache-runtime',[ch.port2])
 }catch{set('Download failed')}}
 return <div className="card panel"><h3>Offline access</h3><p>{import.meta.env.PROD?'Save the .NET compiler for offline use (about 44 MB).':'Use the production preview to install offline support.'}</p>
 {import.meta.env.PROD&&<button className="btn" disabled={!('serviceWorker'in navigator)||status==='Ready offline'||status==='Saving…'} onClick={cache}><Download/>{status||'Save compiler'}</button>}</div>
}
function Dialog({title}){
 const {s,open}=useApp(),[q,set]=useState(''),saved=title!=='Search',ref=useRef()
 useEffect(()=>{ref.current.showModal()},[])
 const related=saved?[]:teachingTopics.filter(t=>[t.title,t.what,t.syntax].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const matches=lessons.filter(l=>saved?s.saved.includes(l.id):[l.title,l.scope,l.explain,stages[l.idx].title].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <dialog ref={ref} aria-label={title} onCancel={()=>open('')} onClick={e=>{if(e.target===ref.current)open('')}}><div className="panel"><div className="between"><h3>{title}</h3><button title="Close" onClick={()=>open('')}><X/></button></div>
 {!saved&&<input ref={el=>{if(el)el.autofocus=true}} placeholder="Search lessons and fundamentals…" value={q} onChange={e=>set(e.target.value)}/>}
 <div className="results">{matches.map(l=><a key={l.id} onClick={()=>open('')} className="listItem" href={'#lesson/'+l.id}>{pad(l.idx+1)}<b className="grow">{l.title}</b><ChevronRight/></a>)}{related.map(t=><a key={t.id} className="listItem" onClick={()=>open('')} href={'#fundamentals/'+t.id}>C# <b className="grow">{t.title}</b><ChevronRight/></a>)}{!matches.length&&!related.length&&<p>{saved?'Bookmark lessons to find them here.':'No lessons found.'}</p>}</div>
 </div></dialog>
}
createRoot(document.getElementById('root')).render(<App/>)
