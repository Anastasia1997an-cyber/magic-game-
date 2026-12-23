#!/usr/bin/env python3
"""Independent saved yard weather, precise existing sky masks, responsive accessible controls."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
repl('<button class="icon" id="worldTime" aria-expanded="false" aria-label="Время суток"></button></div>', '<button class="icon" id="worldTime" aria-expanded="false" aria-label="Время суток"></button><button class="icon" type="button" id="worldWeather" aria-haspopup="dialog" aria-expanded="false" aria-label="Погода во дворе" hidden></button></div>')
code=r'''
/* CASTLE_YARD_WEATHER_V53: independent of time, local save, no audio or flashes. */
const castleWeatherChoices=Object.freeze([
 ['clear','Ясно','<path d="M4 13h3M13 3v4M5 5l2 2M21 5l-2 2M17 11a5 5 0 1 0-7 6M22 12h3M6 22a4.5 4.5 0 0 1 4.5-4.5 6 6 0 0 1 11.6.4 4.2 4.2 0 1 1 1.4 8.1H10.5A4.5 4.5 0 0 1 6 22Z"/>'],
 ['rain','Дождик','<path d="M8 19H6a4.5 4.5 0 0 1 1-8.8A7.1 7.1 0 0 1 21 9a5.2 5.2 0 1 1 3.2 10H24"/><path d="m10 22-2 4m9-4-2 4m9-4-2 4"/>'],
 ['storm','Гроза','<path d="M6 17a4.4 4.4 0 0 1 1-8.7A7.2 7.2 0 0 1 22 8a4.6 4.6 0 1 1 2.8 9H22"/><path d="M15 15 11 22h5l-2 7 9-11h-7l2-3"/>'],
 ['rainbow','Радуга','<path stroke="#d984a9" d="M4 23A12 12 0 0 1 28 23"/><path stroke="#e5b66e" d="M7.5 23a8.5 8.5 0 0 1 17 0"/><path stroke="#78b7a3" d="M11 23a5 5 0 0 1 10 0"/><path d="M3 25h5m16 0h5"/>']
]);
function validCastleWeather(value){return castleWeatherChoices.some(x=>x[0]===value)?value:'clear';}
function castleWeatherNow(){return validCastleWeather(json('yardWeather','clear'));}
function castleWeatherActive(){return visiting()?'clear':castleWeatherNow();}
function castleWeatherGlyph(kind){return '<svg viewBox="0 0 32 32" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+castleWeatherChoices.find(x=>x[0]===validCastleWeather(kind))[2]+'</svg>';}
function closeCastleWeather(){
 const box=$('#weatherPopover');if(box)box.remove();
 $('#worldWeather')?.setAttribute('aria-expanded','false');
}
function chooseCastleWeather(kind){
 if(room.id!=='courtyard'||visiting()||!shade.hidden||roomTransition||!castleWeatherChoices.some(x=>x[0]===kind))return false;
 putJSON('yardWeather',kind);closeCastleWeather();refreshGlobalSky();return true;
}
function castleWeatherMenu(){
 if($('#weatherPopover')){closeCastleWeather();return;}
 if(room.id!=='courtyard'||visiting()||!shade.hidden||roomTransition)return;
 closeTimeMenu();
 const button=$('#worldWeather'),box=el('div','weatherPopover');box.id='weatherPopover';box.setAttribute('role','dialog');box.setAttribute('aria-label','Погода во дворе');
 const heading=el('strong');heading.textContent='Погода во дворе';box.append(heading);
 const grid=el('div','weatherGrid');box.append(grid);
 for(const [kind,title] of castleWeatherChoices){const pick=makeButton('weatherPick',title,castleWeatherGlyph(kind),()=>chooseCastleWeather(kind));const name=el('span');name.textContent=title;pick.append(name);pick.setAttribute('aria-pressed',String(castleWeatherNow()===kind));grid.append(pick);}
 document.body.append(box);button.setAttribute('aria-expanded','true');
 const r=button.getBoundingClientRect(),width=Math.min(300,window.innerWidth-20);
 box.style.width=width+'px';box.style.left=Math.max(9,Math.min(r.left,window.innerWidth-width-9))+'px';box.style.top=(r.bottom+7)+'px';
 box.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCastleWeather();button.focus();}});
}
function weatherSvg(name,attrs={}){const n=document.createElementNS('http://www.w3.org/2000/svg',name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;}
function castleWeatherSkyLayer(sky,kind){
 const v=sky.viewBox.baseVal,w=v.width||800,h=v.height||600,night=sky.dataset.skyPhase==='night',yard=room.id==='courtyard';
 // The current sky's mask includes exactly the hand-shaped openings, with existing frame holes.
 const outer=Array.from(sky.children).find(n=>n.localName==='g'&&n.hasAttribute('mask'));
 if(!outer)return;
 const masked=sky.classList.contains('playroomSky')?outer:(Array.from(outer.children).find(n=>n.localName==='g')||outer);
 const layer=weatherSvg('g',{'class':'castleWeatherSky','aria-hidden':'true','pointer-events':'none','data-kind':kind}); 
 if(kind==='rainbow'){
  const colors=['#ed97a8','#efbe83','#f5e29b','#a1d3b6','#96c7e9','#b4a0da'];
  // Use one smooth, translucent arc, clipped behind the towers or window mullions.
  const cx=w*.50,base=h*(yard?.35:.55),rx=w*.40,ry=h*(yard?.28:.36);
  const stripes=weatherSvg('g',{opacity:night?.5:.82});
  for(let i=0;i<colors.length;i++){const a=rx-i*w*.008,b=ry-i*w*.008;stripes.append(weatherSvg('path',{d:`M ${cx-a} ${base} A ${a} ${b} 0 0 1 ${cx+a} ${base}`,fill:'none',stroke:colors[i],'stroke-width':w*.010,'stroke-linecap':'round'}));}
  layer.append(stripes);
 }else{
  const storm=kind==='storm';
  layer.append(weatherSvg('rect',{x:0,y:0,width:w,height:h,fill:storm?(night?'#34334f':'#6e7299'):(night?'#53577c':'#a3b8c9'),opacity:storm?(night?.40:.51):.34}));
  const cloud=sky.querySelector('defs image[id]');
  if(cloud){const mist=weatherSvg('g',{class:'weatherCloudVeil',opacity:storm?.88:.67});
   for(let i=0;i<6;i++)mist.append(weatherSvg('use',{href:'#'+cloud.id,transform:`translate(${w*(-.05+i*.212)} ${h*(yard?.105:.29)+((i*19)%28)}) scale(${w/800*(storm?1.38:1.10)})`}));
   layer.append(mist);
  }
  if(storm){
   const bolt=weatherSvg('g',{class:'weatherDistantBolt',opacity:night?.61:.56});
   const x=w*.18,y=h*(yard?.11:.26);
   bolt.append(weatherSvg('path',{d:`M${x} ${y}l-9 13h8l-5 15 16-20h-8l5-8`,fill:'#f3ebd8',stroke:'#fff8e9','stroke-width':1.1,'stroke-linejoin':'round'}));layer.append(bolt);
  }
  // Tiny streaks within the window apertures, not on the room's furniture.
  if(!yard){const lines=[];for(let i=0;i<30;i++){const x=w*((i*137%997)/997),y=h*((i*79%503)/503);lines.push(`M${x.toFixed(1)} ${y.toFixed(1)}l-4 12`);}
   layer.append(weatherSvg('path',{class:'weatherWindowRain',d:lines.join(' '),fill:'none',stroke:'#e9f4ff','stroke-width':1.3,opacity:night?.6:.44,'stroke-linecap':'round'}));
  }
 }
 // The older playroom glass has a reflection path last, so insert before it.
 if(sky.classList.contains('playroomSky')&&masked===outer&&outer.lastElementChild?.localName==='path')outer.insertBefore(layer,outer.lastElementChild);else masked.append(layer);
}
function castleWeatherYardRain(art,kind){
 const storm=kind==='storm',svg=weatherSvg('svg',{class:'weatherYardRain','aria-hidden':'true',viewBox:'0 0 800 600',preserveAspectRatio:'none','pointer-events':'none'});
 for(let group=0;group<2;group++){
  const lines=[];const count=storm?23:15;
  for(let i=0;i<count;i++){const x=(i*173+group*73)%831-15,y=(i*103+group*151)%670-35;lines.push(`M ${x} ${y} l -5 ${storm?19:14}`);}
  svg.append(weatherSvg('path',{class:'weatherRainLine weatherRainLine'+group,d:lines.join(' '),fill:'none',stroke:group?'#f4fcff':'#c4ddf2','stroke-width':group?1.0:1.4,'stroke-linecap':'round',opacity:storm?.46:.34}));
 }
 art.append(svg);
}
function syncCastleWeather(){
 const kind=castleWeatherActive(),button=$('#worldWeather'),yard=room.id==='courtyard',canPick=yard&&!visiting();
 stage.dataset.weather=kind;
 if(button){button.hidden=!canPick;if(canPick){button.innerHTML=castleWeatherGlyph(kind);const title=castleWeatherChoices.find(x=>x[0]===kind)[1];button.title='Погода: '+title;button.setAttribute('aria-label',button.title);}else closeCastleWeather();}
 const art=stage.querySelector('.art');if(!art)return;
 const sky=art.querySelector('.worldSky'),existing=sky?.querySelector('.castleWeatherSky');
 if(existing&&existing.dataset.kind!==kind)existing.remove();
 if(sky&&kind!=='clear'&&(!existing||existing.dataset.kind!==kind))castleWeatherSkyLayer(sky,kind);
 const rain=art.querySelector('.weatherYardRain'),wet=yard&&(kind==='rain'||kind==='storm');
 if(rain&&(!wet||rain.dataset.kind!==kind))rain.remove();
 if(wet&&(!rain||rain.dataset.kind!==kind)){castleWeatherYardRain(art,kind);art.querySelector('.weatherYardRain').dataset.kind=kind;}
}
'''
repl("function refreshGlobalSky(){",code+"\nfunction refreshGlobalSky(){")
repl('t.setAttribute("aria-pressed",String(t.dataset.phase===e))}function setDay(e)', 't.setAttribute("aria-pressed",String(t.dataset.phase===e));syncCastleWeather()}function setDay(e)')
repl('function globalTimeMenu(){$("#timePopover")?', 'function globalTimeMenu(){closeCastleWeather();$("#timePopover")?')
# Close a weather picker automatically when any ordinary modal opens.
repl('function openPanel(e,t=""){closeTimeMenu(),', 'function openPanel(e,t=""){closeCastleWeather(),closeTimeMenu(),')
repl('function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;', 'function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;closeCastleWeather();')
# Bind after top toolbar exists, in the same game script, without intercepting stage gestures.
repl('function moveSky(e,t=!1){', '''$('#worldWeather')?.addEventListener('click',castleWeatherMenu);
document.addEventListener('pointerdown',e=>{if($('#weatherPopover')&&!e.target.closest?.('#weatherPopover,#worldWeather'))closeCastleWeather();},{passive:true,capture:true});
window.addEventListener('resize',closeCastleWeather);
function moveSky(e,t=!1){''')
css=r'''
#worldWeather{color:#8e668a}
#worldWeather svg{display:block;width:60%;height:60%}
.weatherPopover{position:fixed;z-index:126;background:linear-gradient(145deg,#fffdf5,#f9e8f4);color:#78556d;border:1px solid #d5b3cd;box-shadow:0 6px 24px #87617a38;border-radius:20px;padding:10px;box-sizing:border-box;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.weatherPopover>strong{display:block;font:700 13px/1.3 system-ui;text-align:center;margin:0 0 8px}
.weatherGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.weatherPick{min-height:64px;min-width:0;display:grid;place-items:center;gap:3px;padding:5px 1px;border-radius:13px;border:1px solid #ead2e0;background:#fff9f3;color:#8e6481;font:650 11px/1.2 system-ui;cursor:pointer;touch-action:manipulation}
.weatherPick svg{width:26px;height:26px}
.weatherPick[aria-pressed=true]{background:#e8d8f3;border-color:#ad86bf;color:#714c90}
.weatherPick:focus-visible,#worldWeather:focus-visible{outline:2px solid #b78fbd;outline-offset:2px}
#stage .weatherYardRain{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:3}
#stage .castleWeatherSky,#stage .castleWeatherSky *{pointer-events:none!important}
.weatherCloudVeil{filter:brightness(.69) saturate(.53);animation:castleWeatherDrift 24s ease-in-out infinite alternate}
.weatherWindowRain{animation:castleWeatherWindow 1.8s linear infinite}
.weatherYardRain .weatherRainLine{animation:castleWeatherFall 1.7s linear infinite}
.weatherYardRain .weatherRainLine1{animation-duration:2.1s;animation-delay:-.8s}
#stage[data-weather=storm] .weatherYardRain .weatherRainLine{animation-duration:1.22s}
@keyframes castleWeatherDrift{from{transform:translateX(-11px)}to{transform:translateX(15px)}}
@keyframes castleWeatherWindow{from{transform:translate(3px,-10px)}to{transform:translate(-3px,10px)}}
@keyframes castleWeatherFall{from{transform:translate(4px,-26px);opacity:.02}15%,85%{opacity:.42}to{transform:translate(-5px,32px);opacity:.02}}
@media(prefers-reduced-motion:reduce){.weatherCloudVeil,.weatherWindowRain,.weatherYardRain .weatherRainLine{animation:none!important}}
'''
repl('</head>','<style id="castleWeatherV53">'+css+'</style></head>')
p.write_text(s)
