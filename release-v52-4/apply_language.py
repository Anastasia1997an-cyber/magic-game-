import json,re,sys
from pathlib import Path
base=Path(__file__).parent
maps=json.load(open(base/'language-maps.json'))
# Accept path to current game and school so root can merge concurrent reaction fixes without clobbering.
for typ in ['game','school']:
 p=Path(sys.argv[1] if typ=='game' else sys.argv[2]) if len(sys.argv)>2 else base/(typ+'.html')
 s=p.read_text()
 if typ=='game':
  start=s.index('const BUILTIN=')+14; obj,n=json.JSONDecoder().raw_decode(s[start:]); obj['audio']=maps['game']; s=s[:start]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[start+n:]
  # One reusable audio element; no duplicate speech fallback if an asset has begun.
  a=s.index('function audioSegment(');b=s.index('function speechFallback(',a)
  s=s[:a]+'''function audioSegment(e){return new Promise(t=>{let timer,settled=false,started=false;const token=voiceToken;const heard=()=>started||speech.ended||speech.currentTime>0;function finish(ok=false){if(settled)return;settled=true;clearTimeout(timer);if(voiceDone===finish){voiceDone=null;speech.onended=speech.onerror=speech.onplaying=null}t(ok===true)}voiceDone=finish;speech.src=e;speech.onplaying=()=>{started=true};speech.onended=()=>finish(true);speech.onerror=()=>finish(heard());timer=setTimeout(()=>{if(voiceDone===finish){const h=heard();finish(h);speech.pause()}},13000);speech.play().then(()=>{started=true;if(token===voiceToken&&speech.dataset.greeting==="1")greetPending=false},()=>finish(heard()))})}'''+s[b:]
  # Known recordings must not fall through to a different device voice.
  old='if(!ok&&voiceToken===token&&lng!=="extra"&&!recorded)await speechFallback(e,lng);'
  assert old in s;s=s.replace(old,'if(!ok&&voiceToken===token)stat("Не удалось воспроизвести звук. Нажми ещё раз.");',1)
 else:
  m=re.search(r'(<script[^>]*id="school-assets"[^>]*>)(.*?)(</script>)',s,re.S);assert m;obj=json.loads(m[2]);obj['audio']=maps['school'];s=s[:m.start(2)]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[m.end(2):]
  old='async function playData(src,token){';assert old in s;s=s.replace(old,'const schoolVoicePlayer=new Audio();schoolVoicePlayer.preload="auto";\nasync function playData(src,token){',1)
  old='const a=new Audio(src);player=a;a.volume=.85;';assert old in s;s=s.replace(old,'const a=schoolVoicePlayer;player=a;a.src=src;a.volume=.9;',1)
  # Existing cancellation and queue in sayItem already has 500 ms pause and token guard.
 dest=base/(typ+'-language.html') if len(sys.argv)<=2 else p
 dest.write_text(s)
 print(dest)
