import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = path => readFile(new URL('../'+path, import.meta.url), 'utf8');
const expected = [
  '/#review', '/financial-records.html', '/#project-discovery', 'https://made-sick.org/join.html',
  '/#evidence', '/#product-journey', '/#legal-rights', '/#adaptive-work',
  '/#hardware-creator', '/#collective-production', '/#community-sustainability'
];
test('business page headers retain identical navigation and native grouped resources', async () => {
  const pages = await Promise.all(['public/index.html','public/financial-records.html'].map(read));
  const headers = pages.map(page => page.match(/<header class="business-header">([\s\S]*?)<\/header>/)[1]);
  const navs = headers.map(header => header.match(/<nav aria-label="Main navigation" class="business-nav">([\s\S]*?)<\/nav>/)[1]);
  assert.equal(navs[0],navs[1].replace(' aria-current="page"',''));
  for(const nav of navs) {
    const links = [...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(links,expected);
    const [primary, secondary] = nav.split('<details class="business-nav-more"><summary>Review resources</summary>');
    assert.equal([...primary.matchAll(/<a /g)].length,4);
    assert.equal([...secondary.matchAll(/<a /g)].length,7);
    assert.match(secondary,/<\/details>$/);
  }
  assert.match(navs[1],/href="\/financial-records.html" aria-current="page"/);
  for (const href of expected.filter(href=>href.startsWith('/#'))) assert.ok(pages[0].includes('id="'+href.slice(2)+'"'),href);
});
test('shared CSS has nav reflow and no page-local stylesheet', async () => {
  const css = await read('public/styles.css');
  for (const name of ['public/index.html','public/financial-records.html']) {
    const page = await read(name);
    assert.equal((page.match(/rel="stylesheet"/g)||[]).length,1);
    assert.match(page,/href="\/styles.css"/);
    assert.doesNotMatch(page,/<style\b|\sstyle=/i);
  }
  assert.match(css,/\.business-header>\.business-wrap\{min-height:5rem;display:grid;grid-template-columns:auto minmax\(0,1fr\)/);
  assert.match(css,/\.business-nav-more:not\(\[open\]\) \.business-nav-resources\{display:none\}/);
  assert.match(css,/\.business-nav-more>summary\{min-height:48px/);
  assert.match(css,/\.business-header nav a\{min-height:48px/);
  assert.match(css,/@media\(max-width:600px\).*\.business-nav\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css,/@media\(max-width:600px\).*\.business-nav-resources\{position:static/);
  assert.doesNotMatch(css,/\.business-nav\s*\{[^}]*display:none/);
});
test('the four business hero actions share responsive geometry and font metrics without changing behavior', async () => {
  const [html,css] = await Promise.all([read('public/index.html'),read('public/styles.css')]);
  const entry = html.match(/<div class="business-actions">(<a class="business-primary" href="#review">[\s\S]*?)<\/div>/)[1];
  assert.match(entry,/<a class="business-primary" href="#review">Review a sample result<\/a>/);
  assert.match(entry,/<a class="business-secondary" href="\/financial-records.html">Open the financial records<\/a>/);
  assert.match(entry,/<a class="business-secondary" href="https:\/\/made-sick.org\/join.html">Join through Made-Sick ↗<\/a>/);
  assert.match(entry,/<button class="business-secondary" id="open-pixie-radar" type="button" aria-controls="pixie-radar-overlay" aria-expanded="false">Open existing desktop demo<\/button>/);
  assert.match(css,/\.business-entry \.business-copy>\.business-actions\{display:grid;grid-template-columns:repeat\(auto-fit,minmax\(min\(100%,max\(14rem,calc\(50% - \.5rem\)\)\),1fr\)\);grid-auto-rows:1fr;/);
  assert.match(css,/\.business-entry \.business-copy>\.business-actions>:is\(a,button\)\{[^}]*font:inherit;font-weight:650;line-height:1.35;text-align:center;white-space:normal;overflow-wrap:anywhere/);
});
test('full-width adaptive and hardware reading sections use their allocated space without padded prose links', async () => {
  const [html,css]=await Promise.all([read('public/index.html'),read('public/styles.css')]);
  assert.match(css,/:is\(#adaptive-work,#hardware-creator\)\{padding-block:clamp\(1\.5rem,3vw,2\.5rem\)\}/);
  assert.match(css,/#adaptive-work>p,html\[data-holdings-surface="index"\] #hardware-creator \.discovery-card>p\{max-width:none;line-height:1\.7\}/);
  assert.match(css,/#hardware-creator \.discovery-prose a\{display:inline;min-height:0;padding:0;overflow-wrap:anywhere\}/);
  assert.match(html,/<p class="discovery-prose"><strong>Begin with reading:<\/strong> <a href="https:\/\/www\.ifixit\.com\/Info\/Device_Safety"/);
});
test('enlarged business content can wrap and its grid tracks stay within the available width',async()=>{
 const css=await read('public/styles.css');
 assert.match(css,/body\.business-onboarding\{[^}]*overflow-wrap:anywhere/);
 assert.match(css,/\.business-entry>\*\{min-width:0;overflow-wrap:anywhere\}/);
 assert.match(css,/@media\(max-width:960px\).*\.business-entry\{grid-template-columns:minmax\(0,1fr\)\}/);
 assert.match(css,/#review-command\{flex:1;min-width:min\(8rem,100%\)/);
 assert.match(css,/\.holdings-discovery a, \.pixie-discovery-link \{[^}]*max-width: 100%[^}]*overflow-wrap: anywhere/);
});
