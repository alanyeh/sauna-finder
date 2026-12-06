import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import {createClient} from '@supabase/supabase-js';
dotenv.config({path:'.env.local',quiet:true});
const s=createClient(process.env.VITE_SUPABASE_URL,process.env.SUPABASE_SERVICE_KEY);
const {data,error}=await s.from('saunas').select('id,name,address,place_id,city_slug,listing_status,website_url').order('id');
if(error)throw error;
await fs.writeFile(new URL('existing.json',import.meta.url),JSON.stringify(data,null,2));
const results=[];
for(const query of ['Ebb and Ember Portland','Secret Sauna Portland','Embrace North Denver','Alls Well Sauna Waterspa Minneapolis','Bathhouse Berkeley Heights']){
const r=await fetch('https://places.googleapis.com/v1/places:searchText',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':process.env.GOOGLE_PLACES_API_KEY,'X-Goog-FieldMask':'places.id,places.displayName,places.formattedAddress,places.location,places.businessStatus,places.websiteUri'},body:JSON.stringify({textQuery:query,maxResultCount:2}),signal:AbortSignal.timeout(20000)});
const result=await r.json();results.push({query,result});console.log(JSON.stringify({query,result}));
}
await fs.writeFile(new URL('places.json',import.meta.url),JSON.stringify(results,null,2));
