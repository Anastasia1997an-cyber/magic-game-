#!/usr/bin/env python3
"""Add a texture-preserving floor finish chooser to the existing game."""
import sys,json
from pathlib import Path
TARGET=Path(sys.argv[1])
s=TARGET.read_text()
assert 'royalFloorTintV1' not in s
# Polygons follow visible wall/floor boundary. Separate protected subpaths cover baked rugs and furnishings.
masks={
'home':{
'rose':'M0 184L27 180 47 181 72 178 107 178 137 177 170 178 200 177 228 177 263 178 292 178 329 179 362 182 400 184',
'celestial':'M0 180L36 177 72 174 106 174 134 176 172 174 217 174 254 176 293 174 332 175 365 178 400 181',
'floral':'M0 181L25 178 76 176 122 176 155 174 195 174 240 175 278 176 314 176 359 179 400 181'},
'living':{
'rose':'M0 189L31 185 72 184 97 182 124 185 159 181 193 181 224 182 254 185 286 182 324 185 363 185 400 189',
'celestial':'M0 188L22 183 49 181 86 177 122 184 153 177 199 176 234 179 267 183 301 177 343 181 374 184 400 188',
'floral':'M0 190L32 186 64 183 99 183 137 184 174 182 220 182 260 184 295 183 330 185 366 186 400 190'},
'kitchen':{
'rose':'M0 190L28 188 63 187 101 185 150 185 187 184 222 184 263 185 302 187 343 187 375 189 400 191',
'celestial':'M0 206L26 204 65 201 104 202 139 198 180 198 222 198 265 200 307 199 352 203 379 204 400 207',
'floral':'M0 195L32 193 70 191 109 191 151 190 190 190 228 190 270 192 306 191 354 192 400 196'},
'bathroom':{
'rose':'M0 185L31 181 69 180 104 178 145 179 181 178 221 178 260 179 298 181 345 180 375 183 400 185',
'celestial':'M0 185L33 182 65 180 105 177 146 179 187 177 223 178 263 180 308 178 349 180 375 182 400 184',
'floral':'M0 184L36 180 69 180 107 178 149 176 184 177 220 177 264 178 305 180 348 180 379 182 400 184'},
'bedroom':{
'rose':'M0 194L18 186 43 184 87 181 123 180 154 182 197 180 234 182 278 180 314 182 357 185 382 187 400 194',
'celestial':'M0 190L24 184 58 183 93 178 136 177 169 178 200 177 240 178 274 177 315 181 351 183 377 185 400 190',
'floral':'M0 189L25 185 59 181 97 178 139 177 179 177 219 177 259 177 302 179 341 181 375 184 400 189'},
'pillows':{
'rose':'M0 202L17 200 22 185 52 183 87 179 121 177 158 178 195 176 235 177 274 178 315 181 351 185 378 185 385 200 400 202',
'celestial':'M0 195L20 191 39 186 79 183 116 183 158 182 200 182 240 182 285 183 327 185 359 186 381 191 400 195',
'floral':'M0 189L22 184 51 181 92 176 130 175 169 173 209 174 250 174 289 175 329 178 370 183 400 189'},
'wardrobe':{
'rose':'M0 180L5 180Q8 186 14 188L22 190Q30 186 39 186L74 184 90 183Q98 188 104 188L108 177 133 175 155 174 246 174 291 177Q296 183 302 187L310 189 319 187 347 188 372 189 388 184 396 181 400 182',
'celestial':'M0 180L12 179 16 183 22 183 35 180 90 180 105 182 117 181 122 173 148 169 251 169 287 173 294 181 300 183 310 184 323 183 346 184 368 182 386 184 400 188',
'floral':'M0 186L10 188 20 191 33 187 91 186 109 188 123 188 127 177 148 173 251 173 286 177 294 186 307 189 316 186 334 190 354 187 378 188 391 184 400 189'},
'nursery':{
'rose':'M0 218Q22 219 41 211T77 198L103 183 105 176 148 173 199 175 244 174 276 176 280 186Q288 192 299 184L318 183Q337 190 350 188Q364 200 383 205L400 205L400 235Q379 238 367 243Q352 251 337 269L332 300 56 300Q55 272 43 257Q27 246 0 238',
'celestial':'M0 189L9 190Q13 198 30 199L76 199Q95 195 102 184L106 176 152 175 201 175 245 176 279 175Q282 181 288 181L327 184 365 184 391 185 400 189',
'floral':'M0 200L11 199Q19 204 37 199L74 198Q87 196 94 182L96 177 144 177 193 177 241 178 293 178Q299 186 308 187L361 188 385 188 400 193L400 230Q387 236 379 245Q367 256 361 278L359 300 42 300Q43 266 35 251Q24 239 0 230'}}
# All top outlines close along foreground, except nursery where side foreground occlusions are traced.
holes={
('wardrobe','rose'):'M132 186C132 177 162 169 200 169S269 177 269 186 237 202 200 202 132 195 132 186Z',
('wardrobe','celestial'):'M130 182C130 173 161 166 201 166S272 173 272 182 239 196 201 196 130 191 130 182Z',
('wardrobe','floral'):'M132 185C131 178 144 169 169 168S218 164 242 171 270 178 270 188 254 198 228 202 170 199 149 199 132 193 132 185Z',
('nursery','rose'):'M38 233C38 205 112 186 198 186S353 205 353 233 288 280 199 280 38 260 38 233Z',
('nursery','celestial'):'M32 234C32 207 104 190 200 190S367 207 367 234 294 279 200 279 32 261 32 234Z',
('nursery','floral'):'M35 236C35 209 105 189 200 189S368 208 368 236 296 283 200 283 35 262 35 236Z'}
for r,themes in masks.items():
 for t,path in list(themes.items()):
  closed=path+('Z' if r=='nursery' and t in ('rose','floral') else 'L400 300H0Z')
  # Ensure hole edges never intersect floor boundary; if they do, SVG evenodd can add unwanted wall regions.
  # Clip the whole path using per-floor clipPath, and render excluded shape inside it as an evenodd subtraction.
  themes[t]=[closed,holes.get((r,t),'')]
# Older Ella's painted alcove replaces the cradle on the left; retain the rug and all other exclusions.
masks['nurseryOlder']={}
for t, (outline,hole) in masks['nursery'].items():
 prefix={
 'rose':'M0 224Q19 221 34 214Q48 207 55 194L59 179 78 175 103 176',
 'celestial':'M0 184L23 180 38 176 74 174 104 176',
 'floral':'M0 191L26 188 52 185 78 183 96 177'
 }[t]
 suffix={'rose':' 105 176 148','celestial':' 152 175','floral':' 144 177'}[t]
 masks['nurseryOlder'][t]=[prefix+outline[outline.index(suffix):],hole]

code=r'''
const ROYAL_FLOOR_MASKS=Object.freeze(__MASKS__);
const ROYAL_FLOOR_COLORS=Object.freeze({cream:{name:'Тёплый крем',color:'#e4c9a5'},quartz:{name:'Розовый кварц',color:'#d7a2c2'},moon:{name:'Лунное серебро',color:'#a9b5cb'}});
function ownRoyalFloor(){
 const choice=json('castleFloor.v1','original');
 return Object.prototype.hasOwnProperty.call(ROYAL_FLOOR_COLORS,choice)?choice:'original';
}
function refreshRoyalFloorTint(theme=displayCastleTheme()){
 const art=stage?.querySelector('.art');if(!art)return;
 const existing=art.querySelector('.royalFloorTint');
 const choice=ownRoyalFloor(),roomKey=stage.dataset.room==='nursery'&&art.querySelector('.ellaOlderAlcove')?'nurseryOlder':stage.dataset.room,mask=ROYAL_FLOOR_MASKS[roomKey]?.[theme];
 if(!mask||choice==='original'||art.querySelector('img.custom')){existing?.remove();return;}
 const signature=roomKey+':'+theme+':'+choice;
 if(existing?.dataset.signature===signature)return;
 existing?.remove();
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('class','royalFloorTint');svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 400 300');svg.setAttribute('preserveAspectRatio','none');svg.dataset.signature=signature;
 const defs=document.createElementNS(ns,'defs'),clip=document.createElementNS(ns,'clipPath'),path=document.createElementNS(ns,'path');
 clip.setAttribute('id','royalFloorBounds');path.setAttribute('d',mask[0]);clip.append(path);defs.append(clip);svg.append(defs);
 const paint=document.createElementNS(ns,'path');
 paint.setAttribute('d','M0 0H400V300H0Z'+mask[1]);paint.setAttribute('fill-rule','evenodd');paint.setAttribute('clip-path','url(#royalFloorBounds)');paint.setAttribute('fill',ROYAL_FLOOR_COLORS[choice].color);svg.append(paint);art.append(svg);
}
window.CastleFloorRefresh=refreshRoyalFloorTint;
function castleFloorChooser(){
 const title=el('h3','castleThemeHeading');title.textContent='Цвет пола';
 const hint=el('p','castleThemeHint');hint.textContent='Один оттенок для всех комнат. Двор останется прежним.';
 const group=el('div','royalFloorChoices');group.setAttribute('role','group');group.setAttribute('aria-label','Цвет пола всех комнат');
 const reset=el('button','royalFloorReset');reset.type='button';reset.textContent='Вернуть исходный пол';
 function choose(id){
  putJSON('castleFloor.v1',id);refreshRoyalFloorTint();update();
 }
 function update(){
  group.querySelectorAll('button[data-floor]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.floor===ownRoyalFloor())));
  reset.disabled=ownRoyalFloor()==='original';
 }
 for(const [id,finish] of Object.entries(ROYAL_FLOOR_COLORS)){
  const b=el('button','royalFloorChoice');b.type='button';b.dataset.floor=id;
  const swatch=el('span','royalFloorSwatch');swatch.style.setProperty('--floor-swatch',finish.color);swatch.setAttribute('aria-hidden','true');
  const label=el('span');label.textContent=finish.name;b.append(swatch,label);b.onclick=()=>choose(id);group.append(b);
 }
 reset.onclick=()=>choose('original');update();panel.append(title,hint,group,reset);
}
'''.replace('__MASKS__',json.dumps(masks,ensure_ascii=False,separators=(',',':')))
assert s.count('function applyCastleTheme(){')==1
s=s.replace('function applyCastleTheme(){',code+'\nfunction applyCastleTheme(){',1)
# Refresh after background and wardrobe mirror selection.  Existing SVG stays in place if already current.
assert s.count(' refreshRoyalWardMirror(theme);\n if(refreshGeneratedScenery(art,theme))')==1
s=s.replace(' refreshRoyalWardMirror(theme);\n if(refreshGeneratedScenery(art,theme))',' refreshRoyalWardMirror(theme);\n refreshRoyalFloorTint(theme);\n if(refreshGeneratedScenery(art,theme))',1)
assert s.count(' panel.append(title,hint,group);\n}\n\nfunction paint(){')==1
s=s.replace(' panel.append(title,hint,group);\n}\n\nfunction paint(){',' panel.append(title,hint,group);\n castleFloorChooser();\n}\n\nfunction paint(){',1)
age_anchor="  sizeEllaDreamBed(age);\n }\n}\naddEventListener('resize',()=>{if(room?.id!=='nursery')return;"
assert s.count(age_anchor)==1
s=s.replace(age_anchor, "  sizeEllaDreamBed(age);\n }\n window.CastleFloorRefresh?.();\n}\naddEventListener('resize',()=>{if(room?.id!=='nursery')return;",1)
css='''
<style id="royalFloorTintV1">
#stage>.art>.royalFloorTint{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;display:block!important;pointer-events:none!important;user-select:none!important;mix-blend-mode:color;opacity:.94;z-index:4;overflow:hidden}
.royalFloorChoices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:9px 0}
.royalFloorChoice{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:80px;padding:8px 4px;box-sizing:border-box;font:inherit;font-size:12px;color:#60486a;text-align:center;border:1.5px solid #e6d3e2;border-radius:13px;background:#fff9fc;touch-action:manipulation}
.royalFloorChoice[aria-pressed="true"]{border:2px solid #9f75bb;background:#f6edff;box-shadow:0 0 0 2px #e6d9fc}
.royalFloorSwatch{display:block;width:min(64px,95%);height:30px;border-radius:7px;background:linear-gradient(145deg,#fff7 0%,transparent 42%,#65507833 45%,transparent 51%,#fff5 76%),var(--floor-swatch);border:1px solid #b8a2b9}
.royalFloorReset{font:inherit;font-size:11px;color:#775c91;background:none;border:0;text-decoration:underline;padding:4px 6px;touch-action:manipulation}
.royalFloorReset:disabled{opacity:.5;text-decoration:none}
</style>
'''
assert '</head>' in s
s=s.replace('</head>',css+'</head>',1)
TARGET.write_text(s)
Path(__file__).with_name('masks.json').write_text(json.dumps(masks))
print('Floor theme patched:',TARGET)
