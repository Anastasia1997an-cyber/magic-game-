/* Complete, individually illustrated character frames. No cut-out limbs,
   body morphs or generated deformation. Only use poses that actually exist. */
(()=>{'use strict';if(!window.CastlePlaytestR34||window.CastleFullPoseR57)return;
const root='./assets/playtest-life-r57/';
const coreFrames=['side0','side1','back0','back1','front0','front1','sit','hug','pet','kiss','hold','reach'];
// Add only individually approved, complete illustrations. Missing frames stay
// absent; this manifest is capability data, not a registry of idle costumes.
const manifest={
 robe:{frames:[...coreFrames],petScale:.84,frameScale:{hug:.84,kiss:.84,reach:1.04},carry:{center:.80,bottom:.54,width:.34,height:.28,newbornAngle:-78}},
 porcelainRobe:{frames:[...coreFrames],petScale:.84,frameScale:{hug:.83,kiss:.96,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 porcelainRoseDeluxeRobe:{frames:[...coreFrames],petScale:.84,frameScale:{hug:.84,kiss:.85,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 koreaSaekdong:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 moroccoRuby:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 porcelainMira:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.46,width:.34,height:.28,newbornAngle:-78}},
 porcelainIce:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.46,width:.34,height:.28,newbornAngle:-78}},
 porcelainGarden:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.95,reach:1.04},carry:{center:.80,bottom:.46,width:.34,height:.28,newbornAngle:-78}},
 moroccoCaftan:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 porcelainRoseDeluxe:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.47,width:.34,height:.28,newbornAngle:-78}},
 mongoliaDeel:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 porcelainGold:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.46,width:.34,height:.28,newbornAngle:-78}},
 japanFurisode:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 uzbekZarduzi:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 egyptSiwa:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 indiaLehenga:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 belarusNamitka:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 belarusRibbon:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 uzbekIkat:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 egyptRoyal:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 kazakhBurk:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 kyrgyzElechek:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.95,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 chukchiSummer:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.95,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 kyrgyzTebetey:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 kazakhSaukele:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 evenWinter:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 dolganFestive:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 yukaghirWinter:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.46,width:.34,height:.28,newbornAngle:-78}},
 avarCoin:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 kumykKabalay:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 lezginSilver:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.95,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 tatarKryashen:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.95,reach:1.04},carry:{center:0.8,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 chuvashAnatri:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 bashkirTakya:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 crimeanTatar:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 yukaghirSummer:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.83,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 karelnorth:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 veps:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 vepsfestive:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 karelsouth:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.95,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 kabardin:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.95,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 balkar:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 dargin:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.79,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 ingush:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.95,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 pearl:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.84,kiss:0.83,reach:1.04},carry:{center:0.82,bottom:0.49,width:.34,height:.28,newbornAngle:-78}},
 khakas:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 kalmyk:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 khanty:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 saami:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.95,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 altai:{frames:[...coreFrames],petScale:.82,frameScale:{hug:.83,kiss:.83,reach:1.04},carry:{center:.80,bottom:.45,width:.34,height:.28,newbornAngle:-78}},
 nanai:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 nenets:{frames:[...coreFrames],petScale:0.81,frameScale:{hug:0.82,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 chukchi:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.79,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 udmurtsouth:{frames:[...coreFrames],petScale:0.80,frameScale:{hug:0.82,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 komiizhma:{frames:[...coreFrames],petScale:0.80,frameScale:{hug:0.82,kiss:0.83,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 erzya:{frames:[...coreFrames],petScale:0.80,frameScale:{hug:0.82,kiss:0.83,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 komiudora:{frames:[...coreFrames],petScale:0.80,frameScale:{hug:0.82,kiss:0.83,reach:1.04},carry:{center:0.79,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 marihill:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.82,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 marimeadow:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.81,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 moksha:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.82,reach:1.04},carry:{center:0.80,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 udmurtnorth:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.83,kiss:0.95,reach:1.04},carry:{center:0.81,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 avar:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.82,kiss:0.95,reach:1.04},carry:{center:0.79,bottom:0.44,width:.34,height:.28,newbornAngle:-78}},
 bashkir:{frames:[...coreFrames],petScale:0.81,frameScale:{hug:0.82,kiss:0.82,reach:1.04},carry:{center:0.81,bottom:0.47,width:.34,height:.28,newbornAngle:-78}},
 chuvash:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.83,kiss:0.86,reach:1.04},carry:{center:0.8,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 dolgan:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:0.83,kiss:0.82,reach:1.04},carry:{center:0.8,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 even:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.83,kiss:0.84,reach:1.04},carry:{center:0.79,bottom:0.46,width:.34,height:.28,newbornAngle:-78}},
 kubachi:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:0.83,kiss:0.96,reach:1.04},carry:{center:0.77,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 kumyk:{frames:[...coreFrames],petScale:0.81,frameScale:{hug:0.83,kiss:0.84,reach:1.04},carry:{center:0.83,bottom:0.45,width:.34,height:.28,newbornAngle:-78}},
 lezgin:{frames:[...coreFrames],petScale:0.81,frameScale:{hug:0.83,kiss:0.83,reach:1.04},carry:{center:0.8,bottom:0.44,width:.34,height:.28,newbornAngle:-78}},
 rose:{frames:[...coreFrames],petScale:0.84,frameScale:{hug:.84,kiss:0.96,reach:1.04},carry:{center:0.8,bottom:0.52,width:.34,height:.28,newbornAngle:-64}},
 lilac:{frames:[...coreFrames],petScale:0.84,frameScale:{hug:.84,kiss:0.97,reach:1.04},carry:{center:0.81,bottom:0.52,width:.34,height:.28,newbornAngle:-64}},
 blue:{frames:[...coreFrames],petScale:0.8,frameScale:{hug:.84,kiss:0.95,reach:1.04},carry:{center:0.8,bottom:0.51,width:.34,height:.28,newbornAngle:-64}},
 daisy:{frames:[...coreFrames],petScale:0.81,frameScale:{hug:.84,kiss:0.96,reach:1.04},carry:{center:0.8,bottom:0.5,width:.34,height:.28,newbornAngle:-64}},
 winter:{frames:[...coreFrames],petScale:0.83,frameScale:{hug:.84,kiss:0.95,reach:1.04},carry:{center:0.79,bottom:0.51,width:.34,height:.28,newbornAngle:-64}},
 mint:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.84,kiss:0.87,reach:1.04},carry:{center:0.81,bottom:0.51,width:.34,height:.28,newbornAngle:-64}},
 bride:{frames:[...coreFrames],petScale:0.82,frameScale:{hug:.84,kiss:0.95,reach:1.04},carry:{center:0.82,bottom:0.5,width:.34,height:.28,newbornAngle:-64}},
 porcelainMoon:{frames:[...coreFrames,'passing','frontPassing'],petScale:.82},
 blueBob:{frames:[...coreFrames],petScale:.92,carry:{center:.84,bottom:.52,width:.34,height:.28,newbornAngle:-64}},
 copperTail:{frames:[...coreFrames],petScale:.88,carry:{center:.84,bottom:.50,width:.34,height:.28,newbornAngle:-64}},
 eveningWaves:{frames:[...coreFrames],petScale:.85,carry:{center:.84,bottom:.51,width:.34,height:.28,newbornAngle:-64}},
 street:{frames:[...coreFrames],petScale:.89,carry:{center:.84,bottom:.50,width:.34,height:.28,newbornAngle:-64}},
 sakhaWhite:{frames:[...coreFrames],petScale:.89,frameScale:{kiss:.98,reach:1.02},carry:{center:.81,bottom:.54,width:.34,height:.28,newbornAngle:-64}},
 sakhaSon:{frames:[...coreFrames],petScale:.91,frameScale:{kiss:.98,reach:1.02},carry:{center:.82,bottom:.49,width:.34,height:.28,newbornAngle:-64}},
 buryatTerlig:{frames:[...coreFrames],petScale:.92,frameScale:{kiss:1.0,reach:.98},frameDir:{reach:-1},carry:{center:.76,bottom:.50,width:.34,height:.28,newbornAngle:-64}},
 rusSilver:{frames:[...coreFrames],petScale:.90,frameScale:{kiss:.92,reach:1.02},carry:{center:.59,bottom:.54,width:.34,height:.28,newbornAngle:-64}},
 chechen:{frames:[...coreFrames],petScale:.85,frameScale:{kiss:.96,reach:1.02},carry:{center:.83,bottom:.48,width:.34,height:.28,newbornAngle:-64}},
 evenkiSummer:{frames:[...coreFrames],petScale:.89,frameScale:{kiss:.94,reach:1.03},carry:{center:.83,bottom:.53,width:.34,height:.28,newbornAngle:-64}},
 evenki:{frames:[...coreFrames],petScale:.91,frameDir:{kiss:-1},carry:{center:.51,bottom:.59,width:.34,height:.24}},
 kokoshnik:{frames:[...coreFrames],petScale:.91,carry:{center:.52,bottom:.59,width:.34,height:.24}},
 evenkiBead:{frames:[...coreFrames],petScale:.89,carry:{center:.52,bottom:.59,width:.34,height:.24}},
 honeyBraid:{frames:[...coreFrames],petScale:.85,frameDir:{pet:-1,kiss:-1},carry:{center:.51,bottom:.59,width:.34,height:.24}},
 wildRose:{frames:[...coreFrames,'passing','backPassing','frontPassing'],petScale:.85,frameDir:{pet:-1,kiss:-1},carry:{center:.51,bottom:.59,width:.34,height:.24}},
 ossetian:{frames:[...coreFrames],petScale:.85,carry:{center:.51,bottom:.59,width:.34,height:.24}},
 tuvan:{frames:[...coreFrames],petScale:.90,carry:{center:.68,bottom:.55,width:.34,height:.24}},
 tatar:{frames:[...coreFrames,'passing','backPassing','frontPassing'],petScale:.87,carry:{center:.51,bottom:.59,width:.34,height:.24}},
 buryat:{frames:[...coreFrames],petScale:.92,carry:{center:.52,bottom:.62,width:.34,height:.24}},
 halaadaay:{frames:[...coreFrames,'passing','backPassing','frontPassing'],petScale:.88,carry:{center:.51,bottom:.61,width:.33,height:.24}}
};
// The art-studio rose look is the SAME illustrated shape as wildRose, but
// every full cel receives the player's two selected colors via a reviewed
// per-cel material map. Never display an uncolored wildRose as this outfit.
manifest.myPaintedDress={...manifest.wildRose,source:'wildRose',material:'dress'};
manifest.myPortraitV37={frames:[...coreFrames,'passing'],local:true,petScale:.85,carry:{center:.72,bottom:.53,width:.34,height:.24,newbornAngle:-78}};
manifest.paintPearlDress={frames:[...coreFrames,'passing','backPassing','frontPassing'],source:'paintPearlDress',material:'pearlDress',neutral:true,petScale:.85,carry:{center:.76,bottom:.52,width:.34,height:.24,newbornAngle:-78}};
manifest.paintWhiteDress={frames:[...coreFrames,'frontPassing'],source:'paintWhiteDress',material:'whiteDress',neutral:true,petScale:.85,carry:{center:.74,bottom:.53,width:.34,height:.24,newbornAngle:-78}};
const materialRoot='./assets/playtest-life-r79/';
const hex=s=>typeof s==='string'&&/^#[a-f0-9]{6}$/i.test(s);
let lastMaterialRaw=null,materialConfig=null;
function materialFor(id){
 const m=manifest[id];if(!m?.material)return null;
 try{const raw=localStorage.getItem('cloudCastle.customLooks.v1');if(raw!==lastMaterialRaw){lastMaterialRaw=raw;materialConfig=null;materialConfig=JSON.parse(raw||'{}')}
 const v=materialConfig?.[m.material];if(v==null&&m.neutral)return {neutral:true};return hex(v?.primary)&&hex(v?.accent)?{primary:v.primary.toLowerCase(),accent:v.accent.toLowerCase()}:null;}catch{return null}
}
function cacheIdentity(id){if(!id)return null;if(manifest[id].local)return window.CastlePersonalPosePackR82?.ready()?id+'|'+window.CastlePersonalPosePackR82.revision():null;if(!manifest[id].material)return id;const c=materialFor(id);return c?(c.neutral?id+'|neutral':id+'|'+c.primary+'|'+c.accent):null}
function bitmap(src){const i=new Image();i.src=src;return i.decode().then(()=>i)}
// One new complete image per pose. Alpha and all unmasked pixels remain exact.
// Delay each small computation until idle (or a bounded timeout), and never
// install a result if a different color/outfit now owns the cache.
function compileMaterial(id,key,im,identity,token){
 const m=manifest[id],look=materialFor(id);if(!look)return;if(look.neutral){im.src=root+m.source+'-'+key+'.webp';return}
 Promise.all([bitmap(root+m.source+'-'+key+'.webp'),bitmap(materialRoot+m.source+'-'+key+'-mask.png')]).then(([source,mask])=>{
 const run=()=>{if(cacheId!==identity||cache.get(token)!==im)return;try{
 const w=source.naturalWidth,h=source.naturalHeight;if(mask.naturalWidth!==w||mask.naturalHeight!==h)return;
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});if(!x)return;
 x.drawImage(mask,0,0);const map=x.getImageData(0,0,w,h).data;x.clearRect(0,0,w,h);x.drawImage(source,0,0);let image=x.getImageData(0,0,w,h),a=image.data;
 castleOutfitMaterialV33.applyMapped(a,map,look,m.material==='whiteDress'?'white':m.material==='pearlDress'?'pearl':'rose');
 x.putImageData(image,0,0);if(cacheId!==identity||cache.get(token)!==im)return;im.dataset.r79Material=key;im.dataset.r79Colors=look.primary+'|'+look.accent;im.src=c.toDataURL('image/png');c.width=c.height=1;
 }catch{}};
 if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:160});else setTimeout(run,0);
 }).catch(()=>{});
}
// Decode only the current outfit. The browser may still reuse its HTTP cache,
// but this renderer never retains 98 outfits worth of decoded images.
const cache=new Map();let cacheId=null,active=null,observed=null,observedId=null;
function useCache(id){if(cacheId!==id){cache.clear();cacheId=id}}
function known(a){const id=a?.dataset?.outfit;return manifest[id]&&(!manifest[id].local||window.CastlePersonalPosePackR82?.ready())&&(!manifest[id].material||materialFor(id))?id:null}
function unchanged(a){if(a!==girl||!known(a))return false;try{if(known(a)==='myPortraitV37')return !worldPreviewId();const d=dressingData();return d.eyes==='natural'&&d.lips==='natural'&&['glasses','necklace','earrings','clip'].every(k=>d[k]==='none')&&!worldPreviewId()}catch{return false}}
function pre(id,key){if(!manifest[id]?.frames.includes(key))return null;const identity=cacheIdentity(id);if(!identity)return null;useCache(identity);const token=id+'-'+key;if(cache.has(token))return cache.get(token);const im=new Image();im.decoding="async";im.fetchPriority="low";cache.set(token,im);if(manifest[id].local){const f=window.CastlePersonalPosePackR82.frame(key);if(!f)return null;im.src=f.url}else if(manifest[id].material)compileMaterial(id,key,im,identity,token);else im.src=root+token+'.webp';if(key==='sit')im.addEventListener('load',()=>{if(girl?.dataset.outfit===id&&girl.matches('.seatedPrincess,.trueSeat,.storySitting')){window.CastleSeatAnchorsR49?.reflow?.();if(room.id==='living'&&storyState.seat)storySofaAnchor()}},{once:true});return im}
function loaded(id,key){const im=pre(id,key);return im?.complete&&im.naturalWidth&&im.naturalHeight?im:null}
function clear(a=null,mode=null){if(!active||(a&&active.actor!==a)||(mode&&active.mode!==mode))return;active.actor.classList.remove('r57FullPoseOn','r57FullPoseSit');active.node.remove();active=null}
function put(a,key,mode,dir=1){if(a?.matches('.nurseryHolding,.r55Holding')){clear(a);return false}if(!unchanged(a))return false;const id=known(a),im=loaded(id,key);if(!im)return false;const part=a.querySelector('.piece');if(!part)return false;if(active?.actor!==a)clear();
 // Display the actual loaded Image instead of setting its URL on a second
 // image. This avoids a blank intermediate paint while the next frame loads.
 if(active?.node!==im||!im.isConnected){active?.node?.remove();im.alt='';im.draggable=false;im.className='r57FullPose';im.setAttribute('aria-hidden','true');part.append(im);active={actor:a,node:im,mode,key}}
 active.mode=mode;const node=active.node;
 // The crouched pet frame is genuinely shorter. Maintain the illustration's
 // crown-to-floor size relative to the original standing frame. Seating has
 // its own physical contact calibration and uses the complete seated art.
 const h=mode==='seat'?1:(manifest[id].frameScale?.[key]??(key==='pet'?(manifest[id].petScale??.82):1));const actualAspect=(part?.offsetWidth||a.offsetWidth)/Math.max(1,part?.offsetHeight||a.offsetHeight)||parseFloat(a.style.getPropertyValue('--ar'))||.65;
 const authoredDir=manifest[id].frameDir?.[key]??1;dir*=authoredDir;const H=(h*100).toFixed(2).replace(/\.?0+$/,'')+'%',W=(h*im.naturalWidth/im.naturalHeight/actualAspect*100).toFixed(3).replace(/\.?0+$/,'')+'%',flip=String(dir<0?-1:1);if(node.style.height!==H)node.style.height=H;if(node.style.width!==W)node.style.width=W;if(node.style.getPropertyValue('--r57Flip')!==flip)node.style.setProperty('--r57Flip',flip);if(!a.classList.contains('r57FullPoseOn'))a.classList.add('r57FullPoseOn');if(a.classList.contains('r57FullPoseSit')!==(mode==='seat'))a.classList.toggle('r57FullPoseSit',mode==='seat');return true}
function choose(id,keys){for(const k of keys)if(loaded(id,k))return k;return null}
function walk(a,m,phase){observeActor(a);if(a?.matches('.nurseryHolding,.r55Holding')){clear(a);return false}if(!unchanged(a)||a.classList.contains('ward33Live')){clear(a,'walk');return false};const id=known(a),axis=m.axis==='back'?'back':m.axis==='front'?'front':'side',available=manifest[id].frames;let keys,dir=m.lastDir||1;
 // A single illustrated stride is not a walking cycle. Use the existing renderer for this axis until both distinct cels are approved.
 if(!available.includes(axis+'0')||!available.includes(axis+'1')){clear(a,'walk');return false}
 if(m.axis==='back'){const cycle=['back0','backPassing','back1','backPassing'];keys=[cycle[Math.floor(phase*2)%4],Math.floor(phase)%2?'back1':'back0','back0','back1'];dir=1}
 else if(m.axis==='front'){const cycle=['front0','frontPassing','front1','frontPassing'];keys=[cycle[Math.floor(phase*2)%4],Math.floor(phase)%2?'front1':'front0','front0','front1'];dir=1}
 else{const cycle=['side0','passing','side1','passing'],k=cycle[Math.floor(phase*2)%4];keys=[k,Math.floor(phase)%2?'side1':'side0','side0','side1']}
 const key=choose(id,keys);if(!key){if(active?.actor===a&&active.mode==='walk'&&active.node.isConnected)return true;clear(a,'walk');return false}return put(a,key,'walk',dir)}
const cradleCels={"buryat":"hold","buryatTerlig":"hug","chechen":"hug","evenki":"hold","evenkiBead":"hold","halaadaay":"hold","honeyBraid":"hold","kokoshnik":"hold","ossetian":"hug","rusSilver":"hug","sakhaSon":"hug","tatar":"hug","tuvan":"hug","wildRose":"hug"};
function cradleFrame(a){const id=known(a),key=cradleCels[id];if(!key||!unchanged(a))return null;const image=loaded(id,key);return image?{image,source:id,key,scale:manifest[id].frameScale?.[key]??1}:null}
const unsafePetHug=new Set(['buryat','buryatTerlig','chechen','evenki','evenkiBead','halaadaay','honeyBraid','kokoshnik','ossetian','rusSilver','sakhaSon','tatar','tuvan','wildRose','myPaintedDress','myPortraitV37']);
function fullPoseFor(a,kind){if(kind==='hug'&&unsafePetHug.has(known(a)))return null;const key=({hug:'hug',kiss:'kiss',pet:'pet',stroke:'pet',tickle:'pet',reach:'reach',up:'reach',wall:'reach',window:'reach',five:'reach'})[kind];return key&&unchanged(a)?loaded(known(a),key):null}
function seatedImage(a){return unchanged(a)?loaded(known(a),'sit'):null}
function holdImage(a){return unchanged(a)?loaded(known(a),'hold'):null}
function poseKind(a){const stored=window.CastleCostumeR55?.currentContact?.(a);if(stored){if(stored.node?.dataset?.word==='fountain')return'pet';return stored.kind}if(a.classList.contains('r38Embrace'))return'hug';if(a.classList.contains('r36PetContact'))return'pet';if(a.matches('.r40ReachUp,.r40WallTouch,.r40WindowLook,.r36ObjectTouch,.life35Sniff'))return'reach';return null}
let actorObserver=null,stageObserver=null,warmTimerR107=0,warmIdentityR107=null;
function warmPosesR107(id,identity){if(warmIdentityR107===identity)return;clearTimeout(warmTimerR107);warmIdentityR107=identity;if(!id)return;const first=['side0','side1','front0','front1','back0','back1','passing','frontPassing','backPassing','sit','hold'];const q=[...new Set([...first.filter(k=>manifest[id].frames.includes(k)),...manifest[id].frames])];const step=()=>{if(cacheId!==identity||document.hidden){warmIdentityR107=null;return}if(roomTransition||heroWalk||move?.active){warmTimerR107=setTimeout(step,200);return}const k=q.shift();if(k)pre(id,k);if(q.length)warmTimerR107=setTimeout(step,110)};warmTimerR107=setTimeout(step,360)}
function observeActor(a){const id=known(a),identity=cacheIdentity(id);if(a===observed&&observedId===identity)return;clear();const changed=a!==observed;observed=a;observedId=identity;useCache(identity);warmPosesR107(id,identity);if(changed&&actorObserver){actorObserver.disconnect();if(a?.isConnected)actorObserver.observe(a,{attributes:true,attributeFilter:['data-outfit']})}}
function sync(){const a=girl;if(!a?.isConnected){observeActor(null);clear();return}observeActor(a);if(!unchanged(a)||a.matches('.r36GestureOn,.r38Paired,.ward33Live,.bathing,.sleep,.pajamaMode,.ridingSwing,.ridingSlide,.held,.nurseryHolding,.bodyInvisible,.onPartyFloor,.bedChanging,.ward33Magic')){clear(a);return}if(a.classList.contains('walking')){if(active?.actor===a&&active.mode!=='walk')clear(a);return}if(a.matches('.seatedPrincess,.trueSeat,.storySitting,.r46CozyHero')&&seatedImage(a)){put(a,'sit','seat',1);return}const kind=poseKind(a),key=({hug:'hug',kiss:'kiss',pet:'pet',stroke:'pet',tickle:'pet',reach:'reach',up:'reach',wall:'reach',window:'reach',five:'reach'})[kind];if(key&&fullPoseFor(a,kind)){put(a,key,'action',Number(a.style.getPropertyValue('--facing'))||1);return}clear(a)}
let timer=0;function start(){if(!timer){if(typeof MutationObserver!=='undefined'&&typeof stage!=='undefined'&&stage){actorObserver??=new MutationObserver(()=>observeActor(girl));stageObserver??=new MutationObserver(()=>observeActor(girl));stageObserver.observe(stage,{childList:true})}observeActor(typeof girl==='undefined'?null:girl);timer=setInterval(sync,75)}}function stop(){clearTimeout(warmTimerR107);warmIdentityR107=null;if(timer)clearInterval(timer);timer=0;actorObserver?.disconnect();stageObserver?.disconnect();clear();useCache(null);observed=null;observedId=null}
start();addEventListener('pagehide',stop);addEventListener('pageshow',start);document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
window.CastleFullPoseR57={cradleFrame,walk,clearWalk:a=>clear(a,'walk'),clearForCarry:a=>clear(a),seatedImage,holdImage,carrySpec:a=>unchanged(a)&&loaded(known(a),'hold')?manifest[known(a)].carry??null:null,hugFrame:a=>{const im=fullPoseFor(a,'hug'),id=known(a);return im&&id?{image:im,source:manifest[id].source||id,scale:manifest[id].frameScale?.hug??1}:null},
 contactFrame:(a,kind)=>{const id=known(a),key=kind==='stroke'||kind==='tickle'?'pet':kind,im=fullPoseFor(a,key);return im&&id?{image:im,source:manifest[id].source||id,scale:manifest[id].frameScale?.[key]??(key==='pet'?manifest[id].petScale??.82:1),dir:manifest[id].frameDir?.[key]??1}:null},hasPose:(a,kind)=>!!fullPoseFor(a,kind),capabilities:id=>manifest[id]&&(!manifest[id].local||window.CastlePersonalPosePackR82?.ready())?Object.freeze([...manifest[id].frames]):[],localTemplate:id=>manifest[id]?.local?Object.freeze([...manifest[id].frames]):null,registeredIds:()=>Object.freeze(Object.keys(manifest)),materialSource:id=>manifest[id]?.material?{source:manifest[id].source,material:manifest[id].material,neutral:!!manifest[id].neutral}:null,decodeCacheSize:()=>cache.size,sync};
})();
