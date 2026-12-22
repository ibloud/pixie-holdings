// Public educational fixture. All numbers are synthetic cents, never provider/bank records.
// Mirrors the December 22 planning workbook's assumptions without linking private materials.
export const scenarios = Object.freeze({ Low: 50, Base: 100, High: 150 });
export const centers = Object.freeze([
  ['STORY','Story development','The Exit Is Still Free, Adventure Atlas, A Night in Derry, The Forensics Trail, Story Lab, Death’s Daughter / Rebirth','https://ibloud.github.io/ibloud-ivxx-story-lab/','Original writing; verify adaptation permissions'],
  ['CARE','Care and community discovery','Yellow Door / Inpatient Corridors; Made-Sick; Wellness Framework','https://github.com/ibloud/inpatient-corridors-review','Resource navigation, not medical delivery; no patient records'],
  ['PLAY','Game and card prototyping','DUET; Veiled Dominion; The Way Back; Violet’s Revenge; Return to the Void / Paragon; MegaGrant; Deck Workshop; Ren’s Rhapsody / First Movement','https://loptrlab.com/mayhem/','Playtest scope, game rights, paid access testing'],
  ['PIF','Play It Forward','Road to Wembley, music discovery, licensed game cue, tour-companion prototype','https://github.com/Loptr-Lab/pay-it-forward','Only contracted project receipts; no artist endorsement'],
  ['STUDIO','Production and localization','AI filmmaking studio; production / screen and sound roles','https://ibloud.github.io/ecosystem/projects/ai-filmmaking-studio/','Paid milestone contracts, scene continuity, language reviewer'],
  ['RIGHTS','50 Ways / rights and financial education','50 Ways series pitch and learning resources; Legal & Rights','https://50ways.loptrlab.com/','Licensing, provenance, contributor economics; not legal clearance'],
  ['TRAIN','Learning and accessibility','Training and its resources, Tarantula, Johnson, Tarantula exercise','https://loptrlab.com/training/','Paid specialist work vs optional practice'],
  ['CREATOR','Creative technology','PIXIE Companion, Creator OS, Codex, Device Stewardship, ATmosphere / Interoperability','https://github.com/ibloud/pixie-creator-os','No automatic permission, payments or private data exchange'],
  ['RESEARCH','Public evidence','AI development, Creative evolution, Narrative research, Live-work-play','https://ibloud.github.io/ecosystem/' ,'Research cost and reproducible evidence'],
  ['MORTIS','Products and physical commerce','Daddy’s Little Mortis / Jupiter deck and shop','https://www.daddyslittlemortis.com/','Separate physical fulfillment, returns and artist/product rights'],
  ['HOLD','Shared stewardship','Holdings, portfolio governance and infrastructure','https://github.com/ibloud/pixie-holdings','Allocate shared costs once; legal payee is unresolved']
]);
export const budget = Object.freeze([
  ['B01','STORY','Original writer — scene',1,60000,true],
  ['B02','TRAIN','Native-language reviewer',1,30000,true],
  ['B03','STUDIO','Director / mentor',2,60000,true],
  ['B04','STUDIO','Paid understudy',2,40000,true],
  ['B05','PIF','Music rights allowance',2,50000,false],
  ['B06','STUDIO','Sound / edit',3,40000,false],
  ['B07','TRAIN','Paid accessibility playtest',3,30000,true],
  ['B08','PLAY','Game implementation',2,80000,true],
  ['B09','MORTIS','Art / reference assets',2,30000,false],
  ['B10','HOLD','Legal / accounting review',1,50000,false],
  ['B11','HOLD','Contingency allowance (assumed used only in fixture)',3,40000,false]
]);
// Integer cents, normal debit balances independent of displayed accounting sign.
const accountKinds = {
  cash:'asset',grantCash:'asset',reserves:'asset',communityCash:'asset',processor:'asset',
  grantAdvance:'liability',loan:'liability',capital:'equity',investorDraw:'equity',
  gameRevenue:'revenue',musicRevenue:'revenue',syncRevenue:'revenue',merchRevenue:'revenue',
  sponsorRevenue:'revenue',grantSupport:'revenue',
  production:'expense',fees:'expense',fulfillment:'expense',backend:'expense'
};
export const accountNames = Object.freeze({
  cash:'Unrestricted cash',grantCash:'Restricted grant cash',reserves:'Internal reserve cash',
  communityCash:'Community-designated cash',processor:'Payment processor clearing',
  grantAdvance:'Conditional grant advance',loan:'Senior principal payable',capital:'Contributed / recoupable capital',
  investorDraw:'Investor distributions (contra equity)',gameRevenue:'Optional game/support receipts',
  musicRevenue:'Direct-to-fan contracted receipts',syncRevenue:'Sync/license receipts',merchRevenue:'Merch receipts',
  sponsorRevenue:'Commercial sponsorship receipts',grantSupport:'Grant support recognized (fixture)',
  production:'Production costs (assumed incurred)',fees:'Collection and platform fees',
  fulfillment:'Merch fulfillment',backend:'Contributor backend compensation'
});
const pct = (n,p) => Math.floor((n*p + 50)/100); // positive values, nearest cent
const bp = (n,p) => Math.floor((n*p + 5000)/10000);
const sum = xs => xs.reduce((x,y)=>x+y,0);
export function simulate(scenario='Base') {
  if (!Object.hasOwn(scenarios,scenario)) throw new RangeError('Choose Low, Base or High');
  const multiplier = scenarios[scenario], journal=[], months=[], balances=Object.fromEntries(Object.keys(accountKinds).map(k=>[k,0]));
  let serial=0, planCash=0, restricted=0, debt=0, equity=0;
  const totals = Object.fromEntries(centers.map(([id])=>[id,{budget:0,grantApplied:0,revenue:0,fees:0,fulfillment:0}]));
  function post(month,project,description,entries) {
    if (entries.some(([k,d,c])=>!Object.hasOwn(balances,k)||!Number.isSafeInteger(d)||!Number.isSafeInteger(c)||d<0||c<0||(d&&c))) throw Error('Invalid journal line');
    if (sum(entries.map(x=>x[1]))!==sum(entries.map(x=>x[2]))) throw Error('Unbalanced posting');
    const reference = 'SIM-'+String(++serial).padStart(3,'0');
    for(const [account,debit,credit] of entries) if(debit||credit){
      journal.push({reference,month,project,description,account,debit,credit});
      balances[account]+=debit-credit;
    }
  }
  const pair=(month,project,description,d,c,amount)=>{if(amount)post(month,project,description,[[d,amount,0],[c,0,amount]])};
  for(let m=1;m<=12;m++){
    const grant=m===1?100000:0, loan=m===2?50000:0, cap=m===1?300000:m===2?100000:0;
    restricted+=grant;debt+=loan;equity+=cap;planCash+=loan+cap;
    pair(m,'HOLD','Illustrative conditional grant received','grantCash','grantAdvance',grant);
    pair(m,'HOLD','Illustrative senior draw','cash','loan',loan);
    pair(m,'HOLD','Illustrative recoupable equity draw','cash','capital',cap);
    let cost=0, applied=0;
    for(const [id,project,task,month,amount,eligible] of budget.filter(b=>b[3]===m)){
      const use=eligible?Math.min(restricted,amount):0;
      totals[project].budget+=amount;totals[project].grantApplied+=use;restricted-=use;applied+=use;cost+=amount;planCash-=amount-use;
      post(m,project,id+' '+task,[['production',amount,0],['grantCash',0,use],['cash',0,amount-use]]);
      pair(m,project,'Grant advance released for eligible fixture cost','grantAdvance','grantSupport',use);
    }
    const streams=[
      ['PLAY','gameRevenue',m>=4?20000:0,800],['PIF','musicRevenue',m>=4?15000:0,500],
      ['RIGHTS','syncRevenue',m===5?180000:m===9?100000:0,500],['MORTIS','merchRevenue',m>=4?10000:0,400],
      ['HOLD','sponsorRevenue',m===6?50000:0,0]
    ];
    let gross=0,fees=0;
    for(const [project,account,seed,rate] of streams){
      const amount=pct(seed,multiplier), fee=bp(amount,rate);
      totals[project].revenue+=amount;totals[project].fees+=fee;gross+=amount;fees+=fee;
      pair(m,project,'Illustrative gross receivable from own contracted stream','processor',account,amount);
      if(amount)post(m,project,'Illustrative gross-to-net settlement (same month)',[['cash',amount-fee,0],['fees',fee,0],['processor',0,amount]]);
    }
    const fulfillment=m>=4?4000:0;totals.MORTIS.fulfillment+=fulfillment;
    pair(m,'MORTIS','Illustrative fulfillment, not in production budget','fulfillment','cash',fulfillment);
    const net=Math.max(0,gross-fees-fulfillment), deficit=Math.max(0,fees+fulfillment-gross);
    const reserve=pct(net,10);let remaining=net-reserve;
    pair(m,'HOLD','Internal reserve allocation, not a tax expense','reserves','cash',reserve);
    const seniorPaid=Math.min(debt,remaining);debt-=seniorPaid;remaining-=seniorPaid;pair(m,'HOLD','Senior principal recoupment, not an expense','loan','cash',seniorPaid);
    // Budget labor is assumed paid; no separate fictitious deferred obligation is charged twice.
    const equityPaid=Math.min(equity,remaining);equity-=equityPaid;remaining-=equityPaid;pair(m,'HOLD','Return of recoupable capital, not expense','capital','cash',equityPaid);
    const residual=remaining, investor=Math.min(residual,pct(residual,25));
    const contributor=Math.min(residual-investor,pct(residual,20));
    const community=Math.min(residual-investor-contributor,pct(residual,10));
    const studio=residual-investor-contributor-community;
    pair(m,'HOLD','Illustrative investor backend distribution','investorDraw','cash',investor);
    pair(m,'HOLD','Illustrative contributor backend compensation','backend','cash',contributor);
    pair(m,'HOLD','Illustrative community designation, not spending','communityCash','cash',community);
    months.push({month:m,grant,loan,cap,cost,applied,restricted,planCash,bufferGap:Math.max(0,100000-planCash),gross,fees,fulfillment,net,deficit,reserve,seniorPaid,equityPaid,residual,investor,contributor,community,studio,debt,equity});
  }
  const display = (kind)=>sum(Object.entries(balances).filter(([k])=>accountKinds[k]===kind).map(([k,v])=>kind==='asset'||kind==='expense'?v:-v));
  const revenue=display('revenue'),expense=display('expense'),surplus=revenue-expense,
    assets=display('asset'),liabilities=display('liability'),capitalNet=display('equity'),equityTotal=capitalNet+surplus;
  const motion={financing:sum(months.map(x=>x.loan+x.cap+x.grant-x.seniorPaid-x.equityPaid-x.investor)),operating:sum(months.map(x=>x.gross-x.fees-x.fulfillment-x.cost-x.contributor))};
  return {scenario,months,journal,balances,totals,revenue,expense,surplus,assets,liabilities,capitalNet,equityTotal,accountEquation:assets-liabilities-equityTotal,
    cashFlow:motion,cashFlowCheck:assets-motion.operating-motion.financing,trialBalance:sum(Object.values(balances)),
    collectionClear:balances.processor===0,yearGross:sum(months.map(x=>x.gross)),yearBudget:sum(budget.map(x=>x[4])),
    peakBufferGap:Math.max(...months.map(x=>x.bufferGap)),endPlanCash:planCash,endingEquity:equity,endingDebt:debt,
    distributions:Object.fromEntries(['investor','contributor','community','studio','reserve','seniorPaid','equityPaid'].map(k=>[k,sum(months.map(x=>x[k]))]))};
}
