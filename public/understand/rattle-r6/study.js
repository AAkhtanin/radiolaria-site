'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const stage = $('#stage');
const pages = [
  {
    "slug": "case",
    "scope": "Rattle + AnTT · Recorded proof results for one library. Refunds illustrate the inputs.",
    "links": [
      [
        "Caller · line 23",
        "example/minimal/src/lib.rt#L16-L26"
      ],
      [
        "Patch",
        "example/intentional-error.patch"
      ],
      [
        "Failed goal",
        "example/B.stderr#L12-L16"
      ],
      [
        "Compiler guide",
        "example/README_EN.md#direct-linux-run"
      ],
      [
        "PDF 1–3",
        "./Radik-Rattle-Brief.pdf#page=1"
      ]
    ],
    "next": "What if the case is right but the check belongs to an earlier attempt?",
    "summary": "What exactly did Rattle reject?",
    "body": "The report carries an acceptance bit and a write count. Its place in the pair identifies the case. The caller starts with Alpha <code>(true, 0)</code> and Beta <code>(true, 1)</code>. The swap occurs before two calls to the same helper, <code>receive</code>. Each call still satisfies its local contract.\n|The caller promises <code>((2, ca), (3, 0))</code>. The swap gives <code>((3, 0), (2, cb))</code>. Pending is 2 and closed is 3. Both sums are 5. The remaining copies sum to the same value exactly when the initial counts agree. Only then does the contract constrain that sum.\n|Only <code>assign-returns-clause-attribution</code> fails. Rattle skips the altered library. The arrows illustrate the rejected result. The two recorded series used the same compiler and physical host.\n|A separate finite comparison pairs 45 validation steps with 102 saves. Every swap changes which case closes. Of 4,590 pairs, 1,629 match the phase, 990 also match remaining copies and 414 also match the delivery profile. In 117 of those, a spare copy follows the wrong case. <a href=\"https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/README.md?plain=1#L35-L37\">See the counting rules</a>."
  },
  {
    "slug": "attempt",
    "scope": "Separate sequential Rattle model · One posting is assumed. The replay fixes the check and storage inputs. In the separate Green experiment, a test harness retained the reply outside the buyer’s store.",
    "links": [
      [
        "Witness · line 54",
        "attempt/src/lib.rt#L36-L58"
      ],
      [
        "Patch",
        "attempt/intentional-error.patch"
      ],
      [
        "Failed goal",
        "attempt/diagnostic.txt#L7-L15"
      ],
      [
        "Model & illustration",
        "attempt/README.md"
      ],
      [
        "PDF 4",
        "./Radik-Rattle-Brief.pdf#page=4"
      ]
    ],
    "next": "A receipt can belong to the right case and still tell you too little about the balance.",
    "summary": "Why does the third check still run in both versions?",
    "body": "The reply survives a rollback. The live check for that attempt ends. The third call checks the reply again before the caller chooses a tag. Change <code>pool.1</code> to <code>pool.0</code> and the caller passes a saved intermediate value from attempt 2. The helper faithfully records the tag it received.\n|Only <code>replay-returns-clause-origin</code> fails. The diagnostic fixes the middle tags at 3 and 4. Inputs 2 and 5 complete one possible sequence. The fourth presentation finds a closed case and gets no live tag.\n|The contract assumes four strictly increasing positive byte values. Generating them is an open obligation. The replay fixes the case, request, body, issuer and deadline checks to true. It supplies the current-row flag and transaction outcomes. The model computes the row match. Green did not expose these numeric tags. The study ZIP contains the driver for scene 01. Research Lab publishes drivers for both scenes."
  },
  {
    "slug": "balance",
    "scope": "Green M2.24 · Synthetic GAME EUR, selected Mac components. The no-spend option shows the arithmetic. The inspected card did not show a stale 410.",
    "links": [
      [
        "Owner & buyer",
        "EVIDENCE.md?plain=1#L61-L71"
      ],
      [
        "Coverage",
        "EVIDENCE.md?plain=1#L81-L85"
      ],
      [
        "Thirty orders",
        "finite/coverage.py"
      ],
      [
        "Time example · PDF 7",
        "./Radik-Rattle-Brief.pdf#page=7"
      ]
    ],
    "next": "What if a reply can tell you something true even when you have to reject it?",
    "summary": "Why could a later order for 10 stop with 310 at the owner?",
    "body": "In a follow-up the caller still counted the 350 as unresolved. Three reads gave 310 − 350 = −40 in local coverage. The owner still held 310. The caller stopped a new request for 10.\n|In a different two-obligation example, subtract only the issued amounts still absent from the chosen statement. Three views give <code>444 − 360 = 434 − 350 = 84 − 0 = 84</code>. Across 30 event orders, dropping obligations on local acknowledgement overstates coverage in 14. Always subtracting both understates it in 24. The two rules were separate controls. Only the owner can authorize the posting."
  },
  {
    "slug": "reply",
    "scope": "Finite observer · All reply classes have already been checked. The two rows are alternative continuations from single/61. The request number alone would be insufficient in an open system.",
    "links": [
      [
        "Two branches",
        "finite/README.md?plain=1#L3-L16"
      ],
      [
        "Saved results",
        "finite/projections.json"
      ],
      [
        "Observer",
        "finite/observe.py#L36-L107"
      ],
      [
        "PDF 5–6",
        "./Radik-Rattle-Brief.pdf#page=5"
      ]
    ],
    "next": "Compare two ways to keep all eight opportunities",
    "summary": "What exactly does one opportunity mean?",
    "body": "Across three delivery profiles, the full observer has 284 states. In 68 it cannot tell whether the owner posted. From 29 a path can close the case. From eight a path can establish posting even though closure is impossible. From 31 every allowed continuation leaves the outcome uncertain. The model makes no promise that a useful reply will arrive.\n|Keep all other observations fixed. For each original opportunity, follow every corresponding visible history after changing the rejection label. Each must still admit learning without closure. An observer that keeps only signature time has nine learn-only states of its own yet loses the original state 61 in both single and duplicate delivery."
  }
];
const steps = [
  [
    "Pin",
    "Trace one refund",
    "Radik is a working application built on Radiolaria. We traced a refund through the Green M2.24 Mac client. The owner posts the credit. The caller saves evidence of the outcome separately."
  ],
  [
    "Observe",
    "What if the reply goes missing?",
    "The same owner receipt can coexist with different durable records at the caller. After a restart, which record can the caller recover?"
  ],
  [
    "Calibrate",
    "Give the compiler a known answer",
    "A program returned 42. Changing its contract to promise 43 caused rejection before execution. Restoring the contract brought back 42."
  ],
  [
    "Check",
    "Separate four decisions",
    "Reopen without sending a command. Prevent a second authorization after posting. Match the exact request. Ask for status without reissuing the action. Each step has its own deliberate error."
  ],
  [
    "Extend",
    "Follow one case through any finite history",
    "Induction in the original specification preserves the evidence needed for closure. A separate certificate covers 12,036 transitions. Adding retained replies changes the rules and requires a new argument."
  ],
  [
    "Compose",
    "Combine two independent cases",
    "Each joint history projects to two valid local histories under disjoint resources. The caller can still swap the reports. The short example isolates this error. Shared balances require separate analysis."
  ],
  [
    "Compare",
    "Return to the Mac client",
    "Controlled component runs revealed a disagreement between readers. A harness could present a retained reply after rollback. The sequential model then asked which check justified the write. A general correspondence proof remains open."
  ]
];
const repo = 'https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/';
const projections = {"1000":[6,70,285,7],"1001":[5,74,294,10],"1010":[8,68,284,0],"1011":[3,76,295,17],"1100":[6,73,290,12],"1101":[2,74,290,14],"1110":[8,71,289,5],"1111":[0,76,291,21],"0000":[0,76,291,21],"0001":[8,71,289,5],"0010":[2,74,290,14],"0011":[6,73,290,12],"0100":[3,76,295,17],"0101":[8,68,284,0],"0110":[5,74,294,10],"0111":[6,70,285,7]};
let tab=0, point=1, code='0101', spokenResult='';
const phases=[0,0];
function select(selector, index) {
  $$(selector).forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}
const trailLinks={"3": "<div class=\"sources\"><a href=\"#exp-p2\">Open P2</a> <a href=\"#exp-p1\">Open P1</a> <a href=\"#exp-p3\">Open P3</a> <a href=\"#exp-p4\">Open P4</a></div>", "4": "<div class=\"sources\"><a href=\"#exp-r4\">Open R4</a></div>", "5": "<div class=\"sources\"><a href=\"#exp-r5\">Open R5</a> <a href=\"#exp-case\">Open CASE</a></div>", "6": "<div class=\"sources\"><a href=\"#exp-attempt\">Open ATTEMPT</a></div>"};
function trail(index) {
  select('.timeline button', index);
  $('.detail').innerHTML = '<h3>' + steps[index][1] + '</h3><p>' + steps[index][2] + '</p>' + (trailLinks[index] || '');
}
steps.forEach(([name], i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span class="idx">R' + i + '</span>' + name;
  button.onclick = () => trail(i);
  $('.timeline').append(button);
});
trail(0);


function label(text, ok = true) {
  return '<div class="check' + (ok ? '' : ' bad') + '">' + (ok ? '✓ ' : '× ') + text + '</div>';
}
function bottom(count, text, fail = false) {
  spokenResult = count + '. ' + text;
  return '<div class="bar"><strong class="' + (fail ? 'err' : '') + '">' + count + '</strong><p>' + text + '</p></div>';
}
function choices(group, names, active) {
  return '<div class="actions" role="group" aria-label="' + group + '">' +
    names.map((name, i) => '<button aria-pressed="' + (i === active) + '">' + name + '</button>').join('') + '</div>';
}
function box(key, title, note, bad = false) {
  return '<div class="box ' + (key === 'A' ? 'one' : 'two') + (bad ? ' danger' : '') + '">' +
    '<span class="token" aria-hidden="true">' + key + '</span><div><b>' + title + '</b><small>' + note + '</small></div></div>';
}

function report() {
  const swapped = phases[0] === 1;
  const a = swapped ? 148 : 44, b = swapped ? 44 : 148;
  const svg = '<svg class="paths" aria-hidden="true" viewBox="0 0 200 192" preserveAspectRatio="none">' +
    '<path stroke="#614ab0" d="M0 44 C96 44 106 ' + a + ' 193 ' + a + '"/>' +
    '<path stroke="white" style="stroke-width:10" d="M0 148 C96 148 106 ' + b + ' 193 ' + b + '"/>' +
    '<path stroke="#087669" d="M0 148 C96 148 106 ' + b + ' 193 ' + b + '"/>' +
    '<polygon fill="#614ab0" points="187,' + (a-7) + ' 200,' + a + ' 187,' + (a+7) + '"/>' +
    '<polygon fill="#087669" points="187,' + (b-7) + ' 200,' + b + ' 187,' + (b+7) + '"/></svg>';
  const results = [
    'Rattle sealed all eight proof obligations. Beta alone has a saved result.',
    'The altered code would close Alpha with Beta’s report. Seven proof obligations still hold. Rattle rejects the caller’s attribution guarantee.',
    'All eight obligations are sealed again. The restored output files match the originals byte for byte.'
  ];
  return '<div class="scene"><div class="row"><div><h2>Which case gets the saved result?</h2>' +
    '<p class="sub"><code>let chosen = ' + (swapped ? '(beta, alpha)' : '(alpha, beta)') + ';</code></p></div>' +
    '<button class="prime" id="flip">' + (swapped ? 'Restore the reports' : 'Swap the reports') + ' ↔</button></div>' +
    '<div class="heads"><span>Reports at entry</span><span>Caller’s result</span></div><div class="drawing"><div class="lane">' + box('A', 'Alpha · checked', 'No write') + box('B', 'Beta · saved', 'Checked, then saved') + '</div>' +
    svg + '<div class="lane">' +
    box('A', swapped ? 'Alpha closes' : 'Alpha stays open', swapped ? 'Uses Beta’s write' : 'Uses Alpha’s report', swapped) +
    box('B', swapped ? 'Beta stays open' : 'Beta closes', swapped ? 'Uses Alpha’s report' : 'Uses Beta’s write', swapped) +
    '</div></div><div class="checks">' + label('Both inputs meet the contract') + label('One case closes') +
    label(swapped ? 'Wrong case closed' : 'Correct case closed', !swapped) + '</div></div>' +
    bottom(swapped ? '7/8' : '8/8', results[phases[0]], swapped);
}

function retry() {
  const wrong = phases[1] === 1;
  const cards = [
    ['Rollback', 'Tag 2. The check passes. The update rolls back.'],
    ['Rollback', 'Tag 3. The same reply passes again. This update rolls back too.'],
    ['Saved', wrong ? 'The check passes with tag 4. The write cites discarded tag 3.' : 'The check passes with tag 4. The write cites that check.'],
    ['Already closed', 'Input 5. No live tag, no update.']
  ];
  const results = [
    'All nine obligations are sealed. The third attempt uses its own check, even though the reply is unchanged.',
    'In this counterexample the third check produced tag 4, but the write used tag 3. Only the guarantee about the origin of the write fails.',
    'All nine obligations are sealed again. The write once more cites the check from the attempt that committed.'
  ];
  return '<div class="scene"><div class="row"><div><h2>One reply, four attempts</h2>' +
    '<p class="sub">The owner has already recorded the refund once. The caller checks the same reply again. These tags illustrate one possible sequence.</p></div>' +
    '<button class="prime" id="flip">' + (wrong ? 'Restore attempt 3’s check' : 'Use attempt 2’s check') + '</button></div>' +
    '<div class="attempts">' + cards.map(([title, note], i) =>
      '<div class="card' + (i === 2 ? (wrong ? ' warn' : ' good') : '') + '">' +
      '<span class="k">Attempt 0' + (i + 1) + '</span><h3>' + title + '</h3><p>' + note + '</p></div>'
    ).join('') + '</div><div class="checks">' + label('One posting assumed') + label('One local commit') +
    label(wrong ? 'Discarded check cited' : 'Current check cited', !wrong) + '</div></div>' +
    bottom(wrong ? '8/9' : '9/9', results[phases[1]], wrong);
}

function balance() {
  const when = ['No separate spend', 'Before the new read', 'After the new read'];
  const now = point === 0 ? 410 : 310, saw = point === 1 ? 310 : 410;
  const messages = [
    'With no other spend, a 350 posting would leave 60.',
    'The buyer reads 310 and stops the order for 350 before sending it. The old receipt still shows 410.',
    'The owner refuses the order for 350 and retains 310. The buyer had seen 410 just before the other spend.'
  ];
  const readings = [['Saved receipt', 410], ['Buyer’s new read', saw], ['Owner balance before order', now]];
  return '<div class="scene"><h2>Is 410 still available?</h2>' +
    '<p class="sub">A new order costs 350 GAME EUR. When does another order spend 100 outside the buyer’s journal?</p>' +
    choices('Timing of the separate spend', when, point) +
    '<div class="bars">' + readings.map(([title, n], i) =>
      '<div class="card' + (i === 2 && point === 2 ? ' warn' : '') + '">' +
      '<b>' + n + '</b><span>' + title + '</span><i aria-hidden="true" style="width:' + (100*n/410) + '%"></i></div>'
    ).join('') + '</div><div class="checks">' + label('Receipt unchanged') + label('Buyer read again') +
    label('No overspend in this case') + '</div></div>' + bottom(point === 0 ? '60 left' : '310 left', messages[point]);
}


const presets=['0101','0011','0000','0001'];
function observation(){
  const [kept] = projections[code];
  const distinguish = code[2] !== code[3];
  const notes = {
    '0101':'A verified match separates the two replies. Learning that the owner posted gives no permission to close or retry.',
    '0011':'Both replies carry tick 60. Timing alone loses two original opportunities, even though the new observer has nine learn-only states of its own.',
    '0000':'Both replies look like a generic refusal. Every original opportunity disappears.',
    '0001':'Here a match at tick 60 still settles the question. A match at tick 20 can disappear elsewhere. See state 67 below.'
  };
  const msg=notes[code] || (distinguish?'These two replies remain distinguishable.':'These two replies now look the same.')+' Other states can behave differently.';
  const mark = (id,i,out)=>'<div class="fork"><b>Reply '+id+'</b><span>Tick 60</span><span>Rejected</span><code>Bit '+code[i]+'</code><strong class="'+(out?'yes':'')+'">'+(out?'Owner posted':'Still uncertain')+'</strong></div>';
  return '<div class="scene"><h2>Can a rejected reply establish that the owner posted?</h2>'+
  '<p class="sub">You need to know if the owner recorded the refund for request <b>9003</b>. Neither reply can close this case. Compare two possible replies from the same starting point.</p>'+
  (presets.includes(code)?'':'<p class="note">Custom encoding '+code+' · <a href="#bits">Edit the four bits</a></p>')+
  choices('Information kept about each rejection',['Verified match','Signature time','Generic refusal','Match at tick 60'],presets.indexOf(code))+
  '<div class="forks">'+mark(9002,2,false)+mark(9003,3,distinguish)+'</div>'+
  '<p class="legend">Full observation · 68 uncertain states out of 284 across three profiles</p>'+
  '<div class="baseline"><div><b>29</b><span>Can close</span></div><div class="chosen"><b>8</b><span>Can learn, cannot close</span></div><div><b>31</b><span>Stay uncertain</span></div></div></div>'+
  bottom(kept+' of 8','Original opportunities to learn retained with '+code+'. '+msg,kept<8);
}
function showScene(focus=false){
  const info=pages[tab];
  stage.innerHTML=[report,retry,balance,observation][tab]();
  select('#lab button',tab);
  $('#caption').textContent=info.scope+' No compiler or service runs on this page.';
  $('#announcement').textContent=spokenResult;
  const more=['<a href="#exp-case">Lab · Case</a><a href="https://github.com/AAkhtanin/radiolaria-research-lab/blob/70164a666e7d2de997f71d464030a50b7bb94577/examples/case/reproduce.py">CASE driver</a>','<a href="#exp-attempt">Lab · Attempt</a><a href="https://github.com/AAkhtanin/radiolaria-research-lab/blob/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt/reproduce.py">ATTEMPT driver</a>'];
  const links=info.links.map(([title,href])=>'<a href="'+(href.startsWith('.')?'':repo)+href+'">'+title+'</a>').join('');
  const open=$('#bridge details')?.open && $('#bridge').dataset.scene===info.slug;
  $('#bridge').dataset.scene=info.slug;
  $('#bridge').innerHTML='<div class="sources">'+links+(more[tab]||'')+'</div><details'+(open?' open':'')+'><summary>'+info.summary+'</summary><p>'+info.body.split('|').join('</p><p>')+'</p></details><a class="forward" href="#'+(tab===3?'bits':pages[tab+1].slug)+'">'+info.next+' →</a>';
  if(tab<2){
    $('#flip').onclick=()=>{phases[tab]=phases[tab]===1?2:1;showScene(true)};
    if(focus)$('#flip').focus({preventScroll:true});
  } else {
    const buttons=$$('.actions button');
    buttons.forEach((button,i)=>{button.onclick=()=>{if(tab===2)point=i;else setCode(presets[i]);showScene(true)}});
    if(focus)buttons[tab===2?point:presets.indexOf(code)]?.focus({preventScroll:true});
  }
}
function setCode(value) {
  code=value;
  $$('.bitSet button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(code[i]==='1'));b.querySelector('b').textContent=code[i]});
  const [kept,amb,total,diff]=projections[code];
  $('#bitOutcome').textContent=code+' · '+kept+' of 8 retained · '+amb+' uncertain states out of '+total+'. '+(diff===0?'The collections of possible-world sets agree in each profile.':'The collections of possible-world sets differ by '+diff+' sets across the three profiles.');
  const tells=(i)=>code[0]!==code[i]?'Distinct from 9002':'Indistinguishable from 9002';
  $('#example67').innerHTML='<h3>State 67 · Expecting 9001</h3><p>Three alternative replies from the same state</p>'+[0,1,3].map(i=>'<div class="exrow"><b>'+(i===0?'9002 · Other':'9001 · Own')+'</b><span>Tick '+(i===3?60:20)+'</span><code>Bit '+code[i]+'</code><strong class="'+(i===0?'':code[i]===code[0]?'lostTag':'keptTag')+'">'+(i===0?'Unrelated reply':tells(i))+'</strong></div>').join('');
}
$$('.bitSet button').forEach((b,i)=>b.onclick=()=>{setCode(code.slice(0,i)+(code[i]==='1'?'0':'1')+code.slice(i+1));if(tab===3)showScene()});
$('#resetBits').onclick=()=>{setCode('0101');if(tab===3)showScene()};
function route(){
  openExperiment();
  const key=location.hash.slice(1);
  const i=pages.findIndex(p=>p.slug===key);
  if(!key){tab=0;showScene();return;}
  if(i>=0 || key==='lab'){
    tab=Math.max(i,0);showScene();
    $(key==='case'?'#top':'#lab').scrollIntoView({block:'start'});
    if(i>=0)$$('#lab button')[tab].focus({preventScroll:true});
  }
}
$$('#lab button').forEach((b,i)=>b.onclick=()=>{
  tab=i;showScene();
  const hash='#'+pages[i].slug;
  if(location.hash!==hash){
    try { history.pushState(null,'',hash); } catch { location.hash=hash; }
  }
});
setCode(code);showScene();route();
window.addEventListener('hashchange',route);

function openExperiment(){
  if(location.hash!=='#study-steps' && !/^#exp-(p[1-4]|r[45]|attempt|case)$/.test(location.hash))return;
  const row=document.querySelector(location.hash);
  if(row){
    row.open=true;
    row.querySelector?.('summary')?.focus({preventScroll:true});
    row.scrollIntoView({block:'start'});
  }
}
