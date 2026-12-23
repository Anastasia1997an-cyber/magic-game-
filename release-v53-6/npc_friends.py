#!/usr/bin/env python3
import pathlib,sys,re
path=pathlib.Path(sys.argv[1]);s=path.read_text();root=pathlib.Path(__file__).parent
if 'CASTLE_NPC_FRIENDS_V53' in s: raise SystemExit('NPC patch already applied')
def replace(old,new):
 global s
 if s.count(old)!=1: raise RuntimeError(f'anchor expected exactly once: {old[:90]} ({s.count(old)})')
 s=s.replace(old,new,1)
# Preserve original pointer handling, replacing only the former implicit tap reaction.
start=s.index('function wireGuestDrag(e){let t=0;const o=()=>{')
end=s.index(';e.addEventListener("pointerdown"',start)
s=s[:start]+(root/'npc_friends.js').read_text()+'\nfunction wireGuestDrag(e){let t=0;const o=()=>{npcGuestMenu(e)}'+s[end:]
replace('const[a,r]=guestSpot(e);o.drag=', 'npcGuestFinishWalk();const[a,r]=guestSpot(e);o.drag=')
# A tap can invoke explicit jumping. The existing original jumping/feather routine remains responsible for motion.
replace('function joinToyJump(e){const t=toyRoom,o=pillowRoom;if(!t||!t.friends.size||t.circle||t.reading||t.drag||reduced.matches)return;const a=[...t.friends.values()][t.turn++%t.friends.size];if(!a||a.classList.contains("toyGuestSeated"))return;', 'function joinToyJump(e,chosen=null){const t=toyRoom,o=pillowRoom;if(!t||!o||!t.friends.size||t.circle||t.reading||t.drag||(!chosen&&reduced.matches))return;const a=chosen||[...t.friends.values()][t.turn++%t.friends.size];if(!a||a.classList.contains("toyGuestSeated")||a.classList.contains("springGuest")||t.rider===a.dataset.id)return;npcGuestFinishWalk();')
replace('i=o.pads.filter(t=>t!==e).sort((e,t)=>Math.abs(padAnchor(e)[0]-r)-Math.abs(padAnchor(t)[0]-r)),s=i[0];if(!s)return;', 'i=o.pads.filter(p=>p!==e&&p!==o.stand&&p!==o.flight?.pad&&![...t.friends.values()].some(n=>n!==a&&n.classList.contains("toyGuestSeated")&&n.dataset.seatPad===p.dataset.key)&&stage.querySelector(".ellaTravel")?.ellaPillowStand!==p).sort((e,t)=>Math.abs(padAnchor(e)[0]-r)-Math.abs(padAnchor(t)[0]-r)),s=i[0];if(!s){if(chosen)stat("Подушки пока заняты");return;}')
replace('const[l,c]=padAnchor(s),d=stage.getBoundingClientRect()', 'const[l,c]=padAnchor(s);if(chosen&&reduced.matches){animate(s,"puffLanding",455);featherFountain(o,l,c,performance.now());o.raf||(o.raf=requestAnimationFrame(e=>pillowFlightFrame(e,o)));return;}const d=stage.getBoundingClientRect()')
replace('if(toyRoom!==t||t.circle||!a.isConnected)return a.style.removeProperty', 'if(toyRoom!==t||t.circle||t.reading||t.zone!=="cushions"||t.drag||!a.isConnected)return a.style.removeProperty')
# Cancel motion before room teardown, redraw, or manually chosen activities.
replace('function resetToyRoom(){toyRoom&&', 'function resetToyRoom(){npcGuestFinishWalk();toyRoom&&')
replace('function drawToyGuests(){const e=toyRoom;', 'function drawToyGuests(){npcGuestFinishWalk();const e=toyRoom;')
replace('function setToyZone(e){const t=toyRoom;', 'function setToyZone(e){npcGuestFinishWalk();const t=toyRoom;')
replace('function toggleToyCircle(){const e=toyRoom;', 'function toggleToyCircle(){npcGuestFinishWalk();const e=toyRoom;')
replace('function startToyReading(e){const t=toyRoom;', 'function startToyReading(e){npcGuestFinishWalk();const t=toyRoom;')
replace('function startRocker(e){const t=toyRoom,', 'function startRocker(e){npcGuestFinishWalk();const t=toyRoom,')
replace('function toyReact(e,t){const o=toyRoom;', 'function toyReact(e,t){npcGuestFinishWalk();const o=toyRoom;')
# Stop autonomous guests moving while any jump is in progress, without interfering with original action.
replace("&&!t.drag&&!pillowRoom?.flight", "&&!t.drag&&![...t.friends.values()].some(n=>n.classList.contains('springGuest'))&&!pillowRoom?.flight")
css='''
/* Local friend motion and choice panel; never changes base character dimensions. */
.toyFriend.npcGuestWalking .toyGuestFigure{animation:npcGuestStep .43s ease-in-out infinite;transform-origin:50% 95%}
.toyFriend.npcGuestJoy .toyGuestFigure{animation:npcGuestJoy .85s ease-in-out both;transform-origin:50% 95%}
.toyFriend.npcGuestCurious .toyGuestFigure{animation:npcGuestCurious .85s ease-in-out both;transform-origin:50% 95%}
@keyframes npcGuestStep{0%,100%{translate:0 0;rotate:-.7deg}50%{translate:0 -3px;rotate:.7deg}}
@keyframes npcGuestJoy{0%,100%{translate:0 0;scale:1}35%{translate:0 -7px;scale:1.02 .98}70%{translate:0 -3px}}
@keyframes npcGuestCurious{0%,100%{rotate:0deg}40%,60%{rotate:2deg;translate:0 -1px}}
.npcGuestIntro{display:flex;align-items:center;justify-content:center;gap:12px;min-height:44px;margin:2px 0 7px}
.npcGuestIntro .toyNewGuest{height:74px;width:62px;flex:none}.npcGuestIntro .hint{margin:0;text-align:left}
.npcGuestChoices{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.npcGuestChoices .choice{padding:9px 5px;min-height:44px;font-size:13px;line-height:1.25;white-space:normal;overflow-wrap:anywhere;display:flex;justify-content:center;align-items:center;text-align:center}
@media(max-width:440px){.npcGuestIntro .toyNewGuest{height:54px;width:46px}.npcGuestChoices .choice{font-size:12px;min-height:42px;padding:7px 4px}}
@media(prefers-reduced-motion:reduce){.toyFriend.npcGuestWalking .toyGuestFigure,.toyFriend.npcGuestJoy .toyGuestFigure,.toyFriend.npcGuestCurious .toyGuestFigure{animation:none}}
'''
idx=s.index('</style>');s=s[:idx]+css+s[idx:];path.write_text(s)
print('Local NPC friends patch applied')
