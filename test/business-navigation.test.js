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
