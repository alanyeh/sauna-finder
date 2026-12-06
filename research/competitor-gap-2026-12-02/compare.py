import json,re,difflib,pathlib
p=pathlib.Path(__file__).parent
a=json.loads((p/'own-live.json').read_text());b=json.loads((p/'competitor.json').read_text())
def norm(s):return re.sub(r'[^a-z0-9]','',s.lower().replace('&','and'))
out=[]
for x in b:
 n=norm(x['name']);matches=[]
 for y in a:
  m=norm(y['name']);score=difflib.SequenceMatcher(None,n,m).ratio()
  addr=norm(x.get('address') or '');ad=norm(y.get('address') or '')
  if addr and ad and addr[:18]==ad[:18]:score=max(score,.96)
  if n==m:score=1
  matches.append((score,y))
 score,y=max(matches,key=lambda z:z[0]);x={**x,'match_score':round(score,3),'closest_own':y['name'],'closest_id':y['id']};out.append(x)
(p/'comparison.json').write_text(json.dumps(out,indent=2))
for x in out:
 if x['match_score']<.82 and not re.search(r'fitness|ymca|hotel|marriott|hyatt|hilton|equinox|athletic|crunch|la fitness|24 hour|planet fitness|gold.s gym|lifetime|life time|residence inn|hampton|doubletree|best western|courtyard|sheraton|homewood',x['name'],re.I):print(x['id'],x['city'],x['name'],'|',x.get('category'),'| closest:',x['closest_own'],x['match_score'])
