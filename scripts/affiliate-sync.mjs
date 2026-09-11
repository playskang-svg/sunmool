import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
const masterPath=process.env.AFFILIATE_MASTER || resolve(homedir(),'dev/A-factory/affiliate-links.json');
const master=JSON.parse(readFileSync(masterPath,'utf8'));
const config=JSON.parse(readFileSync('data/affiliate-placements.json','utf8'));
const keys=new Set(Object.values(config.placements).flat());
const entries={};
for(const key of keys){
 const row=master.links.find(x=>x.key===key);
 if(!row || row.status!=='active' || row.site!=='present.tipspedia.kr') throw new Error(`Unapproved registry key: ${key}`);
 if(!['coupang','brandconnect','linkprice'].includes(row.network)) throw new Error(`Unsupported network: ${key}`);
 const u=new URL(row.url);
 if(u.protocol!=='https:' || u.username || u.password || /example-/i.test(row.url)) throw new Error(`Invalid URL for ${key}`);
 if(!row.product?.name || !row.checkedAt) throw new Error(`Missing product evidence: ${key}`);
 entries[key]={key:row.key,network:row.network,label:row.label,url:row.url,checkedAt:row.checkedAt,product:{id:row.product.id,name:row.product.name,brand:row.product.brand,price:row.product.price,imageUrl:row.product.imageUrl,isRocket:row.product.isRocket,isFreeShipping:row.product.isFreeShipping}};
}
writeFileSync('src/data/affiliate/catalog.json',JSON.stringify({generatedAt:new Date().toISOString(),placements:config.placements,entries},null,2)+'\n');
console.log(`Exported ${Object.keys(entries).length} public affiliate entries for ${Object.keys(config.placements).length} placements; credential fields excluded.`);
