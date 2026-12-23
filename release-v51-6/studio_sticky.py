#!/usr/bin/env python3
"""Pin the orchestra stage; give the desk its own scroll and distinguish tablet swipe/drag."""
from pathlib import Path
import sys
p=Path(sys.argv[1]); s=p.read_text()
def replace(old,new):
    global s
    if s.count(old)!=1: raise SystemExit(f'Expected exactly one occurrence of {old[:100]!r}: {s.count(old)}')
    s=s.replace(old,new,1)
# Keep every existing control, audio script and ID. Separate only the layout containers.
replace('</div></section>\n<div class="transport">','</div></section>\n<div class="studio-desk" id="studioDesk" role="region" aria-label="Звуки и инструменты, прокручиваемая панель" tabindex="0">\n<div class="transport">')
replace('</button></footer>\n</main></div>','</button></footer>\n</div><!-- .studio-desk -->\n</main></div>')
css=r'''
/* STUDIO_PINNED_STAGE_V516 — the orchestra stays visible while its desk scrolls. */
html{height:100%;min-height:0;overflow:hidden}
body{height:100vh;height:100dvh;min-height:0;overflow:hidden;overscroll-behavior:none}
.shell{height:100%;min-height:0;width:100%;display:flex;flex-direction:column;padding:8px 0 5px}
.top{flex:0 0 auto;margin-bottom:8px}
.shell>main{flex:1 1 0;min-height:0;display:flex;flex-direction:column;gap:7px}
.stage{flex:none;min-height:0;position:relative;padding:8px 12px 7px}
.band{margin-top:5px}
.animal{height:clamp(72px,min(16vw,22vh),202px);height:clamp(72px,min(16vw,22dvh),202px)}
.studio-desk{flex:1 1 0;min-height:0;min-width:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;padding:1px 3px 9px;scrollbar-width:thin;scrollbar-color:#d6b3cd transparent;border-top:1px solid #e8cfd7;border-radius:12px 12px 0 0;outline:none}
.studio-desk:focus-visible{outline:2px solid #c997bb;outline-offset:-2px}
.studio-desk>.transport{margin-top:1px}
.studio-desk>.footer{margin-bottom:5px}
.studio-desk .status{min-height:20px}
/* Compact common musician controls on a narrow tablet; six portraits still fit. */
@media (min-width:621px) and (max-width:970px){
 .stage{padding:7px 8px}
 .band{grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;max-width:none}
 .animal{height:clamp(72px,min(14.5vw,19vh),140px);height:clamp(72px,min(14.5vw,19dvh),140px)}
 .member .small-ctl{display:none}
 .label,.member .label{min-height:34px;padding:3px 2px;margin:0;border-radius:10px;overflow:hidden}
 .name{font-size:clamp(11px,1.65vw,14px);line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .assigned{min-height:14px;max-height:17px;font-size:11px}
 .phone-member-controls{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,44px);gap:5px;align-items:center;margin-top:5px;padding:2px 4px;background:#fff9f4e8;border:1px solid #e6c6d3;border-radius:12px}
 .phone-member-controls button{width:44px;height:44px;border-radius:10px;background:#f4e5ef;border:1px solid #ead2e4;color:#896380;font-size:17px}
 .phone-member-controls button[aria-pressed=true]{background:#e2c7dc;color:#73436e;border-color:#c7a2c4}
 .phone-member-name{font-size:12px;line-height:1.15;font-weight:800;padding:0 3px}
}
/* Phone portrait: two rows of compact faces and the existing shared controls. */
@media (max-width:620px){
 .shell{padding:5px 0 2px}
 .top{margin-bottom:5px}
 .shell>main{gap:5px}
 .stage{padding:5px 6px 6px;border-radius:17px}
 .stage-label{font-size:11px;padding:5px 6px}
 .beatlights{padding:5px;gap:3px}.beatlights i{height:5px;width:5px}
 .band{grid-template-columns:repeat(3,minmax(0,1fr));gap:3px 5px;max-width:500px;margin:3px auto 0}
 .animal{height:clamp(54px,10.8vh,102px);height:clamp(54px,10.8dvh,102px);padding:0;overflow:hidden}
 .animal:after{display:none}
 .label,.member .label{min-height:31px;padding:2px;margin:0;border-radius:9px;overflow:hidden}
 .name{font-size:11px;line-height:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .assigned{min-height:14px;max-height:14px;font-size:10px;line-height:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .member .small-ctl{display:none}
 .phone-member-controls{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,44px);gap:3px;align-items:center;margin-top:3px;padding:1px 3px;background:#fff9f4e8;border:1px solid #e6c6d3;border-radius:10px}
 .phone-member-name{font-size:11px;min-width:0;line-height:1.1;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .phone-member-controls button{width:44px;height:44px;border-radius:9px;background:#f4e5ef;border:1px solid #ead2e4;color:#896380;font-size:17px}
 .phone-member-controls button[aria-pressed=true]{background:#e2c7dc;color:#73436e;border-color:#c7a2c4}
 .studio-desk{padding:1px 2px 7px}
 .studio-desk>.transport{margin-top:1px}
}
/* Keep enough of the desk visible on short landscape screens. Shared controls and stage caption occupy one row. */
@media (max-height:500px) and (orientation:landscape){
 .shell{padding:3px 0 2px}.top{margin-bottom:4px}
 .shell>main{gap:4px}
 .stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(185px,42%);grid-template-areas:'caption controls' 'band band';align-items:center;column-gap:5px;padding:4px 7px 5px;border-radius:13px}
 .stage-top{grid-area:caption;min-width:0}.stage-label{min-width:0;font-size:11px;padding:4px 6px}.stage-label #selectedCaption{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .beatlights{padding:4px;gap:3px;flex-shrink:0}.beatlights i{height:5px;width:5px}
 .band{grid-area:band;grid-template-columns:repeat(6,minmax(0,1fr));max-width:none;gap:4px;margin:2px 0 0}
 .animal{height:clamp(45px,17vh,84px);height:clamp(45px,17dvh,84px);overflow:hidden}
 .label,.member .label{min-height:28px;padding:1px 2px;margin:0;border-radius:7px;overflow:hidden}
 .name{font-size:10px;line-height:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .assigned{min-height:12px;max-height:12px;font-size:9px;line-height:12px;display:block}
 .member .small-ctl{display:none}
 .phone-member-controls{grid-area:controls;display:grid;grid-template-columns:minmax(0,1fr) repeat(3,44px);gap:3px;align-items:center;margin:0;padding:0 2px;background:#fff9f4e8;border:1px solid #e6c6d3;border-radius:10px}
 .phone-member-name{min-width:0;font-size:10px;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}
 .phone-member-controls button{width:44px;height:44px;border-radius:8px;background:#f4e5ef;border:1px solid #ead2e4;color:#896380;font-size:17px}
 .phone-member-controls button[aria-pressed=true]{background:#e2c7dc;color:#73436e;border-color:#c7a2c4}
}
/* Small phones use native scroll on sound pads. Tablets retain the existing draggable tiles. */
@media (max-width:480px), (max-height:500px) and (max-width:980px) and (orientation:landscape){.studio-desk .pad{touch-action:pan-y}}
/* An exceptionally tiny embedded viewport must remain usable rather than clipping the desk. */
@media (max-height:310px){.top .crest,.top .eyebrow{display:none}.title{font-size:18px}.top .home{min-height:40px}.stage-top .beatlights{display:none}.stage{padding:3px 5px}.animal{height:42px}}
'''
replace('</style></head><body>',css+'\n</style></head><body>')
# Tablet's existing touch-action:none requires a gesture distinction: ordinary vertical swipe
# scrolls the lower desk; deliberately holding a tile before moving keeps drag-to-musician.
replace("let drag=null,lastDrop=null;\nfunction dragStart(e){lastDrop=null;if(phoneView.matches&&e.pointerType==='touch')return;if(!e.isPrimary||e.button!==0)return;const b=e.currentTarget;drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,s:b.dataset.sound,ghost:null};try{b.setPointerCapture(e.pointerId)}catch{};}\nfunction dragMove(e){if(drag?.id!==e.pointerId)return;const d=drag;if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>10){d.ghost=d.b.cloneNode(true);d.ghost.classList.add('drag-ghost');document.body.append(d.ghost);}","""let drag=null,lastDrop=null;
function dragStart(e){lastDrop=null;if(phoneView.matches&&e.pointerType==='touch')return;if(!e.isPrimary||e.button!==0)return;const b=e.currentTarget;drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,s:b.dataset.sound,ghost:null,touch:e.pointerType==='touch',downAt:performance.now(),scrollTop:$('studioDesk').scrollTop,scrolling:false};try{b.setPointerCapture(e.pointerId)}catch{};}
function dragMove(e){if(drag?.id!==e.pointerId)return;const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(d.touch&&!d.ghost&&(d.scrolling||((performance.now()-d.downAt)<220&&Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)*.8))){d.scrolling=true;e.preventDefault();$('studioDesk').scrollTop=d.scrollTop-dy;return;}
 if(!d.ghost&&Math.hypot(dx,dy)>10){d.ghost=d.b.cloneNode(true);d.ghost.classList.add('drag-ghost');document.body.append(d.ghost);}""")
replace("function dragUp(e){if(drag?.id!==e.pointerId)return;const d=drag,m=document.elementFromPoint(e.clientX,e.clientY)?.closest('.member');clearDrag();if(!d.ghost)return;lastDrop={button:d.b,time:Date.now()};if(m)assign(d.s,+m.dataset.pet);}","""function dragUp(e){if(drag?.id!==e.pointerId)return;const d=drag,m=document.elementFromPoint(e.clientX,e.clientY)?.closest('.member');clearDrag();if(d.scrolling){lastDrop={button:d.b,time:Date.now()};return;}if(!d.ghost)return;lastDrop={button:d.b,time:Date.now()};if(m)assign(d.s,+m.dataset.pet);}""")
p.write_text(s)
