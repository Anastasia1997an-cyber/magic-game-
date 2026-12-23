"""Install isolated zoo routing and entry points without modifying castle saves."""
from pathlib import Path
import sys
root=Path(sys.argv[1]); release='53.14'
def one(s,old,new):
 if s.count(old)!=1: raise RuntimeError(f'Expected exactly one occurrence of {old[:120]} (got {s.count(old)})')
 return s.replace(old,new,1)
f=root/'game.html';s=f.read_text()
s=one(s,'{id:"mario",title:"Платформер",url:"mario.html",kind:"games",built:!0}', '{id:"mario",title:"Платформер",url:"mario.html",kind:"games",built:!0},{id:"zoo",title:"Сказочный зоопарк",url:"zoo.html",kind:"games",built:!0}')
s=one(s,'if("games"===e&&o.length>1){const e=el("span","sr");e.textContent=a.title,r.append(e)}', 'if(a.id==="zoo"){const pic=el("img");pic.src="assets/zoo-mammoth.webp";pic.alt="";pic.draggable=false;const label=el("small");label.textContent="Зоопарк";r.replaceChildren(pic,label);r.setAttribute("aria-label",a.title)}else if("games"===e&&o.length>1){const e=el("span","sr");e.textContent=a.title,r.append(e)}')
s=one(s,"{id:'school',title:'Волшебный класс',icon:'⭐',intro:'Учись вместе с маленькими друзьями.',module:'school.html'}];", "{id:'school',title:'Волшебный класс',icon:'⭐',intro:'Учись вместе с маленькими друзьями.',module:'school.html'},{id:'zoo',title:'Сказочный зоопарк',icon:'🦣',intro:'Познакомься с пушистым мамонтёнком в волшебном северном заповеднике.',module:'zoo.html'}];")
s=one(s,"function chapterArt(c){return useArt('chapter-'+c.id,c.title);}","function chapterArt(c){if(c.id==='zoo'){const img=el('img');img.src='assets/zoo-mammoth.webp';img.alt=c.title;img.draggable=false;img.decoding='async';return img;}return useArt('chapter-'+c.id,c.title);}")
# A dedicated courtyard gateway is deliberately avoided so no existing stage buttons are covered.
f.write_text(s)
f=root/'index.html';s=f.read_text();s=one(s,"school:'school.html'","school:'school.html',zoo:'zoo.html'");s=one(s,'(game|art|sound|school)\\.html','(game|art|sound|school|zoo)\\.html');s=one(s,"const release='53.13'","const release='53.14'");f.write_text(s)
for name in ['game.html','art.html','sound.html','school.html']:
 p=root/name;s=p.read_text();s=s.replace('v=53.13','v='+release);p.write_text(s)
assert (root/'zoo.html').is_file()
