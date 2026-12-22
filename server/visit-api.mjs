import {ART_OPS,artOp,artView,artPrune} from './art-room.mjs';
/* Облачная подружка · temporary, fixed-vocabulary visit rooms. */
const ROOMS=new Set(['courtyard','pillows','home']);
const SKINS=new Set(['rose','wildRose','blueBob','honeyBraid','copperTail','eveningWaves','daisy','mint','kokoshnik','halaadaay','buryat','tatar','evenki','chechen','avar','bashkir','chuvash','rusSilver','sakhaSon','buryatTerlig','kubachi','kumyk','lezgin','tuvan','dolgan','even','winter','blue','pearl','lilac','bride','street','stardance','robe']);
const POSES=new Set(['idle','walk','sit','jump','tea','rock','swing','slide','circle','dance','wave','sleep','run','still']);
const GIFTS=new Set(['smile','laugh','heart','star','flower','wave','rainbow']);
const IN_ROOM={jump:ROOMS,tea:ROOMS,rock:ROOMS,swing:new Set(['courtyard']),slide:new Set(['courtyard']),circle:new Set(['pillows']),dance:ROOMS};
const OPS=new Set(['create','join','sync','approve','kick','close','leave','send','action','party',...ART_OPS]);
const ROOM_TTL=30*60_000, GUEST_TTL=3*60_000, EVENT_TTL=5*60_000, TOMBSTONE_TTL=90_000, MAX_EVENTS=64, MAX_BODY=2048, ROUTE='/api/visits';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const skin=x=>SKINS.has(x)?x:'rose';
const pose=x=>POSES.has(x)?x:'idle';
const face=x=>x===-1||x==='left'?-1:1;
const pos=(x,prior)=>typeof x==='number'&&Number.isFinite(x)?Math.max(0,Math.min(1,x)):prior;
const bytes=n=>crypto.getRandomValues(new Uint8Array(n));
const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');
const opaque=n=>hex(bytes(n));
const hash=async t=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))));
const randomCode=()=>{let x;do{x=crypto.getRandomValues(new Uint32Array(1))[0]}while(x>=4_200_000_000);return (x%100_000_000).toString().padStart(8,'0');};
const isCode=x=>typeof x==='string'&&/^\d{8}$/.test(x);
const isToken=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const isId=x=>typeof x==='string'&&/^[a-f0-9]{24}$/.test(x);
const clone=x=>JSON.parse(JSON.stringify(x));
const response=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{
 'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer',...extra
}});
const error=(status,text)=>response({error:text},status,status===429?{'retry-after':'2'}:{});
function actor(id,key,role,look,now){
 return {id,key,role,status:role==='host'?'approved':'waiting',room:'courtyard',x:.5,y:.66,pose:'idle',face:1,skin:skin(look),seen:now,jumped:0,rate:{}};
}
function publicActor(m){
 const {id,role,status,room,x,y,pose,face,skin}=m;return {id,role,status,room,x,y,pose,face,skin};
}
function self(m){return {id:m.id,role:m.role,status:m.status};}
function originAllowed(req,url){
 const site=req.headers.get('sec-fetch-site'), origin=req.headers.get('origin');
 if(site&&site!=='same-origin'&&site!=='none')return false;
 if(origin&&origin!==url.origin)return false;
 return true;
}
async function smallJson(req){
 const type=req.headers.get('content-type')?.split(';',1)[0].trim().toLowerCase();
 if(type!=='application/json')throw {status:415,text:'Требуется JSON.'};
 const n=Number(req.headers.get('content-length'));if(n>MAX_BODY)throw {status:413,text:'Слишком большой запрос.'};
 if(!req.body)throw {status:400,text:'Нет данных.'};
 const reader=req.body.getReader(),out=new Uint8Array(MAX_BODY);let p=0;
 try{
  while(true){const {done,value}=await reader.read();if(done)break;if(p+value.length>MAX_BODY){await reader.cancel();throw {status:413,text:'Слишком большой запрос.'};}out.set(value,p);p+=value.length;}
  const val=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(out.subarray(0,p)));
  if(!obj(val))throw Error('not an object');return val;
 }catch(e){if(e?.status)throw e;throw {status:400,text:'Некорректный JSON.'};}
 finally{reader.releaseLock();}
}
function limit(m,op,now){
 const limits={artFill:[20,1000],artPoll:[6,1000],artLobby:[6,1000],sync:[6,1000],send:[4,9000],action:[5,2400],admin:[14,10_000]};
 const k=limits[op]?op:'admin',[max,span]=limits[k],r=m.rate[k]??[0,0];
 if(now-r[0]>=span||r[0]===0){m.rate[k]=[now,1];return true;}
 if(r[1]>=max)return false;
 r[1]++;m.rate[k]=r;return true;
}
function event(s,now,kind,from,to,item,room){
 s.events.push({id:++s.seq,kind,from,to,item,room,at:now});if(s.events.length>MAX_EVENTS)s.events.splice(0,s.events.length-MAX_EVENTS);
}
function prune(s,now){
 s.members=s.members.filter(m=>m.role==='host'||now-m.seen<=GUEST_TTL);
 s.events=s.events.filter(e=>now-e.at<=EVENT_TTL);
}
function renderSync(s,m,after){
 const since=Number.isSafeInteger(after)&&after>=0?after:0;
 if(m.status!=='approved')return {self:self(m),members:[publicActor(m)],events:[],party:0};
 return {self:self(m),members:s.members.filter(p=>p.status==='approved'||m.role==='host').map(publicActor),events:s.events.filter(e=>e.id>since&&(e.to==='all'||e.to===m.id||e.from===m.id)),party:s.party||0};
}
export function createMemoryVisitStore(){
 const rooms=new Map();
 return {
  async create(code,state,expires){if(rooms.has(code))return false;rooms.set(code,{version:1,state:clone(state),expires});return true;},
  async load(code){const v=rooms.get(code);return v?clone(v):null;},
  async cas(code,version,state,expires){const v=rooms.get(code);if(!v||v.version!==version)return false;rooms.set(code,{version:version+1,state:clone(state),expires});return true;},
  async cleanup(now,n=32){let deleted=0;for(const [code,row] of rooms){if(row.expires<=now){rooms.delete(code);if(++deleted>=n)break;}}return deleted;},
 };
}
export function createD1VisitStore(db){
 return {
  async create(code,state,expires){
   const r=await db.prepare('INSERT OR IGNORE INTO visit_rooms (code,version,state,expires_at) VALUES (?,1,?,?)').bind(code,JSON.stringify(state),expires).run();
   return r.meta?.changes===1;
  },
  async load(code){
   const r=await db.prepare('SELECT version,state,expires_at FROM visit_rooms WHERE code = ?').bind(code).first();
   return r?{version:r.version,state:JSON.parse(r.state),expires:r.expires_at}:null;
  },
  async cas(code,version,state,expires){
   const r=await db.prepare('UPDATE visit_rooms SET state = ?, expires_at = ?, version = version + 1 WHERE code = ? AND version = ?').bind(JSON.stringify(state),expires,code,version).run();
   return r.meta?.changes===1;
  },
  async cleanup(now,n=32){
   const r=await db.prepare('DELETE FROM visit_rooms WHERE code IN (SELECT code FROM visit_rooms WHERE expires_at <= ? ORDER BY expires_at LIMIT ?)').bind(now,n).run();
   return r.meta?.changes||0;
  }
 };
}
export function createVisitAPI(store,{now=()=>Date.now()}={}){
 if(!store?.load||!store?.create||!store?.cas)throw TypeError('Missing visit store');
 let createWindow=0,createCount=0,nextSweep=0;
 async function apply(code,at,op,fn){
  for(let tries=0;tries<8;tries++){
   const row=await store.load(code);
   if(!row||row.expires<=at||row.state?.closed)return error(410,'Визит закончился. Попроси пригласить тебя снова.');
   const s=row.state;prune(s,at);artPrune(s);
   const result=await fn(s,row.expires);
   if(result.error)return error(result.status||400,result.error);
   if(await store.cas(code,row.version,s,result.expires??row.expires))return response(result.data??{ok:true});
  }
  return error(409,'Комната обновляется. Повтори попытку.');
 }
 return async function visitApi(req){
  const u=new URL(req.url);
  if(u.pathname!==ROUTE)return error(404,'Страница не найдена.');
  if(req.method!=='POST')return response({error:'Разрешён только POST.'},405,{allow:'POST'});
  if(!originAllowed(req,u))return error(403,'Запрос с другой страницы запрещён.');
  let d;try{d=await smallJson(req);}catch(e){return error(e.status||400,e.text||'Ошибочный запрос.');}
  const op=d.op;
  if(!OPS.has(op))return error(400,'Неизвестное действие.');
  const at=now();
  try{
   if(at>=nextSweep){nextSweep=at+45_000;await store.cleanup?.(at,32);}
   if(op==='create'){
    if(at-createWindow>=60_000||!createWindow){createWindow=at;createCount=0;}
    if(++createCount>36)return error(429,'Слишком много новых комнат. Попробуй чуть позже.');
    const token=opaque(32),id=opaque(12),key=await hash(token),s={closed:false,members:[actor(id,key,'host',d.skin,at)],events:[],seq:0,party:0,celebrated:0,joins:[0,0]};
    for(let i=0;i<8;i++){const code=randomCode();if(await store.create(code,s,at+ROOM_TTL))return response({code,token,id},201);}
    return error(503,'Не получилось создать комнату. Попробуй ещё раз.');
   }
   const code=d.code;if(!isCode(code))return error(400,'Код состоит из восьми цифр.');
   if(op==='join'){
    const token=opaque(32),id=opaque(12),key=await hash(token);
    return await apply(code,at,op,s=>{
     if(s.members.length>=4)return {error:'Комната уже заполнена.',status:409};
     if(at-s.joins[0]>=60_000||!s.joins[0])s.joins=[at,0];
     if(s.joins[1]>=12)return {error:'Слишком много приглашений. Подожди немного.',status:429};
     s.joins[1]++;s.members.push(actor(id,key,'guest',d.skin,at));return {data:{code,token,id}};
    });
   }
   if(!isToken(d.token))return error(401,'Нет пропуска в комнату.');
   const key=await hash(d.token);
   return await apply(code,at,op,s=>{
    const m=s.members.find(p=>p.key===key);
    if(!m)return {error:'Пропуск больше не действует.',status:401};
    if(m.status==='waiting'&&op!=='sync'&&op!=='artLobby'&&op!=='leave')return {error:'Нужно разрешение ведущего.',status:403};
    if(!limit(m,op,at))return {error:'Слишком быстро. Подожди секунду.',status:429};
    m.seen=at;
    const host=m.role==='host';
    if(ART_OPS.includes(op)){
     const r=artOp(s,m,d,at,()=>opaque(12));
     if(op==='artLobby'&&r.data){const {self,members}=renderSync(s,m);return {data:{...r.data,self,members}};}
     return r;
    }
    if(op==='sync'){
      if(m.status==='approved'){
       if(d.room!==undefined&&!ROOMS.has(d.room))return {error:'Нет такой комнаты.'};
       if(d.room!==undefined&&d.room!==m.room){m.room=d.room;m.jumped=0;}
       m.x=pos(d.x,m.x);m.y=pos(d.y,m.y);
       if(d.pose!==undefined)m.pose=pose(d.pose);
       if(Object.hasOwn(IN_ROOM,m.pose)&&!IN_ROOM[m.pose].has(m.room))m.pose='idle';
       if(d.face!==undefined)m.face=face(d.face);
       if(d.skin!==undefined)m.skin=skin(d.skin);
      }
      return {data:{...renderSync(s,m,d.after),now:at,art:artView(s,m,at)}};
    }
    if(op==='close'||op==='leave'){
     if(op==='close'&&!host)return {error:'Закрыть визит может только ведущий.',status:403};
     if(host){s.closed=true;s.members=[];s.events=[];s.party=0;delete s.art;return {expires:at+TOMBSTONE_TTL};}
     s.members=s.members.filter(p=>p!==m);artPrune(s);return {};
    }
    if(op==='approve'||op==='kick'){
     if(!host)return {error:'Действие доступно ведущему.',status:403};
     if(!isId(d.target))return {error:'Нет такого гостя.'};
     const g=s.members.find(p=>p.role==='guest'&&p.id===d.target);
     if(!g)return {error:'Гость уже ушёл.',status:404};
     if(op==='kick'){s.members=s.members.filter(p=>p!==g);artPrune(s);}
     else{g.status='approved';g.seen=at;}
     return {};
    }
    if(op==='party'){
      if(!host)return {error:'Праздник включает ведущий.',status:403};
      if(typeof d.active!=='boolean')return {error:'Укажи, включён ли праздник.'};
      s.party=d.active?s.party||at:0;return {data:{ok:true,party:s.party}};
    }
    if(op==='send'){
      if(!GIFTS.has(d.item))return {error:'Выбери готовый подарок.'};
      if(d.target!=='all'&&(!isId(d.target)||!s.members.some(p=>p.id===d.target&&p.status==='approved')))return {error:'Этот участник больше не в комнате.',status:404};
      event(s,at,'gift',m.id,d.target,d.item,m.room);return {};
    }
    if(op==='action'){
      const rooms=typeof d.item==='string'&&Object.hasOwn(IN_ROOM,d.item)?IN_ROOM[d.item]:null;
      if(!rooms?.has(m.room))return {error:'Это движение недоступно здесь.'};
      event(s,at,'action',m.id,'all',d.item,m.room);
      if(d.item==='jump'&&m.room==='pillows'){
       m.jumped=at;
       const here=s.members.filter(p=>p.status==='approved'&&p.room==='pillows'&&at-p.seen<10_000);
       if(here.length>=2&&at-s.celebrated>=2600&&here.every(p=>p.jumped>0&&at-p.jumped<=2000)){
        s.celebrated=at;event(s,at,'celebrate','system','all','star','pillows');
       }
      }
      return {};
    }
    return {error:'Неизвестное действие.'};
   });
  }catch{return error(503,'Визит недоступен. Попробуй ещё раз.');}
 };
}
