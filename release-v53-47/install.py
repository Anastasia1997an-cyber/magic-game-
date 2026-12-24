from pathlib import Path
import sys
site=Path(sys.argv[1]);here=Path(__file__).parent
p=site/'game.html';s=p.read_text()
def once(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
a=s.index('function worldChestOpen(){');b=s.index('function worldChestTile(){',a)
s=s[:a]+(here/'chest_ui.js').read_text()+'\ndressMigrate();\n'+s[b:]
once("lastDay:hasState&&validDay(raw.lastDay)?raw.lastDay:null}", "lastDay:hasState&&validDay(raw.lastDay)?raw.lastDay:null,lastPrize:hasState&&validId(raw.lastPrize)&&a.includes(raw.lastPrize)?raw.lastPrize:null}")
once("status==='today'?'Сундук уже открыт'", "status==='today'?'Мой подарок'")
once("status==='today'?'Сегодня сундук уже открыт. Новый будет завтра'", "status==='today'?'Посмотреть сегодняшний подарок'")
once("b.disabled=status!=='ready';", "b.disabled=status==='unavailable';")
once("o.unshift(worldChestTile())", "o.unshift(worldChestTile(),makeButton('mirrorTile worldRewardTile collectionAction','Моя коллекция нарядов','<span aria-hidden=\"true\">👑</span><small>Коллекция</small>',worldCollectionPanel))")
once("const id=worldUnlocked(chosen)?chosen:", "const id=dressAllowed(chosen)?chosen:")
once("clothes.some(x=>x.id===id)&&worldUnlocked(id)", "clothes.some(x=>x.id===id)&&dressAllowed(id)")
once("function wardrobeWear(e,t=!0){", "function wardrobeWear(e,t=!0){if(room.id==='wardrobe'&&dressingRoom&&!dressOwned(e))return void dressBuyPanel(e);")
once('n.dataset.value=String(t),n}function mirrorThumb', 'n.dataset.value=String(t),o==="outfit"?dressDecorate(n,t):n}function mirrorThumb')
once('if(!clothes.some(x=>x.id===ordinary))return false;', 'if(!clothes.some(x=>x.id===ordinary)||!dressAllowed(ordinary))return false;')
once('else if(!partyDresses.some(t=>t[0]===e))e="rose";', 'else if(!partyDresses.some(t=>t[0]===e)||!dressAllowed(e==="mintball"?"mint":e==="goldball"?"rose":e))e="rose";')
once('...partyDresses]:partyDresses)){const a=choice', '...partyDresses]:partyDresses).filter(t=>dressAllowed(t[0]==="mintball"?"mint":t[0]==="goldball"?"rose":t[0]))){const a=choice')
once('✦ Фарфоровая коллекция · пробная версия. Все наряды сейчас доступны.', '✦ Фарфоровая коллекция · новые платья за игровые монеты.')
once('Пять эксклюзивных нарядов фарфоровой Миры, включая новую Розовую жемчужину. Сейчас все доступны для бесплатной примерки и игры: покупки и оплата ещё не подключены.', 'Розовая жемчужина входит в пробную коллекцию. Остальные платья открываются за игровые монеты; их можно сначала посмотреть. Оплата настоящими деньгами не подключена.')
# Add a distinct door overlay to fit the painted open wardrobes in the 3 newer themes.
once('function layout(){\n if(!active())return;const v=view,g=geometry();','''function themedDoorMarkup(theme){
 const colors=theme==='celestial'?['#b9bfe6','#8799ca','#eeeaff','#c5c6e6','#f7e6bf']:theme==='floral'?['#fff0cf','#d5bd85','#fff9db','#acb58c','#e7a58d']:['#fff2e1','#d5b789','#fcf8f6','#8c9cc5','#dfc0d0'];
 return [0,1].map(side=>{const id='door'+theme+side,mirror=side?'translate(100 0) scale(-1 1)':'';
 return `<svg viewBox="0 0 100 180" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x2="1" y2=".6"><stop stop-color="${colors[2]}"/><stop offset=".48" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><rect x="1" y="1" width="98" height="178" rx="4" fill="url(#${id})" stroke="${colors[1]}" stroke-width="2"/><rect x="7" y="6" width="86" height="168" rx="8" fill="none" stroke="${colors[2]}" stroke-width="2"/><path d="M15 157V44 Q15 18 50 13 Q85 18 85 44V157Q50 171 15 157Z" fill="${colors[0]}" stroke="${colors[1]}" stroke-width="2"/><path d="M21 150V46 Q21 25 50 20 Q79 25 79 46V150Q50 162 21 150Z" fill="none" stroke="${colors[2]}"/><g transform="${mirror}"><path d="M36 135Q58 110 46 86T55 45 M46 86q-17-12-19-2q3 10 18 5m5-21q17-12 20-2q-3 10-19 6m-2 39q19 1 17 10q-8 9-17-6" fill="none" stroke="${colors[3]}" stroke-width="2"/>${[44,77,122].map((y,i)=>theme==='celestial'?'<path d="M50 '+(y-10)+'l3 7 8 3-8 3-3 7-3-7-8-3 8-3z" fill="'+colors[4]+'"/>':'<g transform="translate('+ (i===1?41:53)+' '+y+')">'+[0,72,144,216,288].map(a=>'<ellipse cy="-4" rx="3.1" ry="5.3" transform="rotate('+a+')" fill="'+colors[4]+'"/>').join('')+'<circle r="2" fill="#d9b670"/></g>').join('')}<rect x="86" y="77" width="4" height="22" rx="2" fill="#ab8957" stroke="#f8dfa3" stroke-width="1"/></g></svg>`}).join('');
}
function layout(){
 if(!active())return;const v=view,g=geometry();''')
once("v.wardrobePatch.hidden=!v.clothes||themed;v.drawerPatch.hidden=!v.drawer||themed;", """v.wardrobePatch.hidden=!v.clothes||themed;v.drawerPatch.hidden=!v.drawer||themed;
 const theme=themed?.split(':')[1],bounds={porcelain:[.052,.197,.219,.384],floral:[.02,.216,.28,.317],celestial:[.032,.22,.266,.294]}[theme];
 v.themeDoors.hidden=!bounds;
 if(bounds){if(v.themeDoors.dataset.theme!==theme){v.themeDoors.dataset.theme=theme;v.themeDoors.innerHTML=themedDoorMarkup(theme)}box(v.themeDoors,g,...bounds,true);v.themeDoors.classList.toggle('open',v.clothes);}
""")
once("const wardrobePatch=sprite('wardrobe','vanityRoomOverlay'),drawerPatch=sprite('drawer','vanityRoomOverlay');stage.append(wardrobePatch,drawerPatch);", "const wardrobePatch=sprite('wardrobe','vanityRoomOverlay'),drawerPatch=sprite('drawer','vanityRoomOverlay'),themeDoors=el('div','themeWardrobeDoors');themeDoors.hidden=true;themeDoors.setAttribute('aria-hidden','true');stage.append(wardrobePatch,drawerPatch,themeDoors);")
once("Object.assign(v,{wardrobePatch,drawerPatch,closetHot", "Object.assign(v,{wardrobePatch,drawerPatch,themeDoors,closetHot")
once("view.clothes=false;stage.classList.remove('clothesFocus');", "view.clothes=false;worldClearPreview();stage.classList.remove('clothesFocus');")
once("v.closetShortcut.classList.toggle('showShortcut',!closetVisible);", "v.closetShortcut.classList.toggle('showShortcut',!closetVisible);")
# clarification and improved button text on shortcut
once("v.closetShortcut.setAttribute('aria-expanded',String(v.clothes));", "v.closetShortcut.setAttribute('aria-expanded',String(v.clothes));v.closetShortcut.setAttribute('aria-label',v.clothes?'Закрыть шкаф одежды':'Открыть шкаф одежды');")
once('</head>','<style id="worldChestV547">'+(here/'chest.css').read_text()+'</style></head>')
p.write_text(s)
for n in ('index.html','sw.js'):
 q=site/n;v=q.read_text();assert '53.46' in v;q.write_text(v.replace('53.46','53.47'))
print('Chest, wardrobe doors, fixed-price outfits installed.')
