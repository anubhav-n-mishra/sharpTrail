import {dotnet} from './runtime/dotnet.js'
let runtime
async function init(){
  const app=await dotnet.create()
  return (await app.getAssemblyExports('Trail.dll')).Trail
}
self.onmessage=async ({data:{files,input,mode,file,pos,id}})=>{
  try{
    const trail=await(runtime??=init())
    const src=JSON.stringify(files)
    let json
    if(mode==='members')json=trail.Members(src,file,pos)
    else if(mode==='inspect'||mode==='hover')json=trail.Inspect(src,file,pos,mode==='inspect')
    else json=await trail.Execute(src,input??'',mode==='build')
    postMessage({id,result:JSON.parse(json)})
  }catch(err){postMessage({id,result:{ok:false,error:String(err)}})}
}
