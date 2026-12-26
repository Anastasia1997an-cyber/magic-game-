from pathlib import Path
import sys
src=dst=Path(sys.argv[1]);assert src.is_dir()
begin='let roomGateR21=null;'
end='function roomGateR21Clean(id){'
replacement='''let roomGateR21=null,roomGateCalendarR21=null;
// A castle day follows the local civil calendar, not 24 hours of play.
// Preserve a monotonic high-water date and all already open rooms.
const ROOM_GATE_DAY_R21=Object.freeze({courtyard:1,living:1,art:1,kitchen:1,bathroom:2,bedroom:2,sound:2,pillows:3,wardrobe:3,school:3,home:4,nursery:4});
function roomGateR21CivilDay(d=new Date()){
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function roomGateR21Calendar(stored){
 const today=roomGateR21CivilDay(),old=stored?.calendar;
 if(old&&Number.isSafeInteger(old.startDay)&&Number.isSafeInteger(old.maxDay)&&old.maxDay>=old.startDay){
  return {startDay:old.startDay,maxDay:Math.max(old.maxDay,today)};
 }
 return {startDay:today,maxDay:today};
}
function roomGateR21Write(){
 try{localStorage.setItem(ROOM_GATE_R21,JSON.stringify({v:1,opened:[...roomGateR21],calendar:roomGateCalendarR21}))}catch{}
}
function roomGateR21Read(){
 if(roomGateR21)return roomGateR21;
 let stored=null,oldStory=null;
 try{stored=JSON.parse(localStorage.getItem(ROOM_GATE_R21)||'null');oldStory=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
 roomGateCalendarR21=roomGateR21Calendar(stored);
 if(stored?.v===1&&Array.isArray(stored.opened))roomGateR21=new Set(stored.opened.filter(k=>ids.has(k)));
 else{
  // Existing installs retain the exact access they had on the old progression rules.
  roomGateR21=oldStory&&Array.isArray(oldStory.found)?priorOpenedRoomsR21(oldStory):new Set();
 }
 if(!stored?.calendar||stored.calendar.startDay!==roomGateCalendarR21.startDay||stored.calendar.maxDay!==roomGateCalendarR21.maxDay)roomGateR21Write();
 return roomGateR21;
}
function roomGateR21Day(){
 roomGateR21Read();
 const today=roomGateR21CivilDay();
 if(today>roomGateCalendarR21.maxDay){roomGateCalendarR21.maxDay=today;roomGateR21Write()}
 return Math.max(1,Math.min(4,roomGateCalendarR21.maxDay-roomGateCalendarR21.startDay+1));
}
function roomGateR21VisibleChapters(open){
 // Show the rooms already explored and just one mystery door. No artwork or
 // labels of later chapters are shown before they are earned.
 const available=chapters.filter(c=>open.has(c.id));
 const next=chapters.find(c=>!open.has(c.id)&&(ROOM_GATE_DAY_R21[c.id]||1)<=roomGateR21Day())||chapters.find(c=>!open.has(c.id));
 return next?[...available,next]:available;
}
'''
unlockOld='function unlock(id,condition){if(condition&&!open.has(id)){open.add(id);changed=true}}'
unlockNew='function unlock(id,condition){if(condition&&(ROOM_GATE_DAY_R21[id]||1)<=roomGateR21Day()&&!open.has(id)){open.add(id);changed=true}}'
listOld="const list=el('div','journeyGrid');for(const c of chapters){"
listNew="const list=el('div','journeyGrid');for(const c of roomGateR21VisibleChapters(open)){"
hintOld="noteEl.textContent=c.id==='home'&&!friendLegacyHallAccess?"
hintNew="noteEl.textContent=(ROOM_GATE_DAY_R21[c.id]||1)>roomGateR21Day()?'Эта тайная дверь откроется в один из следующих дней. Пока можно играть в открытых комнатах.':c.id==='home'&&!friendLegacyHallAccess?"
for name in ['game.html','game-mobile.html']:
 s=(src/name).read_text()
 assert s.count(begin)==1 and s.count(end)==1
 s=s[:s.index(begin)]+replacement+s[s.index(end):]
 for a,b in [(unlockOld,unlockNew),(listOld,listNew),(hintOld,hintNew)]:
  assert s.count(a)==1,(name,a,s.count(a));s=s.replace(a,b)
 (dst/name).write_text(s)
 print(name,'calendar patched')
