from pathlib import Path
import sys
p=Path(sys.argv[1]); s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
def section(a,b,txt):
 global s
 start=s.index(a);end=s.index(b,start+len(a))
 assert s.count(a)==1
 s=s[:start]+txt.rstrip()+"\n"+s[end:]
repl('#stage[data-room=nursery]:has(.ellaDreamBed) .nurseryCradleLowered,\n#stage[data-room=nursery]:has(.ellaDreamBed) .nurseryCradleRim {display:none!important}',
'''#stage[data-room=nursery]:has(.ellaOlderAlcove.ellaAlcoveReady) .nurseryCradleLowered,
#stage[data-room=nursery]:has(.ellaOlderAlcove.ellaAlcoveReady) .nurseryCradleRim {display:none!important}
#stage[data-room=nursery] .ellaOlderAlcove:not(.ellaAlcoveReady),
#stage[data-room=nursery]:not(:has(.ellaOlderAlcove.ellaAlcoveReady)) :is(.ellaDreamBed,.ellaDreamFront){visibility:hidden!important}''')
repl('#stage[data-room=nursery] .ellaDreamBed {z-index:60}\n#stage[data-room=nursery] .ellaDreamFront {z-index:103}',
'''#stage[data-room=nursery] .ellaDreamBed {z-index:71}
#stage[data-room=nursery] .ellaDreamFront {z-index:75}''')
repl(' animation:ellaCloudHover 4.8s ease-in-out infinite;\n animation-delay:var(--ellaDrift,0ms);',
''' animation:none!important;
 translate:none!important;''')
repl('#stage[data-room=nursery] .nurseryBaby.ellaDreamSleeping {width:var(--ellaSleepW)!important;animation:ellaCloudHover 4.8s ease-in-out infinite;animation-delay:var(--ellaDrift,0ms)}',
'''#stage[data-room=nursery] .nurseryBaby.ellaDreamSleeping {width:var(--ellaSleepW)!important;animation:none!important;translate:none!important;transition:none!important;transform:translate(-50%,-100%)}
#stage[data-room=nursery] .nurseryBaby.babyAsleep {transition:none!important}''')
repl("stage.dataset.room==='nursery'&&art.querySelector('.ellaOlderAlcove')?'nurseryOlder':stage.dataset.room","stage.dataset.room==='nursery'&&art.querySelector('.ellaOlderAlcove.ellaAlcoveReady')?'nurseryOlder':stage.dataset.room")
section('function ellaBedBox(age){','function ellaNurseryBounce(pad){',r'''
function ellaBedBox(age){
 const s=stage.getBoundingClientRect(),sw=stage.clientWidth||s.width||1,sh=stage.clientHeight||s.height||1,ar=454/435;
 const fraction=age>=6?.282:age>=5?.266:.25;
 const width=Math.min(sw*fraction,sh*.50*ar),height=width/ar;
 return {left:Math.max(sw*.008,sw*.148-width*.5),top:sh*.745-height,width,height,sw,sh};
}
function ellaVisualBedReady(age){
 return age>=3&&!!stage.querySelector('.art>.ellaOlderAlcove.ellaAlcoveReady');
}
function ellaBedRect(age){
 const a=ellaBedBox(age);
 return [(a.left+a.width*.09)/a.sw*100,(a.top+a.height*.43)/a.sh*100,a.width*.82/a.sw*100,a.height*.57/a.sh*100];
}
function ellaBedPosition(age){
 const a=ellaBedBox(age);
 return [(a.left+a.width*.49)/a.sw*100,(a.top+a.height*.81)/a.sh*100];
}
function nurseryCradleRect(){return generatedNursery()?.cradleHotspot||[5,45,19,25];}
function sizeEllaDreamBed(age){
 if(age<3)return;
 const a=ellaBedBox(age);
 for(const n of stage.querySelectorAll('.ellaDreamBed,.ellaDreamFront')){
  Object.assign(n.style,{left:a.left/a.sw*100+'%',top:a.top/a.sh*100+'%',width:a.width/a.sw*100+'%',height:a.height/a.sh*100+'%'});
 }
 const hot=stage.querySelector('.nurseryHot[data-nursery-action=sleep]');
 if(hot){const ready=ellaVisualBedReady(age);nurserySetRect(hot,ready?ellaBedRect(age):nurseryCradleRect());hot.title=ready?'Кровать-облачко Эллы':'Колыбелька';hot.setAttribute('aria-label',hot.title);}
}
function setEllaSleepSize(b,q,age){
 const sleeping=age>=3&&b.asleep&&!nurseryHeld&&ellaVisualBedReady(age);
 q.classList.toggle('ellaDreamSleeping',sleeping);
 q.style.removeProperty('--ellaDrift');
 if(!sleeping){
  q.style.removeProperty('--ellaSleepW');
  if(b.asleep&&!nurseryHeld){q.style.setProperty('--babyH','20%');positionBaby(q,...nurseryAnchor());}
  return;
 }
 const a=ellaBedBox(age);
 q.style.setProperty('--ellaSleepW',a.width*.59/a.sw*100+'%');
 q.style.setProperty('--babyH',a.height*.33/a.sh*100+'%');
 positionBaby(q,...ellaBedPosition(age));q.style.zIndex='74';
}
''')
repl("""  const backdrop=document.createElement('img');backdrop.className='ellaOlderAlcove';backdrop.src='./assets/ella-older-room-'+theme+'.webp';backdrop.alt='';backdrop.draggable=false;
  art.append(backdrop);
  const phase=-performance.now()%4800+'ms';
  for(const k of ['ellaDreamBed','ellaDreamFront']){
   const layer=document.createElement('div');layer.className=k;layer.style.setProperty('--ellaDrift',phase);
   const img=document.createElement('img');img.src=ellaCloudBedUrls[theme];img.alt='';img.draggable=false;layer.append(img);stage.append(layer);
  }
  sizeEllaDreamBed(age);""",
"""  const backdrop=document.createElement('img');backdrop.className='ellaOlderAlcove';backdrop.decoding='async';backdrop.fetchPriority='high';backdrop.alt='';backdrop.draggable=false;
  backdrop.src='./assets/ella-older-room-'+theme+'.webp';art.append(backdrop);
  const sprites=[backdrop];
  for(const k of ['ellaDreamBed','ellaDreamFront']){
   const layer=document.createElement('div');layer.className=k;layer.setAttribute('aria-hidden','true');
   const img=document.createElement('img');img.decoding='async';img.alt='';img.draggable=false;img.src=ellaCloudBedUrls[theme];sprites.push(img);layer.append(img);stage.append(layer);
  }
  sizeEllaDreamBed(age);
  let settled=false;
  const reveal=()=>{
   if(settled||room.id!=='nursery'||!root.isConnected||!backdrop.isConnected||!sprites.every(x=>x.complete&&x.naturalWidth>0))return;
   settled=true;backdrop.classList.add('ellaAlcoveReady');sizeEllaDreamBed(age);
   const b=story.baby,q=babyElement();if(b&&q&&stageOf(b,nowSafe())===age)setEllaSleepSize(b,q,age);
   window.CastleFloorRefresh?.();
  };
  for(const img of sprites)img.addEventListener('load',reveal,{once:true});reveal();""")
repl('function babyPos(i,sleep){if(sleep&&i>=3)return ellaBedPosition(i);return sleep||i===0?nurseryAnchor():i===1?[32,77]:i===2?[36,80]:i===3?[38,82]:[40,83];}',
'''function babyPos(i,sleep){if(sleep&&ellaVisualBedReady(i))return ellaBedPosition(i);return sleep||i===0?nurseryAnchor():i===1?[32,77]:i===2?[36,80]:i===3?[38,82]:[40,83];}''')
repl("if(kind==='sleep'&&age>=3)return ellaBedRect(age);return kind==='sleep'?(theme?.cradleHotspot||[5,45,19,25])","if(kind==='sleep'&&ellaVisualBedReady(age))return ellaBedRect(age);return kind==='sleep'?nurseryCradleRect()")
anchor="function generatedNursery(){try{return window.CastleGeneratedScenery?.('nursery')||null}catch{return null}}"
repl(anchor,anchor+r'''
window.CastleNurseryVisualPreload=function(){
 const b=story.baby,age=b?stageOf(b,nowSafe()):0,theme=ellaRoomTheme();
 const urls=[b?STORY_ASSETS[spriteFor(b,age)]:STORY_ASSETS['growth-0']];
 if(age>=3)urls.unshift('./assets/ella-older-room-'+theme+'.webp',ellaCloudBedUrls[theme]);
 return urls.filter(Boolean);
};
''')
repl("if(!pictures.some(x=>x.id==='room:'+target.id&&x.blob?.size))add(generatedScenery(target.id,theme)?.url||paint.rooms[target.id]?.url);",
"""if(!pictures.some(x=>x.id==='room:'+target.id&&x.blob?.size))add(generatedScenery(target.id,theme)?.url||paint.rooms[target.id]?.url);
 if(target.id==='nursery')for(const url of window.CastleNurseryVisualPreload?.()||[])add(url);""")
# Use the validated pre-rendered remap: the source pixels are identical to the
# original five SVG strips, eliminating runtime SVG image races and CI dependency.
dst=p.parent/'assets/ella-cradle-lowered-v5315.webp'
baked=Path(__file__).with_name('ella-cradle-lowered-v5315.webp').read_bytes()
assert baked[:4]==b'RIFF' and baked[8:12]==b'WEBP'
dst.write_bytes(baked)
if dst.is_file():
 section('function lowerNurseryCradle(){','function nurseryRim(rim){',r'''
 const ELLA_LOWERED_CRADLE='./assets/ella-cradle-lowered-v5315.webp';
 function lowerNurseryCradle(){
  const art=stage.querySelector('.art');if(!art||art.querySelector('.nurseryCradleLowered')||art.querySelector('.custom'))return;
  const img=document.createElement('img');img.className='nurseryCradleLowered';img.alt='';img.draggable=false;
  img.setAttribute('aria-hidden','true');img.decoding='async';img.fetchPriority='high';img.src=ELLA_LOWERED_CRADLE;art.append(img);
 }
'''.lstrip())
 repl("const theme=generatedNursery(),actual=theme?.cradleLip||poly;\n rim.style.backgroundImage='url('+(theme?.url||STORY_ASSETS.nursery)+')';",
 """const theme=generatedNursery(),actual=theme?.cradleLip||poly.map(([x,y])=>[x,y+12]);
 rim.style.backgroundImage='url('+(theme?.url||ELLA_LOWERED_CRADLE)+')';""")
 repl("rim.style.transform=theme?.cradleLip?'none':'translateY(12%)';","rim.style.transform='none';")
 repl("if(age>=3)urls.unshift('./assets/ella-older-room-'+theme+'.webp',ellaCloudBedUrls[theme]);","if(age>=3)urls.unshift('./assets/ella-older-room-'+theme+'.webp',ellaCloudBedUrls[theme]);else if(theme==='rose')urls.unshift(ELLA_LOWERED_CRADLE);")
p.write_text(s)
print('Ella nursery bed and cradle continuity fixed')
