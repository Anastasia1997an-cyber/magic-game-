/* Own-host R25 uses a separate namespace from the existing public R20 game
 * on the same origin. It changes no legacy storage values. */
(function(){
"use strict";
const prefix="cloudcastle.yandex-r25::";
const nativeOpen=window.IDBFactory&&IDBFactory.prototype.open;
const nativeDelete=window.IDBFactory&&IDBFactory.prototype.deleteDatabase;
if(nativeOpen)IDBFactory.prototype.open=function(name,...args){return nativeOpen.call(this,prefix+String(name),...args)};
if(nativeDelete)IDBFactory.prototype.deleteDatabase=function(name){return nativeDelete.call(this,prefix+String(name))};
if(window.IDBFactory&&typeof IDBFactory.prototype.databases==="function"){
 const list=IDBFactory.prototype.databases;
 IDBFactory.prototype.databases=function(){return list.call(this).then(ds=>ds.filter(d=>String(d.name).startsWith(prefix)).map(d=>({...d,name:d.name.slice(prefix.length)})))};
}
for(const type of ["localStorage","sessionStorage"]){
 let raw;try{raw=window[type]}catch(e){continue}
 if(!raw)continue;
 const keys=()=>{let result=[];for(let i=0;i<raw.length;i++){let k=raw.key(i);if(k&&k.startsWith(prefix))result.push(k.slice(prefix.length))}return result};
 const methods={
 getItem:k=>raw.getItem(prefix+String(k)),
 setItem:(k,v)=>raw.setItem(prefix+String(k),String(v)),
 removeItem:k=>raw.removeItem(prefix+String(k)),
 clear:()=>keys().forEach(k=>raw.removeItem(prefix+k)),
 key:i=>keys()[Number(i)]??null
 };
 const view=new Proxy(Object.create(null),{
 get:(_,k)=>k==="length"?keys().length:k in methods?methods[k]:typeof k==="symbol"?undefined:methods.getItem(k),
 set:(_,k,v)=>{methods.setItem(k,v);return true},
 deleteProperty:(_,k)=>{methods.removeItem(k);return true},
 ownKeys:()=>keys(),has:(_,k)=>k==="length"||k in methods||keys().includes(k),
 getOwnPropertyDescriptor:(_,k)=>keys().includes(k)?{value:methods.getItem(k),enumerable:true,configurable:true,writable:true}:undefined
 });
 try{Object.defineProperty(window,type,{value:view,configurable:true})}catch(e){console.error("R25 storage isolation unsupported",type);throw e}
}
window.addEventListener("storage",function(e){
 if(!e.isTrusted)return;
 e.stopImmediatePropagation();
 if(typeof e.key==="string"&&e.key.startsWith(prefix)){
  window.dispatchEvent(new StorageEvent("storage",{key:e.key.slice(prefix.length),oldValue:e.oldValue,newValue:e.newValue,url:e.url}));
 }
},true);
})();
