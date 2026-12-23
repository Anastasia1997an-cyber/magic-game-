"""Preserve functional cradle and cupboard targets on generated nursery backdrops.
Run AFTER generated_scenery.py, which defines generatedScenery(roomId).
"""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)

repl('function babyPos(i,sleep){return sleep||i===0?[14.4,66]:i===1?[32,77]:i===2?[36,80]:i===3?[38,82]:[40,83];}',
'''function generatedNursery(){try{return typeof generatedScenery==='function'?generatedScenery('nursery'):null}catch{return null}}
function nurseryAnchor(){return generatedNursery()?.cradleAnchor||[14.4,66]}
function babyPos(i,sleep){return sleep||i===0?nurseryAnchor():i===1?[32,77]:i===2?[36,80]:i===3?[38,82]:[40,83];}
function nurseryHotRect(kind){const theme=generatedNursery();return kind==='sleep'?(theme?.cradleHotspot||[5,45,19,25]):kind==='wear'?(theme?.wardrobeHotspot||[79,20,19,23]):kind==='cabinet'?(theme?.cabinetHotspot||[78.5,44.5,19,15.5]):null}
function nurserySetRect(node,rect){if(!node||!rect)return;const [x,y,w,h]=rect;Object.assign(node.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})}
function updateNurseryThemeAnchors(){
 if(room?.id!=='nursery')return;
 const rim=stage.querySelector('.nurseryCradleRim');if(rim)nurseryRim(rim);
 for(const n of stage.querySelectorAll('.nurseryHot[data-nursery-action]'))nurserySetRect(n,nurseryHotRect(n.dataset.nurseryAction));
 nurserySetRect(stage.querySelector('.nurseryCabinetButton'),nurseryHotRect('cabinet'));
 const b=babyState(),q=babyElement();if(b&&q&&!nurseryHeld){const i=stageOf(b,nowSafe());if(i===0||b.asleep)positionBaby(q,...babyPos(i,b.asleep))}
}''')
repl("rim.style.clipPath='polygon('+poly.map(([x,y])=>x+'% '+y+'%').join(',')+')';\n rim.style.transform='translateY(12%)';",
""" const theme=generatedNursery(),actual=theme?.cradleLip||poly;
 rim.style.backgroundImage='url('+(theme?.url||STORY_ASSETS.nursery)+')';
 rim.style.clipPath='polygon('+actual.map(([x,y])=>x+'% '+y+'%').join(',')+')';
 rim.style.transform=theme?.cradleLip?'none':'translateY(12%)';
 rim.style.zIndex=String(theme?.cradleLip?Math.max(72,Math.round(nurseryAnchor()[1])+5):72);""")
repl("function nurseryHot(x,y,w,h,title,act){const b=makeButton('nurseryHot',title);b.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;b.title=title;",
"""function nurseryHot(x,y,w,h,title,act){const b=makeButton('nurseryHot',title);b.dataset.nurseryAction=act;nurserySetRect(b,nurseryHotRect(act)||[x,y,w,h]);b.title=title;""")
repl("const b=makeButton('nurseryCabinetButton','Открыть шкафчик Эллы');b.title='Шкафчик Эллы';b.setAttribute('aria-expanded','false');",
"""const b=makeButton('nurseryCabinetButton','Открыть шкафчик Эллы');b.title='Шкафчик Эллы';b.setAttribute('aria-expanded','false');nurserySetRect(b,nurseryHotRect('cabinet'));""")
p.write_text(s)
