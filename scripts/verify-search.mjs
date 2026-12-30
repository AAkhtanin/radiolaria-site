// Real Pagefind engine over local built bytes. This is deliberately NOT an HTTP/browser test.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getSitePolicy } from '../src/lib/origin.mjs';
import { load } from 'cheerio';
import { selectSearchSections, searchTerms } from '../src/lib/search-sections.mjs';
const policy = getSitePolicy();
const dist = path.resolve(policy.outputDir);
globalThis.fetch = async input => {
  const url = new URL(String(input), 'http://127.0.0.1');
  const file = path.resolve(dist, '.' + url.pathname);
  if (!file.startsWith(dist + path.sep)) throw new Error('Outside built files');
  return new Response(await readFile(file), { headers: { 'content-type': 'application/octet-stream' } });
};
const pf = await import(pathToFileURL(path.join(dist,'pagefind/pagefind.js')).href);
await pf.options({ basePath: '/pagefind/', baseUrl: '/', language: 'en', noWorker: true });
const fieldQueries = ['field purchase', 'three Macs', '11 signatures'];
const rehearsalQuery = 'Three owners ask Green Cockpit';
const queries = [
  ['When does one more question matter','/understand/radik-math-3/'],
  ['Mathematics 3.0','/understand/radik-math-3/map/'], ['Presentation atlas','/understand/radik-math-3/tours/'], ['Four claims put to the test','/understand/radik-math-3/tours/'],
  ['Green M3.0 Preview 1','/understand/radik-math-3/'],
  ['morning shift','/understand/radik-math-3/zh3/'],
  ['Gutenberg packing','/understand/radik-math-3/zh2/'],
  ['one issuer receipt','/understand/radik-math-3/d2/'],
  ['disclosure','/understand/radik-math-3/evidence/'],
  ...['Archives Citation', 'B2SHARE', 'Software Heritage', 'BibTeX citation', 'OpenTimestamps'].map(q=>[q,'/archives/']),
  ['What changes the decision','/understand/radik-math/'], ['M2.24','/milestones/radik-m224/'],
  ['Three practices','/understand/radik-math/index.md'], ['Pareto','/understand/radik-math/formulas.md'],
  ['Six attempts','/understand/radik-math/history.md'], ['Which two files','/understand/radik-math/faq.md'],
  ...['Rigetti','Cepheus','Braket','quantum','Gemini'].map(q=>[q,'/demonstrations/wedding/']),
  ['Testflix model','/demonstrations/testflix/'],
  ...['morphogenesis','growth','child','nested'].map(q=>[q,'/understand/growth/']),
  ...['Supplier','water filter'].map(q=>[q,'/demonstrations/supplier/']),
  ...['External DRS','revocation'].map(q=>[q,'/demonstrations/external-drs/']),
  ['Incident Atlas','/research/incident-atlas/'], ['Geometry Atlas','/research/geometry/'],
  ...['HOW','WHAT'].map(q=>[q,'/build/football-authorship/']),
  ...['Testflix','renewal'].map(q=>[q,'/demonstrations/testflix/']),
  ['SILENT_CONTINUE','/demonstrations/workspace/'],['Geometry','/research/geometry/'],
  ...['Ephemeral Computer','Ephemeral Workspace','EWS','Workspace'].map(q=>[q,'/demonstrations/workspace/']),
  ...['Wedding Seating','Wedding'].map(q=>[q,'/demonstrations/wedding/']),
  ...['Landslide Sentinel','Sentinel'].map(q=>[q,'/demonstrations/sentinel/']),
  ['Incident-to-Proof Atlas','/research/incident-atlas/'],
  ['Football','/demonstrations/football/'],['Airline','/demonstrations/airline/'],
  ['commercial licensing','/about/'],['governance','/research/'],
  ['Disclosure decisions for the proposed report','/understand/one-request/'],
  ['Green Cockpit','/radik/'], ['Green Cockpit 21.2','/radik/checkpoints/'], ['Green Cockpit 21.3-r05','/radik/download/'],
  ...['EAGF','Hermes Labs','DINRG','Aegis','KARS'].map(query=>[query,'/evidence/']),
  ['POS-03','/evidence/'], ['two mandates','/evidence/'], ['SQLite','/evidence/'],
  ['ninth box','/milestones/gutenberg-ninth-box/'], ['signed price','/milestones/green-r8-rc3-two-macs/'],
  ['R8-RC3 en.1','/radik/download/'],
  ['three Macs','/milestones/green-21-2-three-macs/'], ['21.3','/milestones/green-21-3-live-questions/'],
  ['Station Workshop','/milestones/station-workshop-owner-decision/'], ['Gate2','/milestones/reuse-recheck-and-continue/'],
  ['independent authoring','/milestones/football-exchange-and-authoring/'], ['Green Cockpit','/milestones/green-21-3-live-questions/'],
  ['Create room','/radik/play/'], ['Join with code','/radik/play/'],
  ['Pizzeria','/radik/play/pizzeria/'], ['Bank','/radik/play/bank/'],
  ['Customer','/radik/play/customer/'], ['Copy order','/radik/play/customer/'],
  ['Station Workshop','/radik/checkpoints/'], ['Warehouse','/radik/local/'],
  ...fieldQueries.map(query => [query, '/radik/checkpoints/']),
  [rehearsalQuery,'/radik/checkpoints/'], ['One purchase across independent owners','/radik/field-and-live/'],
  ['Revision 6','/evidence/'], ['Download from GitLab','/radik/download/'],
  ['Bitgrit','/evidence/'], ['Three reference demos match','/milestones/'], ['author_operated','/evidence/'], ['AP2 local controls','/evidence/'], ['Verify on Linux','/demonstrations/workspace/'],
  ...['Built-in AI Evals','199 passes','Kyvvu','VoiceScapee','Correctover','T-2048','fourth record','Model Signing','Wheeler','Round 2','Kintzele','stored instruction','AgentProto','P4 approval'].map(query=>[query,'/evidence/']),
  ...['Radik × Rattle','Radik x Rattle','Ratel'].map(q => [q,'/understand/rattle-r6/']),
  ['Research Lab','/understand/rattle-r6/'],['Rattle','/understand/rattle-r6/'],['Radik Rattle','/understand/rattle-r6/'],['Rattle','/understand/rattle-r6/Reader.md'],
  ['reopen-returns-clause-silent','/understand/rattle-r6/'],
  ['Radiolaria','/'],['Hedgehog','/read-with-ai/start/'],
  ['Work','/understand/'],['Root','/understand/'],['memory','/understand/']
];
const checks=[];
for(const [query,expected] of queries){
  const found=await pf.search(searchTerms(query));
  const results=await Promise.all(found.results.slice(0,20).map(r=>r.data()));
  const index=results.findIndex(r=>r.url===expected);
  const result=results[index];
  let quantumAnchor=true;
  if(['Rigetti','Cepheus','Braket','quantum'].includes(query)) quantumAnchor=selectSearchSections(result?.sub_results,query).some(s=>s.url===expected+'#quantum');
  const section = fieldQueries.includes(query) && expected === '/radik/checkpoints/' ? expected + '#field-run-2026-12-03' : query===rehearsalQuery ? expected + '#green-21-3-rehearsal' : null;
  const fieldAnchor = !section || selectSearchSections(result?.sub_results,query).some(s => s.url === section);
  const file=expected.endsWith('.md') ? path.join(dist,expected) : path.join(dist,expected,'index.html');
  const raw=await readFile(file,'utf8');
  const heading=expected.endsWith('.md') ? raw.startsWith('# ') : Boolean(load(raw)('h1').text());
  const studyFirst = expected === '/understand/rattle-r6/' && ['Rattle', 'Radik Rattle', 'Research Lab'].includes(searchTerms(query));
  checks.push({query,expected,rank:index+1,pass:index>=0 && (!studyFirst || index===0) && heading && quantumAnchor && fieldAnchor,title:result?.meta?.title,quantum_anchor:quantumAnchor,...(section ? {section,field_anchor:fieldAnchor} : {})});
}
const disclosureChecks=[];
const architectureRoute = '/understand/one-request/';
const architecture = load(await readFile(path.join(dist,architectureRoute,'index.html'),'utf8'));
const architectureHeading = architecture('#disclosure-decisions-for-the-proposed-report');
const architectureQuery = architectureHeading.text();
const architectureSearch = await pf.search(architectureQuery);
const architectureResults = await Promise.all(architectureSearch.results.slice(0,20).map(r=>r.data()));
const architectureRecord = architectureResults.find(r=>r.url===architectureRoute);
const architectureLinks = selectSearchSections(architectureRecord?.sub_results,architectureQuery).map(s=>s.url);
const architectureTarget = architectureRoute + '#' + architectureHeading.attr('id');
disclosureChecks.push({kind:'architecture-note',query:architectureQuery,expected:architectureTarget,selected_urls:architectureLinks,pass:architectureLinks.includes(architectureTarget)&&architectureHeading.parents('details#detailed-note[open]').length===1});
const wedding=load(await readFile(path.join(dist,'demonstrations/wedding/index.html'),'utf8'));
for(const kind of ['sources','fields']) {
  const heading=wedding(`details[data-secondary-disclosure="${kind}"] h4`).first();
  const query=heading.text();const expected='/demonstrations/wedding/#'+heading.attr('id');
  const found=await pf.search(query);const results=await Promise.all(found.results.slice(0,20).map(r=>r.data()));
  const record=results.find(r=>r.url==='/demonstrations/wedding/');
  const selected=selectSearchSections(record?.sub_results,query);
  disclosureChecks.push({kind,query,expected,selected_urls:selected.map(s=>s.url),pass:selected.some(s=>s.url===expected)&&heading.parents('details[open]').length>0});
}
const privacy=[];
for(const query of ['PRIVATE_MISTRAL_DIALOGUE','TASK02_MASTER_BRIEF','749028','4307','RADIOLARIA_SITE_CODEX_TASK_03','TASK03_PACKAGE','RADIOLARIA_SITE_CODEX_TASK_04','approved-layout.png','RADIOLARIA_SITE_CODEX_TASK_06','RADIOLARIA_SITE_WALKER_TASK06','RADIOLARIA_DEMO_CARDS_V03_CODEX_RU_EN']) {
 // Exact phrase avoids Pagefind's ordinary fuzzy/partial-match suggestions.
 const r=await pf.search('"'+query+'"');privacy.push({query,mode:'exact phrase',result_count:r.results.length,pass:r.results.length===0});
}
await pf.destroy();
const result=checks.every(c=>c.pass)&&privacy.every(c=>c.pass)&&disclosureChecks.every(c=>c.pass)?'PASS':'FAIL';
await writeFile(`review/evidence-a2-${policy.mode}-offline-search.json`,JSON.stringify({result,site_mode:policy.mode,site_origin:policy.origin,checked_at:new Date().toISOString(),scope:'Actual Pagefind WASM and built index, loaded from filesystem using a file-only fetch adapter; shared UI section selection points to existing server-open disclosures. No HTTP, browser UI, keyboard or rendering claim.',checks,disclosureChecks,privacy},null,2)+'\n');
console.log(`${result}: ${checks.length} Pagefind queries over built bytes; disclosure targets ${disclosureChecks.length}; privacy queries ${privacy.length}.`);
for(const c of checks.filter(c=>!c.pass))console.log(c);
if(result!=='PASS')process.exitCode=1;
