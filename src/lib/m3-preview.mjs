import archives from '../data/archives.json' with { type: 'json' };
import data from '../data/green-preview1.json' with { type: 'json' };
import manifest from '../../public/understand/radik-math-3/MACHINE_MANIFEST.json' with { type: 'json' };
import { cards } from './m3-decisions.mjs';

export const base = '/understand/radik-math-3/';
export const mapBase = base + 'map/';
export const toursBase = base + 'tours/';
export const presentation = id => toursBase + '#' + id.toLowerCase();
export const clientScope = 'Both platforms run the training market. Ubuntu Preview 1 offers the market only. Mac Preview 1 has a separate free-text Home interface and provider settings. A live reply from a user-selected model has yet to be verified in these downloads.';
export const recordBase = base + 'evidence/';
export const tag = 'green-m3.0-preview1';
export const { stages, frames, assets, faq, files } = data;
export const { claims } = manifest;
export const experiments = Object.keys(cards).filter(k=>k !== 'P1');
export const slug = id => id.toLowerCase().replaceAll('.', '');
export const pathFor = id => id === 'P1' ? base : id === 'records' ? recordBase : base + slug(id) + '/';
export const ids = ['P1', ...experiments, 'records'];
export const routes = ids.map(pathFor);
export const title = id => id === 'records' ? 'Mathematics 3.0 · Evidence and milestones' : cards[id].title;
export const intro = id => id === 'records' ? 'Follow a decision from its assumptions to a counterexample. The 64 records span 19 stages, from a saved estimate to the two developer downloads.' : cards[id].intro;
export const originals = [...Object.keys(files), ...frames.map(f=>f.file)].map(f=>base.slice(1)+f);
export const sourceRoot = 'docs/green-m3-preview1/';
const companion = 'docs/public/green-m3.0/';
const research = companion + 'research/';
export const ref = {
  guide:sourceRoot+'README.md', notes:sourceRoot+'PLATFORMS.md', faq:sourceRoot+'FAQ.md',
  record:sourceRoot+'EVIDENCE.md', history:sourceRoot+'MILESTONES.md', reader:sourceRoot+'READER.md',
  setup:sourceRoot+'ubuntu/README.md', packages:sourceRoot+'ubuntu/packages.tsv',
  deps:sourceRoot+'ubuntu/DEPENDENCIES.md', build:sourceRoot+'ubuntu/BUILD.md',
  pdf:companion+'Green-M3.0-Preview-1.pdf', licenses:companion+'SOURCE.md', report:research+'README.md',
  math:'specs/mathematics-3.0/README.md', example:sourceRoot+'example.py',
  ...Object.fromEntries(Array.from({length:10},(_,i)=>['M'+i,sourceRoot+'history/0'+i+'.md'])),
  ZH1:research+'tables/questions.tsv', ZH2:research+'gutenberg/README.md',
  ZH3:research+'tables/minutes.json', ZH4:research+'selector/retention.json',
  D1:research+'selector/D1.json', D2:research+'tables/receipt.tsv',
  D3:research+'tables/scores.tsv', D4:research+'tables/deadlines.tsv', P1:sourceRoot+'README.md'
};
export const repos = ['https://github.com/AAkhtanin/radiolaria-radik/','https://gitlab.com/radiolaria/radik/-/'];
export const releases = [repos[0]+'releases/tag/'+tag,repos[1]+'releases/'+tag];
export const source = (key,anchor='')=>repos.map(root=>root+'blob/'+tag+'/'+ref[key]+anchor);
export const asset = name=>{
 const matches=assets.filter(a=>a.name.includes(name));
 if(matches.length !== 1) throw new Error('Expected one release asset: '+name);
 return matches[0];
};
export const assetLinks = a=>[a.github,a.gitlab];
export const pins = new Set([...releases,...source('notes','#mac-setup'),...Object.keys(ref).flatMap(k=>source(k)),
  ...claims.flatMap(c=>source('record','#'+slug(c.id))),...assets.flatMap(assetLinks)]);
export const pointer = origin => ({
 tag, stable:'Green M2.24', url:new URL(base,origin).href,
 markdown:new URL(base+'index.md',origin).href, index:new URL(base+'index.json',origin).href,
 map:new URL(mapBase,origin).href,presentations:new URL(toursBase,origin).href, evidence:new URL(recordBase,origin).href
});
export const index = origin => {
 const url=s=>new URL(s,origin).href;
 return {title:'Green M3.0 Preview 1',tag,release_pages:releases,stable:'Green M2.24',
   url:url(base),map:url(mapBase),presentations:url(toursBase),evidence:url(recordBase),downloads:url(base+'#download'),
   pages:ids.map(id=>({id,...(experiments.includes(id)?{presentation:url(presentation(id))}:{}),title:title(id),url:url(pathFor(id)),markdown:url(pathFor(id)+'index.md')})),
   records:claims.map(c=>({id:c.id,kind:c.kind,url:url(recordBase+'#'+slug(c.id))})),
   related_research:[{title:archives.researchNote.title,version:archives.researchNote.version,doi:archives.researchNote.doi,url:noteDOI,sources:lawStudy}],
   documents:Object.entries(files).map(([name,sha256])=>({url:url(base+name),sha256}))};
};

export const takeaways = {
  ZH1:'One winner can be certain even when the full list is not. A one-cent budget cut kept 8,000 questions in total, but changed which cases needed them.',
  ZH2:'At 119 copies, 96 billable kg permits €1,333 in eight boxes or €1,571 in nine, on opposite sides of €1,530. Try 120. In 8,000 examples, a control miscounted 466 full last boxes.',
  ZH3:'In a fictional operator’s log, missing and 00:31 both give 41 minutes. Only one closes incident B. At 00:35 the total is exactly 45.',
  ZH4:'Gemini’s museum exercise tests what to keep. A support check can save two units after the rule changes even when more situations remain possible.',
  D1:'Try the top row, then the left column. Each has a common answer. Without a clue, no single letter fits all four cells.',
  D2:'One issuer receipt is compatible with three buyer outcomes. The formal model concerns what can be inferred without an acknowledgement, not a licence to keep polling.',
  D3:'The largest gap is 1/4 at two halves. The fractional rule is hypothetical. No change of winner was established on the tested Green path.',
  D4:'One tick before expiry there are no further full ticks. Even identical journals can hide whether calculation began. Water was a separate test, not a Home feature.',
  P1:'51 leaves Rye + Y at 443 either way. At 52 the answer is 443 or 420, depending on coverage. At 75 a tie can matter even when the price is settled.'
};
export const tour = [
 ['What do you need?', 'A buyer needs a printer and a bank. Is one lowest price enough, or must you name everyone tied for it?', 'decision'],
 ['Same information', 'At 51, G4 recommends Rye + Y for 443 with or without coverage. No need to ask.', 'decision'],
 ['One useful question', 'Change 51 to 52. Can X serve Rye? Compare frames 2 and 3. Coverage changes the answer, not the operating system.', 'screens'],
 ['Check the arithmetic', 'Rye + X costs 365 + 52 + 3 = 420. Without coverage, Rye + Y costs 365 + 75 + 3 = 443. G4 compares gains, not just price.', 'decision'],
 ['Who can say no?', 'In a separate Risk case the processor needs permission. Declining leaves the free receipt intact.', 'risk'],
 ['Lose the reply', 'Two units are held. Use the one permitted status read. The original can settle the charge once or the hold can remain unresolved.', 'risk'],
 ['Change only the goal', 'At 75, keep coverage unknown. Select One lowest price, then All lowest prices. The list may need a fact the price did not.', 'decision'],
 ['Run it yourself', 'Start in a fresh workspace. Compare the last saved case with the next form before asking again.', 'download']
];
export const macNotice = 'Developer preview for Apple silicon. No Apple Developer ID distribution signature or notarization. macOS may block launch. A second clean Mac is still untested.';
export const linuxNotice = 'Ubuntu Desktop 26.04.1 x86-64 · CPython 3.14.4. Check the exact packages before download. Extract into a fresh private folder. No profile migration.';
export const comparison = 'In a separate four-case series on each platform, one issuer snapshot allowed three Home views and four internal buyer states. Across 16 paired observations, 13 decision and accounting fields matched in each pair. Eight pairs differed in status reads. Reading a receipt locally differs from asking its issuer. This finite comparison is distinct from the D2 model.';

export const historyNotes = {
 M5:'Disclosure runs both ways. Answers can reveal a supplier’s information, while the buyer’s choice of question can reveal a budget. At 30 copies, matching the question paths across adjacent ceilings cost 500 rather than 300. Once just one case is settled, a filler question is not allowed.',
 M8:'Even a free question can disclose more. At the same worst cost of 4 the selector could ask three questions instead of two. In a separate synthetic replay, the final answer singled out 4 positions, but the whole exchange singled out 9. Price alone does not measure disclosure.'
};
export const fieldNames = ['kind','scope','formula','preconditions','counterexample','evidence','replay','revision','limit'];
export const referenceText = 'A reference revision identifies a study, not necessarily a public tag. The records distinguish mathematical proofs, finite checks, historical model calls and Home observations. Private logs and identities are not included.';
export const steps = [
 'Choose a platform above. Verify the archive before opening it. Use a fresh folder and keep older installations and profiles separate.',
 'On Mac, follow Mac setup and enable Training market in Personal Green. On Ubuntu, follow Desktop setup and run ./Green --check before ./Green. Select X can serve Rye and check G4 at 51, 52 and 52 again. An eligible receipt avoids a second question.',
 'In a fresh case try fee 75 with one and then all lowest prices. For Risk, use a separate workspace at fee 5 with X cannot serve Rye. On Ubuntu close the first window and start ./Green risk. Decline first. Test a lost reply in a new case. Never resend to resolve a hold.',
 'Reopen the same installation. Compare Saved case with Next decision. A Risk result at 5 can sit beside a G4 form at 51. Editing the form does not change a saved decision.'
];
export const conditions = card => {
 const initial = Object.fromEntries(card.controls.map(f=>[f.name, f.initial]));
 return card.compute(initial);
};
export const lawStudy = [
  'https://github.com/AAkhtanin/radiolaria-research-lab/tree/dbc9b939c02f118034122a91293c0bc79214e4d2/notes/observation-supports',
  'https://gitlab.com/radiolaria/research-lab/-/tree/dbc9b939c02f118034122a91293c0bc79214e4d2/notes/observation-supports'
];
export const lawTitle = archives.researchNote.title + ' · Lean 4 and written proofs';
export const noteDOI = 'https://doi.org/' + archives.researchNote.doi;
export const localLinks = [
 ['MultiRoot','/understand/multiroot/'],['Mathematics 2.0','/understand/radik-math/'],
 ['Core Architecture','/understand/one-request/atlas/'],['Radik × Rattle','/understand/rattle-r6/'],
 ['Milestones','/milestones/#green-preview1'],['Public Evidence','/evidence/'],['Research','/research/'],
 ['Radik','/radik/'],['Read with AI','/read-with-ai/'],['Stable Green M2.24','/radik/download/']
];
export function entryFor(id) {
 const entries = {
  understand:'Mathematics 3.0 · When is one more question worth asking?',
  multiroot:'D2 · What can one receipt tell two owners?',
  milestones:'Mathematics 3.0 · 19 milestones, from result binding to Preview 1',
  evidence:'Mathematics 3.0 · Explore 64 research records and their limits',
  research:'Mathematics 3.0 · Compare a proof with a recorded result',
  radik:'Try the Green M3.0 market in your browser',
  downloads:'Green M3.0 Preview 1 · Mac and Ubuntu developer downloads',
  'radik-download':'Green M3.0 Preview 1 · Mac and Ubuntu developer downloads',
  'read-with-ai':'Mathematics 3.0 · Read 64 records with their limits'
 };
 if(!Object.hasOwn(entries,id)) return '';
 const dest = {understand:mapBase,milestones:recordBase,multiroot:pathFor('D2'),evidence:recordBase,downloads:base+'#download','radik-download':base+'#download',
  'read-with-ai':recordBase+'#files',research:recordBase}[id] || base;
 const link = (href,label)=>`<a href="${href}">${label}</a>`;
 const catalogue = link(toursBase,'Open all eight presentations');
 const rows = id==='understand' ? catalogue +  link(base,'Try the market') : id==='milestones' ? catalogue + `<div class="preview-studies">${experiments.map(k=>link(pathFor(k),k+' · '+stages[k])+link(presentation(k),'Full presentation · '+k)).join('')}</div>${link(recordBase,'All 19 stages and 64 records')}<span>${lawTitle} · ${link(lawStudy[0],'GitHub')} · ${link(lawStudy[1],'GitLab')}</span>` : ['downloads','radik-download','research','evidence','read-with-ai'].includes(id) ? catalogue : '';
 return `<div class="preview-entry" id="green-preview1"><strong>${link(dest,entries[id])}</strong>${rows}</div>`;
}
