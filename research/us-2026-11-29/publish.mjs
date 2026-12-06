import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import {createClient} from '@supabase/supabase-js';
import {additions} from './additions.mjs';
dotenv.config({path:'.env.local',quiet:true});
const s=createClient(process.env.VITE_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY);
const places=JSON.parse(await fs.readFile(new URL('places.json',import.meta.url)));
const now=new Date().toISOString();
const records=[];
for(const {image,query,...entry} of additions){
 const p=query?places.find(x=>x.query===query)?.result.places?.[0]:null;
 if(query&&p?.businessStatus!=='OPERATIONAL')throw Error('Unverified location '+query);
 const record={...entry,...(p?{place_id:p.id,address:p.formattedAddress,lat:p.location.latitude,lng:p.location.longitude}:{}),listing_status:'active',access_policy:'public',access_source_url:entry.website_url,access_checked_at:now,sauna_source_url:entry.website_url,sauna_checked_at:now,review_notes:'Official location page reviewed 2026-11-29. Map coordinates checked against Google Places. Photo selected from official website and visually reviewed.',updated_at:now};
 const {data:matches,error}=await s.from('saunas').select('id,name').or(`place_id.eq.${record.place_id},name.eq.${record.name}`);
 if(error)throw error;
 if(matches.length){console.log('EXISTS',record.name,matches[0].id);continue;}
 if(!process.argv.includes('--apply')){console.log('READY',record.name,record.address);continue;}
 const bytes=await fs.readFile(new URL(image,import.meta.url));
 const ext=image.split('.').pop();const path=`public/verified-20261129-${record.place_id}.${ext}`;
 const upload=await s.storage.from('sauna-photos').upload(path,bytes,{contentType:ext==='jpg'?'image/jpeg':`image/${ext}`,upsert:true});if(upload.error)throw upload.error;
 record.photos=[s.storage.from('sauna-photos').getPublicUrl(path).data.publicUrl];
 records.push(record);
}
if(records.length){const {data,error}=await s.from('saunas').insert(records).select('id,name,city_slug,photos,listing_status');if(error)throw error;await fs.writeFile(new URL('published.json',import.meta.url),JSON.stringify(data,null,2));console.log(JSON.stringify(data,null,2));}
