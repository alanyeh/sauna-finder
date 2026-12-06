import {config} from 'dotenv';
import {readFile,writeFile} from 'node:fs/promises';
import {fetchPlacesJSON} from '../../scripts/lib/places.js';
config({path:'.env.local',quiet:true});
const venues=JSON.parse(await readFile(new URL('./andsoul-candidates.json',import.meta.url)));
const results=[];
for(const venue of venues){
 const data=await fetchPlacesJSON('https://places.googleapis.com/v1/places:searchText',{
  method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':process.env.GOOGLE_PLACES_API_KEY,'X-Goog-FieldMask':'places.id,places.displayName,places.formattedAddress,places.location,places.websiteUri,places.businessStatus,places.rating,places.userRatingCount'},
  body:JSON.stringify({textQuery:venue.query,pageSize:3})});
 results.push({venue,matches:data.places||[]});
 await writeFile(new URL('./andsoul-matches.json',import.meta.url),JSON.stringify(results,null,2));
 console.log(JSON.stringify({name:venue.name,matches:data.places}));
}
