/* World wardrobe rewards: pure state transitions, no timers, no currency, no streaks. */
(function(root){
 'use strict';
 const validId=x=>typeof x==='string'&&/^[a-z][A-Za-z0-9_-]{0,47}$/.test(x);
 const validDay=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x);
 function normalize(raw,ids,worn){
  const hasState=!!raw&&typeof raw==='object'&&!Array.isArray(raw);
  const a=hasState&&Array.isArray(raw.acquired)?raw.acquired.filter(validId):[];
  // Keep the player's already worn world look from the old unrestricted release.
  const legacy=!hasState&&ids.includes(worn);
  if(legacy)a.push(worn);
  return {acquired:[...new Set(a)],firstChosen:legacy||raw?.firstChosen===true,lastDay:hasState&&validDay(raw.lastDay)?raw.lastDay:null};
 }
 function localDay(d=new Date()){
  if(!Number.isFinite(d.getTime()))return null;
  return String(d.getFullYear()).padStart(4,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 }
 function missing(state,ids){return [...new Set(ids.filter(validId))].filter(id=>!state.acquired.includes(id))}
 function canChoose(state,id,ids){return !state.firstChosen&&ids.includes(id)&&!state.acquired.includes(id)}
 function choose(state,id,ids){
  if(!canChoose(state,id,ids))return {state,id:null,reason:'unavailable'};
  return {state:{...state,firstChosen:true,acquired:[...state.acquired,id]},id,reason:null};
 }
 function chestStatus(state,ids,day){
  if(!missing(state,ids).length)return 'complete';
  if(!validDay(day))return 'unavailable';
  if(state.lastDay&&day<=state.lastDay)return 'today';
  return 'ready';
 }
 function chest(state,ids,day,random=Math.random){
  const reason=chestStatus(state,ids,day);
  if(reason!=='ready')return {state,id:null,reason};
  const pool=missing(state,ids),r=Number(random()),i=Number.isFinite(r)?Math.max(0,Math.min(pool.length-1,Math.floor(r*pool.length))):0,id=pool[i];
  return {state:{...state,lastDay:day,acquired:[...state.acquired,id]},id,reason:null};
 }
 root.CastleWorldRewards={normalize,localDay,missing,canChoose,choose,chestStatus,chest};
})(typeof window==='undefined'?globalThis:window);
