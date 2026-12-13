import {existsSync,cpSync,mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import {writeDotnetNotices} from './notices.mjs'
const local = resolve('tmp/sdk/dotnet.exe')
const exe = existsSync(local) ? local : 'dotnet'
const env = {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT:'1', DOTNET_NOLOGO:'1', DOTNET_CLI_HOME:resolve('tmp/cli'), NUGET_PACKAGES:resolve('tmp/packages')}
const target=resolve('tmp/publish')
if(exe===local){
  env.DOTNET_ROOT=resolve('tmp/sdk')
  env.Path=env.DOTNET_ROOT+';'+process.env.Path
}
execFileSync(exe,['publish','compiler/Trail.csproj','-c','Release','-o',target],{stdio:'inherit',env})
mkdirSync('public/runtime',{recursive:true})
cpSync(target+'/wwwroot/_framework','public/runtime',{recursive:true,filter:path=>!(/\.(br|gz|pdb)$/.test(path))})
writeDotnetNotices()

