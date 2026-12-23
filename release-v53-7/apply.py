import re,json,sys
from pathlib import Path
p=Path(__file__).parent
src=Path(sys.argv[1]) if len(sys.argv)>1 else p/'school-base.html'
dest=Path(sys.argv[2]) if len(sys.argv)>2 else p/'school.html'
s=src.read_text(); mapping=json.load(open(p/'alphabet-map.json'));m=re.search(r'(<script[^>]*id="school-assets"[^>]*>)(.*?)(</script>)',s,re.S);assert m
obj=json.loads(m[2]); prev=obj['audio'].copy();obj['audio'].update(mapping);s=s[:m.start(2)]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[m.end(2):]
# Put the actual name of Russian Л (эль) in visible/reference data; the old `эл` was legal alternative but did not match the reference audio.
s=s.replace('"Л",null,null,null,"Л","эл","ru"','"Л",null,null,null,"Л","эль","ru"')
# Alphabet names are authoritative prerecorded native-speaker clips, never browser fallback or an accidentally selected other-language voice.
old="const langs=x[7]?[x[7]]:language==='both'?['ru','en']:[language];"
assert old in s
s=s.replace(old,"""// Alphabet cards teach the name of the letter, not its sound in a word.
 // Select the alphabet's own language regardless of the RU/EN/both mode.
 if(x[7]&&/^(ru|en)letter\\d+$/.test(id)){
  const key=x[7]+'-'+id;const ok=await playSchoolClip(key,t,customClip('item:'+id+':'+x[7]));
  if(!ok&&t===voiceToken)toast('Не удалось воспроизвести букву. Нажми ещё раз.');
  if(t===voiceToken)$('teacher').classList.remove('talk');return;
 }
 const langs=x[7]?[x[7]]:language==='both'?['ru','en']:[language];""",1)
# Remove text from playing field; preserve visible small star and aria-label.
old='<button class="cabinet" id="cabinet" aria-label="Открыть шкаф с предметами"><span class="ico">✦</span>Шкаф</button>'
new='<button class="cabinet" id="cabinet" aria-label="Открыть шкаф с предметами" title="Открыть шкаф с предметами"><span class="ico" aria-hidden="true">✦</span></button>'
assert old in s;s=s.replace(old,new,1)
# Keep a 44x44 minimum target, but pin icon closer to cupboard and away from the table.
old='.cabinet{position:absolute;left:23.4%;top:49%;z-index:3;width:6.4%;min-width:44px;height:10%;min-height:44px;'
new='.cabinet{position:absolute;left:23.4%;top:43%;z-index:3;width:clamp(44px,5vw,56px);min-width:44px;height:clamp(44px,5vw,56px);min-height:44px;'
assert old in s;s=s.replace(old,new,1)
# Visible label at the board only, not over objects.
assert "$('cabinet').onclick=cupboard" in s
assert sum(k!=prev.get(v) for v,k in mapping.items())==59
assert all(obj['audio'][k]==v for k,v in prev.items() if k not in mapping)
old='p.append(note);const voiceChoice='
new='p.append(note);const credits=node("a","","Источники и лицензии озвучки алфавитов");credits.href="./VOICE-CREDITS-v5210-alphabet.md";credits.target="_blank";credits.rel="noopener noreferrer";credits.style.display="block";credits.style.fontSize="12px";credits.style.margin="8px 0";p.append(credits);const voiceChoice='
assert old in s;s=s.replace(old,new,1)
dest.write_text(s);print(dest)
