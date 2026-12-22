import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {simulate,budget,centers,accountNames} from '../public/financial-model.js';
const expected = {Low:{gross:367500,equity:169092,contributor:0},Base:{gross:735000,equity:0,contributor:28845},High:{gross:1102500,equity:0,contributor:91504}};
for(const [scenario,e] of Object.entries(expected)) test('financial water­fall reconciles '+scenario,()=>{
  const r=simulate(scenario);
  assert.equal(r.yearBudget,510000);assert.equal(r.yearGross,e.gross);assert.equal(r.peakBufferGap,60000);
  assert.equal(r.endingDebt,0);assert.equal(r.endingEquity,e.equity);assert.equal(r.distributions.contributor,e.contributor);
  assert.equal(r.trialBalance,0);assert.equal(r.accountEquation,0);assert.equal(r.cashFlowCheck,0);assert.equal(r.balances.processor,0);
  assert.equal(r.balances.grantCash,0);assert.equal(r.balances.grantAdvance,0);assert.equal(r.collectionClear,true);
  const refs=new Map();
  for(const j of r.journal){assert.match(j.reference,/^SIM-\d+$/);assert.ok(Object.hasOwn(accountNames,j.account));assert.ok(j.debit>=0&&j.credit>=0&&Number.isSafeInteger(j.debit)&&Number.isSafeInteger(j.credit));assert.ok(centers.some(([id])=>id===j.project));refs.set(j.reference,(refs.get(j.reference)||0)+j.debit-j.credit);}
  for(const v of refs.values())assert.equal(v,0);
  assert.equal(Object.values(r.totals).reduce((a,x)=>a+x.budget,0),r.yearBudget);
  assert.equal(Object.values(r.totals).reduce((a,x)=>a+x.revenue,0),r.yearGross);
  assert.equal(Object.values(r.totals).reduce((a,x)=>a+x.grantApplied,0),100000);
  assert.equal(new Set(budget.map(x=>x[0])).size,budget.length);
  for(const m of r.months){
    assert.equal(m.residual,m.investor+m.contributor+m.community+m.studio);
    assert.ok(m.restricted>=0&&m.debt>=0&&m.equity>=0);
    if(m.debt||m.equity)assert.equal(m.residual,0);
  }
});
test('invalid scenario rejected, only fixture, no real records or persistent storage', async()=>{
  assert.throws(()=>simulate('unknown'),RangeError);
  const html=await readFile(new URL('../public/financial-records.html',import.meta.url),'utf8');
  const index=await readFile(new URL('../public/index.html',import.meta.url),'utf8');
  const xml=await readFile(new URL('../public/sitemap.xml',import.meta.url),'utf8');
  const ui=await readFile(new URL('../public/financial-ui.js',import.meta.url),'utf8');
  assert.match(html,/Illustrative teaching ledger only/);assert.match(html,/Unknown is not zero/);
  assert.match(html,/href="\/styles.css"/);assert.doesNotMatch(html,/<style\b|\sstyle=/i);assert.match(html,/hero-artwork.jpeg/);
  assert.match(html,/id="scenario-summary"[^>]+role="status"/);assert.match(html,/id="decision-result"[^>]+role="status"/);
  assert.match(index,/href="\/financial-records.html"/);assert.match(xml,/holdings\.loptrlab\.com\/financial-records\.html/);
  assert.doesNotMatch(ui,/\b(fetch|localStorage|sessionStorage|XMLHttpRequest)\b/);
  assert.match(ui,/FICTIONAL ONLY — NOT ACTUAL RECORDS/);
});

test('historical expenditure and opportunity evidence are visibly distinct from simulated journal',async()=>{
  const html=await readFile(new URL('../public/financial-records.html',import.meta.url),'utf8');
  const historical=html.match(/<section id="reported-expenses"[^>]*>[\s\S]*?<\/section>/)[0];
  const routes=html.match(/<section id="earned-income"[^>]*>[\s\S]*?<\/section>/)[0];
  for (const value of ['$867.31','$633','$234.31','$215.33','£630.55','$60','$449.64']) assert.ok(historical.includes(value),value);
  assert.equal(86731-63300+21533,44964);
  assert.match(historical,/Keep them out of the fictional journal/);
  assert.match(historical,/https:\/\/ibloud.github.io\/provenance\//);
  assert.match(routes,/not a verified receipt/);
  assert.match(routes,/No patient record/);
  assert.equal(simulate('Base').yearBudget,510000);
});
