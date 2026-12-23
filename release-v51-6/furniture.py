#!/usr/bin/env python3
"""Independent, persistent furniture designs; preserve all game geometry and actions."""
import pathlib,sys
p=pathlib.Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b)
js=r"""
const furnitureVariantsCatalog=[
 ['slide','Горка','Лунная горка','Цветочная горка'],
 ['swing','Качели','Лунные качели','Цветочные качели'],
 ['sofa','Диван','Диван-ракушка','Садовый диван'],
 ['chair','Стулья','Стул со звёздами','Стул-цветок'],
 ['petbed','Лежанки','Звёздное гнёздышко','Мягкая лилия'],
 ['teapot','Чайный сервиз','Лунный сервиз','Цветочный сервиз'],
 ['table','Стол','Звёздный стол','Садовый стол'],
 ['dreamBed','Кровать','Лунный балдахин','Балдахин с цветами'],
 ['pillow','Подушки','Звезда','Цветочек'],
 ['lamp','Светильник','Месяц','Фонарь-цветок'],
 ['rug','Ковёр','Звёздный овал','Цветочная поляна'],
 ['chest','Сундук','Лунная шкатулка','Цветочный сундучок'],
 ['bath','Ванна','Ванна-ракушка','Ванна с цветами'],
 ['mirror','Зеркало','Звёздное зеркало','Зеркало-лилия']
];
function normalizeFurnitureChoices(raw){
 const out={};for(const [id] of furnitureVariantsCatalog){let n=raw?.[id];out[id]=Number.isInteger(n)&&n>=0&&n<=2?n:0;}return out;
}
function ownFurnitureChoices(){return normalizeFurnitureChoices(json('furnitureDesigns.v1',{}))}
function effectiveFurnitureChoices(){
 try{if(visit?.self?.role==='guest'&&['approved','restoring'].includes(visit.self.status))return normalizeFurnitureChoices(visit.castleFurniture);}catch{}
 return ownFurnitureChoices();
}
function furnitureGroup(k){return k==='swingFrame'||k==='swingRopes'?'swing':k==='cloudNest'||/^storybed\d$/.test(k)?'petbed':k}
function furnitureAssetKey(url){
 for(const [k,v] of Object.entries(BUILTIN.paint?.props||{}))if(v?.url===url&&furnitureVariantsCatalog.some(([id])=>id===furnitureGroup(k)))return k;
 for(let i=0;i<3;i++)if(BUILTIN.paint?.story?.['bed'+i]?.url===url)return 'storybed'+i;
 return null;
}
const furnitureSvgCache=new Map;
function furnitureSvg(key,v){
 const cacheKey=key+':'+v;if(furnitureSvgCache.has(cacheKey))return furnitureSvgCache.get(cacheKey);
 const ice=v===1,c=ice?'#9fa9ed':'#83c6a9',p=ice?'#d9e8ff':'#e2f5c2',d=ice?'#667bbf':'#599678',g=ice?'#f8e6ab':'#eabd76',hi='#fff9ed',accent=ice?'#deb4eb':'#efb4cc';
 const path=(d,f='none',s='',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const ell=(x,y,rx,ry,f,st='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
 const rect=(x,y,w,h,r,f,st='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
 const star=(x,y,r=8)=>path('M'+x+' '+(y-r)+'Q'+(x+2)+' '+(y-2)+' '+(x+r)+' '+y+'Q'+(x+2)+' '+(y+2)+' '+x+' '+(y+r)+'Q'+(x-2)+' '+(y+2)+' '+(x-r)+' '+y+'Q'+(x-2)+' '+(y-2)+' '+x+' '+(y-r)+'Z','url(#gold)',hi,1.3);
 const bloom=(x,y,r=6)=>[0,72,144,216,288].map(a=>ell(x+Math.cos(a*Math.PI/180)*r*.9,y+Math.sin(a*Math.PI/180)*r*.9,r*.72,r*.72,accent,hi)).join('')+ell(x,y,r*.54,r*.52,'url(#gold)');
 const motif=(x,y,r=7)=>ice?star(x,y,r):bloom(x,y,r);
 const motifs=(pts)=>pts.map(([x,y,r])=>motif(x,y,r)).join('');
 const leg=(x,y,yy)=>path('M'+x+' '+y+'L'+(x-5)+' '+yy,'none','url(#gold)',8)+ell(x-5,yy,5,3,g);
 const shade=(x=100,y=190,a=80,b=7)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="#614a72" fill-opacity=".16"/>';
 let a='',group=furnitureGroup(key);
 if(key==='swingFrame'){
 a=shade()+path(ice?'M17 190Q11 36 94 12Q161 12 183 190':'M18 190Q9 64 37 31Q59 7 100 29Q139 7 164 30Q191 62 183 190','none',d,15)+path(ice?'M17 190Q11 36 94 12Q161 12 183 190':'M18 190Q9 64 37 31Q59 7 100 29Q139 7 164 30Q191 62 183 190','none','url(#trim)',9)+path('M34 47Q99 45 166 47','none','url(#gold)',8)+motifs([[29,75,10],[171,75,10],[98,22,10],[22,166,7],[177,166,7]]);
 }else if(key==='swingRopes'){
 a=path('M84 47L67 158M112 47L135 158','none',d,3)+path('M84 47L67 158M112 47L135 158','none',hi,1)+path(ice?'M62 149Q100 163 139 149L136 170Q100 181 64 170Z':'M64 150Q100 142 136 150Q155 164 135 171H66Q45 164 64 150Z','url(#main)','url(#gold)',3)+motifs([[100,165,5]]);
 }else if(group==='slide'){
 // Ramp endpoints remain x=.76,y=.29 and x=.22,y=.89, aligned to the unchanged ride trajectory.
 a=shade()+path('M140 47L153 47 188 188 166 188Z','url(#trim)',d,3)+[78,99,120,141,162,183].map(y=>path('M'+(139+(y-47)*.22)+' '+y+'L'+(158+(y-47)*.22)+' '+y,'none','url(#gold)',5)).join('')+
 path(ice?'M132 13Q154 1 173 24L168 60 136 61Z':'M128 37Q120 9 145 18Q155 2 170 20Q193 20 173 51L169 61H132Z','url(#main)','url(#gold)',3)+motif(153,28,12)+path('M147 55C124 80 96 114 44 175Q35 187 9 183L10 196Q39 202 55 189C106 139 138 89 163 58Z','url(#main)',d,3)+path('M151 61C120 92 97 128 44 180','none',p,13)+path('M144 56C120 80 91 118 39 176M164 58C135 95 108 140 54 189','none','url(#gold)',5)+motifs([[69,155,6],[103,116,6],[131,81,6]]);
 }else if(group==='sofa'){
 a=shade()+leg(37,165,192)+leg(169,165,192)+path(ice?'M22 124V69Q32 37 53 50Q74 2 100 29Q127 2 147 50Q168 37 178 69V124Z':'M22 124V63Q26 45 46 56Q48 23 73 43Q100 14 127 43Q152 23 154 56Q174 45 178 63V124Z','url(#main)','url(#gold)',4)+path('M48 75Q78 50 99 68Q124 50 151 75M100 67V122','none',hi,2)+rect(29,117,142,54,22,'url(#pale)',d)+ell(26,124,20,29,'url(#main)','url(#gold)')+ell(174,124,20,29,'url(#main)','url(#gold)')+path('M30 158Q102 177 170 158L166 175Q100 190 34 175Z','url(#main)','url(#gold)',3)+motifs([[60,90,8],[100,91,9],[140,90,8],[100,171,5]]);
 }else if(group==='chair'){
 a=shade(100,190,66,5)+leg(53,155,193)+leg(149,155,193)+path(ice?'M49 139V63L30 21 75 29 100 6 125 29 170 21 151 63V139Z':'M49 139V63Q19 27 52 21Q73 0 100 30Q127 0 148 21Q181 27 151 63V139Z','url(#main)','url(#gold)',4)+path('M64 124V67Q100 35 136 67V124Z','url(#pale)',d,2)+rect(40,128,120,29,13,'url(#pale)','url(#gold)')+path('M40 143Q100 159 160 143L157 159Q100 173 43 159Z','url(#main)','url(#gold)',3)+motifs([[100,64,13],[100,151,5]]);
 }else if(group==='petbed'){
 a=shade(100,185,85,7)+path(ice?'M12 149Q6 87 36 80L55 52 76 72 102 29 129 72 153 52 167 78Q195 91 188 149Z':'M12 149Q0 91 31 89Q16 49 55 67Q59 25 86 55Q103 20 121 55Q151 27 157 67Q185 47 181 95L188 149Z','url(#main)','url(#gold)',4)+ell(100,141,73,32,'url(#pale)',d)+path('M15 139Q40 154 100 159Q158 154 185 139L181 163Q158 182 100 183Q41 182 19 163Z','url(#main)','url(#gold)',3)+motifs([[100,77,11],[100,167,7]]);
 }else if(group==='teapot'){
 // A complete miniature service: matching teapot, cup and saucer.
 a=shade(100,181,86,7)+path('M67 83Q17 58 16 104Q16 141 61 131','none','url(#gold)',12)+path('M131 92Q167 86 184 55Q190 94 142 127Z','url(#main)',d,3)+path(ice?'M53 73Q101 44 139 73Q158 95 143 135Q102 163 60 136Q43 102 53 73Z':'M46 81Q49 59 76 59Q100 42 121 61Q151 59 155 85Q169 123 135 145Q100 163 64 145Q32 123 46 81Z','url(#pale)','url(#gold)',3)+ell(100,62,47,10,'url(#main)',d)+motif(100,47,10)+motif(100,105,14)+ell(153,178,35,7,'url(#pale)','url(#gold)')+path('M174 143Q197 135 193 156Q189 168 174 163','none','url(#gold)',5)+path('M124 140H178L172 169Q150 185 130 169Z','url(#main)','url(#gold)',3)+motif(151,158,5);
 }else if(group==='table'){
 a=shade()+leg(38,84,190)+leg(170,84,190)+path('M55 92Q65 156 94 174H106Q135 156 145 92Z','url(#main)','url(#gold)',3)+path(ice?'M4 62Q100 23 196 62L184 88Q100 120 16 88Z':'M5 69Q5 41 36 44Q53 20 78 31Q100 12 122 31Q147 20 164 44Q195 41 195 69Q179 104 100 99Q21 104 5 69Z','url(#pale)','url(#gold)',4)+path('M15 75Q100 119 185 75','none',d,4)+motifs([[100,63,12],[50,70,6],[150,70,6]]);
 }else if(group==='dreamBed'){
 a=shade()+path('M24 173V35M176 173V35','none','url(#gold)',8)+path(ice?'M18 38Q100 -13 182 38L164 58Q100 32 36 58Z':'M18 38Q51 -2 100 19Q149 -2 182 38L164 58Q100 31 36 58Z','url(#main)','url(#gold)',3)+path('M28 42Q28 105 13 147L46 153Q60 102 50 45Z M172 42Q172 105 187 147L154 153Q140 102 150 45Z','url(#pale)',d,2)+path('M33 140Q100 94 167 140V166H33Z','url(#main)','url(#gold)',3)+rect(25,145,150,30,15,'url(#pale)','url(#gold)')+path('M20 169Q80 175 100 177Q120 175 180 169V181Q100 199 20 181Z','url(#main)','url(#gold)',3)+motifs([[100,25,11],[42,60,7],[158,60,7],[100,185,6]]);
 }else if(group==='pillow'||group==='rug'){
 let outline=ice?(group==='pillow'?'M100 9Q116 52 157 36Q152 73 192 100Q151 116 156 158Q115 148 100 191Q85 148 44 158Q49 116 8 100Q48 73 43 36Q84 52 100 9Z':'M7 100Q7 14 100 14Q193 14 193 100Q193 186 100 186Q7 186 7 100Z'):'M100 14Q121 14 132 46Q177 23 173 77Q205 100 173 123Q177 177 132 154Q121 186 100 186Q79 186 68 154Q23 177 27 123Q-5 100 27 77Q23 23 68 46Q79 14 100 14Z';
 a=path(outline,'url(#main)','url(#gold)',4)+ell(100,100,54,53,'url(#pale)',d)+motifs([[100,100,22],[69,69,6],[131,69,6],[69,131,6],[131,131,6]]);
 }else if(group==='lamp'){
 a=shade(100,191,55,5)+ell(100,185,43,9,'url(#gold)',d)+path('M100 178V79','none','url(#gold)',12)+(ice?path('M135 18Q40 8 40 77Q40 132 112 112Q68 82 90 43Q106 24 135 18Z','url(#pale)','url(#gold)',4)+star(143,66,16):path('M100 15Q133 5 143 41Q184 46 160 89Q173 120 100 134Q27 120 40 89Q16 46 57 41Q67 5 100 15Z','url(#pale)','url(#gold)',4)+bloom(100,65,21))+motifs([[100,151,6]]);
 }else if(group==='chest'){
 a=shade()+rect(12,82,176,100,22,'url(#main)','url(#gold)')+path(ice?'M12 91Q15 19 100 19Q185 19 188 91Z':'M12 91Q6 45 42 41Q100 3 158 41Q194 45 188 91Z','url(#pale)','url(#gold)',4)+path('M12 92H188M36 96V170M164 96V170','none','url(#gold)',7)+rect(82,90,36,33,8,'url(#gold)',d)+motif(100,70,13)+motifs([[55,136,9],[145,136,9]]);
 }else if(group==='bath'){
 a=shade()+leg(49,153,191)+leg(151,153,191)+path(ice?'M6 80Q100 27 194 80L184 130Q157 183 100 180Q43 183 16 130Z':'M6 80Q25 37 55 55Q76 18 100 46Q124 18 145 55Q175 37 194 80L184 130Q157 183 100 180Q43 183 16 130Z','url(#main)','url(#gold)',4)+ell(100,86,92,34,'url(#pale)','url(#gold)')+ell(100,86,77,25,'#b3dff1',d)+path('M13 90Q100 127 187 90L177 144Q100 192 23 144Z','url(#main)','url(#gold)',4)+motif(100,143,13);
 }else if(group==='mirror'){
 a=path(ice?'M100 5 128 29 156 14 164 51 190 66 172 110 182 157 139 160 100 195 61 160 18 157 28 110 10 66 36 51 44 14 72 29Z':'M100 8Q131 0 137 30Q176 9 170 50Q202 70 178 101Q202 132 170 152Q176 193 137 173Q131 200 100 192Q69 200 63 173Q24 193 30 152Q-2 132 22 101Q-2 70 30 50Q24 9 63 30Q69 0 100 8Z','url(#main)','url(#gold)',4)+ell(100,100,66,77,'url(#glass)','url(#gold)')+path('M58 67Q78 37 118 39M58 72L50 91','none','#fff9',4)+motifs([[100,17,7],[100,183,7]]);
 }
 const defs='<defs><linearGradient id="main" x1="0" x2="1" y1="0" y2="1"><stop stop-color="'+p+'"/><stop offset=".48" stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><linearGradient id="pale" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="'+hi+'"/><stop offset="1" stop-color="'+p+'"/></linearGradient><linearGradient id="gold" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff5c9"/><stop offset=".45" stop-color="'+g+'"/><stop offset=".8" stop-color="#b7894f"/><stop offset="1" stop-color="#ffe2a5"/></linearGradient><linearGradient id="trim"><stop stop-color="'+d+'"/><stop offset=".5" stop-color="'+p+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#e7fff8"/><stop offset=".6" stop-color="#b8d5f1"/><stop offset="1" stop-color="#ddf3e8"/></linearGradient></defs>';
 const asset=BUILTIN.paint?.props[key]||(/^storybed\d$/.test(key)?BUILTIN.paint?.story?.['bed'+key.slice(-1)]:null);const w=asset?.w||200,h=asset?.h||200;
 let u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 200 200" preserveAspectRatio="none">'+defs+a+'</svg>');
 furnitureSvgCache.set(cacheKey,u);return u;
}
function furnitureVariantImage(img,key,url,selected=null){
 const n=selected==null?effectiveFurnitureChoices()[furnitureGroup(key)]:selected;
 if(n){const src=furnitureSvg(key,n);if(img.getAttribute('src')!==src)img.src=src;img.dataset.furnitureVariant=String(n);img.classList.add('furnitureVariantApplied');}
 else{if(img.getAttribute('src')!==url)img.src=url;delete img.dataset.furnitureVariant;img.classList.remove('furnitureVariantApplied');}
}
function refreshFurnitureVariants(){
 if(typeof stage==='undefined')return;
 for(const d of stage.querySelectorAll('.furnitureDish'))d.dataset.dishVariant=String(effectiveFurnitureChoices().teapot||0);
 for(const n of stage.querySelectorAll('img[data-furniture-source]')){
  furnitureVariantImage(n,n.dataset.furnitureKey,n.dataset.furnitureSource);
  const e=n.closest('.entity');if(e){if(n.dataset.furnitureVariant)e.dataset.furnitureVariant=n.dataset.furnitureVariant;else delete e.dataset.furnitureVariant;}
 }
}
function furnitureDesignChooser(){
 try{if(visit?.self?.role==='guest')return;}catch{}
 const root=el('section','furnitureDesignChooser');root.setAttribute('aria-label','Выбор оформления мебели');
 const title=el('h3');title.textContent='Дизайн мебели';root.append(title);
 const intro=el('p');intro.textContent='У каждого предмета — три разных вида. Выбирай независимо от оформления замка.';root.append(intro);
 for(const [id,label,moon,flower] of furnitureVariantsCatalog){
  const key=id==='swing'?'swingFrame':id,base=BUILTIN.paint?.props[key];if(!base?.url)continue;
  const row=el('section','furnitureDesignRow'),head=el('h4'),grid=el('div','furnitureDesignGrid');head.textContent=label;row.append(head,grid);
  ['Классика',moon,flower].forEach((name,n)=>{
   const btn=el('button','furnitureDesignChoice'),pic=el('div','furnitureDesignPreview'),image=el('img'),txt=el('span');
   btn.type='button';btn.setAttribute('aria-label',label+': '+name);btn.setAttribute('aria-pressed',String(ownFurnitureChoices()[id]===n));
   image.alt='';image.src=n?furnitureSvg(key,n):base.url;pic.append(image);
   if(id==='swing'){
    const ropes=el('img');ropes.alt='';ropes.src=n?furnitureSvg('swingRopes',n):BUILTIN.paint.props.swingRopes.url;pic.append(ropes);
   }
   txt.textContent=n===0?'Классика':n===1?'Лунный':'Цветочный';btn.append(pic,txt);
   btn.onclick=()=>{const v=ownFurnitureChoices();v[id]=n;putJSON('furnitureDesigns.v1',v);for(const [i,b] of [...grid.children].entries())b.setAttribute('aria-pressed',String(i===n));refreshFurnitureVariants();tone('tap');};
   grid.append(btn);
  });root.append(row);
 }
 panel.append(root);
}
"""
repl('function paintedImage(e,t){const o=directImg(e);return o.className=t||"",o.decoding="async",o}',js+'\nfunction paintedImage(e,t){const o=directImg(e);o.className=t||"";o.decoding="async";const k=furnitureAssetKey(e);if(k){o.dataset.furnitureSource=e;o.dataset.furnitureKey=k;furnitureVariantImage(o,k,e);}return o}')
# Food artwork remains recognizable, while the display dish gets matching service shapes.
repl('function pantryArt(e){const t=BUILTIN.paint?.pantry?.[e];return t?.url?`<img class="foodIllustration" src="${t.url}" alt="" draggable="false">`', 'function pantryArt(e){const t=BUILTIN.paint?.pantry?.[e];return t?.url?`<span class="furnitureDish" data-dish-variant="${effectiveFurnitureChoices().teapot||0}" data-dish-type="${["water","juice"].includes(e)?"cup":"plate"}"><img class="foodIllustration" src="${t.url}" alt="" draggable="false"></span>`')
repl('stage.append(l),artElements.set(t,l),l}', 'stage.append(l),artElements.set(t,l),c.querySelector("[data-furniture-variant]")&&(l.dataset.furnitureVariant=c.querySelector("[data-furniture-variant]").dataset.furnitureVariant),l}')
# Insert independent catalog UI after the shop header, before previous purchases.
repl('const t=choices(),o="dress"===e?OUTFITS:FURNITURE', 'if("shop"===e)furnitureDesignChooser();const t=choices(),o="dress"===e?OUTFITS:FURNITURE')
# At selection, preserve original dimensions: use exact aspect ratio of original in the SVG width/height.
# SVG source URLs have same natural ratio when generated per asset.
repl("const defs='<defs>","const defs='<defs>") if False else None
css=r"""
<style id="furniture-design-style">
.furnitureDesignChooser{margin:8px 0 14px;padding:8px 10px 12px;border:1px solid #d5b9c9;border-radius:20px;background:#fff8f4;max-width:100%;box-sizing:border-box}
.furnitureDesignChooser h3{margin:4px 0;color:#7a526c;font-size:1.04rem}
.furnitureDesignChooser>p{font-size:.77rem;line-height:1.36;color:#80667b;margin:4px 0 11px}
.furnitureDesignRow{padding:7px 0;border-top:1px solid #ead8e1}
.furnitureDesignRow h4{font-size:.87rem;font-weight:650;margin:3px 4px 6px;color:#764d68}
.furnitureDesignGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.furnitureDesignChoice{min-width:0;display:grid;grid-template-rows:1fr auto;justify-items:center;gap:3px;border:1.5px solid #e6d4dd;background:#fffaf6;border-radius:12px;padding:5px 2px;color:#6b4861;font:inherit;font-size:.69rem;touch-action:manipulation;cursor:pointer}
.furnitureDesignChoice[aria-pressed=true]{border:2px solid #af7298;background:#f5e1ef;box-shadow:0 0 0 2px #f4d0e7 inset}
.furnitureDesignPreview{width:100%;height:clamp(44px,11vw,74px);position:relative}
.furnitureDesignPreview img{position:absolute!important;inset:0;width:100%!important;height:100%!important;object-fit:contain;pointer-events:none}
.furnitureVariantApplied{filter:none!important}
.furnitureDish{position:relative;display:inline-grid;width:100%;height:100%;place-items:center;isolation:isolate}
.furnitureDish[data-dish-variant="0"]{display:contents}
.furnitureDish[data-dish-variant="1"]:before,.furnitureDish[data-dish-variant="2"]:before{content:'';position:absolute;inset:30% 2% 2%;z-index:-1;background:radial-gradient(ellipse,#fff9e8 36%,#b5cbf5 51%,#e0e9fb 66%,#e5bf7c 70%,#fff5ce 75%,transparent 80%);border-radius:50%;filter:drop-shadow(0 2px 2px #76628c32)}
.furnitureDish[data-dish-variant="2"]:before{background:radial-gradient(ellipse,#fff9ec 36%,#9dc8a5 50%,#f7d8e2 65%,#e7bc77 69%,#fff3c8 74%,transparent 80%);clip-path:polygon(5% 30%,21% 15%,31% 17%,50% 7%,68% 17%,80% 15%,95% 30%,91% 47%,100% 62%,90% 86%,67% 91%,50% 99%,33% 91%,10% 86%,0 62%,9% 47%);border-radius:24%}
.furnitureDish[data-dish-variant]:not([data-dish-variant="0"]) img{width:84%!important;height:84%!important;object-fit:contain}
.furnitureDish[data-dish-type="cup"]:before{inset:66% 6% 0}

@media(max-width:420px){.furnitureDesignChooser{padding:8px 6px}.furnitureDesignChoice{font-size:.64rem}.furnitureDesignGrid{gap:4px}}
</style>
"""
repl('</head>',css+'</head>')
p.write_text(s)
