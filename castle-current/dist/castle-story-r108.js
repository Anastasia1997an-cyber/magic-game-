/* Cloud Castle, chapter one. Story is a private, local extension; existing visits and rooms are unchanged. */
(()=>{'use strict';if(typeof bridge==='undefined'||bridge)return;
const KEY='cloudCastle.storyJourney.v1',DAY_MS=86400000;
const STORY_ASSETS={"ella-royal-blue":"./assets/ella-royal-blue-standing.webp","ella-royal-violet":"./assets/ella-royal-violet-standing.webp","ella-royal-jade":"./assets/ella-royal-jade-standing.webp","ella-royal-play":"./assets/ella-royal-play-standing.webp","ella-royal-blue-dance":"./assets/ella-royal-blue-dance.webp","ella-royal-violet-dance":"./assets/ella-royal-violet-dance.webp","planter-0": "./assets/planter-0-v50.webp", "planter-1": "./assets/planter-1-v50.webp", "planter-2": "./assets/planter-2-v50.webp", "nanny-avatar": "./assets/nanny-avatar-v50.webp","sleep-3":"./assets/71b6557363e8fc7ca51cfd0b2f039fe2d6abaa2c0c0a75c9ebebfceba22e4b47.webp","growth-2":"./assets/65fe1180f93e112ea6299540cbda8bf08eee384dc04e65ee0a6db3f3fcdcf42f.webp","flowers-4":"./assets/7cb4d10e9657cd8ddd29897736811cea96a17d8344dac9ec3411be432c6bc30e.webp","gown-1":"./assets/3c500f900831894de0c114dd3b7bfd4ad797514e5d878ab0b60ae240ddc6a795.webp","growth-1":"./assets/151c2a5918b4cd60556efea858587d9a6df8fd08ea57ca68c77810c315827c85.webp","chapter-bathroom":"./assets/3b59519a0dd0e68d34577ff1702f2e10679def0c8f5c701c0f7b7b513d69845f.webp","alt-2":"./assets/f8d1ec034d18d855f74482d613db2f9f8ce01611ad314f4617e82b51ed17e552.webp","extra-6":"./assets/342958940943fe03a7464786d27ee4f8f6c32bdeda71080d2c37760bd2a18f1a.webp","extra-0b":"./assets/4e522565c0301053c509dce36822638d2e73443d14fb7139c4127f43a9c5e6ef.webp","tool-play":"./assets/6220628252cbe01b2d701e69c84c3c7c85e47a8bf56785691b0cbcb12b159283.webp","growth-6":"./assets/461dc3660c0cf1b1024dba24b83e5199c2ae13e0a1aa2cf5cbaa1af6d7dbe09e.webp","chapter-art":"./assets/5484fb06d38f5a847f005c41f2d381f76b2c6306b91fec8357b13a81b28aa385.webp","chapter-nursery":"./assets/d7c194ca3dd6c96bff5ea4711bedd564282a4b5f78d1040c28b91953541a85bb.webp","chapter-wardrobe":"./assets/dc59a5040f13278601ec8a278163efd97e161a2673363b48f75c3d3195baf541.webp","flowers-3":"./assets/5aae8303b447042c1ba2ddf268581de115815e15340329ff8c2b63e640c74f4f.webp","emotion-sad":"./assets/8c67c481b3336fd2c75e6452748b4b56a8d16f4c04147273691d76e172d93bb9.webp","flowers-1":"./assets/0875beb1dfba287def22a11645726309f2864434f445c9761a9ed9ebbbe6b14c.webp","sleep-5":"./assets/99e88d748c71b69cf74bf95cd2259e6a947bcd1474a6d2c8905d986874c908b4.webp","emotion-proud":"./assets/78c6d436f6bd17d2f29c76c7ba9ae5b6f07aa968d09cd9d65424ff4fec38236c.webp","tool-clean":"./assets/7958f5a78460753fce5456991f33853484462c80e62694071011542f388fdcc2.webp","growth-4":"./assets/849c9016dd2ee525ebf5198b7caa1f857f85c7daddf1bd2fffac82afcadf0d70.webp","chapter-bedroom":"./assets/5450db1df798e2a2b4754af9e3f52721b5549919584be3a9aec45d3fc088b51b.webp","emotion-yum":"./assets/7f2a9507ea9e9d152050284783346aed9e5b5501b16eb1a38f4aa7ff449d4af8.webp","flowers-5":"./assets/0013ae67a90c96b6862a054a0174b6701f8846e2680ba259a1d8202ca4be778b.webp","sleep-2":"./assets/47a1811d3f198d6fdd41a001b1352de70a2dc88d18d038d6995b93e53dbba7b1.webp","alt-3":"./assets/3f84b39aa9e1699eb92b5af35e7674c7272b994c9daaa87ec806104799c08b53.webp","emotion-joy":"./assets/072ca9e4b4225d8bf78960521e2c8a8fdca80b49553dca1e52988af6e4890ffb.webp","flowers-0":"./assets/2e5704bbb3265496ea741a3ad2373426fd6b897e84d12a3059e65a997eb9edde.webp","nanny-kneel":"./assets/nanny-kneel-v50.webp","alt-5":"./assets/c73d501de25433b9810f26efe7400d4c55d01cc03fe0c25961e0b82016cbae4f.webp","nanny-idle":"./assets/nanny-idle-v50.webp","extra-3":"./assets/4bfbc62c79e9c26795b4fc8f245332f104b129640e08ea44e3389a762a21e5d6.webp","emotion-thought":"./assets/e02ab963fb26bbb1524227aafa3628ece4d035dc3490f779ee97dbdc9726e859.webp","extra-1":"./assets/88e2b120b00114640d41489cc92ffd87763b26dbaa66a4ab631bd0e6cc93c790.webp","extra-2":"./assets/8c49de04825dd91d7766b71b777eea0677e2cc2c5c3ae7d3c71a1da449f970b4.webp","sleep-0":"./assets/81f192cbd280d73ef6106871996ab252400bde60b405d0966bd5b5f0682a531b.webp","extra-5":"./assets/3584b1363bededc7b47c114f83afd87d176b8a7a8417f09cf7818458be25451b.webp","chapter-sound":"./assets/3838688820552c7898bba42377fdea4d01432f3b3f618f76b0db943b365c988a.webp","tool-hug":"./assets/48ff77d2f32bbf94581796ae6d9e43c07bd88acb9d3d447518c227c9fe07e18a.webp","growth-5":"./assets/eb78986ed2f5f50c5166f31097190407ee3188a83c31c0e70d65910e1a8120e9.webp","growth-3":"./assets/6d7037047c3ac6e2d1d35f841344afbc8396268fa39db48ca7a37b94fedf375d.webp","alt-0":"./assets/d9c23410d1fd24d5347d001a2df6893236bc72bdfbc956a592530718ea5bb7ba.webp","flowers-2":"./assets/3b0425ff213195446f599122a70861b3726717ce13e82a2efd020875a90a233f.webp","alt-4":"./assets/e647adb9ec88d3a2671880e40c824b4393633d01d3f90820b5d5e25398a78a50.webp","nursery":"./assets/e2cdafac2f763a4fad2ac45d9cc2aa3936c5903dbb2a1f92312fb9d0e0b7511d.webp","chapter-living":"./assets/d229c74780b263af1642ff422be57e5ca3b87e9f967c65b5bb09f7a7997e1849.webp","tool-sleep":"./assets/4dd12bc1121aec4ee3654cf19d1788bdc8ba64ac1c0d49e5504bde5fdf38f9bd.webp","gown-2":"./assets/8d0b264744cb93dc15a0f8f2367c0f1656f286493dfdbd1b5e3cf49a2ccdfa3a.webp","sleep-6":"./assets/9006413008fbdda81a3dddddab8500b1cedefbb263cc07ea352331345d46b062.webp","chapter-door":"./assets/647f8e607b3cbea138d5196e1c2a97e8739cbc10d468ab6423d84394860a68bc.webp","chapter-pillows":"./assets/75a52860d4e7f11664d22eabe8e0f2e320b41839d9966c2b622c68fcbc6343ed.webp","tool-wear":"./assets/ca0f4748b13fe53eb2ddb7fd6b2ae37927d7654137837423c290feb273f3824d.webp","nanny-serve":"./assets/nanny-serve-v50.webp","chapter-home":"./assets/79835a39e993c044011041fc8a0f92530871c7122774e8d3b4340565f9f3e145.webp","emotion-surprise":"./assets/b182f3d9d2413193f2ee5b2e9edc1a8b8dc65e98e5d04fe43850dfd3f21ec195.webp","extra-4":"./assets/9e10133e411c7f98aeb11175c1e43e4bbb826941354d91fcc3cdd6e41874c647.webp","chapter-kitchen":"./assets/0cc0603a58402758445a2102feb22ffb17641a6bac9ae4c5dd1e27ff0dbb5f48.webp","extra-0a":"./assets/b19ee1142e47c1fe423ac88d7d83914b8eae4a8384809389212c805a099780d3.webp","sleep-1":"./assets/eec40d996d2dc0d6459dff29363152aad2a7575188c36c4d3b74bb3eb76b8683.webp","gown-0":"./assets/ba7e9159f19ff8fcff304e2d045e94e837a13b678d648bd035cc3ae22ddd2853.webp","gown-pink":"./assets/2ac8c6a3ccabe69407357449820f39118e163fb5830057e608238b854ea4e5f3.webp","tool-food":"./assets/4d57dcc4e3484c32b1cf07120af1c35bfe76a404c5b66bdf748c4c1a73b0b977.webp","gown-3":"./assets/ba4ea3ee570ddcd3dc4ee2e4a742dada3138b0888702e1e42c76b89909d39b8c.webp","chapter-school":"./assets/02ab1b0e411173e19af1522dae5e47d0b0a047695bebbac07fcfd31f7da59aff.webp","growth-0":"./assets/b960dd5ff1f0e1cd72f0f990f5f363c3561367c7372e78ff5e62a2f87f0603d5.webp","alt-6":"./assets/afd9d3d9d41fb6596e8c396dcda60b1911fdd811c08c091317494a1a5627b4cd.webp","sleep-4":"./assets/94bdf6ab71dcd9746f6856f37f169adb95dc075c1082e24528830a84e48e3dfe.webp","chapter-courtyard":"./assets/1136e1b34dbf59cd180532619776c4841546d246cc8aa57db083bbaaa54cba8f.webp","alt-1":"./assets/bdc200542b741b9c5fda42750830f0e55d085d8080b0e1b844f61c4e13152920.webp"};
/* PORCELAIN_ELLA_V550. Appearance only; the original age and wardrobe indices are shared. */
const porcelainEllaArts=Object.freeze({"growth-0":"./assets/porcelain-ella-growth-0.webp","growth-1":"./assets/porcelain-ella-growth-1.webp","growth-2":"./assets/porcelain-ella-growth-2.webp","growth-3":"./assets/porcelain-ella-growth-3.webp","growth-4":"./assets/porcelain-ella-growth-4.webp","growth-5":"./assets/porcelain-ella-growth-5.webp","growth-6":"./assets/porcelain-ella-growth-6.webp","gown-0":"./assets/porcelain-ella-gown-0.webp","gown-1":"./assets/porcelain-ella-gown-1.webp","gown-2":"./assets/porcelain-ella-gown-2.webp","gown-3":"./assets/porcelain-ella-gown-3.webp","gown-pink":"./assets/porcelain-ella-gown-pink.webp","ella-royal-blue":"./assets/porcelain-ella-ella-royal-blue.webp","ella-royal-violet":"./assets/porcelain-ella-ella-royal-violet.webp","ella-royal-jade":"./assets/porcelain-ella-ella-royal-jade.webp","ella-royal-play":"./assets/porcelain-ella-ella-royal-play.webp","alt-0":"./assets/porcelain-ella-alt-0.webp","alt-1":"./assets/porcelain-ella-alt-1.webp","alt-2":"./assets/porcelain-ella-alt-2.webp","alt-3":"./assets/porcelain-ella-alt-3.webp","alt-4":"./assets/porcelain-ella-alt-4.webp","alt-5":"./assets/porcelain-ella-alt-5.webp","alt-6":"./assets/porcelain-ella-alt-6.webp","extra-0a":"./assets/porcelain-ella-extra-0a.webp","extra-0b":"./assets/porcelain-ella-extra-0b.webp","extra-1":"./assets/porcelain-ella-extra-1.webp","extra-2":"./assets/porcelain-ella-extra-2.webp","extra-3":"./assets/porcelain-ella-extra-3.webp","extra-4":"./assets/porcelain-ella-extra-4.webp","extra-5":"./assets/porcelain-ella-extra-5.webp","extra-6":"./assets/porcelain-ella-extra-6.webp","sleep-0":"./assets/porcelain-ella-sleep-0.webp","sleep-1":"./assets/porcelain-ella-sleep-1.webp","sleep-2":"./assets/porcelain-ella-sleep-2.webp","sleep-3":"./assets/porcelain-ella-sleep-3.webp","sleep-4":"./assets/porcelain-ella-sleep-4.webp","sleep-5":"./assets/porcelain-ella-sleep-5.webp","sleep-6":"./assets/porcelain-ella-sleep-6.webp","growth-4-sit":"./assets/porcelain-ella-growth-4-sit.webp","alt-4-sit":"./assets/porcelain-ella-alt-4-sit.webp","extra-4-sit":"./assets/porcelain-ella-extra-4-sit.webp","growth-5-sit":"./assets/porcelain-ella-growth-5-sit.webp","alt-5-sit":"./assets/porcelain-ella-alt-5-sit.webp","extra-5-sit":"./assets/porcelain-ella-extra-5-sit.webp","growth-6-sit":"./assets/porcelain-ella-growth-6-sit.webp","alt-6-sit":"./assets/porcelain-ella-alt-6-sit.webp","extra-6-sit":"./assets/porcelain-ella-extra-6-sit.webp","gown-0-sit":"./assets/porcelain-ella-gown-0-sit.webp","gown-1-sit":"./assets/porcelain-ella-gown-1-sit.webp","gown-2-sit":"./assets/porcelain-ella-gown-2-sit.webp","gown-3-sit":"./assets/porcelain-ella-gown-3-sit.webp","gown-pink-sit":"./assets/porcelain-ella-gown-pink-sit.webp","ella-royal-blue-sit":"./assets/porcelain-ella-ella-royal-blue-sit.webp","ella-royal-violet-sit":"./assets/porcelain-ella-ella-royal-violet-sit.webp","ella-royal-jade-sit":"./assets/porcelain-ella-ella-royal-jade-sit.webp","ella-royal-play-sit":"./assets/porcelain-ella-ella-royal-play-sit.webp","growth-6-dance":"./assets/porcelain-ella-growth-6-dance.webp","alt-6-dance":"./assets/porcelain-ella-alt-6-dance.webp","extra-6-dance":"./assets/porcelain-ella-extra-6-dance.webp","gown-0-dance":"./assets/porcelain-ella-gown-0-dance.webp","gown-1-dance":"./assets/porcelain-ella-gown-1-dance.webp","gown-2-dance":"./assets/porcelain-ella-gown-2-dance.webp","gown-3-dance":"./assets/porcelain-ella-gown-3-dance.webp","gown-pink-dance":"./assets/porcelain-ella-gown-pink-dance.webp","ella-royal-blue-dance":"./assets/porcelain-ella-ella-royal-blue-dance.webp","ella-royal-violet-dance":"./assets/porcelain-ella-ella-royal-violet-dance.webp","ella-royal-jade-dance":"./assets/porcelain-ella-ella-royal-jade-dance.webp","ella-royal-play-dance":"./assets/porcelain-ella-ella-royal-play-dance.webp","bath-4":"./assets/porcelain-ella-bath-4.webp","bath-5":"./assets/porcelain-ella-bath-5.webp","bath-6":"./assets/porcelain-ella-bath-6.webp"});
const porcelainEllaAnchors=Object.freeze({"growth-0":[0.56,0.327,0.24],"growth-1":[0.5,0.376,0.29],"growth-2":[0.51,0.376,0.25],"growth-3":[0.53,0.351,0.28],"growth-4":[0.5,0.316,0.27],"growth-5":[0.48,0.311,0.25],"growth-6":[0.5,0.309,0.25],"alt-0":[0.55,0.327,0.24],"alt-1":[0.5,0.374,0.29],"alt-2":[0.52,0.376,0.25],"alt-3":[0.53,0.351,0.28],"alt-4":[0.5,0.316,0.26],"alt-5":[0.5,0.311,0.24],"alt-6":[0.5,0.309,0.23],"extra-0a":[0.6,0.327,0.25],"extra-0b":[0.58,0.327,0.25],"extra-1":[0.49,0.369,0.29],"extra-2":[0.49,0.353,0.25],"extra-3":[0.54,0.31,0.26],"extra-4":[0.49,0.287,0.25],"extra-5":[0.5,0.286,0.24],"extra-6":[0.48,0.286,0.24],"gown-0":[0.5,0.29,0.21],"gown-1":[0.5,0.29,0.21],"gown-2":[0.5,0.29,0.21],"gown-3":[0.5,0.29,0.21],"gown-pink":[0.5,0.29,0.21],"ella-royal-blue":[0.5,0.29,0.21],"ella-royal-violet":[0.5,0.29,0.21],"ella-royal-jade":[0.5,0.29,0.21],"ella-royal-play":[0.48,0.3,0.23]});
const porcelainEllaNames=Object.freeze({"growth-0":"Пелёнка «Розовый бутон»","alt-0":"Лавандовая пелёнка","extra-0a":"Мятная пелёнка","extra-0b":"Солнечная пелёнка","growth-1":"Розовый комбинезон","alt-1":"Ванильный комбинезон","extra-1":"Персиковый комбинезон","growth-2":"Платьице с цветами","alt-2":"Кремовое платьице","extra-2":"Голубое боди с цветами","growth-3":"Розовое платьице","alt-3":"Лавандовый костюмчик","extra-3":"Сиреневый наряд","growth-4":"Розовая прогулка","alt-4":"Голубой цветочный сад","extra-4":"Мятный сарафан","growth-5":"Розовая корона","alt-5":"Лавандовый праздник","extra-5":"Золотая юбочка с бабочками","growth-6":"Розовое кружево","alt-6":"Сиреневое кружево","extra-6":"Голубое повседневное платье"});
function ellaPorcelainMode(){
 try{return displayCastleTheme()==='porcelain'||getPorcelainMode()===true}catch{return document.body.dataset.castleTheme==='porcelain'}
}
function ellaArtURL(id){
 return ellaPorcelainMode()&&porcelainEllaArts[id]?porcelainEllaArts[id]:STORY_ASSETS[id]||'';
}
function ellaFaceAnchor(id){
 return ellaPorcelainMode()&&porcelainEllaArts[id]?porcelainEllaAnchors[id]:babyFaceAnchors[id];
}
function ellaArtOutfitName(id,name){return ellaPorcelainMode()?porcelainEllaNames[id]||name:name}
const chapters=[
 {id:'living',title:'Гостиная',icon:'📖',intro:'Глава 1. Под пыльными покрывалами скрывалась прекрасная гостиная. {{Hero}} решила вернуть ей прежнее очарование.',opens:'bathroom',clues:[['book',82,46,'Загляни в книжный шкаф',['books']],['sofa',46,61,'Поищи у дивана',['sofa','chair']]]},
 {id:'courtyard',title:'Облачный двор',icon:'🌷',intro:'Глава 2. Между розами шелестел ветер. Вдруг {{Hero}} услышала совсем другой звук — тихий шорох у тропинки.',opens:'kitchen',clues:[['flower',15,58,'Найди звёздочку в цветах',['flowers']],['swing',81,54,'Загляни к качелям',['swing','slide']]]},
 {id:'kitchen',title:'Кухня',icon:'🍓',intro:'Глава 3. В старой кухне ждали своего часа медные миски и чашечки. Скоро здесь запахнет свежим угощением для друзей.',opens:'bedroom',clues:[['cupboard',17,39,'Открой шкаф с угощениями',['kitchencab']],['meal',51,65,'Приготовь вкусное угощение',['table','kettle']]]},
 {id:'bathroom',title:'Ванная',icon:'🫧',intro:'Глава 4. В ванной дрожал солнечный зайчик, а в мыльных пузырях переливались крошечные радуги. Среди них таилась подсказка.',opens:'pillows',clues:[['bubble',55,64,'Найди звёздочку у ванны',['bath','duck']],['rack',24,43,'Открой шкафчик',['bathcab','petcab','pettub']]]},
 {id:'bedroom',title:'Волшебная спальня',icon:'🌙',intro:'Глава 5. За окнами наступал вечер. В спальне зажигались звёзды, и одна из них словно обещала удивительный сон.',opens:'wardrobe',clues:[['cloud',47,40,'Поищи в облачной кроватке',['bed','petbed']],['night',84,46,'Зажги звёздный светильник',['lamp','mobile']]]},
 {id:'pillows',title:'Игровая',icon:'🧸',intro:'Глава 6. Из коридора донёсся весёлый смех. Друзья пришли в игровую, где под крышкой старого сундука ждали игрушки.',opens:'home',clues:[['chest',14,49,'Загляни в сундук',['chest']],['pillow',72,67,'Найди звезду среди подушек',['pillow','mobile']]]},
 {id:'wardrobe',title:'Гардеробная',icon:'👗',intro:'Глава 7. За дверцами шкафа мерцали ленты и ткани. {{Hero}} задумалась, какой наряд выбрать для особенного вечера.',opens:null,clues:[['dress',24,41,'Выбери красивый наряд',[]],['mirror',80,47,'Поищи у зеркальца',['mirror']]]},
 {id:'home',title:'Тронный зал',icon:'🎶',intro:'Глава 8. Пока девочка не подозревала о сюрпризе, друзья готовили зал к первому балу. За дверью уже слышалась музыка.',opens:null,clues:[['fountain',48,46,'Послушай звон фонтана',['fountain']],['dance',78,70,'Найди звезду для бала',['flowers','lamp']]]},
 {id:'nursery',title:'Детская Эллы',icon:'🍼',intro:'Глава 9. Однажды принесли письмо с чудесной вестью: маленькая сестрёнка Элла уже здесь. В замке начиналась новая история.',opens:null,clues:[]}
];
const sideChapters=[{id:'art',title:'Арт-студия',icon:'🎨',intro:'За дверью пахло бумагой и красками. На чистом холсте мог начаться целый новый мир.',module:'art.html'},{id:'sound',title:'Оркестр облаков',icon:'🎵',intro:'В музыкальной комнате звенела первая нота. Даже у самых маленьких зверят здесь найдётся свой голос.',module:'sound.html'},{id:'school',title:'Волшебный класс',icon:'⭐',intro:'Книги на полках хранили множество открытий. Каждая новая страница обещала маленькое чудо.',module:'school.html'}];
chapters.push(...sideChapters.map(({module,...c})=>({...c,opens:null,clues:[]})));
/* True castle studio rooms, with furniture-anchored entry spots. No new module save or currency writes. */
const CASTLE_STUDIO_ROOMS=Object.freeze({
 art:{title:'Арт-студия',intro:'Краски и мольберт ждут художницу.',openAfter:'living',target:'art.html',action:'Рисовать',x:16,y:42,w:28,h:42,icon:'✿'},
 sound:{title:'Звукостудия',intro:'В музыкальной комнате есть рояль и арфа.',openAfter:'kitchen',target:'sound.html',action:'Музицировать',x:79,y:43,w:34,h:38,icon:'♫'},
 school:{title:'Учебный кабинет',intro:'Здесь ждут школьная доска, книги и тайны.',openAfter:'bathroom',target:'school.html',action:'Учиться',x:57,y:40,w:39,h:34,icon:'★'}
});
function castleStudioWasLegacy(){
 try{const raw=JSON.parse(localStorage.getItem('cloudCastle.restoration.v1')||'null');if(raw?.version===1&&raw.rooms?.living)return raw.rooms.living.legacy===true;if(raw)return true;return window.__castleRestoreLegacyAtBoot===true;}catch{return true;}
}
function castleStudioRoomAction(){
 stage.querySelector(':scope>.castleStudioEntry')?.remove();
 if(visiting()||!room||!stage.isConnected||castleRestoreNeeds(room.id))return;
 const id=room.id;let d=CASTLE_STUDIO_ROOMS[id];
 if(id==='kitchen')d={title:'Королевская кухня',target:'culture.html?room=kitchen&from=castle-cook&v=53.65r109-private',action:'Готовить',x:50,y:34,w:12,h:6,icon:'♨'};
 if(!d)return;
 const b=document.createElement('button');b.type='button';b.className='castleStudioEntry';b.dataset.roomEntry=id;b.setAttribute('aria-label',d.action+' — '+d.title);
 b.style.left=d.x+'%';b.style.top=d.y+'%';b.style.width=d.w+'%';b.style.height=d.h+'%';
 const glyph=document.createElement('span');glyph.className='castleStudioEntryIcon';glyph.textContent=d.icon;glyph.setAttribute('aria-hidden','true');
 const text=document.createElement('span');text.textContent=d.action;const badge=document.createElement('span');badge.className='castleStudioBadge';badge.append(glyph,text);b.append(badge);
 for(const e of ['pointerdown','pointermove','pointerup','pointercancel','touchstart','touchend'])b.addEventListener(e,ev=>ev.stopPropagation());
 b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(visiting()||room.id!==id||castleRestoreNeeds(id)||!storySafe())return;putJSON('room',id);const next=new URL(d.target,location.href);if(id==='art')next.searchParams.set('from','castle');if(window===window.top&&new URLSearchParams(location.search).has('standalone')){next.searchParams.set('standalone','1');next.searchParams.set('return',location.pathname.endsWith('game-mobile.html')?'game-mobile.html':'game.html');next.searchParams.set('v','53.65r109-private');}window.CastleLoading.go(next.href);});
 stage.append(b);
}

const ids=new Set(chapters.map(c=>c.id)),byId=new Map(chapters.map(c=>[c.id,c])),allowedClues=new Set(chapters.flatMap(c=>c.clues.map(x=>`${c.id}:${x[0]}`)));
const growth=[{name:'Крошка',days:0,care:0,size:16},{name:'Первые улыбки',days:2,care:2,size:18},{name:'Сидит',days:5,care:4,size:21},{name:'Первые шаги',days:9,care:7,size:22},{name:'Ходит сама',days:15,care:11,size:27},{name:'Малышка',days:23,care:16,size:30},{name:'Маленькая принцесса',days:35,care:24,size:33}];
// The first two indices retain the prior save format. More clothes unlock by age.
const babyExtraNames=['','Персиковый комбинезон','Голубое боди с цветами','Лавандовый костюм','Мятное платье','Кофточка и юбочка','Голубое повседневное платье'];
function outfitOptions(i){
 const base=[['growth-'+i,i===0?'Розовая пелёнка':'Розовый наряд'],['alt-'+i,i===0?'Лавандовая пелёнка':'Другой наряд']];
 if(i===0)return base.concat([['extra-0a','Мятная пелёнка'],['extra-0b','Солнечная пелёнка']]);
 base.push(['extra-'+i,babyExtraNames[i]]);
 if(i===6)base.push(['gown-0','Ледяное сияние'],['gown-1','Лавандовые бабочки'],['gown-2','Золотая сказка'],['gown-3','Изумрудный сад'],['gown-pink','Розовая принцесса'],["ella-royal-blue", "Звёздная лазурь"],["ella-royal-violet", "Аметистовый бал"],["ella-royal-jade", "Жемчужный сад"],["ella-royal-play", "Радуга и игры"]);
 return base;
}
const careKinds=['food','hug','clean','play','sleep'];
 /* CASTLE_ELLA_CARE_JOURNEY_V2 — 13 varied care visits across six growth transitions. */
 const ellaGrowthPlan=[
  [['food','hug','sleep']],
  [['food','clean','hug'],['play','hug','sleep']],
  [['food','play','clean'],['play','hug','sleep']],
  [['play','food','hug'],['clean','play','sleep']],
  [['food','clean','play'],['hug','play','sleep'],['food','play','hug']],
  [['food','clean','play'],['hug','play','sleep'],['food','play','hug']],
  []
 ];
 const ellaCareIcons={food:'🥣',hug:'💗',clean:'🫧',play:'🧸',sleep:'🌙'};
 const ellaCareWords={food:'Покормить',hug:'Обнять',clean:'Умыть',play:'Поиграть',sleep:'Уложить спать'};
 function ellaJourneyNew(age,legacy=age){return {v:2,age,round:0,care:[],activities:[],legacyEligible:Math.max(age,Math.min(6,legacy||0))};}
 function ellaLegacyEligibility(b,now){
  // Preserve growth already earned by an older installation, without using
  // wall time again once the new care journey has started.
  const days=Math.max(0,(now-b.born)/DAY_MS),care=Object.values(b.days).filter(x=>x.length>=3).length;
  let i=stageOf(b,now);for(let j=i+1;j<growth.length;j++)if(days>=growth[j].days&&care>=growth[j].care)i=j;return i;
 }
 function ellaJourneyLoad(b,raw,now){
  const age=stageOf(b,now);
  if(!raw||raw.v!==2)return ellaJourneyNew(age,ellaLegacyEligibility(b,now));
  const result=ellaJourneyNew(age,Number.isInteger(raw.legacyEligible)?raw.legacyEligible:age),plan=ellaGrowthPlan[age];
  if(age>=6||raw.age!==age)return result;
  result.round=Math.max(0,Math.min(plan.length-1,Number.isInteger(raw.round)?raw.round:0));
  const wanted=plan[result.round],need=ellaJourneyNeed(age,result.round);
  result.care=[...new Set((Array.isArray(raw.care)?raw.care:[]).filter(k=>wanted.includes(k)))];
  result.activities=[...new Set((Array.isArray(raw.activities)?raw.activities:[]).filter(k=>typeof k==='string'&&k.length<=120&&/^(room|object):/.test(k)))].slice(0,need);
  return result;
 }
 function ellaJourney(b){return b.careJourney||(b.careJourney=ellaJourneyNew(stageOf(b,nowSafe())));}
 function ellaJourneyNeed(age,round){return age>=4&&round>0?3:2;}
 function ellaJourneyPlan(b){const j=ellaJourney(b);return ellaGrowthPlan[j.age]?.[j.round]||[];}
 function ellaJourneyCareReady(b){const j=ellaJourney(b),plan=ellaJourneyPlan(b);return j.age<6&&plan.length>0&&plan.every(k=>j.care.includes(k));}
 function ellaJourneyDone(b){
  const j=ellaJourney(b);return ellaJourneyCareReady(b)&&j.activities.length>=ellaJourneyNeed(j.age,j.round)&&j.activities.some(k=>k.startsWith('object:'));
 }
 function ellaJourneySettle(b){
  if(!ellaJourneyDone(b))return;
  const j=ellaJourney(b);if(j.round+1<ellaGrowthPlan[j.age].length){j.round++;j.care=[];j.activities=[];}
 }
 function ellaJourneyRecord(b,kind){
  const j=ellaJourney(b);if(j.age>=6||ellaJourneyCareReady(b)||!ellaJourneyPlan(b).includes(kind)||j.care.includes(kind))return;
  j.care.push(kind);ellaJourneySettle(b);
 }
 function ellaJourneyActivity(key){
  const b=story?.baby;if(!b||visiting()||!storySafe()||room.id==='nursery')return;
  const j=ellaJourney(b);if(!ellaJourneyCareReady(b)||j.age>=6||j.activities.includes(key))return;
  const n=ellaJourneyNeed(j.age,j.round);
  // A pair of room transitions is not enough: at least one real object must
  // be played with. Keep the final slot open for an object if needed.
  if(j.activities.length>=n||(key.startsWith('room:')&&j.activities.length>=n-1&&!j.activities.some(k=>k.startsWith('object:'))))return;
  j.activities.push(key);ellaJourneySettle(b);writeStory();
 }
 let ellaJourneyLastRoom=null,ellaJourneyPress=null;
 function ellaJourneyRoom(id){
  if(!id||id===ellaJourneyLastRoom)return;
  if(ellaJourneyLastRoom!==null)ellaJourneyActivity('room:'+id);
  ellaJourneyLastRoom=id;
 }
 function ellaJourneyBadge(b){
  let n=stage.querySelector('.ellaGrowthVisitHint');const j=ellaJourney(b);
  if(j.age>=6||magicReady(b,nowSafe())){n?.remove();return;}
  if(!n){n=el('div','ellaGrowthVisitHint');n.setAttribute('role','status');stage.append(n);}
  const title='Элла · '+(j.age+1)+'/7 · Забота '+(j.round+1)+'/'+ellaGrowthPlan[j.age].length;
  const plan=ellaJourneyPlan(b),careOK=ellaJourneyCareReady(b),need=ellaJourneyNeed(j.age,j.round);
  const text=careOK?'🏰 Поиграй в замке '+j.activities.length+'/'+need:plan.map(k=>ellaCareIcons[k]+(j.care.includes(k)?' ✓':'')).join('  ');
  const hint=careOK?'После заботы поиграй с разными предметами замка: '+j.activities.length+' из '+need:plan.map(k=>ellaCareWords[k]+(j.care.includes(k)?' сделано':'')).join(', ');
  if(n.dataset.status!==title+'|'+text){n.dataset.status=title+'|'+text;const a=el('small'),z=el('strong');a.textContent=title;z.textContent=text;n.replaceChildren(a,z);n.setAttribute('aria-label',title+'. '+hint);}
 }
 function ellaJourneyTarget(e){
  if(!e.isTrusted||!(e.target instanceof Element))return null;
  const n=e.target.closest('[data-word],[data-pet],[data-story-clue],.toyFriend,.playRestNest,[data-toy]');
  if(!n||!stage.contains(n)||n.disabled||n.getAttribute('aria-disabled')==='true'||!n.getClientRects().length||n.closest('.dragonNest,.dragonSpot,.dragonRoost'))return null;
  const k=n.dataset.pet||n.dataset.storyClue||n.dataset.key||n.dataset.word||n.dataset.id||n.dataset.toy||n.getAttribute('aria-label');
  return k?('object:'+room.id+':'+k).slice(0,120):null;
 }

const dayKey=now=>{const d=new Date(now);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const nowSafe=()=>Date.now();
function blankStory(){return {version:1,seenIntro:false,found:[],baby:null};}
function completed(st,id){return (byId.get(id)?.clues||[]).every(x=>st.found.includes(id+':'+x[0]));}
function castleArtRoomReady(){try{const r=JSON.parse(localStorage.getItem('cloudCastle.restoration.v1')||'null');return r?.version===1&&r.rooms?.living?.clean===true;}catch{return false;}}
/* R12: natural paths from genuine completed activities, not hidden pixel hunting. Existing star/unlock routes still work. */
function r12RoomMilestone(k){try{return /^\d+$/.test(localStorage.getItem('cloudCastle.storyMilestone.v1.'+k)||'')}catch{return false}}
function priorOpenedRoomsR21(st){const open=new Set(['courtyard','living']);let change=true;while(change){change=false;
 if(open.has('living')&&castleArtRoomReady()&&friendIsKnown('prince0')&&!open.has('kitchen')){open.add('kitchen');change=true;}
 if(open.has('kitchen')&&r12RoomMilestone('cook')&&friendIsKnown('lady2')&&!open.has('bathroom')){open.add('bathroom');change=true;}
 for(const c of chapters)if(open.has(c.id)&&c.opens&&(c.id!=='courtyard'||window.__castleRestoreCanOpenFromCourtyard())&&completed(st,c.id)&&!open.has(c.opens)&&(c.opens!=='home'||friendHallAllowed(st,open))){open.add(c.opens);change=true;}}if(open.has('wardrobe')&&open.has('home')&&completed(st,'wardrobe')&&completed(st,'home'))open.add('nursery');for(const [id,d] of Object.entries(CASTLE_STUDIO_ROOMS))if(castleStudioWasLegacy()||completed(st,d.openAfter)||(id==='art'&&castleArtRoomReady())||(id==='sound'&&open.has('kitchen')&&r12RoomMilestone('cook')))open.add(id);return open;}
/* R21 story progression: preserve previously earned room access before enforcing new gates.
   This independent key never edits the saved story, clue list, friend list, pet or Ella state. */
const ROOM_GATE_R21='cloudCastle.storyRoomGate.v1';
let roomGateR21=null,roomGateCalendarR21=null;
// A castle day follows the local civil calendar, not 24 hours of play.
// Preserve a monotonic high-water date and all already open rooms.
const ROOM_GATE_DAY_R21=Object.freeze({courtyard:1,living:1,art:1,kitchen:1,bathroom:2,bedroom:2,sound:2,pillows:3,wardrobe:3,school:3,home:4,nursery:4});
function roomGateR21CivilDay(d=new Date()){
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function roomGateR21Calendar(stored){
 const today=roomGateR21CivilDay(),old=stored?.calendar;
 if(old&&Number.isSafeInteger(old.startDay)&&Number.isSafeInteger(old.maxDay)&&old.maxDay>=old.startDay){
  return {startDay:old.startDay,maxDay:Math.max(old.maxDay,today)};
 }
 return {startDay:today,maxDay:today};
}
function roomGateR21Write(){
 try{localStorage.setItem(ROOM_GATE_R21,JSON.stringify({v:1,opened:[...roomGateR21],calendar:roomGateCalendarR21}))}catch{}
}
function roomGateR21Read(){
 if(roomGateR21)return roomGateR21;
 let stored=null,oldStory=null;
 try{stored=JSON.parse(localStorage.getItem(ROOM_GATE_R21)||'null');oldStory=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
 roomGateCalendarR21=roomGateR21Calendar(stored);
 if(stored?.v===1&&Array.isArray(stored.opened))roomGateR21=new Set(stored.opened.filter(k=>ids.has(k)));
 else{
  // Existing installs retain the exact access they had on the old progression rules.
  roomGateR21=oldStory&&Array.isArray(oldStory.found)?priorOpenedRoomsR21(oldStory):new Set();
 }
 if(!stored?.calendar||stored.calendar.startDay!==roomGateCalendarR21.startDay||stored.calendar.maxDay!==roomGateCalendarR21.maxDay)roomGateR21Write();
 return roomGateR21;
}
function roomGateR21Day(){
 roomGateR21Read();
 const today=roomGateR21CivilDay();
 if(today>roomGateCalendarR21.maxDay){roomGateCalendarR21.maxDay=today;roomGateR21Write()}
 return Math.max(1,Math.min(4,roomGateCalendarR21.maxDay-roomGateCalendarR21.startDay+1));
}
function roomGateR21VisibleChapters(open){
 // Show the rooms already explored and just one mystery door. No artwork or
 // labels of later chapters are shown before they are earned.
 const available=chapters.filter(c=>open.has(c.id));
 const next=chapters.find(c=>!open.has(c.id)&&(ROOM_GATE_DAY_R21[c.id]||1)<=roomGateR21Day())||chapters.find(c=>!open.has(c.id));
 return next?[...available,next]:available;
}
function roomGateR21Clean(id){
 try{const r=JSON.parse(localStorage.getItem('cloudCastle.restoration.v1')||'null');
 const room=r?.version===1?r.rooms?.[id]:null;return room?.clean===true||room?.legacy===true||window.__castleRestoreFailOpen===true;
 }catch{return window.__castleRestoreFailOpen===true}
}
function openedRooms(st){
 const saved=roomGateR21Read(),open=new Set(['living',...saved]);
 const allFound=(id)=>completed(st,id);
 const clean=(id)=>roomGateR21Clean(id);
 const cook=()=>r12RoomMilestone('cook');
 let changed=true;
 function unlock(id,condition){if(condition&&(ROOM_GATE_DAY_R21[id]||1)<=roomGateR21Day()&&!open.has(id)){open.add(id);changed=true}}
 while(changed){changed=false;
  unlock('courtyard',open.has('living')&&(clean('living')||window.__castleRestoreCanOpenFromCourtyard()));
  unlock('art',open.has('living')&&clean('living'));
  unlock('kitchen',open.has('living')&&clean('living')&&friendIsKnown('prince0'));
  unlock('bathroom',open.has('kitchen')&&clean('kitchen')&&cook()&&friendIsKnown('lady2'));
  unlock('bedroom',open.has('kitchen')&&clean('kitchen')&&cook()&&allFound('kitchen'));
  unlock('pillows',open.has('bathroom')&&clean('bathroom')&&allFound('bathroom'));
  unlock('wardrobe',open.has('bedroom')&&clean('bedroom')&&allFound('bedroom'));
  unlock('sound',open.has('kitchen')&&clean('kitchen')&&cook());
  unlock('school',open.has('bathroom')&&clean('bathroom')&&allFound('bathroom'));
  unlock('home',open.has('pillows')&&clean('pillows')&&allFound('pillows')&&open.has('wardrobe')&&clean('wardrobe')&&friendHallAllowed(st,open));
  unlock('nursery',open.has('wardrobe')&&open.has('home')&&allFound('wardrobe')&&allFound('home'));
 }
 if([...open].some(id=>!saved.has(id))){for(const id of open)saved.add(id);roomGateR21Write()}
 return open;
}

function newBaby(now){return {born:now,days:{},last:{food:now,hug:now,clean:now,play:now,sleep:now},outfits:{},asleep:false,sleepAt:0,everStage:0,following:false,careJourney:ellaJourneyNew(0),growthCelebrations:[]};}
function cleanStory(data,now){const st=blankStory();if(!data||typeof data!=='object')return st;st.seenIntro=data.seenIntro===true;st.found=[...new Set(Array.isArray(data.found)?data.found.filter(k=>allowedClues.has(k)):[])];if(window.CastlePlaytestR34&&!window.CastlePublicR96){st.seenIntro=true;st.found=[...allowedClues];}const b=data.baby;if(openedRooms(st).has('nursery')&&b&&Number.isFinite(b.born)&&b.born>0){const baby=newBaby(Math.min(now,b.born));for(const [date,actions] of Object.entries(b.days||{}).slice(-180))if(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Array.isArray(actions))baby.days[date]=[...new Set(actions.filter(k=>careKinds.includes(k)))];for(const k of careKinds)if(Number.isFinite(b.last?.[k]))baby.last[k]=Math.min(now,b.last[k]);for(let i=0;i<7;i++){const n=b.outfits?.[i];if(Number.isInteger(n)&&n>=0&&n<outfitOptions(i).length)baby.outfits[i]=n;}baby.asleep=b.asleep===true;baby.sleepAt=Math.min(now,Number(b.sleepAt)||0);baby.everStage=Math.max(0,Math.min(6,Number.isInteger(b.everStage)?b.everStage:0));baby.following=b.following===true&&baby.everStage>=4&&!baby.asleep;baby.careJourney=ellaJourneyLoad(baby,b.careJourney,now);baby.growthCelebrations=Array.isArray(b.growthCelebrations)?[...new Set(b.growthCelebrations.filter(i=>Number.isInteger(i)&&i>=0&&i<=baby.everStage))]:Array.from({length:baby.everStage+1},(_,i)=>i);st.baby=baby;}return st;}
function eligibleStage(b,now){if(!b)return 0;const age=stageOf(b,now),j=ellaJourney(b);if(age>=6)return age;return j.legacyEligible>age||ellaJourneyDone(b)&&j.round+1===ellaGrowthPlan[age].length?age+1:age;}
function stageOf(b,now){return b?Math.max(0,Math.min(6,b.everStage||0)):0;}
function magicReady(b,now){return !!b&&eligibleStage(b,now)>stageOf(b,now);}
function revealNextStage(b,now){if(!magicReady(b,now))return false;const legacy=ellaJourney(b).legacyEligible;b.everStage=stageOf(b,now)+1;b.careJourney=ellaJourneyNew(b.everStage,legacy);return true;}
function recordCare(b,kind,now,journeyKind=kind){if(!careKinds.includes(kind))return null;b.last[kind]=now;const key=dayKey(now),actions=b.days[key]??=[];if(now>=b.born&&!actions.includes(kind))actions.push(kind);ellaJourneyRecord(b,journeyKind);return stageOf(b,now);}
function nannyNeed(p,requested,sleeping,state){if(!p||p.bellySleep||sleeping||['sleep','nap'].includes(state))return null;if(p.tummySad)return 'tummy';return ['food','wash','yard','hug','sleep'].includes(requested)?requested:null;}
function nannySleepPlan(bed,nestCount,bedroomOpen,resident){if(bedroomOpen){for(let i=0;i<nestCount;i++)if(!bed.pets?.[i])return {room:'bedroom',slot:i};}return {room:overflowRestRoom(),slot:'yard'};}
function readStory(){try{return cleanStory(JSON.parse(localStorage.getItem(KEY)||'null'),nowSafe());}catch{return blankStory();}}
let story=readStory(),nurseryRun=0,nurseryBusy=false,babyTimer=0,sceneReactionTimer=0,storyIntroTimer=0,magicCue=-1;
/* Inserted inside the 53.65r4 story module, after story initialization. This layer writes ONLY restoration state. */
const CASTLE_RESTORE_KEY='cloudCastle.restoration.v1';
const CASTLE_RESTORE_BOOT=window.__castleRestoreLegacyAtBoot;
const CASTLE_RESTORE_TASKS=Object.freeze({
 living:['web','win','cover','dust','paper','pillow'],
 kitchen:['web','win','crumb','apple','paper','dust'],
 bathroom:['web','glass','water','water2','paper','ribbon'],
 bedroom:['web','win','cover','pillow','dust'],
 pillows:['web','dust','teddy','pillow','paper','ribbon'],
 wardrobe:['web','mirror','dust','ribbon','ribbon2','paper'],
 nursery:['web','win','dust','teddy','pillow','paper'],
 art:['web','dust','paper','ribbon','water'],
 sound:['web','dust','paper','ribbon','dust2'],
 school:['web','dust','paper','ribbon','dust2']
});
const CASTLE_RESTORE_DIR='./assets/restoration-v21/';
let castleRestoreState=null,castleRestoreModal=null,castleRestoreStorageOK=true;
function castleRestoreSupported(id){return Object.prototype.hasOwnProperty.call(CASTLE_RESTORE_TASKS,id)}
function castleRestoreRecord(id,record={}){
 const all=CASTLE_RESTORE_TASKS[id]||[],valid=new Set(all);
 let removed=[...new Set((Array.isArray(record?.removed)?record.removed:[]).filter(x=>valid.has(x)))];
 const clean=record?.legacy===true||record?.clean===true||all.every(t=>removed.includes(t));
 if(clean)removed=all.slice();
 return {removed,clean,legacy:record?.legacy===true,successSeen:record?.successSeen===true||record?.legacy===true};
}
function castleRestoreWrite(){
 if(!castleRestoreState||!castleRestoreStorageOK)return;
 try{localStorage.setItem(CASTLE_RESTORE_KEY,JSON.stringify(castleRestoreState))}catch{castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true}
}
function castleRestoreInit(){
 if(castleRestoreState)return castleRestoreState;
 let raw=null;try{raw=JSON.parse(localStorage.getItem(CASTLE_RESTORE_KEY)||'null')}catch{castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true}
 // Unknown version or unreadable local storage must be non-blocking for returning players.
 if(raw&&raw.version!==1){castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true;}
 const valid=raw?.version===1&&raw.rooms&&typeof raw.rooms==='object'&&!Array.isArray(raw.rooms);
 const legacy=CASTLE_RESTORE_BOOT!==false||!castleRestoreStorageOK;
 castleRestoreState={version:1,rooms:{}};
 if(valid){for(const [id,r] of Object.entries(raw.rooms)){if(castleRestoreSupported(id))castleRestoreState.rooms[id]=castleRestoreRecord(id,r)}}
 for(const id of openedRooms(story))if(castleRestoreSupported(id)&&!Object.hasOwn(castleRestoreState.rooms,id))castleRestoreState.rooms[id]=castleRestoreRecord(id,!valid&&legacy&&!CASTLE_STUDIO_ROOMS[id]?{legacy:true,clean:true}:{});
 castleRestoreWrite();return castleRestoreState;
}
function castleRestoreSync(){
 const state=castleRestoreInit();
 if(!castleRestoreStorageOK)return state;
 let changed=false;
 for(const id of openedRooms(story))if(castleRestoreSupported(id)&&!Object.hasOwn(state.rooms,id)){state.rooms[id]=castleRestoreRecord(id);changed=true}
 if(changed)castleRestoreWrite();
 return state;
}
function castleRestoreNeeds(id){
 if(!castleRestoreSupported(id)||visiting())return false;
 const s=castleRestoreSync();
 return castleRestoreStorageOK&&Object.hasOwn(s.rooms,id)&&!s.rooms[id].clean;
}
function castleRestoreRemoveMat(){
 stage?.querySelector(':scope>.castleRestoreMat')?.remove();
 document.getElementById('castleRestorePrompt')?.remove();
}
// CASTLE_RESTORE_FULLSCREEN_V10: one automatic story scene per new room visit.
let castleRestoreAutoRoom=null,castleRestoreAutoSequence=0;
function castleRestoreSceneBusy(){
 if(!storySafe())return true;
 // Let a chapter, meeting or other actual modal finish before beginning the restoration story.
 for(const el of document.querySelectorAll('dialog[open],[role="dialog"][aria-modal="true"],.castleTransit:not([hidden])')){
  if(el.id==='castleRestoreDialog'||el.closest('#castleRestoreDialog'))continue;
  if(!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')continue;
  return true;
 }
 return false;
}
function castleRestoreAutoEnter(id){
 if(id===castleRestoreAutoRoom)return;
 castleRestoreAutoRoom=id;const seq=++castleRestoreAutoSequence;
 if(!id||!castleRestoreSupported(id)||!castleRestoreNeeds(id))return;
 const attempt=()=>{
  if(seq!==castleRestoreAutoSequence||id!==room?.id||visiting()||!castleRestoreNeeds(id)||castleRestoreModal)return;
  if(!story.seenIntro||castleRestoreSceneBusy()){setTimeout(attempt,200);return;}
  castleRestoreOpen(id);
 };
 // First render and any preceding narrative gets a chance to settle.
 setTimeout(attempt,450);
}
function castleRestoreMount(){
 if(!stage?.isConnected||!room||visiting()){
  castleRestoreAutoEnter(null);
  castleRestoreRemoveMat();
  if(castleRestoreModal)castleRestoreClose();
  return;
 }
 if(castleRestoreModal&&castleRestoreModal.id!==room.id)castleRestoreClose();
 const id=room.id;
 castleRestoreAutoEnter(id);
 if(!castleRestoreNeeds(id)){castleRestoreRemoveMat();return;}
 // Do not place dirt over a user-provided portrait/photo, and do not touch its data.
 // The painted old-room scene is a non-destructive story overlay.
 let mat=stage.querySelector(':scope>.castleRestoreMat');
 if(!mat||mat.dataset.room!==id){
  mat?.remove(); mat=document.createElement('div');mat.className='castleRestoreMat';mat.dataset.room=id;mat.setAttribute('aria-label','Старая комната до уборки');
  const img=document.createElement('img');img.src=CASTLE_RESTORE_DIR+'dirty-'+id+'.webp';img.alt='Пыльная комната, в которой нужно навести порядок';img.draggable=false;
  // A missing unpublished asset must not trap a child. Revert to actual room and preserve old clue access.
  img.addEventListener('error',()=>{if(mat.isConnected){castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true;castleRestoreRemoveMat()}},{once:true});
  const fade=document.createElement('i');fade.className='castleRestoreMatFade';
  mat.append(img,fade);for(const ev of ['pointerdown','pointermove','pointerup','pointercancel','click','touchstart','touchend'])mat.addEventListener(ev,e=>{e.stopPropagation()});
  stage.append(mat);
 }
 let button=document.getElementById('castleRestorePrompt');if(!button){button=document.createElement('button');button.id='castleRestorePrompt';button.type='button';button.textContent='Убрать комнату';document.body.append(button);button.addEventListener('click',()=>castleRestoreOpen(room.id));}
 button.dataset.room=id;const record=castleRestoreState.rooms[id];button.textContent=record.removed.length?'Продолжить уборку':'Убрать комнату';
}
function castleRestoreToken(){try{return Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(36)).join('-')}catch{return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}}
function castleRestoreOpen(id){
 if(castleRestoreModal||!castleRestoreNeeds(id)||room.id!==id||!storySafe())return false;
 const token=castleRestoreToken(),dialog=document.createElement('div');dialog.id='castleRestoreDialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Восстановление комнаты');
 const frame=document.createElement('iframe');frame.className='castleRestoreFrame';frame.title='Интерактивная уборка комнаты';
 const close=document.createElement('button');close.id='castleRestoreClose';close.type='button';close.textContent='В замок';close.setAttribute('aria-label','Вернуться в замок');
 dialog.append(frame,close);document.body.append(dialog);castleRestoreModal={id,token,dialog,frame,ready:false};
 close.onclick=castleRestoreClose;const u=new URL('restoration-room.html',location.href);u.searchParams.set('integrated','1');u.searchParams.set('room',id);u.searchParams.set('token',token);window.CastleLoading.watchFrame(frame,dialog,'corridor-domestic',castleRestoreClose);frame.src=u.href;
 frame.addEventListener('error',()=>{if(castleRestoreModal?.token===token){castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true;castleRestoreClose()}},{once:true});
 // Loading timeout is NOT gameplay timing: a missing/blocked file should never stop the castle.
 castleRestoreModal.loading=setTimeout(()=>{if(castleRestoreModal?.token===token&&!castleRestoreModal.ready){castleRestoreStorageOK=false;window.__castleRestoreFailOpen=true;castleRestoreClose()}},15000);
 close.focus();return true;
}
function castleRestoreClose(){
 const modal=castleRestoreModal;if(!modal)return;
 const record=castleRestoreState?.rooms[modal.id];if(record?.clean){record.successSeen=true;castleRestoreWrite();if(modal.id==='living')storyMilestone('livingClean');}
 clearTimeout(modal.loading);castleRestoreModal=null;modal.dialog.remove();
 if(room?.id===modal.id){castleRestoreMount();if(record?.clean){syncStoryUI();}if(modal.id==='nursery'&&record?.clean)paint();else castleStudioRoomAction();}
}
window.addEventListener('keydown',e=>{if(castleRestoreModal&&e.key==='Escape'){e.preventDefault();e.stopPropagation();castleRestoreClose();}},true);
window.addEventListener('message',event=>{
 const modal=castleRestoreModal,msg=event.data;if(!modal||event.source!==modal.frame.contentWindow||!msg||typeof msg!=='object'||msg.token!==modal.token||msg.room!==modal.id)return;
 if(location.protocol!=='file:'&&event.origin!==location.origin)return;
 const target=location.protocol==='file:'?'*':location.origin;
 if(msg.type==='castle-restoration-ready'){
  modal.ready=true;clearTimeout(modal.loading);
  modal.frame.contentWindow.postMessage({type:'castle-restoration-init',room:modal.id,token:modal.token,record:castleRestoreState.rooms[modal.id]},target);return;
 }
 if(!modal.ready)return;
 if(msg.type==='castle-restoration-progress'){
  const record=castleRestoreState.rooms[modal.id];if(!record||!Array.isArray(msg.removed))return;
  const valid=new Set(CASTLE_RESTORE_TASKS[modal.id]);for(const x of msg.removed){if(valid.has(x)&&!record.removed.includes(x))record.removed.push(x)}
  record.clean=CASTLE_RESTORE_TASKS[modal.id].every(x=>record.removed.includes(x));if(record.clean&&msg.successSeen===true)record.successSeen=true;
  castleRestoreWrite();
 }else if(msg.type==='castle-restoration-close'){
  castleRestoreClose();
 }
});
/* Debug summary is read-only and does not expose pet/friend state. */
window.CastleRestoration=Object.freeze({version:1,state:()=>JSON.parse(JSON.stringify(castleRestoreSync())),needs:castleRestoreNeeds,active:()=>castleRestoreModal?.id||null});

function writeStory(){try{localStorage.setItem(KEY,JSON.stringify(story));}catch{}}
function storyOpen(id){return !ids.has(id)||openedRooms(story).has(id);}
function storySafe(){return typeof room!=='undefined'&&!visiting()&&shade.hidden&&!roomTransition&&!!stage.isConnected;}
const useArt=(id,alt='')=>{const img=el('img');img.src=ellaArtURL(id);img.alt=alt;img.draggable=false;img.decoding='async';return img};
function storyChime(){if(prefs.fx)try{tone('hello')}catch{}}
function chapterArt(c){if(CASTLE_STUDIO_ROOMS[c.id]){const img=el('img');img.src=generatedScenery(c.id,displayCastleTheme())?.url||'./assets/restoration-v21/clean-'+c.id+'.webp';img.alt=c.title;img.draggable=false;return img;}if(castleStoryArtURL(c.id))return castleStoryArtPicture(c.id,c.title);if(c.id==='zoo'){const img=el('img');img.src='./assets/zoo-mammoth.webp';img.alt=c.title;img.draggable=false;img.decoding='async';return img;}return useArt('chapter-'+c.id,c.title);}
function clearNursery(){nurseryResetCarry();ellaSelectedMeal=null;ellaClearPlaypen();if(typeof quietReaction==='function')quietReaction();heroFeelUntil=0;babyFeelUntil=0;nurseryRun++;nurseryBusy=false;clearInterval(babyTimer);babyTimer=0;clearTimeout(sceneReactionTimer);}
function glimmer(c,k){const b=makeButton('storyGlimmer',k[3],'✧');b.dataset.storyClue=c.id+':'+k[0];b.style.left=k[1]+'%';b.style.top=k[2]+'%';b.title=k[3];b.addEventListener('pointerdown',ev=>{ev.stopPropagation();});b.addEventListener('pointerup',ev=>{ev.stopPropagation();});b.addEventListener('click',ev=>{ev.stopPropagation();claim(c.id,k[0],b);});return b;}
function storyNotice(text,chapter){document.querySelector('.storyNotice')?.remove();const n=el('div','storyNotice');n.setAttribute('role','status');if(chapter)n.append(chapterArt(chapter));const span=el('strong');span.textContent=text;n.append(span);document.body.append(n);setTimeout(()=>n.remove(),3300);}
function syncStoryUI(){const open=openedRooms(story);const b=$("#storyBookButton");if(b){b.hidden=visiting();b.setAttribute('aria-label',`Книга сказки. Открыто комнат: ${open.size} из 12`);b.querySelector('small').textContent=open.size+'/12';}const dots=$('#dots');if(dots&&!visiting()){dots.replaceChildren();for(const id of chapters.map(c=>c.id).filter(x=>open.has(x))){dots.append(el('i',id===room.id?'on':''));}}}
function claim(roomId,key,origin=null){if(!storySafe()||room.id!==roomId||!storyOpen(roomId)||castleRestoreNeeds(roomId))return false;const full=roomId+':'+key;if(!allowedClues.has(full)||story.found.includes(full))return false;const before=openedRooms(story);story.found.push(full);const after=openedRooms(story);writeStory();const node=stage.querySelector('[data-story-clue="'+full+'"]');if(node){burst(parseFloat(node.style.left),parseFloat(node.style.top),'star');node.remove();}else if(origin?.isConnected)fromNode(origin,'star');const newest=[...after].find(x=>!before.has(x));if(newest){storyChime();storyNotice('Новая глава: '+byId.get(newest).title+' ✧',byId.get(newest));}else{if(prefs.fx)tone('tap');storyNotice('Звёздочка найдена!');}syncStoryUI();friendProgressSync(story.found,openedRooms(story));return true;}
function eventClue(elm){if(!elm?.dataset?.word||prefs.speech&&elm.dataset.word==='princess')return;const c=byId.get(room.id);if(!c)return;for(const k of c.clues)if(k[4].includes(elm.dataset.word)&&!story.found.includes(c.id+':'+k[0])){claim(c.id,k[0],elm);break;}}
function openStoryBook(){if(!storySafe())return;openPanel('journey','Книга облачных тайн');const open=openedRooms(story),head=el('div','journeyHead'),heading=el('strong');heading.textContent='✨ '+open.size+' из 12';const noteEl=el('span');noteEl.textContent='Найди звёздочки в открытых комнатах.';head.append(heading,noteEl);panel.append(head,freeLifeControls());const list=el('div','journeyGrid');for(const c of roomGateR21VisibleChapters(open)){const b=makeButton('journeyCard'+(open.has(c.id)?' journeyOpen':' journeyLocked'),open.has(c.id)?'Войти: '+c.title:'Закрытая тайная дверь');const art=el('span','journeyPic');if(open.has(c.id))art.append(chapterArt(c));else{art.classList.add('journeyDoor');art.append(useArt('chapter-door',''));const lock=el('span','journeyLock');lock.textContent='🔒';art.append(lock);}const label=el('strong');label.textContent=open.has(c.id)?c.title:'Тайная дверь';b.append(art,label);if(open.has(c.id)){const stars=el('span','journeyStars');stars.textContent=c.clues.length?c.clues.map(k=>story.found.includes(c.id+':'+k[0])?'★':'☆').join(' '):'♡';b.append(stars);b.onclick=()=>openChapter(c);}else{b.onclick=()=>{const prev=chapters.find(x=>x.opens===c.id);noteEl.textContent=(ROOM_GATE_DAY_R21[c.id]||1)>roomGateR21Day()?'Эта тайная дверь откроется в один из следующих дней. Пока можно играть в открытых комнатах.':c.id==='home'&&!friendLegacyHallAccess?'Сначала познакомься с друзьями и закончи главу гардеробной.':prev?'Поищи звёздочки: '+prev.title+'.':c.id==='nursery'?'Собери звёзды в гардеробной и на балу.':c.id==='art'?'Сначала наведи уют в гостиной.':CASTLE_STUDIO_ROOMS[c.id]?'Продолжай сказку: '+byId.get(CASTLE_STUDIO_ROOMS[c.id].openAfter).title+'.':'Открывай другие двери.';b.classList.remove('storyShake');void b.offsetWidth;b.classList.add('storyShake');};}list.append(b);}panel.append(list);friendEncounterBook(panel);friendBallBook(panel);friendStoryJournal(panel);}
function openChapter(c){if(!storyOpen(c.id))return;openPanel('chapter',c.title);const fig=el('div','storyChapter'),pic=el('div'),lay=el('div');pic.append(chapterArt(c));const caption=el('p');caption.textContent=CastleHeroName.text(c.intro);const buttons=el('div','storyChapterActions'),back=makeButton('storyChapterBack','Назад к книге','↶'),enter=makeButton('storyChapterEnter','Войти в комнату','🚪 Войти');back.onclick=()=>{closePanel();openStoryBook();};enter.onclick=()=>{closePanel();if(c.module){window.CastleLoading.go(new URL(c.module,location.href).href);return;}const target=rooms.find(x=>x.id===c.id);if(target&&target.id!==room.id)travelRoom(target);};buttons.append(back,enter);lay.append(caption,buttons);fig.append(pic,lay);panel.append(fig);activateStoryCinema(fig,pic,lay,()=>enter.click());}
function showIntro(){if(!storySafe()||story.seenIntro||location.hash.startsWith('#visit='))return;openPanel('journeyIntro','Сказка начинается…');const card=el('div','storyChapter'),pic=el('div'),caption=el('div');pic.append(castleStoryArtPicture('arrival','Карета у старого замка'));const t=el('p');t.textContent='Там, где облака касаются гор, остановилась маленькая карета. За розовым садом стоял забытый замок. В окнах темно. Какие тайны он хранит?';const f=el('form','heroNameFirstForm');f.noValidate=true;const label=el('label');label.htmlFor='firstHeroName';label.textContent='Как зовут твою героиню?';const input=el('input');input.id='firstHeroName';input.type='text';input.maxLength=48;input.autocomplete='off';input.autocapitalize='words';input.placeholder='Придумай сказочное имя';input.value=CastleHeroName.get();const hint=el('small');hint.textContent='Можно оставить пустым. Имя останется на этом устройстве.';const notice=el('p','namesNotice');notice.setAttribute('role','status');const b=makeButton('storyChapterEnter','Начать исследовать','✨ Войти в замок');b.type='submit';f.append(label,input,hint,notice,b);f.addEventListener('submit',e=>{e.preventDefault();if(!CastleHeroName.set(input.value)){notice.textContent='Имя до 24 букв или цифр, можно пробел и дефис.';input.focus();return;}showCastleEntranceR26();});caption.append(t,f);card.append(pic,caption);panel.append(card);activateStoryCinema(card,pic,caption,finishCastleIntroR26);}
function finishCastleIntroR26(){story.seenIntro=true;writeStory();closePanel();const target=rooms.find(r=>r.id==='living');if(target&&room.id!==target.id)travelRoom(target);}
function showCastleEntranceR26(){openPanel('journeyEntrance','За дверями замка');const card=el('div','storyChapter'),pic=el('div'),caption=el('div');pic.append(castleStoryArtPicture('entrance','Пыльный старинный коридор замка'));const t=el('p');t.textContent='Тяжёлая дверь тихонько скрипнула. В луче солнца кружились пылинки, над лестницей серебрилась паутинка. За следующей дверью притаилась забытая гостиная. Девочка решила: пусть в этом замке снова станет тепло и светло.';const b=makeButton('storyChapterEnter','Открыть дверь гостиной','Открыть дверь');b.onclick=finishCastleIntroR26;caption.append(t,b);card.append(pic,caption);panel.append(card);activateStoryCinema(card,pic,caption,finishCastleIntroR26);}

const PLANTER_RATIOS=[0.8018181818181818, 0.8090909090909091, 0.850909090909091];
function flowerDecor(){
 const layouts={courtyard:[[12,62,20,0],[89,55,20,1]],living:[[91,69,21,0]],nursery:[[89,69,18,2]],home:[[11,66,20,2],[90,66,20,0]]};
 const placed=layouts[room.id]||[], memory=visiting()?{}:(json('positions',{})[room.id]||{});
 // The old room background already includes its own flower beds. Replace only the floating decoration hotspots.
 if(room.id==='courtyard'||room.id==='home')stage.querySelectorAll('.hotspot[data-word="flowers"]').forEach(n=>n.remove());
 for(let i=0;i<placed.length;i++){
  const [dx,dy,h,style]=placed[i],key='royal-planter:'+i,old=memory[key],x=Array.isArray(old)&&Number.isFinite(old[0])?limit(old[0],7,93):dx,y=Array.isArray(old)&&Number.isFinite(old[1])?limit(old[1],42,94):dy;
  const asset='planter-'+style, img=useArt(asset,'Цветы');
  const n=makeEntity('flowers',key,x,y,h,PLANTER_RATIOS[style]||.85,img,'royalPlanter');
  if(!visiting())n.dataset.drag='furniture'; n.setAttribute('aria-label','Цветы в вазоне');
 }
}
function mealBadgePoint(actor,board,badge){
 const gap=5,mid=(actor.left+actor.right)/2-board.left,half=badge.width/2;
 const left=actor.left-board.left-gap-half,right=actor.right-board.left+gap+half;
 const fits=x=>x-half>=gap&&x+half<=board.width-gap;
 const side=fits(right)?right:fits(left)?left:null;
 const x=side===null?limit(mid,half+gap,Math.max(half+gap,board.width-half-gap)):side;
 const y=side===null?actor.top-board.top+actor.height*.76:actor.top-board.top+actor.height*.48;
 return [x,limit(y,badge.height/2+gap,Math.max(badge.height/2+gap,board.height-badge.height/2-gap))];
}
function positionMealBadge(b,actor){
 if(!b.isConnected||!actor?.isConnected||(room.id!=='kitchen'&&!b.classList.contains('porcelainEmotionBadge')))return;
 const [x,y]=mealBadgePoint(actor.getBoundingClientRect(),stage.getBoundingClientRect(),b.getBoundingClientRect());
 b.style.left=x+'px';b.style.top=y+'px';
}
function react(actor,kind='joy',text=''){if(!actor?.isConnected||!storySafe())return;if(actor.dataset.pet&&weatherPetMode())return;const actorKey=actor===girl?'princess':actor.dataset.pet||'other';stage.querySelectorAll('.storyEmotion').forEach(n=>{if(n.dataset.actor===actorKey)n.remove();});const b=el('div','storyEmotion');b.dataset.actor=actorKey;b.dataset.mood=kind;const rect=actor.getBoundingClientRect(),r=stage.getBoundingClientRect();b.style.left=limit((rect.x+rect.width*.5-r.x)/r.width*100,10,90)+'%';b.style.top=limit((rect.y-r.y)/r.height*100+3,10,80)+'%';if(actor===girl&&room.id!=='kitchen'&&!porcelainCareIdentity(actor.dataset.outfit)&&STORY_ASSETS['emotion-'+kind])b.append(useArt('emotion-'+kind,''));else{const face=el('span','storyMoodIcon');face.textContent={joy:'♥',surprise:'✧',proud:'✦',thought:'♪',yum:'♡',sad:'☁'}[kind]||'♡';b.append(face);}if(text){const t=el('span','storyReactionText');t.textContent=text;b.append(t);}stage.append(b);const porcelain=actor===girl&&porcelainCareIdentity(actor.dataset.outfit);if(room.id==='kitchen'||porcelain){b.classList.add('mealEmotionBadge');if(porcelain)b.classList.add('porcelainEmotionBadge');const follow=()=>{if(!b.isConnected||!actor.isConnected||(!porcelain&&room.id!=='kitchen'))return;positionMealBadge(b,actor);requestAnimationFrame(follow);};follow();}sceneReactionTimer=setTimeout(()=>b.remove(),2200);if(actor===girl){actor.classList.remove('storyRejoice');void actor.offsetWidth;actor.classList.add('storyRejoice');setTimeout(()=>actor.classList.remove('storyRejoice'),950);}}
BUILTIN.rooms.push({id:'nursery',title:'Детская Эллы',theme:'bedroom',draggable:false,princess:[57,79,35],props:[]});
BUILTIN.paint.rooms.nursery={w:1672,h:941,url:STORY_ASSETS.nursery};
// Carefully trace only the glass panes of the new generated nursery; keep frames, flowers, and castle roofs intact.
apertures.nursery=['M236 122H272V205L264 207 257 211 251 215 245 216 236 210Z','M278 122H312V281H278Z','M348 122H394V281H348Z','M402 122H449V281H402Z','M486 122H520V181L508 190 500 199 486 209Z','M526 122H563V202L553 195 543 188 536 175 526 170Z','M237 113Q240 90 251 84Q265 86 272 113Z','M279 113Q288 86 301 84Q310 91 312 113Z','M348 112Q351 84 368 81Q386 86 394 110Z','M402 110Q413 85 430 81Q445 85 449 112Z','M486 113Q491 87 504 84Q516 87 520 113Z','M526 113Q536 85 549 84Q561 89 563 113Z'];
function babyState(){if(!storyOpen('nursery'))return null;if(!story.baby&&castleRestoreNeeds('nursery'))return null;if(!story.baby){story.baby=newBaby(nowSafe());writeStory();}const b=story.baby;if(b.asleep&&nowSafe()-b.sleepAt>3*3600000){b.asleep=false;writeStory();}return b;}
// The nursery is a separate transient interaction state; it never changes Ella's saved outfit or age.
let nurseryHeld=false,nurseryHoldFrame=0,nurseryHoldTicket=0,nurseryCabinetOpen=false,nurseryAccessory=null,nurseryAccessoryUntil=0,nurseryToolDrag=null,nurseryCryAt=0,nurseryCryUntil=0;
function nurseryCanHold(b){return !!b&&stageOf(b,nowSafe())<=2&&!b.asleep;}
function nurseryRemapY(y){return y<=23?y:y<=37?23+(y-23)*26/14:y<=58?y+12:y<=82?70+(y-58)*12/24:y;}
const ELLA_LOWERED_CRADLE='./assets/ella-cradle-lowered-v5315.webp';
const r108NurseryRimImages=Object.freeze({"celestial":{"url":"./assets/nursery-r108/rim-celestial.png","xywh":[5.916666666666667,50.81481481481482,17.416666666666668,10.962962962962964]},"floral":{"url":"./assets/nursery-r108/rim-floral.png","xywh":[6.416666666666667,52.2962962962963,17.083333333333332,10.37037037037037]},"porcelain":{"url":"./assets/nursery-r108/rim-porcelain.png","xywh":[6.3535911602209945,46.96132596685083,20.027624309392266,16.94290976058932]},"rose":{"url":"./assets/nursery-r108/rim-rose.png","xywh":[5.347222222222222,53.7037037037037,18.958333333333332,12.716049382716049]}});
function lowerNurseryCradle(){const art=stage.querySelector('.art');if(!art||art.querySelector('.nurseryCradleLowered')||art.querySelector('.custom'))return;const img=document.createElement('img');img.className='nurseryCradleLowered';img.alt='';img.draggable=false;img.setAttribute('aria-hidden','true');img.decoding='async';img.fetchPriority='high';img.src='./assets/nursery-r108/lowered-crop.png';Object.assign(img.style,{left:'0%',right:'auto',width:'26.3194444444%',height:'100%',objectFit:'fill'});art.append(img)}
function nurseryRim(rim){const theme=generatedNursery(),key=theme?displayCastleTheme():'rose',data=r108NurseryRimImages[key]||r108NurseryRimImages.rose,[x,y,w,h]=data.xywh;
 Object.assign(rim.style,{backgroundImage:'url('+data.url+')',backgroundSize:'100% 100%',left:x+'%',top:y+'%',width:w+'%',height:h+'%',right:'auto',bottom:'auto',clipPath:'none',transform:'none',zIndex:String(theme?.cradleLip?Math.max(72,Math.round(nurseryAnchor()[1])+5):72)});
}
function nurseryResetAccessory(){nurseryAccessory=null;nurseryAccessoryUntil=0;stage.querySelector('.nurseryAccessory')?.remove();}
function nurseryResetCarry(){nurseryHoldTicket++;nurseryHeld=false;cancelAnimationFrame(nurseryHoldFrame);nurseryHoldFrame=0;nurseryCabinetOpen=false;nurseryToolDrag?.ghost?.remove();nurseryToolDrag=null;nurseryResetAccessory();girl?.classList.remove('nurseryHolding','nurseryRocking');stage.querySelector('.nurseryBaby')?.classList.remove('babyHeld');}
// Carry uses the same original full poses and hit anchors. A standing
// integrated illustration needs no per-frame geometry or class writes.
let nurseryHoldLast=0;
function nurseryCarryPosition(frameNow){
 if(!nurseryHeld||room.id!=='nursery')return;
 const q=babyElement(),b=babyState();if(!q||!girl?.isConnected||!nurseryCanHold(b)){nurseryDrop();return;}
 const moving=!!heroWalk||girl.classList.contains('walking')||!!nurseryAccessory,
       cadence=!moving&&q.classList.contains('r36IntegratedBaby')?105:33;
 if(Number.isFinite(frameNow)&&frameNow-nurseryHoldLast<cadence){nurseryHoldFrame=requestAnimationFrame(nurseryCarryPosition);return;}
 nurseryHoldLast=performance.now();
 const age=stageOf(b,nowSafe()),native=window.CastleCostumeR55?.holdPosition(girl,q,age);
 if(!native){
  const g=girl.getBoundingClientRect(),r=stage.getBoundingClientRect();
  if(g.width&&r.width&&r.height){
   const small=age<2,pc=n=>n.toFixed(3)+'%',values={left:pc((g.left+g.width*.51-r.left)/r.width*100),top:pc((g.top+g.height*(small?.80:.84)-r.top)/r.height*100),width:pc(g.width/r.width*(small?.76:.84)*100),zIndex:String((parseInt(girl.style.zIndex,10)||85)+2)};
   for(const [k,v] of Object.entries(values))if(q.style[k]!==v)q.style[k]=v;
   const h=pc(g.height/r.height*(small?.40:.46)*100),tilt=small?'-18deg':'-4deg';
   if(q.style.getPropertyValue('--babyH')!==h)q.style.setProperty('--babyH',h);
   if(q.style.getPropertyValue('--heldTilt')!==tilt)q.style.setProperty('--heldTilt',tilt);
  }
 }
 if(nurseryAccessory)nurseryAccessoryPosition();
 if(nurseryHeld)nurseryHoldFrame=requestAnimationFrame(nurseryCarryPosition);
}
function nurseryDrop(){
 nurseryHeld=false;nurseryHoldTicket++;cancelAnimationFrame(nurseryHoldFrame);nurseryHoldFrame=0;
 girl?.classList.remove('nurseryHolding','nurseryRocking');
 const q=babyElement(),b=babyState();if(!q||!b)return;
 q.classList.remove('babyHeld');q.style.removeProperty('width');q.style.removeProperty('--heldTilt');positionBaby(q,...babyPos(stageOf(b,nowSafe()),b.asleep));syncBaby();
}
function nurseryTake(callback=null){
 const b=babyState(),q=babyElement();if(room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy||!q||!girl||!nurseryCanHold(b))return;
 if(nurseryHeld){callback?.();return;}
 abortHero();nurseryBusy=true;const ticket=++nurseryHoldTicket,x=parseFloat(q.style.left)||14.4,y=parseFloat(q.style.top)||66;
 let finished=false;const finish=()=>{if(finished)return;finished=true;if(ticket!==nurseryHoldTicket||room.id!=='nursery'||!q.isConnected||!nurseryCanHold(b)){nurseryBusy=false;return;}
  nurseryBusy=false;nurseryHeld=true;girl.classList.remove('needsRest','patting','walking');girl.classList.add('nurseryHolding');q.classList.add('babyHeld');q.classList.remove('babyWalking');babyFeelUntil=performance.now()+2400;babyFeelKind='coo';babyFeelText='♡ Агу!';nurseryCryUntil=0;syncBaby();nurseryCarryPosition();if(document.documentElement.dataset.castleMobileDocument==='1')dispatchEvent(new Event('castle-ella-held'));
  if(prefs.fx)playReaction('ella','coo');callback?.();
 };
 walkPrincess(limit(x+(parseFloat(girl.style.left)<x?-8:8),12,88),limit(y+9,69,92),finish);
 setTimeout(()=>{if(!finished&&ticket===nurseryHoldTicket){finished=true;nurseryBusy=false;}},4500);
}
function nurseryRock(){
 if(!nurseryHeld){nurseryTake(nurseryRock);return;}
 const b=babyState(),q=babyElement();if(!q||!nurseryCanHold(b)||nurseryBusy||!shade.hidden)return;
 nurseryCryUntil=0;recordCare(b,'hug',nowSafe());writeStory();girl.classList.add('nurseryRocking');q.classList.add('babyRocking');
 babyCareEmotion('hug');setTimeout(()=>{girl?.classList.remove('nurseryRocking');q.classList.remove('babyRocking');},2200);
}
function nurseryIcon(k){
 if(k==='pacifier')return '<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="pacRose" x2="0" y2="1"><stop stop-color="#fff5ed"/><stop offset="1" stop-color="#f0a9c5"/></linearGradient></defs><path d="M22 34Q48 18 74 34Q83 43 70 58Q48 72 26 58Q13 43 22 34Z" fill="url(#pacRose)" stroke="#b87791" stroke-width="2.5"/><path d="M42 37Q48 30 54 37L56 48Q48 56 40 48Z" fill="#ffd7a3" stroke="#ce9d71" stroke-width="2"/><ellipse cx="48" cy="65" rx="14" ry="12" fill="none" stroke="#da9eb6" stroke-width="10"/><ellipse cx="48" cy="65" rx="14" ry="12" fill="none" stroke="#ffe2ed" stroke-width="5"/><path d="M26 41l6 1M63 41l6-1" stroke="#fff9f5" stroke-width="4" stroke-linecap="round"/></svg>';
 return '';
}

const ellaAgeProfiles=[
 {food:'food',clean:'Сменить пелёнку',play:'Погремушка',game:'rattle',tools:['food','pacifier','toy','cloth']},
 {food:'food',clean:'Умыть и переодеть',play:'Играть на коврике',game:'mat',tools:['food','pacifier','toy','teddy','cloth']},
 {food:'porridge',clean:'Умыть и переодеть',play:'Сложить кубики',game:'blocks',tools:['porridge','food','water','blocks','teddy','cloth']},
 {food:'porridge',clean:'Умыть руки',play:'Первые шаги',game:'steps',tools:['porridge','soup','water','ball','doll','cloth']},
 {food:'soup',clean:'Умыться',play:'Рисовать вместе',game:'draw',tools:['soup','porridge','water','draw','book','brush']},
 {food:'soup',clean:'Умыться',play:'Причесаться',game:'brush',tools:['soup','fruit','water','brush','draw','book']},
 {food:'soup',clean:'Умыться',play:'Читать сказку',game:'book',tools:['soup','fruit','water','book','brush','draw']}
];
const ellaToolTitles={food:'Бутылочка',pacifier:'Соска',toy:'Погремушка',cloth:'Мягкая салфетка',teddy:'Мишка',porridge:'Кашка',soup:'Суп',water:'Водичка',fruit:'Фрукты',blocks:'Кубики',ball:'Мячик',doll:'Кукольный домик',draw:'Рисование',book:'Книжка',brush:'Расчёска'};
const ellaToolProps={cloth:'sponge',teddy:'teddy',ball:'ball',book:'books',brush:'brush'};
const ellaFoodKeys=new Set(['food','porridge','soup','water','fruit']);
let ellaSelectedMeal=null;
function ellaProfile(b=babyState()){return ellaAgeProfiles[stageOf(b,nowSafe())]||ellaAgeProfiles[0]}
function ellaMeal(b=babyState()){
 const p=ellaProfile(b);return p.tools.includes(ellaSelectedMeal)&&ellaFoodKeys.has(ellaSelectedMeal)?ellaSelectedMeal:p.food;
}
function ellaToolURL(k){
 if(ellaFoodKeys.has(k)&&k!=='food')return BUILTIN.paint?.pantry?.[k]?.url;
 if(ellaToolProps[k])return BUILTIN.paint?.props?.[ellaToolProps[k]]?.url;
 return {blocks:'./assets/ella-furniture-pen.webp',doll:'./assets/ella-furniture-dollhouse.webp',draw:'./assets/ella-furniture-desk.webp'}[k]||null;
}
function syncEllaAgeControls(b){
 const age=stageOf(b,nowSafe()),profile=ellaProfile(b);
 const bar=stage.querySelector('.babyCareBar');if(!bar||bar.dataset.ellaProfile===String(age))return;
 bar.dataset.ellaProfile=String(age);
 for(const [k,title,tool] of [['food',age<2?'Накормить из бутылочки':'Покормить: '+ellaToolTitles[profile.food],profile.food],['clean',profile.clean,'cloth'],['play',profile.play,({rattle:'toy',mat:'teddy',blocks:'blocks',steps:'ball',draw:'draw',brush:'brush',book:'book'})[profile.game]]]){
  const btn=bar.querySelector('[data-baby-action="'+k+'"]');if(!btn)continue;
  btn.title=title;btn.setAttribute('aria-label',title);
  btn.querySelector('.ellaAgeCareIcon')?.remove();const old=btn.querySelector('img');if(old)old.remove();
  const ico=nurseryToolArt(tool);ico.className='ellaAgeCareIcon';btn.prepend(ico);
  const fallback=btn.querySelector('.babyFallbackIcon');if(fallback)fallback.hidden=true;
 }
 if(nurseryCabinetOpen){nurseryCabinetOpen=false;nurseryToggleCabinet();}
}
function ellaClearPlaypen(q=babyElement()){
 stage.querySelector('.ellaPenFront')?.remove();
 if(q){const seated=q.dataset.ellaInPen==='true';delete q.dataset.ellaInPen;if(seated&&room.id==='nursery'&&q.isConnected&&!nurseryHeld){const b=babyState();if(b)positionBaby(q,...babyPos(stageOf(b,nowSafe()),false));}if(!q.classList.contains('ellaDreamSleeping')&&!nurseryHeld)q.style.zIndex=String(Math.round(parseFloat(q.style.top)||80)+3);}
}
function ellaPropBounds(btn){
 const r=btn.getBoundingClientRect(),im=btn.querySelector('img'),ar=im?.naturalWidth&&im?.naturalHeight?im.naturalWidth/im.naturalHeight:r.width/r.height;
 const w=Math.min(r.width,r.height*ar),h=w/ar;return {left:r.left+(r.width-w)*.5,top:r.bottom-h,width:w,height:h};
}
function ellaFinishPlay(b,q,text,kind='play'){
 recordCare(b,kind,nowSafe(),'play');writeStory();babyCareEmotion(kind);
 if(text){babyFeelText=text;babyFeelUntil=performance.now()+2400;}
 if(q){q.classList.add('babyHappy');fromNode(q,kind==='hug'?'heart':'star');setTimeout(()=>q.classList.remove('babyHappy'),1000);}
 syncBaby();
}
function ellaAgePlay(game=null){
 const b=babyState(),q=babyElement();if(!storySafe()||room.id!=='nursery'||nurseryBusy||!b||!q||b.asleep)return;
 const age=stageOf(b,nowSafe()),profile=ellaProfile(b);game=game||profile.game;
 const allow=[['rattle'],['mat','rattle','teddy'],['blocks','teddy'],['steps','ball','doll'],['draw','book','brush'],['brush','draw','book'],['book','brush','draw']][age]||[];
 if(!allow.includes(game))return;
 if(game==='draw')return ellaOpenDrawing(b);
 if(game==='book')return ellaOpenBook(b);
 if(game==='brush'){nurseryShowAccessory('brush',1600);if(prefs.fx)tone('fabric');ellaFinishPlay(b,q,'♡ Как красиво!','hug');return;}
 if(game==='rattle'||game==='teddy'){
  nurseryShowAccessory(game==='rattle'?'toy':'teddy',2000);nurseryCryUntil=0;
  if(prefs.fx)tone('tap');ellaFinishPlay(b,q,age<2?'♡ Агу!':'♡ Хи-хи!');return;
 }
 if(nurseryHeld)nurseryDrop();
 ellaClearPlaypen(q);nurseryBusy=true;const ticket=++nurseryRun;
 const target=stage.querySelector('[data-ella-furniture="'+({mat:'mat',blocks:'pen',steps:'dollhouse',doll:'dollhouse',ball:'dollhouse'})[game]+'"]');
 const st=stage.getBoundingClientRect();const a=target?ellaPropBounds(target):null;
 let xy=a?[(a.left+a.width*.5-st.left)/st.width*100,(a.top+a.height*(game==='blocks'?.78:.90)-st.top)/st.height*100]:[52,80];
 if(game==='steps')xy=[Math.max(28,xy[0]-12),Math.min(86,xy[1]+3)];
 if(game==='doll')xy=[Math.max(28,xy[0]-8),Math.min(90,xy[1]+5)];
 if(game==='ball')xy=[52,83];
 q.style.transition='left .6s ease,top .6s ease';positionBaby(q,...xy);if(game==='steps'||game==='ball')q.classList.add('babyWalking');
 setTimeout(()=>{
  if(ticket!==nurseryRun||!q.isConnected||room.id!=='nursery'){if(ticket===nurseryRun)nurseryBusy=false;return;}
  q.style.removeProperty('transition');q.classList.remove('babyWalking');
  if(game==='blocks'&&a&&target){
   q.dataset.ellaInPen='true';q.style.zIndex='101';
   const rim=document.createElement('img');rim.className='ellaPenFront';rim.src=target.querySelector('img').src;
   Object.assign(rim.style,{left:(a.left-st.left)+'px',top:(a.top-st.top)+'px',width:a.width+'px',height:a.height+'px'});stage.append(rim);
   // The actual blocks already sit in the illustrated playpen; no duplicate miniature crib on her face.
  }else if(game==='ball')nurseryShowAccessory('ball',1800);
  else if(game==='mat')nurseryShowAccessory('toy',2000);
  if(prefs.fx)tone(game==='steps'?'step':game==='ball'?'pillow':'tap');
  nurseryBusy=false;
  ellaFinishPlay(b,q,({steps:'♡ Я сама!',blocks:'✧ Получилось!',mat:'♡ Агу!',doll:'♡ Моя куколка!',ball:'✧ Лови мяч!'})[game]);
 },reduced.matches?0:650);
}
function ellaOpenDrawing(b){
 if(!storySafe())return;ellaClearPlaypen();openPanel('ellaDrawing','Рисуем с Эллой');
 const sheet=el('div','ellaMiniSheet'),svgNS='http://www.w3.org/2000/svg';const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 300 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Раскраска Эллы: цветок, облако и звезда');
 let selected='#f0a3c6',painted=0;
 const parts=[
 ['M48 91C13 59 0 108 34 114C2 148 55 160 60 126C82 159 115 131 85 109C126 82 88 55 63 84C64 43 23 48 48 91Z','Цветок'],
 ['M118 125C94 116 100 86 122 90C121 62 159 58 169 82C191 70 213 98 196 114C197 135 137 140 118 125Z','Облачко'],
 ['M244 43L257 72L289 75L265 96L273 128L244 112L215 128L223 96L199 75L231 72Z','Звезда']
 ];
 for(const [d,name] of parts){const x=document.createElementNS(svgNS,'path');x.setAttribute('d',d);x.setAttribute('fill','#fff');x.setAttribute('stroke','#9c7292');x.setAttribute('stroke-width','2.3');x.setAttribute('stroke-linejoin','round');x.setAttribute('role','button');x.setAttribute('tabindex','0');x.setAttribute('aria-label',name);const paint=()=>{x.setAttribute('fill',selected);painted++;if(prefs.fx)tone('tap');};x.addEventListener('click',paint);x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();paint()}});svg.append(x);}
 sheet.append(svg);const palette=el('div','ellaMiniPalette');for(const [color,name] of [['#f0a3c6','Розовый'],['#acd8f2','Голубой'],['#f5d477','Золотой'],['#a7d6bc','Мятный'],['#c8b3ee','Лиловый']]){const btn=makeButton('ellaMiniSwatch',name);btn.style.background=color;btn.setAttribute('aria-pressed',String(color===selected));btn.onclick=()=>{selected=color;for(const c of palette.children)c.setAttribute('aria-pressed',String(c===btn));};palette.append(btn);}
 panel.append(sheet,palette,plain('Готово',()=>{closePanel();if(painted&&story.baby===b&&room.id==='nursery')ellaFinishPlay(b,babyElement(),'♡ Как красиво!');}));
}
function ellaOpenBook(b){
 if(!storySafe())return;ellaClearPlaypen();openPanel('ellaReading','Сказка для Эллы');let i=0;
 const pages=[['chapter-courtyard','Однажды на мягком облачке расцвёл волшебный цветок.'],['chapter-living','Принцесса и её друзья решили подарить его Элле.'],['chapter-bedroom','Элла загадала желание: пусть у всех будет добрый друг!']];
 const card=el('div','ellaMiniBook'),next=plain('Дальше',()=>{if(i+1<pages.length){i++;show()}else{closePanel();if(story.baby===b&&room.id==='nursery')ellaFinishPlay(b,babyElement(),'♡ Ещё сказку!');}});const show=()=>{card.replaceChildren(useArt(pages[i][0],''));const txt=el('p');txt.textContent=pages[i][1];card.append(txt);next.textContent=i+1<pages.length?'Дальше':'Конец';};show();panel.append(card,next);
}
function ellaVanity(){
 const b=babyState();if(!b||stageOf(b,nowSafe())<5||!storySafe()||b.asleep)return;
 openPanel('ellaVanity','Столик Эллы');const row=choices();
 for(const [title,tool,fn] of [['Расчесать','brush',()=>ellaAgePlay('brush')],['Наряд','wear',openBabyWardrobe],['Умыться','cloth',()=>babyCare('clean')]]){
  const btn=makeButton('choice',title);btn.append(tool==='wear'?useArt('tool-wear',''):nurseryToolArt(tool));const text=el('span');text.textContent=title;btn.append(text);btn.onclick=()=>{closePanel();fn()};row.append(btn);
 }
}

function nurseryToolArt(k){
 const n=el('span','nurseryToolArt');if(k==='pacifier')n.innerHTML=nurseryIcon(k);else if(k==='food'||k==='toy')n.append(useArt(k==='food'?'tool-food':'tool-play',''));else {const src=ellaToolURL(k);if(src){const im=document.createElement('img');im.src=src;im.alt='';im.draggable=false;n.append(im);}else n.textContent='♡';}return n;
}
function nurseryFacePoint(q){
 const img=q?.querySelector('img');if(!img?.naturalWidth)return null;
 const br=q.getBoundingClientRect(),r=stage.getBoundingClientRect(),anchor=ellaFaceAnchor(img.dataset.asset);if(!anchor||!br.width||!br.height)return null;
 const ir=img.naturalWidth/img.naturalHeight,h=Math.min(br.height,br.width/ir),w=h*ir,x=br.left+(br.width-w)/2,y=br.bottom-h;
 let fx=x+w*anchor[0],fy=y+h*anchor[1];
 if(nurseryHeld){const a=(parseFloat(q.style.getPropertyValue('--heldTilt'))||0)*Math.PI/180,ox=br.left+br.width*.5,oy=br.top+br.height*.7,dx=fx-ox,dy=fy-oy;fx=ox+dx*Math.cos(a)-dy*Math.sin(a);fy=oy+dx*Math.sin(a)+dy*Math.cos(a);}
 return{x:fx-r.left,y:fy-r.top,w,h,d:anchor[2]*w};
}
function nurseryAccessoryPosition(){
 const n=stage.querySelector('.nurseryAccessory'),q=babyElement();if(!n||!q)return;
 if(performance.now()>nurseryAccessoryUntil||!nurseryAccessory){nurseryResetAccessory();return;}
 const f=nurseryFacePoint(q);if(!f)return;
 const side=!['food','pacifier'].includes(nurseryAccessory);n.style.left=f.x+(side?f.w*.53:0)+'px';n.style.top=f.y+(side?f.h*.16:0)+'px';
 n.style.width=(nurseryAccessory==='pacifier'?Math.max(14,f.d*.95):Math.max(23,f.w*.45))+'px';
 n.style.zIndex=String((parseInt(q.style.zIndex,10)||90)+3);
}
function nurseryShowAccessory(k,ms){
 nurseryResetAccessory();nurseryAccessory=k;nurseryAccessoryUntil=performance.now()+ms;const n=el('span','nurseryAccessory nurseryAccessory-'+k);n.append(nurseryToolArt(k));stage.append(n);
 let lastAccessoryPaint=0;const follow=(t=performance.now())=>{if(!n.isConnected||nurseryAccessory!==k)return;if(!nurseryHeld&&t-lastAccessoryPaint>=33){nurseryAccessoryPosition();lastAccessoryPaint=t;}if(n.isConnected)requestAnimationFrame(follow);};nurseryAccessoryPosition();follow();
}
function nurseryUseTool(k){
 const b=babyState(),q=babyElement();if(!b||!q||visiting()||room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy||b.asleep||prefs.speech||!ellaProfile(b).tools.includes(k))return;
 if(ellaFoodKeys.has(k)){nurseryResetAccessory();ellaSelectedMeal=k;babyCare('food');return;}
 if(k==='cloth'){babyCare('clean');return;}
 if(k==='pacifier'){nurseryCryUntil=0;nurseryShowAccessory('pacifier',10000);babyFeelUntil=performance.now()+2800;babyFeelKind='coo';babyFeelText='♡ Агу!';playReaction('ella','coo');syncBaby();return;}
 ellaAgePlay(({toy:'rattle',teddy:'teddy',blocks:'blocks',ball:'ball',doll:'doll',draw:'draw',book:'book',brush:'brush'})[k]);
}
function nurseryDragTool(btn,k){
 let last=0;
 btn.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.button!==0&&e.pointerType==='mouse')return;if(prefs.speech)return;const ghost=el('div','nurseryToolGhost');ghost.append(nurseryToolArt(k));stage.append(ghost);nurseryToolDrag={id:e.pointerId,x:e.clientX,y:e.clientY,k,ghost,moved:false};try{btn.setPointerCapture(e.pointerId)}catch{}nurseryMoveTool(e);});
 btn.addEventListener('pointermove',e=>{e.stopPropagation();nurseryMoveTool(e);});
 const end=e=>{e.stopPropagation();const d=nurseryToolDrag;if(!d||d.id!==e.pointerId)return;last=performance.now();nurseryToolDrag=null;d.ghost.remove();if(e.type==='pointercancel')return;const r=babyElement()?.getBoundingClientRect();const near=r&&e.clientX>=r.left-24&&e.clientX<=r.right+24&&e.clientY>=r.top-24&&e.clientY<=r.bottom+24;if(!d.moved||near)nurseryUseTool(k);};
 btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',end);
 btn.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(null,({food:'bottle',toy:'toys',pacifier:'pacifier',cloth:'sponge',teddy:'teddy',porridge:'porridge',soup:'soup',water:'water',fruit:'fruit',blocks:'toys',ball:'ball',doll:'toys',draw:'picture',book:'books',brush:'brush'})[k]||'toys');if(performance.now()-last>450)nurseryUseTool(k);});
}
function nurseryMoveTool(e){
 const d=nurseryToolDrag;if(!d||d.id!==e.pointerId)return;const r=stage.getBoundingClientRect();if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>6)d.moved=true;
 d.ghost.style.left=(e.clientX-r.left)+'px';d.ghost.style.top=(e.clientY-r.top)+'px';
 if(d.k==='toy'&&d.moved&&!d.encouraged){const q=babyElement(),b=babyState(),f=nurseryFacePoint(q);if(b&&!b.asleep&&f&&Math.hypot(e.clientX-r.left-f.x,e.clientY-r.top-f.y)<Math.max(28,f.w*.6)){d.encouraged=true;nurseryCryUntil=0;babyFeelUntil=performance.now()+2400;babyFeelKind='happy';babyFeelText='✧ Хи-хи!';playReaction('ella','giggle');syncBaby();}}
}
function nurseryToggleCabinet(){
 if(prefs.speech)return void educationalTap(null,'cupboard');
 nurseryCabinetOpen=!nurseryCabinetOpen;const b=stage.querySelector('.nurseryCabinetButton');b?.setAttribute('aria-expanded',String(nurseryCabinetOpen));b?.classList.toggle('open',nurseryCabinetOpen);
 stage.querySelector('.nurseryToolTray')?.remove();if(!nurseryCabinetOpen)return;
 const tray=el('div','nurseryToolTray');tray.setAttribute('role','toolbar');tray.setAttribute('aria-label','Вещи в шкафчике Эллы');
 for(const k of ellaProfile().tools){const title=ellaToolTitles[k]||k;const btn=makeButton('nurseryToolButton',title);btn.append(nurseryToolArt(k));btn.title=title;nurseryDragTool(btn,k);tray.append(btn);}
 stage.append(tray);
}
function mountNurseryCabinet(){
 const b=makeButton('nurseryCabinetButton','Открыть шкафчик Эллы');b.title='Шкафчик Эллы';b.setAttribute('aria-expanded','false');nurserySetRect(b,nurseryHotRect('cabinet'));
 for(const ev of ['pointerdown','pointermove','pointerup'])b.addEventListener(ev,e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();nurseryToggleCabinet();});stage.append(b);
}
function nurseryCry(b,q,needs){
 const now=performance.now(),hungry=stageOf(b,nowSafe())<=2&&needs.hungry&&!b.asleep&&!nurseryHeld&&!nurseryBusy&&now>=babyFeelUntil&&room.id==='nursery'&&shade.hidden&&!prefs.speech;
 if(!needs.hungry||b.asleep||nurseryHeld||nurseryBusy)nurseryCryUntil=0;
 if(hungry&&now>=nurseryCryAt){
  nurseryCryAt=now+180000;nurseryCryUntil=now+3100;playReaction('ella','sigh');
  const tick=()=>{if(q.isConnected&&room.id==='nursery')syncBaby();};setTimeout(tick,3200);
 }
 const crying=hungry&&now<nurseryCryUntil;q.classList.toggle('babyCrying',crying);
 let tear=stage.querySelector('.nurseryTears');
 if(!crying){tear?.remove();return;}
 const f=nurseryFacePoint(q);if(!f)return;
 if(!tear){tear=el('span','nurseryTears');tear.innerHTML='<i></i><i></i>';stage.append(tear);}
 tear.style.left=f.x+'px';tear.style.top=(f.y-f.d*.43)+'px';tear.style.width=(f.d*1.35)+'px';tear.style.zIndex=String((parseInt(q.style.zIndex,10)||90)+3);
}
const stageActivities=['Погремушка','Играть на коврике','Сложить кубики','Первые шаги','Рисовать вместе','Причесаться','Читать сказку'];
const babyLabels={food:'Хочу кушать',hug:'Обними меня',clean:'Хочу умыться',play:'Поиграем?',sleep:'Хочу спать'},babyIcons={food:'🍼',hug:'💗',clean:'🫧',play:'🧸',sleep:'🌙',wear:'👗'};
const babyPeriods={food:85*60000,hug:150*60000,clean:190*60000,play:115*60000,sleep:180*60000};
function babyWish(b,now){if(b.asleep)return 'sleep';let max=-Infinity,w='hug';for(const k of careKinds){const age=(now-(b.last[k]||b.born))/babyPeriods[k];if(age>max){max=age;w=k;}}return max<.33?null:w;}
function spriteFor(b,i=stageOf(b,nowSafe())){return b.asleep?'sleep-'+i:(outfitOptions(i)[b.outfits[i]||0]||outfitOptions(i)[0])[0];}

const ellaAgeFurniture = [
 [],
 [['mat','Мягкий игровой коврик',56,87,27,24,'play','toys']],
 [['pen','Манеж с кубиками',59,84,28,30,'play','toys']],
 [['dollhouse','Кукольный домик',69,79,22,32,'play','toys']],
 [['desk','Столик для рисования',68,82,26,32,'play','table'],['bookshelf','Полочка со сказками',47,67,13,26,'play','books']],
 [['desk','Столик Эллы',47,85,22,29,'play','table'],['vanity','Зеркальце и украшения',72,72,22,38,'wear','mirror']],
 [['bookshelf','Полочка с книгами',46,72,15,32,'play','books'],['vanity','Туалетный столик Эллы',72,80,24,39,'wear','mirror']]
];
// The infant stays in her cradle; the sitting/walking stages get a soft play cushion.
for(let age=2;age<=5;age++)ellaAgeFurniture[age].push(['trampoline','Подушка-батут Эллы',88,83,17,20,'bounce','pillow']);
const ellaCloudBedUrls={
 rose:'./assets/ddffb174549b7968fd495cbc154eaae077d8c3073dfc8be7df568f728a89fdab.webp',
 celestial:'./assets/royal-v52-dreamBed-1.webp',
 floral:'./assets/royal-v52-dreamBed-2.webp',
 porcelain:'./assets/porcelain-room-dream-bed.webp'
};
function ellaRoomTheme(){const n=document.body.dataset.castleTheme;return n==='celestial'||n==='floral'||n==='porcelain'?n:'rose'}

function ellaBedBox(age){
 const s=stage.getBoundingClientRect(),sw=stage.clientWidth||s.width||1,sh=stage.clientHeight||s.height||1,ar=454/435;
 const fraction=age>=6?.282:age>=5?.266:.25;
 const width=Math.min(sw*fraction,sh*.50*ar),height=width/ar;
 return {left:Math.max(sw*.008,sw*.148-width*.5),top:sh*.745-height,width,height,sw,sh};
}
function ellaVisualBedReady(age){
 return age>=3&&!!stage.querySelector('.art>.ellaOlderAlcove.ellaAlcoveReady');
}
function ellaBedRect(age){
 const a=ellaBedBox(age);
 return [(a.left+a.width*.09)/a.sw*100,(a.top+a.height*.43)/a.sh*100,a.width*.82/a.sw*100,a.height*.57/a.sh*100];
}
function ellaBedPosition(age){
 const a=ellaBedBox(age);
 return [(a.left+a.width*.49)/a.sw*100,(a.top+a.height*.81)/a.sh*100];
}
function nurseryCradleRect(){return generatedNursery()?.cradleHotspot||[5,45,19,25];}
function sizeEllaDreamBed(age){
 if(age<3)return;
 const a=ellaBedBox(age);
 for(const n of stage.querySelectorAll('.ellaDreamBed,.ellaDreamFront')){
  Object.assign(n.style,{left:a.left/a.sw*100+'%',top:a.top/a.sh*100+'%',width:a.width/a.sw*100+'%',height:a.height/a.sh*100+'%'});
 }
 const hot=stage.querySelector('.nurseryHot[data-nursery-action=sleep]');
 if(hot){const ready=ellaVisualBedReady(age);nurserySetRect(hot,ready?ellaBedRect(age):nurseryCradleRect());hot.title=ready?'Кровать-облачко Эллы':'Колыбелька';hot.setAttribute('aria-label',hot.title);}
}
function setEllaSleepSize(b,q,age){
 const sleeping=age>=3&&b.asleep&&!nurseryHeld&&ellaVisualBedReady(age);
 q.classList.toggle('ellaDreamSleeping',sleeping);
 q.style.removeProperty('--ellaDrift');
 if(!sleeping){
  q.style.removeProperty('--ellaSleepW');
  if(b.asleep&&!nurseryHeld){q.style.setProperty('--babyH','20%');positionBaby(q,...nurseryAnchor());}
  return;
 }
 const a=ellaBedBox(age);
 q.style.setProperty('--ellaSleepW',a.width*.59/a.sw*100+'%');
 q.style.setProperty('--babyH',a.height*.33/a.sh*100+'%');
 positionBaby(q,...ellaBedPosition(age));q.style.zIndex='74';
}
function ellaNurseryBounce(pad){
 const b=babyState(),q=babyElement(),age=b?stageOf(b,nowSafe()):0;
 if(!storySafe()||room.id!=='nursery'||nurseryBusy||!q||!pad?.isConnected||age<2||age>5||b.asleep)return;
 if(nurseryHeld)nurseryDrop();
 nurseryBusy=true;const ticket=++nurseryRun;
 const r=pad.getBoundingClientRect(),box=stage.getBoundingClientRect();
 const x=(r.left+r.width*.5-box.left)/box.width*100,y=(r.top+r.height*.66-box.top)/box.height*100;
 q.style.transition='left .32s ease,top .32s ease';positionBaby(q,x,y);q.style.zIndex='101';
 const valid=()=>ticket===nurseryRun&&q.isConnected&&pad.isConnected&&room.id==='nursery';
 const done=()=>{q.classList.remove('ellaNurseryBounce','ellaGentleBounce');pad.classList.remove('ellaNurseryPadBounce');q.style.removeProperty('transition');if(valid()){nurseryBusy=false;syncBaby();}};
 setTimeout(()=>{
  if(!valid()){if(ticket===nurseryRun)nurseryBusy=false;return;}
  recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
  q.classList.add('ellaNurseryBounce');q.classList.toggle('ellaGentleBounce',age===2);
  pad.classList.add('ellaNurseryPadBounce');if(prefs.fx)tone('pillow');
  if(!reduced.matches){fromNode(pad,'feather');setTimeout(()=>{if(valid())fromNode(pad,'feather')},410);}
  setTimeout(done,reduced.matches?300:880);
 },reduced.matches?0:340);
}
function renderEllaAgeRoom(age){

 if(room.id!=='nursery')return;
 const theme=ellaRoomTheme(),art=stage.querySelector('.art');
 if(!art)return;
 const key=age+':'+theme;
 let scene=stage.querySelector('.ellaAgeFurnishings');
 if(scene?.dataset.key===key){if(age>=3)sizeEllaDreamBed(age);return;}
 scene?.remove();ellaClearPlaypen();art.querySelector('.ellaOlderAlcove')?.remove();
 stage.querySelector('.ellaDreamBed')?.remove();stage.querySelector('.ellaDreamFront')?.remove();
 const root=document.createElement('div');root.className='ellaAgeFurnishings';root.dataset.key=key;
 // Use actual illustrated age-appropriate furniture, each can be touched for the associated activity.
 for(const [id,title,x,y,w,h,act,wordKey] of ellaAgeFurniture[age]||[]){
  const btn=makeButton('ellaAgeProp',title);btn.dataset.ellaFurniture=id;btn.title=title;
  Object.assign(btn.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',zIndex:String(Math.round(y)-6)});
  const img=document.createElement('img');img.src=id==='trampoline'?(theme==='celestial'?'./assets/furniture-v52-pillow-1.webp':theme==='floral'?'./assets/furniture-v52-pillow-2.webp':'./assets/7ccbd18af8979ac4e4d97d2cffc287bd94a9c29f24f8341fc5e9744cb9516845.webp'):'./assets/ella-furniture-'+id+'.webp';img.alt='';img.draggable=false;btn.append(img);
  for(const ev of ['pointerdown','pointermove','pointerup'])btn.addEventListener(ev,e=>e.stopPropagation());
  btn.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(btn,wordKey);if(act==='bounce'){ellaClearPlaypen();return ellaNurseryBounce(btn);}if(id==='vanity')return ellaVanity();if(act==='play')return ellaAgePlay(({mat:'mat',pen:'blocks',dollhouse:'doll',desk:'draw',bookshelf:'book'})[id]);babyCare(act);});
  root.append(btn);
 }
 stage.append(root);
 if(age>=3){
  // The new wall alcove is painted, not a tint. Only the left area is replaced so sky masks stay exact.
  const backdrop=document.createElement('img');backdrop.className='ellaOlderAlcove';backdrop.decoding='async';backdrop.fetchPriority='high';backdrop.alt='';backdrop.draggable=false;
  backdrop.src='./assets/ella-older-room-'+theme+'.webp';art.append(backdrop);
  const sprites=[backdrop];
  for(const k of ['ellaDreamBed','ellaDreamFront']){
   const layer=document.createElement('div');layer.className=k;layer.setAttribute('aria-hidden','true');
   const img=document.createElement('img');img.decoding='async';img.alt='';img.draggable=false;img.src=ellaCloudBedUrls[theme];sprites.push(img);layer.append(img);stage.append(layer);
  }
  sizeEllaDreamBed(age);
  let settled=false;
  const reveal=()=>{
   if(settled||room.id!=='nursery'||!root.isConnected||!backdrop.isConnected||!sprites.every(x=>x.complete&&x.naturalWidth>0))return;
   settled=true;backdrop.classList.add('ellaAlcoveReady');sizeEllaDreamBed(age);
   const b=story.baby,q=babyElement();if(b&&q&&stageOf(b,nowSafe())===age)setEllaSleepSize(b,q,age);
   window.CastleFloorRefresh?.();
  };
  for(const img of sprites)img.addEventListener('load',reveal,{once:true});reveal();
 }
 window.CastleFloorRefresh?.();
}
addEventListener('resize',()=>{if(room?.id!=='nursery')return;const b=babyState(),q=babyElement();if(!b||!q)return;const age=stageOf(b,nowSafe());if(age>=3){sizeEllaDreamBed(age);setEllaSleepSize(b,q,age);}});

function generatedNursery(){try{return window.CastleGeneratedScenery?.('nursery')||null}catch{return null}}
window.CastleNurseryVisualPreload=function(){
 const b=story.baby,age=b?stageOf(b,nowSafe()):0,theme=ellaRoomTheme();
 const urls=[b?ellaArtURL(spriteFor(b,age)):ellaArtURL('growth-0')];
 if(age>=3)urls.unshift('./assets/ella-older-room-'+theme+'.webp',ellaCloudBedUrls[theme]);else if(theme==='rose')urls.unshift(ELLA_LOWERED_CRADLE);
 return urls.filter(Boolean);
};

function nurseryAnchor(){return generatedNursery()?.cradleAnchor||[14.4,66]}
function babyPos(i,sleep){if(sleep&&ellaVisualBedReady(i))return ellaBedPosition(i);return sleep||i===0?nurseryAnchor():i===1?[32,77]:i===2?[36,80]:i===3?[38,82]:[40,83];}
function nurseryHotRect(kind){const theme=generatedNursery();const b=babyState(),age=b?stageOf(b,nowSafe()):0;if(kind==='sleep'&&ellaVisualBedReady(age))return ellaBedRect(age);return kind==='sleep'?nurseryCradleRect():kind==='wear'?(theme?.wardrobeHotspot||[79,20,19,23]):kind==='cabinet'?(theme?.cabinetHotspot||[78.5,44.5,19,15.5]):null}
function nurserySetRect(node,rect){if(!node||!rect)return;const [x,y,w,h]=rect;Object.assign(node.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})}
function updateNurseryThemeAnchors(){
 if(room?.id!=='nursery')return;
 const rim=stage.querySelector('.nurseryCradleRim');if(rim)nurseryRim(rim);
 for(const n of stage.querySelectorAll('.nurseryHot[data-nursery-action]'))nurserySetRect(n,nurseryHotRect(n.dataset.nurseryAction));
 nurserySetRect(stage.querySelector('.nurseryCabinetButton'),nurseryHotRect('cabinet'));
 const b=babyState(),q=babyElement();if(b&&q&&!nurseryHeld){const i=stageOf(b,nowSafe());renderEllaAgeRoom(i);if(i===0||b.asleep)positionBaby(q,...babyPos(i,b.asleep));setEllaSleepSize(b,q,i);}
}
function babyElement(){return stage.querySelector('.nurseryBaby');}
function positionBaby(elm,x,y){elm.style.left=x+'%';elm.style.top=y+'%';elm.style.zIndex=String(Math.round(y)+3);}
/* CASTLE_ELLA_CELEBRATIONS_V3 — real nursery ages, never driven by the story reader. */
const ellaAgeScenes=[
 ["ella-stage-0.webp","Добро пожаловать, Элла!","В детской тихонько зашуршало одеяльце. В своей кроватке лежала малышка Элла. С этого дня замок наполнился совсем новым счастьем."],
 ["ella-stage-1.webp","Первая улыбка!","Элла открыла глазки, увидела родное лицо и вдруг улыбнулась. Такой маленькой была улыбка, а сколько радости принесла!"],
 ["ella-stage-2.webp","Я уже сижу!","Сегодня Элла села сама, выпрямилась и с удивлением оглядела комнату. Мир вокруг оказался таким большим и интересным!"],
 ["ella-stage-3.webp","Первые шаги!","Элла отпустила опору, шагнула раз, другой и радостно рассмеялась. Её первые шаги запомнятся всем надолго."],
 ["ella-stage-4.webp","Я хожу сама!","Теперь Элла уверенно ходила по детской. Ей хотелось рассмотреть каждую игрушку, каждый цветок, заглянуть за каждую дверцу."],
 ["ella-stage-5.webp","Элла подросла!","Элла заметно подросла. С каждым днём у неё появлялись новые любимые игры, сказки и наряды. Друзья радовались каждому её открытию."],
 ["ella-stage-6.webp","Как выросла Элла!","Кажется, ещё вчера Элла лежала в колыбельке, а сегодня перед друзьями стояла подросшая принцесса. Впереди её ждали новые приключения."]
];
let ellaCelebrationDialog=null,ellaBirthdayBusy=false;
const ellaBirthdayPets=["dog","cat","rabbit","sheep","pony","unicorn","dragon","horse","cloud-kitten"];
const ellaBirthdayFriends=["prince0","lady2","lady1","prince1","prince2"];
function ellaGuestStrip(friends,animals,nanny=false){
 const cast=el("div","ellaBirthdayCast");cast.setAttribute("aria-label","Гости праздника");
 function add(node,id,name){const badge=el("div","ellaBirthdayGuest");badge.dataset.guest=id;badge.setAttribute("aria-label",name);badge.title=name;badge.append(node);cast.append(badge);}
 if(nanny)add(useArt("nanny-idle","Агата"),"agata","Агата");
 for(const id of friends)add(toyGuestArt(id),id,friendStoryData[id]?.name||id);
 for(const p of animals){
  const f=castlePetFrames(p),pose=f?.happy||f?.sit||f?.idle;
  const n=pose?.url?paintedImage(pose.url,""):el("span");if(!pose?.url)n.innerHTML=petArt(p);
  add(n,p.id,word(p.id));
 }
 return cast;
}
async function ellaBirthday(b,after){
 if(ellaBirthdayBusy||ellaCelebrationDialog?.open)return;
 ellaBirthdayBusy=true;
 try{
  const animals=await window.CloudCastle?.getPets?.()||[];
  const friends=(window.CastleFriendProgress?.known?.()||[]).filter(id=>ellaBirthdayFriends.includes(id));
  if(story.baby!==b||stageOf(b,nowSafe())!==6||b.asleep||nurseryBusy||room.id!=="nursery"||!storySafe()||document.querySelector("dialog[open]"))return;
  const nanny=window.CastleNannyStory?.met?.()===true;
  const full=nanny&&animals.length===9&&ellaBirthdayPets.every(id=>animals.some(x=>x.id===id))&&friends.length===5&&ellaBirthdayFriends.every(id=>friends.includes(id));
  const prep=["ella-birthday-prep.webp","Тс-с… сюрприз!","Тс-с! За дверью детской мерцали огоньки. На столе красовался именинный торт, а друзья с нетерпением ждали, когда Элла увидит сюрприз."];
  const end=[full?"ella-birthday-all.webp":"ella-stage-6.webp","С днём рождения, Элла!","«С днём рождения, Элла!» В этот день было особенно много улыбок и добрых пожеланий. Элла сияла от счастья: вокруг неё были любимые друзья."];
  if(!ellaCelebrationShow(prep,after,"6"))return;
  const d=ellaCelebrationDialog,next=d.querySelector(".ellaAgeCelebrationNext");
  d.classList.add("ellaBirthday");d.dataset.phase="prep";next.textContent="Открыть сюрприз ✦";
  next.onclick=()=>{
   d.dataset.phase="party";
   d.querySelector("img").src="assets/growth-scenes-v1/"+end[0];d.querySelector("img").alt=end[1];
   d.querySelector("h2").textContent=end[1];d.querySelector("p").textContent=end[2];d.setAttribute("aria-label",end[1]);
   if(!full){const cast=ellaGuestStrip(friends,animals,nanny);if(cast.childElementCount)d.insertBefore(cast,next);}
   next.textContent="Ура! ✦";next.onclick=()=>d.close();
   if(prefs.fx)try{storyChime()}catch{}
  };
 }catch{}finally{ellaBirthdayBusy=false}
}
function ellaCelebrationShow(frame,after,kind){
 if(!frame||ellaCelebrationDialog?.open||document.querySelector("dialog[open]")||!storySafe()||room.id!=="nursery")return false;
 const d=document.createElement("dialog");d.className="ellaAgeCelebration";d.dataset.celebration=kind;d.setAttribute("aria-label",frame[1]);ellaCelebrationDialog=d;
 const picture=el("div","ellaAgeCelebrationPicture"),im=document.createElement("img");im.src="assets/growth-scenes-v1/"+frame[0];im.alt=frame[1];im.draggable=false;picture.append(im);
 const h=el("h2"),p=el("p");h.textContent=frame[1];p.textContent=frame[2];
 const next=document.createElement("button");next.type="button";next.className="ellaAgeCelebrationNext";next.textContent="Ура! ✦";next.onclick=()=>d.close();
 const skip=document.createElement("button");skip.className="ellaAgeCelebrationClose";skip.type="button";skip.setAttribute("aria-label","Закрыть сказку");skip.textContent="×";skip.onclick=()=>d.close();
 d.append(picture,h,p,next,skip);document.body.append(d);
 d.addEventListener("keydown",ev=>{if(ev.key==="Escape")ev.stopPropagation()});
 d.addEventListener("close",()=>{if(ellaCelebrationDialog===d)ellaCelebrationDialog=null;d.remove();after?.();},{once:true});
 d.showModal();return true;
}
function ellaCelebrateAge(b){if(window.CastlePlaytestR34&&!window.CastlePublicR96){if(b){const age=stageOf(b,nowSafe());if(!Array.isArray(b.growthCelebrations))b.growthCelebrations=[];if(!b.growthCelebrations.includes(age)){b.growthCelebrations.push(age);writeStory()}}return;}
 if(!b||b.asleep||nurseryBusy||room.id!=="nursery"||!storySafe()||!stage.querySelector(".nurseryBaby"))return;
 const age=stageOf(b,nowSafe());
 if(b.growthCelebrations.includes(age))return;
 const save=()=>{if(story.baby===b&&!b.growthCelebrations.includes(age)){b.growthCelebrations.push(age);writeStory()}};
 if(age===6){ellaBirthday(b,save);return}
 ellaCelebrationShow(ellaAgeScenes[age],save,String(age));
}
/* The actual friends may visit the nursery to greet Ella; the invitation
   is optional and appears only for visitors already familiar to the castle. */
const ellaVisitorsKey="cloudCastle.ellaNurseryVisitors.v1";
function ellaVisitorsSaved(){try{const a=JSON.parse(localStorage.getItem(ellaVisitorsKey)||"[]");return Array.isArray(a)?a.filter(id=>id==="agata"||ellaBirthdayFriends.includes(id)):[]}catch{return []}}
function ellaNewVisitors(){
 const done=ellaVisitorsSaved(),list=(window.CastleFriendProgress?.known?.()||[]).filter(id=>ellaBirthdayFriends.includes(id)&&!done.includes(id));
 if(window.CastleNannyStory?.met?.()&&!done.includes("agata"))list.unshift("agata");
 return list;
}
function ellaGreetVisitors(b){
 if(!b||b.asleep||nurseryBusy||room.id!=="nursery"||!storySafe()||document.querySelector("dialog[open]"))return;
 const list=ellaNewVisitors();if(!list.length)return;
 const age=stageOf(b,nowSafe()),nanny=list.includes("agata"),friends=list.filter(id=>id!=="agata");
 const frames=[];
 if(age===0&&nanny)frames.push({art:"ella-nanny-greet.webp",text:"Агата познакомилась с Эллой. «Здравствуй, маленькая принцесса!»",friends:[],nanny:true,illustrated:true});
 if(age===0&&friends.length)frames.push({art:friends.length===5?"ella-friends-greet.webp":"ella-stage-0.webp",text:"Друзья заглянули в детскую познакомиться с Эллой.",friends,nanny:false,illustrated:friends.length===5});
 if(age!==0)frames.push({art:"ella-stage-"+age+".webp",text:nanny&&friends.length===0?"Агата познакомилась с Эллой. «Здравствуй, маленькая принцесса!»":"В детской новые гости! Они пришли познакомиться с Эллой.",friends,nanny,illustrated:false});
 if(!frames.length)return;
 const seen=()=>{try{localStorage.setItem(ellaVisitorsKey,JSON.stringify([...new Set([...ellaVisitorsSaved(),...list])]))}catch{};ellaSyncVisitors(b)};
 const first=frames[0];
 if(!ellaCelebrationShow([first.art,"Здравствуй, Элла!",first.text],seen,"visitors"))return;
 const d=ellaCelebrationDialog,next=d.querySelector(".ellaAgeCelebrationNext");
 let i=0;
 function render(){const f=frames[i];d.querySelector(".ellaAgeCelebrationPicture img").src="assets/growth-scenes-v1/"+f.art;d.querySelector("p").textContent=f.text;d.querySelector(".ellaBirthdayCast")?.remove();if(!f.illustrated)d.insertBefore(ellaGuestStrip(f.friends,[],f.nanny),next);next.textContent="Привет! ♡"}
 render();next.onclick=()=>{if(++i<frames.length)render();else d.close()};

}
function ellaSyncVisitors(b){
 if(!b||room.id!=="nursery")return;
 let button=stage.querySelector(".ellaNurseryVisitors");
 const list=ellaNewVisitors();
 if(!list.length||b.asleep){button?.remove();return;}
 if(button)return;
 const bar=stage.querySelector(".babyCareBar");if(!bar)return;
 button=babyButton("visitors","Поздороваться с гостями","👋");
 button.classList.add("ellaNurseryVisitors");
 button.setAttribute("aria-label","Поздороваться с гостями");
 // This button is a new independent action, not an ordinary care action.
 const own=button.cloneNode(true);own.type="button";own.removeAttribute("data-baby-action");
 own.addEventListener("pointerdown",e=>e.stopPropagation());
 own.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();ellaGreetVisitors(b)});
 bar.append(own);
}
/* One real nursery meeting, matching the depicted pet and age; no forced
   pet discovery/room changes. Keep this independent of Ella's growth saves. */
const ellaPetMeetingKey="cloudCastle.ellaNurseryMeeting.v1";
let ellaPetMeetingBusy=false,ellaPetPress=null;
function ellaPetMeetingList(){try{const raw=localStorage.getItem(ellaPetMeetingKey);if(raw==="1")return ["cat"];const j=JSON.parse(raw||"null");return j?.version===2&&Array.isArray(j.seen)?[...new Set(j.seen.filter(x=>typeof x==="string"&&x.length<=48))]:[]}catch{return []}}
function ellaPetMeetingSeen(id){return ellaPetMeetingList().includes(id)}
function ellaPetMeetingMark(id){const seen=ellaPetMeetingList();if(!seen.includes(id)){seen.push(id);try{localStorage.setItem(ellaPetMeetingKey,JSON.stringify({version:2,seen}))}catch{}}}
function ellaPetMeetingCandidate(e){
 if(!e.isTrusted||room.id!=="nursery"||!storySafe()||nurseryBusy||prefs.speech||!story.baby||story.baby.asleep||!(e.target instanceof Element))return null;
 const n=e.target.closest(".pet[data-pet]");return n&&stage.contains(n)&&!ellaPetMeetingSeen(n.dataset.pet)?n:null;
}
async function ellaMeetRealPet(n){
 if(ellaPetMeetingBusy||!n?.isConnected||ellaPetMeetingSeen(n.dataset.pet)||room.id!=="nursery"||!storySafe()||nurseryBusy||prefs.speech||!story.baby||story.baby.asleep)return;
 ellaPetMeetingBusy=true;
 try{
  const list=await window.CloudCastle?.getPets?.()||[];
  const p=list.find(x=>x.id===n.dataset.pet&&x.room==="nursery");
  if(!p||!n.isConnected||room.id!=="nursery"||!storySafe()||nurseryBusy||prefs.speech||!story.baby||story.baby.asleep)return;
  if(ellaPetMeetingSeen(p.id))return;
  // The new original drawing depicts the silver-grey kitten and stage-2 Ella.
  // Never reuse it for another species or age. Actual other meetings happen
  // with the real character and real pet already in this room.
  if(ellaBirthdayPets.includes(p.id)&&stageOf(story.baby,nowSafe())===2){
   ellaCelebrationShow([p.id==="cat"?"ella-pet-meet.webp":"ella-meet-"+p.id+".webp","Первое знакомство!","Зверёк осторожно подошёл к Элле. Теперь у неё новый друг!"],()=>ellaPetMeetingMark(p.id),"pet-meet");return;
  }
  ellaPetMeetingMark(p.id);const q=stage.querySelector(".nurseryBaby");
  if(q){q.classList.add("babyHappy");fromNode(q,"heart");setTimeout(()=>q.classList.remove("babyHappy"),1000);}
  fromNode(n,"heart");storyNotice("Элла познакомилась с новым другом! ♡");
 }catch{}finally{ellaPetMeetingBusy=false}
}
stage.addEventListener("pointerdown",e=>{
 if(e.button!==0||!e.isPrimary)return;
 const n=ellaPetMeetingCandidate(e);ellaPetPress=n?{node:n,id:e.pointerId,x:e.clientX,y:e.clientY}:null;
},true);
stage.addEventListener("pointerup",e=>{
 const press=ellaPetPress;ellaPetPress=null;if(!press||!e.isTrusted||e.pointerId!==press.id)return;
 const baby=stage.querySelector(".nurseryBaby"),r=baby?.getBoundingClientRect();
 const closeToElla=r&&e.clientX>=r.left-65&&e.clientX<=r.right+65&&e.clientY>=r.top-65&&e.clientY<=r.bottom+65;
 if(Math.hypot(e.clientX-press.x,e.clientY-press.y)<22||closeToElla)requestAnimationFrame(()=>ellaMeetRealPet(press.node));
},true);
stage.addEventListener("pointercancel",()=>{ellaPetPress=null},true);

function syncBaby(){if(room.id!=='nursery'){syncEllaTravel();return;}const b=babyState(),q=babyElement();if(!b)return;if(!q){if(!visiting()&&!roomTransition&&stage.querySelector('.art')){clearInterval(babyTimer);babyTimer=0;stage.querySelectorAll('.babyWish,.babyNameTag,.nurseryCradleRim,.nurseryHot,.babyCareBar,.nurseryCabinetButton,.ellaGrowthVisitHint').forEach(n=>n.remove());mountNursery();}return;}const i=stageOf(b,nowSafe()),prevStage=Number(q.dataset.age);renderEllaAgeRoom(i);if(q.dataset.age!==String(i))q.dataset.age=i;if(q.dataset.sleep!==String(b.asleep))q.dataset.sleep=String(b.asleep);q.classList.toggle('babyAsleep',b.asleep);const asset=spriteFor(b,i),img=q.querySelector('img');if(img.dataset.asset!==asset){img.dataset.asset=asset;img.reactionKey='';ellaSwapImage(img,ellaArtURL(asset),asset);positionBaby(q,...babyPos(i,b.asleep));}ellaKeepImage(q,asset);if(!nurseryHeld){const h=(b.asleep||i===0?20:growth[i].size)+'%';if(q.style.getPropertyValue('--babyH')!==h)q.style.setProperty('--babyH',h);}else if(!nurseryCanHold(b))nurseryDrop();q.classList.toggle('babyHeld',nurseryHeld);setEllaSleepSize(b,q,i);const hold=stage.querySelector('[data-baby-action=hold]');if(hold){hold.hidden=i>2;hold.title=nurseryHeld?'Положить Эллу':'Взять Эллу на руки';hold.setAttribute('aria-label',hold.title);hold.setAttribute('aria-pressed',String(nurseryHeld));}const hug=stage.querySelector('[data-baby-action=hug]');if(hug){hug.title=nurseryHeld?'Покачать Эллу':'Обнять';hug.setAttribute('aria-label',hug.title);}const wish=babyWish(b,nowSafe()),speech=stage.querySelector('.babyWish');if(speech){const text=b.asleep?'🌙 Сплю':performance.now()<babyFeelUntil?babyFeelText:wish?`${babyIcons[wish]} ${wish==='clean'&&i<3?'Сменим пелёнку?':babyLabels[wish]}`:'♡ Рада тебя видеть!';if(speech.textContent!==text)speech.textContent=text;speech.classList.toggle('babyWishHappy',!wish&&!b.asleep);}syncMagicButton(b);ellaJourneyBadge(b);syncEllaNurseryButton(b);const play=stage.querySelector('[data-baby-action=play]');if(play){play.title=stageActivities[i];play.setAttribute('aria-label',stageActivities[i]);}const sleepButton=stage.querySelector('[data-baby-action=sleep]');if(sleepButton){sleepButton.setAttribute('aria-label',b.asleep?'Разбудить малышку':'Уложить малышку');const icon=sleepButton.querySelector('span');if(icon){const v=b.asleep?'☀️':'🌙';if(icon.textContent!==v)icon.textContent=v;}sleepButton.classList.toggle('wakeButton',b.asleep);}syncBabyFeel(b,q,asset);syncEllaAgeControls(b);ellaCelebrateAge(b);ellaSyncVisitors(b);}
function babyButton(k,title,icon){const b=makeButton('babyCareButton',title);b.dataset.babyAction=k;const span=el('span');span.textContent=icon;span.className='babyFallbackIcon';if(STORY_ASSETS['tool-'+k]){span.hidden=true;b.append(useArt('tool-'+k,''));}b.append(span);b.title=title;
 let start=null,last=0;b.addEventListener('pointerdown',e=>{e.stopPropagation();start=[e.clientX,e.clientY,e.pointerId];try{b.setPointerCapture(e.pointerId)}catch{}});b.addEventListener('pointercancel',e=>{e.stopPropagation();start=null;});b.addEventListener('pointerup',e=>{e.stopPropagation();const o=start;start=null;if(!o||o[2]!==e.pointerId)return;last=performance.now();const dist=Math.hypot(e.clientX-o[0],e.clientY-o[1]);const r=babyElement()?.getBoundingClientRect();if(dist<20||(r&&e.clientX>=r.left-20&&e.clientX<=r.right+20&&e.clientY>=r.top-20&&e.clientY<=r.bottom+20))babyCare(k);});b.addEventListener('click',e=>{e.stopPropagation();if(performance.now()-last>450)babyCare(k);});return b;}
window.CastleNurseryThemeAnchors=updateNurseryThemeAnchors;
function nurseryHot(x,y,w,h,title,act){const b=makeButton('nurseryHot',title);b.dataset.nurseryAction=act;nurserySetRect(b,nurseryHotRect(act)||[x,y,w,h]);b.title=title;for(const e of ['pointerdown','pointerup','pointermove'])b.addEventListener(e,ev=>ev.stopPropagation());b.addEventListener('click',ev=>{ev.stopPropagation();if(prefs.speech)return void educationalTap(b,({sleep:'cradle',wear:'wardrobe',play:'toys'})[act]);babyCare(act);});stage.append(b);}
function mountNursery(){const b=babyState();if(!b)return;const i=stageOf(b,nowSafe()),baby=makeButton('nurseryBaby','Элла, младшая сестрёнка');baby.dataset.age=i;const im=useArt(spriteFor(b,i),'Элла');im.dataset.asset=spriteFor(b,i);baby.append(im);positionBaby(baby,...babyPos(i,b.asleep));for(const ev of ['pointerdown','pointerup','pointermove'])baby.addEventListener(ev,e=>e.stopPropagation());baby.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(baby,'ella');if(ellaCanTravel(b))openEllaMenu();else babyCare(b.asleep?'sleep':stageOf(b,nowSafe())<=2?'hold':'hug');});stage.append(baby);const wish=el('div','babyWish');wish.setAttribute('role','status');stage.append(wish);const nameTag=el('span','babyNameTag');nameTag.textContent='Элла';stage.append(nameTag);
 const rim=el('div','nurseryCradleRim');rim.style.backgroundImage=`url(${STORY_ASSETS.nursery})`;stage.append(rim);lowerNurseryCradle();nurseryRim(rim);nurseryHot(5,45,19,25,'Колыбелька','sleep');nurseryHot(79,20,19,23,'Гардероб Эллы','wear');mountNurseryCabinet();const bar=el('div','babyCareBar');bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Уход за Эллой');for(const k of ['food','hold','hug','clean','play','sleep','wear','travel'])bar.append(babyButton(k,{food:'Накормить',hold:'Взять Эллу на руки',hug:'Обнять',clean:'Умыть и переодеть',play:'Поиграть',sleep:'Уложить или разбудить',wear:'Открыть гардероб',travel:'Гулять вместе'}[k],k==='travel'?'👣':babyIcons[k]||'🤲'));stage.append(bar);syncBaby();babyTimer=setInterval(()=>{if(room.id!=='nursery'||(document.hidden||window.CastlePlatformEmbedPaused?.()===true))return;syncBaby();const child=babyElement(),state=babyState(),age=stageOf(state,nowSafe());if(!child||!state||state.asleep||nurseryBusy||age<3||!shade.hidden)return;const [x,y]=babyPos(age,false),nx=x+(Math.random()>.5?1:-1)*(age>=4?Math.random()*15:Math.random()*8);positionBaby(child,limit(nx,22,68),y);child.classList.toggle('babyWalking',age>=4);setTimeout(()=>child.classList.remove('babyWalking'),1400);},7800);}
function syncMagicButton(b){
 const ready=magicReady(b,nowSafe())&&!b.asleep,existing=stage.querySelector('.babyMagicButton');
 if(!ready){existing?.remove();return;}
 if(!existing){
 const btn=makeButton('babyMagicButton','Волшебный сюрприз для Эллы','<i aria-hidden="true">✦</i><span>Чудо!</span>');
 for(const ev of ['pointerdown','pointermove','pointerup'])btn.addEventListener(ev,e=>e.stopPropagation());
 btn.addEventListener('click',e=>{e.stopPropagation();revealBabyMagic()});stage.append(btn);}
 if(magicCue!==stageOf(b,nowSafe())&&!nurseryBusy){
  magicCue=stageOf(b,nowSafe());storyChime();storyNotice('Псс… Здесь случится чудо!');
 }
}
function babyConfetti(x,y){
 if(reduced.matches)return;const layer=el('div','babyConfetti');layer.style.left=x+'%';layer.style.top=y+'%';
 const palette=['#f29abe','#fce39a','#c8b3ee','#a5d9cb','#ffeaf7'];
 for(let i=0;i<32;i++){const f=el('span');let a=(Math.PI*2*i)/32,dist=100+Math.random()*180;f.textContent=i%4===0?'✦':i%4===1?'♡':'◆';f.style.setProperty('--dx',Math.cos(a)*dist+'px');f.style.setProperty('--dy',Math.sin(a)*dist-80+'px');f.style.setProperty('--turn',((i%2?1:-1)*(150+Math.random()*420))+'deg');f.style.color=palette[i%5];f.style.fontSize=(9+Math.random()*16)+'px';f.style.animationDelay=(Math.random()*.15)+'s';layer.append(f);}
 stage.append(layer);setTimeout(()=>layer.remove(),1750);
}
function revealBabyMagic(){
 const b=babyState(),child=babyElement();if(!storySafe()||room.id!=='nursery'||nurseryBusy||!b||!child||b.asleep||!magicReady(b,nowSafe()))return;
 if(nurseryHeld)nurseryDrop();nurseryResetAccessory();nurseryBusy=true;const ticket=++nurseryRun;const rect=child.getBoundingClientRect(),box=stage.getBoundingClientRect(),x=(rect.left+rect.width/2-box.left)/box.width*100,y=(rect.top+rect.height*.45-box.top)/box.height*100;
 stage.querySelector('.babyMagicButton')?.remove();const halo=el('div','babyMagicHalo');halo.style.left=x+'%';halo.style.top=y+'%';stage.append(halo);storyChime();
 setTimeout(()=>{if(ticket!==nurseryRun||room.id!=='nursery'){halo.remove();return;}if(!revealNextStage(b,nowSafe())){nurseryBusy=false;halo.remove();syncBaby();return;}writeStory();syncBaby();const next=babyElement();if(next){const r=next.getBoundingClientRect();const nx=(r.left+r.width/2-box.left)/box.width*100,ny=(r.top+r.height*.46-box.top)/box.height*100;babyConfetti(nx,ny);fromNode(next,'star');next.classList.add('babyHappy');setTimeout(()=>next.classList.remove('babyHappy'),1000);}if(prefs.fx){tone('hello');setTimeout(()=>{if(room.id==='nursery')tone('food')},180)}storyNotice('Какое чудо! Элла подросла!');react(girl,'surprise','Ура!');setTimeout(()=>{halo.remove();if(ticket===nurseryRun){nurseryBusy=false;syncBaby();}},950);},reduced.matches?50:530);
}
function openBabyWardrobe(){if(visiting())return;const b=babyState();if(!b)return;const i=stageOf(b,nowSafe());openPanel('babyWardrobe','Гардероб Эллы');const grid=el('div','babyWardrobeGrid');const options=outfitOptions(i);if(options.length>4)grid.classList.add('babyWardrobeLarge');options.forEach(([asset,originalName],n)=>{const name=ellaArtOutfitName(asset,originalName);const btn=makeButton('babyOutfitCard',name);btn.append(useArt(asset,name));const l=el('span');l.textContent=name;btn.append(l);btn.setAttribute('aria-pressed',String((b.outfits[i]||0)===n));btn.onclick=()=>{if(visiting()||story.baby!==b||stageOf(b,nowSafe())!==i)return;b.outfits[i]=n;writeStory();closePanel();syncBaby();const node=babyElement();if(node){fromNode(node,'star');node.classList.add('babyHappy');setTimeout(()=>node.classList.remove('babyHappy'),1000);}if(prefs.fx)tone('fabric');react(girl,'proud','Красавица!');};grid.append(btn);});panel.append(grid);if(i<6){const hint=el('p','hint');hint.textContent='Новые наряды появятся, когда Элла подрастёт.';panel.append(hint);}}
function careParticles(k,child,mealKey=null){if(!child)return;if(k!=='food'&&k!=='clean')window.CastleActionVoiceR40?.event('ella:'+k);babyCareEmotion(k);fromNode(child,k==='clean'?'bubble':k==='play'?'star':k==='food'?'food':'heart');if(prefs.fx)tone(k==='food'?(['water','juice'].includes(mealKey)?'sip':'munch'):k==='clean'?'bubble':k==='sleep'?'fabric':k==='play'?'hello':'tap');const n=el('span','babyCareSpark'),age=stageOf(story.baby,nowSafe());n.textContent=k==='play'?['♪','♡','🧩','⚽','🌟','🎨','📖'][age]:({food:age<2?'🍼':'🥣',hug:'💗',clean:'🫧',sleep:'🌙'}[k]||'♡');child.append(n);setTimeout(()=>n.remove(),1100);}
function babyCare(k){if(visiting())return;if(k==='travel'){ellaToggleFollow();return;}if(prefs.speech&&room.id==='nursery')return void educationalTap(null,({food:ellaProfile().food==='food'?'bottle':ellaProfile().food,hug:'ella',clean:'soap',play:'toys',sleep:stageOf(babyState(),nowSafe())<3?'cradle':'bed',wear:'dress'})[k]||'ella');if(room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy)return;const b=babyState(),child=babyElement();if(!b||!child)return;if(k!=='play')ellaClearPlaypen(child);if(k==='play')return ellaAgePlay();if(k==='wear')return openBabyWardrobe();if(k==='hold'){if(stageOf(b,nowSafe())>2)return;if(b.asleep){b.asleep=false;writeStory();syncBaby();}if(!nurseryCanHold(b))return;if(nurseryHeld){if(window.CastlePlaytestR34){const ticket=++nurseryHoldTicket,[cx,cy]=babyPos(stageOf(b,nowSafe()),false);nurseryBusy=true;walkPrincess(limit(cx+9,12,88),limit(cy+10,72,92),()=>{if(ticket===nurseryHoldTicket&&room.id==='nursery'&&nurseryHeld){nurseryBusy=false;nurseryDrop();}});setTimeout(()=>{if(ticket===nurseryHoldTicket)nurseryBusy=false},4600);}else nurseryDrop();}else nurseryTake();return;}if(k==='hug'&&nurseryHeld)return nurseryRock();if(k==='food'&&stageOf(b,nowSafe())<2&&nurseryCanHold(b)&&!nurseryHeld)return nurseryTake(()=>babyCare('food'));if(!careKinds.includes(k))return;if(b.asleep){if(k==='sleep'||k==='hug'){b.asleep=false;writeStory();syncBaby();careParticles('hug',child);}return;}
 nurseryBusy=true;const ticket=++nurseryRun,age=stageOf(b,nowSafe()),mealKey=ellaMeal(b),x=parseFloat(child.style.left)||30,y=parseFloat(child.style.top)||60;abortHero();let done=false;const complete=()=>{if(done)return;done=true;if(ticket!==nurseryRun||room.id!=='nursery'){nurseryBusy=false;return;}const before=stageOf(b,nowSafe());recordCare(b,k,nowSafe());if(k==='sleep'){if(nurseryHeld)nurseryDrop();b.asleep=true;b.following=false;b.sleepAt=nowSafe();}if(k==='food'){nurseryResetAccessory();nurseryCryUntil=0;ellaSelectedMeal=null;if(age>=2)nurseryShowAccessory(mealKey,1550);}writeStory();syncBaby();if(k!=='sleep'){child.classList.add('babyHappy');setTimeout(()=>child.classList.remove('babyHappy'),1200);}careParticles(k,child);animate(girl,k==='hug'?'patting':k==='food'?'mealNod':k==='play'?'welcome':'patting',900);react(girl,k==='food'?'yum':k==='sleep'?'thought':'joy',k==='food'?'Ням-ням!':k==='sleep'?'Сладких снов':'♡');setTimeout(()=>{if(ticket===nurseryRun){nurseryBusy=false;syncBaby();}},650);};if(nurseryHeld){if(k==='food'){nurseryShowAccessory(mealKey,1150);setTimeout(complete,1000);}else if(k==='sleep'){nurseryDrop();walkPrincess(23,75,complete);}else setTimeout(complete,430);}else walkPrincess(limit(x+(parseFloat(girl.style.left)<x?-12:12),12,88),limit(y+18,75,92),complete);setTimeout(()=>{if(ticket===nurseryRun&&!done){nurseryBusy=false;done=true;}},4500);}
/* A kind castle helper. Only fulfill a request explicitly delegated by the player. */
const nannyLabels={food:['🥣','Накормить'],wash:['🫧','Помыть'],yard:['🌿','Погулять'],hug:['💗','Обнять'],sleep:['🌙','Уложить спать'],tummy:['🤍','Дать полезную еду']};
/* One-time pet helper encounter only. No nursery, Ella, or child-care logic at all. */
const NANNY_STORY_KEY='cloudCastle.nannyStory.v1';
const NANNY_STORY_ART='./assets/nanny-story/';
const NANNY_STORY_FRAMES=Object.freeze([
 ['shelter','Облачный приют','Когда-то среди облаков стоял маленький приют. Там Агата заботилась о зверятах, которым некуда было идти.'],
 ['care','Добрые руки','В холодные вечера Агата согревала промокшие лапки, кормила малышей и укладывала их спать под тёплыми одеяльцами.'],
 ['home','Шкатулка зверят','В своей шкатулке Агата хранит дорогие воспоминания о каждом зверьке. А теперь, когда в замке появились новые друзья, она всегда готова помочь им.']
]);
let nannyStorySaveData=null;
function nannyStoryData(){
 if(nannyStorySaveData)return nannyStorySaveData;
 let raw=null;try{raw=JSON.parse(localStorage.getItem(NANNY_STORY_KEY)||'null')}catch{}
 nannyStorySaveData={version:1,met:raw?.version===1&&raw.met===true,seen:raw?.version===1&&Number.isInteger(raw.seen)?Math.max(0,Math.min(NANNY_STORY_FRAMES.length,raw.seen)):0};
 return nannyStorySaveData;
}
function nannyStorySave(){try{localStorage.setItem(NANNY_STORY_KEY,JSON.stringify(nannyStoryData()))}catch{}}
function nannyStoryHasPets(){return Array.isArray(pets)&&pets.length>0;}
function nannyStoryImage(id,alt){const im=el('img');im.src=NANNY_STORY_ART+id+'.webp';im.alt=alt;im.draggable=false;im.decoding='async';return im;}
function nannyStoryFigure(id,title,caption){
 const fig=el('figure','nannyStoryFigure');fig.append(nannyStoryImage(id,title));const cap=el('figcaption');cap.textContent=caption;fig.append(cap);return fig;
}
function nannyStorySyncBell(){
 const bell=document.getElementById('nannyBell');if(!bell)return;
 if(!nannyStoryHasPets())bell.hidden=true;
 const met=nannyStoryData().met;bell.classList.toggle('nannyStoryUnknown',!met);
 let neutral=bell.querySelector('.nannyStoryBellNeutral');
 if(!neutral){neutral=el('span','nannyStoryBellNeutral');neutral.setAttribute('aria-hidden','true');neutral.innerHTML='<svg viewBox="0 0 42 42" width="32" height="32" fill="none"><path d="M22 8c0-3-4-3-4 0M11 28c4-5 4-9 4-14 0-5 3-8 6-8s6 3 6 8c0 5 0 9 4 14" stroke="#996b80" stroke-width="2.4" fill="#fbe1ad" stroke-linecap="round"/><path d="M10 28c0 2 5 4 11 4s11-2 11-4" stroke="#996b80" stroke-width="2.4" fill="#edb86a"/><circle cx="21" cy="33" r="2.4" fill="#9b6877"/><path d="M31 7l2 3 3 1-3 1-2 3-1-3-3-1 3-1z" fill="#e1ae65"/></svg>';bell.append(neutral);}
 neutral.hidden=met;
 const avatar=bell.querySelector('img');if(avatar)avatar.hidden=!met;
}
function nannyStoryAttachNannyPanel(head){
 const st=nannyStoryData();
 if(!st.met){
  st.met=true;nannyStorySave();
  const pic=head.querySelector('img');if(pic)pic.hidden=true;
  const figure=nannyStoryFigure('greeting','Встреча с няней зверят у замка','— Привет! Я няня зверят. Если нужна помощь, позови меня!');
  head.before(figure);nannyStorySyncBell();
 }
}
function nannyStoryAppendMemory(){
 const st=nannyStoryData();if(!st.met||st.seen>=NANNY_STORY_FRAMES.length)return;
 const b=makeButton('nannyStoryPanelLink','Посмотреть воспоминания о приюте');b.textContent='✧ История приюта';b.onclick=nannyStoryOpenMemory;panel.append(b);
}
function nannyStoryOpenMemory(){
 const st=nannyStoryData();
 if(!st.met||!nannyStoryHasPets()||visiting()||nannyBusy||currentPanel!=='nanny'||st.seen>=NANNY_STORY_FRAMES.length)return;
 const total=NANNY_STORY_FRAMES.length;
 openPanel('nannyStory','Облачный приют');
 function finish(){closePanel();openNanny();}
 function draw(){
  if(currentPanel!=='nannyStory')return;
  const i=st.seen;if(i>=total){finish();return;}
  const [id,title,caption]=NANNY_STORY_FRAMES[i];
  panel.querySelector('.nannyStoryPages')?.remove();
  const page=el('div','nannyStoryPages');const h=el('h3');h.textContent=title;page.append(h,nannyStoryFigure(id,title,caption));
  const controls=el('div','nannyStoryActions'),skip=makeButton('nannyStorySkip','Пропустить сказку'),next=makeButton('nannyStoryNext',i===total-1?'К питомцам':'Дальше');
  skip.textContent='Пропустить';next.textContent=i===total-1?'К питомцам ✓':'Дальше →';
  skip.onclick=()=>{st.seen=total;nannyStorySave();finish();};
  next.onclick=()=>{if(currentPanel==='nannyStory')draw();};controls.append(skip,next);page.append(controls);panel.append(page);
  // Mark the current picture only. Closing midway resumes on the next unseen card.
  st.seen=i+1;nannyStorySave();
 }
 draw();
}
window.CastleNannyStory=Object.freeze({met:()=>nannyStoryData().met,state:()=>({...nannyStoryData()})});

let nannyBusy=false,nannyActive=null,nannyCancelled=false,nannyPhase='idle';
function nannyTasks(){const list=[];for(const p of pets){const a=actors.get(p.id),k=nannyNeed(p,window.CastleNeeds?.request(p.id),petIsSleeping(p.id),a?.state);if(k)list.push({id:p.id,kind:k,name:word(p.id),pet:p});}return list;}
function syncNannyBell(){const btn=document.querySelector('#nannyBell');if(!btn)return;btn.hidden=visiting()||!shade.hidden||stage.hasAttribute('data-bath-private');const count=nannyTasks().length;btn.disabled=false;btn.classList.toggle('nannyWorking',nannyBusy);btn.querySelector('small').textContent=nannyBusy?'×':String(count);btn.querySelector('small').hidden=!count&&!nannyBusy;btn.setAttribute('aria-label',nannyBusy?'Убрать няню, она помогает питомцу':'Позвать няню. Просьб питомцев: '+count);nannyStorySyncBell();}
function nannyAt(node,x,y,k='idle',face=1){if(!node)return;node.style.left=x+'%';node.style.top=y+'%';node.style.zIndex=String(Math.round(y)+4);node.dataset.pose=k;const img=node.querySelector('img');if(img.dataset.pose!==k){img.src=STORY_ASSETS['nanny-'+k];img.dataset.pose=k;}img.style.transform=face===-1?'scaleX(-1)':'';}
function nannyLocation(a){
 const pet=a?.node;if(!pet?.isConnected)return null;
 const box=pet.getBoundingClientRect();const [x,y]=normalized(box.left+box.width/2,box.bottom);
 const gx=parseFloat(girl?.style.left)||50;
 const candidates=[limit(x-15,9,91),limit(x+15,9,91)];candidates.sort((l,r)=>Math.abs(r-gx)-Math.abs(l-gx));
 const side=candidates.find(v=>Math.abs(v-x)>9)??candidates[0];
 return{x:side,y:limit(y,65,91),face:side>x?-1:1,petX:x,petY:y};
}
function mountNanny(){
 let node=stage.querySelector('.nannyScene');
 if(!nannyBusy||nannyCancelled||!nannyActive||visiting()||stage.hasAttribute('data-bath-private')||nannyPhase==='leaving'||room.id==='wardrobe'){node?.remove();return null;}
 const a=actors.get(nannyActive.id),pos=nannyLocation(a);
 // If the pet is in another room, show Agatha briefly by the door, then let her travel independently.
 if(!pos&&nannyPhase!=='arriving'){node?.remove();return null;}
 if(!node){
  node=el('div','nannyScene');node.setAttribute('aria-hidden','true');
  const img=useArt('nanny-idle','');img.dataset.pose='idle';node.append(img);stage.append(node);
  const entry=pos?(pos.x<50?7:93):9;
  nannyAt(node,entry,87,'idle',entry<50?1:-1);
  if(pos&&nannyPhase==='arriving')requestAnimationFrame(()=>{if(node.isConnected&&nannyActive&&nannyPhase==='arriving')nannyAt(node,pos.x,pos.y,'idle',pos.face);});
 } 
 if(pos&&nannyPhase==='working'){const kind=nannyActive.kind;nannyAt(node,pos.x,pos.y,['hug','wash','sleep'].includes(kind)?'kneel':kind==='food'||kind==='tummy'?'serve':'idle',pos.face);node.dataset.task=kind;node.style.zIndex='104';}
 return node;
}
function removeNannyProps(){for(const n of stage.querySelectorAll('.nannyTaskProp'))n.remove();}
function nannyShowAction(task){
 removeNannyProps();
 const a=actors.get(task.id),pos=nannyLocation(a);if(!a||!pos||a.node.matches('.held,.inPetTub')||stage.hasAttribute('data-bath-private'))return;
 const n=mountNanny();if(!n)return;
 pauseAnimal(task.id);a.until=Math.max(a.until,performance.now()+3600);
 if(['food','tummy','wash'].includes(task.kind)){
  const tool=el('span','nannyTaskProp');tool.dataset.task=task.kind;tool.setAttribute('aria-hidden','true'); 
  if(task.kind==='wash')tool.append(careIcon('sponge'));
  else tool.innerHTML=pantryArt(['rabbit','sheep','pony','horse','unicorn'].includes(a.p.look)?'vegetables':'soup');
  const b=a.node.getBoundingClientRect(),[x,y]=normalized(b.left+b.width*.5,b.top+b.height*(task.kind==='wash'?.52:.32));
  tool.style.left=x+'%';tool.style.top=y+'%';tool.style.setProperty('--from-x',(pos.x-x)+'%');stage.append(tool);
 }
 if(task.kind==='hug'){fromNode(a.node,'heart');a.node.classList.add('nannyPetHappy');}
 if(task.kind==='wash'){fromNode(a.node,'bubble');a.node.classList.add('nannyPetHappy');}
 if(task.kind==='sleep')fromNode(a.node,'star');
 if(task.kind==='yard'&&a.seat==null&&!a.p.bellySleep){animalWalk(a,pos.x<50?10:90,Math.max(a.y,82),performance.now(),'idle');if(a.walking)a.walking.ms=850;}
}
function nannyLeave(){
 removeNannyProps();for(const n of stage.querySelectorAll('.nannyPetHappy'))n.classList.remove('nannyPetHappy');
 const node=stage.querySelector('.nannyScene');if(node){const x=parseFloat(node.style.left)||50;nannyAt(node,x<50?4:96,87,'idle',x<50?-1:1);node.classList.add('nannyLeaving');}
}

function dismissNanny(){nannyCancelled=true;nannyActive=null;nannyPhase='idle';removeNannyProps();stage.querySelector('.nannyScene')?.remove();if(currentPanel==='nanny')closePanel();if(nannyBusy)nannyNotice('Няня отдыхает ♡');syncNannyBell();}
function nannyNotice(t){stage.querySelector('.nannyNotice')?.remove();const n=el('div','nannyNotice');n.append(useArt('nanny-avatar',''));const label=el('span');label.textContent=t;n.append(label);n.setAttribute('role','status');stage.append(n);setTimeout(()=>n.remove(),3500);}
function openNanny(){if(nannyBusy){dismissNanny();return;}if(!storySafe()||stage.hasAttribute('data-bath-private')||!nannyStoryHasPets())return;window.CastleNeeds?.refresh();const tasks=nannyTasks();openPanel('nanny','Няня Агата');const head=el('div','nannyIntro'),pic=useArt('nanny-idle','Няня Агата'),msg=el('p');msg.textContent=tasks.length?'Кому помочь? Я позабочусь о питомцах.':'У всех всё хорошо! Позови меня, когда кто-то попросит помощи.';head.append(pic,msg);panel.append(head);nannyStoryAttachNannyPanel(head);const rest=makeButton('nannyRest','Отправить няню отдыхать','Отправить отдыхать');rest.onclick=dismissNanny;panel.append(rest);if(!tasks.length){nannyStoryAppendMemory();return;}const grid=el('div','nannyTaskGrid');for(const task of tasks){const b=makeButton('nannyTask',task.name+': '+nannyLabels[task.kind][1]);const frame=castlePetFrames(task.pet)?.idle;if(frame?.url){const img=el('img');img.src=artURL(frame.url);img.alt='';b.append(img)}else{const i=el('span');i.textContent='🐾';b.append(i)}const words=el('span'),title=el('strong'),act=el('small');title.textContent=task.name;act.textContent=nannyLabels[task.kind].join(' ');words.append(title,act);b.append(words);b.onclick=()=>beginNanny([task]);grid.append(b);}panel.append(grid);const all=makeButton('nannyAll','Помоги всем','✨ Помоги всем');all.onclick=()=>beginNanny(tasks);panel.append(all);nannyStoryAppendMemory();}
function clearNannySeat(id){const seats=seatedKitchen();let changed=false;for(const k of Object.keys(seats))if(seats[k]===id){delete seats[k];changed=true;}if(changed)putJSON('kitchenSeats',seats);}
async function nannyMovePet(p,target,bedSlot=null){const id=p.id,bed=bedtime();for(const k of Object.keys(bed.pets))if(bed.pets[k]===id)delete bed.pets[k];bed.yard=bed.yard.filter(x=>x!==id);bed.yardAwake=bed.yardAwake.filter(x=>x!==id);
 if(bedSlot!==null){if(bedSlot==='yard')bed.yard.push(id);else {bed.pets[bedSlot]=id;if(Object.keys(bed.pets).length>=nestPoints.length){const assigned=new Set(Object.values(bed.pets));for(const other of pets)if(other.id!==id&&!assigned.has(other.id)&&!bed.yard.includes(other.id)&&!bed.yardAwake.includes(other.id))bed.yardAwake.push(other.id);}}}else bed.yardAwake.push(id);
 const fresh={...p,room:target};delete fresh.position;delete fresh.bellySpot;await db('pets','put',fresh);writeBedtime(bed);clearNannySeat(id);const old=pets.find(x=>x.id===id);if(old){Object.assign(old,fresh);delete old.position;delete old.bellySpot;}return true;}
async function applyNanny(task){if(visiting())return false;const p=await db('pets','get',task.id)||pets.find(x=>x.id===task.id);if(!p)return false;const a=actors.get(task.id),request=nannyNeed(p,window.CastleNeeds?.request(task.id),petIsSleeping(task.id),a?.state);if(request!==task.kind)return false;const node=a?.node;let moved=false,ok=true;
 switch(request){
  case 'food':case 'tummy':{const meal=['rabbit','sheep','pony','horse','unicorn'].includes(p.look)?'vegetables':'soup';ok=await feedOne(p,meal);break;}
  case 'wash':{p.cleanAt=Date.now();await db('pets','put',p);const old=pets.find(x=>x.id===p.id);if(old)old.cleanAt=p.cleanAt;window.CastleNeeds?.care(p.id,'wash');break;}
  case 'hug':window.CastleNeeds?.care(p.id,'hug');break;
  case 'yard':moved=await nannyMovePet(p,'courtyard');window.CastleNeeds?.care(p.id,'yard');break;
  case 'sleep':{const plan=nannySleepPlan(bedtime(),nestPoints.length,storyOpen('bedroom'),courtyardResidents.has(p.id));moved=await nannyMovePet(p,plan.room,plan.slot);window.CastleNeeds?.care(p.id,'sleep');break;}
  default:return false;
 }
 if(!ok)return false;
 if(node?.isConnected&&!moved){pauseAnimal(p.id);fromNode(node,request==='wash'?'bubble':request==='food'||request==='tummy'?'food':'heart');if(prefs.fx)tone(request==='wash'?'bath':request==='food'||request==='tummy'?'food':'hello');}
 if(moved&&(room.id===p.room||room.id===pets.find(x=>x.id===p.id)?.room))await loadWorld();
 window.CastleNeeds?.refresh();return true;
}
async function beginNanny(tasks){
 if(nannyBusy||visiting()||!tasks.length)return;
 nannyBusy=true;nannyCancelled=false;closePanel();syncNannyBell();let done=0;
 const rest=ms=>new Promise(resolve=>setTimeout(resolve,reduced.matches?Math.min(ms,140):ms));
 try{
  for(const t of tasks){
   if(visiting()||nannyCancelled)break;
   if(!nannyTasks().some(x=>x.id===t.id&&x.kind===t.kind))continue;
   nannyActive=t;nannyPhase='arriving';const a=actors.get(t.id),inRoom=!!a?.node?.isConnected;
   if(inRoom){pauseAnimal(t.id);a.until=performance.now()+3500;}
   mountNanny();nannyNotice(inRoom?'Помогу: '+t.name:'Иду помочь: '+t.name);
   await rest(800);if(visiting()||nannyCancelled)break;
   nannyPhase='working';mountNanny();nannyShowAction(t);
   await rest(1100);if(visiting()||nannyCancelled)break;
   if(await applyNanny(t)){done++;nannyNotice('Готово! '+t.name+' ♡');storyChime();}
   await rest(850);nannyPhase='leaving';nannyLeave();await rest(450);
   removeNannyProps();stage.querySelector('.nannyScene')?.remove();
  }
 }catch{nannyNotice('Не получилось. Попробуем ещё раз?');}
 finally{const stopped=nannyCancelled;nannyBusy=false;nannyActive=null;nannyPhase='idle';nannyCancelled=false;removeNannyProps();stage.querySelector('.nannyScene')?.remove();for(const n of stage.querySelectorAll('.nannyPetHappy'))n.classList.remove('nannyPetHappy');syncNannyBell();if(!stopped&&done>1)nannyNotice('Все поручения выполнены! ♡');}
}
const nannyBell=makeButton('nannyBell','Позвать няню','');nannyBell.id='nannyBell';nannyBell.append(useArt('nanny-avatar',''));const nannyBadge=el('small');nannyBadge.hidden=true;nannyBell.append(nannyBadge);nannyBell.onclick=openNanny;document.body.append(nannyBell);nannyStorySyncBell();setInterval(syncNannyBell,1400);

/* The two girls keep their own gentle, non-punitive needs and distinct voices.
   Only the visible sprite's face is changed; outfits, movement and saved art are untouched. */
const REACT_AUDIO={"princess-giggle":"./assets/princess-giggle-v516.mp3","princess-sigh":"./assets/princess-sigh-v523.mp3"};
const babyFaceAnchors={
 "ella-royal-blue":[0.508,0.291,0.192],"ella-royal-violet":[0.492,0.29,0.238],"ella-royal-jade":[0.504,0.294,0.22],"ella-royal-play":[0.506,0.256,0.23],
 'alt-0':[.52,.33,.23],'alt-1':[.47,.29,.17],'alt-2':[.574,.365,.22],'alt-3':[.85,.38,.16],
 'alt-4':[.58,.24,.21],'alt-5':[.60,.187,.21],'alt-6':[.52,.20,.17],
 'extra-0a':[.45,.39,.22],'extra-0b':[.45,.40,.22],'extra-1':[.51,.44,.28],'extra-2':[.474,.370,.23],
 'extra-3':[.554,.298,.23],'extra-4':[.50,.303,.25],'extra-5':[.508,.308,.23],'extra-6':[.50,.25,.23],
 'gown-0':[.508,.274,.23],'gown-1':[.495,.288,.25],'gown-2':[.50,.303,.24],'gown-3':[.51,.298,.25],'gown-pink':[.50,.298,.26],
 'growth-0':[.52,.34,.20],'growth-1':[.50,.428,.26],'growth-2':[.395,.389,.24],'growth-3':[.521,.356,.25],
 'growth-4':[.515,.308,.24],'growth-5':[.525,.317,.26],'growth-6':[.50,.293,.26]
};
let heroFeelUntil=0,heroFeelKind='',heroFeelText='',heroNoteAt=0,heroLastCare='',heroLastNeeds='',heroNeedShowUntil=0,heroNeedNext=0,babyFeelUntil=0,babyFeelKind='',babyFeelText='',reactionAudio=null,lastReactionSound=-Infinity,lastReactionKind='';
const babyFaceCache=new Map();
function quietReaction(){if(reactionAudio){try{reactionAudio.pause();reactionAudio.src='';}catch{}reactionAudio=null}}
function playReaction(who,kind){
 if(!prefs.fx||prefs.speech||(document.hidden||window.CastlePlatformEmbedPaused?.()===true)||visiting()||!shade.hidden||roomTransition||partyData||voiceScene||castMic||!speech.paused||window.speechSynthesis?.speaking)return;
 const key=who+'-'+kind,now=performance.now(),url=REACT_AUDIO[key],chime=kind==='sigh'||kind==='coo';if((!url&&!chime)||now-lastReactionSound<2200||key===lastReactionKind&&now-lastReactionSound<5800)return;
 lastReactionSound=now;lastReactionKind=key;quietReaction();
 if(chime){
  // A soft original glass/wood note instead of the unwanted voiced hum.
  const a=getAudio();if(!a||a.state!=='running')return;
  const notes=kind==='coo'?[784,988]:who==='ella'?[587,523]:[659,587];
  for(let i=0;i<notes.length;i++)try{
   const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+.12*i,f=notes[i];
   o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);
   g.gain.exponentialRampToValueAtTime(kind==='coo'?.018:.023,t+.018);
   g.gain.exponentialRampToValueAtTime(.0001,t+.22);
   o.connect(g);g.connect(a.destination);effectActive.add(o);o.onended=()=>{effectActive.delete(o);try{o.disconnect();g.disconnect()}catch{}};o.start(t);o.stop(t+.23);
  }catch{}
  return;
 }
 try{const a=new Audio(url);a.volume=who==='ella'?.29:kind==='sigh'?.43:kind==='pleased'?.55:.52;reactionAudio=a;a.onended=a.onerror=()=>{if(reactionAudio===a)reactionAudio=null;};a.play().catch(()=>{if(reactionAudio===a)reactionAudio=null;});}catch{}
}
function spriteSample(context,x,y,r,w,h){
 const values=[];
 for(let iy=-r;iy<=r;iy+=Math.max(1,r))for(let ix=-r;ix<=r;ix+=Math.max(1,r)){const p=context.getImageData(Math.max(0,Math.min(w-1,Math.round(x+ix))),Math.max(0,Math.min(h-1,Math.round(y+iy))),1,1).data;if(p[3]>238&&p[0]>100&&p[0]>=p[1]&&p[1]>=p[2]*.7)values.push([p[0],p[1],p[2]]);}
 if(!values.length)return null;return values.reduce((a,v)=>a.map((x,i)=>x+v[i]/values.length),[0,0,0]).map(Math.round);
}
function facePatch(ctx,img,x,y,d,mood,baby=false){
 const w=ctx.canvas.width,h=ctx.canvas.height;
 if(!(d>=8&&x>.45*d&&x<w-.45*d&&y>.3*d&&y<h-.3*d))return false;
 // The old implementation copied the complete portrait to a second canvas
 // only to inspect a few pixels. Crop exactly the region containing the three
 // samples, keeping integer coordinates and all original source pixels.
 const spread=Math.max(1,Math.round(d*.04)),sx=Math.max(0,Math.floor(x-d*.48)-spread),sy=Math.max(0,Math.floor(y-d*.35)-spread),sw=Math.min(w-sx,Math.ceil(x+d*.48)+spread-sx+1),sh=Math.min(h-sy,Math.ceil(y+d*.35)+spread-sy+1);
 const ref=document.createElement('canvas');ref.width=sw;ref.height=sh;const c=ref.getContext('2d',{willReadFrequently:true});if(!c)return false;c.drawImage(img,sx,sy,sw,sh,0,0,sw,sh);
 const left=spriteSample(c,x-.39*d-sx,y-.02*d-sy,spread,sw,sh),right=spriteSample(c,x+.39*d-sx,y-.02*d-sy,spread,sw,sh),chin=spriteSample(c,x-sx,y+.24*d-sy,spread,sw,sh);ref.width=ref.height=1;
 if(!left||!right||!chin)return false;
 const skin=left.map((n,i)=>Math.round((n+right[i]+chin[i])/3));
 ctx.save();ctx.translate(x,y);ctx.scale(d,d);
 const g=ctx.createRadialGradient(0,.01,.03,0,.01,.435),rgba=(a,b)=>'rgba('+a.join(',')+','+b+')';
 g.addColorStop(0,rgba(skin,1));g.addColorStop(.67,rgba(skin,1));g.addColorStop(1,rgba(skin,0));
 ctx.save();ctx.scale(1,.57);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,.01,.455,.455,0,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.lineJoin='round';ctx.lineCap='round';
 if(mood==='sad'){
  // A small rounded baby pout or a slightly downturned older princess mouth.
  const a=baby?.135:.19;
  ctx.beginPath();ctx.moveTo(-a,.025);ctx.bezierCurveTo(-a*.45,-.05,-a*.14,-.095,0,-.045);ctx.bezierCurveTo(a*.14,-.095,a*.45,-.05,a,.025);
  ctx.bezierCurveTo(a*.54,.088,-a*.54,.088,-a,.025);ctx.closePath();
  const l=ctx.createLinearGradient(0,-.075,0,.08);l.addColorStop(0,'#b76c60');l.addColorStop(.65,'#d58a77');l.addColorStop(1,'#e1a090');ctx.fillStyle=l;ctx.fill();
  ctx.beginPath();ctx.moveTo(-a,.027);ctx.quadraticCurveTo(0,-.042,a,.027);ctx.strokeStyle='#884941';ctx.lineWidth=.024;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-a*.35,.063);ctx.quadraticCurveTo(0,.074,a*.35,.061);ctx.strokeStyle='#f4bca7';ctx.lineWidth=.017;ctx.stroke();
 }else if(mood==='coo'){
  ctx.beginPath();ctx.ellipse(0,.028,.112,.10,0,0,Math.PI*2);ctx.fillStyle='#9c5145';ctx.fill();ctx.strokeStyle='#d78876';ctx.lineWidth=.026;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,.072,.054,.021,0,0,Math.PI*2);ctx.fillStyle='#e49a87';ctx.fill();
 }else{
  const a=baby?.21:.235;
  ctx.beginPath();ctx.moveTo(-a,-.012);ctx.quadraticCurveTo(0,.09,a,-.012);ctx.bezierCurveTo(a*.75,.13,a*.30,.20,0,.20);ctx.bezierCurveTo(-a*.30,.20,-a*.75,.13,-a,-.012);ctx.closePath();
  ctx.fillStyle='#783e36';ctx.fill();
  ctx.beginPath();ctx.moveTo(-a*.78,.007);ctx.quadraticCurveTo(0,.095,a*.78,.007);ctx.quadraticCurveTo(0,.128,-a*.78,.007);ctx.fillStyle='#fff4e8';ctx.fill();
  ctx.beginPath();ctx.moveTo(-a*.5,.144);ctx.quadraticCurveTo(0,.108,a*.5,.144);ctx.quadraticCurveTo(0,.194,-a*.5,.144);ctx.fillStyle='#d78477';ctx.fill();
 }
 ctx.restore();return true;
}
function heroCanRest(){return !nurseryHeld&&['courtyard','living','home','pillows','nursery'].includes(room.id)&&!heroWalk&&!partyData&&!toyRoom?.circle&&!toyRoom?.reading&&!pillowRoom?.flight&&!storyState?.tale&&!careGesture&&!foodDrag&&!actionState.inBath&&!girl?.matches('.seatedPrincess,.walking,.bathing,.pajamaMode,.sleep,.welcome,.patting,.pillowJump,.storyReading,.castSpeaking,.speaking,.ridingSwing,.ridingSlide,.bathHelper,.washingFriend,.bodyInvisible,.bedChanging,.sleepPending')&&storySafe();}
function moodFacePose(){if(!girl)return null;let pose=girl.classList.contains('bathing')?'bath':girl.classList.contains('seatedPrincess')||girl.classList.contains('needsRest')?'sit':'idle';if(pose==='sit'&&girl.matches('.ridingSlide,.ridingSwing'))return null;if(girl.matches('.walking,.pajamaMode,.sleep,.bodyInvisible,.bedChanging,.sleepPending,.storyReading,.welcome,.patting,.speaking,.castSpeaking'))return null;if(pose==='idle'&&girl.dataset.outfit==='porcelainMira'&&['idleRest','idleLook'].includes(girl.dataset.porcelainIdle))return girl.dataset.porcelainIdle;return pose;}

function miraMouthWarp(ctx,img,x,y,d,mood){
 if(mood!=='sad'||!Number.isFinite(d)||!Number.isFinite(x)||!Number.isFinite(y)||d<16)return false;
 const w=ctx.canvas.width,h=ctx.canvas.height,rx=Math.ceil(d*.49),ry=Math.ceil(d*.35),
       xx=Math.floor(x)-rx,yy=Math.floor(y)-ry,W=2*rx+1,H=2*ry+1;
 if(xx<0||yy<0||xx+W>w||yy+H>h)return false;
 const source=document.createElement('canvas');source.width=W;source.height=H;
 const sc=source.getContext('2d',{willReadFrequently:true});if(!sc)return false;
 sc.drawImage(img,xx,yy,W,H,0,0,W,H);
 const src=sc.getImageData(0,0,W,H), out=ctx.createImageData(W,H);source.width=source.height=1;
 const p=src.data, q=out.data, cx=x-xx,cy=y-yy;
 // Require opaque portrait pixels around the mouth, not hair, clothing,
 // veils or transparency. Do not deform a misregistered face.
 const samples=[[-.36,0],[.36,0],[0,.25],[-.25,.18],[.25,.18]];
 const offsets=samples.map(([a,b])=>4*(Math.round(cy+b*d)*W+Math.round(cx+a*d)));
 if(offsets.some(i=>p[i+3]<245||p[i]<110||p[i]-p[i+2]<10||p[i]<p[i+1]))return false;
 let lip=0,pixel=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  if(Math.abs((i-cx)/d)>.25||Math.abs((j-cy)/d)>.10)continue;
  const k=4*(j*W+i);pixel++;
  if(p[k+3]>245&&p[k]-p[k+1]>24&&p[k]-p[k+2]>20)lip++;
 }
 if(pixel===0||lip/pixel<.06)return false;
 // Move only the source sprite's own pixels. Slightly lift the center
 // and lower the mouth corners, with a smooth taper to the original skin.
 // No drawn lips, opaque patches, dark outlines or artificial color.
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const u=(i-cx)/d,v=(j-cy)/d,k=4*(j*W+i);
  if(Math.abs(u)>=.48||Math.abs(v)>=.32)continue;
  const edgeX=Math.abs(u)<=.36?1:Math.pow(Math.cos(Math.PI*.5*(Math.abs(u)-.36)/.12),2),
        edgeY=Math.pow(Math.cos(Math.PI*.5*Math.abs(v)/.32),2);
  const a=Math.min(1,Math.abs(u)/.36), bend=(-.066+.10*a*a)*edgeX*edgeY;
  const sy=Math.max(0,Math.min(H-1,j-bend*d)),y0=Math.floor(sy),y1=Math.min(H-1,y0+1),f=sy-y0;
  if(Math.abs(sy-j)<.005)continue;
  for(let c=0;c<4;c++)q[k+c]=Math.round(p[4*(y0*W+i)+c]*(1-f)+p[4*(y1*W+i)+c]*f);
 }
 ctx.putImageData(out,xx,yy);return true;
}
function r108ReleaseReaction(node){if(!node)return;if(node instanceof HTMLCanvasElement){node.width=node.height=1;}node.remove();}
function drawHeroEmotion(mood){
 const host=girl?.querySelector('.paintedCharacter');if(!host)return;let old=host.querySelector('.reactionFace');
 if(porcelainCareIdentity(girl?.dataset.outfit)){r108ReleaseReaction(old);return;}const pose=moodFacePose();if(!pose||!mood){r108ReleaseReaction(old);return;}
 const pair=heroFrameMeta.get(host)?.get(pose),img=pair?.[0],frame=pair?.[1];
 if(!img||!frame||!img.complete||!img.naturalWidth||girl.dataset.outfit==='myPortraitV37'){r108ReleaseReaction(old);return;}
 const baseFace=frame.face||(pose==='bath'?[[163,146],[226,130],0,0,204,181]:(pose==='idle'?BUILTIN.paint.mirrorFaces?.[girl.dataset.outfit]:null));
 if(!baseFace||!baseFace[0]||!baseFace[1]){r108ReleaseReaction(old);return;}
 if(old?.reactionImage===img&&old.reactionPose===pose&&old.reactionMode===mood&&old.reactionSrc===img.getAttribute('src'))return;
 r108ReleaseReaction(old);try{const canvas=document.createElement('canvas');canvas.className='paintPose pose-'+pose+' reactionFace';canvas.setAttribute('aria-hidden','true');canvas.reactionImage=img;canvas.reactionPose=pose;canvas.reactionMode=mood;canvas.reactionSrc=img.getAttribute('src');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const f=baseFace,sx=canvas.width/frame.w,sy=canvas.height/frame.h,x=f[4]*sx,y=f[5]*sy,d=Math.abs(f[1][0]-f[0][0])*sx;const c=canvas.getContext('2d');if(c&&(mood==='sad'?miraMouthWarp(c,img,x,y,d,mood):facePatch(c,img,x,y,d,mood,false)))host.append(canvas);}catch{}
}
function syncHero(mood=window.CastleNeeds?.heroStatus?.()){
 if(!girl?.isConnected||!mood)return;
 let bubble=girl.querySelector('.heroNeedWhisper');const now=performance.now(),quiet=visiting()||!shade.hidden||roomTransition||prefs.speech||girl.matches('.sleep,.bodyInvisible,.bedChanging,.sleepPending,.storyReading,.pajamaMode')||!!partyData||!!toyRoom?.reading;
 if(quiet){girl.classList.remove('needsRest');bubble?.remove();drawHeroEmotion(null);return;}
 const happy=now<heroFeelUntil,need=mood.hungry||mood.dirty;
 // Tired, hungry or dirty Mira remains standing/walking unless the player
 // explicitly uses a seat. Keep facial feedback and the request bubble.
 girl.classList.remove('needsRest');
 drawHeroEmotion(happy?'happy':need?'sad':null);
 const kind=mood.hungry?'food':mood.dirty?'wash':'';
 if(!kind){heroNeedShowUntil=0;heroNeedNext=0;}
 else if(!happy&&!heroWalk&&(kind!==heroLastNeeds||now>=heroNeedNext)){heroNeedShowUntil=now+5500;heroNeedNext=now+300000;}
 const label=happy?(room.id==='kitchen'?'':heroFeelText):now<heroNeedShowUntil?(kind==='food'?'🥣 Хочу кушать':kind==='wash'?'🫧 Пора умыться':''):'';
 if(label&&(!heroWalk||happy)){if(!bubble){bubble=el('span','heroNeedWhisper');bubble.setAttribute('aria-live','polite');girl.append(bubble);}if(bubble.textContent!==label)bubble.textContent=label;bubble.classList.toggle('heroNeedJoy',happy);
 if(porcelainCareIdentity(girl.dataset.outfit)){
  bubble.classList.add('porcelainNeedBadge');const ar=girl.getBoundingClientRect(),br=stage.getBoundingClientRect();
  const [x,y]=mealBadgePoint(ar,br,bubble.getBoundingClientRect());
  if(ar.width&&ar.height){bubble.style.left=(100*(br.left+x-ar.left)/ar.width)+"%";bubble.style.top=(100*(br.top+y-ar.top)/ar.height)+"%";}
 }else{bubble.classList.remove('porcelainNeedBadge');bubble.style.removeProperty('left');bubble.style.removeProperty('top');}
 }else bubble?.remove();
 heroLastNeeds=mood.hungry?'food':mood.dirty?'wash':'';
}
function princessCare(k){
 if(!storySafe()||visiting()||prefs.speech||!girl?.isConnected)return;
 const now=performance.now(),kind=k==='food'?'pleased':'giggle',text=({brush:'♡ Как приятно!',comb:'♡ Как приятно!',mascara:'♡ Какие реснички!',powder:'✧ Как нежно!',perfume:'♡ Как вкусно пахнет!',lipstick:'♡ Как красиво!',clip:'✧ Мне нравится!',mask:'♡ Так приятно!',cucumber:'♡ Как прохладно!',shampoo:'✧ Много пены!',sponge:'♡ Щекотно!',rinse:'✨ Чистенькая!',food:'♡'})[k]||'♡ Щекотно!';
 heroFeelUntil=now+1800;heroFeelKind=kind;heroFeelText=text;
 syncHero();if(now-heroNoteAt>5000||heroLastCare!==k&&now-heroNoteAt>2400||heroNoteAt===0){heroLastCare=k;heroNoteAt=now;if(k!=='food')playReaction('princess',kind);}
}
function babyNeedState(b,now){return {hungry:!b.asleep&&now-b.last.food>=babyPeriods.food*.70,dirty:!b.asleep&&now-b.last.clean>=babyPeriods.clean*.70};}
function babyMarks(ctx,img){
 const w=ctx.canvas.width,h=ctx.canvas.height;ctx.save();
 for(const [x,y,a,b] of [[.42,.69,.072,.025],[.65,.78,.06,.021],[.34,.83,.038,.014]]){ctx.save();ctx.translate(x*w,y*h);ctx.rotate(-.35);ctx.scale(a*w,b*h);const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#94734b61');g.addColorStop(.5,'#b4885652');g.addColorStop(1,'#b4885600');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,1,1,0,0,Math.PI*2);ctx.fill();ctx.restore();}
 ctx.restore();
}
/* ELLA_NATURAL_MOUTH_V555: Preserve the approved painted smile; only the
   source sprite's own mouth pixels are gently reshaped for a concerned pout. */
const ellaMouthMap=Object.freeze({"d9c23410d1fd24d5347d001a2df6893236bc72bdfbc956a592530718ea5bb7ba.webp":[312,387,163.68,130.58,21.53,8.11,-0.43,1],"bdc200542b741b9c5fda42750830f0e55d085d8080b0e1b844f61c4e13152920.webp":[354,385,165.18,114.06,20.46,7.52,-0.48,1],"f8d1ec034d18d855f74482d613db2f9f8ce01611ad314f4617e82b51ed17e552.webp":[296,398,175.44,146.83,21.82,8.14,-0.48,1],"3f84b39aa9e1699eb92b5af35e7674c7272b994c9daaa87ec806104799c08b53.webp":[387,384,326.78,149.57,22.91,8.36,-0.46,1],"e647adb9ec88d3a2671880e40c824b4393633d01d3f90820b5d5e25398a78a50.webp":[296,460,173.54,111.89,18.03,7.46,-0.42,1],"c73d501de25433b9810f26efe7400d4c55d01cc03fe0c25961e0b82016cbae4f.webp":[271,460,170.28,94.27,16.5,6.26,-0.46,2],"afd9d3d9d41fb6596e8c396dcda60b1911fdd811c08c091317494a1a5627b4cd.webp":[339,460,184.06,90.56,16.71,6.45,-0.43,2],"ella-royal-blue-standing.webp":[313,528,158.1,155.15,17.13,4.51,-0.08,0],"ella-royal-jade-standing.webp":[272,528,132.9,156.43,16.76,4.67,-0.06,0],"ella-royal-play-standing.webp":[251,528,127.01,136.32,16.74,4.56,-0.04,0],"ella-royal-violet-standing.webp":[248,528,121.43,154.77,15.94,4.6,-0.08,0],"b19ee1142e47c1fe423ac88d7d83914b8eae4a8384809389212c805a099780d3.webp":[302,362,138.56,144.5,20.6,9.3,-0.38,1],"4e522565c0301053c509dce36822638d2e73443d14fb7139c4127f43a9c5e6ef.webp":[304,369,137.8,149.81,19.4,8.69,-0.39,1],"88e2b120b00114640d41489cc92ffd87763b26dbaa66a4ab631bd0e6cc93c790.webp":[247,396,128.39,177.14,24.55,9.89,-0.16,1],"8c49de04825dd91d7766b71b777eea0677e2cc2c5c3ae7d3c71a1da449f970b4.webp":[291,389,139.27,153.3,22.09,10.04,-0.29,1],"4bfbc62c79e9c26795b4fc8f245332f104b129640e08ea44e3389a762a21e5d6.webp":[222,419,126.31,125.88,17.87,7.66,-0.14,1],"9e10133e411c7f98aeb11175c1e43e4bbb826941354d91fcc3cdd6e41874c647.webp":[220,430,114.4,126.16,18.43,7.26,-0.13,2],"3584b1363bededc7b47c114f83afd87d176b8a7a8417f09cf7818458be25451b.webp":[243,429,127.92,124.87,18.16,6.99,-0.13,2],"342958940943fe03a7464786d27ee4f8f6c32bdeda71080d2c37760bd2a18f1a.webp":[218,436,113.51,112.76,14.54,4.76,-0.09,0],"ba7e9159f19ff8fcff304e2d045e94e837a13b678d648bd035cc3ae22ddd2853.webp":[327,540,167.62,149.46,18.8,7.52,-0.04,2],"3c500f900831894de0c114dd3b7bfd4ad797514e5d878ab0b60ae240ddc6a795.webp":[262,540,130.67,156.44,18.99,7.86,-0.01,2],"8d0b264744cb93dc15a0f8f2367c0f1656f286493dfdbd1b5e3cf49a2ccdfa3a.webp":[271,540,139.4,164.92,18.86,7.48,-0.04,2],"ba4ea3ee570ddcd3dc4ee2e4a742dada3138b0888702e1e42c76b89909d39b8c.webp":[270,540,137.7,162.0,18.23,5.06,-0.04,0],"2ac8c6a3ccabe69407357449820f39118e163fb5830057e608238b854ea4e5f3.webp":[196,473,96.98,142.23,14.78,3.92,-0.02,0],"b960dd5ff1f0e1cd72f0f990f5f363c3561367c7372e78ff5e62a2f87f0603d5.webp":[254,390,140.72,129.04,19.81,4.57,-0.46,0],"151c2a5918b4cd60556efea858587d9a6df8fd08ea57ca68c77810c315827c85.webp":[138,231,69.0,99.26,13.63,5.74,-0.02,1],"65fe1180f93e112ea6299540cbda8bf08eee384dc04e65ee0a6db3f3fcdcf42f.webp":[181,247,87.13,98.69,15.64,6.52,-0.1,1],"6d7037047c3ac6e2d1d35f841344afbc8396268fa39db48ca7a37b94fedf375d.webp":[194,338,105.68,122.03,16.0,7.76,-0.04,1],"849c9016dd2ee525ebf5198b7caa1f857f85c7daddf1bd2fffac82afcadf0d70.webp":[163,350,83.16,109.95,13.3,4.5,-0.03,2],"eb78986ed2f5f50c5166f31097190407ee3188a83c31c0e70d65910e1a8120e9.webp":[200,411,105.78,132.63,18.72,7.54,-0.07,2],"461dc3660c0cf1b1024dba24b83e5199c2ae13e0a1aa2cf5cbaa1af6d7dbe09e.webp":[230,522,113.5,154.14,16.15,4.6,-0.03,0],"porcelain-ella-alt-0.webp":[249,390,145.91,133.21,20.32,4.9,-0.46,0],"porcelain-ella-alt-1.webp":[245,384,130.67,163.15,24.16,9.95,-0.09,2],"porcelain-ella-alt-2.webp":[320,390,169.6,153.44,22.0,11.12,-0.18,1],"porcelain-ella-alt-3.webp":[232,390,122.96,138.84,15.59,8.12,-0.05,1],"porcelain-ella-alt-4.webp":[213,390,104.01,124.62,15.78,4.43,-0.08,0],"porcelain-ella-alt-5.webp":[226,390,120.05,123.35,15.73,4.61,-0.11,0],"porcelain-ella-alt-6.webp":[239,390,121.97,123.53,13.74,4.78,-0.05,0],"porcelain-ella-ella-royal-blue.webp":[295,390,146.88,116.82,14.56,4.52,-0.04,0],"porcelain-ella-ella-royal-jade.webp":[279,390,143.02,115.33,12.3,3.93,-0.08,0],"porcelain-ella-ella-royal-play.webp":[243,390,125.02,99.12,13.69,5.03,-0.19,2],"porcelain-ella-ella-royal-violet.webp":[277,390,139.66,115.14,13.67,3.96,-0.06,0],"porcelain-ella-extra-0a.webp":[214,390,136.96,127.53,18.19,5.14,-0.46,0],"porcelain-ella-extra-0b.webp":[205,390,130.69,126.25,17.43,4.36,-0.42,0],"porcelain-ella-extra-1.webp":[240,390,122.12,159.22,22.97,10.09,-0.1,1],"porcelain-ella-extra-2.webp":[273,390,134.11,142.45,19.79,9.56,-0.13,1],"porcelain-ella-extra-3.webp":[232,390,124.07,127.84,15.68,7.84,-0.11,1],"porcelain-ella-extra-4.webp":[206,390,99.65,115.53,13.91,4.58,-0.05,0],"porcelain-ella-extra-5.webp":[216,390,108.78,109.57,13.74,4.77,-0.14,0],"porcelain-ella-extra-6.webp":[221,390,114.57,100.93,14.06,4.77,-0.18,0],"porcelain-ella-gown-0.webp":[274,390,140.16,119.72,14.38,4.2,-0.03,0],"porcelain-ella-gown-1.webp":[268,390,139.07,120.81,14.07,4.39,-0.09,0],"porcelain-ella-gown-2.webp":[274,390,141.6,121.16,13.52,4.03,-0.1,0],"porcelain-ella-gown-3.webp":[285,390,145.79,117.29,14.06,4.37,-0.07,0],"porcelain-ella-gown-pink.webp":[287,390,141.39,117.2,13.86,4.4,-0.04,0],"porcelain-ella-growth-0.webp":[254,390,146.81,132.41,17.07,5.24,-0.47,0],"porcelain-ella-growth-1.webp":[241,378,126.09,159.6,23.06,10.13,-0.05,1],"porcelain-ella-growth-2.webp":[310,390,160.81,153.61,21.31,10.85,-0.12,1],"porcelain-ella-growth-3.webp":[222,390,118.59,140.0,15.23,8.08,-0.1,1],"porcelain-ella-growth-4.webp":[198,390,98.47,124.84,15.24,4.06,-0.04,0],"porcelain-ella-growth-5.webp":[206,390,105.57,129.02,14.68,4.12,-0.11,0],"porcelain-ella-growth-6.webp":[199,390,102.73,125.98,13.18,4.28,-0.06,0]});
function ellaNaturalPout(ctx,img,asset){
 const file=ellaArtURL(asset).split('/').pop(),mark=ellaMouthMap[file];
 const w=img.naturalWidth,h=img.naturalHeight;if(!mark||w!==mark[0]||h!==mark[1])return false;
 const [, ,cx,cy,rx,ry,angle,opened]=mark;if(rx<4||ry<1.6||opened===2)return false;
 const cos=Math.cos(angle),sin=Math.sin(angle),extentX=rx*1.55,extentY=ry*1.84;
 const bx=Math.ceil(Math.abs(cos)*extentX+Math.abs(sin)*extentY+3),by=Math.ceil(Math.abs(sin)*extentX+Math.abs(cos)*extentY+3);
 const x0=Math.floor(cx)-bx,y0=Math.floor(cy)-by,W=bx*2+1,H=by*2+1;
 if(x0<0||y0<0||x0+W>w||y0+H>h||W*H>26000)return false;
 const original=ctx.getImageData(x0,y0,W,H),out=ctx.createImageData(W,H),p=original.data,q=out.data;q.set(p);
 const px=cx-x0,py=cy-y0;
 function uv(x,y){const X=x-px,Y=y-py;return[X*cos+Y*sin,-X*sin+Y*cos]}
 let lip=0,total=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const [u,v]=uv(i,j);if(Math.abs(u)>rx*.58||Math.abs(v)>ry*.58)continue;
  const k=4*(j*W+i);total++;if(p[k+3]>245&&p[k]-p[k+1]>18&&p[k]-p[k+2]>15&&(p[k+1]<142||p[k]-p[k+1]>48))lip++;
 }
 if(!total||lip/total<.20)return false;
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const fade=(a,inner,edge)=>ease((edge-Math.abs(a))/(edge-inner));
 // Inverse mapping narrows and nearly closes an open smile, retaining its
 // authentic line, lip texture and light. Outside the lip support, identity.
 function sourceAxis(a,r,scale,edge){const n=Math.abs(a)/(r*edge);if(n>=1)return a;return a*(1+(1/scale-1)*Math.pow(1-n*n,3));}
 let changed=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const [u,v]=uv(i,j),gateY=fade(v,ry*.68,extentY),gateX=fade(u,rx*.83,extentX),k=4*(j*W+i);
  if(!gateX||!gateY||p[k+3]<249)continue;
  const su=u+(sourceAxis(u,rx,opened?.78:.90,1.55)-u)*gateY;
  const profile=Math.min(1,Math.abs(su)/rx),bend=rx*(opened?(-.070+.19*profile*profile):(-.075+.19*profile*profile))*gateX*gateY;
  const vt=v-bend,sv=vt+(sourceAxis(vt,ry,opened?.43:.87,1.84)-vt)*gateX;
  const sx=px+su*cos-sv*sin,sy=py+su*sin+sv*cos;
  if(sx<0||sy<0||sx>=W-1||sy>=H-1||Math.abs(sx-i)+Math.abs(sy-j)<.005)continue;
  const ax=Math.floor(sx),ay=Math.floor(sy),fx=sx-ax,fy=sy-ay,a0=4*(ay*W+ax),a1=a0+4,a2=a0+4*W,a3=a2+4;
  if(Math.min(p[a0+3],p[a1+3],p[a2+3],p[a3+3])<249)continue;
  for(let c=0;c<3;c++)q[k+c]=Math.round((p[a0+c]*(1-fx)+p[a1+c]*fx)*(1-fy)+(p[a2+c]*(1-fx)+p[a3+c]*fx)*fy);
  q[k+3]=p[k+3];changed++;
 }
 if(!changed)return false;
 // Draw only the local sampled mouth pixels. No hard skin patch, invented
 // lipstick color, whole-face re-render, or change to transparent hair edges.
 ctx.putImageData(out,x0,y0);return true;
}
function renderBabyEmotion(q,asset,mood,dirty){
 const img=q?.querySelector('img');if(!img)return;const base=ellaArtURL(asset);if(!base)return;
 // The artist's own natural smile is the happy/coo expression, not a
 // painted-on replacement. Keep the existing sounds, tears, and care cues.
 const mark=ellaMouthMap[base.split('/').pop()],sad=mood==='sad'&&!!mark&&mark[7]!==2,key=base+'|'+(sad?'natural-pout':'')+'|'+Number(dirty);
 // All approved built-in baby cels have the old exact reaction rendered
 // ahead of time. No drawImage/getImageData/encoding in the nursery's live path.
 const baked=window.CastleEllaReactR108?.[base]||window.CastleEllaReactR108?.['./'+base.replace(/^\.\//,'')];
 if(baked){const k=sad?(dirty?'sad-dirty':'sad'):(dirty?'dirty':null);
  if(img.reactionKey!==key){img.reactionKey=key;img.ellaReactionRetryAt=0;img.ellaReactResolvedKey='';img.ellaReactJob='';img.ellaImageTicket=(img.ellaImageTicket||0)+1;img.ellaPendingURL='';}
  if(!k||!baked.states?.[k]?.length){ellaSwapImage(img,base,asset);return;}
  if(img.ellaReactResolvedKey===key){const url=img.ellaReactResolvedURL;if(img.ellaFailedURL===url){if(performance.now()<(img.ellaReactionRetryAt||0))return;img.ellaReactionRetryAt=performance.now()+2200;}ellaSwapImage(img,url,asset);return;}
  if(img.ellaReactJob===key||performance.now()<(img.ellaReactionRetryAt||0))return;
  img.ellaReactJob=key;img.ellaReactionRetryAt=performance.now()+2200;
  window.CastleEllaReactResolveR108(base,k).then(desired=>{if(!img.isConnected||img.reactionKey!==key||img.dataset.asset!==asset)return;img.ellaReactJob='';img.ellaReactResolvedKey=key;img.ellaReactResolvedURL=desired;ellaSwapImage(img,desired,asset)},()=>{if(img.reactionKey===key){img.ellaReactJob='';ellaSwapImage(img,base,asset)}});return;
 }

 if(img.reactionKey===key&&(img.getAttribute('src')===base||img.ellaPendingURL||babyFaceCache.has(key)))return;
 img.reactionKey=key;
 if(!sad&&!dirty){if(img.ellaPendingURL&&img.ellaPendingURL!==base){img.ellaImageTicket=(img.ellaImageTicket||0)+1;img.ellaPendingURL='';}ellaSwapImage(img,base,asset);return;}
 if(babyFaceCache.has(key)){ellaSwapImage(img,babyFaceCache.get(key),asset);return;}
 const source=new Image();source.onload=()=>{if(!img.isConnected||img.reactionKey!==key||img.dataset.asset!==asset)return;try{
 const w=source.naturalWidth,h=source.naturalHeight,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(source,0,0);
 const changed=sad&&ellaNaturalPout(c,source,asset);if(!changed&&!dirty){canvas.width=canvas.height=1;ellaSwapImage(img,base,asset);return;}
 if(dirty){c.globalCompositeOperation='source-atop';babyMarks(c,source);c.globalCompositeOperation='source-over';}
 const store=url=>{if(typeof url!=='string')return;if(babyFaceCache.size>=12)babyFaceCache.delete(babyFaceCache.keys().next().value);babyFaceCache.set(key,url);if(img.isConnected&&img.reactionKey===key&&img.dataset.asset===asset)ellaSwapImage(img,url,asset)};
 if(typeof canvas.toBlob==='function'){canvas.toBlob(blob=>{canvas.width=canvas.height=1;if(!blob)return;const reader=new FileReader();reader.onload=()=>store(reader.result);reader.readAsDataURL(blob)},'image/png');}
 else {store(canvas.toDataURL('image/png'));canvas.width=canvas.height=1;}
 }catch{if(img.isConnected&&img.reactionKey===key)ellaSwapImage(img,base,asset);}};
 source.onerror=()=>{if(img.reactionKey===key)ellaSwapImage(img,base,asset);};source.src=base;
}
function syncBabyFeel(b,q,asset){
 const i=stageOf(b,nowSafe()),needs=babyNeedState(b,nowSafe()),happy=!b.asleep&&performance.now()<babyFeelUntil,mo=b.asleep?null:happy?babyFeelKind:needs.hungry||needs.dirty?'sad':null;
 const speech=stage.querySelector('.babyWish');if(happy&&speech){if(speech.textContent!==babyFeelText)speech.textContent=babyFeelText;if(!speech.classList.contains('babyWishHappy'))speech.classList.add('babyWishHappy');}
 q.classList.toggle('babyPout',mo==='sad');renderBabyEmotion(q,asset,mo,needs.dirty);nurseryCry(b,q,needs);
}
function babyCareEmotion(k){
 if(!story.baby||story.baby.asleep||k==='sleep')return;
 const age=stageOf(story.baby,nowSafe()),small=age<3;
 babyFeelUntil=performance.now()+2400;babyFeelKind=small&&['food','clean','hug'].includes(k)?'coo':'happy';
 babyFeelText=small?(k==='food'?'♡ Ам-ам!':k==='clean'?'🫧 Агу!':k==='hug'?'♡ А-а-гу!':'✧ Хи-хи!'):(k==='food'?'♡ Ням!':k==='clean'?'✧ Буль-буль!':k==='hug'?'♡ Обнимашки!':'✧ Хи-хи!');
 if(k==='food'&&room.id==='kitchen')babyFeelText='♡';else playReaction('ella',small&&['food','clean','hug'].includes(k)?'coo':'giggle');syncBaby();
}
window.CastleReactions=Object.freeze({syncHero,princessCare});
document.addEventListener('visibilitychange',()=>{if((document.hidden||window.CastlePlatformEmbedPaused?.()===true))quietReaction();});
window.addEventListener('pagehide',quietReaction);

const ellaOriginalPickDrop=pickDrop;pickDrop=function(x,y){const q=ellaTravelNode(),r=q?.getBoundingClientRect();if(room.id==='kitchen'&&ellaFollowing(story.baby)&&!visiting()&&r&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)return q;return ellaOriginalPickDrop(x,y);};
const ellaOriginalSitActor=sitActor,ellaOriginalSeatButtons=seatButtons;
seatButtons=function(...a){const result=ellaOriginalSeatButtons(...a),p=ellaTravelNode()?.ellaPose;if(p?.kind==='chair'){const button=stage.querySelector('.seatBar')?.children[p.slot];button?.setAttribute('aria-pressed','true');}return result;};
sitActor=function(slot,chair){const b=story.baby,node=ellaTravelNode();
 if(!visiting()&&room.id==='kitchen'&&ellaFollowing(b)&&node&&ellaPoseURL('chair',b)&&slot<4){
  if(node.ellaPose?.kind==='chair'&&node.ellaPose.slot===slot){ellaClearPose(node);syncEllaTravel();return;}
  if(!actionState.seats[slot]){const result=ellaOriginalSitActor(slot,chair);if(currentPanel==='seat'){const holder=panel.querySelector('.choices')||choices();const c=choice(holder,'Элла','',()=>{closePanel();ellaStartPose('chair',slot)});c.append(useArt(spriteFor(b),'Элла'));const label=el('span');label.textContent='Элла';c.append(label);}return result;}
 }
 return ellaOriginalSitActor(slot,chair);
};
const originalPaint=paint,originalRoomNow=roomNow,originalNavigate=navigate,originalTravel=travelRoom,originalPlay=playWith,originalWear=wardrobeWear,originalFeed=feedOne,originalPortion=givePortion,originalCare=applyCareStroke,originalToy=openToyChest,originalParty=startPartySong;
roomNow=function(){const r=originalRoomNow();return r&&(visiting()||storyOpen(r.id))?r:allRooms().find(c=>c.id==='courtyard');};
travelRoom=function(target){if(target&&!visiting()&&!storyOpen(target.id)){if(storySafe())openStoryBook();return;}return originalTravel(target);};
navigate=function(step,kind='button'){if(visiting())return originalNavigate(step,kind);if(!shade.hidden||roomTransition||foodDrag||careGesture||move?.active||kind==='swipe'&&(feedingBlocksSwipe()||careBlocksSwipe()))return;const ordered=chapters.map(c=>rooms.find(r=>r.id===c.id)).filter(r=>r&&storyOpen(r.id)).concat(rooms.filter(r=>!ids.has(r.id)));const i=ordered.findIndex(r=>r.id===room.id);if(ordered.length>1)travelRoom(ordered[(i+step+ordered.length)%ordered.length]);};
playWith=function(thing){const okay=storySafe();if(okay&&thing===girl&&heroLastNeeds&&!prefs.speech&&!girl.matches('.bathing,.seatedPrincess,.sleep,.pajamaMode'))playReaction('princess','sigh');const result=originalPlay(thing);if(okay&&!visiting()&&thing?.isConnected){if(shade.hidden)eventClue(thing);else{const c=byId.get(room.id),k=c?.clues.find(x=>x[4].includes(thing.dataset.word));if(k&&!story.found.includes(c.id+':'+k[0])){const prev=onPanelClose;onPanelClose=()=>{prev?.();setTimeout(()=>{if(room.id===c.id&&shade.hidden)claim(c.id,k[0],thing)},80);};}}}return result;};
/* Explicit, actually worn magical outfits only. This feature never changes outfit, ownership, coins, pet needs or ongoing actor actions. */
const CASTLE_COSTUME_REACTION_KEY='cloudCastle.costumeReactions.v1';
const CASTLE_COSTUME_MAGICAL=Object.freeze({
 stardance:'Звёздочки сияют!',porcelainMira:'Как сверкает наряд!',porcelainRoseDeluxe:'Будто жемчужинка сияет!',porcelainIce:'Как сверкают снежинки!',porcelainGarden:'Как красиво расцвёл наряд!',porcelainMoon:'Будто лунный свет!',porcelainGold:'Как блестит золотой наряд!'
});
let castleCostumeTicket=null,castleCostumeTimer=0,castleCostumeActive=new Map(),castleCostumeComment=null,castleCostumeLocal={version:1,lastAny:0,last:{}};
function castleCostumeInfo(id){
 const look=clothes.find(x=>x.id===id);if(!look)return null;
 // Culture is never assigned a rarity or evaluated as superior to another culture.
 if(worldIsOutfit(id)||['culture','world','national','ethnic'].includes(String(look.group||'').toLowerCase()))return null;
 const explicit=Object.hasOwn(CASTLE_COSTUME_MAGICAL,id);
 const group=String(look.group||'').toLowerCase(),rarity=String(look.rarity||'').toLowerCase();
 const winged=look.winged===true||look.wings===true||!!look.wings?.animated;
 const fantasy=['fantasy','fairy','magical','legendary','enchanted','magic'].includes(group)||(['legendary','mythic'].includes(rarity)&&look.magical===true)||winged;
 if(!explicit&&!fantasy)return null;
 return {id,comment:winged?'Ух ты, какие крылья!':CASTLE_COSTUME_MAGICAL[id]||'Ух ты, какой волшебный наряд!'};
}
function castleCostumeRead(){
 try{const x=JSON.parse(localStorage.getItem(CASTLE_COSTUME_REACTION_KEY)||'null');if(x?.version===1&&x.last&&typeof x.last==='object'&&Number(x.lastAny)>=Number(castleCostumeLocal.lastAny))return x;}catch{}
 return castleCostumeLocal;
}
function castleCostumeCooling(id){
 const x=castleCostumeRead(),now=Date.now(),recent=t=>Number.isFinite(t)&&t>0&&t<=now;
 return recent(x.lastAny)&&now-x.lastAny<15000||recent(x.last[id])&&now-x.last[id]<90000;
}
function castleCostumeRemember(id){
 const x=castleCostumeRead(),now=Date.now();
 const values=Object.entries(x.last).filter(([k,v])=>typeof k==='string'&&k.length<80&&Number.isFinite(v)&&v<=now&&now-v<86400000).slice(-80);
 x.last=Object.fromEntries(values);x.last[id]=now;x.lastAny=now;castleCostumeLocal=x;
 try{localStorage.setItem(CASTLE_COSTUME_REACTION_KEY,JSON.stringify(x))}catch{}
}
function castleCostumeStillWorn(id){
 return !!girl?.isConnected&&girl.dataset.outfit===id&&json('outfit','rose')===id&&!worldPreviewId()&&dressAllowed(id);
}
function castleCostumeSafe(){
 return !!girl?.isConnected&&!(document.hidden||window.CastlePlatformEmbedPaused?.()===true)&&!visiting()&&shade.hidden&&!roomTransition&&!prefs.speech&&!partyData&&!heroWalk&&!move?.active&&!foodDrag&&!careGesture&&!voiceScene&&!castMic&&!nannyBusy&&!storyState?.tale&&!actionState?.ride&&!stage.hasAttribute('data-bath-private')&&!weatherPetMode()&&!castleRestoreNeeds(room.id)&&!girl.matches('.sleep,.bathing,.held,.ridingSwing,.ridingSlide,.partyDance,.toyRidingHide');
}
function castleCostumeDistance(n){
 if(!n?.isConnected||!stage.contains(n))return Infinity;
 const r=n.getBoundingClientRect(),g=girl.getBoundingClientRect(),s=stage.getBoundingClientRect();
 const visible=(b)=>b.width>2&&b.height>2&&b.right>Math.max(0,s.left)&&b.left<Math.min(innerWidth,s.right)&&b.bottom>Math.max(0,s.top)&&b.top<Math.min(innerHeight,s.bottom);
 if(!visible(r)||!visible(g)||!s.width||!s.height)return Infinity;
 const w=Math.min(s.width,innerWidth),h=Math.min(s.height,innerHeight);
 return Math.hypot((r.left+r.width*.5-g.left-g.width*.5)/w,(r.bottom-g.bottom)/h);
}
function castleCostumePetQuiet(a){
 const n=a?.node;
 return !!n?.isConnected&&n.dataset.pet===a.p?.id&&pets.some(p=>p.id===a.p.id&&p.room===room.id)&&a.state==='idle'&&!a.walking&&a.seat==null&&!a.p?.tummySad&&!a.p?.bellySleep&&!petIsSleeping(a.p.id)&&!window.CastleNeeds?.request(a.p.id)&&!n.matches('.held,.full,.bellySleeping,.inPetTub,.trueSeat,.storyPetSit,.petCareHappy,.nannyPetHappy,.dreaming,.bounce,[data-running],[data-weather-pet],[data-hungry-face]');
}
function castleCostumeClearNode(n){
 const owned=castleCostumeActive.get(n);if(!owned)return;
 clearTimeout(owned.timer);owned.pose?.remove();n.removeAttribute('data-costume-delight');n.removeAttribute('data-costume-pose');n.style.removeProperty('--costume-look-dir');castleCostumeActive.delete(n);
}
function castleCostumeClearComment(){
 if(castleCostumeComment){clearTimeout(castleCostumeComment.timer);castleCostumeComment.node.remove();castleCostumeComment=null;}
}
function castleCostumePetReaction(a,id){
 const n=a.node;if(castleCostumeActive.has(n)||!castleCostumePetQuiet(a))return false;
 const g=girl.getBoundingClientRect(),r=n.getBoundingClientRect();
 n.style.setProperty('--costume-look-dir',g.left+g.width*.5>=r.left+r.width*.5?'1':'-1');
 n.dataset.costumeDelight='pet';
 // Use only the already-loaded, identity-correct asset from this actual sprite. No replacement face or new fake eye layer.
 const body=n.querySelector('.paintedBeast'),happy=body?.querySelector('img.pose-happy'),sit=body?.querySelector('img.pose-sit');
 const source=[happy,sit].find(im=>im?.complete&&im.naturalWidth>3);
 let pose=null;
 if(source){pose=source.cloneNode(false);pose.removeAttribute('data-cloud-visible');pose.className='castleCostumePetPose';pose.alt='';pose.draggable=false;body.append(pose);n.dataset.costumePose='true';}
 const owned={id,room:room.id,actor:a,pose,timer:setTimeout(()=>castleCostumeClearNode(n),1600)};castleCostumeActive.set(n,owned);
 return true;
}
function castleCostumeFriendCandidate(){
 if(friendLifeChatBubble?.isConnected)return null;
 const list=[];
 if(friendLifeQuiet())for(const n of friendLifeNodes.values())if(npcGuestStanding(n)&&friendIsKnown(n.dataset.id)&&!friendLifeJobs.has(n))list.push(n);
 if(room.id==='pillows'&&toyRoom&&npcGuestQuiet(toyRoom)&&!npcWalk)for(const n of toyRoom.friends.values())if(npcGuestStanding(n)&&friendIsKnown(n.dataset.id))list.push(n);
 return [...new Set(list)].filter(n=>castleCostumeDistance(n)<.45).sort((a,b)=>castleCostumeDistance(a)-castleCostumeDistance(b))[0]||null;
}
function castleCostumeSay(actor,text,id,kind){
 if(!actor?.isConnected||castleCostumeComment||friendLifeChatBubble?.isConnected)return;
 const node=el('span','castleCostumeComment');node.setAttribute('role','status');node.textContent=text;node.dataset.kind=kind;stage.append(node);
 const owned={node,actor,id,room:room.id,kind,timer:0};castleCostumeComment=owned;
 function position(){
  if(castleCostumeComment!==owned)return;
  if(!node.isConnected||!actor.isConnected||!castleCostumeSafe()||!castleCostumeStillWorn(id)||room.id!==owned.room){castleCostumeClearComment();return;}
  if(kind==='friend'&&(!friendIsKnown(actor.dataset.id)||!npcGuestStanding(actor)||friendLifeJobs.has(actor)||friendLifeChatBubble?.isConnected)){castleCostumeClearComment();return;}
  if(kind==='pet'&&!castleCostumePetQuiet(actors.get(actor.dataset.pet))){castleCostumeClearComment();return;}
  const r=actor.getBoundingClientRect(),s=stage.getBoundingClientRect(),visibleL=Math.max(0,-s.left),visibleR=Math.min(s.width,innerWidth-s.left);
  const x=limit(r.left+r.width*.5-s.left,visibleL+58,Math.max(visibleL+58,visibleR-58));
  node.style.left=x+'px';node.style.top=Math.max(40,r.top-s.top-5)+'px';
  requestAnimationFrame(position);
 }
 owned.timer=setTimeout(()=>{if(castleCostumeComment===owned)castleCostumeClearComment();},2450);position();
}
function castleCostumeTick(){
 for(const [n,owned] of castleCostumeActive){if(!castleCostumeSafe()||room.id!==owned.room||!castleCostumeStillWorn(owned.id)||!castleCostumePetQuiet(owned.actor))castleCostumeClearNode(n);}
 const t=castleCostumeTicket;if(!t){if(!castleCostumeActive.size&&!castleCostumeComment){clearInterval(castleCostumeTimer);castleCostumeTimer=0;}return;}
 if(performance.now()>t.until||json('outfit','rose')!==t.id||visiting()){castleCostumeTicket=null;return;}
 if(!castleCostumeSafe()||!castleCostumeStillWorn(t.id)||castleCostumeCooling(t.id))return;
 const eligible=[...actors.values()].filter(a=>castleCostumePetQuiet(a)&&castleCostumeDistance(a.node)<.46).sort((a,b)=>castleCostumeDistance(a.node)-castleCostumeDistance(b.node));
 const friend=castleCostumeFriendCandidate();
 if(!eligible.length&&!friend)return;
 const reacting=eligible.filter(a=>castleCostumePetReaction(a,t.id));
 if(friend)castleCostumeSay(friend,t.comment,t.id,'friend');
 else if(reacting.length)castleCostumeSay(reacting[0].node,t.comment,t.id,'pet');
 if(!reacting.length&&!castleCostumeComment)return;
 castleCostumeRemember(t.id);castleCostumeTicket=null;
}
function castleCostumeEquip(before,id,show){
 if(!show||before===id)return;
 // Every intentional wardrobe change cancels effects from the previous outfit, even ordinary looks.
 castleCostumeTicket=null;for(const n of [...castleCostumeActive.keys()])castleCostumeClearNode(n);castleCostumeClearComment();
 const info=castleCostumeInfo(id);
 if(!info||room.id!=='wardrobe'||!castleCostumeStillWorn(id)||castleCostumeCooling(id)||visiting())return;
 // A mirrored try-on is never saved as an equip; a ticket exists only after the actual authorized wardrobe call.
 // Let the player leave the wardrobe to meet nearby companions; this is a brief visual window, no task/reward timer.
 castleCostumeTicket={...info,until:performance.now()+24000};
 if(!castleCostumeTimer)castleCostumeTimer=setInterval(castleCostumeTick,125);
 setTimeout(castleCostumeTick,90);
}
document.addEventListener('pointerdown',e=>{
 // Stop this cosmetic layer immediately when the player starts handling the same animal.
 const pet=e.target.closest?.('.pet');if(pet)castleCostumeClearNode(pet);
 if(castleCostumeComment?.actor===pet)castleCostumeClearComment();
},true);
document.addEventListener('visibilitychange',()=>{if((document.hidden||window.CastlePlatformEmbedPaused?.()===true)){castleCostumeTicket=null;for(const n of [...castleCostumeActive.keys()])castleCostumeClearNode(n);castleCostumeClearComment();}});
window.CastleCostumeDelight=Object.freeze({eligible:id=>!!castleCostumeInfo(id),status:()=>({pending:castleCostumeTicket?.id||null,reacting:[...castleCostumeActive.keys()].map(n=>n.dataset.pet),comment:castleCostumeComment?.id||null})});

wardrobeWear=function(id,show=true){const before=json('outfit','rose');const result=originalWear(id,show);castleCostumeEquip(before,id,show);if(room.id==='wardrobe'&&json('outfit','rose')!==before&&show){claim('wardrobe','dress',girl);react(girl,['proud','surprise','joy'][Math.abs([...id].reduce((n,c)=>n+c.charCodeAt(0),0))%3],'Как красиво!');}return result;};
feedOne=async function(p,food){const result=await originalFeed(p,food);if(result&&room.id==='kitchen'&&storySafe()){claim('kitchen','meal',artElements.get('pet:'+p.id));const a=artElements.get('pet:'+p.id);if(a&&!p.tummySad&&!p.bellySleep)setTimeout(()=>{if(a.isConnected&&!p.tummySad&&!p.bellySleep&&room.id==='kitchen')castlePetCelebrate(p,a,'food')},530);}return result;};
givePortion=async function(slot,p,actor){if(actor?.classList.contains('ellaTravel')){const k=kitchenPortions()[slot];if(Object.hasOwn(CULTURE_PANTRY,k)&&!cultureRecipeIsHuman(k)){cultureRecipeWrongTarget(k);return;}return ellaEatPortion(slot,actor);}const portion=kitchenPortions()[slot];const result=await originalPortion(slot,p,actor);if(portion&&!p&&actor===girl&&room.id==='kitchen'&&storySafe()&&kitchenPortions()[slot]!==portion){window.CastleNeeds?.heroFood?.();claim('kitchen','meal',girl);react(girl,'yum','');princessCare('food');}return result;};
applyCareStroke=function(...args){const result=originalCare(...args);if(room.id==='bathroom'&&storySafe()){const e=args[0];if(e?.tool==='rinse')claim('bathroom','bubble',girl);if(e?.kind==='hero'&&['brush','sponge','shampoo','rinse','towel'].includes(e.tool))princessCare(e.tool);}return result;};
openToyChest=function(...args){const result=originalToy(...args);if(room.id==='pillows'&&storySafe())claim('pillows','chest',girl);return result;};
startPartySong=function(...args){const result=originalParty(...args);if(room.id==='home'&&storySafe())claim('home','dance',girl);return result;};

// ELLA_TRAVEL_V528. No new network state or hero outfit mutation.
// Growth stage is never displayed before the existing surprise reveal.
function ellaCanTravel(b){return !!b&&stageOf(b,nowSafe())>=4;}
function ellaFollowing(b){return ellaCanTravel(b)&&b.following===true&&!b.asleep;}
function syncEllaNurseryButton(b){
 const button=stage.querySelector('[data-baby-action=travel]');if(!button)return;
 button.hidden=!ellaCanTravel(b);button.disabled=!!b.asleep;
 button.title=ellaFollowing(b)?'Остаться в детской':'Гулять вместе';button.setAttribute('aria-label',button.title);
 button.setAttribute('aria-pressed',String(ellaFollowing(b)));const ico=button.querySelector('span');if(ico){const v=ellaFollowing(b)?'🏠':'👣';if(ico.textContent!==v)ico.textContent=v;}
}
function ellaToggleFollow(){
 const b=story.baby;if(room.id!=='nursery'||!storySafe()||nurseryBusy||!ellaCanTravel(b)||b.asleep)return;
 if(prefs.speech){educationalTap(babyElement(),'ella');return;}
 b.following=!b.following;writeStory();syncBaby();const child=babyElement();
 if(child){fromNode(child,'heart');child.classList.add('babyHappy');setTimeout(()=>child.classList.remove('babyHappy'),1000);}
 storyNotice(b.following?'Пойдём вместе!':'Элла остаётся в детской');if(prefs.fx)tone('hello');
}
/* ELLA_VISIBLE_V5318 */
function ellaSpriteRect(node,x,y){
 const box=stage.getBoundingClientRect(),r=node?.getBoundingClientRect(),im=node?.querySelector('img');
 const height=r?.height||box.height*.27;
 const naturalRatio=im?.naturalWidth&&im?.naturalHeight?im.naturalWidth/im.naturalHeight:.5;
 const width=Math.min(r?.width||box.width*.22,height*naturalRatio);
 return {left:box.left+box.width*x/100-width/2,right:box.left+box.width*x/100+width/2,
 top:box.top+box.height*y/100-height,bottom:box.top+box.height*y/100,width,height};
}
function ellaOverlap(a,b){
 return Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top))/(Math.max(1,a.width*a.height));
}
function ellaVisibleFloor(node,point){
 const b=stage.getBoundingClientRect();
 if(!node||!b.width||!b.height)return point;
 const obstacles=[];
 const hero=girl?.isConnected&&!girl.matches('.sleep,.bodyInvisible,.onPartyFloor')?girl.getBoundingClientRect():null;
 if(hero?.width&&hero?.height)obstacles.push([hero,8]);
 for(const n of stage.querySelectorAll('.pet,.wardrobePlay,.playControlDock,.babyCareBar')){
  if(n===node||!n.isConnected||!n.getClientRects().length)continue;
  const r=n.getBoundingClientRect();if(r.width&&r.height)obstacles.push([r,n.matches('.pet')?2:10]);
 }
 if(room.id==='kitchen'){
  for(const f of [itemNode('table'),itemNode('kitchencab'),...Array.from({length:5},(_,i)=>artElements.get('chair:'+i))]){
   if(!f?.isConnected)continue;
   const a=fitImage(f);if(a.width&&a.height)obstacles.push([{left:a.left,right:a.left+a.width,top:a.top,bottom:a.top+a.height,width:a.width,height:a.height},7]);
  }
 }
 const nearest=room.id==='kitchen'?kitchenMap():null;
 const make=(x,y)=>nearest?kitchenNearest(x,y,nearest):[x,y];
 const score=point=>{
  const [x,y]=point,a=ellaSpriteRect(node,x,y);
  let cost=0;
  if(a.left<b.left+3||a.right>b.right-3||a.top<b.top+3||a.bottom>b.bottom-3)cost+=100;
  for(const [r,weight] of obstacles)cost+=weight*ellaOverlap(a,r);
  return cost;
 };
 const origin=make(...point);
 if(score(origin)<.28)return origin;
 const maxY=room.id==='courtyard'?89:94, candidates=[];
 for(const y of [origin[1],maxY,Math.max(74,maxY-9)])for(const x of [12,22,32,42,52,62,72,82,88]){
  const q=make(x,limit(y,74,maxY));
  const dist=Math.hypot(q[0]-origin[0],(q[1]-origin[1])*1.5);
  candidates.push([score(q)+dist*.016,q]);
 }
 candidates.push([score(origin),origin]);candidates.sort((a,b)=>a[0]-b[0]);return candidates[0][1];
}
function ellaEnsureClearFloor(node){
 if(!node?.isConnected||room.id==='nursery'||node.ellaPose||node.ellaParty||node.ellaPillowFlight||node.ellaPillowStand||node.matches('.ellaJumping,.ellaDancing,.babyWalking')||heroWalk||roomTransition||!shade.hidden)return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top);
 if(![x,y].every(Number.isFinite))return;
 const [nx,ny]=ellaVisibleFloor(node,[x,y]);
 if(Math.hypot(nx-x,ny-y)>2)positionBaby(node,nx,ny);
}
// Hold on to the last successfully decoded image while a new outfit/reaction
// decodes. A slow iPad or a failed individual fetch never hides the child.
function ellaSwapImage(img,url,asset){
 if(!img||!url)return;
 img.loading='eager';
 if(img.getAttribute('src')===url&&img.complete&&img.naturalWidth>0)return;
 if(img.ellaPendingURL===url)return;
 const ticket=(img.ellaImageTicket||0)+1;img.ellaImageTicket=ticket;img.ellaPendingURL=url;
 const next=new Image();next.decoding='async';next.loading='eager';
 const apply=()=>{if(img.ellaImageTicket!==ticket)return;img.ellaPendingURL='';if(!img.isConnected||img.dataset.asset!==asset)return;if(next.naturalWidth>0){img.src=url;img.ellaFailedURL='';}};
 next.onload=apply;
 next.onerror=()=>{if(img.ellaImageTicket===ticket){img.ellaPendingURL='';img.ellaFailedURL=url;}};
 next.src=url;
 if(next.complete&&next.naturalWidth>0)apply();
}
const ellaWarmStyles=new Map();
function ellaPrimeOtherLook(asset){
 const other=ellaPorcelainMode()?STORY_ASSETS[asset]:porcelainEllaArts[asset];
 if(!other||ellaWarmStyles.has(other)||(document.hidden||window.CastlePlatformEmbedPaused?.()===true))return;
 if(ellaWarmStyles.size>=12)ellaWarmStyles.delete(ellaWarmStyles.keys().next().value);
 const preview=new Image();preview.decoding='async';preview.fetchPriority='low';
 ellaWarmStyles.set(other,preview);
 preview.onerror=()=>ellaWarmStyles.delete(other);preview.src=other;
}
function ellaKeepImage(node,asset){
 const img=node?.querySelector('img'),url=ellaArtURL(asset);
 if(!img||!url)return;
 const pack=ellaPorcelainMode()?'porcelain':'ordinary',prior=img.dataset.ellaPackTheme;
 img.dataset.ellaPackTheme=pack;
 if(prior&&prior!==pack){img.ellaImageTicket=(img.ellaImageTicket||0)+1;img.ellaPendingURL='';img.ellaFailedURL='';img.ellaRetryAt=0;img.reactionKey='';ellaSwapImage(img,url,asset);return;}
 if(img.complete&&img.naturalWidth)ellaPrimeOtherLook(asset);
 if(img.ellaPendingURL||!img.complete)return;
 const failed=img.ellaFailedURL===url||(!img.naturalWidth&&img.complete);
 if(!failed||Date.now()<(img.ellaRetryAt||0))return;
 img.ellaRetryAt=Date.now()+1500;img.reactionKey='';ellaSwapImage(img,url,asset);
}

function ellaSafeFloor(){
 // Leave clear space near the edge; no following into furniture, bath, or rides.
 const anchors={courtyard:[27,85],living:[74,88],kitchen:[15,92],bathroom:[82,91],bedroom:[24,90],wardrobe:[19,90],pillows:[19,90],home:[22,90]};
 return anchors[room.id]||[19,88];
}
function ellaPrivateScene(){return room.id==='bathroom'&&!!actionState?.inBath;}
function ellaTravelNode(){return stage.querySelector('.ellaTravel');}
const ellaFinalPoseURLs=Object.freeze({
 chair:'assets/ella-v528-chair.webp',swing:'assets/ella-v528-swing.webp',
 bath:'assets/ella-v528-bath.webp',sofa:'assets/ella-v528-book.webp'
});
const ellaRoyalOutfitPoses=Object.freeze({"ella-royal-blue":{"chair":"./assets/ella-royal-blue-chair.webp","swing":"./assets/ella-royal-blue-swing.webp","sofa":"./assets/ella-royal-blue-sofa.webp","dance":"./assets/ella-royal-blue-dance.webp"},"ella-royal-violet":{"chair":"./assets/ella-royal-violet-chair.webp","swing":"./assets/ella-royal-violet-swing.webp","sofa":"./assets/ella-royal-violet-sofa.webp","dance":"./assets/ella-royal-violet-dance.webp"},"ella-royal-jade":{"chair":"./assets/ella-royal-jade-chair.webp","swing":"./assets/ella-royal-jade-swing.webp","sofa":"./assets/ella-royal-jade-sofa.webp"},"ella-royal-play":{"chair":"./assets/ella-royal-play-chair.webp","swing":"./assets/ella-royal-play-swing.webp","sofa":"./assets/ella-royal-play-sofa.webp"}});
function ellaPoseURL(kind,b=story.baby){
 const age=stageOf(b,nowSafe());
 if(ellaPorcelainMode()){
  if(age<4)return null;
  if(kind==='bath')return porcelainEllaArts['bath-'+age]||null;
  if(['chair','swing','sofa'].includes(kind)){const id=outfitOptions(age)[b?.outfits?.[age]||0]?.[0];return porcelainEllaArts[id+'-sit']||null}
  return null;
 }
 if(age===6&&['chair','swing','sofa'].includes(kind)){const key=outfitOptions(age)[b?.outfits?.[age]||0]?.[0],look=ellaRoyalOutfitPoses[key];if(look?.[kind]||look?.chair)return look[kind]||look.chair;}
 return window.CastleEllaPoses?.[age]?.[kind]||(age===6?ellaFinalPoseURLs[kind]:null)||null;
}
function ellaClearPose(node=ellaTravelNode()){
 if(!node?.ellaPose)return;const p=node.ellaPose;node.ellaPose=null;const poseImage=node.querySelector('img');if(poseImage)poseImage.onerror=null;
 clearTimeout(node.ellaPoseTimer);node.classList.remove('ellaPosed','ellaSwinging','ellaBathing');
 stage.querySelector('[data-front=ella-chair]')?.remove();stage.querySelector('[data-front=ella-tub]')?.remove();
 if(p.kind==='swing')p.furniture?.classList.remove('activeSwing');
 node.style.removeProperty('--ellaPivot');node.style.removeProperty('width');
 node.style.setProperty('--babyH',Math.min(31,growth[stageOf(story.baby,nowSafe())].size)+'%');
 const im=node.querySelector('img');im.dataset.asset='';im.reactionKey='';
 if(node.isConnected){let floor=ellaSafeFloor();if(room.id==='kitchen'){floor=kitchenNearest(...floor,kitchenMap());seatButtons();}positionBaby(node,...floor);}
}
function ellaStartPose(kind,chosenSlot=null){
 const b=story.baby,node=ellaTravelNode(),url=ellaPoseURL(kind,b);
 if(!storySafe()||!ellaFollowing(b)||!node||!url)return;
 if(node.ellaPose?.kind===kind&&(chosenSlot===null||chosenSlot===node.ellaPose.slot)){ellaClearPose(node);syncEllaTravel();return;}
 ellaClearPose(node);
 let furniture=null,slot=-1,box,anchor,height;
 if(kind==='chair'&&room.id==='kitchen'){
  slot=[2,3,0,1].filter(i=>chosenSlot===null||i===chosenSlot).find(i=>!actionState.seats[i]&&artElements.get('chair:'+i)?.isConnected);
  if(slot===undefined){storyNotice('Нет свободного стула');return;}
  furniture=artElements.get('chair:'+slot);box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.46,box.top+box.height*.87);height=box.height*.98;
 }else if(kind==='swing'&&room.id==='courtyard'&&!actionState.ride){
  furniture=itemNode('swing');if(!furniture)return;box=fitImage(furniture);
  height=box.height*.40;anchor=normalized(box.left+box.width*.50,box.top+box.height*.855+height*.32);
 }else if(kind==='bath'&&room.id==='bathroom'&&!actionState.inBath&&!actionState.carePet){
  furniture=itemNode('bath');if(!furniture)return;box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.53,box.top+box.height*.75);height=box.height*.70;
 }else if(kind==='sofa'&&room.id==='living'&&!storyState?.seat){
  furniture=itemNode('sofa');if(!furniture)return;box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.66,box.top+box.height*.89);height=box.height*.68;
 }else return;
 const stageBox=stage.getBoundingClientRect();node.ellaPose={kind,slot,furniture,url};
 positionBaby(node,...anchor);node.style.setProperty('--babyH',height/stageBox.height*100+'%');node.classList.add('ellaPosed');
 node.style.zIndex=kind==='bath'?'101':kind==='chair'?(slot<2?'98':'104'):'105';
 const im=node.querySelector('img');im.dataset.asset='ella-pose-'+kind;im.reactionKey='';im.onerror=()=>{im.onerror=null;if(node.isConnected&&node.ellaPose?.kind===kind){ellaClearPose(node);syncEllaTravel();storyNotice('Пока выберем другую игру');}};im.src=url;
 if(kind==='chair'){frontLayer(furniture,'ella-chair','chairFront'+(slot<2?' chairFarFront':''));seatButtons();}
 if(kind==='swing'){
  node.style.setProperty('--ellaPivot',100+(box.top+box.height*.235-(box.top+box.height*.855+height*.32))/height*100+'%');
  node.classList.add('ellaSwinging');furniture.classList.add('activeSwing');if(prefs.fx)tone('swing');
  node.ellaPoseTimer=setTimeout(()=>{if(node.isConnected){ellaClearPose(node);syncEllaTravel();}},4000);
 }
 if(kind==='bath'){
  node.classList.add('ellaBathing');frontLayer(furniture,'ella-tub','heroTubFront');recordCare(b,'clean',nowSafe());writeStory();careParticles('clean',node);
  node.ellaPoseTimer=setTimeout(()=>{if(node.isConnected){ellaClearPose(node);syncEllaTravel();}},4300);
 }
 if(kind==='sofa'){recordCare(b,'play',nowSafe());writeStory();careParticles('play',node);}
}
function ellaPoseBusy(node){
 const p=node.ellaPose;if(!p)return false;
 const bad=!p.furniture?.isConnected||(p.kind==='chair'&&actionState.seats[p.slot])||(p.kind==='swing'&&actionState.ride)||(p.kind==='bath'&&(actionState.inBath||actionState.carePet))||(p.kind==='sofa'&&storyState?.seat);
 if(bad){ellaClearPose(node);return false;}
 const updated=ellaPoseURL(p.kind,story.baby);
 if(!updated){ellaClearPose(node);return false;}
 if(updated!==p.url){p.url=updated;const im=node.querySelector('img');if(im){im.reactionKey='';ellaSwapImage(im,updated,im.dataset.asset)}}
 return true;
}
function ellaEatPortion(slot,node){
 const b=story.baby,a=kitchenPortions()[slot];
  if(Object.hasOwn(CULTURE_PANTRY,a)&&!cultureRecipeIsHuman(a)){cultureRecipeWrongTarget(a);return;}
 if(!storySafe()||room.id!=='kitchen'||!ellaFollowing(b)||node!==ellaTravelNode()||!a||servingLock.has(slot)||prefs.speech)return;
 servingLock.add(slot);try{const portions=kitchenPortions();if(portions[slot]!==a)return;portions[slot]=null;putJSON('kitchenPortions',portions);actionState.food=null;recordCare(b,'food',nowSafe());writeStory();careParticles('food',node,a);node.classList.add('babyHappy');setTimeout(()=>node.classList.remove('babyHappy'),1000);syncEllaTravel();}
 finally{servingLock.delete(slot);paintPortions();}
}

function mountEllaTravel(){
 if(!ellaFollowing(story.baby)||visiting()||room.id==='nursery'||!storyOpen(room.id)||ellaPrivateScene()||ellaTravelNode())return;
 const b=story.baby,age=stageOf(b,nowSafe()),node=makeButton('nurseryBaby ellaTravel','Элла');
 node.dataset.age=age;const asset=spriteFor(b,age),im=useArt(asset,'Элла');im.dataset.asset=asset;node.append(im);
 node.style.setProperty('--babyH',Math.min(31,growth[age].size)+'%');let floor=ellaSafeFloor();
 if(room.id==='kitchen')floor=kitchenNearest(...floor,kitchenMap());
 positionBaby(node,...floor);node.style.setProperty('transition','none');stage.append(node);positionBaby(node,...ellaVisibleFloor(node,floor));
 requestAnimationFrame(()=>{if(node.isConnected)node.style.removeProperty('transition');});
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])node.addEventListener(type,e=>e.stopPropagation());
 node.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(node,'ella');if(room.id==='kitchen'&&Number.isInteger(actionState?.food)){ellaEatPortion(actionState.food,node);return;}openEllaMenu();});
 syncEllaTravel();
}

// ELLA_PARTY_V53: independent child participant; no extra copy of any character.
function ellaLeaveParty(node=ellaTravelNode()){
 if(!node?.ellaParty)return;
 node.ellaParty.layer?.setAttribute?.('role','img');node.ellaParty=null;node.classList.remove('ellaWaltzParticipant','ellaDiscoParticipant');node.style.removeProperty('--ellaDancePhase');
 if(node.isConnected&&node.parentElement!==stage)stage.append(node);
 if(node.isConnected&&room.id==='home')positionBaby(node,...ellaSafeFloor());
}
function ellaDanceRequest(mode){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||!ellaFollowing(b)||!node||prefs.speech||room.id!=='home'||!['waltz','disco'].includes(mode))return;
 if(mode==='waltz'&&stageOf(b,nowSafe())<6)return;
 if(node.ellaParty?.mode===mode&&node.ellaParty===partyData){ellaLeaveParty(node);return;}
 if(partyData?.mode!==mode){let dress=porcelainIdentity(dressingOutfit().id)?porcelainBallChoice(dressingOutfit().id):json('partyDress','rose');if(!partyDresses.some(x=>x[0]===dress))dress='rose';launchParty(mode,dress);}
 if(!partyData||partyData.mode!==mode||!node.isConnected)return;
 ellaClearPose(node);ellaLeaveParty(node);
 node.ellaParty=partyData;partyData.layer.setAttribute?.('role','group');partyData.layer.append(node);
 node.classList.add(mode==='waltz'?'ellaWaltzParticipant':'ellaDiscoParticipant');
 node.style.setProperty('--ellaDancePhase','-.73s');
 positionBaby(node,mode==='waltz'?19:14,mode==='waltz'?94:96);node.style.zIndex='26';
 recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
 if(!reduced.matches&&mode==='disco')fromNode(node,'star');
}
function ellaPartySync(node){
 if(!node?.ellaParty)return false;
 if(room.id!=='home'||node.ellaParty!==partyData||visiting()){ellaLeaveParty(node);return false;}
 return true;
}
function ellaPillowBlocked(pad,node){
 const t=pillowRoom;if(!t||!pad?.isConnected||!pad.getClientRects().length)return true;
 if(t.stand===pad||t.flight?.pad===pad)return true;
 const [x,y]=padAnchor(pad);
 for(const friend of toyRoom?.friends?.values()||[]){
  const fx=parseFloat(friend.style.getPropertyValue('--posX')),fy=parseFloat(friend.style.getPropertyValue('--posY'));
  if(Number.isFinite(fx)&&Number.isFinite(fy)&&Math.abs(fx-x)<9&&Math.abs(fy-y)<7)return true;
 }
 return false;
}
function ellaPillowRelease(node=ellaTravelNode(),floor=true){
 if(!node)return;
 if(node.ellaPillowFlight){cancelAnimationFrame(node.ellaPillowFlight.raf);node.ellaPillowFlight.pad?.classList.remove('ellaPillowReserved');node.ellaPillowFlight=null;}
 if(node.ellaPillowStand){node.ellaPillowStand.classList.remove('ellaPillowReserved');node.ellaPillowStand=null;}
 node.classList.remove('ellaPillowFlight','ellaPillowStanding','ellaPillowLanding');node.style.removeProperty('--ellaAir');
 if(floor&&node.isConnected&&room.id==='pillows')positionBaby(node,...ellaSafeFloor());
}
function ellaPillowFreePads(node,exclude=null){
 return (pillowRoom?.pads||[]).filter(p=>p!==exclude&&p!==node?.ellaPillowStand&&p!==node?.ellaPillowFlight?.pad&&!ellaPillowBlocked(p,node));
}
function ellaPillowStep(now,node,flight){
 if(node.ellaPillowFlight!==flight)return;
 if(!node.isConnected||room.id!=='pillows'||pillowRoom!==flight.room||toyRoom?.zone==='toys'||visiting()){ellaPillowRelease(node,false);return;}
 if(!flight.returning&&ellaPillowBlocked(flight.pad,node)){ellaPillowRelease(node);return;}
 const dest=flight.returning?flight.end:padAnchor(flight.pad),progress=limit((now-flight.start)/flight.duration,0,1),height=Math.sin(Math.PI*progress)*flight.arc;
 positionBaby(node,flight.x+(dest[0]-flight.x)*progress,flight.y+(dest[1]-flight.y)*progress);
 node.style.zIndex='107';node.style.setProperty('--ellaAir',(-height)+'px');
 if(progress<1){flight.raf=requestAnimationFrame(t=>ellaPillowStep(t,node,flight));return;}
 node.ellaPillowFlight=null;node.classList.remove('ellaPillowFlight');node.style.removeProperty('--ellaAir');
 if(flight.returning){node.classList.remove('ellaPillowStanding');positionBaby(node,...flight.end);node.classList.add('ellaPillowLanding');setTimeout(()=>node.classList.remove('ellaPillowLanding'),240);return;}
 node.ellaPillowStand=flight.pad;node.classList.add('ellaPillowStanding','ellaPillowLanding');
 animate(flight.pad,'puffLanding',455);setTimeout(()=>node.classList.remove('ellaPillowLanding'),300);
 featherFountain(flight.room,dest[0],dest[1],now);
 if(!flight.room.raf)flight.room.raf=requestAnimationFrame(t=>pillowFlightFrame(t,flight.room));
 pillowSound(false);const b=story.baby;recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
}
function ellaPillowJump(returning=false){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||room.id!=='pillows'||!ellaFollowing(b)||!node||!pillowRoom||node.ellaPillowFlight||prefs.speech)return;
 if(toyRoom?.zone==='toys'){if(pillowRoom.flight)return;setToyZone('cushions');}
 if(toyRoom?.circle||toyRoom?.reading)return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top);
 if(!Number.isFinite(x)||!Number.isFinite(y))return;
 const prev=node.ellaPillowStand;
 if(returning&&!prev)return;
 const pads=ellaPillowFreePads(node).sort((a,b)=>{const A=padAnchor(a),B=padAnchor(b);return Math.hypot(A[0]-x,A[1]-y)-Math.hypot(B[0]-x,B[1]-y);});
 const pad=returning?null:pads[0];if(!returning&&!pad){storyNotice('Все подушки заняты');return;}
 if(prev){animate(prev,'puffPush',290);prev.classList.remove('ellaPillowReserved');node.ellaPillowStand=null;}
 node.classList.remove('ellaPillowStanding','ellaPillowLanding');node.classList.add('ellaPillowFlight');
 if(pad)pad.classList.add('ellaPillowReserved');
 const flight={room:pillowRoom,pad,returning,end:ellaSafeFloor(),x,y,start:performance.now(),duration:reduced.matches?160:returning?520:750,arc:reduced.matches?8:limit(stage.clientHeight*.16,34,120),raf:0};
 node.ellaPillowFlight=flight;pillowSound(true);flight.raf=requestAnimationFrame(t=>ellaPillowStep(t,node,flight));
}
function ellaPillowSync(node){
 if(!node?.ellaPillowFlight&&!node?.ellaPillowStand)return false;
 if(room.id!=='pillows'||!pillowRoom||toyRoom?.zone==='toys'||visiting()){ellaPillowRelease(node);return false;}
 if(node.ellaPillowStand&&ellaPillowBlocked(node.ellaPillowStand,node)){ellaPillowRelease(node);return false;}
 return true;
}
function ellaReservedPad(){const node=ellaTravelNode();return node?.ellaPillowFlight?.pad||node?.ellaPillowStand||null;}
const ellaSceneResetParty=resetParty,ellaSceneResetPillows=resetPillowRoom,ellaSceneZone=setToyZone,ellaSceneJump=jumpOnPillow,ellaSceneGuestJump=joinToyJump;
resetParty=function(...a){ellaLeaveParty();return ellaSceneResetParty(...a)};
resetPillowRoom=function(...a){ellaPillowRelease(ellaTravelNode(),false);return ellaSceneResetPillows(...a)};
setToyZone=function(zone){if(zone==='toys')ellaPillowRelease();return ellaSceneZone(zone);};
jumpOnPillow=function(pad){
 const reserve=ellaReservedPad(),t=pillowRoom;
 if(reserve&&t){if(!pad||pad===reserve){const free=t.pads.filter(p=>p!==reserve);if(!free.length)return;const x=parseFloat(girl?.style.left)||50;pad=free.reduce((a,b)=>Math.abs(padAnchor(a)[0]-x)<Math.abs(padAnchor(b)[0]-x)?a:b);}}
 return ellaSceneJump(pad);
};
joinToyJump=function(pad,chosen=null){
 const reserve=ellaReservedPad(),t=pillowRoom;if(!reserve||!t)return ellaSceneGuestJump(pad,chosen);
 const all=t.pads;t.pads=all.filter(p=>p!==reserve);try{return ellaSceneGuestJump(pad,chosen);}finally{t.pads=all;}
};

function ellaMoveTravel(node){
 if(!shade.hidden||roomTransition||nurseryBusy||!girl?.isConnected||ellaPartySync(node)||ellaPillowSync(node)||node.matches?.('.ellaJumping,.ellaDancing'))return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top),gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top);
 // She walks behind Mira along the floor; keep a gap and avoid the kitchen table.
 if(![x,y,gx,gy].every(Number.isFinite)||gy<65||girl.matches('.bathing,.sleep,.swinging,.seatedPrincess,.trueSeat,.jumping')||actionState?.ride||actionState?.jumping||partyData||toyRoom?.circle)return;
 const heroPoint=node.ellaHeroPoint;
 if(heroWalk||heroPoint&&Math.hypot(gx-heroPoint[0],gy-heroPoint[1])>2)node.ellaFollowUntil=performance.now()+3500;
 node.ellaHeroPoint=[gx,gy];if(!heroWalk&&performance.now()>=(node.ellaFollowUntil||0))return;
 let tx=limit(gx+(x<=gx?-10:10),10,90),ty=limit(gy+2,74,room.id==='courtyard'?89:94);
 if(Math.hypot(tx-x,ty-y)<3)return;
 if(room.id==='kitchen'){
  const route=kitchenRoute(x,y,tx,ty);if(route.length<1)return;[tx,ty]=walkLinePoint(route,Math.min(1,5/route.length));
 }else{const d=Math.hypot(tx-x,ty-y);if(d>7){tx=x+(tx-x)*7/d;ty=y+(ty-y)*7/d;}}
 positionBaby(node,tx,ty);node.classList.add('babyWalking');clearTimeout(node.ellaWalkTimer);node.ellaWalkTimer=setTimeout(()=>node.classList.remove('babyWalking'),900);
}
function syncEllaTravel(){
 if(room.id==='nursery')return;
 const b=story.baby,node=ellaTravelNode();
 if(!ellaFollowing(b)||visiting()||!storyOpen(room.id)||ellaPrivateScene()){ellaLeaveParty(node);ellaPillowRelease(node,false);ellaClearPose(node);node?.remove();return;}
 if(!node){mountEllaTravel();return;}
 if(ellaPoseBusy(node))return;
 const age=stageOf(b,nowSafe()),standing=spriteFor(b,age),dance=age===6&&(node.classList.contains('ellaDancing')||node.classList.contains('ellaWaltzParticipant')||(ellaPorcelainMode()&&node.classList.contains('ellaDiscoParticipant')))&&(ellaPorcelainMode()?porcelainEllaArts[standing+'-dance']:ellaRoyalOutfitPoses[standing]?.dance),asset=dance?standing+'-dance':standing,im=node.querySelector('img');
 if(im.dataset.asset!==asset){im.dataset.asset=asset;im.reactionKey='';ellaSwapImage(im,ellaArtURL(asset),asset);}ellaKeepImage(node,asset);
 const needs=babyNeedState(b,nowSafe()),happy=performance.now()<babyFeelUntil,mo=happy?babyFeelKind:needs.hungry||needs.dirty?'sad':null;
 const wish=babyWish(b,nowSafe());node.setAttribute('aria-label',wish?'Элла. '+babyLabels[wish]:'Элла');
 node.classList.toggle('babyPout',mo==='sad');renderBabyEmotion(node,asset,mo,needs.dirty);
 // Only a subtle transient bubble next to the child, never a permanent name label.
 let hint=node.querySelector('.ellaTravelWish');const shown=wish&&!happy&&!prefs.speech&&Date.now()%45000<4200;
 if(shown){if(!hint){hint=el('span','ellaTravelWish');node.append(hint);}hint.textContent=babyIcons[wish]+' '+babyLabels[wish];}else hint?.remove();
 ellaMoveTravel(node);ellaEnsureClearFloor(node);
}
function openEllaMenu(){
 const b=story.baby;if(!storySafe()||!ellaCanTravel(b))return;
 if(room.id==='nursery'&&b.asleep){babyCare('sleep');return;}
 openPanel('ellaTravel','Элла');const wish=babyWish(b,nowSafe());
 if(wish){const intro=el('p','hint');intro.textContent=babyIcons[wish]+' '+babyLabels[wish];panel.append(intro);}
 const box=el('div','ellaTravelChoices');panel.append(box);
 const add=(icon,title,fn)=>{const a=makeButton('ellaChoice',title);const pic=el('span');pic.textContent=icon;const label=el('strong');label.textContent=title;a.append(pic,label);a.onclick=()=>{if(visiting()||story.baby!==b)return;closePanel();fn();};box.append(a);};
 for(const [kind,title,icon] of [['food','Угостить','🍎'],['hug','Обнять','💗'],['clean','Умыть','🫧'],['play','Поиграть','🧸'],['wear','Наряды','👗'],['sleep','Спать','🌙']])add(icon,title,()=>room.id==='nursery'?babyCare(kind):ellaTravelCare(kind));
 if(room.id==='nursery')add(ellaFollowing(b)?'🏠':'👣',ellaFollowing(b)?'Остаться здесь':'Гулять вместе',ellaToggleFollow);
 else {
  const node=ellaTravelNode(),current=node?.ellaPose?.kind;const pose=({kitchen:['chair','🪑','Сесть за стол'],courtyard:['swing','🎠','На качели'],bathroom:['bath','🛁','Искупаться'],living:['sofa','📖','На диван']})[room.id];
  if(pose&&ellaPoseURL(pose[0],b))add(pose[1],current===pose[0]?'Встать':pose[2],()=>ellaStartPose(pose[0]));
  if(room.id==='pillows'){add('🪶',node?.ellaPillowStand?'Ещё прыжок':'Прыгнуть на подушку',()=>ellaPillowJump());if(node?.ellaPillowStand)add('👣','Спуститься на пол',()=>ellaPillowJump(true));}
  if(room.id==='home'){if(stageOf(b,nowSafe())>=6)add('🎼',node?.ellaParty?.mode==='waltz'?'Закончить вальс':'Вальс',()=>ellaDanceRequest('waltz'));add('🎉',node?.ellaParty?.mode==='disco'?'Закончить танец':'Дискотека с питомцами',()=>ellaDanceRequest('disco'));}
  add('🏠','В детскую вместе',()=>ellaReturn(false));
 }
}
function ellaReturn(sleep){
 const b=story.baby;if(!storySafe()||!ellaFollowing(b)||!storyOpen('nursery'))return;
 b.following=false;if(sleep){recordCare(b,'sleep',nowSafe());b.asleep=true;b.sleepAt=nowSafe();}writeStory();
 const target=rooms.find(r=>r.id==='nursery');if(target)travelRoom(target);
}
function ellaTravelCare(kind){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||!ellaFollowing(b)||!node)return;
 if(kind==='jump')return ellaPillowJump();
 if(kind==='dance')return ellaDanceRequest(partyData?.mode||(stageOf(b,nowSafe())>=6?'waltz':'disco'));
 if(kind==='wear'){ellaClearPose(node);return openBabyWardrobe();}
 if(kind==='sleep')return ellaReturn(true);
 if(!['food','hug','clean','play','jump','dance'].includes(kind))return;
 if(kind==='jump'||kind==='dance'){
  if(kind==='jump'&&room.id!=='pillows'||kind==='dance'&&room.id!=='home')return;
  ellaClearPose(node);recordCare(b,'play',nowSafe());writeStory();careParticles('play',node);
  if(kind==='jump'){
   const pads=[...stage.querySelectorAll('.softPad')].filter(p=>p.getClientRects().length);
   const pad=pads.find(p=>{const r=p.getBoundingClientRect(),g=girl?.getBoundingClientRect();return !g||Math.abs(r.left+r.width/2-(g.left+g.width/2))>r.width*.62;})||pads[0];
   if(pad){const r=fitImage(pad);positionBaby(node,...normalized(r.left+r.width*.5,r.top+r.height*.46));node.style.zIndex='105';}
   node.classList.add('ellaJumping');fromNode(node,'feather');if(prefs.fx)tone('land');
  }else{node.classList.add('ellaDancing');syncEllaTravel();}
  clearTimeout(node.ellaPlayTimer);node.ellaPlayTimer=setTimeout(()=>{if(node.isConnected){node.classList.remove('ellaJumping','ellaDancing');if(kind==='jump')fromNode(node,'feather');else syncEllaTravel();}},kind==='jump'?1450:4500);return;
 }
 recordCare(b,kind,nowSafe());writeStory();careParticles(kind,node);node.classList.add('babyHappy');
 clearTimeout(node.ellaHappyTimer);node.ellaHappyTimer=setTimeout(()=>node.classList.remove('babyHappy'),1200);
 if(kind==='play'&&room.id==='pillows')fromNode(node,'feather');
 syncEllaTravel();
}

function mountStory(){ellaJourneyRoom(room.id);syncFriendStandingScale();friendProgressSync(story.found,openedRooms(story));if(visiting()){flowerDecor();syncStoryUI();syncNannyBell();return;}flowerDecor();const c=byId.get(room.id);if(c&&storyOpen(room.id))for(const k of c.clues)if(!story.found.includes(c.id+':'+k[0]))stage.append(glimmer(c,k));if(room.id==='nursery')mountNursery();else mountEllaTravel();mountNanny();syncNannyBell();syncHero();syncStoryUI();if(!story.seenIntro&&!location.hash.startsWith('#visit=')){clearTimeout(storyIntroTimer);storyIntroTimer=setTimeout(showIntro,500);}}
stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||room.id==='nursery'||!storySafe())return;
  const k=ellaJourneyTarget(e);ellaJourneyPress=k?{key:k,id:e.pointerId,room:room.id}:null;
 },true);
 stage.addEventListener('pointerup',e=>{const p=ellaJourneyPress;ellaJourneyPress=null;if(p&&e.isTrusted&&p.id===e.pointerId&&room.id===p.room)ellaJourneyActivity(p.key);},true);
 stage.addEventListener('pointercancel',()=>{ellaJourneyPress=null;},true);
 stage.addEventListener('click',e=>{if(e.detail===0){const k=ellaJourneyTarget(e);if(k)ellaJourneyActivity(k)}},true);
 const castleRestoreOriginalMount=mountStory;mountStory=function(...args){const result=castleRestoreOriginalMount(...args);castleRestoreMount();castleStudioRoomAction();return result;};
paint=function(...args){clearNursery();if(!visiting()&&!storyOpen(room.id)){room=allRooms().find(c=>c.id==='living');putJSON('room',room.id);}const result=originalPaint(...args);mountStory();return result;};
rooms=allRooms();if(!storyOpen(room.id)){room=rooms.find(r=>r.id==='living');putJSON('room',room.id);}
setInterval(()=>{if(!(document.hidden||window.CastlePlatformEmbedPaused?.()===true)){syncHero();if(room.id==='nursery'&&story.baby&&!visiting())syncBaby();else syncEllaTravel();}},650);
const book=makeButton('storyBookButton','Книга облачных тайн','<span aria-hidden="true">📖</span><small>2/12</small>');book.id='storyBookButton';book.onclick=openStoryBook;document.body.append(book);syncStoryUI();if(stage.querySelector('.art'))paint();
addEventListener('pagehide',()=>{clearNursery();writeStory();});
/* One-time Ella meeting illustration after the actual mammoth sanctuary visit. No room/age/ownership mutations. */
const ELLA_MAMMOTH_KEY='cloudCastle.ellaMammothMeeting.v1';let ellaMammothSeenTransient=false;
function ellaMammothKnown(){try{return JSON.parse(localStorage.getItem('cloudCastle.mammothStory.v1')||'null')?.met===true}catch{return false}}
function ellaMammothSeen(){try{return ellaMammothSeenTransient||localStorage.getItem(ELLA_MAMMOTH_KEY)==='1'}catch{return ellaMammothSeenTransient}}
function ellaMammothEligible(){return room.id==='nursery'&&story.baby&&!story.baby.asleep&&stageOf(story.baby,nowSafe())>=2&&ellaMammothKnown()&&!ellaMammothSeen()&&!castleRestoreNeeds('nursery')&&storySafe()&&!(document.hidden||window.CastlePlatformEmbedPaused?.()===true);}
function ellaMammothCue(){const old=stage.querySelector('#ellaMammothCue');if(!ellaMammothEligible()){old?.remove();return}if(old){ellaMammothPosition(old);return}const cue=makeButton('ellaMammothCue','Познакомить Эллу с мамонтёнком','🐾 Мамонтёнок');cue.id='ellaMammothCue';cue.onclick=()=>{if(!ellaMammothEligible())return;ellaMammothSeenTransient=true;try{localStorage.setItem(ELLA_MAMMOTH_KEY,'1')}catch{}cue.remove();openPanel('ellaMammothMeeting','Новый друг Эллы');const fig=el('figure','ellaMammothStoryFigure'),img=el('img');img.src='./assets/mammoth-story-v1/'+(stageOf(story.baby,nowSafe())===2?'ella-mammoth-first.webp':'ella-mammoth-touch.webp');img.alt='Мамонтёнок осторожно протягивает хобот к ладошке Эллы';img.draggable=false;const cap=el('figcaption');cap.textContent='У волшебной двери появился мамонтёнок. Он осторожно протянул хобот, а Элла улыбнулась: новый друг! Поздоровавшись, малыш вернулся в свой снежный грот.';fig.append(img,cap);const done=plain('Поздороваться ✨',()=>{closePanel();storyChime()});panel.append(fig,done);};stage.append(cue);ellaMammothPosition(cue);}
function ellaMammothPosition(node){const r=stage.getBoundingClientRect();if(!r.width)return;const x=(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2;node.style.left=Math.max(18,Math.min(82,(x-r.left)/r.width*100))+'%';}
(window.CastleRuntimeR108?.every||setInterval)(ellaMammothCue,850,{heavy:true,label:"ellaMammothCue"});addEventListener('resize',()=>{const n=stage.querySelector('#ellaMammothCue');if(n)ellaMammothPosition(n)});

/* Private playground only; no storage or growth schema changes. */
(() => {
 if(!window.CastlePlaytestR34||window.CastleEllaCareR41)return;
 const oldCare=babyCare,oldUse=nurseryUseTool,oldAccess=nurseryShowAccessory,oldPosition=nurseryAccessoryPosition,oldSync=syncBaby,oldReset=nurseryResetCarry;
 const state={bath:null};
 const oldPoseURL=ellaPoseURL,oldStartPose=ellaStartPose;
 // Some age 4/5 outfits have no dedicated seated bath art. Keep the actual selected clothed sprite behind the existing opaque bath lip instead.
 ellaPoseURL=function(kind,b=story.baby){return oldPoseURL(kind,b)||(kind==='bath'&&ellaCanTravel(b)?ellaArtURL(spriteFor(b,stageOf(b,nowSafe()))):null)};
 ellaStartPose=function(kind,...a){
   const fallback=kind==='bath'&&!oldPoseURL(kind,story.baby);
   const result=oldStartPose(kind,...a);
   ellaTravelNode()?.classList.toggle('ellaBathFallbackR41',fallback);
   return result;
 };

 const pac='<svg viewBox="0 0 100 100"><defs><linearGradient id="pac41" x2="0" y2="1"><stop stop-color="#fff5ed"/><stop offset="1" stop-color="#eca5c4"/></linearGradient></defs><path d="M12 38Q21 20 50 31Q79 20 88 38Q91 62 68 67Q50 76 32 67Q9 62 12 38Z" fill="url(#pac41)" stroke="#b37c9c" stroke-width="2"/><ellipse cx="50" cy="50" rx="14" ry="12" fill="#ffeac8" stroke="#d7a47c" stroke-width="2"/><path d="M51 58C70 59 70 84 50 84C30 84 30 59 51 58Z" fill="none" stroke="#efbdd6" stroke-width="9"/><path d="M51 60C68 61 67 81 50 81C33 81 33 61 51 60Z" fill="none" stroke="#b9809c" stroke-width="1.5"/><path d="M22 39Q27 30 43 36" fill="none" stroke="#fff9f3" stroke-width="3" stroke-linecap="round"/></svg>';
 // Original raster bottle; the visible teat tip is 1.4% from the left edge, centered vertically.
 const bottlePath='./assets/ella-care-r44/royal-rose-bottle.webp';
 const bottlePreload=new Image();bottlePreload.src=bottlePath;
 const bottle='<img class="ellaBottleArtR44" src="'+bottlePath+'" width="700" height="350" alt="" draggable="false">';
 const oldNurseryToolArt=nurseryToolArt;
 nurseryToolArt=function(k){
   if(k!=='food')return oldNurseryToolArt(k);
   const n=el('span','nurseryToolArt'),im=document.createElement('img');im.className='ellaBottleIconR44';im.src=bottlePath;im.alt='';im.draggable=false;n.append(im);return n;
 };
 nurseryShowAccessory=function(k,ms){
   if(k!=='food'&&k!=='pacifier')return oldAccess(k,ms);
   oldAccess(k,k==='food'?Math.max(ms,1800):ms);window.CastleActionVoiceR40?.event('ella:'+k);
   const n=stage.querySelector('.nurseryAccessory');if(n){n.innerHTML=k==='food'?bottle:pac;n.classList.add('ellaCareAccessoryR41');nurseryAccessoryPosition();if(k==='food')dispatchEvent(new Event('castle-ella-feeding'));}
 };
 nurseryAccessoryPosition=function(){
   if(!['food','pacifier'].includes(nurseryAccessory))return oldPosition();
   const n=stage.querySelector('.nurseryAccessory'),q=babyElement();let f=nurseryFacePoint(q);if(!n||!f)return;
   // The R36 integrated holding pose hides the separate baby sprite. In that case use the mouth in the actual visible art frame.
   const pose=q?.classList.contains('r36IntegratedBaby')&&girl?.querySelector('.r36GestureFrame[data-pose=hold]'),actualPair=window.CastleCostumeR55?.mouthPoint(girl,q);
   if(actualPair){f={...f,...actualPair};n.style.setProperty('--bottleDir',actualPair.flip?'1':'-1')}else if(pose?.naturalWidth){
     const pr=pose.getBoundingClientRect(),sr=stage.getBoundingClientRect(),ratio=pose.naturalWidth/pose.naturalHeight,h=Math.min(pr.height,pr.width/ratio),w=h*ratio;
     const flip=new DOMMatrix(getComputedStyle(pose).transform==='none'?'matrix(1,0,0,1,0,0)':getComputedStyle(pose).transform).a<0;
     f={x:pr.left+(pr.width-w)/2+w*(flip?.4:.6)-sr.left,y:pr.bottom-h+h*.432-sr.top,d:w*.19};
     n.style.setProperty('--bottleDir',flip?'1':'-1');
   }else n.style.removeProperty('--bottleDir');
   if(performance.now()>nurseryAccessoryUntil){nurseryResetAccessory();return}
   const isFood=nurseryAccessory==='food';
   n.style.left=f.x+'px';n.style.top=f.y+'px';n.style.width=Math.max(isFood?32:14,f.d*(isFood?1.95:1.04))+'px';n.style.zIndex=String((parseInt(q.style.zIndex)||90)+3);
 };
 const tubArtPath='./assets/ella-care-r42/royal-rose-tub.webp';
 const tubPreload=new Image();tubPreload.src=tubArtPath;
 const tubBack='<img class="ellaTubArtR42" src="'+tubArtPath+'" width="1000" height="500" alt="" draggable="false">';
 const tubFront=tubBack;
 function clearBath(restore=true){
   const s=state.bath;if(!s)return;state.bath=null;clearTimeout(s.timer);clearTimeout(s.deadline);
   s.layers.forEach(n=>n.remove());s.q.classList.remove('ellaNurseryBathR41');s.q.style.removeProperty('width');
   if(room.id==='nursery'&&s.q.isConnected&&restore){positionBaby(s.q,...babyPos(stageOf(s.b,nowSafe()),s.b.asleep));nurseryBusy=false;oldSync();}
 }
 nurseryResetCarry=function(...a){clearBath(false);return oldReset(...a)};
 function frameBath(){
   const s=state.bath;if(!s||s.phase!=='wash')return;
   const q=s.q,art=s.layers[0]?.querySelector('.ellaTubArtR42'),r=art?.getBoundingClientRect(),box=stage.getBoundingClientRect();
   if(!r?.height||!box.height||!box.width)return;
   // Anchor the actual mouth above the foreground foam regardless of responsive cropping.
   const sprite=q.querySelector('img'),anchor=ellaFaceAnchor(sprite?.dataset.asset)||[.5,.34,.2];
   const height=r.height*[.67,.88,1.02,1.13][s.age],faceY=r.top+r.height*.265;
   positionBaby(q,(r.left+r.width*.5-box.left)/box.width*100,(faceY+(1-anchor[1])*height-box.top)/box.height*100);
   q.style.zIndex='107';q.style.width='34%';q.style.setProperty('--babyH',(height/box.height*100)+'%');
 }
 function bathStart(b,q,age) {
   if(state.bath||nurseryBusy)return;
   const s=state.bath={b,q,age,layers:[],phase:'walk'};nurseryBusy=true;nurseryResetAccessory();
   const ticket=++nurseryRun;
   const add=(cls,html)=>{const n=el('div','ellaTubR41 '+cls);n.innerHTML=html;stage.append(n);s.layers.push(n);return n};
   const finish=()=>{
     if(state.bath!==s||ticket!==nurseryRun||room.id!=='nursery'||!q.isConnected)return clearBath(false);
     if(nurseryHeld)nurseryDrop();nurseryBusy=true;
     s.phase='wash';q.classList.add('ellaNurseryBathR41');window.CastleActionVoiceR40?.event('ella:bath');
     const size=age===0?30:age===1?35:age===2?41:46;
     const back=add('ellaTubBackR41',tubBack),front=add('ellaTubFrontR41',tubFront),foam=add('ellaTubFoamR41','');
     for(const n of [back,front,foam]){n.style.setProperty('--tubW',size+'%');n.style.setProperty('--tubH',(age===0?18:age===1?22:age===2?24:27)+'%')}
     for(let i=0;i<12;i++){const c=el('i');c.style.setProperty('--bx',(12+(i*29)%75)+'%');c.style.setProperty('--delay',(i*.24)+'s');c.style.setProperty('--sz',(5+(i*7)%13)+'px');foam.append(c)}
     frameBath();animate(girl,'patting',1100);react(girl,'joy','Пенная ванночка!');
     s.timer=setTimeout(()=>{
       if(state.bath!==s||ticket!==nurseryRun||room.id!=='nursery')return clearBath(false);
       recordCare(b,'clean',nowSafe());writeStory();careParticles('clean',q);clearBath();
     },4200);
   };
   s.deadline=setTimeout(()=>{if(state.bath===s&&s.phase==='walk'){clearBath();}},6500);
   walkPrincess(36,81,finish);
 }
 // Age 4+ is already eligible for visiting the real bathroom; never bypass the bedroom lock.
 function olderBath(b){
   const dest=rooms.find(r=>r.id==='bathroom');
   if(!dest||!storyOpen('bathroom'))return oldCare('clean');
   b.following=true;writeStory();oldSync();travelRoom(dest);
   const start=performance.now();const wait=()=>{
     if(room.id==='bathroom'&&storySafe()&&ellaTravelNode()){
       if(ellaPoseURL('bath',b))ellaStartPose('bath');else storyNotice('Нажми на Эллу, чтобы умыться.');
     }else if(performance.now()-start<8500)setTimeout(wait,160);
   };setTimeout(wait,160);
 }
 babyCare=function(k){
   if(k!=='bath')return oldCare(k);
   if(!storySafe()||room.id!=='nursery'||nurseryBusy||prefs.speech)return;
   const b=babyState(),q=babyElement();if(!b||!q||b.asleep)return;
   const age=stageOf(b,nowSafe());
   if(age>=4)return olderBath(b);
   if(age<=2&&!nurseryHeld&&nurseryCanHold(b))return nurseryTake(()=>bathStart(b,q,age));
   bathStart(b,q,age);
 };
 function syncBathButton(){
   const bar=stage.querySelector('.babyCareBar');if(!bar||bar.querySelector('[data-baby-action=bath]'))return;
   const btn=babyButton('bath','Искупать Эллу','🛁');const bathIcon=btn.querySelector('img')||el('img');bathIcon.src=tubArtPath;bathIcon.alt='';bathIcon.style.objectFit='contain';if(!bathIcon.isConnected&&!btn.contains(bathIcon))btn.prepend(bathIcon);const fallback=btn.querySelector('.babyFallbackIcon');if(fallback)fallback.hidden=true;bar.insertBefore(btn,bar.querySelector('[data-baby-action=clean]')?.nextSibling||null);
   btn.setAttribute('aria-label','Искупать Эллу');
 }
 syncBaby=function(...a){
   const result=oldSync(...a);
   if(room.id==='nursery'){syncBathButton();frameBath()}else clearBath(false);
   return result;
 };
 window.CastleEllaCareR41={state,version:'41',sync:syncBathButton};
 if(room?.id==='nursery')syncBathButton();
})();

window.CastleStory=Object.freeze({version:1,opened:()=>[...openedRooms(story)],refreshFriendRooms:()=>{syncStoryUI();friendProgressSync(story.found,openedRooms(story));},growth:()=>story.baby?{stage:stageOf(story.baby,nowSafe())}:null});
/* Local character name editor. Names are never used as lesson words, asset IDs or visit payloads. */
(()=>{'use strict';
if(typeof bridge==='undefined'||bridge)return;
const NAME_KEY='cloudCastle.characterNames.v1';
const DEFAULT_NAMES=Object.freeze({
 princess:'Принцесса',dog:'Боня',corgi:'Булочка',cat:'Мурка',rabbit:'Пушок',sheep:'Облачко',pony:'Ириска',
 unicorn:'Радуга',dragon:'Огонёк',horse:'Карамель','snow-kitten':'Снежок','cloud-kitten':'Зефирка',
 nanny:'Агата',prince0:'Тео',lady1:'Лилия',lady2:'Розали',prince1:'Лео',prince2:'Феликс'
});
const FRIENDS=Object.freeze([['prince0','Принц'],['lady1','Подружка в сиреневом'],['lady2','Подружка в розовом'],['prince1','Кавалер в зелёном'],['prince2','Кавалер в сливовом']]);
const isOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function validName(value){
 if(typeof value!=='string')return null;
 const n=value.normalize('NFC').trim().replace(/ +/g,' ');
 if(!n||Array.from(n).length>24||!/^[\p{L}\p{M}\p{N}]+(?:[ '\u2019\u2010\u2011-][\p{L}\p{M}\p{N}]+)*$/u.test(n))return null;
 return n;
}
function safeNameKey(k){return typeof k==='string'&&/^[a-zA-Z0-9_-]{1,60}$/.test(k)&&!['ella','nanny','__proto__','constructor','prototype'].includes(k);}
function readNames(){
 const out=Object.create(null);
 try{
  const raw=JSON.parse(localStorage.getItem(NAME_KEY)||'{}');
  if(!raw||Array.isArray(raw)||typeof raw!=='object')return out;
  for(const [k,v] of Object.entries(raw).slice(0,200)){const n=validName(v);if(safeNameKey(k)&&n)out[k]=n;}
 }catch{}
 return out;
}
let localNames=readNames(),syncQueued=false;
function nameFor(id,fallback){
 if(id==='ella')return 'Элла';
 if(id==='nanny')return 'Агата';
 if(id==='princess')return CastleHeroName.label('Принцесса');
 if(!safeNameKey(id))return fallback||'';
 // Unknown pets retain their species label until a child gives them a name.
 return localNames[id]||(isOwn(DEFAULT_NAMES,id)?DEFAULT_NAMES[id]:undefined)||fallback||id;
}
function nameAllowed(){return !visiting();}
function namesAvailable(){return nameAllowed()&&shade.hidden&&!roomTransition&&!foodDrag&&!careGesture&&!move?.active&&!stage.hasAttribute('data-bath-private');}
function currentNameRows(){
 const list=[{id:'princess',role:'Принцесса',kind:'hero'},...(window.CastleNannyStory?.met()!==false?[{id:'nanny',role:'Няня',kind:'nanny',fixed:true}]:[])];
 const seen=new Set(list.map(x=>x.id));
 for(const p of pets){if(!safeNameKey(p.id)||seen.has(p.id))continue;seen.add(p.id);list.push({id:p.id,role:word(p.id),kind:'pet',p});}
 // The nursery and its little sister are a story surprise; do not reveal her early.
 if(typeof storyOpen==='function'&&storyOpen('nursery'))list.splice(1,0,{id:'ella',role:'Младшая сестрёнка',kind:'ella',fixed:true});
 for(const [id,role] of FRIENDS)if(friendIsKnown(id)&&!seen.has(id))list.push({id,role,kind:'friend'});
 return list;
}
function portraitFor(row){
 let src=null;
 if(row.kind==='hero')src=girl?.querySelector('.pose-idle')?.getAttribute('src')||BUILTIN.paint?.hero?.idle?.url;
 else if(row.kind==='pet')src=castlePetFrames(row.p)?.idle?.url;
 else if(row.kind==='friend')src=BUILTIN.paint?.partyGuests?.[row.id]?.url;
 else if(row.kind==='nanny'&&typeof STORY_ASSETS!=='undefined')src=STORY_ASSETS['nanny-idle'];
 else if(row.kind==='ella')src=stage.querySelector('.nurseryBaby img')?.getAttribute('src');
 if(src){const img=el('img');img.src=artURL(src);img.alt='';img.loading='lazy';img.draggable=false;return img;}
 const span=el('span');span.textContent=row.kind==='hero'?'♛':row.kind==='ella'?'🍼':row.kind==='nanny'?'🌷':row.kind==='pet'?'🐾':'✦';span.setAttribute('aria-hidden','true');return span;
}
function openCharacterNames(){
 if(!namesAvailable())return;
 localNames=readNames();
 const rows=currentNameRows();
 openPanel('characterNames','Имена моих героев');
 const intro=el('p','namesIntro');intro.textContent='Придумай сказочные имена. Они останутся только на этом устройстве.';panel.append(intro);
 const form=el('form','characterNamesForm');form.noValidate=true;
 const grid=el('div','characterNamesGrid'),notice=el('p','namesNotice');notice.setAttribute('role','status');
 const fields=[];
 for(const row of rows){
  const card=el('div','characterNameCard'),image=el('div','characterNamePortrait'),details=el('div','characterNameDetails'),caption=el('label','characterNameRole');
  image.append(portraitFor(row));caption.textContent=row.role;
  if(row.fixed){const value=el('strong','characterNameFixed');value.textContent=row.id==='nanny'?'Агата':'Элла';caption.htmlFor='';details.append(caption,value);}
  else{
   const input=el('input','characterNameInput');input.id='local-name-'+row.id;input.name=row.id;input.type='text';input.maxLength=48;input.autocomplete='off';input.autocapitalize='words';input.spellcheck=false;input.setAttribute('enterkeyhint','done');input.placeholder=row.id==='princess'?'Сказочное имя (необязательно)':nameFor(row.id,row.role);input.value=row.id==='princess'?CastleHeroName.get():nameFor(row.id,row.role);caption.htmlFor=input.id;fields.push({row,input});details.append(caption,input);
   input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');notice.textContent='';});
  }
  card.append(image,details);grid.append(card);
 }
 const help=el('p','namesHint');help.textContent='Имя: до 24 букв или цифр. Можно использовать пробел, дефис или апостроф.';
 const buttons=el('div','namesActions'),save=makeButton('namesSave','Сохранить имена','');save.type='submit';save.textContent='Сохранить имена';
 buttons.append(save);form.append(grid,help,notice,buttons);panel.append(form);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!nameAllowed())return;
  const next=readNames();
  for(const {row,input} of fields){
   const value=input.value.normalize('NFC').trim();
   // An empty field restores the original name.
   const n=value?validName(value):null;
   if(value&&!n){input.setAttribute('aria-invalid','true');notice.textContent='Проверь имя: до 24 букв или цифр, без необычных знаков.';input.focus({preventScroll:true});return;}
   const def=isOwn(DEFAULT_NAMES,row.id)?DEFAULT_NAMES[row.id]:row.role;
   if(!n||n===def)delete next[row.id];else next[row.id]=n;
  }
  try{localStorage.setItem(NAME_KEY,JSON.stringify(next));localNames=next;CastleHeroName.set(next.princess||'');}
  catch{notice.textContent='Не удалось сохранить имена. Попробуй освободить немного памяти устройства.';return;}
  closePanel();refreshNameUI();
  if(typeof stat==='function')stat('Имена сохранены');
  if(prefs.fx)try{tone('hello')}catch{}
 });
}
const launch=makeButton('characterNamesButton','Дать имена героям','');
launch.id='characterNamesButton';launch.title='Имена героев';
launch.append(Object.assign(el('span'),{textContent:'🏷'}));launch.addEventListener('click',openCharacterNames);document.body.append(launch);
// Store original accessible labels so visits never show another player's local names.
const tagged=new Map(),decorated=new Map();
function dropTag(node){
 const entry=tagged.get(node);if(!entry)return;
 entry.tag.remove();
 if(node.getAttribute('aria-label')===entry.applied){if(entry.base===null)node.removeAttribute('aria-label');else node.setAttribute('aria-label',entry.base);}
 tagged.delete(node);
}
function sceneName(node,id,role){
 if(!node?.isConnected||!id)return;
 const name=nameFor(id,role);if(!name)return;
 let entry=tagged.get(node);
 if(!entry){
  const tag=el('span','characterSceneName');tag.setAttribute('aria-hidden','true');node.append(tag);entry={tag,base:node.getAttribute('aria-label'),applied:null};tagged.set(node,entry);
 }else if(!entry.tag.isConnected){entry.tag=el('span','characterSceneName');entry.tag.setAttribute('aria-hidden','true');node.append(entry.tag);}
 if(entry.tag.textContent!==name)entry.tag.textContent=name;
 const current=node.getAttribute('aria-label');
 if(current!==entry.applied)entry.base=current;
 const base=id==='nanny'?(role||'Няня'):(entry.base||role||'');
 const label=name===base||!base?name:name+' · '+base;
 if(current!==label)node.setAttribute('aria-label',label);
 entry.applied=label;
}
function setDecorated(node,kind,value){
 if(!node)return;
 let props=decorated.get(node);if(!props){props=new Map();decorated.set(node,props);}
 const current=kind==='text'?node.textContent:node.getAttribute(kind);
 let entry=props.get(kind);if(!entry){entry={base:current,applied:null};props.set(kind,entry);}
 else if(current!==entry.applied)entry.base=current;
 if(current!==value){if(kind==='text')node.textContent=value;else node.setAttribute(kind,value);}
 entry.applied=value;
}
function restoreDecorated(){
 for(const [node,props] of decorated){
  if(node.isConnected)for(const [kind,v] of props){
   const now=kind==='text'?node.textContent:node.getAttribute(kind);
   if(now!==v.applied)continue;
   if(kind==='text')node.textContent=v.base||'';
   else if(v.base===null)node.removeAttribute(kind);else node.setAttribute(kind,v.base);
  }
  decorated.delete(node);
 }
}
function refreshPetOverviewNames(){
 const overview=document.getElementById('petOverviewPanel');if(!overview||overview.hidden)return;
 for(const card of overview.querySelectorAll('.petOverviewCard')){
  const label=card.querySelector('.petOverviewName');if(!label)continue;
  const prior=label.getAttribute('data-character-pet-id');
  const candidates=pets.filter(p=>word(p.id)===label.textContent);
  // Only infer a missing ID from an unambiguous species label, never from a chosen personal name.
  const p=pets.find(p=>p.id===prior)||(candidates.length===1?candidates[0]:null);if(!p)continue;
  label.setAttribute('data-character-pet-id',p.id);
  const title=nameFor(p.id,word(p.id));setDecorated(label,'text',title);
  const go=card.querySelector('.petOverviewGo'),short=card.querySelector('.petOverviewShort')?.textContent;
  if(go&&short)setDecorated(go,'aria-label',title+': '+short+'. Перейти к питомцу');
  for(const btn of card.querySelectorAll('.petOverviewAction'))if(!btn.hidden)setDecorated(btn,'aria-label',title+': '+btn.textContent);
 }
}
function refreshChoiceNames(){
 if(shade.hidden||!['bell','seat','care','clouds','storypet','toyInvite'].includes(currentPanel))return;
 for(const btn of panel.querySelectorAll('.choice')){
  const orig=decorated.get(btn)?.get('aria-label')?.base||btn.getAttribute('aria-label');
  const items=currentPanel==='toyInvite'?FRIENDS.map(([id,role])=>({id,role})):pets.map(p=>({id:p.id,role:word(p.id)}));
  const options=items.filter(x=>x.role===orig);if(options.length!==1)continue;
  const {id,role}=options[0],name=nameFor(id,role);
  setDecorated(btn,'aria-label',name+' · '+role);setDecorated(btn,'title',name+' · '+role);
  const caption=btn.querySelector('small');if(caption&&currentPanel==='toyInvite')setDecorated(caption,'text',name);
  else{
   let text=btn.querySelector('.characterChoiceName');if(!text){text=el('span','characterChoiceName');text.setAttribute('aria-hidden','true');btn.append(text);}
   if(text.textContent!==name)text.textContent=name;
  }
 }
}
function refreshNameUI(){
 if((document.hidden||window.CastlePlatformEmbedPaused?.()===true))return;
 const local=nameAllowed();launch.hidden=!local||!shade.hidden||roomTransition||stage.hasAttribute('data-bath-private')||!!stage.querySelector('.pantryMenu');
 if(!local){
  for(const node of [...tagged.keys()])dropTag(node);restoreDecorated();
  for(const text of document.querySelectorAll('.characterChoiceName'))text.remove();
  for(const label of document.querySelectorAll('[data-character-pet-id]'))label.removeAttribute('data-character-pet-id');
  return;
 }
 for(const node of [...tagged.keys()])if(!node.isConnected)dropTag(node);
 for(const node of [...decorated.keys()])if(!node.isConnected)decorated.delete(node);
 if(girl?.isConnected)sceneName(girl,'princess','Принцесса');
 for(const node of stage.querySelectorAll('.pet[data-pet],.sleepPet[data-word]')){
  // Sleeping dolls and live pets share a stable pet ID; visitors do not run this branch.
  const id=node.dataset.pet||node.dataset.word,p=pets.find(p=>p.id===id);if(!p)continue;
  sceneName(node,id,word(id));const bubble=node.querySelector('.castleNeedBubble'),label=bubble?.querySelector('.needPetName');
  if(label){const n=nameFor(id,word(id));setDecorated(label,'text',n);const detail=bubble.querySelector('span')?.textContent;if(detail)setDecorated(bubble,'aria-label',n+': '+detail);}
 }
 const nanny=stage.querySelector('.nannyScene');if(nanny)sceneName(nanny,'nanny','Няня');
 // Existing offline playroom NPCs; never rename or expose real online guest profiles.
 for(const node of stage.querySelectorAll('.toyFriend[data-id]')){const found=FRIENDS.find(x=>x[0]===node.dataset.id);if(found)sceneName(node,found[0],found[1]);}
 // The ball's local cast uses the same fixed IDs as the playroom friends.
 const pairs=stage.querySelectorAll('.partyScene.party-waltz .partyPair');
 for(const pair of pairs){const i=Number(Array.from(pair.classList).find(x=>/^partyPair[0-2]$/.test(x))?.slice(-1));if(!Number.isInteger(i))continue;
  const id=i===0?'princess':'lady'+i,prince='prince'+i;
  sceneName(pair.querySelector('.partyLady'),id,i===0?'Принцесса':'Подружка');
  sceneName(pair.querySelector('.partyPrince'),prince,i===0?'Принц':'Кавалер');
 }
 for(const pet of stage.querySelectorAll('.petDancePet[data-pet-id]')){const id=pet.dataset.petId;if(pets.some(x=>x.id===id))sceneName(pet,id,word(id));}
 const dancingGirl=stage.querySelector('.petPartyHero');if(dancingGirl)sceneName(dancingGirl,'princess','Принцесса');
 refreshPetOverviewNames();refreshChoiceNames();
 const petHead=document.querySelector('#petOverview .petOverviewHeader');if(petHead&&!petHead.querySelector('.characterNamesQuick')){
  const b=makeButton('characterNamesQuick','Дать имена питомцам','');b.textContent='Имена';
  b.addEventListener('click',()=>{if(namesAvailable()){const p=document.getElementById('petOverviewPanel');if(p)p.hidden=true;document.querySelector('.petOverviewToggle')?.setAttribute('aria-expanded','false');openCharacterNames();}});petHead.insertBefore(b,petHead.querySelector('.petOverviewClose'));
 }
}
function queueNameRefresh(){if(syncQueued)return;syncQueued=true;requestAnimationFrame(()=>{syncQueued=false;refreshNameUI();});}
// A local-only UI pass; no game IDs, lesson words, save schemas, or multiplayer code changes.
const beforeNamesPaint=paint;
paint=function(...args){const result=beforeNamesPaint(...args);queueNameRefresh();return result;};
// These hooks are in the story closure if installed before its final })();.
if(typeof nannyTasks==='function'){
 const beforeTasks=nannyTasks;
 nannyTasks=function(){return beforeTasks().map(t=>({...t,name:nameFor(t.id,t.name)}));};
}
if(typeof openNanny==='function'){
 const beforeOpenNanny=openNanny;
 openNanny=function(...args){const result=beforeOpenNanny(...args);if(!nameAllowed()||currentPanel!=='nanny')return result;const n=nameFor('nanny','Агата'),title=panel.querySelector('header h2');if(title)title.textContent='Няня '+n;panel.setAttribute('aria-label','Няня '+n);const img=panel.querySelector('.nannyIntro img');if(img)img.alt='Няня '+n;return result;};
 const bell=document.getElementById('nannyBell');if(bell)bell.onclick=openNanny;
}
const namesObserver=new MutationObserver(queueNameRefresh);
namesObserver.observe(stage,{childList:true});
namesObserver.observe(panel,{childList:true,subtree:true});
namesObserver.observe(shade,{attributes:true,attributeFilter:['hidden']});
namesObserver.observe(document.body,{attributes:true,attributeFilter:['data-visiting']});
const namesOverview=document.getElementById('petOverview');if(namesOverview)namesObserver.observe(namesOverview,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
addEventListener('storage',e=>{if(e.key===NAME_KEY){localNames=readNames();queueNameRefresh();}});
addEventListener('pagehide',()=>{namesObserver.disconnect();});
document.addEventListener('visibilitychange',()=>{if(!(document.hidden||window.CastlePlatformEmbedPaused?.()===true)){localNames=readNames();queueNameRefresh();}});
setInterval(()=>{if(!(document.hidden||window.CastlePlatformEmbedPaused?.()===true))refreshNameUI();},1500);
refreshNameUI();

(()=>{'use strict';
const tales=[
 {id:'cat',room:'courtyard',at:[26,63],hint:'Шорох в цветах',intro:'Котёнок спрятался и немного дрожит. Подойдём тихонько?',action:'Подойти тихонько',happy:'Под тёплым пледом котёнок согрелся, попил воды и впервые замурлыкал. Кажется, он нашёл дом. Как же назовём нового друга?',name:true},
 {id:'dog',room:'living',at:[62,69],hint:'Чьи-то следы у дивана',intro:'Щенок потерялся. Ему хочется дружить.',action:'Протянуть ладошку',happy:'Щенок прижался к ладошке девочки, потом весело завилял хвостом. Теперь он знал: здесь его не обидят.'},
 {id:'dragon',room:'kitchen',at:[80,69],hint:'Тёплый шорох',intro:'Дракончик замёрз и спрятался в тёплой кухне.',action:'Согреть',happy:'Дракончик согрел лапки и поднял голову. В его глазах снова заплясали весёлые искорки.'},
 {id:'cloud-kitten',room:'bathroom',at:[77,63],hint:'Мяу у полотенец',intro:'Белый котёнок спрятался у мягких полотенец.',action:'Приласкать',happy:'Котёнок перестал прятаться и потянулся к девочке. Через минутку он уже играл, будто всегда жил здесь.'},
 {id:'rabbit',room:'pillows',at:[43,63],hint:'Что-то под подушкой',intro:'Зайчонок испугался шума и спрятался.',action:'Тихонько погладить',happy:'Зайчонок выглянул из-за подушки, шевельнул ушками и несмело придвинулся ближе. Страх улетучился.'},
 {id:'sheep',room:'courtyard',at:[11,43],hint:'Шорох в траве',intro:'Ягнёнок ищет друзей среди ромашек.',action:'Позвать к себе',happy:'Освободившись от веточек, ягнёнок радостно подпрыгнул. Теперь среди ромашек у него появилась подруга.'},
 {id:'pony',room:'courtyard',at:[64,66],hint:'Следы копыт',intro:'Маленькая пони стесняется подойти.',action:'Познакомиться',happy:'Пони мягко дотронулась мордочкой до ладони. Она поняла, что рядом с девочкой ей будет спокойно.'},
 {id:'horse',room:'courtyard',at:[84,67],hint:'Кто идёт по тропинке?',intro:'Лошадка осторожно подошла к замку.',action:'Погладить',happy:'Лошадка напилась прохладной воды, вскинула голову и радостно махнула хвостом. Долгая дорога осталась позади.'},
 {id:'unicorn',room:'courtyard',at:[62,45],hint:'Волшебный след',intro:'За сиянием прячется сказочный единорог.',action:'Протянуть руку',happy:'Единорог ступил на сухую дорожку. Его рог засиял чуть ярче, словно благодаря девочку за доброту.'}
];
const animal=id=>BUILTIN.pets.find(p=>p.id===id);
const next=()=>petDiscoveryState?.active&&window.__castleRestoreCanOpenFromCourtyard()?tales.find(t=>!petDiscoveryState.found.includes(t.id)):null;
const last=()=>petDiscoveryState?.found.at(-1);
const safe=()=>!visiting()&&shade.hidden&&!roomTransition&&!foodDrag&&!careGesture&&!move?.active&&!stage.hasAttribute('data-bath-private');
const paw='<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><ellipse cx="9" cy="8" rx="3.3" ry="4.3" transform="rotate(-23 9 8)"/><ellipse cx="16" cy="5.8" rx="3.2" ry="4"/><ellipse cx="23" cy="8" rx="3.1" ry="4.2" transform="rotate(23 23 8)"/><ellipse cx="27" cy="15" rx="3" ry="4" transform="rotate(36 27 15)"/><path d="M16 12c-4.4 0-5.8 5-9 7.6-5.8 5-.6 10 4 7.7 3.5-1.6 6.2-1.6 9.8 0 5 2.4 9.8-2.7 4.1-7.7C21.9 17 20.5 12 16 12Z"/></svg>';
let busy=false,petAutoTimer=0,petAutoRoom='',petAutoDeferred=null,petLeaveRoom=null;
function autoPending(){const t=next();storyPaceVisit();return !!(t&&petDiscoveryState.ready&&t.room===room.id&&petLeaveRoom!==room.id&&storyPaceCan('pet:'+t.id))}
function mount(){
 stage.querySelectorAll('.petStoryTrack').forEach(n=>n.remove());const t=next(),book=$('#storyBookButton');if(book)book.classList.remove('hasPetDiscovery');storyPaceVisit();
 if(petAutoRoom!==room.id){petAutoRoom=room.id;petAutoDeferred=null;if(petLeaveRoom!==room.id)petLeaveRoom=null}
 clearTimeout(petAutoTimer);if(!t||!petDiscoveryState.ready||busy||t.room!==room.id||visiting()||!storyOpen(room.id)||petLeaveRoom===room.id||!storyPaceCan('pet:'+t.id))return;
 petAutoTimer=setTimeout(()=>{if(!autoPending())return;if(!safe()||!storyAutoSafe()){mount();return}storyEventSignal('pet','pet:'+t.id,t,()=>reveal(t))},700);
}

function reveal(t){
 if(!safe()||t!==next()||!petDiscoveryState.ready||busy)return;
 const p=animal(t.id);if(!p)return;
 openPanel('petDiscovery','Новый друг');
 const scene=el('div','petStoryScene'),pic=el('div','petStoryPicture'),img=el('img'),caption=el('div','storyCinemaCaption'),nav=el('div','storyCinemaNav'),progress=el('div','storyCinemaProgress');
 const frames=castlePetFrames(p),sad=frames?.sad?.url||frames?.sit?.url||frames?.idle?.url,happy=frames?.idle?.url;
 const origin=castleStoryArtURL('pet-'+t.id+'-before'),meeting=castleStoryArtURL('pet-'+t.id+'-meet');if(origin)pic.classList.add('castleIllustratedPet');img.src=origin||artURL(sad);img.alt='';img.onerror=()=>{img.onerror=null;img.src=artURL(happy)};img.draggable=false;
 pic.append(img);const text=el('p');text.textContent=castlePetFirstText[t.id]||t.intro;
 const action=makeButton('petStoryAction storyCinemaAction',t.action,t.action);const skip=makeButton('storyCinemaSkip','Пропустить сказку','Пропустить');let completed=false,nameInput,comforted=false,catApproached=false;
 function skipStory(){if(busy)return;catApproached=true;comforted=true;action.click()};skip.onclick=skipStory;nav.append(action,skip);progress.textContent=t.id==='cat'?'● ○ ○':'● ○';caption.append(text,progress,nav);scene.append(pic,caption);panel.append(scene);activateStoryCinema(scene,pic,caption,skipStory);storySwipe(scene,()=>action.click());onPanelClose=()=>{if(!completed){petAutoDeferred=t.id;storyPaceDecline('pet:'+t.id)}};
 const choices={
  cat:['Мурка','Снежинка','Луна'],dog:['Боня','Лапка','Тоша'],dragon:['Огонёк','Искорка','Лучик'],
  'cloud-kitten':['Зефирка','Пушинка','Снежок'],rabbit:['Пушок','Ушастик','Бусинка'],sheep:['Облачко','Ватка','Кудряшка'],
  pony:['Ириска','Карамелька','Звёздочка'],horse:['Карамель','Заря','Янтарь'],unicorn:['Радуга','Жемчужинка','Аврора']
 };
 const suggestions=choices[t.id]||[p.title||'Друг','Лучик','Звёздочка'];
 const showNaming=()=>{
  const wrap=el('div','petStoryName petNamingV1');
  const label=el('label');label.textContent='Как назовём нового друга?';
  nameInput=el('input');nameInput.type='text';nameInput.placeholder=suggestions[0];nameInput.maxLength=24;nameInput.autocomplete='off';nameInput.id='petDiscoveryNewName';label.htmlFor=nameInput.id;label.append(nameInput);wrap.append(label);
  const buttons=el('div','petNamingChoices');
  const sync=()=>{for(const b of buttons.children)b.setAttribute('aria-pressed',String(nameInput.value===b.textContent));};
  for(const name of suggestions){const b=makeButton('',name,name);b.setAttribute('aria-pressed','false');b.onclick=()=>{nameInput.value=name;sync();};buttons.append(b);}
  nameInput.addEventListener('input',()=>{sync();if(text.textContent!==t.happy)text.textContent=t.happy;});
  wrap.append(buttons);caption.insertBefore(wrap,nav);
 };
 const current=()=>currentPanel==='petDiscovery'&&scene.isConnected;
 action.onclick=async()=>{
  if(!current()||busy)return;
  busy=true;action.disabled=true;
  try{
   const stored=await db('pets','get',t.id);if(!current())return;
   const priorName=readNames()[t.id];
   if(t.id==='cat'&&!catApproached){
    catApproached=true;progress.textContent='○ ● ○';img.src=meeting||artURL(sad);text.textContent='Котёнок несмело приблизился. Его лапки промокли, а ушки дрожали. Девочка протянула ладошку, чтобы согреть малыша.';action.textContent='Согреть и напоить';action.setAttribute('aria-label','Согреть и напоить');return;
   }
   if(!comforted){
    comforted=true;progress.textContent=t.id==='cat'?'○ ○ ●':'○ ●';img.src=t.id==='cat'?'./assets/pet-story-v2/cat-warm.webp':meeting||artURL(happy);pic.classList.add('isSafe');text.textContent=t.happy;
    if(!stored&&!priorName)showNaming();
    action.textContent='Взять с собой';action.setAttribute('aria-label','Взять с собой');return;
   }
   if(!stored){
    let proposed=null;
    if(!priorName){
     proposed=validName(nameInput?.value.trim()||suggestions[0]);
     if(!proposed){text.textContent='Имя: до 24 букв или цифр. Выбери имя или попробуй своё.';nameInput?.focus();return;}
    }
    let oldRaw,newRaw;
    if(proposed){
     oldRaw=localStorage.getItem(NAME_KEY);
     const names=readNames();names[t.id]=proposed;newRaw=JSON.stringify(names);
     localStorage.setItem(NAME_KEY,newRaw);
    }
    try{await db('pets','put',{...p,room:t.room,hunger:0,storyYoung:['cat','dog','rabbit','cloud-kitten'].includes(t.id)});}
    catch(err){if(newRaw&&localStorage.getItem(NAME_KEY)===newRaw){if(oldRaw===null)localStorage.removeItem(NAME_KEY);else localStorage.setItem(NAME_KEY,oldRaw);}throw err;}
   }
   localNames=readNames();queueNameRefresh();
   if(!petDiscoveryState.found.includes(t.id))petDiscoveryState.found.push(t.id);
   petDiscoveryState.ready=!next();petStorySave();completed=true;petLeaveRoom=t.room;storyPaceComplete('pet:'+t.id);closePanel();
   await refresh();
   const n=stage.querySelector('.pet[data-pet="'+t.id+'"]');
   const name=nameFor(t.id,suggestions[0]);
   if(n){if(document.documentElement.dataset.castleMobileDocument==='1')window.dispatchEvent(new CustomEvent('castle-pet-found',{detail:t.id}));castlePetCelebrate(p,n,'discover');storyNotice(next()?'Твой новый друг: '+name+'! ♡':'Все друзья нашли дом! ♡');}
   else storyNotice(name+' ждёт тебя в своей комнате!');
  }catch{if(current())text.textContent='Не удалось сохранить. Попробуем ещё раз?';}
  finally{busy=false;if(current())action.disabled=false;mount();}
 };
}
window.CastlePetDiscoveryNaming=Object.freeze({
 autoPending,wake:mount,
 openCurrent(id){const t=next();if(!t||t.id!==id||room.id!==t.room||!storyOpen(t.room)||!petDiscoveryState.ready||!safe()||busy||!storyPaceCan('pet:'+t.id))return false;return storyEventSignal('pet','pet:'+t.id,t,()=>reveal(t));}
});

function guide(){
 if(currentPanel!=='journey'||panel.querySelector('.petStoryGuide'))return;
 const t=next();if(!t)return;
 const box=el('div','petStoryGuide'),note=el('span'),go=makeButton('','Пойти','Пойти');
 if(!petDiscoveryState.ready){
  const found=pets.find(p=>p.id===last());note.textContent='♡ Позаботься о новом друге.';
  if(found&&storyOpen(found.room)&&room.id!==found.room){go.onclick=()=>{closePanel();travelRoom(rooms.find(r=>r.id===found.room));};box.append(note,go);}
  else if(found){go.textContent='Погладить';go.setAttribute('aria-label','Погладить нового друга');go.onclick=()=>{
   closePanel();const n=stage.querySelector('.pet[data-pet="'+found.id+'"]');
   window.CastleNeeds?.care(found.id,'hug');
   if(n){castlePetCelebrate(found,n,'discover');fromNode(n,'heart');}
  };box.append(note,go);}else box.append(note);
 }else{
  const title=rooms.find(r=>r.id===t.room)?.title||'замок';
  note.textContent='✧ '+(storyOpen(t.room)?'Следующая сказка: '+title+'.':'Продолжение сказки ещё впереди.');
  if(storyOpen(t.room)&&room.id!==t.room){go.onclick=()=>{closePanel();travelRoom(rooms.find(r=>r.id===t.room));};box.append(note,go);}else box.append(note);
 }
 panel.querySelector('.journeyHead')?.after(box);
}
const oldPaint=paint;
paint=function(...args){const result=oldPaint.apply(this,args);mount();return result;};
const oldBook=openStoryBook;
openStoryBook=function(...args){const result=oldBook.apply(this,args);guide();return result;};
const book=$('#storyBookButton');if(book)book.onclick=openStoryBook;
const oldCare=window.CastleNeeds?.care;
if(oldCare)window.CastleNeeds.care=function(id,kind,...args){
 const result=oldCare.call(this,id,kind,...args);storyPaceCare(id,kind);if(navigator.userActivation?.isActive===true)r12MemoryCare(id,kind);
 if(id==='cat'&&storyCatFound()&&['hug','food','wash','clean'].includes(kind)&&!visiting()){storyMilestoneMigrate();storyMilestone('catCare');}
 if(petDiscoveryState?.active&&!petDiscoveryState.ready&&id===last()&&!visiting()&&['hug','food','wash','clean','yard','sleep','play'].includes(kind)){
  petDiscoveryState.ready=true;petStorySave();mount();
  if(next()&&next().room!==room.id)storyNotice('Сказка продолжается! ✧');
 }
 return result;
};
seeded.then(()=>{if(stage.querySelector('.art'))mount()}).catch(()=>{});
})();

})();

})();
