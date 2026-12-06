// Reviewed records only. Default dry run; --apply writes category fields only.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { config } from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { normalizeCategories } from '../src/lib/saunaQuality.js';
config({path:'.env.local',quiet:true});
const client=createClient(process.env.VITE_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY);
const decisions=JSON.parse(await readFile(new URL('./outdoor-category-decisions.json',import.meta.url)));
const apply=process.argv.includes('--apply');
const dir='reports/outdoor-categories-2026-12-06';
await mkdir(dir,{recursive:true});
const {data:rows,error}=await client.from('saunas').select('id,name,types,updated_at').in('id',decisions.map(d=>d[0]));
if(error)throw error;
if(rows.length!==decisions.length)throw new Error('Missing reviewed records');
const changes=decisions.map(([id,source,reason,remove])=>{
  const row=rows.find(r=>r.id===id);
  const after=['Outdoor Sauna',...normalizeCategories(row.types).filter(t=>!['Outdoor Sauna','Sauna Studio',remove,...(id===579?['Traditional Bathhouse']:[])].includes(t))];
  return {...row,before:row.types,after,source,reason};
}).filter(r=>JSON.stringify(r.before)!==JSON.stringify(r.after));
const journal={apply,checkedAt:new Date().toISOString(),changes,completed:[]};
const path=`${dir}/${apply?'applied':'proposed'}-${Date.now()}.json`;
await writeFile(path,JSON.stringify(journal,null,2));
for(const row of changes){
  if(apply){
    let query=client.from('saunas').update({types:row.after}).eq('id',row.id).eq('name',row.name).eq('types',`{${row.before.map(t=>JSON.stringify(t)).join(',')}}`);
    if(row.updated_at)query=query.eq('updated_at',row.updated_at);
    const {data,error}=await query.select('id,types');
    if(error||data.length!==1)throw new Error(`Conflict/error for ${row.id}: ${error?.message||'record changed'}`);
    journal.completed.push(row.id);
    await writeFile(path,JSON.stringify(journal,null,2));
  }
  console.log(`${row.id} ${row.name}: ${row.before.join(', ')} -> ${row.after.join(', ')}`);
}
console.log(JSON.stringify({apply,changes:changes.length,completed:journal.completed.length,journal:path}));
