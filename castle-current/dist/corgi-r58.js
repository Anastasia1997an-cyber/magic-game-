/* One independently saved Pembroke Welsh Corgi for the owner playtest.
   Species remains dog so every existing canine care/food/social rule applies. */
(()=>{'use strict';if(!window.CastlePlaytestR34||window.CastleCorgiR58)return;
const root='./assets/corgi-r58/';
// CORGI_FRAME_DATA is replaced with the exact dimensions of existing artwork
// by integrate-corgi-r58.py. No missing pose ever borrows Bonya's appearance.
const data=/* CORGI_FRAME_DATA */{"back0":[228,371],"back1":[240,370],"bath":[289,420],"belly":[392,355],"curious":[294,420],"front0":[246,352],"front1":[243,381],"grumpy":[278,420],"happy":[274,420],"held":[282,420],"hug":[567,620],"idle":[246,352],"nap":[420,266],"sad":[373,418],"side0":[380,347],"side1":[369,350],"sit":[281,387],"walk":[380,347],"walk2":[369,350]};
const asset=name=>Object.hasOwn(data,name)?root+name+'.webp':null;
function frame(name){const url=asset(name),size=data[name];return url&&size?{url,w:size[0],h:size[1]}:null}
const select=(...names)=>names.map(frame).find(Boolean);
const idle=select('idle','front0','sit','side0');
if(!idle)return;
const frames={idle,walk:select('walk','side0','front0')||idle,walk2:select('walk2','side1','front1','walk','side0')||idle,sit:select('sit')||idle,nap:select('nap','belly')||idle,belly:select('belly','nap')||idle,sad:select('sad','grumpy')||idle,held:select('held','sit')||idle,bath:select('bath','sit')||idle};
// All changes are to fresh catalog objects, not to the existing dog record.
if(!BUILTIN.pets.some(p=>p.id==='corgi'))BUILTIN.pets.push({id:'corgi',title:'Корги',en:'Corgi',look:'dog',room:'pillows',color:'#e4a36a',accent:'#fff3df'});
BUILTIN.words.corgi=['Корги','Corgi'];BUILTIN.paint.pets._corgi=frames;castleOrdinaryRefsR18._corgi=frames;
const old=castlePetFrames;
castlePetFrames=function(p){return p?.id==='corgi'?frames:old(p)};
window.CastleCorgiR58=Object.freeze({asset,frame,frames});
})();
