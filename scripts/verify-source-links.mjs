import { atlasBase, atlasPins } from '../src/lib/architecture-atlas.mjs';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { load } from 'cheerio';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { sourcePair, sourceAlternatives, sourceLinkRegistry, pairHtmlLinks, pairMarkdownLinks, isDirectPresentationAction, githubStatusRoute, githubNavigationHref, evidenceReadingUrl, sourceForReading } from '../src/lib/source-links.mjs';
import { oneRequestAssetPaths } from '../src/lib/one-request-assets.mjs';
import { radikAssetPaths, radikGitLabUrls } from '../src/lib/radik-assets.mjs';
import radikRelease from '../src/data/radik-green-21-2.json' with { type: 'json' };
import fieldPurchase from '../src/data/radik-field-purchase.json' with { type: 'json' };
import green213 from '../src/data/radik-green-21-3.json' with { type: 'json' };
import repositoryLinks from '../src/data/repository-links.json' with { type: 'json' };

import milestoneData from '../src/data/milestones.json' with { type: 'json' };
import greenR8 from '../src/data/green-r8-rc3-en1.json' with { type: 'json' };
import { milestoneAssetPaths } from '../src/lib/milestones.mjs';
import { greenReleaseSources } from '../src/lib/green-releases.mjs';

import { archiveSources } from '../src/lib/archives.mjs';
import { evidenceSources } from '../src/lib/evidence.mjs';
import { base as m3Home, lawStudy, mapBase, source as previewSource, routes as m3Routes, pins as m3Pins } from '../src/lib/m3-preview.mjs';
const evidencePins = new Set(evidenceSources.map(source=>source.url));
import greenM224 from '../src/data/green-m224.json' with { type: 'json' };
import { createHash } from 'node:crypto';
import { studyBase, studyReader, studyFiles } from '../src/lib/rattle-study.mjs';
import { mathBase, readings } from '../src/lib/radik-math.mjs';
const mac = greenM224.software_release;
const radikHosts = ['https://github.com/AAkhtanin/radiolaria-radik','https://gitlab.com/radiolaria/radik/-'];
const approvedNavigation = new Set([
  mac.release_url, mac.mirror_release_url, green213.software_release.mirror_download_url,
  ...greenM224.assets.flatMap(asset => [asset.github,asset.gitlab]),
  ...greenM224.sources.map(s => s.url),
  ...radikHosts.flatMap(repo => [
    repo + '/tree/' + mac.release_commit,
    repo + '/tree/' + greenM224.reference.tag + '/specs/mathematics-2.0',
    ...['SHA256SUMS','MAC.md','PLATFORMS.md'].map(name => repo + '/blob/' + mac.release_commit + '/docs/public/green-m2.24/' + name),
    ...milestoneData.sources.filter(s => s.id.startsWith('milestone-source-m224-')).map(s => repo + '/blob/' + mac.release_commit + '/' + s.path),
  ]),
  // Two public mill records and the remote Linux observation. Exact commit links only.
  'https://github.com/AAkhtanin/radiolaria-radik/tree/20d9c40ccbd672760d154ae45d827a405377b988/docs/public/evidence/mill-discovery-choice',
  'https://github.com/AAkhtanin/radiolaria-radik/blob/20d9c40ccbd672760d154ae45d827a405377b988/docs/public/evidence/mill-discovery-choice/METHOD.md',
  'https://gitlab.com/radiolaria/radik/-/archive/20d9c40ccbd672760d154ae45d827a405377b988/radik-20d9c40ccbd672760d154ae45d827a405377b988.zip?path=docs/public/evidence/mill-discovery-choice',
  'https://github.com/AAkhtanin/radiolaria-radik/tree/d5a1655d7da7811d5905bb9a5aa9002749704f89/docs/public/evidence/mill-directory-identity',
  'https://github.com/AAkhtanin/radiolaria-radik/blob/d5a1655d7da7811d5905bb9a5aa9002749704f89/docs/public/evidence/mill-directory-identity/METHOD.md',
  'https://gitlab.com/radiolaria/radik/-/archive/d5a1655d7da7811d5905bb9a5aa9002749704f89/radik-d5a1655d7da7811d5905bb9a5aa9002749704f89.zip?path=docs/public/evidence/mill-directory-identity',
  'https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/docs/public/green-r8-rc3/LINUX_EN.md',
  'https://github.com/0-draft/identity-deep-dive/blob/16adae435828a13f861557d9479e8d061df27af3/tracks/ietf-wimse/deep-dives/draft-ietf-wimse-aims/README.md#L47',
  'https://github.com/AAkhtanin/hedgehog-os/wiki/Home', 'https://github.com/AAkhtanin/radiolaria-radik/wiki/Home',
  'https://github.com/AAkhtanin/hedgehog-os/wiki/verify-workspace-linux',
  'https://github.com/AAkhtanin/hedgehog-os/tree/800f38c3407b3f4ec93dc943c977ffeecb614881',
  'https://github.com/AAkhtanin/hedgehog-os/blob/0012aa19568e852d68498813a90a1f8854e09fb2/docs/showcase/ephemeral_workspace_v01/anchor_verification_v01.json',
  green213.software_release.download_url, green213.software_release.documentation_url, green213.published_checksum_url,
  greenR8.software_release.release_url, greenR8.software_release.mirror_release_url,
  'https://github.com/AAkhtanin/radiolaria-radik/releases/tag/green-r8-rc3',
  ...greenR8.assets.flatMap(asset => [asset.github, asset.gitlab]),
  'https://github.com/AAkhtanin/radiolaria-radik/tree/d45533dfb1a15542032ce5201af0b181abcce328/docs/public/evidence/green-21-2-field-drs',
  'https://github.com/AAkhtanin/radiolaria-radik/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/REPORT.xml',
]);
const milestonePins = new Set(milestoneData.sources.map(source => source.url).filter(url => url.startsWith('https://gitlab.com/')));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.env.SITE_MODE === 'preview' ? 'preview' : 'production';
const dist = path.join(root, mode === 'preview' ? 'dist-preview' : 'dist');
const out = path.join(root, 'deliverables/evidence-20261210-a2', mode);
const before = path.join(root, 'deliverables/github-gitlab-links-20261109/before/dist');
const supplied = load(await readFile(path.join(root, 'src/fragments/one-request/ONE_REQUEST_CONTENT.html'), 'utf8'));
const suppliedGitLab = new Set(supplied('a[href^="https://gitlab.com/"]').toArray().map(node=>supplied(node).attr('href')));
const json = async name => JSON.parse(await readFile(name, 'utf8'));
const normal = value => String(value ?? '').replace(/\s+/g, ' ').trim();
const failures = [], occurrences = [], exclusions = [], pages = [];
let assertions = 0;
function check(pass, name, detail) {
  assertions++;
  if (!pass) failures.push({ name, ...(detail === undefined ? {} : { detail }) });
}
async function section(name, fn) {
  try { await fn(); } catch (error) { check(false, name, error.stack || String(error)); }
}
async function filesBelow(folder) {
  const result = [];
  for (const entry of await readdir(folder, {withFileTypes:true})) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) result.push(...await filesBelow(file));
    else if (entry.isFile()) result.push(file);
  }
  return result;
}
const routeFor = file => {
  const name = path.relative(dist, file).split(path.sep).join('/');
  return name === 'index.html' || name === 'index.md' ? '/' : '/' + name.replace(/index\.(html|md)$/, '');
};
const multiset = values => [...values.reduce((counts, value)=>counts.set(value,(counts.get(value)||0)+1),new Map())].sort(([a],[b])=>a.localeCompare(b));
const isRepositoryHost = url => { try {return ['github.com','raw.githubusercontent.com','gitlab.com'].includes(new URL(url).hostname);} catch {return false;} };
const exceptionFor = url => sourceLinkRegistry.exceptions.find(row=>row.original_url===url || row.github_url===url);
const strip = (value, keys) => Object.fromEntries(Object.entries(value).filter(([key])=>!keys.includes(key)));
const renderer = await createMarkdownProcessor({syntaxHighlight:false,smartypants:false});
const allFiles = await filesBelow(dist);
const htmlFiles = allFiles.filter(file=>file.endsWith('.html') && !milestoneAssetPaths.includes(path.relative(dist,file))).sort();
const preservedPaths = new Set([...oneRequestAssetPaths, ...radikAssetPaths]);
const markdownFiles = allFiles.filter(file=>file.endsWith('.md') && !preservedPaths.has(path.relative(dist,file))).sort();
const sources = (await json(path.join(dist,'read-with-ai/sources.json'))).sources;
const fieldUrls = new Set([fieldPurchase.source.url, fieldPurchase.customer_manifest_url, ...Object.values(fieldPurchase.evidence).filter(value => typeof value === 'string' && value.startsWith('https://'))]);
const sourceIds = new Map();
for (const source of sources) {
  const row = sourcePair(source.original_url || source.url);
  if (row) sourceIds.set(row.github_url,[...(sourceIds.get(row.github_url)||[]),source.id]);
}
function occurrence(row, location) {
  occurrences.push({ ...location, original_url:row.github_url, gitlab_url:row.gitlab_url,
    source_ids:sourceIds.get(row.github_url)||[], ref:row.ref, path:row.path,
    fragment:row.fragment, gitlab_fragment:row.gitlab_fragment, basis:row.basis, status:row.status });
}
// Only the signed-off reader's permalinks and the specific extra anchors in
// the interactive study and its two editorial entries are independent of the
// general repository-pair registry.
const suppliedReader = await readFile(path.join(root, 'public', studyReader), 'utf8');
check(createHash('sha256').update(suppliedReader).digest('hex') === studyFiles['Reader.md'], 'Research reader matches its approved digest');
const studyGit = 'https://github.com/AAkhtanin/radiolaria-radik/';
const studyRef = 'ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/';
const studyPins = new Set([
  ...suppliedReader.match(/https:\/\/(?:github|gitlab)\.com\/[^()"< >\s]+/g) || [],
  studyGit + 'tree/' + studyRef,
  'https://gitlab.com/radiolaria/radik/-/tree/da3545599b9da9964c2b85e256441ed494d0ae4a/docs/public/rattle-r6',
  ...['example/README_EN.md#prerequisites','MILESTONES.md#sixteen-steps-through-the-study',
    'finite/README.md?plain=1#L27-L33','finite/README.md?plain=1#L3-L16','example/intentional-error.patch',
    'EVIDENCE.md#which-case'].map(p => studyGit + 'blob/' + studyRef + p),
]);
const lawPages = [m3Home, '/milestones/'];
const studyRevision = 'dbc9b939c02f118034122a91293c0bc79214e4d2';
await section('Mathematics 3.0 observation supports on both mirrors', async () => {
  const paths = ['https://github.com/AAkhtanin/radiolaria-research-lab/tree/',
    'https://gitlab.com/radiolaria/research-lab/-/tree/'];
  check(isDeepStrictEqual(lawStudy, paths.map(prefix => prefix + studyRevision + '/notes/observation-supports')),
    'Research Lab links pin the same reviewed commit on both mirrors');
  for (const route of lawPages) {
    for (const format of ['html','md']) {
      const file = path.join(dist, route.slice(1), 'index.' + format);
      const text = await readFile(file,'utf8');
      const page = load(format === 'html' ? text : (await renderer.render(text)).code);
      const links = page('a[href]').toArray().map(n => n.attribs.href);
      check(isDeepStrictEqual(links.filter(u=>lawStudy.includes(u)),lawStudy),
        'Both study links occur once in order', {route,format});
    }
  }
});
function exception(url, location) {
  if ([studyBase, studyReader, '/evidence/', '/research/'].includes(location.page) && studyPins.has(url)) {
    exclusions.push({...location,original_url:url,reason:'Exact research reference in the supplied R6 reader or its editorial entries.',status:'RATTLE_PIN'});
    return;
  }
  if ((lawPages.includes(location.page) && lawStudy.includes(url)) ||
      (m3Routes.includes(location.page) && m3Pins.has(url)) ||
      (location.page === '/milestones/' && [...previewSource('report'),...previewSource('guide')].includes(url)) ||
      (location.page === mapBase && (m3Pins.has(url) || url === 'https://github.com/AAkhtanin/radiolaria-radik/tree/green-m3.0-preview1/docs/public/green-m3.0/research/gutenberg/lean'))) {
    check(['html','markdown'].includes(location.format), 'Pinned Green Preview release or source reference',url);
    return;
  }
  if (evidencePins.has(url) || approvedNavigation.has(url)) return;
  if (radikGitLabUrls.has(url) || fieldUrls.has(url)) {
    exclusions.push({...location, original_url:url, reason:'Exact Radik GitLab destination in the accepted Green handoff. This publication has no historical GitHub counterpart.', status:'RADIK_GITLAB_ONLY'});
    return;
  }
  if (location.page === '/understand/one-request/' && suppliedGitLab.has(url)) {
    exclusions.push({...location, original_url:url, reason:'Exact GitLab permalink supplied by the December handoff. No confirmed GitHub counterpart in the paired registry.', status:'SUPPLIED_PERMALINK'});
    return;
  }
  if (location.page === atlasBase && atlasPins.has(url)) {
    exclusions.push({...location, original_url:url, reason:'Exact architecture source at a pinned commit without an entry in the mirror registry.',status:'ATLAS_SUPPLIED_PERMALINK'});
    return;
  }
  if (milestonePins.has(url)) {
    exclusions.push({...location, original_url:url, reason:'Exact public permalink in the Milestones handoff. No confirmed GitHub counterpart in the paired registry.', status:'MILESTONE_SUPPLIED_PERMALINK'});
    return;
  }
  const row = exceptionFor(url);
  check(Boolean(row?.reason), 'Every unpaired repository URL has an exact documented exception', {url,...location});
  exclusions.push({ ...location, original_url:url, reason:row?.reason || 'UNCLASSIFIED', status:row?.status || 'EXCEPTION' });
}
function inspectPairs($, selector, location) {
  const keys = [];
  $(selector).each((index, node)=> {
    const pair = $(node), key = pair.attr('data-source-pair'), row = sourcePair(key);
    check(Boolean(row) && row.github_url === key, 'Pair marker identifies a confirmed canonical mapping', {key,...location});
    check(pair.parents('[data-source-pair]').length===0 && pair.find('[data-source-pair]').length===0, 'Pairs are not nested or duplicated', {key,...location});
    const links = pair.find('a').toArray();
    check(links.length===2, 'Each source occurrence has exactly two direct links', {key,count:links.length,...location});
    if (!row) return;
    keys.push(key);
    check(isDeepStrictEqual(links.map(a=>$(a).attr('href')),[githubNavigationHref(row.github_url),row.gitlab_url]), 'Pair uses direct GitHub first and the exact GitLab mirror', {key,...location});
    const isProjectNavigation = key === repositoryLinks.project && pair.is('.project-links') && pair.closest('.site-header,.site-footer').length === 1;
    const mirrorLabel = isProjectNavigation ? 'GitLab' : 'GitLab mirror';
    check(isDeepStrictEqual(links.map(a=>normal($(a).text())),['GitHub',mirrorLabel]), 'Platform labels are clear', {key,...location});
    const label = normal(pair.children('.repository-description').text());
    for (const [i,a] of links.entries()) {
      const link=$(a), platform=i===0?'GitHub':mirrorLabel, accessible=normal(link.attr('aria-label'));
      const name = accessible || normal(link.text());
      check(isProjectNavigation ? name === platform : name.endsWith(' — '+platform) && name.length > platform.length + 3 && (!label || name === `${label} — ${platform}`), 'Source links retain descriptive accessible names', {key,platform,name,...location});
      check(!link.is('[hidden],[disabled],[onclick],[tabindex="-1"]') && !link.closest('[hidden]').length, 'Source links remain ordinary keyboard-reachable anchors', {key,platform,...location});
    }
    occurrence(row,{...location,occurrence:index+1,description:label});
  });
  return keys;
}

await section('Complete HTML navigation and Markdown parity', async()=> {
  const editorialPages = (await json(path.join(dist,'read-with-ai/source-map.json'))).pages.length;
  check(htmlFiles.length===editorialPages+10+m3Routes.length,'All Preview pages, editorial HTML, five services and five standalone publications inspected',htmlFiles.length);
  check(markdownFiles.length===editorialPages+3+readings.length+m3Routes.length,'All Preview pages, editorial Markdown, handoff, architecture atlas, research reader and Radik guides inspected',markdownFiles.length);
  const htmlByRoute = new Map();
  for (const file of htmlFiles) {
    const route=routeFor(file), raw=await readFile(file,'utf8'), $=load(raw);
    htmlByRoute.set(route,$);
    check(pairHtmlLinks(raw)===raw,'HTML transformation is idempotent',route);
    if (route==='/workshop/work-assistant-handoff/read/') await section('Historical HTML handoff', async()=> {
      const previous=load(await readFile(path.join(before,'workshop/work-assistant-handoff/read/index.html'),'utf8'));
      check(isDeepStrictEqual($('.handoff-text').toArray().map(n=>$(n).text()),previous('.handoff-text').toArray().map(n=>previous(n).text())),'Complete handoff quoted HTML text is unchanged');
    });
    const keys=inspectPairs($,'[data-source-pair]',{page:route,format:'html'});
    let applicableAnchors=0,unpaired=0;
    $('a[href]').each((_,node)=> {
      const a=$(node),url=a.attr('href');
      check(url!==githubStatusRoute, 'No obsolete status href in served HTML', {page:route,url});
      if (a.closest('pre,code').length) return;
      if (route === '/downloads/' && isDirectPresentationAction(a)) return;
      if (a.is('[data-direct-source]')) { check(evidenceReadingUrl(url)===url,'Direct action points to its verified reading URL',{page:route,url}); return; }
      if (a.attr('data-github-origin')) exception(a.attr('data-github-origin'),{page:route,format:'html',label:normal(a.text())});
      if (sourcePair(url) || (url===githubStatusRoute && a.parents('[data-source-pair]').length)) {
        applicableAnchors++;
        const ancestors=a.parents('[data-source-pair]');
        check(ancestors.length===1,'Every applicable live anchor belongs to exactly one pair',{page:route,url});
      } else if (isRepositoryHost(url)) {unpaired++;exception(url,{page:route,format:'html',label:normal(a.text())});}
    });
    check(applicableAnchors===keys.length*2,'No extra or missing source anchors beyond the inspected pairs',route);
    pages.push({page:route,html_pairs:keys.length,body_pairs:$('.prose [data-source-pair]').length,applicable_anchors:applicableAnchors,documented_exception_anchors:unpaired,unique_pairs:new Set(keys).size});
  }
  for (const file of markdownFiles) {
    const route=routeFor(file),raw=await readFile(file,'utf8');
    check(pairMarkdownLinks(raw)===raw,'Markdown transformation is idempotent',route);
    const $=load((await renderer.render(raw)).code);
    if (route==='/workshop/work-assistant-handoff/read/') await section('Historical Markdown handoff', async()=> {
      const previous=load((await renderer.render(await readFile(path.join(before,'workshop/work-assistant-handoff/read/index.md'),'utf8'))).code);
      check(isDeepStrictEqual($('pre code').toArray().map(n=>$(n).text()),previous('pre code').toArray().map(n=>previous(n).text())),'Complete handoff quoted Markdown code is unchanged');
    });
    const keys=inspectPairs($,'[data-source-pair]',{page:route,format:'markdown'});
    const web=htmlByRoute.get(route === studyReader ? studyBase : readings.some(item => item.route === route) ? mathBase : route);
    check(Boolean(web),'Every editorial Markdown route has an HTML counterpart',route);
    if (!web) continue;
    const bodyKeys=web('.prose [data-source-pair]').toArray().map(n=>web(n).attr('data-source-pair'));
    check(isDeepStrictEqual(multiset(keys),multiset(bodyKeys)),'HTML prose and Markdown have the same source-pair multiset',{page:route,html_pairs:bodyKeys.length,markdown_pairs:keys.length});
    $.root().find('a[href]').each((_,node)=> {
      const a=$(node),url=a.attr('href');
      check(url!==githubStatusRoute, 'No obsolete status href in rendered editorial Markdown', {page:route,url});
      if (a.closest('pre,code').length) return;
      if (route === '/downloads/' && isDirectPresentationAction(a)) return;
      if (a.is('[data-direct-source]')) { check(evidenceReadingUrl(url)===url,'Direct Markdown action points to its verified reading URL',{page:route,url}); return; }
      if (sourcePair(url)) check(a.parents('[data-source-pair]').length===1,'Every applicable rendered Markdown anchor is paired',{page:route,url});
      else if (isRepositoryHost(url)) exception(url,{page:route,format:'markdown',label:normal(a.text())});
    });
    const page=pages.find(p=>p.page===route);if(page)page.markdown_pairs=keys.length;
  }
  for (const route of ['/demonstrations/wedding/','/demonstrations/supplier/','/research/incident-atlas/','/read-with-ai/','/downloads/','/downloads/source-links/']) {
    const page=pages.find(p=>p.page===route);
    check(Boolean(page) && page.body_pairs>0 && page.body_pairs===page.markdown_pairs,'Required reader journey contains paired body sources in both formats',route);
  }
});

await section('Compatible source identities and machine navigation',async()=> {
  const sourceMap=await json(path.join(dist,'read-with-ai/source-map.json'));
  await section('Historical source registry', async()=> {
    const old=(await json(path.join(before,'read-with-ai/sources.json'))).sources;
    const addedSources = [...radikRelease.sources,fieldPurchase.source,...green213.sources,...greenReleaseSources,...milestoneData.sources,...evidenceSources,...archiveSources]
      .map(source => sourceForReading(source.local_route ? { ...source, url: new URL(source.local_route, sourceMap.site_origin).href } : source));
    check(isDeepStrictEqual(sources.filter(s=>!old.some(p=>p.id===s.id)).map(s=>strip(s,['alternatives'])),addedSources),'Only the declared release, milestone, evidence and archive records are added',sources.length);
    for (const previous of old) {
      if (previous.id === 'zenodo' && previous.url === 'https://zenodo.org/records/23054590') {
        check(!sources.some(s => s.id === previous.id), 'Removed archive record stays out of the public registry');
        continue;
      }
      const current=sources.find(s=>s.id===previous.id);
      check(Boolean(current),'Source ID retained',previous.id);
      if (!current) continue;
      const expected={...previous,...(previous.local_route?{url:new URL(previous.local_route,sourceMap.site_origin).href}:{})};
      check(isDeepStrictEqual(strip(current,['alternatives']),sourceForReading(expected,sourceMap.site_origin)),'Source fields, refs and provenance preserved with active reading URL',previous.id);
      check(isDeepStrictEqual(current.alternatives,sourceAlternatives(previous.url)),'Source alternatives match the inspected shared mapping',previous.id);
      const row=sourcePair(previous.url);if(row)occurrence(row,{source:previous.id,format:'sources-json',field:'alternatives'});
    }
  });
  const emittedRegistry=await json(path.join(dist,'read-with-ai/repository-links.json'));
  check(isDeepStrictEqual(emittedRegistry,sourceLinkRegistry),'Emitted repository registry equals the inspected shared registry');
  check(sourceMap.repository_links_url===new URL('/read-with-ai/repository-links.json',sourceMap.site_origin).href,'Source map exposes repository alternatives');
  check(sourceMap.document_links_url===new URL('/downloads/source-links/index.json',sourceMap.site_origin).href,'Source map exposes document alternatives');
  for (const page of sourceMap.pages) {
    const topic=await json(path.join(dist,new URL(page.topic_url).pathname));
    check(topic.repository_links_url===sourceMap.repository_links_url && topic.document_links_url===sourceMap.document_links_url,'Topic map exposes both additive navigation indexes',page.id);
  }
});

await section('Unchanged-document pointers and declared coverage',async()=> {
  const index=await json(path.join(dist,'downloads/source-links/index.json'));
  const {site_origin:mapOrigin}=await json(path.join(dist,'read-with-ai/source-map.json'));
  const catalogue=await json(path.join(dist,'downloads/artifacts.json'));
  const $=load(await readFile(path.join(dist,'downloads/source-links/index.html'),'utf8'));
  check(index.documents.length===52,'All 52 document records have a public pointer',index.documents.length);
  check(new Set(index.documents.map(d=>d.id)).size===52,'Document IDs are unique');
  await section('Historical download registry', async()=> {
    const previous=await json(path.join(before,'downloads/artifacts.json'));
    for (const key of ['artifacts','original_publications']) {
      check(catalogue[key].length===previous[key].length,'Artifact catalogue count preserved',key);
      for (const old of previous[key]) {
        const current=catalogue[key].find(a=>a.id===old.id);
        const expected={...old,...(old.local_route?{original_url:new URL(old.local_route,mapOrigin).href}:{})};
        check(Boolean(current) && isDeepStrictEqual(strip(current||{},['alternatives','source_links_url','reading_url']),expected),'Artifact bytes/hash/origin and other existing metadata retained',old.id);
        const url=current?.source_links_url;
        check(url===`/downloads/source-links/#document-${old.id}`,'Every artifact points directly to its document index entry',old.id);
        check($(`[id="document-${old.id}"]`).length===1,'Artifact pointer resolves to exactly one document heading',old.id);
      }
    }
  });
  for (const doc of index.documents) {
    check($(`[id="document-${doc.id}"]`).length===1,'Document anchor exists exactly once',doc.id);
    check(typeof doc.coverage==='string' && doc.coverage.length>20,'Each document declares its actual coverage',doc.id);
    check(new Set(doc.links.map(l=>l.original_url || l.url)).size===doc.links.length,'Original document URL list is deduplicated',doc.id);
    for (const [i,link] of doc.links.entries()) {
      check(Array.isArray(link.locations) && link.locations.length>0 && link.locations.every(x=>typeof x==='string' && x.length>0),'Document reference has a usable location',`${doc.id}:${i}`);
      const original=link.original_url || link.url;
      const expected=sourceAlternatives(original);
      check(link.url === evidenceReadingUrl(original,mapOrigin),'Document link exposes its effective reading URL',original);
      check(isDeepStrictEqual(link.alternatives,expected),'Document alternative matches its exact original source',`${doc.id}:${i}`);
      if (expected) occurrence(sourcePair(original),{document:doc.id,format:'document-index-json',occurrence:i+1,locations:link.locations,association_basis:link.basis});
      else {check(link.exception===(exceptionFor(original)?.reason || 'No verified GitLab equivalent; original URL retained.'),'Unmapped document link gives the exact exception reason',`${doc.id}:${i}`);exception(original,{document:doc.id,format:'document-index-json'});}
    }
  }
  for (const file of ['read-with-ai/repository-links.json','downloads/source-links/index.json']) {
    check(!/\/private\/tmp\/|\/Users\/admin\//.test(await readFile(path.join(dist,file),'utf8')),'New public navigation data contains no private local input paths',file);
  }
});

const htmlOccurrences=occurrences.filter(r=>r.format==='html');
const uniquePairs=new Set(occurrences.map(r=>r.original_url));
const report={task:'Parallel GitHub / GitLab source navigation',mode,checked_at:new Date().toISOString(),result:failures.length?'FAIL':'PASS',
  assertions,passed_assertions:assertions-failures.length,failures,
  scope:'Static inspection of actual built HTML, rendered Markdown and emitted JSON. Mapping object evidence is inherited from the inspected registry. No network, browser rendering or core execution is performed by this verifier.',
  summary:{html_pages:htmlFiles.length,markdown_pages:markdownFiles.length,html_pair_occurrences:htmlOccurrences.length,html_source_anchor_occurrences:htmlOccurrences.length*2,
    html_unique_pairs:new Set(htmlOccurrences.map(r=>r.original_url)).size,all_output_mapping_occurrences:occurrences.length,all_output_unique_pairs:uniquePairs.size,
    confirmed_registry_pairs:sourceLinkRegistry.mappings.length,registry_exception_urls:sourceLinkRegistry.exceptions.length,exception_occurrences:exclusions.length,unique_exception_urls:new Set(exclusions.map(r=>r.original_url)).size},
  pages,exceptions:exclusions,registry_exceptions:sourceLinkRegistry.exceptions,
};
await mkdir(out,{recursive:true});
await writeFile(path.join(out,'navigation-validation.json'),JSON.stringify(report,null,2)+'\n');
await writeFile(path.join(out,'processed-link-occurrences.json'),JSON.stringify({schema_version:1,scope:report.scope,mode,checked_at:report.checked_at,counts:report.summary,occurrences},null,2)+'\n');
console.log(JSON.stringify({result:report.result,assertions:report.assertions,...report.summary,failures:failures.slice(0,20)},null,2));
if(failures.length)process.exitCode=1;
