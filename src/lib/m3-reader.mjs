import { cards } from './m3-decisions.mjs';
import { toursBase, presentation, mapBase, clientScope, ids, title, intro, pathFor, base, recordBase, slug, stages, claims, frames, assets,
 source, fieldNames, files, comparison, referenceText, historyNotes, steps, tour, takeaways, releases,
 macNotice, linuxNotice, faq, localLinks, lawStudy, lawTitle, noteDOI } from './m3-preview.mjs';

const link=(s,u)=>'['+s+']('+u+')';
const pair=([a,b])=>link('GitHub',a)+' · '+link('GitLab',b);
export function reader(id) {
 const ledger=id==='records',market=id==='P1';
 const out=['# '+title(id),'Green M3.0 Preview 1 · Developer preview · 30 December 2026',intro(id),link('Interactive page',pathFor(id)),link('Mathematics 3.0 map',mapBase),link('Eight presentations',toursBase)];
 if (!ledger && !market) out.push(link('Full presentation · '+id,presentation(id)));
 if (ledger) out.push(...ids.filter(k=>/^(ZH|D)[1-4]$/.test(k)).map(k=>link('Full presentation · '+k,presentation(k))));
 if (!ledger) {
   const card=cards[id];
   out.push('## '+card.type,takeaways[id],card.limit,'Published choices:');
   for (const f of card.controls) out.push('- '+f.label+': '+f.options.map(o=>o[1]).join(' / '));
   out.push('## What happens when the inputs change?');
   const rows=card.controls.reduce((acc,f)=>acc.flatMap(v=>f.options.map(([key])=>({...v,[f.name]:key}))),[{}]);
   out.push('| Inputs in the order above | Result | Explanation |\n|---|---|---|\n'+rows.map(v=>{
     const r=card.compute(v);
     const labels=card.controls.map(f=>f.options.find(o=>o[0]===v[f.name])[1]);
     return '| '+labels.join(' · ')+' | '+r.result+' | '+r.why+' '+r.detail+' |';
   }).join('\n'));
   out.push('Study material: '+pair(source(id)));
 }
 if(market){
   out.push('## The decision in eight steps',...tour.map(([s,t],i)=>(i+1)+'. **'+s+'** — '+t),comparison,
    '## Recorded sessions','Cropped and resized. Local identifiers masked. Separate observations, not a single run.',
    ...frames.map((f,i)=>link((i+1)+'. '+f.platform+' · '+f.caption,base+f.file)+' — '+f.text),
    '## Inside the Mathematics 3.0 map',
    'At 119 books, two quotes at the same 96 kg can fall on opposite sides of the budget. At 120 books the evidence needed to settle the quote changes. Compare the box count and weight in the printing example.',
    'In the market, move the fee from 51 to 52 and check which fact the buyer needs. At 75, switch between one winner and every tie. The lowest price can stay fixed while the list of winners changes. These examples use local data.',
    link('Formula index',mapBase+'#formulas'),link('Research and limits',recordBase),
    '## Try it yourself',clientScope,...steps,macNotice,'Private identifies the earlier review of these same bytes. Stop if blocked. Mac setup: '+pair(source('notes','#mac-setup')),
    linuxNotice,'Packages: '+pair(source('packages'))+' · Setup: '+pair(source('setup')),
    ...assets.map(a=>a.name+' · '+a.bytes+' bytes · SHA-256: '+a.sha256+' · '+pair([a.github,a.gitlab])),
    '## Questions about Preview 1',...faq.map(x=>'### '+x.title+'\n\n'+x.text));
 }
 if(id==='D2')out.push(comparison);
 out.push('## Evidence',referenceText);
 for(const k of Object.keys(stages).filter(k=>ledger||k===id)){
   if(ledger)out.push('### '+k+' · '+stages[k],historyNotes[k]||'',pair(source(k)));
   for(const c of claims.filter(c=>c.stage===k)){
     out.push('#### '+link(c.id+' · '+c.title, recordBase+'#'+slug(c.id)),c.statement,
       ...fieldNames.map(x=>'**'+x+'**: '+(x==='formula'?'`'+c[x]+'`':c[x])),
       pair(source('record','#'+slug(c.id))));
   }
 }
 out.push('## Files and references',...Object.entries(files).map(([f,h])=>link(f,base+f)+' · SHA-256: '+h),
   'Release: '+pair(releases), 'Mathematics 3.0: '+pair(source('math')), 'Research: '+pair(source('report')),
   market && lawTitle+' · '+pair(lawStudy)+' · '+link('Research note DOI',noteDOI),
   '## More to explore',...ids.map(k=>link(title(k),pathFor(k))),...localLinks.map(([s,u])=>link(s,u)));
 return out.filter(Boolean).join('\n\n')+'\n';
}
