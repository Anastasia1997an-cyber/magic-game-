"""Add same-origin cultural room route and menu, keeping prior modules and transport."""
import sys
from pathlib import Path
site=Path(sys.argv[1])
p=site/'index.html';s=p.read_text()
a="zoo:'zoo.html'})";assert s.count(a)==1;s=s.replace(a,"zoo:'zoo.html',culture:'culture.html'})",1)
a=r'game|art|sound|school|zoo';assert s.count(a)==1;s=s.replace(a,a+'|culture',1)
a="const release='53.20'";assert s.count(a)==1;p.write_text(s.replace(a,"const release='53.21'",1))
p=site/'game.html';s=p.read_text()
a='{id:"zoo",title:"Сказочный зоопарк",url:"zoo.html",kind:"games",built:!0}';assert s.count(a)==1
s=s.replace(a,a+', {id:"culture",title:"Мир традиций",url:"culture.html",kind:"games",built:!0}',1)
a='if(a.id==="zoo"){const pic=el("img");';assert s.count(a)==1
s=s.replace(a,'if(a.id==="culture"){const pic=el("img");pic.src="assets/culture-icon.webp";pic.alt="";pic.draggable=false;const label=el("small");label.textContent="Традиции";r.replaceChildren(pic,label);r.setAttribute("aria-label",a.title)}else '+a,1)
a="module:'zoo.html'}];";assert s.count(a)==1
s=s.replace(a,"module:'zoo.html'},{id:'culture',title:'Мир традиций',icon:'🏡',intro:'Собери традиционный домик, создай сувенир и приготовь угощение.',module:'culture.html'}];",1)
p.write_text(s)
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=site/name;s=p.read_text();assert 'v=53.20' in s,name;p.write_text(s.replace('v=53.20','v=53.21'))
