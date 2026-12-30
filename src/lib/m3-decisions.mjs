// Decision functions from the English Preview 1 lab. Only the 36 published market rows are selectable.
export const cards = {};
const register = card => { cards[card.id] = card; };
const market = [
  {"goal":"price_one","fee":5,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Oak+X"],"1":["Rye+X"]}},
  {"goal":"price_one","fee":5,"coverage":false,"need":false,"winners":["Oak+X"],"worlds":{"0":["Oak+X"]}},
  {"goal":"price_one","fee":5,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_one","fee":51,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"price_one","fee":51,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_one","fee":51,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_one","fee":52,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"price_one","fee":52,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_one","fee":52,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_one","fee":75,"coverage":null,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"],"1":["Rye+X","Rye+Y"]}},
  {"goal":"price_one","fee":75,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_one","fee":75,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X","Rye+Y"]}},
  {"goal":"price_all","fee":5,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Oak+X"],"1":["Rye+X"]}},
  {"goal":"price_all","fee":5,"coverage":false,"need":false,"winners":["Oak+X"],"worlds":{"0":["Oak+X"]}},
  {"goal":"price_all","fee":5,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_all","fee":51,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"price_all","fee":51,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_all","fee":51,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_all","fee":52,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"price_all","fee":52,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_all","fee":52,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"price_all","fee":75,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X","Rye+Y"]}},
  {"goal":"price_all","fee":75,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"price_all","fee":75,"coverage":true,"need":false,"winners":["Rye+X","Rye+Y"],"worlds":{"1":["Rye+X","Rye+Y"]}},
  {"goal":"g4","fee":5,"coverage":null,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"],"1":["Rye+Y"]}},
  {"goal":"g4","fee":5,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"g4","fee":5,"coverage":true,"need":false,"winners":["Rye+Y"],"worlds":{"1":["Rye+Y"]}},
  {"goal":"g4","fee":51,"coverage":null,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"],"1":["Rye+Y"]}},
  {"goal":"g4","fee":51,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"g4","fee":51,"coverage":true,"need":false,"winners":["Rye+Y"],"worlds":{"1":["Rye+Y"]}},
  {"goal":"g4","fee":52,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"g4","fee":52,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"g4","fee":52,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}},
  {"goal":"g4","fee":75,"coverage":null,"need":true,"winners":[],"worlds":{"0":["Rye+Y"],"1":["Rye+X"]}},
  {"goal":"g4","fee":75,"coverage":false,"need":false,"winners":["Rye+Y"],"worlds":{"0":["Rye+Y"]}},
  {"goal":"g4","fee":75,"coverage":true,"need":false,"winners":["Rye+X"],"worlds":{"1":["Rye+X"]}}
];

register({
  id: 'ZH1',
  title: 'Who else could win?',
  intro: 'Two printers compete for a job. At €1,466, B is always among the cheapest. A could match B. Which question did the buyer ask?',
  type: 'Printing offers',
  anchor: 'zh1-01',
  controls: [
    {name:'goal', label:'Buyer wants', options:[['one','One winner'],['all','Every winner']], initial:'one'},
    {name:'tie', label:'Does A match B?', options:[['open','Unknown'],['yes','Yes'],['no','No']], initial:'open'}
  ],
  compute(v) {
    const one = v.goal === 'one';
    const ask = !one && v.tie === 'open';
    const tied = v.tie === 'yes';
    return {
      result: ask ? 'Ask whether A ties' : one ? 'Choose B' : tied ? 'List A and B' : 'List B alone',
      why: ask ? 'A list containing only B could leave out a winner. One fact settles the list.'
        : one ? 'B qualifies in both cases. Checking A would add no value to this request.'
        : tied ? 'A matches B, so the complete answer must include both printers.'
        : 'The tie has been ruled out. B is the only winner.',
      detail: 'In a separate budget sweep, reducing the cap from €1,520 to €1,519.99 kept the total at 8,000 requests for clarification. One case gained a question and another lost one.'
    };
  },
  limit: 'One of eight Mac cases used a live model. The other seven and all eight independent Ubuntu cases ran locally. No order was placed.'
});

register({
  id: 'ZH2',
  title: 'One more book changes the question',
  intro: 'A print run must fit a €1,530 budget. The ninth box adds €233. Try the same billable weight with 119 and 120 copies.',
  type: 'Gutenberg packing',
  anchor: 'zh2-02',
  controls: [
    {name:'copies', label:'Copies', options:[['119','119'],['120','120']], initial:'119'},
    {name:'fact', label:'Known fact', options:[['kg','96 billable kg'],['few','At most 8 boxes'],['many','More than 8 boxes']], initial:'kg'}
  ],
  compute(v) {
    const n = Number(v.copies);
    const rows = [];
    for (let g = 130; g <= 179; g++) {
      const mass = 60 * 210 * 297 * g + 110000000;
      const capacity = Math.min(20, Math.floor(11600000000 / mass));
      const boxes = Math.ceil(n / capacity);
      const kg = Math.ceil((n * mass + 400000000 * boxes) / 1000000000);
      const price = 10 * n + 7 + 5 * boxes + kg + (boxes > 8 ? 233 : 0);
      if (v.fact === 'kg' ? kg === 96 : v.fact === 'few' ? boxes <= 8 : boxes > 8) rows.push(price);
    }
    const low = Math.min(...rows), high = Math.max(...rows);
    const split = low <= 1530 && high > 1530;
    const euros = n => '€' + n.toLocaleString('en-US');
    const range = low === high ? 'The only possible quote is ' + euros(low) : 'Quotes range from ' + euros(low) + ' to ' + euros(high);
    return {
      result: split ? 'Ask if eight boxes suffice' : high <= 1530 ? 'Within budget' : 'Over budget',
      why: split ? 'Eight boxes cost €1,333. Nine cost €1,571. Both shipments weigh 96 billable kg. The extra box and surcharge change the answer.'
        : range + '. Every matching paper density gives the same budget decision.',
      detail: rows.length + ' of 50 paper densities match. The calculation checks each whole density from 130 to 179 g/m² under tariff A.1.'
    };
  },
  limit: 'This page repeats the packing arithmetic. The historical experiment tested a generated WebAssembly module on 8,000 inputs. The Lean proof covers the budget rule. The two are separate results.'
});

register({
  id: 'ZH3',
  title: 'Can the morning shift close incident B?',
  intro: 'The starting log shows 41 confirmed minutes. Change the recovery record for B. Watch what happens to the total and the list of open incidents.',
  type: 'Morning shift',
  anchor: 'zh3-01',
  controls: [
    {name:'end', label:'B recovery record', options:[['missing','Missing'],['31','00:31'],['35','00:35'],['36','00:36']], initial:'missing'}
  ],
  compute(v) {
    const open = v.end === 'missing';
    const minutes = open ? 41 : Math.min(1440, Number(v.end) + 10);
    return {
      result: minutes + ' minutes · ' + (open ? 'B and D open' : 'Only D open'),
      why: open ? 'No record confirms recovery for B. Reporting 41 minutes alone tells the next shift too little.'
        : v.end === '31' ? 'The recovery record closes B. The total stays at 41 minutes, exactly as it was with no record.'
        : 'Recovery closes B. The confirmed duration now ' + (minutes > 45 ? 'exceeds 45 minutes.' : 'equals 45 minutes and does not exceed the threshold.'),
      detail: 'For the separate threshold test, ask whether B has a confirmed recovery later than 00:35. The answer here is ' + (minutes > 45 ? 'yes.' : 'no.')
    };
  },
  limit: 'Fictional shift records. The separate calculation covered 1,891 variants, including 00:35. No provider network was involved.'
});

register({
  id: 'ZH4',
  title: 'Which museum checks should survive?',
  intro: 'The museum changes its rule for an exhibit. Only one of twelve verdicts changes, but two cases need review. Can three units pay for the next checks?',
  type: 'Museum exercise',
  anchor: 'zh4-01',
  controls: [
    {name:'kept', label:'Facts available', options:[['PL','Pests + lacquer'],['PM','Pests + support'],['PLM','All three']], initial:'PL'}
  ],
  compute(v) {
    const support = v.kept.includes('M');
    const cost = 3 + (support ? 0 : 2);
    return {
      result: support ? '3 units · Enough to finish' : '5 units · Short by 2',
      why: support ? 'A moisture check costs ' + cost + ' units and settles the decision. Keeping the lacquer result saves nothing more.'
        : 'The support check costs 2 units and the moisture check costs 3. The old lacquer result cannot replace either one.',
      detail: 'Pests and lacquer leave three possible situations. Pests and support leave four, yet they make the next decision cheaper.'
    };
  },
  limit: 'Gemini supplied a synthetic exercise with a sealed answer key. This comparison uses P=0, L=0 and M=1 in rule B with permission to check missing facts again.'
});

register({
  id: 'D1',
  title: 'Can one clue be enough?',
  intro: 'Four cells list acceptable answers. The top row reads {a,b} and {a,c}. Both bottom cells read {b,c}. Pick a clue and look for a letter that works in every remaining cell.',
  type: 'Proof and finite check',
  anchor: 'd1-01',
  controls: [
    {name: 'clue', label: 'What do you know?', options: [['all', 'No clue'], ['top', 'Top row'], ['bottom', 'Bottom row'], ['left', 'Left column'], ['right', 'Right column']], initial: 'top'}
  ],
  compute(v) {
    const cells = ['ab', 'ac', 'bc', 'bc'];
    const visible = {all: [0,1,2,3], top: [0,1], bottom: [2,3], left: [0,2], right: [1,3]}[v.clue].map(i => cells[i]);
    const common = [...'abc'].filter(x => visible.every(s => s.includes(x)));
    return {
      result: common.length ? 'You can recommend ' + common.join(' or ') : 'No single answer works',
      why: 'Possible cells include ' + visible.map(s => '{' + [...s].join(',') + '}').join(' and ') + '. ' + (common.length ? 'Each listed recommendation works in every one.' : 'The first cell offers a or b. The bottom row rules out a. The top right rules out b.'),
      detail: 'Start with any cell offering k answers. If none works everywhere, one counterexample per answer plus the starting cell suffices. That gives a bound of k + 1 cells.'
    };
  },
  limit: 'The goal is to name one acceptable answer. A separate check found 4,928 of 65,535 nonempty binary tables with two sufficient views whose shared input alone was insufficient.'
});

register({
  id: 'D2',
  title: 'What does the buyer still need?',
  intro: 'The issuer has the same receipt in every case. Change what the buyer saved and see what the buyer can do next. Assume permission and time are still valid.',
  type: 'Buyer model and recovery observations',
  anchor: 'd2-01',
  controls: [
    {name: 'buyer', label: 'Buyer history', options: [['read', 'Missing, one read left'], ['held', 'Missing, no reads left'], ['saved', 'Saved locally'], ['used', 'Applied locally']], initial: 'read'}
  ],
  compute(v) {
    const [result, why] = {
      read: ['UNKNOWN', 'The buyer can ask for the original receipt using the remaining status read. Sending a new order would be a different action.'],
      held: ['UNKNOWN', 'The buyer has no original and has spent the last status read. A hold can remain unresolved. This says nothing about whether the issuer completed the work.'],
      saved: ['PENDING_USE', 'The original is available locally. The buyer can continue processing it without another request to the issuer.'],
      used: ['CONFIRMED', 'The buyer has applied the original. This internal step alone does not establish that the parent case was durably closed.']
    }[v.buyer];
    return {
      result, why,
      detail: 'The model has three local outcomes. Without a buyer acknowledgement, repeating the same permitted status read still leaves all three possible. The two UNKNOWN examples differ in what action is still available.'
    };
  },
  limit: 'Training Home allowed one status read. A separate Preview recovery test recorded four internal buyer states and three Home views. It counted holds, charges and completed results separately. All amounts were training units.'
});

register({
  id: 'D3',
  title: 'Half a point or half the score?',
  intro: 'Take a score of 0.5. Green subtracts penalty points and stops at zero. What happens if the same number instead means a fraction of the score?',
  type: 'Score comparison and separate risk calculation',
  anchor: 'd3-01',
  controls: [
    {name: 'case', label: 'Score example', options: [['half', 'Penalty 0.5'], ['none', 'Penalty 0'], ['off', 'Ineligible, penalty 0.5']], initial: 'half'},
    {name: 'price', label: 'Separate question cost', options: [['2', '2 units'], ['6', '6 units']], initial: '6'},
    {name: 'weight', label: 'Risk weight', options: [['0/1', '0'], ['1/15', '1/15'], ['19/45', '19/45'], ['1/2', '1/2'], ['7/9', '7/9'], ['1/1', '1']], initial: '1/2'}
  ],
  compute(v) {
    const h = v.case === 'off' ? 0 : 1;
    const p = v.case === 'none' ? 0 : 0.5;
    const points = h * Math.max(0, 0.5 - p);
    const fraction = h * 0.5 * (1 - p);
    const [n,d] = v.weight.split('/').map(Number);
    const margin = Math.min(5*d + 45*n, 38*d - 18*n) - 4*d*Number(v.price);
    const choice = margin === 0 ? 'Asking ties the best immediate choice.' : margin > 0 ? 'Asking is strictly better.' : 'An immediate choice is better.';
    return {
      result: 'Score gap of ' + (fraction - points) + (fraction > points ? ' · maximum' : ''),
      why: 'Subtracting points gives ' + points + '. The fractional rule gives ' + fraction + '. ' + (!h ? 'An ineligible option receives zero under both rules.' : p ? 'For eligible scores and penalties between 0 and 1, only two halves give the largest gap.' : 'The inspected Green path had zero penalty and no change of winner.'),
      detail: 'Separate risk study at cost ' + v.price + ' and weight ' + (n === 0 ? '0' : n === d ? '1' : v.weight) + '. ' + choice + (v.price === '6' ? ' Asking wins strictly between 19/45 and 7/9.' : ' Asking wins strictly above 1/15.')
    };
  },
  limit: 'The fractional rule is hypothetical. A separate floating-point test preserved 2,533 of 5,151 exact ties. The risk calculation uses a fixed policy described in D3-02. These are not extra Home controls.'
});

register({
  id: 'D4',
  title: 'Twelve filters',
  intro: 'A saved answer has a deadline of tick 8. Try a later tick or a new revision. Then compare the ledger at three stages of the Water experiment.',
  type: 'Time rule and recorded Water histories',
  anchor: 'd4-01',
  controls: [
    {name: 'tick', label: 'Current tick', options: [['6', '6'], ['7', '7'], ['8', '8']], initial: '7'},
    {name: 'revision', label: 'Revision', options: [['same', 'Same'], ['new', 'Changed']], initial: 'same'},
    {name: 'stage', label: 'Ledger example', options: [['archive', 'Archived'], ['check', 'Verifying original'], ['ready', 'Recovered']], initial: 'check'}
  ],
  compute(v) {
    const tick = Number(v.tick);
    const remaining = Math.max(0, 8 - tick - 1);
    const stage = {
      archive: 'An archived record preserves history.',
      check: 'An interrupted check could leave the charge recorded with no way to resume verification in a new process.',
      ready: 'Recovery produced a result.'
    }[v.stage];
    return {
      result: tick >= 8 ? 'Expired' : v.revision === 'new' ? 'Superseded' : 'Time and revision checks pass',
      why: (tick >= 8 ? 'Tick 8 is already outside the window.' : 'The answer is within its time window. It has ' + remaining + (remaining === 1 ? ' further full tick' : ' further full ticks') + ' before expiry.') + (v.revision === 'new' ? ' The saved revision no longer matches.' : ' The revision still matches.'),
      detail: 'Separate ledger example. 21 spent, 0 held, 19 left. ' + stage + ' In four replays the same nine records appeared in both journals combined. A calculation started in only three of the four.'
    };
  },
  limit: 'The two checks alone cannot establish current usability. The ledger examples come from a separate Water test harness. Ordinary Home did not expose Water. Its recovery demonstration used Risk.'
});

register({
 id:'P1',title:'When does one more question matter?',type:'Local market · Recorded calculation',anchor:'p1-01',
 intro:'Rye and Oak are printers. X and Y can process a job. Only one fact is missing. Can X serve Rye? Change the fee from 51 to 52 and see when the buyer needs an answer.',
 controls:[{name:'fee',label:'Bank X fee in training units',options:['5','51','52','75'].map(s=>[s,s]),initial:'51'},
 {name:'goal',label:'Decision',options:[['g4','Negotiate · G4'],['price_one','One lowest price'],['price_all','All lowest prices']],initial:'g4'},
 {name:'coverage',label:'What the buyer knows',options:[['null','Unknown'],['false','X cannot serve Rye'],['true','X can serve Rye']],initial:'null'}],
 compute(v){
 const row=market.find(r=>String(r.fee)===v.fee&&r.goal===v.goal&&String(r.coverage)===v.coverage);
 const cost=s=>(s.includes('Rye')?365:425)+(s.includes('X')?Number(v.fee):75)+3;
 const fmt=ss=>ss.map(s=>s.replace('+',' + ')+' · '+cost(s)).join(' and ');
 let why=row.need?'The remaining possibilities require different answers. Ask once about coverage.':v.coverage!=='null'?'The buyer already knows the coverage fact. No new question is needed.':v.goal==='price_one'?'A single winner works in both cases, even if another offer can tie.':'Both possible coverage answers lead to the same recommendation.';
 const detail=Object.entries(row.worlds).map(([k,w])=>(k==='1'?'With coverage, ':'Without coverage, ')+fmt(w)+'.').join(' ');
 return {result:row.need?'Can X serve Rye?':fmt(row.winners),why,detail,state:row.need?'Ask for one fact':'Ready to recommend'};
 },
 limit:'G4 compares the participants’ gains. Lowest price uses a different objective. Prices include a search cost of 3 units. Try fee 75 with unknown coverage, then switch between one and all lowest prices. These 36 outcomes come from a finite check. A recommendation does not authorize an order.'
});
