import fs from 'node:fs/promises';
import {config} from 'dotenv';
import {createClient} from '@supabase/supabase-js';
config({path:'.env.local',quiet:true});
const out='research/competitor-gap-2026-12-02';
const db=createClient(process.env.VITE_SUPABASE_URL,process.env.VITE_SUPABASE_ANON_KEY);
let own=[];for(let n=0;;n+=1000){const {data,error}=await db.from('saunas').select('*').order('id').range(n,n+999);if(error)throw error;own.push(...data);if(data.length<1000)break;}
await fs.writeFile(`${out}/own-live.json`,JSON.stringify(own,null,2));console.log('Own live records',own.length);
const cities=['New York','Brooklyn','Queens','San Francisco','Sausalito','Oakland','Berkeley','Chicago','Seattle','Los Angeles','San Diego','Minneapolis','Saint Paul','Portland','Denver','Park City','Salt Lake City','Austin','Houston','Detroit','Grand Marais','Durham','Greenville'];
let all=[];let log=[];
for(const city of cities){try{const r=await fetch('https://saunafinder.com/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'search_listings',arguments:{city,limit:50,...({Portland:{state:"OR"},Greenville:{state:"SC"},Durham:{state:"NC"}}[city]||{})}}}),signal:AbortSignal.timeout(30000)});const j=await r.json();const d=JSON.parse(j.result.content[0].text);all.push(...d.listings);log.push({city,count:d.count,returned:d.listings.length,capped:d.listings.length===50});console.log(city,d.listings.length);await fs.writeFile(`${out}/competitor.json`,JSON.stringify([...new Map(all.map(x=>[x.id,x])).values()],null,2));}catch(e){log.push({city,error:e.message});console.log(city,e.message);}await new Promise(r=>setTimeout(r,1100));}
await fs.writeFile(`${out}/coverage.json`,JSON.stringify(log,null,2));
