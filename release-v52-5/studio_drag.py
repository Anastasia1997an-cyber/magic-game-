#!/usr/bin/env python3
"""Touch drag grip on all sound tiles; native scrolling and the original click action stay intact."""
from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
repl('<div class="sound-grid" id="pads"></div>', '<p class="studio-drag-hint">Нажми на звук или перетащи его за ручку <b aria-hidden="true">⠿</b> прямо на питомца.</p><div class="sound-grid" id="pads"></div>')
repl("'<span></span><i class=\"listen\" aria-hidden=\"true\">♪</i>'","'<span></span><i class=\"listen\" aria-hidden=\"true\">♪</i><i class=\"drag-grip\" aria-hidden=\"true\">⠿ <small>Тяни</small></i>'")
repl("b.addEventListener('pointercancel',dragCancel);b.addEventListener('click'", "b.addEventListener('pointercancel',dragCancel);b.addEventListener('lostpointercapture',dragCancel);b.addEventListener('click'")
repl("function dragStart(e){lastDrop=null;if(phoneView.matches&&e.pointerType==='touch')return;if(!e.isPrimary||e.button!==0)return;const b=e.currentTarget;drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,s:b.dataset.sound,ghost:null,touch:e.pointerType==='touch',downAt:performance.now(),scrollTop:$('studioDesk').scrollTop,scrolling:false};try{b.setPointerCapture(e.pointerId)}catch{};}", """function dragStart(e){
 if(!e.isPrimary||e.button!==0||drag)return;
 lastDrop=null;
 const b=e.currentTarget,touch=e.pointerType==='touch',grip=!!e.target.closest?.('.drag-grip');
 // On a small touch screen the body of the tile scrolls normally. Its lower grip
 // has touch-action:none, so iOS and Android both reserve that gesture for dragging.
 if(phoneView.matches&&touch&&!grip)return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,s:b.dataset.sound,ghost:null,touch,grip,downAt:performance.now(),scrollTop:$('studioDesk').scrollTop,scrolling:false};
 try{b.setPointerCapture(e.pointerId)}catch{};
}""")
repl("if(d.touch&&!d.ghost&&(d.scrolling||((performance.now()-d.downAt)<220&&Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)*.8)))","if(d.touch&&!d.grip&&!d.ghost&&(d.scrolling||((performance.now()-d.downAt)<220&&Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)*.8)))")
repl("if(!d.ghost&&Math.hypot(dx,dy)>10){d.ghost=d.b.cloneNode(true);d.ghost.classList.add('drag-ghost');document.body.append(d.ghost);}","if(!d.ghost&&Math.hypot(dx,dy)>(d.grip?5:10)){d.ghost=d.b.cloneNode(true);d.ghost.classList.add('drag-ghost');d.ghost.setAttribute('aria-hidden','true');d.ghost.tabIndex=-1;d.ghost.querySelector('.drag-grip')?.remove();document.body.append(d.ghost);}")
repl("function dragCancel(){clearDrag();}", "function dragCancel(e){if(!drag||(e&&drag.id!==e.pointerId))return;const d=drag;clearDrag();if(d.ghost||d.scrolling)lastDrop={button:d.b,time:Date.now()};}")
# A quick tap of the grip also assigns the tile as before. No nested interactive elements.
css=r'''
/* STUDIO_TOUCH_DRAG_V524: dedicated grip does not steal swipes from the rest of the pad. */
.studio-drag-hint{margin:3px 0 7px;font-size:12px;line-height:1.35;color:#805370}
.studio-drag-hint b{color:#986487;background:#f4e3ef;border-radius:4px;padding:0 4px;font-size:15px}
.studio-desk .pad{grid-template-rows:auto auto 30px;padding-bottom:0;gap:2px;overflow:hidden}
.studio-desk .pad>.drag-grip{width:100%;height:30px;display:flex;align-items:center;justify-content:center;gap:3px;align-self:end;touch-action:none;user-select:none;-webkit-touch-callout:none;cursor:grab;border-top:1px solid #dcb4d3;background:#f1dcecc7;color:#805370;font-style:normal;font-weight:800;font-size:17px;border-radius:0 0 12px 12px}
.studio-desk .pad>.drag-grip small{font-size:10px;font-weight:750}
.studio-desk .pad>.drag-grip:active{background:#e2bedb;cursor:grabbing}
.studio-desk .pad>.drag-grip>*{pointer-events:none}
.studio-desk .pad .iconArt{pointer-events:none}
.studio-desk .pad span{pointer-events:none}
.drag-ghost{grid-template-rows:52px auto!important;pointer-events:none!important}
@media (max-width:620px){.studio-desk .pad{grid-template-rows:auto auto 34px;min-height:110px}.studio-desk .pad>.drag-grip{height:34px}}
@media (max-width:480px), (max-height:500px) and (max-width:980px) and (orientation:landscape){.studio-desk .pad{touch-action:pan-y}.studio-desk .pad>.drag-grip{touch-action:none}}
'''
repl('</style></head><body>',css+'\n</style></head><body>')
p.write_text(s)
