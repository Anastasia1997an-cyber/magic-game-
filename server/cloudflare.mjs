import {createVisitAPI,createD1VisitStore} from './visit-api.mjs';
import {securityHeaders,pagePath,failure} from './headers.mjs';
let api,binding;
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==='/api/visits'){
  if(!env.VISITS_DB)return failure(503,'Сервер визитов ещё не настроен.');
  if(binding!==env.VISITS_DB||!api){binding=env.VISITS_DB;api=createVisitAPI(createD1VisitStore(binding));}
  return api(request);
 }
 if(!['GET','HEAD'].includes(request.method))return failure(405,'Метод не поддерживается.');
 if(url.pathname==='/studio.html')return Response.redirect(new URL('/art.html',url),302);
 const path=pagePath(url.pathname);if(!path)return failure(404,'Страница не найдена.');
 const target=new URL('/'+path,url);
 const source=await env.ASSETS.fetch(new Request(target,{method:request.method,headers:request.headers}));
 const headers=new Headers(source.headers);for(const [key,value] of Object.entries(securityHeaders))headers.set(key,value);
 return new Response(request.method==='HEAD'?null:source.body,{status:source.status,headers});
}};
