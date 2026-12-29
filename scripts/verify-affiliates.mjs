import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const folder=mkdtempSync(join(tmpdir(),'sunmool-affiliate-'));
try {
 const entry=join(folder,'verify.ts'), output=join(folder,'verify.cjs');
 writeFileSync(entry,`export { INITIAL_ARTICLES } from ${JSON.stringify(resolve('src/data/articles.ts'))};\nexport { DISCOUNT_DEALS } from ${JSON.stringify(resolve('src/data/discountDeals.ts'))};\nexport { priceIsFresh, resolveProduct } from ${JSON.stringify(resolve('src/data/affiliate/catalog.ts'))};\nexport { ProductAffiliateCard } from ${JSON.stringify(resolve('src/components/ProductAffiliateCard.tsx'))};\nexport { createElement } from ${JSON.stringify(resolve('node_modules/react/index.js'))};\nexport { renderToStaticMarkup } from ${JSON.stringify(resolve('node_modules/react-dom/server.node.js'))};`);
 execFileSync(resolve('node_modules/.bin/esbuild'),[entry,'--bundle','--platform=node','--format=cjs',`--outfile=${output}`],{stdio:'pipe'});
 const {INITIAL_ARTICLES,DISCOUNT_DEALS,priceIsFresh,resolveProduct,ProductAffiliateCard,createElement,renderToStaticMarkup}=createRequire(import.meta.url)(output);
 const catalog=JSON.parse(readFileSync('src/data/affiliate/catalog.json','utf8'));
 const apiEvidence=['data/affiliate-candidates.json','data/affiliate-candidates-followup.json'].flatMap(file =>
  Object.values(JSON.parse(readFileSync(file,'utf8')).queries).flatMap(query => query.products || [])
 );
 for(const entry of Object.values(catalog.entries)){
  if(entry.network !== 'coupang') continue;
  const evidence=apiEvidence.find(product => String(product.id) === String(entry.product.id) && product.price === entry.product.price && product.imageUrl === entry.product.imageUrl) || apiEvidence.find(product => String(product.id) === String(entry.product.id));
  assert(evidence,`Missing product evidence: ${entry.key}`);
  for(const field of ['price','imageUrl']) assert.equal(entry.product[field],evidence[field],`Product mismatch: ${entry.key}/${field}`);
  if(entry.url !== '/?affiliate=unavailable'){
   const url=new URL(entry.url);
   assert.equal(url.hostname,'link.coupang.com');
   assert(!entry.url.includes('AF5563346'),`Old affiliate ID: ${entry.key}`);
  }
 }
 const config=JSON.parse(readFileSync('data/affiliate-placements.json','utf8'));
 const products=INITIAL_ARTICLES.flatMap(a=>a.products),placements=[...products,...DISCOUNT_DEALS];
 assert.equal(placements.length,Object.keys(config.placements).length);
 for(const p of placements){
  assert(!config.pending[p.id],`Unreviewed placement: ${p.id}`);
  const expected=catalog.entries[config.placements[p.id][0]];
  assert.equal(p.name,expected.product.name);
  assert.equal(p.imageUrl,expected.product.imageUrl);
  assert.equal(p.price ?? p.discountPrice,expected.product.price);
  assert.equal(p.rating,0); assert.equal(p.reviewCount,0);
  for(const link of p.affiliateLinks){
   assert.equal(link.url,catalog.entries[link.key].url);
   if(link.url !== '/?affiliate=unavailable'){
    assert.equal(new URL(link.url).protocol,'https:');
    if(catalog.entries[link.key].network==='coupang') assert.equal(new URL(link.url).hostname,'link.coupang.com');
   }
   assert(!link.url.includes('example-'));
  }
 }
 for(const product of products){
  const html=renderToStaticMarkup(createElement(ProductAffiliateCard,{product}));
  assert(html.includes('noopener noreferrer sponsored'));
  assert(!html.includes('정품 인증 보증'));
  assert(!html.includes('개 리뷰'));
  assert(!html.includes('example-'));
 }
 const expiredHtml=renderToStaticMarkup(createElement(ProductAffiliateCard,{product:{...products[0],price:123456789,checkedAt:'2020-01-01T00:00:00Z'}}));
 assert(expiredHtml.includes('판매처에서 확인'));
 assert(!expiredHtml.includes('123,456,789'));
 assert.equal(resolveProduct({id:'unreviewed'}),null);
 assert.equal(priceIsFresh(new Date().toISOString()),true);
 assert.equal(priceIsFresh('2020-01-01T00:00:00Z'),false);
 for(const pending of Object.keys(config.pending)) assert(!placements.some(p=>p.id===pending));
 console.log(JSON.stringify({passed:true,linkedArticles:INITIAL_ARTICLES.filter(a=>a.products.length).length,articleProducts:products.length,dealProducts:DISCOUNT_DEALS.length,uniqueLinks:Object.keys(catalog.entries).length,pendingPlacements:Object.keys(config.pending).length}));
}finally{rmSync(folder,{recursive:true,force:true});}
