import {readFile,writeFile} from 'node:fs/promises';
const path='src/lib/marketPreview.json';
const rows=JSON.parse(await readFile(path));
for(const row of rows){
 try {
  const html=await (await fetch(row.website_url,{signal:AbortSignal.timeout(15000)})).text();
  const tags=html.match(/<meta\b[^>]*>/gi)||[];
  const tag=tags.find(t=>/property=["']og:image["']/i.test(t));
  const src=tag?.match(/content=["']([^"']+)/i)?.[1]?.replaceAll('&amp;','&');
  if(src) {row.photos=[new URL(src,row.website_url).href];console.log(row.name,row.photos[0]);}
 }catch{console.log(row.name,'No verified website preview image');}
}
await writeFile(path,JSON.stringify(rows,null,2)+'\n');
