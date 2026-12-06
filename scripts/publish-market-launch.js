// Run without flags to review. --apply publishes only the reviewed new listings.
import {config} from 'dotenv';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createClient} from '@supabase/supabase-js';
import {publicationIssue,normalizeCategories} from '../src/lib/saunaQuality.js';
config({path:'.env.local',quiet:true});
const rows=JSON.parse(await readFile(new URL('../src/lib/marketPreview.json',import.meta.url)));
const apply=process.argv.includes('--apply');
for(const row of rows){const issue=publicationIssue(row);if(issue)throw new Error(`${row.name}: ${issue}`);}
if(!apply){console.log(JSON.stringify(rows.map(({name,city_slug,access_policy,pricing_options,sauna_source_url})=>({name,city_slug,access_policy,pricing_options,sauna_source_url})),null,2));process.exit(0);}
const client=createClient(process.env.VITE_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY);
const journal={startedAt:new Date().toISOString(),inserted:[],skipped:[]};
await mkdir('reports/market-launch',{recursive:true});
const path=`reports/market-launch/published-${Date.now()}.json`;
for(const {id,...row} of rows){
 const {data:existing,error:readError}=await client.from('saunas').select('id,name,city_slug').eq('place_id',row.place_id);
 if(readError)throw readError;
 if(existing.length){journal.skipped.push(existing);continue;}
 const {data,error}=await client.from('saunas').insert({...row,types:normalizeCategories(row.types)}).select('id,name,city_slug');
 if(error)throw error;
 journal.inserted.push(...data);
 await writeFile(path,JSON.stringify(journal,null,2));
}
await writeFile(path,JSON.stringify(journal,null,2));
console.log(JSON.stringify(journal,null,2));
