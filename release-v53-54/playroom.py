from pathlib import Path
import sys
f=Path(sys.argv[1])/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
replace('for(const[e,t,o]of[["chest",22,69],["teddy",79,58]]){const a=itemNode(e);a&&(at(a,t,o),a.classList.add("belongsToyCorner"))}const p=itemNode("chest");p&&(p.dataset.toy="chest",p.setAttribute', 'for(const[e,t,o]of[["chest",22,69],["teddy",79,58]]){const a=itemNode(e);if(a){const saved=e==="chest"?playroomSavedPosition(a.dataset.key,[t,o]):[t,o];at(a,...saved);a.classList.add("belongsToyCorner")}}const p=itemNode("chest");p&&(p.dataset.toy="chest",p.dataset.drag="furniture",p.setAttribute')
replace('function playRestPoints(count){',r'''/* PLAYROOM_MOVABLE_REST_V554 */
function playroomSavedPosition(key,fallback){const value=json('positions',{})?.pillows?.[key];return Array.isArray(value)&&value.length===2&&value.every(Number.isFinite)?[limit(value[0],8,92),limit(value[1],59,95)]:fallback;}
function playRestSlotMap(list=bedtime().yard){
 const prior=json('playRestSlots',{})||{},slots={},used=new Set();
 for(const id of list){const index=prior[id];if(Number.isInteger(index)&&index>=0&&index<Math.max(4,list.length+4)&&!used.has(index)){slots[id]=index;used.add(index)}}
 for(const id of list)if(!(id in slots)){let index=0;while(used.has(index))index++;slots[id]=index;used.add(index)}
 if(JSON.stringify(prior)!==JSON.stringify(slots))putJSON('playRestSlots',slots);return slots;
}
function playRestLayout(nest){if(room.id!=='pillows'||!nest?.matches('.playRestNest'))return;const [x,y]=position(nest);nest.style.setProperty('--playRestZ',String(Math.max(72,Math.round(y)+1)));const index=nest.dataset.playRestSlot,sleeper=stage.querySelector('.playRestSleeper[data-play-rest-owner="'+index+'"]');if(!sleeper)return;
 at(sleeper,x,y-1.6);sleeper.style.setProperty('--playRestZ',String(Math.max(73,Math.round(y)+2)));sleeper.classList.toggle('playRestCarried',nest.classList.contains('held'));
}
function playroomDragTarget(pressed){if(room.id!=='pillows'||!pressed)return pressed;return pressed.dataset.playRestOwner!==undefined?artElements.get('play-rest:'+pressed.dataset.playRestOwner)||pressed:pressed;}
function playroomFurnDrag(node){return room.id==='pillows'&&!!node&&(node.matches('.playRestNest')||node.dataset.toy==='chest');}
function playRestPoints(count){''')
replace('const count=Math.max(4,list.length),points=playRestPoints(count),width=Math.min(15,55/Math.max(4,Math.ceil(count/2)));\n  points.forEach(([x,y],i)=>{\n   const src=makeBedGraphic(\'cloudNest\'),nest=makeEntity(\'petbed\',\'play-rest:\'+i,x,y,12,src.ar,src.markup,\'playRestNest\');\n   nest.dataset.playRestSlot=String(i);nest.style.setProperty(\'--playNestWidth\',width+\'%\');nest.setAttribute(\'aria-label\',list[i]?\'Лежанка: \'+word(list[i]):\'Свободная лежанка \'+(i+1));\n   const p=pets.find(p=>p.id===list[i]);if(!p)return;',r'''const slots=playRestSlotMap(list),occupants=new Map(Object.entries(slots).map(([id,i])=>[i,id])),count=Math.max(4,list.length,1+Math.max(-1,...Object.values(slots))),points=playRestPoints(count),width=Math.min(15,55/Math.max(4,Math.ceil(count/2)));
  points.forEach((point,i)=>{
   const key='play-rest:'+i,[x,y]=playroomSavedPosition(key,point),src=makeBedGraphic('cloudNest'),nest=makeEntity('petbed',key,x,y,12,src.ar,src.markup,'playRestNest');
   nest.dataset.playRestSlot=String(i);nest.dataset.drag='furniture';nest.style.setProperty('--playNestWidth',width+'%');nest.style.setProperty('--playRestZ',String(Math.max(72,Math.round(y)+1)));const id=occupants.get(i);nest.setAttribute('aria-label',id?'Лежанка: '+word(id):'Свободная лежанка '+(i+1));
   const p=pets.find(p=>p.id===id);if(!p)return;''')
replace("sleeper.dataset.yardPet=p.id;sleeper.setAttribute('aria-label','Разбудить: '+word(p.id));", "sleeper.dataset.yardPet=p.id;sleeper.dataset.playRestOwner=String(i);sleeper.style.setProperty('--playRestZ',String(Math.max(73,Math.round(y)+2)));sleeper.setAttribute('aria-label','Разбудить: '+word(p.id));")
replace("function playRestChoose(index){const bed=bedtime();if(bed.yard[index])return void wakeYardSleeper(bed.yard[index]);", "function playRestChoose(index){const bed=bedtime(),slots=playRestSlotMap(bed.yard),occupied=Object.keys(slots).find(id=>slots[id]===index);if(occupied)return void wakeYardSleeper(occupied);")
replace("b.yard.push(p.id);writeBedtime(b);window.CastleNeeds?.care(p.id,'sleep');closePanel();await loadWorld();tone('petbed')", "const slots=playRestSlotMap(b.yard);b.yard.push(p.id);slots[p.id]=index;putJSON('playRestSlots',slots);writeBedtime(b);window.CastleNeeds?.care(p.id,'sleep');closePanel();await loadWorld();tone('petbed')")
# Preserve tap semantics for an occupied bed; dragging the pet's sleeping sprite moves the bed without waking it.
replace('const t=e.target.closest("[data-key]"),o=stage.getBoundingClientRect(),a=t?.getBoundingClientRect(),r=!prefs.speech&&!(visiting()&&"guest"===visit.self.role)&&t?.dataset.drag;move={node:t,kind:r,', 'const pressed=e.target.closest("[data-key]"),t=playroomDragTarget(pressed),o=stage.getBoundingClientRect(),a=t?.getBoundingClientRect(),r=!prefs.speech&&!(visiting()&&"guest"===visit.self.role)&&!(playroomFurnDrag(t)&&(toyRoom?.circle||pillowRoom?.flight||toyRoom?.reading))&&t?.dataset.drag;move={node:t,tapNode:pressed,kind:r,')
replace('t.newX=limit(t.oldX+o/t.b.width*100,7,93),t.newY=limit(t.oldY+a/t.b.height*100,Math.min(79,t.rect.height/t.b.height*100+3),95),at(t.node,t.newX,t.newY),', 't.newX=limit(t.oldX+o/t.b.width*100,playroomFurnDrag(t.node)?Math.max(8,50*t.rect.width/t.b.width):7,playroomFurnDrag(t.node)?Math.min(92,100-50*t.rect.width/t.b.width):93),t.newY=limit(t.oldY+a/t.b.height*100,playroomFurnDrag(t.node)?59:Math.min(79,t.rect.height/t.b.height*100+3),95),at(t.node,t.newX,t.newY),playRestLayout(t.node),')
replace('at(e.node,e.oldX,e.oldY),t&&parkAnimal', 'at(e.node,e.oldX,e.oldY),playRestLayout(e.node),t&&parkAnimal')
replace('o.node?.classList.remove("held"),o.t!==rendered', 'o.node?.classList.remove("held"),playRestLayout(o.node),o.t!==rendered')
replace('layoutStoryRoom(o.node),animate(o.node,"bounce",620),void tone', 'layoutStoryRoom(o.node),!playroomFurnDrag(o.node)&&animate(o.node,"bounce",620),void tone')
replace('o.node?playWith(o.node):prefs.speech?', 'o.node?playWith(o.tapNode||o.node):prefs.speech?')
replace('</body></html>', '''<style id="playroomMovableRestV554">#stage[data-room=pillows] .playRestNest{z-index:var(--playRestZ,72)!important}#stage[data-room=pillows] .playRestSleeper{z-index:var(--playRestZ,73)!important}#stage[data-room=pillows] .playRestNest.held{z-index:110!important}#stage[data-room=pillows] .playRestSleeper.playRestCarried{z-index:111!important}#stage[data-room=pillows] .playRestNest.held .piece,#stage[data-room=pillows] .entity[data-toy=chest].held .piece{transform:none!important;animation:none!important}#stage[data-room=pillows] .entity[data-toy=chest].held{z-index:110!important}</style>\n</body></html>''')
f.write_text(s)
