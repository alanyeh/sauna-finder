"""Validate the research snapshot and generate a self-contained, searchable report."""
import collections
import html
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
data = json.loads((ROOT / 'locations.json').read_text())
records = data['records']
audit = json.loads((ROOT / 'excluded-and-unverified.json').read_text())['records']
assert len({r['id'] for r in records}) == len(records), 'Duplicate IDs'
assert len({(r['name'].casefold(), r['address'].casefold()) for r in records}) == len(records), 'Duplicate venues'
allowed_access = {'public', 'day_pass', 'treatment', 'members_only'}
allowed_sauna = {'dry_sauna', 'infrared_sauna', 'sauna_unspecified'}
for r in records:
    assert r['address'] and r['name']
    assert r['county'] == 'San Diego' and r['state'] == 'CA'
    assert r['access_policy'] in allowed_access
    assert allowed_sauna.intersection(r['amenities']), r['name']
    assert r['checked_at'] == data['research_date']
    assert r['membership_required'] == (r['access_policy'] == 'members_only')
    assert r['latitude'] is None and r['longitude'] is None
    for key in ['sauna_source_url', 'access_source_url']:
        assert urlparse(r[key]).scheme == 'https' and urlparse(r[key]).netloc, (r['name'], key)
    if r['geographic_scope'] == 'san_diego_city':
        assert r['municipality'] == 'San Diego'
assert not ({r['name'] for r in records} & {r['name'] for r in audit}), 'Included/excluded overlap'
summary = {
    'research_date': data['research_date'],
    'venue_records': len(records),
    'by_geographic_scope': dict(collections.Counter(r['geographic_scope'] for r in records)),
    'by_municipality': dict(collections.Counter(r['municipality'] or 'Boundary unverified' for r in records)),
    'by_access_policy': dict(collections.Counter(r['access_policy'] for r in records)),
    'without_required_membership': sum(not r['membership_required'] for r in records),
    'by_category': dict(collections.Counter(r['category'] for r in records)),
    'excluded_or_unverified_records': len(audit),
    'shared_facility_groups_requiring_resolution': ['belmont-park-plunge-fit'],
    'validation': 'PASS: parse, unique IDs, unique name/address pairs, source URLs, access enums, sauna evidence fields, geography consistency, dates, exclusion separation.',
    'limits': 'Checks validate data structure, not live sauna operation. Coordinates not researched. City boundaries not GIS-validated. One postal-address boundary remains explicitly unresolved.'
}
(ROOT / 'summary.json').write_text(json.dumps(summary, indent=2, ensure_ascii=False) + '\n')
e = html.escape
labels = {'public':'Book a session', 'day_pass':'Day / session pass', 'treatment':'Qualifying spa treatment', 'members_only':'Membership required'}
cards=[]
for r in records:
    sources = [('Sauna evidence',r['sauna_source_url']),('Access evidence',r['access_source_url'])] + [('Supporting source',u) for u in r['additional_source_urls']]
    links=' · '.join('<a target="_blank" rel="noopener" href="'+e(u)+'">'+e(label)+'</a>' for label,u in sources)
    tags=' · '.join(x.replace('_',' ') for x in r['amenities'])
    cards.append('<article data-city="'+e(r['geographic_scope'])+'" data-access="'+e(r['access_policy'])+'"><h2>'+e(r['name'])+'</h2><div class="tags">'+e(r['category'])+' · '+e(labels[r['access_policy']])+'</div><p>'+e(r['address'])+'</p><p class="muted">'+e(tags)+'</p><p>'+e(r['access_notes'])+'</p><p class="sources">'+links+'</p></article>')
audit_rows=''.join('<tr><td>'+e(r['name'])+'</td><td>'+e(r['disposition'].replace('_',' '))+'</td><td>'+e(r['reason'])+(' <a target="_blank" rel="noopener" href="'+e(r['source_urls'][0])+'">Source</a>' if r['source_urls'] else '')+'</td></tr>' for r in audit)
page='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>San Diego sauna dataset · November 3, 2026</title>
<style>body{font:16px/1.55 system-ui,sans-serif;color:#18352c;background:#f6f7f3;margin:0}main{max-width:1120px;margin:auto;padding:36px 24px}h1{font-size:38px;line-height:1.15;margin-bottom:12px}h2{font-size:20px;margin:0 0 8px}a{color:#155a54}header{max-width:900px}.muted{color:#53665f}.controls{position:sticky;top:0;background:#f6f7f3;padding:16px 0;display:flex;gap:10px;flex-wrap:wrap;border-bottom:1px solid #d2ddd5;z-index:1}input,select{padding:12px;border:1px solid #aabdb2;border-radius:6px;background:white;font:inherit}input{flex:1;min-width:220px}#cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:18px;margin:20px 0}article{background:white;padding:22px;border:1px solid #dce4dd;border-radius:10px}article p{margin:10px 0}.tags{font-size:13px;font-weight:650;color:#486252}.sources{font-size:14px}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;border-bottom:1px solid #ccd8ce;padding:12px;vertical-align:top}details{margin:28px 0}summary{font-size:22px;cursor:pointer}article[hidden]{display:none}.tablewrap{overflow:auto}@media print{.controls{position:static}article{break-inside:avoid}#cards{display:block}article{margin-bottom:12px}}</style>
<main><header><p class="muted">RESEARCH SNAPSHOT · NOVEMBER 3, 2026</p><h1>Public saunas in San Diego</h1><p>94 venue records across San Diego city and county. Includes bookable studios, bathhouses, public spa treatments and publicly joinable gyms. “Operating” means currently advertised by the operator online; no calls or on-site inspections were made.</p><p><a href="locations.json" download>Download dataset JSON</a> · <a href="excluded-and-unverified.json" download>Download exclusions and unresolved leads</a> · <a href="methodology.txt">Methodology and field definitions</a> · <a href="summary.json">Counts and validation</a></p><p class="muted">One city-boundary classification remains unresolved. Fit Mission Beach and The Plunge may share sauna rooms; these are separate access products, not necessarily separate physical saunas. Prices are snapshot notes and require reconfirmation.</p></header>
<div class="controls"><input id="q" aria-label="Search venues" placeholder="Search name, address, sauna type, or notes"><select id="geo" aria-label="Geography"><option value="">Entire county</option value="san_diego_city">San Diego city only</option value="san_diego_county_outside_city">Elsewhere in county</option value="county_city_boundary_unverified">Boundary unverified</option></select><select id="access" aria-label="Access"><option value="">All access types</option value="nonmember">No membership required</option value="public">Book a session</option value="day_pass">Day / session pass</option value="treatment">Spa treatment</option value="members_only">Membership required</option></select></div><p id="count" aria-live="polite"></p><section id="cards">'''+''.join(cards)+'''</section><details><summary>33 exclusions and unresolved candidates</summary><p>These are not included in the operating dataset. Unverified does not mean closed.</p><div class="tablewrap"><table><thead><tr><th>Venue / category</th><th>Disposition</th><th>Reason</th></tr></thead><tbody>'''+audit_rows+'''</tbody></table></div></details></main><script>
const cards=[...document.querySelectorAll('article')],q=document.getElementById('q'),geo=document.getElementById('geo'),access=document.getElementById('access');
function filter(){let n=0;const term=q.value.toLocaleLowerCase();for(const c of cards){const show=c.textContent.toLocaleLowerCase().includes(term)&&(!geo.value||geo.value===c.dataset.city)&&(!access.value||(access.value==='nonmember'?c.dataset.access!=='members_only':access.value===c.dataset.access));c.hidden=!show;if(show)n++;}document.getElementById('count').textContent=n+' of '+cards.length+' venue records';}for(const c of [q,geo,access])c.addEventListener('input',filter);filter();
</script></html>'''
(ROOT / 'report.html').write_text(page)
print(json.dumps(summary, indent=2))
