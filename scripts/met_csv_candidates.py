import csv,sys,json
sys.path.insert(0,'/Volumes/LaCie/sudan-museum-raw/scripts'); from openmuseum import country_match
from collections import Counter
csv.field_size_limit(10**8); ids=[];c=Counter();o=[]
for r in csv.DictReader(open('/Volumes/LaCie/egypt-museum-raw/met-open-access/openaccess-csv/MetObjects.csv',encoding='utf-8-sig')):
    pl=[r[k] for k in('City','State','County','Country','Region','Subregion','Locale','Locus','Excavation') if r.get(k)]
    m=country_match('sudan',place=pl,culture=[r['Culture'],r.get('Period',''),r.get('Dynasty','')],title=[r['Title']])
    if not m['keep']: continue
    c[m['tier'],r['Is Public Domain']]+=1
    if r['Is Public Domain']=='True': ids.append(int(r['Object ID']))
    if m['tier']!='place' or 'sudan' not in ' '.join(pl).lower(): o.append((m['tier'],r['Object ID'],r['Title'][:60],r['Culture'][:22],r.get('Period','')[:20],' / '.join(pl)[:45],m['terms'][:2],r['Is Public Domain'][0]))
json.dump({"note":"Found offline by the Sudan test in Egypt's CC0 copy of MetObjects.csv, 27 December 2026; public-domain objects only","objectIDs":ids},open('/Volumes/LaCie/sudan-museum-raw/met-open-access/csv-candidates-objectIDs.json','w'))
print(c,len(ids)); [print(x) for x in o]
