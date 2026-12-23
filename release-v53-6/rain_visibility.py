"""Make the fairy-tale outdoor rain clear without covering buttons or flashing."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
repl("opacity:storm?(night?.40:.51):.34","opacity:storm?(night?.54:.64):(night?.36:.48)")
repl("opacity:storm?.88:.67","opacity:storm?.93:.79")
repl("for(let i=0;i<30;i++){const x=w*((i*137%997)/997)","for(let i=0;i<44;i++){const x=w*((i*137%997)/997)")
repl("stroke-width':1.3,opacity:night?.6:.44","stroke-width':1.5,opacity:night?.67:.57")
a=s.index('function castleWeatherYardRain(art,kind){');b=s.index('function syncCastleWeather(){',a)
s=s[:a]+r"""function castleWeatherYardRain(art,kind){
 const storm=kind==='storm',svg=weatherSvg('svg',{class:'weatherYardRain','aria-hidden':'true',viewBox:'0 0 800 600',preserveAspectRatio:'none','pointer-events':'none'});
 // Three low-cost SVG paths: distant, medium and near drops of varied length.
 // Colors retain contrast against both the light palace and the lawn.
 for(let group=0;group<3;group++){
  const lines=[],count=storm?[35,39,32][group]:[31,30,22][group];
  for(let i=0;i<count;i++){
   const x=(i*173+group*73)%831-15,y=(i*103+group*151)%670-35;
   const length=(storm?18:13)+group*6+(i%4)*1.5;
   lines.push(`M ${x} ${y} l ${-length*.29} ${length}`);
  }
  svg.append(weatherSvg('path',{class:'weatherRainLine weatherRainLine'+group,d:lines.join(' '),fill:'none',stroke:group===0?'#89b2d1':group===1?'#e4f5ff':'#f9ffff','stroke-width':group===0?.85:group===1?1.35:1.75,'stroke-linecap':'round',opacity:storm?.72:.62}));
 }
 // Small transparent wet ripples on the grass, behind the actual pets.
 const rings=weatherSvg('g',{class:'weatherWetRipples',opacity:'.36'});
 for(let i=0;i<8;i++){const x=60+(i*137)%680,y=397+(i*61)%156;rings.append(weatherSvg('ellipse',{cx:x,cy:y,rx:9+i%3*3,ry:2.5+i%2,fill:'none',stroke:'#c7e5ff','stroke-width':1.1}));}
 svg.append(rings);art.append(svg);
}
"""+s[b:]
repl(".weatherYardRain .weatherRainLine{animation:castleWeatherFall 1.7s linear infinite}",".weatherYardRain .weatherRainLine{animation:castleWeatherFall 1.36s linear infinite}")
repl(".weatherYardRain .weatherRainLine1{animation-duration:2.1s;animation-delay:-.8s}",".weatherYardRain .weatherRainLine1{animation-duration:1.12s;animation-delay:-.65s}.weatherYardRain .weatherRainLine2{animation-duration:.92s;animation-delay:-.35s}.weatherWetRipples{animation:castleWeatherRipples 2.4s ease-in-out infinite alternate}")
repl("@keyframes castleWeatherFall{from{transform:translate(4px,-26px);opacity:.02}15%,85%{opacity:.42}to{transform:translate(-5px,32px);opacity:.02}}","@keyframes castleWeatherFall{from{transform:translate(8px,-37px);opacity:.3}20%,80%{opacity:.72}to{transform:translate(-12px,40px);opacity:.3}}@keyframes castleWeatherRipples{0%,100%{opacity:.22}50%{opacity:.5}}")
repl(".weatherCloudVeil,.weatherWindowRain,.weatherYardRain .weatherRainLine{animation:none!important}",".weatherCloudVeil,.weatherWindowRain,.weatherYardRain .weatherRainLine,.weatherWetRipples{animation:none!important}")
p.write_text(s)
