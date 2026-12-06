import fs from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const pages = [["sacred-rain","https://www.sacredrainhealing.com/"],["gangnam","https://gangnamspa.org/"],["bask","https://baskdetroit.com/"],["enso","https://ensofloat.com/"],["izba","https://izbaspa.com/"],["rytual","https://www.rytualrecovery.com/about-1"],["kura","https://www.thekuradoor.com/"]];
await fs.mkdir(new URL('images/',root),{recursive:true});
const manifest=[];
for (const [venue,url] of pages) {
 try {
 const res=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!res.ok)throw Error(`HTTP ${res.status}`);
 const html=await res.text();await fs.writeFile(new URL(`${venue}.html`,root),html);
 const candidates=[];
 for(const match of html.matchAll(/<(?:img|meta)\b[^>]*>/gi)){
 const tag=match[0]; if(tag.startsWith('<meta')&&!/og:image|twitter:image/.test(tag))continue;
 const src=tag.match(/(?:data-src|src|content)=["']([^"']+)["']/i)?.[1];
 if(!src||/data:|\.svg|logo|icon|pixel|avatar|badge/i.test(src))continue;
 try{const image=new URL(src.replaceAll('&amp;','&'),url).href;if(!candidates.includes(image))candidates.push(image);}catch{}
 }
 let count=0;
 for(const image of candidates.slice(0,20)){
 if(count>=3)break;
 try{const r=await fetch(image,{signal:AbortSignal.timeout(15000)});const type=r.headers.get('content-type')||'';if(!r.ok||!type.startsWith('image/'))continue;const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length<12000)continue;const ext=type.includes('png')?'png':type.includes('webp')?'webp':'jpg';const file=`images/${venue}-${++count}.${ext}`;await fs.writeFile(new URL(file,root),bytes);manifest.push({venue,page:url,image,file,bytes:bytes.length,status:'downloaded; requires visual review before publication'});}catch{}
 }
 console.log(venue,count,'images');
 }catch(e){console.log(venue,e.message);manifest.push({venue,page:url,error:e.message});}
}
await fs.writeFile(new URL('images.json',root),JSON.stringify(manifest,null,2));
