from pathlib import Path
import sys
site=Path(sys.argv[1]);p=site/'game.html';s=p.read_text()
def once(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
once("syncPorcelainPackLook(theme,previous);putJSON('castleTheme',theme);", """/* FURNITURE_THEME_PROFILES_V548: each style remembers its own furniture. */
 syncPorcelainPackLook(theme,previous);
 if(theme!==previous){
  const profiles=json('furnitureThemeProfiles.v1',{})||{};
  profiles[previous]=ownFurnitureOverrides();
  const next=profiles[theme]&&typeof profiles[theme]==='object'?profiles[theme]:{};
  putJSON('furnitureThemeProfiles.v1',profiles);putJSON('furnitureDesignOverrides.v2',next);
 }
 putJSON('castleTheme',theme);""")
# ALL_COSTUMES_COLLECTION_V548 — the same free chest includes Russia and other countries.
once("(c?.worldGroups||[]).flatMap(g=>[g,...Object.keys(c.variants?.[g]||{})])", "Object.keys(c?.cards||{}).flatMap(g=>[g,...Object.keys(c.variants?.[g]||{})])")
once("const s=window.CastleWorldRewards.normalize(raw,ids,worn);\n if(raw==null&&s.acquired.length)putJSON(worldRewardKey,s);", """const s=window.CastleWorldRewards.normalize(raw,ids,worn);
 const oldWorld=new Set((window.CastleNational?.worldGroups||[]).flatMap(g=>[g,...Object.keys(window.CastleNational?.variants?.[g]||{})]));
 // Legacy Russian outfit already being worn must never disappear when migrating.
 if(raw?.scope!=='all-nations-v548'&&ids.length){if(ids.includes(worn)&&!oldWorld.has(worn)&&!s.acquired.includes(worn)){s.acquired.push(worn);s.firstChosen=true;}s.scope='all-nations-v548';putJSON(worldRewardKey,s);}
 else if(raw?.scope==='all-nations-v548')s.scope='all-nations-v548';""")
once("if(mirrorTabs[e]?.[0]!==\"world\")worldClearPreview();", "if(!['world','culture'].includes(mirrorTabs[e]?.[0]))worldClearPreview();")
# Both national tabs have the same chest and collection.
once("if(t.tab===\"world\"){const p=worldPreviewId()", "if(['world','culture'].includes(t.tab)){const p=worldPreviewId()")
once('t.tab===\"world\"&&(t.hint.textContent=worldHint())', "['world','culture'].includes(t.tab)&&(t.hint.textContent=worldHint())")
once("dressingRoom.tab!=='world'||worldChestBusy", "!['world','culture'].includes(dressingRoom.tab)||worldChestBusy")
once("dressingRoom?.tab!=='world')return;", "!['world','culture'].includes(dressingRoom?.tab))return;")
once("dressingRoom?.tab==='world')dressingTab(dressingRoom.tabIndex)", "['world','culture'].includes(dressingRoom?.tab))dressingTab(dressingRoom.tabIndex)")
# Direct furniture entry immediately below thumbnails.
once("panel.append(title,hint,group);\n castleFloorChooser();", """panel.append(title,hint,group);
 const furnitureJump=plain('🛋 Мебель и предметы',()=>panel.querySelector('.furnitureDesignChooser')?.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'}));furnitureJump.classList.add('castleFurnitureJump');panel.append(furnitureJump);
 castleFloorChooser();""")
once("const ratio=img?.dataset.furnitureVariant?181/131:paintedRatio(original,1.8);", "const porcelain=img?.getAttribute('src')?.includes('porcelain-prop-storybed');const ratio=porcelain?316/[184,190,194][id]:img?.dataset.furnitureVariant?181/131:paintedRatio(original,1.8);")
once("const a=fitImage(o),variant=!!o.querySelector('img.paintProp')?.dataset.furnitureVariant;", "const a=fitImage(o),pic=o.querySelector('img.paintProp'),variant=!!pic?.dataset.furnitureVariant||!!pic?.getAttribute('src')?.includes('porcelain-prop-storybed');")
once("if(variant)rim.dataset.furnitureVariant=img.dataset.furnitureVariant;else delete rim.dataset.furnitureVariant;", "if(img.dataset.furnitureVariant)rim.dataset.furnitureVariant=img.dataset.furnitureVariant;else delete rim.dataset.furnitureVariant;")
# Fully painted themed mirrors already match the cabinet and room. Only overlay
# a replacement when the player deliberately selects another mirror.
once("const url=art.querySelector('img.custom')?null:ROYAL_WARD_MIRROR[theme||displayCastleTheme()]?.[String(variant)];", """const activeTheme=theme||displayCastleTheme(),paintedTheme=!!generatedScenery('wardrobe',activeTheme),defaultVariant=activeTheme==='celestial'?1:activeTheme==='floral'?2:0;
 const explicit=visiting()?variant!==defaultVariant:Object.hasOwn(ownFurnitureOverrides(),'mirror');
 const url=art.querySelector('img.custom')||paintedTheme&&!explicit?null:ROYAL_WARD_MIRROR[activeTheme]?.[String(variant)];""")
# refresh bedroom and vanity after variant swap; exact anchors follow chosen assets
once("if(stage.dataset.room==='living')layoutStoryRoom();", "if(stage.dataset.room==='living')layoutStoryRoom();if(stage.dataset.room==='bedroom')syncBedroomGeometry();if(stage.dataset.room==='wardrobe')window.CastleVanity?.refresh();")
# Replace temporary vector doors with newly illustrated matching cabinet art.
once("const theme=themed?.split(':')[1],bounds={porcelain:[.052,.197,.219,.384],floral:[.02,.216,.28,.317],celestial:[.032,.22,.266,.294]}[theme];", "const theme=themed?.split(':')[1],bounds=['porcelain','floral','celestial'].includes(theme)?[0,0,.35,.70]:null;")
once("v.themeDoors.innerHTML=themedDoorMarkup(theme)", "v.themeDoors.replaceChildren();const closed=el('img','paintedClosedWardrobe');closed.alt='';closed.draggable=false;closed.src='./assets/wardrobe-closed-'+theme+'.webp';v.themeDoors.append(closed)")
once('</head>','<style id="wardrobePaintedDoorsV548">.themeWardrobeDoors .paintedClosedWardrobe{width:100%;height:100%;object-fit:fill;display:block;transition:opacity .28s ease;mask-image:linear-gradient(to right,#000 86%,transparent 99%),linear-gradient(to bottom,#000 91%,transparent 100%);mask-composite:intersect;-webkit-mask-image:linear-gradient(to right,#000 86%,transparent 99%),linear-gradient(to bottom,#000 91%,transparent 100%);-webkit-mask-composite:source-in}.themeWardrobeDoors.open .paintedClosedWardrobe{opacity:0}@media(prefers-reduced-motion:reduce){.themeWardrobeDoors .paintedClosedWardrobe{transition:none}}</style></head>')
a=s.index('function themedDoorMarkup(theme){');b=s.index('function layout(){',a);s=s[:a]+s[b:]
# Clear mismatched selection only by explicit click, remember independently.
once("const match=plain('Подобрать всё под замок',", "const match=plain(ownCastleTheme()==='porcelain'?'✨ Вся мебель — фарфор':'Подобрать всё под замок',")
once("root.append(match);\n for(const [id,label,moon,flower]", """root.append(match);
 if(ownCastleTheme()==='porcelain'){
  const showcase=el('div','porcelainFurnitureShowcase');
  for(const [file,title] of [['sofa','Диван'],['dreamBed','Кровать'],['petbed','Лежанка'],['swingFrame','Качели'],['bath','Ванна'],['teapot','Сервиз']]){
   const card=el('div'),image=el('img'),label=el('small');image.src='./assets/porcelain-prop-'+file+'.webp';image.alt='';image.loading='lazy';label.textContent=title;card.append(image,label);showcase.append(card);
  }root.append(showcase);
 }
 for(const [id,label,moon,flower]""")
once('</head>','''<style id="furnitureProfilesV548">.castleFurnitureJump{width:100%;margin-top:5px;font-weight:800}.porcelainFurnitureShowcase{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:6px 0 12px}.porcelainFurnitureShowcase>div{display:grid;place-items:center;gap:3px;border:1px solid #e8cfb4;background:linear-gradient(145deg,#fff8eb,#f0e5f7);border-radius:16px;padding:5px}.porcelainFurnitureShowcase img{width:100%;height:clamp(54px,11vw,105px);object-fit:contain}.porcelainFurnitureShowcase small{color:#765569;font-weight:bold}.furnitureDesignChooser{scroll-margin:10px}</style></head>''')
p.write_text(s)
import shutil
for asset in (Path(__file__).parent/'assets').glob('*.webp'):shutil.copy2(asset,site/'assets'/asset.name)
for n in ('sw.js','index.html'):
 q=site/n;v=q.read_text();assert '53.47' in v;q.write_text(v.replace('53.47','53.48'))
print('Furniture profiles and showcase added.')
