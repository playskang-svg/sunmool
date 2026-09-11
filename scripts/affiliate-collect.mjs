import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { homedir } from 'node:os';
import { pathToFileURL } from 'node:url';
const linkmgrRoot=process.env.LINKMGR_ROOT || resolve(homedir(),'dev/Agent/linkmgr');
const {searchCoupang}=await import(pathToFileURL(resolve(linkmgrRoot,'scripts/coupang-client.mjs')).href);
const queries=JSON.parse(readFileSync('data/affiliate-searches.json','utf8'));
const out={collectedAt:new Date().toISOString(),source:'Coupang Partners API via linkmgr',subId:'sunmool',queries:{}};
for(const [key,query] of Object.entries(queries)){
 try{
  const result=await searchCoupang(query,{limit:10,subId:'sunmool',bypassCache:true});
  out.queries[key]={query,products:result.products};
  console.log(`${key}: ${result.products.length} candidates saved; manual product matching required.`);
 }catch(error){
  const status=error.message.match(/\((\d{3})\)/)?.[1]||null;
  out.queries[key]={query,status:'failed',httpStatus:status};
  console.error(`${key}: search failed (HTTP ${status || 'unavailable'}).`);
  process.exitCode=1;
  if(['401','403','429'].includes(status)) {writeFileSync('data/affiliate-candidates.json',JSON.stringify(out,null,2)+'\n');break;}
 }
 writeFileSync('data/affiliate-candidates.json',JSON.stringify(out,null,2)+'\n');
 await new Promise(done=>setTimeout(done,6500));
}
console.log('Candidates saved only. Review products and update the central registry before affiliate:sync.');
