from pathlib import Path
import sys
site=Path(sys.argv[1]);p=site/'game.html';s=p.read_text()
def once(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b,1)
once('let culturePantryPage=0;','''let culturePantryPage=0,castlePantryResize=null;
function fitCastlePantry(e){
 if(!e?.isConnected)return;
 const available=e.clientWidth-2*parseFloat(getComputedStyle(e).paddingLeft||"0");
 if(available<=0)return;
 const count=e.children.length;if(!count)return;
 const gap=parseFloat(getComputedStyle(e).columnGap)||4;
 // Fill the whole row on wide screens; on narrow screens balance the number of items.
 const target=available<335?44:available<430?49:available<600?55:57;
 const max=Math.max(1,Math.floor((available+gap)/(target+gap)));
 const rows=Math.ceil(count/max),cols=Math.ceil(count/rows);
 const basis=Math.max(40,Math.floor((available-gap*(cols-1))/cols)-3);
 e.style.setProperty("--pantry-cell",basis+"px");
 e.dataset.cols=String(cols);
 stage.style.setProperty("--pantry-h",Math.ceil(e.getBoundingClientRect().height+5)+"px");
}''')
once('  e.classList.add("cultureFoodTabs");\n }\n}', '''  e.classList.add("cultureFoodTabs");
 }
 // Measure the actual open shelf instead of reserving empty fixed grid columns.
 e.dataset.pantryPage=String(culturePantryPage);
 if(castlePantryResize)castlePantryResize.disconnect();
 fitCastlePantry(e);
 requestAnimationFrame(()=>fitCastlePantry(e));
 if(typeof ResizeObserver==="function"){
  const ro=new ResizeObserver(()=>{if(!e.isConnected){ro.disconnect();return}fitCastlePantry(e)});
  castlePantryResize=ro;ro.observe(e);
 }
}''')
once('label.textContent=title;b.append(label);bindKitchenTap(b,()=>{culturePantryPage=dest;showTray();});','label.textContent=title.replace("Домашние блюда","Домашние").replace("Королевские блюда","Королевские").replace("Блюда мира","Народные").replace("Для питомцев","Питомцам");b.append(label);bindKitchenTap(b,()=>{culturePantryPage=dest;showTray();});')
style='''<style id="castlePantryFullWidthV544">
/* Full-width balanced shelf, no unused fixed 12-column tracks. */
#stage[data-room=kitchen] .pantryMenu{
 display:flex!important;flex-flow:row wrap!important;justify-content:space-between!important;align-items:stretch!important;
 width:min(96%,755px)!important;max-width:96%!important;gap:4px!important;padding:5px!important;
}
#stage[data-room=kitchen] .pantryMenu>.actionIcon{
 flex:1 0 var(--pantry-cell,54px)!important;width:auto!important;min-width:0!important;max-width:none!important;
 height:60px!important;min-height:44px!important;padding:3px 4px!important;box-sizing:border-box!important;
 display:grid!important;grid-template-rows:minmax(0,1fr) auto!important;justify-items:center;align-content:stretch;gap:1px;
 overflow:hidden;
}
#stage[data-room=kitchen] .pantryMenu>.actionIcon .pantryLabel{
 display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;
 white-space:normal!important;text-align:center;overflow:hidden;overflow-wrap:anywhere;line-height:1.13!important;
 max-width:100%;font-size:clamp(9px,1.15vw,11px)!important;font-weight:650;
}
#stage[data-room=kitchen] .pantryMenu>.actionIcon img,#stage[data-room=kitchen] .pantryMenu>.actionIcon svg{max-width:100%;max-height:100%;object-fit:contain}
#stage[data-room=kitchen] .pantryMenu>.actionIcon.cultureFoodSwitch{display:flex!important;flex-direction:column;justify-content:center;align-items:center;font-size:22px;gap:3px}
#stage[data-room=kitchen] .pantryMenu>.actionIcon.cultureFoodSwitch .pantryLabel{width:100%}
@media(max-width:625px){#stage[data-room=kitchen] .pantryMenu{width:96%!important;max-width:96%!important;gap:3px!important;padding:4px!important}
 #stage[data-room=kitchen] .pantryMenu>.actionIcon{height:52px!important;padding:2px!important}
 #stage[data-room=kitchen] .pantryMenu>.actionIcon .pantryLabel{font-size:9px!important}
}
@media (orientation:landscape) and (max-height:620px){
 #stage[data-room=kitchen] .pantryMenu>.actionIcon{height:48px!important}
 #stage[data-room=kitchen] .pantryMenu>.actionIcon.cultureFoodSwitch{font-size:17px!important;gap:1px!important}
 #stage[data-room=kitchen].hasTray .seatBar{top:calc(4px + var(--pantry-h,54px))!important}
}
</style>'''
once('</head>',style+'</head>');p.write_text(s)
for n in ('sw.js','index.html'):
 q=site/n;v=q.read_text();assert '53.43' in v;q.write_text(v.replace('53.43','53.44'))
print('Pantry now uses full-width balanced rows')
