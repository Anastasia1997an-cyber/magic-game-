from pathlib import Path
import sys
src=dst=Path(sys.argv[1]);assert src.is_dir()
old='return newVisit||(steps>=3&&Date.now()-(x.lastAt||0)>=25000);'
new='return (newVisit&&steps>=1)||(steps>=3&&Date.now()-(x.lastAt||0)>=25000);'
for name in ['game.html','game-mobile.html']:
 p=src/name;s=p.read_text()
 assert s.count(old)==1
 s=s.replace(old,new)
 assert s.count("storyPaceActivity('milestone:'+k);storyPaceWake()")==1
 s=s.replace("storyPaceActivity('milestone:'+k);storyPaceWake()","if(visit>0&&k!=='migration')storyPaceActivity('milestone:'+k);storyPaceWake()")
 begin=s.index('function openedRooms(st){const open=')
 end=s.index('\nfunction newBaby',begin)
 legacy=s[begin:end].replace('function openedRooms(st)','function priorOpenedRoomsR21(st)',1)
 patched=legacy+'''
/* R21 story progression: preserve previously earned room access before enforcing new gates.
   This independent key never edits the saved story, clue list, friend list, pet or Ella state. */
const ROOM_GATE_R21='cloudCastle.storyRoomGate.v1';
let roomGateR21=null;
function roomGateR21Write(){
 try{localStorage.setItem(ROOM_GATE_R21,JSON.stringify({v:1,opened:[...roomGateR21]}))}catch{}
}
function roomGateR21Read(){
 if(roomGateR21)return roomGateR21;
 let stored=null,oldStory=null;
 try{stored=JSON.parse(localStorage.getItem(ROOM_GATE_R21)||'null');oldStory=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
 if(stored?.v===1&&Array.isArray(stored.opened))roomGateR21=new Set(stored.opened.filter(k=>ids.has(k)));
 else{
  // Existing installs retain the exact access they had on the old progression rules.
  roomGateR21=oldStory&&Array.isArray(oldStory.found)?priorOpenedRoomsR21(oldStory):new Set();
  roomGateR21Write();
 }
 return roomGateR21;
}
function roomGateR21Clean(id){
 try{const r=JSON.parse(localStorage.getItem('cloudCastle.restoration.v1')||'null');
 const room=r?.version===1?r.rooms?.[id]:null;return room?.clean===true||room?.legacy===true||window.__castleRestoreFailOpen===true;
 }catch{return window.__castleRestoreFailOpen===true}
}
function openedRooms(st){
 const saved=roomGateR21Read(),open=new Set(['courtyard','living',...saved]);
 const allFound=(id)=>completed(st,id);
 const clean=(id)=>roomGateR21Clean(id);
 const cook=()=>r12RoomMilestone('cook');
 let changed=true;
 function unlock(id,condition){if(condition&&!open.has(id)){open.add(id);changed=true}}
 while(changed){changed=false;
  unlock('art',open.has('living')&&clean('living'));
  unlock('kitchen',open.has('living')&&clean('living')&&friendIsKnown('prince0'));
  unlock('bathroom',open.has('kitchen')&&clean('kitchen')&&cook()&&friendIsKnown('lady2'));
  unlock('bedroom',open.has('kitchen')&&clean('kitchen')&&cook()&&allFound('kitchen'));
  unlock('pillows',open.has('bathroom')&&clean('bathroom')&&allFound('bathroom'));
  unlock('wardrobe',open.has('bedroom')&&clean('bedroom')&&allFound('bedroom'));
  unlock('sound',open.has('kitchen')&&clean('kitchen')&&cook());
  unlock('school',open.has('bathroom')&&clean('bathroom')&&allFound('bathroom'));
  unlock('home',open.has('pillows')&&clean('pillows')&&allFound('pillows')&&open.has('wardrobe')&&clean('wardrobe')&&friendHallAllowed(st,open));
  unlock('nursery',open.has('wardrobe')&&open.has('home')&&allFound('wardrobe')&&allFound('home'));
 }
 if([...open].some(id=>!saved.has(id))){for(const id of open)saved.add(id);roomGateR21Write()}
 return open;
}
'''
 s=s[:begin]+patched+s[end:]
 (dst/name).write_text(s)
 print(name,len(s))
