import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cityCurrency,formatPrice,formatPriceRange} from '../../src/lib/pricing.js';
import {findClosestCity} from '../../src/lib/cities.js';
import {publicationIssue} from '../../src/lib/saunaQuality.js';
const rows=JSON.parse(readFileSync(new URL('../../src/lib/marketPreview.json',import.meta.url)));
test('UK and North American prices use local currency without changing price filters',()=>{
 assert.equal(cityCurrency('london'),'GBP');
 assert.equal(formatPrice(35,'london'),'£35');
 assert.equal(formatPrice(59,'miami'),'$59');
 assert.equal(formatPrice(35,'toronto'),'CA$35');
 assert.equal(formatPrice(35,'london','USD'),'$35');
 assert.equal(formatPriceRange('$$','london'),'££');
 assert.equal(formatPriceRange('$$','miami'),'$$');
 for(const value of [null,undefined,'','not a price',-1])assert.equal(formatPrice(value,'london'),'');
 assert.equal(formatPrice(0,'london'),'£0');
});
test('new markets resolve geographically and every starter listing is source-backed',()=>{
 assert.equal(findClosestCity(51.51,-0.12),'london');
 assert.equal(findClosestCity(26.12,-80.14),'miami');
 assert.equal(new Set(rows.map(r=>r.place_id)).size,rows.length);
 for(const row of rows){
  assert.equal(publicationIssue(row),null,row.name);
  assert.equal(findClosestCity(row.lat,row.lng),row.city_slug,row.name);
  for(const price of row.pricing_options)assert.equal(price.currency,cityCurrency(row.city_slug));
 }
 assert.ok(rows.filter(r=>r.city_slug==='london').length>=21);
 assert.ok(rows.filter(r=>r.city_slug==='miami').length>=3);
});
