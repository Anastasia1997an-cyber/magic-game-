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
shutil.move(target,source/'test-r26')
print('R26 test separately published; unchanged platform candidate.')
