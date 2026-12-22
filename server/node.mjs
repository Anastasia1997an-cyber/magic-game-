import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createVisitAPI} from './visit-api.mjs';
import {createSQLiteVisitStore} from './sqlite.mjs';
import {securityHeaders,pagePath,failure} from './headers.mjs';
const port=Number(process.env.PORT||3000),host=process.env.HOST||'0.0.0.0';
const publicOrigin=process.env.PUBLIC_ORIGIN?new URL(process.env.PUBLIC_ORIGIN).origin:null;
const db=createSQLiteVisitStore(resolve(process.env.DATABASE_PATH||'data/visits.sqlite'));
const api=createVisitAPI(db);
const pages=new Map();
for(const name of ['game.html','art.html','sound.html','school.html'])pages.set(name,await readFile(new URL('../public/'+name,import.meta.url)));
async function dispatch(req){
 const origin=publicOrigin||'http://'+(req.headers.host||'localhost:'+port);
 const url=new URL(req.url,origin);
 // Reject absolute request targets to other origins, and do not trust forwarded Host headers.
 if(url.origin!==origin)return failure(400,'Некорректный адрес.');
 if(url.pathname==='/api/visits'){
  if(req.method!=='POST')return failure(405,'Разрешён только POST.');
  if(Number(req.headers['content-length']||0)>2048)return failure(413,'Слишком большой запрос.');
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>2048)return failure(413,'Слишком большой запрос.');chunks.push(chunk);}
  const request=new Request(url,{method:'POST',headers:req.headers,body:Buffer.concat(chunks)});
  return api(request);
 }
 if(!['GET','HEAD'].includes(req.method))return failure(405,'Метод не поддерживается.');
 if(url.pathname==='/studio.html')return new Response(null,{status:302,headers:{location:'/art.html'}});
 const file=pages.get(pagePath(url.pathname));
 if(!file)return failure(404,'Страница не найдена.');
 return new Response(req.method==='HEAD'?null:file,{headers:{...securityHeaders,'content-length':String(file.byteLength)}});
}
const server=http.createServer({requestTimeout:12000,headersTimeout:10000,maxHeaderSize:8192},async(req,res)=>{
 try{
  const result=await dispatch(req);res.writeHead(result.status,Object.fromEntries(result.headers));
  if(req.method==='HEAD')return res.end();
  res.end(Buffer.from(await result.arrayBuffer()));
 }catch{if(!res.headersSent)res.writeHead(500,{'content-type':'text/plain; charset=utf-8'});res.end('Ошибка сервера.');}
});
server.listen(port,host,()=>console.log('Облачная подружка запущена на порту '+server.address().port));
const shutdown=()=>server.close(()=>{db.close();process.exit(0);});
process.once('SIGINT',shutdown);process.once('SIGTERM',shutdown);
