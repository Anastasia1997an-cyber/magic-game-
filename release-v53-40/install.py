from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'culture.html'
s=p.read_text()
def replace(old,new):
 global s
 assert s.count(old)==1,(old[:90],s.count(old))
 s=s.replace(old,new,1)
replace("const stage=ready?", """// KITCHEN_CHILD_FLOW_V1: the meal is consumed, but the recipe remains collected.
    const shortHint=current?(current.wait?'Подожди…':({cutItem:'Веди ножом ↓',moveItem:'Перетащи →',waterPot:'Налей воду',drainDetail:'Переложи →',putOven:'В духовку →',takeOven:'Достань →',takePan:'На тарелку →',flipDetail:'Переверни ↑',pipe:'Веди и нажимай',garnishDetail:sprinkleKinds.has(current.item)?'Посыпь над блюдом':'Положи на блюдо',seasonDetail:'Веди над блюдом',squeezeDetail:'Подержи над чашей',drizzle:'Полей и веди',dressing:'Полей овощи',whisk:'Мешай по кругу ↻',stir:'Мешай по кругу ↻',knead:'Разомни',roll:'Води скалкой ↔',mash:'Разомни',soupServe:'Наклони половник',decorate:'Положи на блюдо'}[current.kind]||'Води пальчиком ↔')):'';
    const stage=served?'<div class="ckServedHeart" aria-hidden="true">♡<i>✦</i><b>✧</b></div>':ready?""")
replace('class="cultureKitchen";','class="cultureKitchen";') if False else None
replace('    mount.innerHTML=`\n<style>','    mount.classList.toggle("ckMealServed",served); mount.classList.toggle("ckTrayReady",ready&&!served); mount.innerHTML=`\n<style>')
replace('</style>\n<div class="ckLayout">','''/* KITCHEN_CHILD_FLOW_V1 */
.ckServedHeart{position:absolute;left:45%;top:38%;color:#e78da9;font-size:clamp(54px,12vw,92px);font-weight:bold;text-shadow:0 2px 6px #fff;pointer-events:none;animation:ckThanksHeart 1.15s ease-out forwards}
.ckServedHeart i,.ckServedHeart b{position:absolute;color:#ffdc8d;font-size:.45em;font-style:normal;left:-32%;top:0}.ckServedHeart b{left:auto;right:-30%;top:32%}
@keyframes ckThanksHeart{0%{opacity:0;transform:scale(.55)}30%{opacity:1;transform:scale(1.05)}75%{opacity:.9}100%{opacity:0;transform:translateY(-32px) scale(.8)}}
.cultureKitchen .ckNextDish{width:100%;min-height:54px;font-size:19px;border:2px solid #d6aa59;background:linear-gradient(135deg,#fff1bf,#f6d692);color:#67472a;box-shadow:0 0 0 3px #ffe2a5;display:flex;align-items:center;justify-content:center;gap:8px;animation:ckChildPulse 1.8s ease-in-out infinite}
@keyframes ckChildPulse{0%,100%{box-shadow:0 0 0 2px #e6bf78a0}50%{box-shadow:0 0 0 6px #dfab493c}}
.cultureKitchen .ckNextDish[aria-expanded=true]{animation:none;box-shadow:none;background:#fff2dc}
.ckMealServed .ckReaction{text-align:center;background:none;border:0;box-shadow:none}
.ckTrayReady .ckLive{display:none}.ckTrayReady [data-reset]{display:none}.ckTrayReady .ckSavedPreview{display:none}
.cultureKitchen .ckCategories{flex-wrap:wrap;overflow:visible}.cultureKitchen .ckCategory{flex:1 0 auto;min-height:36px}
.ckTrayReady .ckPlateGrid{gap:5px;margin:3px 0}.ckTrayReady [data-plate]{min-width:42px;width:42px;height:40px;padding:4px;display:grid;place-items:center}.ckPlateSwatch{width:24px;height:24px;border-radius:50%;border:2px solid #d6b36e;box-shadow:inset 0 0 0 2px #fff9;display:block;background:var(--swatch)}
.ckMealServed .ckSteps{display:none}
.cultureKitchen .ckChildHint{margin:2px 0!important;font-size:13px;font-weight:650;color:#805c45}
.cultureKitchen .ckPanel h3{font-size:clamp(15px,2.4vw,20px)}
.cultureKitchen .ckStep{font-size:16px;min-height:25px;line-height:1.15}
.cultureKitchen .ckPanel .ckFacts{background:none;border:0;margin:0;padding:2px 4px}
.ckFacts summary{font-size:11px;color:#987b75;cursor:pointer}
.ckRecipe small,.ckPanelTitle small{display:none}
.ckLive:empty{display:none}.cultureKitchen .ckLive{min-height:0;margin:3px 0;font-size:11px}
.ckIngredient:not(:disabled):nth-child(1 of :not(:disabled)),.ckGuest[data-serve]:first-child,.ckFinTool,.ckDetailSource{outline:2px solid #dfb86c;outline-offset:-2px;box-shadow:0 0 0 2px #ffe2a5;animation:ckChildPulse 1.8s ease-in-out infinite}
.ckIngredient:disabled{opacity:.55}
.ckGuest{min-width:56px;min-height:52px;padding:4px 3px}
.ckGuest strong{font-size:11px;line-height:1.15;display:block}
.ckGuestArt{width:42px;height:40px}
.ckMealServed .ckMenuToggle{display:none}
.ckMealServed .ckMenuBottom:has(.ckMenuContent[hidden]){display:none}
.ckSaved{padding:9px}.ckSaved summary{cursor:pointer;font-weight:700;color:#805d76;font-size:14px}
.ckSavedPreview{margin-top:5px}
@media(max-width:600px){.cultureKitchen .ckRecipes{grid-template-columns:repeat(3,minmax(0,1fr));max-height:42dvh;overflow-y:auto;overflow-x:hidden}.ckThumb{height:60px}.ckRecipe strong{font-size:12px}.cultureKitchen .ckCategories{gap:4px}.ckCategory{font-size:12px;padding:5px 8px}.ckGuests{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.cultureKitchen .ckNextDish,.cultureKitchen .ckIngredient,.cultureKitchen .ckGuest,.cultureKitchen .ckFinTool,.cultureKitchen .ckDetailSource{animation:none!important}}
</style>
<div class="ckLayout">''')
replace("${r.native?' · '+esc(r.native):''}","") # title shorter; full facts retained below
replace("${step>i?'✓':i+1} ${esc(s)}","${step>i?'✓':['🥕','🔪','🍳','🍽'][i]}")
replace('class="ckStep ${step>i?', 'aria-label="${esc(s)}" title="${esc(s)}" class="ckStep ${step>i?')
replace('''<h3>Спасибо за угощение! ♡</h3><p>${r.cat==='pets'?'Питомец рад угощению!':'Друзья рады попробовать '+esc(r.name)+'.'}</p><span>✧ Памятный знак получен ✧</span></div><div class="controls"><button type="button" class="primary" data-reset>Приготовить ещё</button></div>''','''<h3>Спасибо! ♡</h3></div><div class="controls"><button type="button" class="primary ckNextDish" data-new-dish aria-expanded="${menuOpen}"><span aria-hidden="true">${menuOpen?'↑':'🍳'}</span>${menuOpen?'Выбери блюдо':'Новое блюдо →'}</button></div>''')
replace("<h3>${esc(r.finished)}</h3><p>${r.cat==='pets'?'Выбери питомца.':'Угости друзей.'}</p>",'<h3>Кого угостим? ♡</h3>')
replace("<p>${r.items[pending.n][2]==='ingredient_eggs'?'Поиграй с продуктом над миской.':'Возьми графин, подними над чашей и подержи, пока наливка закончится.'}</p>",'<p class="ckChildHint">${r.items[pending.n][2]===\'ingredient_eggs\'?(pending.cracked?\'Открой над миской\':\'Постучи по яйцу\'):\'Подними графин ↑\'}</p>')
replace('data-plate="${id}" aria-pressed="${dishStyle===id}">${esc(n)}</button>','''data-plate="${id}" aria-label="${esc(n)}" title="${esc(n)}" aria-pressed="${dishStyle===id}"><span class="ckPlateSwatch" aria-hidden="true" style="--swatch:${({ivory:'#fff4dc',rose:'#edc0d2',mint:'#bce0c9'})[id]}"></span></button>''')
replace('aria-pressed="${category===id}">${n}</button>','''aria-pressed="${category===id}" aria-label="${esc(n)}">${({royal:'👑 Королевские',national:'🌍 Народные',sweets:'🧁 Сладости',soups:'🥣 Супы',salads:'🥗 Салаты',mains:'🍽 Горячее',pets:'🐾 Питомцам'})[id]}</button>''')
replace("<h3>Добавь продукты</h3><p>${prepBoard?'Перетащи продукт на стол или нажми.':'Перетащи продукт в миску или нажми на него.'}</p>","<h3>Добавь продукты →</h3>")
replace("<p>Продукты: ${added.size} из ${r.items.length}</p>","")
replace("<p>${esc(current.hint)}</p>","<p class=\"ckChildHint\">${esc(shortHint)}</p>")
replace("Помочь с шагом ✧","Помощь ✧")
replace("✧ Готовится само ✧","⏳ Готовится")
replace("${esc(message)}</p>","${esc(message.length>40?'':message)}</p>")
replace("<div class=\"roomFact ckFacts\"><strong>О блюде</strong><p>${esc(r.fact)}</p><details><summary>Для родителей</summary>","<div class=\"roomFact ckFacts\"><details><summary>О блюде · родителям</summary><p>${esc(r.fact)}</p>")
replace("☰ Блюда и заказы","🍳 Другое блюдо")
replace("<h3>Мои блюда на столе ✦</h3>","<details><summary>📖 Мои рецепты (${unlocked.size})</summary>")
replace("Здесь появятся блюда, которые ты приготовишь.</p>'}</section>","Здесь будут твои рецепты.</p>'}</details></section>")
replace("if(d.menu!==undefined){menuOpen=!menuOpen;render();}","""if(d.newDish!==undefined){menuOpen=!menuOpen;render();if(menuOpen)requestAnimationFrame(()=>mount.querySelector('.ckMenuContent')?.scrollIntoView({block:'nearest',behavior:'auto'}));}
    else if(d.menu!==undefined){menuOpen=!menuOpen;render();}""")
replace("if(category!==d.category){category=d.category;const next=recipes.find(x=>x.cat===category);if(next)reset(next);menuOpen=true;sound('tap');render();}","if(category!==d.category){category=d.category;menuOpen=true;sound('tap');render();}")
replace("if(next){if(next!==r)reset(next);menuOpen=false;sound('tap');render('Новое блюдо!')}","if(next){if(next!==r||served)reset(next);menuOpen=false;sound('tap');render();requestAnimationFrame(()=>mount.querySelector('.ckKitchenScene')?.scrollIntoView({block:'nearest',behavior:'auto'}))}")
replace("if(next!==r)reset(next);menuOpen=false;sound('tap');render('Приготовим заказ!')","if(next!==r||served)reset(next);menuOpen=false;sound('tap');render('Готовим!')")
replace("served=true;if(order", "served=true;tableDish=null;menuOpen=false;if(order")
replace("render('Угощение подано! ✿');","render();")
p.write_text(s)
for name in ('index.html','sw.js'):
 f=root/name
 d=f.read_text()
 assert '53.39' in d,name
 f.write_text(d.replace('53.39','53.40'))
print('Kitchen child flow updated')
