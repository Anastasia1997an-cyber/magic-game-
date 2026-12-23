"""Static first-paint art and native HTML images, avoiding WebKit SVG bitmap glitches."""
import json,re,sys
from pathlib import Path
p=Path(sys.argv[1]);s=p.read_text()
m=re.search(r'const ART=(\{.*?\});</script>',s);assert m
art=json.loads(m[1]);poses=art['portraits3d']
assert len(poses)==6 and all(all(v.startswith('data:image/webp;base64,') for v in x.values()) for x in poses.values())
pets=[('cat','Пушинка','мягкий голос','#f3d9e8'),('rabbit','Зайчик','высокий голос','#e6d9f6'),('dog','Щенок','весёлый голос','#ffe8cb'),('sheep','Овечка','бархатный голос','#dceee0'),('unicorn','Единорог','звонкий голос','#d9e9fa'),('dragon','Дракончик','низкий голос','#dcf0d7')]
# Replace legacy dynamically generated SVG bitmap portraits with ordinary HTML img layers.
# Initial markup is present before any JS (and any audio initialization). No blanking on class changes.
def img(cls,src,attr=''):
    decode='sync' if cls=='mouthRest' else 'async'
    return f'<img class="{cls}" alt="" draggable="false" loading="eager" decoding="{decode}" src="{src}" {attr}>'
def portrait(id,art):
    med=f'<svg class="portraitMedallion" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="glass-{id}" cx=".34" cy=".2" r=".82"><stop offset="0" stop-color="#fffaf4" stop-opacity=".93"/><stop offset=".58" stop-color="#fff3ef" stop-opacity=".8"/><stop offset="1" stop-color="#c5aed2" stop-opacity=".56"/></radialGradient></defs><circle class="medallion" cx="100" cy="93" r="82" fill="url(#glass-{id})"/><circle class="medallionInner" cx="100" cy="93" r="77"/></svg>'
    head='<span class="faceMotion"><span class="faceBob">'+img('mouthRest',art['rest'],'fetchpriority="high"')+'<img class="mouthOpen" alt="" draggable="false" loading="eager" decoding="async"></span></span>'
    pad=f'<svg class="tapPad" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="pad-{id}" cx=".35" cy=".12" r="1"><stop offset="0" stop-color="#fffaf3"/><stop offset=".6" stop-color="#f3d9db"/><stop offset="1" stop-color="#bc94bf"/></radialGradient></defs><ellipse cx="157" cy="187" rx="26" ry="6" fill="#795777" opacity=".15"/><ellipse cx="157" cy="176" rx="26" ry="12" fill="url(#pad-{id})" stroke="#e9c7d0" stroke-width="1"/><ellipse cx="157" cy="172" rx="24" ry="8" fill="#fff1ea" stroke="#fff9f0" stroke-width="1"/><path d="M137 177q20 9 40 0" fill="none" stroke="#c5a6bf" stroke-width="1.2"/></svg>'
    # The same compact image serves both independent paw motions.
    paws='<span class="tapPaw"><img class="pawArt" alt="" draggable="false" loading="eager" decoding="async"></span><span class="gesturePaw"><img class="pawArt" alt="" draggable="false" loading="eager" decoding="async"></span>'
    spark='<svg viewBox="0 0 200 200" class="portraitSpark" aria-hidden="true"><g class="performanceSpark" fill="#f3d9ac" stroke="#fff9ee" stroke-width=".8"><path d="M25 42l2.8 7.5 7.5 2.8-7.5 2.8-2.8 7.5-2.8-7.5-7.5-2.8 7.5-2.8z"/><path d="M177 31l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/><circle cx="185" cy="65" r="2.1"/><circle cx="15" cy="74" r="1.8"/></g><g class="tapSpark" fill="#ffd782" stroke="#fff9dd" stroke-width=".9"><path d="M180 153l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M192 144l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g></svg>'
    return '<span class="portrait portraitHTML" aria-hidden="true">'+med+head+pad+paws+spark+'</span>'
members=[]
for i,(id,name,timbre,color) in enumerate(pets):
    members.append(f'<div class="member" data-pet="{i}" data-art="{id}" style="--accent:{color}"><button type="button" class="animal" aria-label="{name}, {timbre}" aria-pressed="false">'+portrait(id,poses[id])+'<span class="music-note" aria-hidden="true">♫</span></button><div class="label"><span class="name">'+name+'</span><span class="assigned">Выбери звук</span><span class="loopBadge" aria-label="Непрерывное повторение">∞</span><div class="small-ctl"><button class="mute" title="Выключить или включить" aria-label="Звук: '+name+'" disabled>♪</button><button class="solo" title="Слушать только его" aria-label="Соло: '+name+'" disabled>★</button><button class="remove" title="Убрать звук" aria-label="Убрать звук: '+name+'" disabled>×</button></div></div></div>')
# Keep the art available to animal sound icons without copying the data into another script block.
# Images are already in the DOM before this manifest executes.
compact=dict(art);compact['portraits3d']={id:{k:v for k,v in x.items() if k!='rest'} for id,x in poses.items()}
s=s[:m.start(1)]+json.dumps(compact,separators=(',',':'))+s[m.end(1):]
def replace(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a))
    s=s.replace(a,b)
replace('<div id="band" class="band"></div>','<div id="band" class="band">'+''.join(members)+'</div>')
replace('const ART='+json.dumps(compact,separators=(',',':'))+';</script>','const ART='+json.dumps(compact,separators=(',',':'))+';for(const card of document.querySelectorAll("#band>[data-art]")){const p=card.querySelector(".portraitHTML"),poses=ART.portraits3d[card.dataset.art];poses.rest=p.querySelector(".mouthRest").getAttribute("src");p.querySelector(".mouthOpen").src=poses.open;for(const paw of p.querySelectorAll(".pawArt"))paw.src=poses.paw;}</script>')
# Reuse initial nodes, no rebuild while changing audio or mute/solo.
start=s.index('function faceArt(id){');end=s.index('function renderBand(){',start)
s=s[:start]+s[end:]
old=""" band.innerHTML='';PETS.forEach((pet,i)=>{
  const div=document.createElement('div');div.className='member'+(selected===i?' selected':'');div.dataset.pet=i;div.dataset.motion=PET_MOVES[i];div.style.setProperty('--accent',pet.c);
  const animal=document.createElement('button');animal.type='button';animal.className='animal';animal.setAttribute('aria-label',pet.name+', '+pet.timbre);animal.setAttribute('aria-pressed',String(selected===i));
  animal.innerHTML=faceArt(pet.id)+'<span class="music-note" aria-hidden="true">♫</span>';"""
new=""" PETS.forEach((pet,i)=>{
  const div=band.querySelector('[data-pet="'+i+'"]');div.classList.toggle('selected',selected===i);div.dataset.motion=PET_MOVES[i];div.style.setProperty('--accent',pet.c);
  const animal=div.querySelector('.animal');animal.setAttribute('aria-pressed',String(selected===i));
  const open=animal.querySelector('.mouthOpen'),ready=()=>{if(open.complete&&open.naturalWidth>0)div.classList.add('openPoseReady');};open.addEventListener('load',ready);open.addEventListener('error',()=>div.classList.remove('openPoseReady'));ready();"""
replace(old,new)
start=s.index("  const label=document.createElement('div');label.className='label';",s.index('function renderBand(){'))
end=s.index("  label.querySelector('.mute').onclick",start)
s=s[:start]+"  const label=div.querySelector('.label');\n"+s[end:]
replace("  div.append(animal,label);band.append(div);","")
# Use CSS transforms for HTML layers; no transform attributes on bitmap-bearing SVG groups.
replace("const stamp=active?'translate('+n(k.x)+' '+n(k.y)+') rotate('+n(k.angle)+' 100 103) translate(100 103) scale('+n(k.sx)+' '+n(k.sy)+') translate(-100 -103)':'';",
"const stamp=active?'translate('+n(k.x/2)+'%, '+n(k.y/2)+'%) rotate('+n(k.angle)+'deg) scale('+n(k.sx)+','+n(k.sy)+')':'';")
replace("if(stamp!==m.stamp){if(stamp)m.head?.setAttribute('transform',stamp);else m.head?.removeAttribute('transform');m.stamp=stamp;}",
"if(stamp!==m.stamp){if(m.head)m.head.style.transform=stamp;m.stamp=stamp;}")
replace("const pawStamp=wave?'translate(-6 -10) rotate('+n(-22+19*Math.sin(TAU*phase*2))+' 150 162)':'';",
"const pawStamp=wave?'translate(-9%, -16%) rotate('+n(-22+19*Math.sin(TAU*phase*2))+'deg)':'';")
replace("if(pawStamp!==m.pawStamp){if(pawStamp)m.paw?.setAttribute('transform',pawStamp);else m.paw?.removeAttribute('transform');m.pawStamp=pawStamp;}",
"if(pawStamp!==m.pawStamp){if(m.paw)m.paw.style.transform=pawStamp;m.pawStamp=pawStamp;}")
# Native img layers remain attached, even while playing; no extra duplicate decode requests at startup.
replace("requestAnimationFrame(()=>{for(const poses of Object.values(ART.portraits3d)){for(const src of Object.values(poses)){const img=new Image();img.src=src;if(img.decode)img.decode().catch(()=>{});}}});","")
# Load art before assigning sounds. The base image is never explicitly hidden for an unloaded mouth.
css="""
<style id="studio-native-portraits-v538">
.animal .portraitHTML{position:relative;display:block;width:min(100%,100%);height:100%;aspect-ratio:1;max-width:100%;flex:0 1 auto;filter:none;overflow:visible;pointer-events:none}
.animal .portraitHTML:before{content:'';position:absolute;inset:0;pointer-events:none}
.portraitHTML>svg,.portraitHTML>.faceMotion,.portraitHTML .faceBob{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.portraitHTML .portraitMedallion,.portraitHTML .portraitSpark{z-index:0}
.portraitHTML .faceMotion{z-index:1;transform-origin:50% 51.5%;pointer-events:none}
.portraitHTML .faceBob{transform-origin:50% 50%;pointer-events:none}
.portraitHTML .faceBob>img{display:block;position:absolute;left:2.5%;top:0;width:95%;height:90%;object-fit:contain;pointer-events:none;filter:none;user-select:none;transition:none}
.portraitHTML .mouthRest{opacity:1!important;visibility:visible}
.portraitHTML .mouthOpen{opacity:0!important;visibility:hidden}
.member.singing.openPoseReady .portraitHTML .mouthRest{opacity:0!important}
.member.singing.openPoseReady .portraitHTML .mouthOpen{opacity:1!important;visibility:visible}
.portraitHTML .tapPad{z-index:2}
.portraitHTML .tapPaw,.portraitHTML .gesturePaw{position:absolute;z-index:3;display:block;pointer-events:none}
.portraitHTML .tapPaw{left:61%;top:64%;width:33.5%;height:31%;transform-origin:42% 79%}
.portraitHTML .gesturePaw{left:64.5%;top:57.5%;width:31%;height:28.5%;transform-origin:34% 82%}
.portraitHTML .pawArt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.portraitHTML .portraitSpark{z-index:4}
.member.muted .portraitHTML{opacity:.79;filter:none}
@media (prefers-reduced-motion:reduce){.portraitHTML .faceMotion,.portraitHTML .faceBob,.portraitHTML .tapPaw,.portraitHTML .gesturePaw{transform:none!important}}
</style>
"""
# Match previous SVG viewBox: aspect ratio stays square within rectangular button, preserving
# portrait positions and preventing horizontal stretching at desktop and mobile.
css=css.replace("width:min(100%,100%);height:100%;aspect-ratio:1;max-width:100%;flex:0 1 auto;","width:auto;height:100%;aspect-ratio:1;max-width:100%;flex:0 1 auto;")
# The resting portrait stays beneath the mouth pose, even if a platform drops
# an animation layer. Use a square canvas in the flex button on modern browsers.
css=css.replace('.member.singing.openPoseReady .portraitHTML .mouthRest{opacity:0!important}', '.member.singing.openPoseReady .portraitHTML .mouthRest{opacity:1!important}')
css=css.replace('</style>', '@supports (width:1cqw){.animal{container-type:size}.animal .portraitHTML{width:min(100cqw,100cqh);height:min(100cqw,100cqh);flex:none}}\n</style>')
replace('</head>',css+'</head>')
# Pre-render the initial rhythm library from the same existing SVG icons and
# sound-row metadata; do not erase/recreate this first set on JS initialization.
rows=s[s.index('const soundRows='):s.index('const soundMap=')]
beat=re.findall(r"\[(['\"])([^'\"]+)\1,\1([^'\"]+)\1,\1beat\1,\1([^'\"]+)\1\]",rows)
assert len(beat)==13,beat
icons=s[s.index('const svgs={'):s.index('const studioIconCache=')]
svgparts=dict(re.findall(r"\b([A-Za-z0-9_]+):'([^']*)'",icons))
for m in re.finditer(r'Object\.assign\(svgs,(\{.*?\})\);',icons,re.S):svgparts.update(json.loads(m[1]))
def pad_row(row):
    _,id,name,kind=row
    assert kind in svgparts,kind
    svg='<svg class="iconArt" aria-hidden="true" viewBox="0 0 96 76" xmlns="http://www.w3.org/2000/svg"><g stroke="#b88d87" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+svgparts[kind]+'</g></svg>'
    return '<button class="pad" type="button" style="--pad:#f8dfcf" data-sound="'+id+'" aria-label="'+name+'" aria-busy="false">'+svg+'<span>'+name+'</span><i class="listen" aria-hidden="true">♪</i><i class="drag-grip" aria-hidden="true">⠿ <small>Тяни</small></i></button>'
replace('id="pads"></div>','id="pads" data-initial-pads="beat">'+''.join(map(pad_row,beat))+'</div>')
replace(" pads.innerHTML='';const group=category===", " const keepInitial=pads.dataset.initialPads===category;delete pads.dataset.initialPads;if(!keepInitial)pads.replaceChildren();const group=category===")
replace("  const b=document.createElement('button');b.className='pad';b.type='button';b.style.setProperty('--pad',color);", "  const existing=keepInitial&&pads.querySelector('[data-sound=\"'+s.id+'\"]');const b=existing||document.createElement('button');b.className='pad';b.type='button';b.style.setProperty('--pad',color);")
replace("b.innerHTML=iconArt(s.icon)+", "if(!existing)b.innerHTML=iconArt(s.icon)+")
replace("assign(s.id,selected);});pads.append(b);","assign(s.id,selected);});if(!existing)pads.append(b);")
# Set the stage background in markup as well as in JS (independent of script startup).
bg=art['background'];assert re.fullmatch(r'\./assets/[0-9a-f]{64}\.webp',bg)
replace('<section class="stage" aria-label="Сказочная сцена">','<section class="stage" aria-label="Сказочная сцена" style="--background:url(&quot;'+bg+'&quot;)">')
p.write_text(s)
print('Static HTML portrait layers ready:', len(members), 'musicians, no SVG bitmap animation')
