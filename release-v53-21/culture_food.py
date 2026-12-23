#!/usr/bin/env python3
"""Add the culture cooking reward to the original kitchen pantry and table."""
import argparse
from pathlib import Path
import json

MARKER = '/* culture-lab-food-bridge:v1 */'
FOODS = {
    'sakha': ('Куорчэх', 'Kuorchekh (whipped cream)', 'sweet'),
    'russian': ('Блины', 'Blini (pancakes)', 'meal'),
    'tatar': ('Чак-чак', 'Chak-chak (honey pastry)', 'sweet'),
    'buryat': ('Буузы', 'Buuz (steamed dumplings)', 'meal'),
    'uzbek': ('Сумаляк', 'Sumalak (sweet wheat dish)', 'sweet'),
}

def swap(source, old, new):
    count = source.count(old)
    if count != 1:
        raise ValueError(f'Expected unique game anchor ({count} found): {old[:100]}')
    return source.replace(old, new, 1)

def patch(source):
    if MARKER in source:
        return source
    config = {f'culture-{i}':{'id':i,'caption':ru,'label':ru,'en':en,'group':group,
                               'url':f'./assets/culture-dish-{i}.webp'}
              for i,(ru,en,group) in FOODS.items()}
    injected = f'''{MARKER}
const CULTURE_PANTRY=Object.freeze({json.dumps(config,ensure_ascii=False,separators=(',',':'))});
const CULTURE_UNLOCK_KEY="cloudCastle.cultureLab.unlockedFood.v1";
let culturePantryPage=false;
function cultureUnlockedFood(){{
 try{{const a=JSON.parse(localStorage.getItem(CULTURE_UNLOCK_KEY)||"[]");
 return new Set(Array.isArray(a)?a.filter(x=>typeof x==="string"):[]);}}catch{{return new Set();}}
}}
function cultureFoodAvailable(food,unlocked){{
 if(!Object.hasOwn(CULTURE_PANTRY,food))return true;
 return (unlocked||cultureUnlockedFood()).has(CULTURE_PANTRY[food].id);
}}
for(const [k,v] of Object.entries(CULTURE_PANTRY)){{
 if(!Object.hasOwn(PANTRY,k))PANTRY[k]=v;
 if(!Object.hasOwn(BUILTIN.words,k))BUILTIN.words[k]=[v.caption,v.en];
}}
'''
    source = swap(source, 'cake:{caption:"Торт",group:"sweet"}};const PANTRY_SERVICE_V52=',
                  'cake:{caption:"Торт",group:"sweet"}};'+injected+'const PANTRY_SERVICE_V52=')
    source = swap(source, 'function pantryServiceURL(key){return PANTRY_SERVICE_V52',
                  'function pantryServiceURL(key){return CULTURE_PANTRY[key]?.url||PANTRY_SERVICE_V52')
    source = swap(source, 'function pantryArt(e){const t=BUILTIN.paint?.pantry?.[e];',
                  'function pantryArt(e){const t=CULTURE_PANTRY[e]||BUILTIN.paint?.pantry?.[e];')
    source = swap(source, 'for(const[t,o]of Object.entries(PANTRY)){const a=makeButton("actionIcon"',
                  'const unlocked=cultureUnlockedFood(),hasCulture=Object.keys(CULTURE_PANTRY).some(k=>cultureFoodAvailable(k,unlocked));if(!hasCulture)culturePantryPage=false;for(const[t,o]of Object.entries(PANTRY)){if(!cultureFoodAvailable(t,unlocked)||Object.hasOwn(CULTURE_PANTRY,t)!==culturePantryPage)continue;const a=makeButton("actionIcon"')
    source = swap(source, 'r.textContent=o.caption,a.append(r),e.append(a)}}let mealMessageTimer',
                  'r.textContent=o.caption,a.append(r),e.append(a)}if(hasCulture){const toggle=makeButton("actionIcon cultureFoodSwitch",culturePantryPage?"Вернуться к обычной еде":"Приготовленные блюда мира",culturePantryPage?"↩":"🍲");toggle.setAttribute("aria-label",culturePantryPage?"Обычная еда":"Приготовленные блюда мира");const label=el("span","pantryLabel");label.textContent=culturePantryPage?"Назад":"Блюда мира";toggle.append(label);bindKitchenTap(toggle,()=>{culturePantryPage=!culturePantryPage;showTray();});e.append(toggle);e.classList.add("cultureFoodTabs");}}let mealMessageTimer')
    source = swap(source, 'function toggleCabinet(){actionState.cabinet=!actionState.cabinet,',
                  'function toggleCabinet(){culturePantryPage=false;actionState.cabinet=!actionState.cabinet,')
    source = swap(source,'function chooseFood(e){if(Object.hasOwn(PANTRY,e)&&',
                  'function chooseFood(e){if(Object.hasOwn(PANTRY,e)&&cultureFoodAvailable(e)&&')
    source = swap(source,'function kitchenPortions(){const e=json("kitchenPortions",[]);return servingPlaces.map((t,o)=>Array.isArray(e)&&Object.hasOwn(PANTRY,e[o])?e[o]:null)}',
                  'function kitchenPortions(){const e=json("kitchenPortions",[]),unlocked=cultureUnlockedFood();return servingPlaces.map((t,o)=>Array.isArray(e)&&Object.hasOwn(PANTRY,e[o])&&cultureFoodAvailable(e[o],unlocked)?e[o]:null)}')
    source = swap(source,'function servePortion(e){const t=kitchenPortions()',
                  'function servePortion(e){if(!Object.hasOwn(PANTRY,e)||!cultureFoodAvailable(e))return;const t=kitchenPortions()')
    style = """<style id="culture-pantry-style">
@media(min-width:626px){#stage[data-room=kitchen] .pantryMenu.cultureFoodTabs{grid-template-columns:repeat(12,minmax(45px,1fr))}}
#stage .pantryMenu .cultureFoodSwitch{background:#fff1d2;color:#8f5880;font-size:19px;line-height:1;border:1px solid #d5b17e}
</style>"""
    source = swap(source, '</head>', style+'</head>')
    return source

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('site', type=Path)
    args = parser.parse_args()
    file = args.site/'game.html'
    source = file.read_text(encoding='utf-8')
    result = patch(source)
    if result != source:
        file.write_text(result,encoding='utf-8')
    print(f'{file}: culture food bridge {"installed" if result != source else "already installed"}')
if __name__ == '__main__':
    main()
