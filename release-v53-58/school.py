from pathlib import Path
import sys
root=Path(sys.argv[1])

def patch(name, replacements):
 p=root/name;s=p.read_text()
 for a,b in replacements:
  assert s.count(a)==1,(name,a[:140],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)

school_css='''<style id="schoolSecretShelfV558">
/* SCHOOL_SECRET_SHELF_V558: a small discovery inside the ordinary cupboard. */
.cupboardIntro{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 7px}.cupboardIntro p{flex:1;margin:0;font-size:13px;line-height:1.35}
.secretClue{flex:0 0 auto;min-height:44px;min-width:44px;border:1px solid #e6c6a9;border-radius:12px;background:linear-gradient(145deg,#fff9e7,#fae5de);box-shadow:0 2px 5px #8e58781c;display:grid;place-items:center;gap:0;padding:3px 7px;color:#98724a}
.secretClue .spark{font-size:clamp(20px,4vw,25px);line-height:1;color:#c89242;text-shadow:0 0 4px #fff3ad;animation:schoolSecretTwinkle 3s ease-in-out infinite}
.secretClue small{font-size:10px;font-weight:650;line-height:1.25;color:#947359;white-space:nowrap}
@keyframes schoolSecretTwinkle{0%,100%{opacity:.68;text-shadow:0 0 3px #fff3ad;transform:scale(.94)}50%{opacity:1;text-shadow:0 0 10px #f4c968;transform:scale(1.05)}}
.secretHeading{text-align:center}.secretHeading strong{display:block;color:#9e627f;font-family:Georgia,serif;font-size:clamp(20px,4vw,26px);font-weight:500;line-height:1.2}.secretHeading p{margin:4px 0 12px;color:#946d72;font-size:13px}
.secretCards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.secretCard{position:relative;display:flex;align-items:center;flex-direction:column;justify-content:space-between;min-width:0;gap:7px;min-height:155px;border:1px solid #e1ba86;border-radius:19px;padding:10px 5px;color:#805268;box-shadow:0 3px 8px #91516026;background:linear-gradient(150deg,#fffdf0,#f6dfd0);text-align:center;overflow:hidden}.secretCard:nth-child(2){background:linear-gradient(150deg,#fffdf5,#e2e7f7)}.secretCard:focus-visible{outline:3px solid #d59b6a;outline-offset:2px}.secretCard:active{transform:translateY(1px)}.secretCard .secretArt{height:clamp(82px,24vw,136px);width:100%;object-fit:contain;filter:drop-shadow(0 3px 5px #82596f28)}.secretCard .secretName{font-weight:800;font-size:clamp(13px,3.8vw,18px);line-height:1.15}.secretCard .secretDoor{color:#997048;font-size:11px;font-weight:650;background:#fff9e6;border:1px solid #e7cd9d;border-radius:12px;padding:4px 8px}
@media(max-width:420px){.cupboardIntro p{font-size:12px}.secretClue small{font-size:9px}.secretClue{min-width:44px;padding:3px 5px}.secretCards{gap:7px}.secretCard{min-height:148px;padding:8px 4px}.secretCard .secretArt{height:clamp(76px,23vw,95px)}}
</style>'''
secret_js='''function schoolSecretURL(page,params={}){
 const url=new URL(page,location.href),current=new URLSearchParams(location.search),v=current.get('v');
 if(v)url.searchParams.set('v',v);if(current.has('standalone'))url.searchParams.set('standalone','1');for(const [k,value] of Object.entries(params))url.searchParams.set(k,value);return url.href;
}
function openSecretShelf(){
 stopVoice();const p=panel('Тайная полочка'),heading=node('div','secretHeading');heading.append(node('strong','','Ты нашла два секрета!'),node('p','','Куда заглянем?'));p.append(heading);
 const cards=node('div','secretCards');
 for(const [title,art,target] of [['Мир традиций','assets/culture-house-balaga.webp','culture.html'],['Мамонтёнок','assets/zoo-mammoth.webp','zoo.html']]){
  const b=node('button','secretCard'),img=node('img','secretArt');img.alt='';img.src=art;img.draggable=false;
  b.setAttribute('aria-label',title);b.append(img,node('span','secretName',title),node('span','secretDoor','Открыть ✦'));
  b.onclick=()=>{stopVoice();write();location.assign(schoolSecretURL(target,{from:'school'}))};cards.append(b);
 }
 p.append(cards);const foot=node('div','panelActions'),back=node('button','round','← К шкафу');back.onclick=cupboard;foot.append(back);p.append(foot);
}
function cupboard(){
 const p=panel('Волшебный шкаф'),intro=node('div','cupboardIntro');intro.append(node('p','','Выбери полочку. Коснись предмета, и он появится на столе.'));
 const clue=node('button','secretClue');clue.type='button';clue.setAttribute('aria-label','Открыть тайную полочку');clue.title='Что там мерцает?';const spark=node('span','spark','✧');spark.setAttribute('aria-hidden','true');clue.append(spark,node('small','','Что там?'));clue.onclick=openSecretShelf;intro.append(clue);p.append(intro);'''
patch('school.html',[
 ('</head>',school_css+'\n</head>'),
 ("function cupboard(){\n const p=panel('Волшебный шкаф');p.append(node('p','','Выбери полочку. Коснись предмета, и он появится на столе.'));",secret_js),
 ("renderTopics();renderQuestion();teacherArt();loadVoices();\n</script>","renderTopics();renderQuestion();teacherArt();loadVoices();\nif(new URLSearchParams(location.search).get('secret')==='1')openSecretShelf();\n</script>")
])

culture_portal='''/* SCHOOL_SECRET_ROUTES_V558 */
const cultureParams=new URLSearchParams(location.search),cultureFromSchool=cultureParams.get('from')==='school',cultureCookOnly=!cultureFromSchool&&(cultureParams.get('from')==='castle-cook'||cultureParams.get('room')==='kitchen');
function culturePortalURL(page,params={}){const u=new URL(page,location.href);const v=cultureParams.get('v');if(v)u.searchParams.set('v',v);if(cultureParams.has('standalone'))u.searchParams.set('standalone','1');for(const [k,val] of Object.entries(params))u.searchParams.set(k,val);return u.href;}
function cultureExit(){location.assign(cultureFromSchool?culturePortalURL('school.html',{secret:'1'}):culturePortalURL('game.html'));}
const roomsMeta=['''
patch('culture.html',[
 ('const roomsMeta=[',culture_portal),
 ("art:'royal_workstation'}];", "art:'royal_workstation'}].filter(r=>!cultureCookOnly||r.id==='kitchen');"),
 ("const back=$('castleBack');if(/^https?:$/.test(location.protocol)){back.hidden=false;back.onclick=()=>location.assign(new URL('game.html?v=53.35',location.href).href)}", "const back=$('castleBack');if(/^https?:$/.test(location.protocol)){back.hidden=cultureCookOnly;back.textContent=cultureFromSchool?'← В школу':'← В замок';back.onclick=cultureExit}if(cultureCookOnly){document.title='Облачная подружка · Королевская кухня';$('goHome').textContent='← В замок';$('albumOpen').hidden=true;document.querySelector('.brand strong').textContent='Королевская кухня'}"),
 ("$('goHome').onclick=()=>{show('home');currentRoom=null;beep()};$('albumOpen').onclick=()=>{previous=currentRoom||'home';renderAlbum();show('albumPage')};", "$('goHome').onclick=()=>{if(cultureCookOnly)return cultureExit();show('home');currentRoom=null;beep()};$('albumOpen').onclick=()=>{if(cultureCookOnly)return;previous=currentRoom||'home';renderAlbum();show('albumPage')};"),
 ("if(new URLSearchParams(location.search).get('room')==='kitchen')openRoom('kitchen');", "if(cultureCookOnly||cultureParams.get('room')==='kitchen')openRoom('kitchen');")
])
patch('zoo.html',[
 ("'use strict';(()=>{\nconst $=id=>document.getElementById(id),scene=", "'use strict';(()=>{\n/* SCHOOL_MAMMOTH_RETURN_V558 */\nconst zooParams=new URLSearchParams(location.search),zooSchool=zooParams.get('from')==='school',zooBack=document.querySelector('a.back'),zooExit=new URL(zooSchool?'school.html':'game.html',location.href);if(zooSchool)zooExit.searchParams.set('secret','1');if(zooParams.has('v'))zooExit.searchParams.set('v',zooParams.get('v'));if(zooParams.has('standalone'))zooExit.searchParams.set('standalone','1');zooBack.href=zooExit.href;zooBack.setAttribute('aria-label',zooSchool?'Вернуться в школу':'Вернуться в замок');zooBack.title=zooBack.getAttribute('aria-label');\nconst $=id=>document.getElementById(id),scene=")
])
