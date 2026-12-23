"""Add two original costume variants without changing previous IDs or save data."""
from pathlib import Path
import json,re,sys,hashlib
root=Path(sys.argv[1])
# Fixed dimensions and landmarks verified against processed sprites.
def frame(id,pose,w):
 return dict(w=w,h=340,url='./assets/costume-national-'+id+'-'+pose+'.webp')
def face(w,x1,x2,y,ny):
 return [[x1,y],[x2,y],0,0,(x1+x2)/2,ny]
def norm(f,w):
 return [[round(f[0][0]/w,6),round(f[0][1]/340,6)],[round(f[1][0]/w,6),round(f[1][1]/340,6)],[round(f[4]/w,6),round(f[5]/340,6)]]
def record(art,f,fs):
 return dict(art=art,face=f,faceNormalized=norm(f,art['idle']['w']),faceSit=fs,faceSitNormalized=norm(fs,art['sit']['w']))
evenki='evenkiBead';sakha='sakhaWhite'
new={
 'records':{
  evenki:record({k:frame(evenki,p,w) for k,p,w in [('idle','idle',172),('sit','sit',190),('walk','walk',166),('walkB','walk2',169),('sitSide','sitSide',187),('pat','kneel',276)]},face(172,67,103,91,108),face(190,76,113,99,117)),
  sakha:record({k:frame(sakha,k,w) for k,w in [('idle',196),('sit',236)]},face(196,81,113,74,89),face(236,99,136,82,99))
 },
 'variants':{
  'evenki':{evenki:{'short':'Наряд с медовым бисером','summary':'Светлый сказочный эвенкийский наряд с нагрудником, геометрическим бисерным орнаментом и унтами. Иллюстрация по образцу Анастасии.','detail':'Бисер и унты','hint':'Рассмотри цветные узоры на нагруднике и головной повязке.','link':'https://collection.ethnomuseum.ru/entity/OBJECT/752622','color':'#b77a48'}},
  'halaadaay':{sakha:{'short':'Белый халадаай','summary':'Сказочный белый халадаай саха с серебряной вышивкой, жилетом и серебряными украшениями.','detail':'Серебряные украшения','hint':'Найди круглые серебряные пластинки и подвески на груди.','link':'https://cbsykt.ru/news/natsionalnaya-odezhda-dlya-ysyakha/','color':'#d9d4ce'}}
 },
 'clothes':[{'id':evenki,'title':'Эвенки · Наряд с медовым бисером','group':'culture','prop':'brooch','color':'#b77a48','cost':0},{'id':sakha,'title':'Саха · Белый халадаай','group':'culture','prop':'brooch','color':'#d9d4ce','cost':0}]
}
p=root/'national-costumes.js';s=p.read_text();assert 'const base=window.CastleNational' in s and '"evenkiBead"' not in s
s+='\n// Additional Sakha and Evenki variants, preserving prior outfits.\n(function(){const base=window.CastleNational;if(!base)return;const extra='+json.dumps(new,ensure_ascii=False,separators=(',',':'))+';Object.assign(base.records,extra.records);for(const [group,variants] of Object.entries(extra.variants))base.variants[group]=Object.assign(base.variants[group]||{},variants);for(const outfit of extra.clothes)if(!base.clothes.some(i=>i.id===outfit.id))base.clothes.push(outfit);try{localStorage.setItem("cloud-castle.national-catalog-v1",JSON.stringify(base))}catch{}})();\n'
p.write_text(s);digest=hashlib.sha256(s.encode()).hexdigest()[:12]
for name in ('game.html','school.html'):
 p=root/name;s=p.read_text();s,n=re.subn(r'national-costumes\.js\?v=[a-f0-9]+','national-costumes.js?v='+digest,s);assert n==1
 if name=='game.html':
  labels='sakhaSon:"Сон",buryat:"Дэгэл"'
  assert s.count(labels)==1
  s=s.replace(labels,'sakhaSon:"Сон",sakhaWhite:"Белый",evenkiBead:"Бисер",buryat:"Дэгэл"',1)
  needle='const i=el("span","princess-body paintedCharacter"'
  assert s.count(needle)==1
  # Scope the extra poses to the supplied Evenki outfit only; never change other existing outfits.
  s=s.replace(needle,'if(e.id==="evenkiBead"&&o?.walkB)Object.assign(n,{walkA:o.walk,walkB:o.walkB,sitSide:o.sitSide||o.sit,patA:o.pat||o.idle,patB:o.pat||o.idle});'+needle,1)
 p.write_text(s)
for id,r in new['records'].items():
 for art in r['art'].values():assert (root/art['url']).is_file(),art
p=root/'index.html';s=p.read_text();assert s.count("const release='53.19'")==1;p.write_text(s.replace("const release='53.19'","const release='53.20'",1))
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();assert 'v=53.19' in s,name;p.write_text(s.replace('v=53.19','v=53.20'))
