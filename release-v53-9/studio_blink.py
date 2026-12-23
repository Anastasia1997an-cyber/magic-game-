"""Insert six opt-in-by-default, lightweight independently timed eyelid poses."""
from pathlib import Path
import base64,json,sys
p=Path(sys.argv[1]);s=p.read_text()
assets=Path(__file__).parent/'assets'
names=['cat','rabbit','dog','sheep','unicorn','dragon']
def read(p):
 b=p.read_bytes()
 assert b[:4]==b'RIFF' and b[8:12]==b'WEBP',str(p)
 return 'data:image/webp;base64,'+base64.b64encode(b).decode('ascii')
art={n:read(assets/(n+'-blink.webp')) for n in names}
css="""<style id="studio-blink-v539">
.portraitHTML .faceBob>.blinkEyes{opacity:0;visibility:hidden;z-index:4;pointer-events:none;transition:opacity 22ms ease-out;filter:none;}
.member.blinking .portraitHTML .faceBob>.blinkEyes{opacity:1;visibility:visible}
@media(prefers-reduced-motion:reduce){.portraitHTML .faceBob>.blinkEyes{opacity:0!important;visibility:hidden!important}}
</style>"""
assert s.count('</head>')==1;s=s.replace('</head>',css+'</head>')
# Attach small art after the static initial scene. No network, no redraw of a resting face.
js="""
(function(){
 const frames=__BLINK_ART__;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const musicians=Array.from(document.querySelectorAll('#band>.member'));
 const items=musicians.map((card,index)=>{
  const eyes=document.createElement('img');eyes.className='blinkEyes';eyes.alt='';eyes.draggable=false;eyes.decoding='async';eyes.src=frames[card.dataset.art];
  card.querySelector('.faceBob').append(eyes);
  return {card,eyes,index,next:0,double:false};
 });
 let tick=0,clear=0,active=null,lastBlink=-Infinity;
 function stop(){
  clearTimeout(tick);clearTimeout(clear);tick=clear=0;
  if(active)active.card.classList.remove('blinking');active=null;
 }
 function arm(){
  if(document.hidden||reduce.matches||!items.length)return;
  const next=items.reduce((a,b)=>a.next<=b.next?a:b);
  tick=setTimeout(()=>{
   if(document.hidden||reduce.matches)return;
   const now=performance.now();
   if(now-lastBlink<230){next.next=lastBlink+230;arm();return;}
   if(next.eyes.complete&&next.eyes.naturalWidth>0){
    if(active)active.card.classList.remove('blinking');
    active=next;lastBlink=now;next.card.classList.add('blinking');
    clearTimeout(clear);clear=setTimeout(()=>{next.card.classList.remove('blinking');if(active===next)active=null;},115+Math.random()*45);
   }
   if(!next.double&&Math.random()<.10){next.double=true;next.next=now+255+Math.random()*90;}
   else{next.double=false;next.next=now+2900+Math.random()*4100;}
   arm();
  },Math.max(30,next.next-performance.now()));
 }
 function restart(){
  stop();
  if(document.hidden||reduce.matches)return;
  const now=performance.now();lastBlink=-Infinity;
  for(const item of items){item.double=false;item.next=now+650+item.index*420+Math.random()*360;}
  arm();
 }
 document.addEventListener('visibilitychange',restart);
 if(reduce.addEventListener)reduce.addEventListener('change',restart);
 else reduce.addListener?.(restart);
 window.addEventListener('pagehide',stop);
 window.addEventListener('pageshow',restart);
 restart();
})();
""".replace('__BLINK_ART__',json.dumps(art,separators=(',',':')))
assert s.count('</body>')==1;s=s.replace('</body>','<script>'+js+'</script></body>')
p.write_text(s)
print('Embedded natural blink eyes for all six musicians:',sum(len(x) for x in art.values()),'text bytes.')
