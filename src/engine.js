export function createEngine(){
 let worker,seq=0
 const pending=new Map()
 function stop(message="Execution stopped."){
    worker?.terminate()
    worker=null
    for(const finish of [...pending.values()])finish({ok:false,error:message})
 }
 function send(args,timeout=35000){
    if(!worker){
      worker=new Worker('/worker.js',{type:'module'})
      worker.onmessage=({data})=>pending.get(data.id)?.(data.result)
      worker.onerror=e=>stop(e.message||'Could not load the C# compiler. Check offline access or reconnect.')
    }
    const id=++seq
    return new Promise(resolve=>{
      const timer=setTimeout(()=>stop('Time limit reached. Check for a loop or a slow first download.'),timeout)
      pending.set(id,result=>{clearTimeout(timer);pending.delete(id);resolve(result)})
      worker.postMessage({...args,id})
    })
 }
 return {stop,send,get ready(){return !!worker&&pending.size===0}}
}
