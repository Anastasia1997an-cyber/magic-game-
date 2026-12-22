import {SHEETS,EFFECTS} from './art-catalog.mjs';
export const ART_OPS=['artStart','artFill','artReady','artReact','artStop','artPoll','artLobby','artAccept'];
const approved=(s,id,role)=>s.members.some(p=>p.id===id&&p.role===role&&p.status==='approved');
export function artPrune(s){const a=s.art;if(a&&(!approved(s,a.host,'host')||!approved(s,a.guest,'guest')))delete s.art;}
export function artView(s,m,now){
 const a=s.art;
 if(m.status!=='approved'||!a||!approved(s,a.guest,'guest')||(m.id!==a.host&&m.id!==a.guest))return null;
 const revealed=a.ready.length===2||(a.deadline>0&&now>=a.deadline);
 const {id,sheet,mode,host,guest,started,deadline,ready,reactions,timed,accepted}=a;const rev=mode==='secret'&&!revealed?(a.ownRev?.[m.id]||0):a.rev;
 return {id,sheet,mode,host,guest,started,deadline,timed,accepted,ready,revealed,rev,now,board:mode==='common'?a.board:a.works[m.id],works:mode==='secret'&&revealed?a.works:null,reactions:revealed?reactions:{}};
}
export function artOp(s,m,d,now,makeId){
 const fail=(status,error)=>({status,error});
 const ok=()=>({data:{ok:true,now,art:artView(s,m,now)}});
 if(d.op==='artPoll'||d.op==='artLobby'){
  return ok();
 }
 if(d.op==='artStart'){
  if(m.role!=='host')return fail(403,'Раунд начинает только ведущий.');
  if(!approved(s,d.target,'guest'))return fail(404,'Выбери гостя, которому уже разрешили войти.');
  if(typeof d.sheet!=='string'||!Object.hasOwn(SHEETS,d.sheet)||!['common','secret'].includes(d.mode)||(d.timed!==undefined&&typeof d.timed!=='boolean'))return fail(400,'Выбери готовый рисунок и режим.');
  const id=makeId();s.art={id,sheet:d.sheet,mode:d.mode,host:m.id,guest:d.target,started:now,deadline:0,accepted:false,timed:d.mode==='secret'&&d.timed===true,ready:[],board:{},works:{[m.id]:{},[d.target]:{}},reactions:{},rev:0};
  return ok();
 }
 const a=s.art,view=artView(s,m,now);
 if(!view||d.round!==a.id)return fail(409,'Этот раунд уже недоступен.');
 if(d.op==='artStop'){
  if(m.role!=='host')return fail(403,'Раунд останавливает ведущий.');
  delete s.art;return ok();
 }
 if(d.op==='artAccept'){
  if(m.id!==a.guest)return fail(403,'Приглашение принимает гость.');
  if(!a.accepted){a.accepted=true;if(a.timed)a.deadline=now+60000;}
  return ok();
 }
 if(!a.accepted)return fail(409,'Дождись согласия гостя.');
 if(d.op==='artReact'){
  if(!view.revealed||!['heart','star'].includes(d.item))return fail(400,'Выбери сердце или звезду после показа.');
  a.reactions[m.id]=d.item;a.rev++;return ok();
 }
 if(view.revealed||a.ready.includes(m.id))return d.op==='artReady'?ok():fail(409,'Рисунок уже завершён.');
 if(d.op==='artReady'){a.ready.push(m.id);a.rev++;return ok();}
 if(d.op==='artFill'){
  const r=typeof d.region==='string'&&/^(0|[1-9][0-9]{0,3})$/.test(d.region)?Number(d.region):d.region;
  const e=d.entry,b=a.mode==='common'?a.board:a.works[m.id];
  if(!Number.isInteger(r)||r<0||r>=SHEETS[a.sheet])return fail(400,'Такой детали нет.');
  if(e===null)delete b[r];
  else{
   if(!e||typeof e.c!=='string'||!/^#[0-9a-f]{6}$/i.test(e.c)||!EFFECTS.has(e.f))return fail(400,'Выбери цвет и эффект из палитры.');
   b[r]={c:e.c.toLowerCase(),f:e.f};
  }
  a.rev++;a.ownRev??={};a.ownRev[m.id]=(a.ownRev[m.id]||0)+1;
  // Revisions of individual secret fills must not leak the partner's progress.
  return ok();
 }
 return fail(400,'Неизвестное действие.');
}
