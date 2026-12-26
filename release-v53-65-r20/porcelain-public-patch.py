"""Generate a separate private/public candidate. Does not edit its source checkout."""
from pathlib import Path
import sys, re
out=Path(sys.argv[1]);assert out.is_dir()
flag='false'
CSS="""<style id="porcelainAdultConfirmationR21">.porcelainAdultConfirm{display:grid;gap:12px;padding:12px;margin:12px 0;border:1px solid #d6b77c;border-radius:14px;background:#fff9ef;color:#694e72;text-align:left}.porcelainAdultConfirm label{display:flex;align-items:center;gap:8px;font:inherit}.porcelainAdultConfirm input[type=checkbox]{width:22px;height:22px;flex-shrink:0}.porcelainAdultConfirm input[type=text]{min-height:44px;width:100%;padding:8px 12px;border:1px solid #cdb3cf;border-radius:10px;font:inherit;color:#62425b}.porcelainAdultConfirm button[disabled]{opacity:.5;cursor:default}.porcelainAdultConfirm small{line-height:1.4}</style>"""
replace_trial="""  const activate=()=>{
   if(!window.CastlePorcelainTestBuild)return;
   if(!porcelainBundleAccess())putJSON('porcelainBundlePreview.v2','preview');
   const group=document.querySelector(".castleThemeSelect");chooseCastleTheme("porcelain",group);closePanel();
   if(room?.id==='wardrobe'&&dressingRoom) dressingTab(dressingRoom.tabIndex);
  };
  box.append(title,body,other,note);
  if(!window.CastlePorcelainTestBuild){
   note.textContent="Коллекция пока недоступна: оплата и подтверждение покупки ещё не подключены. Обычная игра остаётся бесплатной.";
  }else if(available){
   note.textContent="Весь набор уже доступен в локальной пробе. Это не покупка и не платёж.";
   const trial=makeButton("porcelainPackTry","","",activate);trial.textContent="Вернуться в фарфоровый замок";box.append(trial);
  }else{
   note.textContent="Только для родителя. Настоящая оплата не подключена.";
   const open=makeButton("porcelainPackAdultOpen","","",()=>{
    if(box.querySelector('.porcelainAdultConfirm'))return;
    open.hidden=true;
    const form=el('section','porcelainAdultConfirm'),head=el('strong'),check=el('input'),label=el('label'),q=el('label'),answer=el('input'),why=el('small'),trial=makeButton("porcelainPackTry","","",()=>{
     if(!window.CastlePorcelainTestBuild||!check.checked||answer.value.trim()!=='25')return;
     activate();
    });
    head.textContent='Подтверждение родителя';check.type='checkbox';check.id='porcelainAdultConsent';
    label.htmlFor=check.id;label.append(check,document.createTextNode('Я совершеннолетний и разрешаю локальную пробу.'));
    q.htmlFor='porcelainAdultAnswer';q.textContent='Введите ответ: 17 + 8 =';
    answer.type='text';answer.inputMode='numeric';answer.autocomplete='off';answer.id=q.htmlFor;
    why.textContent='Это предупреждение для взрослого, а не проверка возраста. Деньги и монеты не списываются.';
    trial.textContent='Подтвердить локальную пробу всего набора';trial.disabled=true;
    const update=()=>{trial.disabled=!check.checked||answer.value.trim()!=='25'};
    check.onchange=update;answer.oninput=update;form.append(head,label,q,answer,why,trial);box.append(form);
   });
   open.textContent='Для родителей';box.append(open);
  }
  panel.append(box);"""
original_start=' const trial=makeButton("porcelainPackTry","", "",()=>{'
original_end=' box.append(title,body,other,note,trial);panel.append(box);'
for page in out.glob('*.html'):
 s=page.read_text()
 if 'porcelainBundlePreview' not in s:continue
 head=f'<script id="castlePorcelainBuildFlagR21">Object.defineProperty(window,"CastlePorcelainTestBuild",{{value:{flag},writable:false,configurable:false}});</script>'
 if page.name in ('game.html','game-mobile.html'):head+=CSS
 s,n=re.subn(r'(<head(?:\s[^>]*)?>)',lambda m:m.group(0)+head,s,count=1,flags=re.I)
 assert n==1,page
 s=s.replace('function porcelain(){return read("cloud-castle.v1.porcelainBundlePreview.v2")','function porcelain(){return window.CastlePorcelainTestBuild===true&&read("cloud-castle.v1.porcelainBundlePreview.v2")')
 if page.name in ('game.html','game-mobile.html'):
  s,n=re.subn(r'function porcelainBundleAccess\(\)\{',lambda m:m.group(0)+'\n if(window.CastlePorcelainTestBuild!==true)return false;',s,count=1);assert n==1
  s,n=re.subn(r'function setPorcelainModeFor\(id\)\{',lambda m:m.group(0)+'if(window.CastlePorcelainTestBuild!==true)return false;',s,count=1);assert n==1
  i=s.index(original_start,s.index('function porcelainCollectionInfo'));j=s.index(original_end,i)+len(original_end)
  s=s[:i]+replace_trial+s[j:]
  # Refresh Ella only on an actual pack switch; preserve ongoing pose and retry mechanics.
  needle="if(!img||!url)return;\n if(img.complete&&img.naturalWidth)ellaPrimeOtherLook(asset);"
  repl="""if(!img||!url)return;
 const pack=ellaPorcelainMode()?'porcelain':'ordinary',prior=img.dataset.ellaPackTheme;
 img.dataset.ellaPackTheme=pack;
 if(prior&&prior!==pack){img.ellaImageTicket=(img.ellaImageTicket||0)+1;img.ellaPendingURL='';img.ellaFailedURL='';img.ellaRetryAt=0;img.reactionKey='';ellaSwapImage(img,url,asset);return;}
 if(img.complete&&img.naturalWidth)ellaPrimeOtherLook(asset);"""
  assert s.count(needle)==1,page;s=s.replace(needle,repl)
 page.write_text(s)
print('Prepared public entitlement gate',out)
