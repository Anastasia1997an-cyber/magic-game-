from pathlib import Path
import sys
f=Path(sys.argv[1])/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
# Dedicated kitchen icon matches the existing pearl-and-lavender dock symbols.
button='''<button class="icon" id="cook" type="button" aria-label="Королевская кухня" title="Королевская кухня"><svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 8c0-2 2-3 2-5m5 5c0-2 2-3 2-5m5 5c0-2 2-3 2-5" stroke="#b890b6" stroke-width="1.6" stroke-linecap="round"/><path d="M6 17H3m26 0h-3" stroke="#96628b" stroke-width="2.3" stroke-linecap="round"/><path d="M6 13h20v7.5c0 3.6-3 6.5-6.5 6.5h-7C8.9 27 6 24.1 6 20.5Z" fill="#ebc3cf" stroke="#92618f" stroke-width="1.8"/><path d="M5 13h22M8 11h16m-10-.5a2 2 0 0 1 4 0M11 23h10" stroke="#92618f" stroke-width="1.6" stroke-linecap="round"/><path d="M10 18v2.5" stroke="#fff8f1" stroke-width="1.7" stroke-linecap="round"/></svg></button>'''
replace('<button class="icon" id="shop" aria-label="Магазин мебели"></button>',button+'<button class="icon" id="shop" aria-label="Магазин мебели"></button>')
replace('function allModules(){const e=json("modules",[]);return[...[{id:"art",title:"Арт-студия",url:"art.html",kind:"art",built:!0},{id:"mario",title:"Платформер",url:"mario.html",kind:"games",built:!0},{id:"zoo",title:"Сказочный зоопарк",url:"zoo.html",kind:"games",built:!0}, {id:"culture",title:"Мир традиций",url:"culture.html",kind:"games",built:!0}, {id:"cook",title:"Королевская кухня",url:"culture.html?room=kitchen",kind:"games",built:!0}].filter(t=>!e.some(e=>t.id===e.id)),...e]}', '''function allModules(){const e=json("modules",[]).filter(m=>!['zoo','culture','cook'].includes(m.id)&&!/(?:^|\\/)(?:culture|zoo)\\.html(?:$|[?#])/i.test(m.url||''));return[...[{id:"art",title:"Арт-студия",url:"art.html",kind:"art",built:!0},{id:"mario",title:"Платформер",url:"mario.html",kind:"games",built:!0}].filter(t=>!e.some(e=>t.id===e.id)),...e]}''')
replace(",{id:'zoo',title:'Сказочный зоопарк',icon:'🦣',intro:'Познакомься с пушистым мамонтёнком в волшебном северном заповеднике.',module:'zoo.html'},{id:'culture',title:'Мир традиций',icon:'🏡',intro:'Собери традиционный домик, создай сувенир и приготовь угощение.',module:'culture.html'}",'')
# The approved porcelain set is one complete preview bundle, with no secondary coin purchases.
# Retain the classic dresses' coin prices and the free daily national wardrobe.
replace('copperTail:20,porcelainIce:28,porcelainGarden:32,porcelainMoon:36,porcelainGold:40','copperTail:20')
# Room allocations survive a full module round-trip; the old resident migration forced ponies back outdoors on every reload.
replace('if(t.resident&&(!["courtyard","kitchen"].includes(o.room)||!o.resident||o.look!==t.look)){const e={...o,...t,room:"kitchen"===o.room?"kitchen":"courtyard"};delete e.position,await db("pets","put",e)}', 'if(t.resident&&(!o.resident||o.look!==t.look||!allRooms().some(r=>r.id===o.room))){const e={...t,...o,resident:!0,look:t.look,room:allRooms().some(r=>r.id===o.room)?o.room:t.room};if(e.room!==o.room)delete e.position;await db("pets","put",e)}')
# Use the same iframe navigation/version mechanism as Art and Sound. No progress reset.
replace('</body></html>','''<style id="castleKitchenDockV558">
#cook svg{width:29px;height:29px}body[data-visiting] #cook{display:none!important}
@media (max-width:1100px) and (orientation:portrait){
 body:not([data-visiting]) .toolbar.dock,body:not([data-visiting]):has(#stage[data-room=wardrobe]) .toolbar.dock{grid-template-columns:repeat(8,minmax(0,1fr))!important;grid-auto-rows:44px!important;width:min(calc(100vw - 10px),456px)!important;max-width:calc(100vw - 10px)!important;gap:2px!important;padding:3px!important;overflow:visible!important}
 body:not([data-visiting]) .toolbar.dock .icon{min-width:0!important;width:100%!important;height:44px!important;min-height:44px!important}
}
@media (max-width:375px) and (orientation:portrait){
 :root{--m-dock:calc(108px + env(safe-area-inset-bottom,0px))!important}
 body:not([data-visiting]) .toolbar.dock,body:not([data-visiting]):has(#stage[data-room=wardrobe]) .toolbar.dock{width:auto!important;grid-template-columns:repeat(4,44px)!important;gap:4px 8px!important;padding:4px 7px!important}
}
@media (orientation:landscape) and (max-height:500px){#cook svg{width:25px;height:25px}}
</style><script id="castleKitchenDockV558JS">/* CASTLE_KITCHEN_DOCK_V558 */
(()=>{const b=document.getElementById('cook');if(!b)return;b.addEventListener('click',()=>{if(document.body.hasAttribute('data-visiting'))return;location.assign(new URL('culture.html?room=kitchen&from=castle-cook',location.href).href)});})();
</script>\n</body></html>''')
f.write_text(s)
