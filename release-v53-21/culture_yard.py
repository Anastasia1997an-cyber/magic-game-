#!/usr/bin/env python3
"""Add optional culture-house exhibit to courtyard; safe, deterministic, idempotent."""
import sys
from pathlib import Path

CSS = r'''
/* CULTURE_YARD_V1 */
#stage[data-room="courtyard"] .art>.cultureYardHouse{position:absolute!important;left:42%!important;bottom:40%!important;top:auto!important;width:14%!important;height:15%!important;object-fit:contain!important;object-position:center bottom!important;transform:translateX(-50%);pointer-events:none!important;user-select:none;filter:drop-shadow(0 1px 2px #4f534b40);z-index:1!important}
#stage[data-room="courtyard"][data-phase="night"] .art>.cultureYardHouse{filter:saturate(.75) brightness(.66) drop-shadow(0 1px 2px #4f534b40)}
#stage[data-room="courtyard"][data-phase="sunset"] .art>.cultureYardHouse{filter:saturate(.94) sepia(.13) drop-shadow(0 1px 2px #4f534b40)}
#weatherPopover .cultureYardOpen,#weatherPopover .cultureYardAction{display:block;width:100%;margin-top:7px;min-height:44px;border:1px solid #d5b3cd;border-radius:12px;background:#fff9f3;color:#78556d;font:650 13px/1.2 system-ui;cursor:pointer;touch-action:manipulation}
#weatherPopover .cultureYardList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:6px 0}
#weatherPopover .cultureYardChoice{display:grid;align-content:center;justify-items:center;gap:4px;padding:5px;min-height:84px;border:1px solid #ead2e0;border-radius:12px;background:#fffaf6;color:#78556d;font:650 12px/1.2 system-ui;touch-action:manipulation;cursor:pointer}
#weatherPopover .cultureYardChoice img{width:100%;height:50px;object-fit:contain;pointer-events:none}
#weatherPopover .cultureYardChoice[aria-pressed=true]{background:#e8d8f3;border-color:#ad86bf;color:#714c90}
#weatherPopover .cultureYardDetail{font:12px/1.4 system-ui;margin:6px 0;text-align:center}
#weatherPopover .cultureYardAction:disabled{opacity:.55;cursor:default}
#weatherPopover .cultureYardOpen:focus-visible,#weatherPopover .cultureYardAction:focus-visible,#weatherPopover .cultureYardChoice:focus-visible{outline:2px solid #b78ab8}
#weatherPopover{max-height:calc(100dvh - 76px);overflow-y:auto;overscroll-behavior:contain}
'''

JS = r'''
/* CULTURE_YARD_V1 */
function cultureYardCatalog(){
 return {balaga:'Балаган',chum:'Чум',yurt:'Юрта',izba:'Изба'};
}
function cultureYardUnlocked(id){
 if(!Object.prototype.hasOwnProperty.call(cultureYardCatalog(),id))return false;
 try{const o=JSON.parse(localStorage.getItem('cloudCastle.cultureLab.souvenirs.v1')||'{}');
 return !!(o&&typeof o==='object'&&!Array.isArray(o)&&Object.prototype.hasOwnProperty.call(o,'house-'+id)&&typeof o['house-'+id]==='string'&&o['house-'+id].length);}catch{return false;}
}
function cultureYardCurrent(){
 try{const id=JSON.parse(localStorage.getItem('cloudCastle.cultureLab.yardHouse.v1')||'null');return typeof id==='string'&&cultureYardUnlocked(id)?id:null;}catch{return null;}
}
function cultureYardSave(id){
 if(id!==null&&!cultureYardUnlocked(id))return false;
 try{if(id===null)localStorage.removeItem('cloudCastle.cultureLab.yardHouse.v1');else localStorage.setItem('cloudCastle.cultureLab.yardHouse.v1',JSON.stringify(id));return true;}catch{return false;}
}
function cultureYardImage(id){
 return './assets/culture-house-'+id+'.webp';
}
function cultureYardRefresh(){
 const art=stage.querySelector('.art');
 if(!art)return;
 const id=room.id==='courtyard'&&!visiting()?cultureYardCurrent():null;
 const prev=art.querySelector('.cultureYardHouse');
 if(prev?.dataset.house===id)return;
 if(prev)prev.remove();
 if(!id)return;
 const img=el('img','cultureYardHouse');img.dataset.house=id;
 img.alt='';img.setAttribute('aria-hidden','true');img.draggable=false;
 img.addEventListener('error',()=>img.remove(),{once:true});
 img.src=cultureYardImage(id);art.append(img);
}
function cultureYardMenu(box){
 box.replaceChildren();
 const heading=el('strong');heading.textContent='Домик во дворе';box.append(heading);
 const note=el('p','cultureYardDetail');note.textContent='Поставь один собранный домик вдалеке. Другие игры и питомцы останутся на своих местах.';box.append(note);
 const list=el('div','cultureYardList');box.append(list);
 const selected=cultureYardCurrent();
 let count=0;
 for(const [id,title] of Object.entries(cultureYardCatalog())){
  if(!cultureYardUnlocked(id))continue;
  count++;
  const b=el('button','cultureYardChoice');b.type='button';b.setAttribute('aria-pressed',String(selected===id));
  const img=el('img');img.src=cultureYardImage(id);img.alt='';img.draggable=false;img.addEventListener('error',()=>img.remove(),{once:true});
  const label=el('span');label.textContent=title;b.append(img,label);
  b.addEventListener('click',()=>{if(room.id!=='courtyard'||visiting())return;if(cultureYardSave(id)){cultureYardRefresh();cultureYardMenu(box);}else{note.textContent='Не удалось сохранить выбор. Попробуй ещё раз.';}});list.append(b);
 }
 if(!count){const help=el('p','cultureYardDetail');help.textContent='Сначала собери домик в Мире традиций.';box.append(help);}
 const clear=el('button','cultureYardAction');clear.type='button';clear.textContent='Убрать домик';clear.disabled=!selected;
 clear.addEventListener('click',()=>{if(room.id!=='courtyard'||visiting())return;if(cultureYardSave(null)){cultureYardRefresh();cultureYardMenu(box);}else{note.textContent='Не удалось сохранить выбор. Попробуй ещё раз.';}});box.append(clear);
 const close=el('button','cultureYardAction');close.type='button';close.textContent='Закрыть';close.addEventListener('click',()=>{closeCastleWeather();$('#worldWeather')?.focus();});box.append(close);
}
function cultureYardAddControl(box){
 const b=el('button','cultureYardOpen');b.type='button';b.textContent='🏡 Домик во дворе';b.addEventListener('click',()=>cultureYardMenu(box));box.append(b);
}
window.addEventListener('storage',e=>{if(e.key==='cloudCastle.cultureLab.souvenirs.v1'||e.key==='cloudCastle.cultureLab.yardHouse.v1'||e.key===null)cultureYardRefresh();});
window.addEventListener('pageshow',()=>cultureYardRefresh());
'''
def replace_once(text, old, new):
    count=text.count(old)
    if count!=1: raise RuntimeError(f'Expected unique anchor {old[:80]!r}, got {count}')
    return text.replace(old,new,1)

def patch(site):
    p=Path(site)/'game.html'
    text=p.read_text()
    if '/* CULTURE_YARD_V1 */' in text: return False
    text=replace_once(text,'#worldWeather{color:#8e668a}',CSS+'\n#worldWeather{color:#8e668a}')
    text=replace_once(text,'function castleWeatherMenu(){',JS+'\nfunction castleWeatherMenu(){')
    text=replace_once(text,'stage.append(e);applyCastleTheme();const o=json("positions",{})','stage.append(e);applyCastleTheme();cultureYardRefresh();const o=json("positions",{})')
    text=replace_once(text,"document.body.append(box);button.setAttribute('aria-expanded','true');\n const r=button.getBoundingClientRect(),width=Math.min(300,window.innerWidth-20);","cultureYardAddControl(box);document.body.append(box);button.setAttribute('aria-expanded','true');\n const r=button.getBoundingClientRect(),width=Math.min(300,window.innerWidth-20);")
    text=text.replace('aria-label="Погода во дворе" hidden','aria-label="Погода и домик во дворе" hidden',1)
    text=text.replace("box.setAttribute('aria-label','Погода во дворе');","box.setAttribute('aria-label','Погода и домик во дворе');",1)
    p.write_text(text)
    return True

if __name__=='__main__':
    if len(sys.argv)!=2: raise SystemExit('usage: culture_yard.py _site')
    print('culture-yard: '+('patched' if patch(sys.argv[1]) else 'already patched'))
