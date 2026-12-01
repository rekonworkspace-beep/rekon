"""One off helper: rebuilds content/keyword-map.json from the Keyword Plan workbook.
Run: python3 -I scripts/build-keyword-map.py
Competitor terms are deliberately skipped (paid ads only)."""
import json, re, openpyxl
wb = openpyxl.load_workbook('brief/Rekon_Workspace_Keyword_Plan.xlsx', data_only=True)
ws = wb['Target Keywords']
rows = list(ws.iter_rows(values_only=True))
hdr = rows[0]
ix = {h: i for i, h in enumerate(hdr)}
LOC = [('jayanagar','jayanagar'),('koramangala','koramangala'),('kormangala','koramangala'),('electronic city','electronic-city'),
       ('btm','btm'),('bellandur','bellandur'),('marathahalli','marathahalli'),('sarjapur','sarjapur'),('jp nagar','jp-nagar'),('iti layout','koramangala')]
out = []
for r in rows[1:]:
    kw = r[ix['Keyword']]
    if not kw: continue
    cat, pri = r[ix['Category']], r[ix['Priority']]
    if cat == 'Competitor': continue
    use = r[ix['Recommended use']] or ''
    vol = r[ix['Monthly searches (tools)']] if r[ix['Monthly searches (tools)']] is not None else r[ix['GBP search frequency']]
    k = kw.lower()
    if cat == 'Branded':
        page = 'home'
    elif use.startswith('Locality'):
        loc = next((s for t, s in LOC if t in k), 'other')
        page = 'phase2:' + loc
    elif use.startswith('GBP'):
        page = 'gbp'
    elif use.startswith('SEO comparison'):
        page = 'blog:choose-managed-office-space-50-200-seats'
    elif use.startswith('Pricing') or re.search(r'\b(price|prices|cost)\b', k):
        page = 'pricing'
    elif use.startswith('HSR'):
        page = 'office-space-hsr-layout'
    else:
        page = 'home'
    out.append({'keyword': kw, 'category': cat, 'priority': pri, 'volume': vol, 'page': page})
json.dump({'generatedFrom': 'Rekon_Workspace_Keyword_Plan.xlsx, Target Keywords sheet', 'keywords': out},
          open('content/keyword-map.json', 'w'), indent=1, ensure_ascii=False)
from collections import Counter
print(len(out), Counter(o['page'].split(':')[0] for o in out))
