#!/usr/bin/env python3
"""Three visual themes, private save and allowlisted host theme in visits."""
from pathlib import Path
import sys
game=Path(sys.argv[1])
root=game.parent
s=game.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
css=r"""
<style id="castleThemeStyles">
/* Only scenery and authored furniture are themed. Character sprites, custom photos,
   interactive overlays, food, clouds/weather, and touch controls keep their own colors. */
body[data-castle-theme="celestial"]{--castle-wall:#dcecff;--castle-shade:#a3b8de;--castle-gold:#e0e8ff;--castle-filter:hue-rotate(216deg) saturate(.78) brightness(1.035)}
body[data-castle-theme="floral"]{--castle-wall:#e4f8e6;--castle-shade:#99c9b8;--castle-gold:#ffe9aa;--castle-filter:hue-rotate(149deg) saturate(.78) brightness(1.035)}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #world{background:radial-gradient(ellipse at 50% 30%,var(--castle-wall),var(--castle-shade))!important}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage .art>:is(.paintBackdrop,.nurseryCradleLowered){filter:var(--castle-filter)}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage[data-room=courtyard][data-phase=night] .art>:is(.paintBackdrop,.nurseryCradleLowered){filter:var(--castle-filter) saturate(.67) brightness(.66) contrast(.96)}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage[data-room=courtyard][data-phase=sunset] .art>:is(.paintBackdrop,.nurseryCradleLowered){filter:var(--castle-filter) saturate(.91) sepia(.12)}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage.hasEvening .art>:is(.paintBackdrop,.nurseryCradleLowered){filter:var(--castle-filter) brightness(.77) saturate(.86) sepia(.06)}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage .entity:not([data-furniture-variant]):not(.furnitureVariantApplied):is([data-word="sofa"],[data-word="chair"],[data-word="bed"],[data-word="petbed"],[data-word="pillow"],[data-word="curtain"],[data-word="rug"],[data-word="chest"],[data-word="slide"],[data-word="swing"]) .paintProp{filter:var(--castle-filter) drop-shadow(0 3px 4px #65788e24)}
.castleThemeDecoration{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.castleThemeDecoration svg{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;opacity:.86}
.castleThemeSelect{margin:8px 0 12px;width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.castleThemeCard{appearance:none;display:flex;flex-direction:column;align-items:center;min-width:0;padding:4px 4px 7px;border-radius:12px;border:1px solid #deb9cd;background:#fff9f5;color:#664558;cursor:pointer;font:inherit;font-size:clamp(10px,2.4vw,14px);gap:3px;touch-action:manipulation;position:relative}
.castleThemeCard[aria-pressed=true]{border:2px solid #9a6f9d;box-shadow:0 0 0 2px #f4dff2}
.castleThemeCard:focus-visible{outline:2px solid #82547f;outline-offset:2px}
.castleThemeCard .castleThemeThumb{pointer-events:none;position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:8px;background:#ffe8f0}
.castleThemeThumb img,.castleThemeThumb svg{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;pointer-events:none}
.castleThemeCard[data-theme="celestial"] img{filter:hue-rotate(216deg) saturate(.78) brightness(1.035)}
.castleThemeCard[data-theme="floral"] img{filter:hue-rotate(149deg) saturate(.78) brightness(1.035)}
.castleThemeCard .castleThemeSelected{position:absolute;right:7px;top:7px;background:#fff8fa;color:#744f6e;border-radius:50%;width:18px;height:18px;text-align:center;line-height:18px;font-weight:bold}
.castleThemeCard[aria-pressed=false] .castleThemeSelected{display:none}
.castleThemeHeading{font-weight:750;margin:8px 0 0;color:#745271}
.castleThemeHint{font-size:.77rem;line-height:1.3;margin:4px 0;color:#896d82}
</style>
"""
repl('</head>',css+'\n</head>')
helpers=r"""
// A host shares only one fixed, non-personal visual theme. Guests' local saves are untouched.
const CASTLE_THEMES=Object.freeze({
 rose:{name:'Розовый дворец',label:'Розовый дворец · золотые украшения'},
 celestial:{name:'Лунное сияние',label:'Лунное сияние · голубой замок со звёздами'},
 floral:{name:'Цветочный сад',label:'Цветочный сад · мятный замок с цветами'}
});
function validCastleTheme(v){return typeof v==='string'&&Object.hasOwn(CASTLE_THEMES,v)?v:'rose'}
function ownCastleTheme(){return validCastleTheme(json('castleTheme','rose'))}
function displayCastleTheme(){
 try{if(visit?.self?.role==='guest'&&['approved','restoring'].includes(visit.self.status))return validCastleTheme(visit.castleTheme);}catch{}
 return ownCastleTheme();
}
function themeDecoration(kind){
 if(kind==='rose')return '';
 const star=(x,y,r)=>'<path d="M'+x+' '+(y-r)+' Q'+(x+r*.15)+' '+(y-r*.13)+' '+(x+r)+' '+y+' Q'+(x+r*.15)+' '+(y+r*.13)+' '+x+' '+(y+r)+' Q'+(x-r*.15)+' '+(y+r*.13)+' '+(x-r)+' '+y+' Q'+(x-r*.15)+' '+(y-r*.13)+' '+x+' '+(y-r)+'Z" fill="#fff5c3" stroke="#ad9acb" stroke-width="1"/>';
 const moon='<path d="M16 9a16 16 0 1 0 21 22A17 17 0 0 1 16 9Z" fill="#fff5cd" stroke="#b09bca" stroke-width="1.2"/>';
 const starCorner='<g><path d="M12 0V23M48 0V20M78 0V34M105 0V16" stroke="#d3cef4" stroke-width="1.8"/>'+moon+star(48,27,6)+star(78,42,11)+star(105,23,6)+'</g>';
 function flower(x,y,k){
  return '<g transform="translate('+x+' '+y+') scale('+k+')"><g fill="#f2aecc" stroke="#bf8eae" stroke-width=".45">'+[0,60,120,180,240,300].map(a=>'<ellipse rx="3.3" ry="7" cy="-4" transform="rotate('+a+')"/>').join('')+'</g><circle r="3" fill="#ffd994" stroke="#e1ae78" stroke-width=".5"/></g>';
 }
 const flowerCorner='<g><path d="M0 5C25 3 35 26 58 26S93 6 125 9M9 0C11 24 31 32 44 44" fill="none" stroke="#769f88" stroke-width="2.2"/><g fill="#a0caaf" stroke="#729b88" stroke-width=".8"><path d="M20 10Q11 4 9 18Q23 19 20 10ZM37 23Q30 12 23 25Q29 36 37 23ZM62 25Q76 16 71 11Q57 11 62 25ZM91 13Q88 4 100 2Q107 9 91 13ZM29 35Q21 27 16 39Q27 46 29 35Z"/></g>'+flower(12,9,1.05)+flower(45,24,.85)+flower(76,20,.75)+flower(107,8,.95)+flower(41,42,.65)+'</g>';
 const corner=kind==='celestial'?starCorner:flowerCorner;
 return '<svg viewBox="0 0 600 448" preserveAspectRatio="none" aria-hidden="true"><g>'+corner+'</g><g transform="translate(600 0) scale(-1 1)">'+corner+'</g></svg>';
}
function applyCastleTheme(){
 const theme=displayCastleTheme();
 document.body.dataset.castleTheme=theme;
 let art;try{art=stage?.querySelector('.art')}catch{}
 if(!art)return;
 const existing=art.querySelector('.castleThemeDecoration');
 if(existing?.dataset.theme===theme)return;
 existing?.remove();
 if(theme==='rose'||art.querySelector('img.custom'))return;
 const motif=el('span','castleThemeDecoration');motif.dataset.theme=theme;motif.setAttribute('aria-hidden','true');motif.innerHTML=themeDecoration(theme);art.append(motif);
}
function chooseCastleTheme(theme,group){
 if(visit?.self?.role==='guest')return;
 theme=validCastleTheme(theme);putJSON('castleTheme',theme);
 if(visit?.self?.role==='host')visit.castleTheme=theme;
 applyCastleTheme();
 group?.querySelectorAll('button[data-theme]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.theme===theme)));
}
function castleThemeChooser(){
 if(visit?.self?.role==='guest')return;
 const title=el('h3','castleThemeHeading');title.textContent='Дизайн замка';
 const hint=el('p','castleThemeHint');hint.textContent='Выбери свой любимый стиль. Подруги увидят твой замок таким же.';
 const group=el('div','castleThemeSelect');group.setAttribute('role','group');group.setAttribute('aria-label','Выбор дизайна замка');
 for(const [id,t] of Object.entries(CASTLE_THEMES)){
  const b=el('button','castleThemeCard');b.type='button';b.dataset.theme=id;b.setAttribute('aria-label',t.label);b.setAttribute('aria-pressed',String(id===ownCastleTheme()));
  const thumb=el('span','castleThemeThumb'),img=directImg(BUILTIN.paint.rooms.courtyard.url);img.alt='';thumb.append(img);
  if(id!=='rose'){const decor=el('span','castleThemeDecoration');decor.innerHTML=themeDecoration(id);thumb.append(decor)}
  const check=el('span','castleThemeSelected');check.textContent='✓';check.setAttribute('aria-hidden','true');const caption=el('span');caption.textContent=t.name;
  b.append(thumb,caption,check);b.onclick=()=>chooseCastleTheme(id,group);group.append(b);
 }
 panel.append(title,hint,group);
}
"""
repl('function paint(){rendered++',helpers+'\nfunction paint(){rendered++')
# Applies after every room paint; doesn't itself rebuild the room or reset furniture placement.
repl('stage.append(e);const o=json("positions",{})','stage.append(e);applyCastleTheme();const o=json("positions",{})')
# Both shop and the adult settings expose the same compact visual options.
repl('function catalog(e){openPanel(e),creditLabel();','function catalog(e){openPanel(e),creditLabel();if(e==="shop")castleThemeChooser();')
repl('function settings(){openPanel("settings","Настройки для взрослых");','function settings(){openPanel("settings","Настройки для взрослых");castleThemeChooser();')
# Insert in visit requests, independently of visit-scene's same snapshot handling anchor.
repl('body:JSON.stringify({op:e,...o?{code:o.code,token:o.token}:{},...t}),signal:a.signal','body:JSON.stringify({op:e,...o?{code:o.code,token:o.token}:{},...t,...((e==="create"||e==="sync"&&o?.self?.role==="host")?{castleTheme:ownCastleTheme()}:{})}),signal:a.signal')
# visitsHUD is called each successful poll and after endVisit. Read snapshot before actor mutation,
# using a separate exact token that remains valid after visit_scenes.py.
repl('e.party=t.party||0,"waiting"===o','e.party=t.party||0,e.castleTheme=validCastleTheme(t.castleTheme),"waiting"===o')
repl('function visitsHUD(e=!1){const t=visiting()','function visitsHUD(e=!1){applyCastleTheme();const t=visiting()')
# Keep the approved host theme across the same-tab art studio navigation, until next sync.
repl('room:room.id,after:visit.after','room:room.id,castleTheme:displayCastleTheme(),after:visit.after')
game.write_text(s)

# Host-local PeerJS/Firebase API. Same allowlisted room state; no Firebase schema or permissions change.
p=root/'peer'/'visit-api.mjs';s=p.read_text()
repl("const skin=x=>SKINS.has(x)?x:'rose';","const skin=x=>SKINS.has(x)?x:'rose';\nconst CASTLE_THEMES=new Set(['rose','celestial','floral']);\nconst castleTheme=x=>CASTLE_THEMES.has(x)?x:'rose';")
repl("party:0};\n return {self:self(m)","party:0};\n return {castleTheme:castleTheme(s.castleTheme),self:self(m)")
repl("party:0,celebrated:0,joins:[0,0]}","party:0,castleTheme:castleTheme(d.castleTheme),celebrated:0,joins:[0,0]}")
repl("if(d.skin!==undefined)m.skin=skin(d.skin);","if(d.skin!==undefined)m.skin=skin(d.skin);\n       if(host&&d.castleTheme!==undefined)s.castleTheme=castleTheme(d.castleTheme);")
p.write_text(s)
# Version only transport import; existing cache_routes owns game/module cache revisions.
p=root/'peer'/'transport.mjs';s=p.read_text();repl("from './visit-api.mjs'","from './visit-api.mjs?v=51.5'");p.write_text(s)
p=root/'index.html';s=p.read_text();repl("import('./peer/transport.mjs')","import('./peer/transport.mjs?v=51.5')");p.write_text(s)
