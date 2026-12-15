import React,{useContext,createContext,useEffect,useState} from 'react'
import {zipSync,strToU8} from 'fflate'
export const Store=createContext()
export const useApp=()=>useContext(Store)
export const key='sharp-trail-v1'
export const initial={done:[],saved:[],solved:[],days:[],answers:{},notes:{},work:{},steps:[],last:0,dark:false}
export const date=(d=new Date())=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
export const toggle=(list,id)=>list.includes(id)?list.filter(x=>x!==id):[...list,id]
export function load(){
 try{return {...initial,...JSON.parse(localStorage.getItem(key))}}catch{return initial}
}
export const safeProjectPath=path=>typeof path==='string'&&path.split('/').every(part=>
 part&&!['.','..','__proto__','constructor','prototype'].includes(part)&&!/[\\:\x00-\x1f]/.test(part))
export const validFolders=folders=>folders===undefined||(Array.isArray(folders)&&folders.every(safeProjectPath))
export function validSolution(solution){
 if(!solution||!safeProjectPath(solution.name)||!solution.name.toLowerCase().endsWith('.slnx'))return false
 const validEntries=(entries,check)=>entries&&typeof entries==='object'&&!Array.isArray(entries)&&
   Object.entries(entries).every(([name,value])=>safeProjectPath(name)&&typeof value==='string'&&check(name,value))
 return validEntries(solution.assets,(_name,value)=>/^[\w+/]*={0,2}$/.test(value)&&value.length%4===0)&&
   Array.isArray(solution.projects)&&solution.projects.length>0&&solution.projects.every(project=>
     project&&safeProjectPath(project.path)&&typeof project.input==='string'&&typeof project.restriction==='string'&&validFolders(project.folders)&&
     (project.rootNamespace===undefined||typeof project.rootNamespace==='string')&&
     validEntries(project.files,name=>name.toLowerCase().endsWith('.cs'))&&Object.keys(project.files).length>0)
}
export const saveFile=(name,data)=>{
 const link=document.createElement('a')
 link.download=name;link.href=URL.createObjectURL(new Blob([data]));link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
export function exportProject(files,readme='',web=false,folders=[]){
 const config=`<Project Sdk="Microsoft.NET.Sdk${web?'.Web':''}">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <OutputType>Exe</OutputType>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>`
 const payload={...Object.fromEntries(folders.map(folder=>[folder+'/', ''])),...files,'SharpTrail.csproj':config,'README.md':readme+'\n\nUse the .NET 10 SDK. Run dotnet build, then dotnet run in this directory.'}
 saveFile('SharpTrail.zip',zipSync(Object.fromEntries(Object.entries(payload).map(([f,t])=>[f,strToU8(t)]))))
}
export function projectStarter(i){
 return [
 'decimal Total(decimal amount) => amount;\nConsole.WriteLine(Total(100m));',
 'var books = new List<Book>();\nConsole.WriteLine(books.Count);\nrecord Book(int Id, string Title);',
 'using System.Text.Json;\nstring? line;\nwhile ((line = Console.ReadLine()) != null)\n{\n    Console.WriteLine(line);\n}',
 'var stock = new Dictionary<int,int> { [1] = 5 };\nConsole.WriteLine(stock[1]);',
 ...['orders','shipments','rooms'].map(r=>'var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapGet("/'+r+'", () => Results.Ok(Array.Empty<string>()));\napp.Run();')
 ][i]
}
