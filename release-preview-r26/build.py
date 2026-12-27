"""Build a separate browser test from existing R25, keeping the review URL unchanged."""
from pathlib import Path
import base64, hashlib, re, shutil, sys
root=Path(sys.argv[1]).resolve(); source=root/'yandex-r25'; target=root/'r26-preview-tmp'
assert source.is_dir() and not target.exists() and not (source/'test-r26').exists()
shutil.copytree(source,target)
dest=target/'assets/story-on-demand-r26'; dest.mkdir()
css='''<style id="storyTabletAlignR26">/* Keep chapter and naming cards centred at tablet widths. */
#panel.storyCinema .storyCinemaCaption .heroNameFirstForm,#panel.storyCinema .storyCinemaCaption .petStoryName{width:min(100%,380px)!important;margin:0 auto!important;align-self:center!important;box-sizing:border-box!important}
#panel.storyCinema .storyCinemaCaption>p{width:100%!important;max-width:none!important;margin:0 auto!important;box-sizing:border-box!important}
</style>'''
for name in ['game.html','game-mobile.html']:
 f=target/name;s=f.read_text(); assert s.count('</head>')==1
 s=s.replace('</head>',css+'</head>')
 old=s[s.index('function showIntro(){'):s.index('\nconst PLANTER_RATIOS=',s.index('function showIntro(){'))]
 new=old.replace('story.seenIntro=true;writeStory();','').replace('Давай заглянем во двор!','Пойдём внутрь и узнаем, что скрывает этот замок.').replace("'Начать исследовать','✨ Начать'","'Начать исследовать','✨ Войти в замок'").replace('return;}closePanel();});','return;}showCastleEntranceR26();});').replace('activateStoryCinema(card,pic,caption,()=>closePanel());','activateStoryCinema(card,pic,caption,finishCastleIntroR26);')
 assert 'showCastleEntranceR26();' in new
 new+="""\nfunction finishCastleIntroR26(){story.seenIntro=true;writeStory();closePanel();const target=rooms.find(r=>r.id==='living');if(target&&room.id!==target.id)travelRoom(target);}\nfunction showCastleEntranceR26(){openPanel('journeyEntrance','За дверями замка');const card=el('div','storyChapter'),pic=el('div'),caption=el('div');pic.append(castleStoryArtPicture('entrance','Пыльный старинный коридор замка'));const t=el('p');t.textContent='Двери тихонько скрипнули. В коридоре пыль и паутина, а за одной из дверей виднеется старая гостиная. Здесь давно никто не жил. Начнём возвращать замку уют?';const b=makeButton('storyChapterEnter','Открыть дверь гостиной','Открыть дверь');b.onclick=finishCastleIntroR26;caption.append(t,b);card.append(pic,caption);panel.append(card);activateStoryCinema(card,pic,caption,finishCastleIntroR26);}\n"""
 s=s.replace(old,new,1)
 a=s.index(" {id:'courtyard',title:'Облачный двор',icon:");b=s.index(" {id:'living',title:'Гостиная',icon:",a);c=s.index(" {id:'kitchen',title:'Кухня',icon:",b)
 first=s[a:b].replace('Глава 1.','Глава 2.'); second=s[b:c].replace('Глава 2.','Глава 1.');s=s[:a]+second+first+s[c:]
 def extract(m):
  raw=base64.b64decode(m.group(1),validate=True);assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP'
  name=hashlib.sha256(raw).hexdigest()[:24]+'.webp';path=dest/name
  if path.exists():assert path.read_bytes()==raw
  else:path.write_bytes(raw)
  return './assets/story-on-demand-r26/'+name
 before=len(s.encode());s,n=re.subn(r'data:image/webp;base64,([A-Za-z0-9+/=]+)',extract,s);assert n==75 and len(s.encode())<2_000_000;f.write_text(s);print(f.name,before,len(s.encode()))
assert len(list(dest.glob('*.webp')))==75
scope=target/'platform-storage-scope.js';s=scope.read_text();assert s.count('cloudcastle.yandex-r25::')==1;scope.write_text(s.replace('cloudcastle.yandex-r25::','cloudcastle.test-r26::'))

# R27 art toolbar: original controls moved rather than cloned; all paint content preserved.
art=target/'art.html'
art_text=art.read_text()
assert art_text.count('</body>')==1 and 'art-fixed-r27-js' not in art_text
art_css=r'''/* R27: exactly one independent scroll region for art materials. The canvas and
   action strip stay in the viewport on every editor, including custom sheets. */
body.artPhoneEditing #editor>.sheet-caption{display:flex;flex:0 0 auto;min-height:0;margin:0 0 2px;padding:0 3px;gap:6px;align-items:center;justify-content:space-between}
body.artPhoneEditing #editor>.sheet-caption h2{font-size:clamp(.94rem,2.4vw,1.52rem);line-height:1.1;margin:0}
body.artPhoneEditing #editor>.sheet-caption #culture{display:none}
body.artPhoneEditing #editor>.sheet-caption #fillProgress{display:inline;font-size:.73rem;margin:0!important;line-height:1.05}
body.artPhoneEditing #editor>.sheet-caption button{min-height:40px;padding:3px 8px}
.artFixedR27{position:relative;z-index:5;isolation:isolate;display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:4px;background:#fff9f3;border:1px solid #e8d2dc;border-radius:12px;flex:0 0 auto;min-width:0;margin-bottom:3px}
.artFixedR27 .artFixedModeR27{display:contents!important}
.artFixedR27 .artFixedModeR27[hidden],.artFixedR27 [hidden],.artFixedR27 .artFixedModeR27>[hidden]{display:none!important}
.artFixedR27 button,.artFixedR27 summary{box-sizing:border-box;flex:0 0 auto;min-width:44px;min-height:44px!important;height:44px!important;display:inline-grid!important;place-items:center;align-content:center;justify-content:center;gap:0;border-radius:10px!important;padding:4px 8px!important;margin:0!important;font:650 .78rem/1.1 system-ui,sans-serif!important;color:#684260;white-space:nowrap;touch-action:manipulation;cursor:pointer;background:#fffaf6;border:1px solid #e1ccda;box-shadow:none!important}
.artFixedR27 button[aria-pressed=true],.artFixedR27 details[open]>summary{background:#edd6ef!important;border-color:#bd8dbb!important;color:#633f74!important}
.artFixedR27 button:disabled{opacity:.48;cursor:default}
.artFixedR27 button svg{width:17px!important;height:17px!important;flex:none}
.artFixedR27 .r27Icon{font-size:0!important;padding:3px 5px!important;min-width:44px;width:44px!important}
.artFixedR27 .r27Icon::before{content:attr(data-r27-icon);font:500 19px/1 system-ui,sans-serif!important;display:block;margin:auto}
.artFixedR27 .r27Icon[aria-pressed=true][data-r27-icon="🌙"]::before{content:'☀'}
.artFixedR27 #sheetFillR16,.artFixedR27 #sheetBrushR16,.artFixedR27 #mandalaPen,.artFixedR27 #mandalaBucket,.artFixedR27 #ownTrace,.artFixedR27 #ownColor{min-width:63px;font-size:.7rem!important;display:inline-flex!important;gap:4px}
.artFixedR27 #sheetFillR16 svg,.artFixedR27 #sheetBrushR16 svg{width:15px!important;height:15px!important}
.artFixedR27 .r27Settings{position:static;min-width:44px;flex:none}
.artFixedR27 .r27Settings>summary{list-style:none;font-size:0!important;width:44px!important}
.artFixedR27 .r27Settings>summary::before{content:'⚙';font:500 24px/1 system-ui,sans-serif}
.artFixedR27 .r27Settings>summary::-webkit-details-marker{display:none}
.artFixedR27 .r27SettingsBody{position:absolute;z-index:9;top:calc(100% + 5px);right:0;width:min(410px,100%);max-height:min(44dvh,360px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;background:#fffaf6;border:1px solid #d5b9d1;border-radius:13px;padding:10px;box-shadow:0 9px 24px #59324b36;display:flex;flex-direction:column;gap:8px;box-sizing:border-box}
.artFixedR27 details:not([open]) .r27SettingsBody{display:none}
.artFixedR27 .r27SettingsBody button{display:inline-flex!important;white-space:normal;height:auto!important;min-height:42px!important}
.artFixedR27 .r27SettingsBody .brushRow,.artFixedR27 .r27SettingsBody .actions{display:flex;flex-wrap:wrap;gap:5px;margin:0}
.artFixedR27 .r27SettingsBody .sheetBrushSizeR16{display:flex;align-items:center;gap:8px;margin:0;padding:4px;min-width:0}
.artFixedR27 .r27SettingsBody input[type=range]{width:100%;min-width:35px;flex:1}
.artFixedR27 .r27SettingsBody h3{margin:0;font-size:.86rem}
.artFixedR27 .r27SettingsBody .ownPrompt{margin:0!important;display:flex;align-items:center;gap:6px}
.artFixedR27 .r27SettingsBody .ownPrompt input{width:24px;height:24px}
body.artPhoneEditing .artFixedR27+.toolLayout,body.artPhoneEditing .artFixedR27+.ownGrid{flex:1 1 0;min-height:0;overflow:hidden}
body.artPhoneEditing #editor .boardArea{display:flex;flex-direction:column}
body.artPhoneEditing #editor .toolbox,body.artPhoneEditing #ownPaper .ownPanel{overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;touch-action:pan-y!important}
body.artPhoneEditing #editor .toolbox .artChildSteps,body.artPhoneEditing #ownPaper .ownPanel .artChildSteps{margin-top:5px}
body.artPhoneEditing #ownPaper>.ownHeader .ownQuick{display:none!important}
body.artPhoneEditing #ownPaper>.ownHeader{flex:0 0 auto;min-height:0;padding:0;margin:0 0 2px}
@media (max-width:520px){.artFixedR27{gap:3px;padding:3px;border-radius:10px}.artFixedR27 button,.artFixedR27 summary{min-width:40px;min-height:40px!important;height:40px!important;padding:2px 6px!important}.artFixedR27 .r27Icon,.artFixedR27 .r27Settings>summary{min-width:40px;width:40px!important}.artFixedR27 .r27Icon::before{font-size:18px!important}.artFixedR27 #sheetFillR16,.artFixedR27 #sheetBrushR16,.artFixedR27 #mandalaPen,.artFixedR27 #mandalaBucket,.artFixedR27 #ownTrace,.artFixedR27 #ownColor{min-width:58px}.artFixedR27 .r27SettingsBody button{min-height:42px!important}}
@media (max-height:520px) and (orientation:landscape){.artFixedR27 button,.artFixedR27 summary{min-height:38px!important;height:38px!important}.artFixedR27{margin-bottom:1px;padding:3px}.artFixedR27 .r27SettingsBody{max-height:50dvh}}

/* Keep music/touch feedback in the top navigation on every compact viewport. */
body.artPhoneEditing nav .artComfortR22{margin:0 0 0 auto!important;flex:0 0 auto;gap:4px}
@media(max-width:520px){
 body.artPhoneEditing nav{gap:4px;flex-wrap:wrap!important;align-items:center}
 body.artPhoneEditing nav .artComfortR22 button{min-width:40px!important;width:40px!important;min-height:40px!important;height:40px!important;padding:3px!important;font-size:0!important;display:grid;place-items:center}
 body.artPhoneEditing nav #artMusicR22::before{content:'♫';font:600 23px/1 system-ui}
 body.artPhoneEditing nav #artHapticsR22::before{content:'✦';font:600 23px/1 system-ui}
 body.artPhoneEditing nav #artMusicR22[aria-pressed=false]::before{opacity:.55}
 body.artPhoneEditing nav #artHapticsR22[aria-pressed=false]::before{opacity:.55}
 body.artPhoneEditing nav #castle{min-height:40px}
}
'''
art_js=r'''(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const editor=by('editor'), own=by('ownPaper');
  if(!editor||!own||document.getElementById('artFixedR27'))return;
  const box=editor.querySelector('.toolbox'), ownPanel=own.querySelector('.ownPanel');
  const mode = (n)=>{if(n)n.classList.add('artFixedModeR27');return n};
  function bar(host,before,id){const el=document.createElement('div');el.className='artFixedR27';el.id=id;el.setAttribute('role','toolbar');el.setAttribute('aria-label','Неподвижные инструменты рисования');host.insertBefore(el,before);return el;}
  function icon(id,glyph,label){const n=by(id);if(!n)return null;n.classList.add('r27Icon');n.dataset.r27Icon=glyph;if(!n.hasAttribute('aria-label'))n.setAttribute('aria-label',label);n.title=label;return n;}
  function settings(parent,id){const d=document.createElement('details');d.id=id;d.className='r27Settings';const h=document.createElement('summary');h.setAttribute('aria-label','Настройки рисования');h.title='Размер кисти, дополнительные инструменты';h.textContent='Настройки';const body=document.createElement('div');body.className='r27SettingsBody';d.append(h,body);parent.append(d);return {d,body};}
  const layout=editor.querySelector('.toolLayout'), caption=editor.querySelector('.sheet-caption');editor.insertBefore(caption,layout);
  const fixed=bar(editor,layout,'artFixedR27');
  fixed.append(mode(by('sheetToolSwitchR16')),mode(by('mandalaTool')));
  const boardTools=editor.querySelector('.boardTools');
  for(const [id,glyph,label] of [['cursorToggle','⌖','Прицел'],['erase','🧽','Ластик'],['undo','↶','Отменить действие'],['zoomMinusR18','−','Уменьшить рисунок'],['zoomPlusR18','+','Приблизить рисунок'],['panR18','✋','Перемещать увеличенный лист'],['zoom','🔍','Увеличить или вернуть весь лист'],['uvLamp','🌙','Включить или выключить свет'],['wonderLampR21','🔦','Фонарик тайных чернил'],['hint','?','Подсказка'],['nextSheet','→','Следующая раскраска'],['save','↓','Скачать рисунок']]){const n=icon(id,glyph,label);if(n)fixed.append(n)}
  const a=settings(fixed,'artOptionsR27');a.body.append(by('sheetBrushSizeR16'),by('brushSettings'),by('reset'),by('artTimelapse'),by('artToCastle'));
  // On smaller phones keep frequent actions in two rows; optional controls live in
  // the always-visible settings drawer and reappear inline on wider screens.
  const compact=matchMedia('(max-width:520px)');
  const compactMoves=['hint','nextSheet','zoom','wonderLampR21'].map(id=>{const n=by(id),anchor=document.createComment('r27 fixed home');n.before(anchor);return {n,anchor}});
  function compactLayout(){for(const {n,anchor} of compactMoves){if(compact.matches){n.classList.remove('r27Icon');a.body.append(n)}else{n.classList.add('r27Icon');anchor.after(n)}}}
  compact.addEventListener?.('change',compactLayout);compactLayout();
  const oldGuide=editor.querySelector('.artChildSteps');if(oldGuide)box.append(oldGuide);
  const ownGrid=own.querySelector('.ownGrid');const ownBar=bar(own,ownGrid,'ownFixedR27');
  const stageTools=own.querySelector('.ownPanel>.ownTools')||own.querySelector(':scope>.ownTools');
  for(const [id,glyph,label] of [['ownLoad','▧','Загрузить картинку'],['ownAuto','✨','Автоконтур']])ownBar.append(icon(id,glyph,label));
  by('ownTrace').textContent='Обвести';by('ownColor').textContent='Раскрасить';ownBar.append(by('ownTrace'),by('ownColor'));
  for(const [id,glyph,label] of [['ownAimToggle','⌖','Прицел'],['ownEraser','🧽','Ластик'],['ownUndo','↶','Отменить'],['ownZoomReset','🔍','Весь лист'],['ownUvLamp','🌙','Включить или выключить свет'],['ownSave','↓','Скачать рисунок PNG']])ownBar.append(icon(id,glyph,label));
  const o=settings(ownBar,'ownOptionsR27');o.body.append(by('ownBrush'),own.querySelector('.ownPrompt'),by('ownNew'),by('ownReplay'),by('ownToCastle'));
  const ownGuide=own.querySelector('.artChildSteps');if(ownGuide)ownPanel.append(ownGuide);
  // Modal settings overlay never scrolls or resizes the board. Close it when leaving the mode.
  for(const cfg of [a,o])document.addEventListener('pointerdown',e=>{if(cfg.d.open&&!cfg.d.contains(e.target))cfg.d.open=false},{passive:true});
  const reset=()=>{if(editor.hidden)a.d.open=false;if(own.hidden)o.d.open=false};const observer=new MutationObserver(reset);[editor,own].forEach(n=>observer.observe(n,{attributes:true,attributeFilter:['hidden']}));reset();
})();
'''
art.write_text(art_text.replace('</body>','<style id="art-fixed-r27-css">'+art_css+'</style><script id="art-fixed-r27-js">'+art_js+'</script></body>'))
comfort=target/'assets/art-r22/studio-comfort.js'
comfort_text=comfort.read_text()
assert comfort_text.count("matchMedia('(min-width:840px) and (orientation:landscape)')")==1
comfort.write_text(comfort_text.replace("matchMedia('(min-width:840px) and (orientation:landscape)')","matchMedia('screen')"))
# Preview-only cache bust, preserving the existing test storage namespace.
for p in target.glob('*.html'):
    old=p.read_text()
    new=old.replace('53.65r25','53.65r27')
    if p.name in ('game.html','game-mobile.html'):
        new=new.replace('art.html?from=castle&v=53.35','art.html?from=castle&v=53.65r27')
        new=new.replace('art.html?together=1&v=53.35','art.html?together=1&v=53.65r27')
    if p.name=='art.html':
        new=new.replace('src="./assets/art-r22/studio-comfort.js"','src="./assets/art-r22/studio-comfort.js?v=53.65r27"')
    if new!=old:p.write_text(new)
shutil.move(target,source/'test-r26')
print('R26 test separately published; unchanged platform candidate.')
