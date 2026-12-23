from pathlib import Path
import json,re,sys
DISHES={
'royal_goose':('Гусь с яблоками','Roast goose','meal'),
'royal_steak':('Стейк с трюфелями','Royal steak','meal'),
'royal_salmon':('Царский лосось','Royal salmon','meal'),
'royal_pumpkin':('Тыквенный крем-суп','Pumpkin cream soup','meal'),
'royal_berrycake':('Ягодный торт','Royal berry cake','sweet'),
'royal_croissant':('Медовые круассаны','Honey croissants','sweet'),
'royal_punch':('Ягодный пунш','Berry punch','meal'),
}
def patch(s):
 found=re.search(r'const CULTURE_PANTRY=Object\.freeze\((\{[^\n]*\})\);',s)
 assert found
 config=json.loads(found.group(1))
 for id,(ru,en,group) in DISHES.items():
  config['culture-'+id]={'id':id,'caption':ru,'label':ru,'en':en,'group':group,'shelf':'royal','recipient':'human','url':f'./assets/royal_{id.removeprefix("royal_")}_3.webp'}
 for id in ('sakha','russian','tatar','buryat','uzbek'):
  config['culture-'+id]['url']=f'./assets/{id}_3.webp'
 s=s[:found.start()]+ 'const CULTURE_PANTRY=Object.freeze('+json.dumps(config,ensure_ascii=False,separators=(',',':'))+');'+s[found.end():]
 anchor='["home","Домашние блюда"],["pet","Для питомцев"]'
 assert s.count(anchor)==1
 s=s.replace(anchor,'["home","Домашние блюда"],["royal","Королевские блюда"],["pet","Для питомцев"]',1)
 return s
if __name__=='__main__':
 root=Path(sys.argv[1]);p=root/'game.html';p.write_text(patch(p.read_text()))
