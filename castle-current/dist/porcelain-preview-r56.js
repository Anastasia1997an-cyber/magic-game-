/* A read-only sample room. This module has no bridge to saves, inventory or checkout. */
(function(){
'use strict';
const base='assets/';
const looks=[
 ['porcelainMira','Фарфоровая принцесса','porcelain-mira-v538-idle.webp'],
 ['porcelainRoseDeluxe','Розовая жемчужина','porcelainrosedeluxe-idle.webp'],
 ['porcelainIce','Хрустальный иней','porcelainice-idle.webp'],
 ['porcelainGarden','Изумрудный сад','porcelaingarden-idle.webp'],
 ['porcelainMoon','Лунный вальс','porcelainmoon-idle.webp'],
 ['porcelainGold','Золотой рассвет','porcelaingold-idle.webp']
];
const rooms=[
 ['living','Гостиная','porcelain-room-living.webp',[['sofa',25,71,41],['table',41,77,18]]],
 ['wardrobe','Гардеробная','porcelain-room-wardrobe.webp',[]],
 ['home','Бальный зал','porcelain-room-home.webp',[]],
 ['bedroom','Спальня','porcelain-room-bedroom.webp',[['dreamBed',23,72,50]]],
 ['nursery','Детская','porcelain-room-nursery.webp',[]],
 ['bathroom','Ванная','porcelain-room-bathroom.webp',[['bath',24,73,43]]],
 ['kitchen','Кухня','porcelain-room-kitchen.webp',[['kitchenTable',24,76,20],['teapot',24,58,11]]],
 ['courtyard','Двор','porcelain-room-courtyard.webp',[]],
 ['pillows','Игровая','porcelain-room-pillows.webp',[['petbed',23,80,22]]],
 ['school','Школа','porcelain-room-school-r21.webp',[]],
 ['art','Арт-студия','porcelain-room-art-r21.webp',[]],
 ['sound','Звукостудия','porcelain-room-sound-r21.webp',[]]
];
const pets=[
 ['cat','Котёнок','porcelain-pet-cat-idle.webp',22],
 ['dog','Щенок','porcelain-pet-dog-idle.webp',23],
 ['rabbit','Кролик','porcelain-pet-rabbit-idle.webp',19],
 ['sheep','Овечка','porcelain-pet-sheep-idle.webp',23],
 ['pony','Пони','porcelain-pet-pony-idle.webp',31],
 ['horse','Лошадка','porcelain-pet-horse-idle.webp',34],
 ['unicorn','Единорог','porcelain-pet-unicorn-idle.webp',33],
 ['dragon','Дракончик','porcelain-pet-dragon-idle.webp',28]
];
function node(tag,cls='',text=''){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function picture(file,cls,alt=''){const n=node('img',cls);n.src=base+file;n.alt=alt;n.draggable=false;n.decoding='async';return n;}
function positioned(file,cls,x,foot,height,alt=''){const n=picture(file,cls,alt);n.style.left=x+'%';n.style.top=foot+'%';n.style.height=height+'%';return n;}
function captions(items,cls,label){const list=node('div','porcelainPreviewOptions '+cls);list.setAttribute('role','group');list.setAttribute('aria-label',label);return list}
function mount(panel,{initialId='porcelainMira',returnToGame,owned=false}={}){
 let selectedLook=looks.find(a=>a[0]===initialId)||looks[0],selectedRoom=rooms[0],selectedPet=pets[0];
 const box=node('section','porcelainPreviewR56');box.setAttribute('aria-label','Примерочная фарфорового набора');
 const label=node('p','porcelainPreviewLabel','Только примерка');
 const lead=node('p','porcelainPreviewLead','Наряд, комнаты, мебель и зверята входят в один набор. Посмотри, как они выглядят вместе.');
 const scene=node('div','porcelainPreviewScene');scene.setAttribute('role','img');
 const selected=node('p','porcelainPreviewSelected');selected.setAttribute('aria-live','polite');
 const headingLooks=node('h3','','Наряд принцессы'),lookList=captions(looks,'porcelainPreviewLooks','Наряды для примерки');
 const headingRooms=node('h3','','Комната'),roomList=captions(rooms,'porcelainPreviewRooms','Комнаты набора');
 const headingPets=node('h3','','Питомец'),petList=captions(pets,'porcelainPreviewPets','Питомцы набора');
 function render(){
  const [id,title,file,props]=selectedRoom;
  const roomArt=picture(file,'porcelainPreviewBackground');
  scene.replaceChildren(roomArt,...props.map(([name,x,foot,h])=>positioned('porcelain-prop-'+name+'.webp','porcelainPreviewFurniture',x,foot,h)));
  scene.append(positioned(selectedLook[2],'porcelainPreviewHero',id==='courtyard'?50:60,94,58));
  scene.append(positioned(selectedPet[2],'porcelainPreviewPet',81,93,selectedPet[3]));
  scene.setAttribute('aria-label',title+', '+selectedLook[1]+', '+selectedPet[1]+'. Образец набора, не игровая сцена.');
  selected.textContent=title+' · '+selectedLook[1]+' · '+selectedPet[1];
  for(const [list,choice] of [[lookList,selectedLook],[roomList,selectedRoom],[petList,selectedPet]])for(const button of list.children)button.setAttribute('aria-pressed',String(button.dataset.previewId===choice[0]));
 }
 function option(item,list,onChoose,showArt){
  const button=node('button','porcelainPreviewChoice');button.type='button';button.dataset.previewId=item[0];button.setAttribute('aria-label',item[1]);
  if(showArt)button.append(picture(item[2],'porcelainPreviewThumb'));
  button.append(node('span','',item[1]));
  button.addEventListener('click',()=>{onChoose(item);render()});list.append(button)
 }
 looks.forEach(x=>option(x,lookList,x=>selectedLook=x,true));
 rooms.forEach(x=>option(x,roomList,x=>selectedRoom=x,false));
 pets.forEach(x=>option(x,petList,x=>selectedPet=x,true));
 const parent=node('aside','porcelainPreviewParent');
 parent.append(node('strong','','Для родителей'),node('p','',owned?'Набор уже доступен в ранее открытой версии. Новая оплата не подключена.':'В будущем этот комплект можно будет приобрести только через родительский раздел. Оплата пока не подключена.'));
 parent.append(node('p','','Примерка не открывает набор для игры. Монеты не списываются, текущий наряд не меняется.'));
 const back=node('button','porcelainPreviewBack','Вернуться к игре');back.type='button';back.addEventListener('click',()=>returnToGame?.());
 box.append(label,lead,scene,selected,headingLooks,lookList,headingRooms,roomList,headingPets,petList,parent,back);
 panel.append(box);render();
}
window.CastlePorcelainPreviewR56=Object.freeze({mount});
})();
