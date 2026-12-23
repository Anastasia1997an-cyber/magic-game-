#!/usr/bin/env python3
"""Add cooked dishes to the existing castle pantry without altering saves."""
from pathlib import Path
import argparse, json, re

MARKER='/* castle-kitchen-cooked:v1 */'
HUMAN={
'cupcake':('Кекс','Cupcake','sweet'),
'cookies':('Печенье','Cookies','sweet'),
'icecream':('Мороженое','Ice cream','sweet'),
'cake':('Торт','Cake','sweet'),
'vegetableSoup':('Овощной суп','Vegetable soup','meal'),
'noodleSoup':('Суп с лапшой','Noodle soup','meal'),
'veggieSalad':('Овощной салат','Vegetable salad','meal'),
'fruitSalad':('Фруктовый салат','Fruit salad','meal'),
'pasta':('Паста','Pasta','meal'),
'mashCutlet':('Пюре с котлетой','Mashed potatoes and a cutlet','meal'),
'omelet':('Омлет','Omelette','meal'),
'pizza':('Пицца','Pizza','meal'),
}
PETS={
'petFish':('Рыбка для котика','Kitty food',['cat']),
'petMeat':('Угощение для собачки','Puppy food',['dog','dragon']),
'petGreens':('Зелень для кролика','Bunny food',['rabbit','sheep']),
'petHay':('Сено для питомцев','Hay for pets',['horse','pony','sheep','unicorn']),
}

def swap(s,old,new):
    n=s.count(old)
    if n!=1: raise ValueError(f'Expected unique anchor, got {n}: {old[:120]}')
    return s.replace(old,new,1)

def patch(s):
    if MARKER in s:return s
    found=re.search(r'const CULTURE_PANTRY=Object\.freeze\((\{[^\n]*\})\);',s)
    if not found: raise ValueError('Requires previous culture food bridge')
    config=json.loads(found.group(1))
    for k,v in config.items():v['shelf']='world';v['recipient']='human'
    for k,(ru,en,group) in HUMAN.items():
        name='culture-'+k
        assert name not in config
        config[name]={'id':k,'caption':ru,'label':ru,'en':en,'group':group,'shelf':'home',
                      'recipient':'human','url':f'./assets/culture-dish-{k}.webp'}
    for k,(ru,en,looks) in PETS.items():
        name='culture-'+k
        config[name]={'id':k,'caption':ru,'label':ru,'en':en,'group':'meal','shelf':'pet',
                      'recipient':'pet','looks':looks,'url':f'./assets/culture-dish-{k}.webp'}
    s=swap(s,found.group(),MARKER+'\nconst CULTURE_PANTRY=Object.freeze('+json.dumps(config,ensure_ascii=False,separators=(',',':'))+');')
    s=swap(s,'let culturePantryPage=false;','let culturePantryPage=0;')
    s=swap(s,'function toggleCabinet(){culturePantryPage=false;', 'function toggleCabinet(){culturePantryPage=0;')
    helpers='''function cultureRecipePages(unlocked){
 const pages=[{label:"Обычная еда",keys:Object.keys(PANTRY).filter(k=>!Object.hasOwn(CULTURE_PANTRY,k))}];
 for(const [shelf,title] of [["world","Блюда мира"],["home","Домашние блюда"],["pet","Для питомцев"]]){
  const keys=Object.keys(CULTURE_PANTRY).filter(k=>CULTURE_PANTRY[k].shelf===shelf&&cultureFoodAvailable(k,unlocked));
  const count=Math.ceil(keys.length/6);
  for(let i=0;i<count;i++)pages.push({label:title+(count>1?" "+(i+1)+"/"+count:""),keys:keys.slice(i*6,(i+1)*6)});
 }
 return pages;
}
function cultureRecipePetAllowed(k,pet){
 const v=CULTURE_PANTRY[k];return !v||v.recipient==="pet"&&!!pet&&v.looks.includes(pet.look);
}
function cultureRecipeIsHuman(k){return CULTURE_PANTRY[k]?.recipient==="human";}
function cultureRecipeWrongTarget(k){
 if(!Object.hasOwn(CULTURE_PANTRY,k))return;
 actionState.food=null;paintPortions();
 showFoodMessage(CULTURE_PANTRY[k].recipient==="pet"?"petRecipeOnly":"humanRecipeOnly");
}
function cultureRecipeFriendAt(x,y,k){
 if(!cultureRecipeIsHuman(k)||visiting())return null;
 const matches=[...stage.querySelectorAll(".visitingPrincess")].filter(n=>{
  const r=n.getBoundingClientRect();return n.isConnected&&r.width>0&&r.height>0&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 });
 return matches.sort((a,b)=>{const d=n=>{const r=n.getBoundingClientRect();return Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2));};return d(a)-d(b);})[0]||null;
}
function cultureRecipeFriend(node,k){return cultureRecipeIsHuman(k)&&!visiting()&&!!node?.isConnected&&stage.contains(node)&&node.classList.contains("visitingPrincess");}
'''
    start=s.index('function showPantry(){')
    end=s.index('let mealMessageTimer=',start)
    s=s[:start]+helpers+'''function showPantry(){
 const e=actionStrip();e.classList.add("pantryMenu");e.setAttribute("aria-label","Выбрать еду из шкафа");
 const pages=cultureRecipePages(cultureUnlockedFood());if(culturePantryPage>=pages.length)culturePantryPage=0;
 const page=pages[culturePantryPage];
 for(const t of page.keys){const o=PANTRY[t],a=makeButton("actionIcon",o.label||o.caption,pantryArt(t));a.title=o.label||o.caption;bindKitchenTap(a,()=>chooseFood(t));a.dataset.serve=t;a.dataset.foodGroup=o.group;const r=el("span","pantryLabel");r.textContent=o.caption;a.append(r);e.append(a);}
 if(pages.length>1){
  const button=(title,icon,dest)=>{const b=makeButton("actionIcon cultureFoodSwitch",title,icon);b.setAttribute("aria-label",title);const label=el("span","pantryLabel");label.textContent=title;b.append(label);bindKitchenTap(b,()=>{culturePantryPage=dest;showTray();});e.append(b);};
  if(culturePantryPage===0)button("Готовые блюда","🍲",1);
  else{button("Назад","↩",0);if(pages.length>2){const next=culturePantryPage+1>=pages.length?1:culturePantryPage+1;button(pages[next].label,"›",next);}e.setAttribute("aria-label",page.label);}
  e.classList.add("cultureFoodTabs");
 }
}
'''+s[end:]
    s=swap(s,'sleep:"Ох, я объелся! Посплю."}[e]',
           'sleep:"Ох, я объелся! Посплю.",humanRecipeOnly:"Это угощение для девочки и подруг.",petRecipeOnly:"Выбери подходящего питомца."}[e]')
    # Block wrong recipients before sleeping checks, locking, or saved state changes.
    s=swap(s,'function feedTarget(e,t){const o=actionState.food;return',
           'function feedTarget(e,t){const o=actionState.food,k=kitchenPortions()[o];if(Number.isInteger(o)&&t&&!cultureRecipePetAllowed(k,t)){cultureRecipeWrongTarget(k);return true}return')
    s=swap(s,'function selectPortion(e){!kitchenPortions()[e]||',
           'function selectPortion(e){const k=kitchenPortions()[e];if(Object.hasOwn(CULTURE_PANTRY,k)&&actionState.food===e){actionState.food=null;paintPortions();return} !kitchenPortions()[e]||')
    s=swap(s,'async function givePortion(e,t,o){const a=kitchenPortions()[e];if(a&&!servingLock.has(e)&&!prefs.speech){',
           '''async function givePortion(e,t,o){const a=kitchenPortions()[e];if(a&&!servingLock.has(e)&&!prefs.speech){
 if(Object.hasOwn(CULTURE_PANTRY,a)&&!(t?cultureRecipePetAllowed(a,t):cultureRecipeIsHuman(a)&&(o===girl&&girl?.isConnected||cultureRecipeFriend(o,a)))){cultureRecipeWrongTarget(a);return;}
 ''')
    s=swap(s,'tone(["water","juice"].includes(a)?"sip":"munch"),r=!0),r){',
           'tone(["water","juice"].includes(a)?"sip":"munch"),r=!0),!r&&cultureRecipeFriend(o,a)&&(animate(o,"mealNod",620),fromNode(o,"food"),tone("munch"),r=!0),r){')
    s=swap(s,'const o=pickDrop(e.clientX,e.clientY);t.target!==o',
           'const o=cultureRecipeFriendAt(e.clientX,e.clientY,t.kind)||pickDrop(e.clientX,e.clientY);t.target!==o')
    s=swap(s,'const a=pickDrop(e.clientX,e.clientY);a&&givePortion(o.slot,pets.find(e=>e.id===a.dataset.pet)||null,a)',
           'const a=cultureRecipeFriendAt(e.clientX,e.clientY,o.kind)||pickDrop(e.clientX,e.clientY);a&&givePortion(o.slot,pets.find(e=>e.id===a.dataset.pet)||null,a)')
    s=swap(s,'async function feedOne(e,t){const o=PANTRY[t];if(!e||!o||petIsSleeping(e.id))',
           'async function feedOne(e,t){const o=PANTRY[t];if(!e||!o||!cultureRecipePetAllowed(t,e)||petIsSleeping(e.id))')
    # Ella wrapper bypasses original givePortion; keep her existing meal route unchanged
    # for base pantry foods and avoid letting special pet/human recipes enter it.
    s=swap(s,"givePortion=async function(slot,p,actor){if(actor?.classList.contains('ellaTravel'))return ellaEatPortion(slot,actor);",
           "givePortion=async function(slot,p,actor){if(actor?.classList.contains('ellaTravel')){const k=kitchenPortions()[slot];if(Object.hasOwn(CULTURE_PANTRY,k)){cultureRecipeWrongTarget(k);return;}return ellaEatPortion(slot,actor);}")
    # Separate Ella tap interaction can bypass givePortion: guard at actual consumption too.
    s=swap(s,'const b=story.baby,a=kitchenPortions()[slot];\n if(!storySafe()',
           'const b=story.baby,a=kitchenPortions()[slot];\n  if(Object.hasOwn(CULTURE_PANTRY,a)){cultureRecipeWrongTarget(a);return;}\n if(!storySafe()')
    return s

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('site',type=Path)
    a=parser.parse_args();f=a.site/'game.html';s=f.read_text();r=patch(s)
    if s!=r:f.write_text(r)
    print(f'{f}: {"installed" if s!=r else "already installed"}')
if __name__=='__main__':main()
