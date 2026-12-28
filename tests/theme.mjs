import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chromium',headless:true});
const base=process.env.TEST_URL||'http://127.0.0.1:4173';
try {
 const context=await browser.newContext({viewport:{width:375,height:812},reducedMotion:'reduce'});
 const page=await context.newPage();
 await page.goto(base+'/');
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.getByRole('button',{name:'Přepnout na světlý režim'}).click();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 await page.reload();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 for(const path of ['/','/o-hre/','/stazeni/','/novinky/','/podpora/','/prava/','/soukromi/','/en/','/en/about/','/en/download/','/en/news/','/en/support/','/en/rights/','/en/privacy/']) {
   await page.goto(base+path);
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
   assert.equal(result.violations.length,0,JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
 }
 await page.getByRole('button',{name:'Switch to dark mode'}).click();
 await page.locator('[data-lang="cs"]').click();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 assert.equal(await page.evaluate(()=>localStorage.getItem('bd-theme')),'dark');
 console.log('PASS: dark default, accessible toggle, reload and cross-page theme persistence, both languages, 14 light-theme axe audits.');
} finally { await browser.close(); }
