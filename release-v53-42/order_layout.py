from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'culture.html';s=p.read_text()
a=s.index('<div class="ckOrder"><span>')
b=s.index('\n</div></div>\n<section class="ckSaved"',a)
order=s[a:b];s=s[:a]+s[b:]
marker='<div class="ckCategories" aria-label="Разделы кухни">'
assert s.count(marker)==1
s=s.replace(marker,order+'\n'+marker)
marker='/* KITCHEN_CHILD_FLOW_V1 */'
assert s.count(marker)==1
s=s.replace(marker,'''/* KITCHEN_ORDER_FIRST_V1 */
.cultureKitchen .ckCustomerShelf{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;overflow:visible}
.cultureKitchen .ckCustomer{min-width:0;min-height:53px;padding:3px 1px}
.ckCustomer small{white-space:normal;text-align:center;line-height:1.1}
.cultureKitchen .ckOrder{margin:0 0 7px}
@media(max-width:600px){.cultureKitchen .ckCustomerShelf{grid-template-columns:repeat(4,minmax(0,1fr))}}
/* KITCHEN_CHILD_FLOW_V1 */''')
p.write_text(s)
for n in ('sw.js','index.html'):
 q=root/n;v=q.read_text();assert '53.41' in v;q.write_text(v.replace('53.41','53.42'))
