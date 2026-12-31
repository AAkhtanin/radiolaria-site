import { toursBase, mapBase, source as previewSource, clientScope, base as m3Base, routes as m3Routes, originals as m3Originals, frames as m3Frames, files as m3Files, claims as m3Claims, slug as m3Slug, recordBase, pointer as m3Pointer, index as m3Index } from '../src/lib/m3-preview.mjs';
import { studyBase, studyReader, studyFiles, studyAssets, studyIndex, sceneIds } from '../src/lib/rattle-study.mjs';
import { archiveSources, references } from '../src/lib/archives.mjs';
import { mathBase, mathAssets, mathHomeMedia, mathAnchors, readings, originals as mathOriginals, mathIndex } from '../src/lib/radik-math.mjs';
import { greenR8, r8Metadata, r8Checksum } from '../src/lib/green-releases.mjs';
import { atlasBase, atlasMedia, atlasOutputs, multiRootEntryMedia } from '../src/lib/architecture-atlas.mjs';
import { readFile, readdir, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { load } from 'cheerio';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { getSitePolicy } from '../src/lib/origin.mjs';
import { validateReaderReferences, validateTopicReaderReferences, validateEmittedClaims } from '../src/lib/reader-references.mjs';
import { evidenceReadingUrl, githubStatusRoute, sourceAlternatives, sourceForReading } from '../src/lib/source-links.mjs';
import { documentLinksUrl } from '../src/lib/document-links.mjs';
import { oneRequestAssetPaths } from '../src/lib/one-request-assets.mjs';
import { radikAssets, radikAssetPaths, radikRoutes } from '../src/lib/radik-assets.mjs';
import radikRelease from '../src/data/radik-green-21-2.json' with { type: 'json' };
import uxImages from '../src/data/site-ux-images.json' with { type: 'json' };
import fieldPurchase from '../src/data/radik-field-purchase.json' with { type: 'json' };
import green213 from '../src/data/radik-green-21-3.json' with { type: 'json' };
import { currentGreen, greenChecksum, greenReleaseMetadata, greenReleases, greenReleaseSources, greenGeneratedPaths, green213 as legacyGreen, green213Checksum, green213ReleaseMetadata } from '../src/lib/green-releases.mjs';

import milestoneData from '../src/data/milestones.json' with { type: 'json' };
import { milestoneRoutes, milestoneSources, milestoneAssetPaths } from '../src/lib/milestones.mjs';

import { evidenceSources, evidencePublic, evidenceBriefs, round2Milestone } from '../src/lib/evidence.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const policy = getSitePolicy();
const dist = path.join(root, policy.outputDir);
const origin = policy.origin;
const archiveNotice = '/about/#zenodo-notice';
const removedArchive = /(?:doi\.org\/10\.5281\/zenodo\.|zenodo\.org\/records?\/)(?:23054589|23054590)\b/i;
const reportPrefix = `review/evidence-a2-${policy.mode}`;
const contentRoutes = ['/', '/vision/', '/understand/', '/demonstrations/', '/demonstrations/workspace/', '/build/', '/research/', '/about/', '/read-with-ai/', '/read-with-ai/start/', '/workshop/', '/workshop/work-assistant-handoff/', '/downloads/'];
contentRoutes.push('/downloads/source-links/', '/archives/');
contentRoutes.push('/understand/one-request/', '/understand/multiroot/');
contentRoutes.push(...radikRoutes, ...milestoneRoutes, '/evidence/');
contentRoutes.push('/demonstrations/wedding/', '/demonstrations/football/', '/demonstrations/sentinel/', '/demonstrations/testflix/', '/demonstrations/airline/', '/demonstrations/supplier/', '/demonstrations/experience/', '/demonstrations/external-drs/', '/research/incident-atlas/', '/research/geometry/', '/build/football-authorship/', '/understand/growth/', '/understand/one-kernel/');
const requiredCaseIds = ['workspace','wedding','football','sentinel','testflix','airline','supplier','experience','external-drs','incident-atlas'];
const readerRoute = '/workshop/work-assistant-handoff/read/';
const allRoutes = [toursBase,mapBase, ...m3Routes, ...contentRoutes, atlasBase, mathBase, studyBase, readerRoute, '/search/', '/sitemap/', '/404.html', githubStatusRoute];
const handoffName = 'RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt';
const handoffHash = '923094f179625462303dd70d1e84ad4482de257ed97b5375c417516fce4700f7';
const expectedAssets = ['RADIOLARIA_PRESENTATION.pdf', 'RADIOLARIA_PRESENTATION.pptx', 'RADIOLARIA_WHITEPAPER.pdf', 'RADIOLARIA_ATLAS.pdf', 'READ_RADIOLARIA.xml', 'RADIOLARIA_FULL_SOURCE_BUNDLE.zip', 'RADIOLARIA_FULL_SOURCE.xml', 'RADIOLARIA_REVIEW_BUNDLE.zip', handoffName];
const checks = [];
const metrics = {};
const html = new Map();
const markdown = new Map();
const pageByRoute = new Map();
const renderer = await createMarkdownProcessor({ syntaxHighlight: false, smartypants: false });
// Platform controls are independently checked by verify-source-links.mjs.
const normal = value => String(value ?? '').normalize('NFC').replace(/\s*GitHub\s*·\s*GitLab/g, '').replace(/\s+/g, ' ').trim();
const textOf = ($, selector) => normal($(selector).text());
const descriptiveLinkText = ($, node) => normal($(node).closest('[data-source-pair]').find('.repository-description').text() || $(node).text());
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const routeFile = route => path.join(dist, route.endsWith('/') ? `${route}index.html` : route);
const mdFile = route => path.join(dist, `${route}index.md`);
const readJSON = async file => JSON.parse(await readFile(file, 'utf8'));
async function authoredRegistry(kind) {
  const names = (await readdir(path.join(root, 'src/data'))).filter(name => new RegExp(`^task02-.+-${kind}\\.json$`).test(name)).sort();
  const rows = await readJSON(path.join(root, `src/data/${kind}.json`));
  for (const name of names) rows.push(...await readJSON(path.join(root, 'src/data', name)));
  return rows;
}
const check = (pass, name, detail = '') => checks.push({ name, pass: Boolean(pass), ...(pass || !detail ? {} : { detail }) });
async function section(name, fn) {
  try { await fn(); } catch (error) { check(false, name, error.stack || String(error)); }
}
async function inventory(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await inventory(file));
    else if (entry.isFile()) files.push(file);
    else check(false, 'Only regular files/directories in public output', path.relative(root, file));
  }
  return files;
}
function webpDimensions(bytes) {
  if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') throw new Error('Expected a WebP RIFF image');
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const kind = bytes.toString('ascii', offset, offset + 4);
    const size = bytes.readUInt32LE(offset + 4);
    const data = offset + 8;
    if (data + size > bytes.length) throw new Error('Truncated WebP chunk');
    if (kind === 'VP8X' && size >= 10) return { width: bytes.readUIntLE(data + 4, 3) + 1, height: bytes.readUIntLE(data + 7, 3) + 1 };
    if (kind === 'VP8L' && size >= 5 && bytes[data] === 0x2f) {
      const bits = bytes.readUInt32LE(data + 1);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    if (kind === 'VP8 ' && size >= 10 && bytes.subarray(data + 3, data + 6).equals(Buffer.from([0x9d, 0x01, 0x2a]))) {
      return { width: bytes.readUInt16LE(data + 6) & 0x3fff, height: bytes.readUInt16LE(data + 8) & 0x3fff };
    }
    offset = data + size + (size % 2);
  }
  throw new Error('No supported WebP dimension header');
}
function editorialText(value) {
  const $ = load(value || '', null, false);
  $('.repository-links').remove();
  return normal($.root().text()).replace(/\s+([.,;])/g, '$1');
}
const articleBlocks = ($, selector) => $(selector).find('h2,h3,p,li,td,th,pre').toArray().map(el => normal($(el).text())).filter(Boolean);
function bodyBlocks($) {
  const metadata = $('p').filter((_, el) => normal($(el).text()).startsWith('Genre: ') && normal($(el).text()).includes(policy.labels.status + ' · Updated ')).first();
  if (!metadata.length) return [];
  // Explicit serializer metadata marks the boundary; introductory prose before
  // the first section heading remains substantive and must also match.
  const fragment = load(metadata.nextAll().toArray().map(el => $.html(el)).join('\n'));
  return fragment('h2,h3,p,li,td,th,pre').toArray().map(el => normal(fragment(el).text())).filter(Boolean);
}

let map;
let artifacts;
let registry;
let claims;
let sourceClaims;
let assetManifest;
await section('Generated source map and source identities', async () => {
  sourceClaims = await authoredRegistry('claims');
  const sourceSources = await authoredRegistry('sources');
  const catalogue = await readJSON(path.join(dist, 'downloads/artifacts.json'));
  const referenceInput = { claims: sourceClaims, sources: sourceSources, artifacts: catalogue.artifacts, originalPublications: catalogue.original_publications };
  metrics.reader_reference_validation = validateReaderReferences(referenceInput);
  metrics.authored_claims_sha256 = digest(Buffer.from(JSON.stringify(sourceClaims)));
  metrics.authored_sources_sha256 = digest(Buffer.from(JSON.stringify(sourceSources)));
  check(sourceClaims.length === 37 && sourceSources.length === 125, 'Accepted authored registry retains 37 claims and 125 sources');
  map = await readJSON(path.join(dist, 'read-with-ai/source-map.json'));
  const sourceRegistry = await readJSON(path.join(dist,'read-with-ai/sources.json'));
  map.sources = sourceRegistry.sources;
  const contextSources = await readJSON(path.join(root, 'src/data/demo-card-sources.json'));
  check(contextSources.length === 1 && contextSources[0].id === 'demo-v03-wedding-paper' && contextSources[0].url === 'https://arxiv.org/html/2604.10497v3', 'Demo cards add one explicitly identified external research-context source');
  const licensingSources = await readJSON(path.join(root, 'src/data/licensing-governance-sources.json'));
  const licensingSourceURLs = {
    'lg-v01-commercial': 'https://github.com/AAkhtanin/hedgehog-os/blob/main/COMMERCIAL-LICENSING.md',
    'lg-v01-stewardship': 'https://github.com/AAkhtanin/hedgehog-os/blob/main/docs/showcase/radiolaria_os_v01/STEWARDSHIP_DRAFT.md',
    'lg-v01-accord': 'https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence',
    'lg-v01-gnu-faq': 'https://www.gnu.org/licenses/gpl-faq.en.html#DoesTheGPLAllowMoney',
  };
  check(licensingSources.length === 4 && new Set(licensingSources.map(source => source.id)).size === 4 && licensingSources.every(source => source.url === licensingSourceURLs[source.id]), 'Only four reviewed licensing/governance primary-source records are added');
  check(sourceSources.filter(s => s.id === 'zenodo' && removedArchive.test(s.url)).length === 1, 'Keep the original archive citation in the historical registry');
  const expectedWebSources = [...sourceSources.filter(s => s.id !== 'zenodo'), ...contextSources, ...licensingSources, ...radikRelease.sources, fieldPurchase.source, ...green213.sources, ...greenReleaseSources, ...milestoneSources, ...evidenceSources, ...archiveSources].map(source => sourceForReading({ ...source, url: source.local_route ? new URL(source.local_route, origin).href : source.url, alternatives:sourceAlternatives(source.url) }, origin));
  check(JSON.stringify(map.sources) === JSON.stringify(expectedWebSources), 'Website preserves source provenance and adds the field checkpoint with active reading links');
  map.claims = [];
  for (const page of map.pages) {
    const topic = await readJSON(path.join(dist,new URL(page.topic_url).pathname));
    check(topic.page.route === page.route, `Topic route resolves: ${page.id}`);
    check(topic.artifacts_url === new URL('/downloads/artifacts.json', origin).href, `Topic supplies the artifact resolution URL: ${page.id}`);
    check(typeof topic.reader_resolution === 'string' && ['artifacts', 'original_publications', 'reader_id', 'XML'].every(term => topic.reader_resolution.includes(term)), `Topic explains reader namespaces and primary format: ${page.id}`);
    validateTopicReaderReferences(topic, referenceInput);
    validateEmittedClaims(topic.claims, sourceClaims.filter(claim => claim.case === page.id));
    check(true, `Topic reader references and authored claims resolve completely: ${page.id}`);
    Object.assign(page, topic.page);
    map.claims.push(...topic.claims);
  }
  check(map.version === 'radiolaria-site-source-map-v2', 'Normalized v2 source map');
  check((await readFile(path.join(dist,'read-with-ai/source-map.json'))).length < 65536, 'Root map stays under 64 KiB with the Milestones pages');
  check(map.site_origin === origin, 'Source-map origin matches SITE_ORIGIN');
  check(map.artifacts_url === new URL('/downloads/artifacts.json', origin).href && ['artifacts_url', 'original_publications', 'reader_id', 'XML'].every(term => map.scope.includes(term)), 'Root map explains reader resolution through both catalog namespaces');
  check(Array.isArray(map.pages) && map.pages.length === contentRoutes.length, 'Source map has all required content entries');
  check(!removedArchive.test(JSON.stringify(map.sources)) && !map.sources.some(s => s.id === 'zenodo'), 'Public reading links omit the removed record');
  check(Array.isArray(map.sources) && map.sources.length > 0, 'Source registry is nonempty');
  check(new Set(map.sources.map(s => s.id)).size === map.sources.length, 'Source IDs are unique');
  for (const source of map.sources) {
    if ([...milestoneSources,...evidenceSources].some(record => record.id === source.id)) {
      check(['id', 'origin', 'url', 'source_role', 'access_state'].every(key => typeof source[key] === 'string' && source[key].length), `Complete milestone source: ${source.id}`);
      if (source.ref) check(/^[0-9a-f]{40}$/.test(source.ref) && source.path, `Full pin and source path: ${source.id}`);
      if (source.local_route) check(/^[0-9a-f]{64}$/.test(source.sha256) && source.bytes > 0, `Supplied file identity: ${source.id}`);
    } else {
      check(['id', 'origin', 'url', 'path', 'ref', 'source_role', 'source_date', 'checked_at', 'access_state'].every(key => typeof source[key] === 'string' && source[key].length), `Complete source record: ${source.id}`);
    }
    check(/^https?:\/\//.test(source.url), `Full source URL: ${source.id}`);
    if (source.local_route) check(source.url === new URL(source.local_route, origin).href, `Local source origin: ${source.id}`);
  }
  for (const page of map.pages) {
    pageByRoute.set(page.route, page);
    check(page.url === new URL(page.route, origin).href, `Machine page URL: ${page.route}`);
    check(page.markdown_url === new URL(`${page.route}index.md`, origin).href, `Machine Markdown URL: ${page.route}`);
    check(Array.isArray(page.sources) && page.sources.length > 0 && page.sources.every(id=>map.sources.some(s=>s.id===id)), `Page sources: ${page.route}`);
  }
  check(contentRoutes.every(route => pageByRoute.has(route)), 'Every required content route is represented');
  claims = await readJSON(path.join(root, 'src/data/site-claims.generated.json'));
  validateEmittedClaims(claims, sourceClaims);
  validateEmittedClaims(map.claims, sourceClaims);
  check(true, 'Generated and emitted machine claims exactly match their authored source aggregate');
});

await section('Required HTML routes and metadata', async () => {
  const titles = new Set();
  for (const route of allRoutes) {
    const source = await readFile(routeFile(route), 'utf8');
    const $ = load(source);
    html.set(route, { source, $ });
    if (route === githubStatusRoute) {
      check($('meta[http-equiv="refresh"]').attr('content')?.includes('/downloads/source-links/'), 'Static legacy source redirect has the exact target');
      continue;
    }
    check($('html').attr('lang') === 'en', `English document language: ${route}`);
    check($('h1').length === 1 && textOf($, 'h1').length > 0, `One meaningful H1: ${route}`);
    const title = textOf($, 'head > title');
    check(title.length > 0 && !titles.has(title), `Unique title: ${route}`);
    titles.add(title);
    check(($('meta[name="description"]').attr('content') || '').length > 20, `Useful description: ${route}`);
    check($('link[rel="canonical"]').attr('href') === new URL(route, origin).href, `Canonical origin and path: ${route}`);
    check(($('meta[name="robots"]').attr('content') || null) === policy.robotsMeta(route), `Explicit ${policy.mode} indexing policy: ${route}`);
    check($('meta[property="og:url"]').attr('content') === new URL(route, origin).href, `Open Graph origin and path: ${route}`);
    const ids = $('[id]').toArray().map(el => $(el).attr('id'));
    check(new Set(ids).size === ids.length, `Unique document anchors: ${route}`);
    check($('a[href="#"],a[href=""]').length === 0, `No empty navigation targets: ${route}`);
    if (route === toursBase) {
      check($('[data-pagefind-body]').length===1 && $('a[href="/"]').length>0, 'Presentation atlas is searchable and links to Home');
      for (const k of ['zh1','zh2','zh3','zh4','d1','d2','d3','d4','games','map','screens']) check($('#'+k).length===1 && $('a[href="#'+k+'"]').length>=1,'Atlas has a visible entry and direct destination',k);
    } else if (route === mapBase) {
      check($('[data-pagefind-body]').length === 1 && $('link[rel="alternate"][type="text/markdown"]').attr('href') === m3Base + 'index.md', 'Searchable Mathematics 3.0 map and companion reader');
      check($('a[href="/"]').length > 0 && $('#formulas').length === 1 && $('#market').length === 1 && $('#books').length === 1, 'Map has a site exit, a formula index and two working examples');
      check(isDeepEqualJSON(JSON.parse($('#facts').text()),m3Claims), 'The map preserves all 64 records of the release');
    } else if (route === mathBase) {
      check($('#brand[href="/"]').length === 1 && $('#toplinks a[href="/"]').length === 1, 'Mathematics has a site exit even before the interactive map loads');
      check($('[data-pagefind-body]').length === 1 && $('link[rel="alternate"]').attr('href') === mathBase + 'index.md', 'Searchable standalone mathematics map');
      const data = JSON.parse($('#data').text());
      check(Object.keys(data.m.records).length === 224 && data.sc.length === 6 && data.stories.length === 33 && Object.keys(data.titles).length === 24, 'Map, chapters, stories and R1 entries');
      check(isDeepEqualJSON(map.radik_mathematics, mathIndex(origin)), 'AI index describes both file pairs and all four readings');
      for (const item of mathOriginals) {
        const bytes = await readFile(path.join(dist,item.route));
        check(bytes.length === item.bytes && digest(bytes) === item.sha256, 'Original R1 size and digest', item.name);
      }
    } else if (route === studyBase) {
      check($('[data-pagefind-body]').length === 1 && $('link[rel="alternate"]').attr('href') === studyReader, 'Study is searchable and has a text reader');
      check(isDeepEqualJSON(map.rattle_study, studyIndex(origin)), 'Rattle public study index and source map agree');
      check($('#lab button').length === 4 && $('#experiments details.experiment').length === 8, 'Four interactive views and eight laboratory records');
      for (const [name, sha] of Object.entries(studyFiles)) {
        check(digest(await readFile(path.join(dist,studyBase,name))) === sha, 'Exact research file', name);
      }
    } else if (route === atlasBase) {
      const links = $('header .atlas-site-links a').toArray().map(node => $(node).attr('href'));
      check(links[0] === '/understand/' && links[1] === '/understand/multiroot/' && links.includes(studyBase), 'Atlas routes to Understand, MultiRoot and Rattle');
      check($('[data-pagefind-body]').length === 1, 'The Core Architecture atlas is included in English search');
      check($('link[rel="alternate"][type="text/markdown"]').attr('href') === atlasBase + 'index.md', 'Core Architecture Markdown is discoverable');
      check($('main .chapter .panel svg.map').length === 31, 'The Core Architecture atlas contains exactly 31 diagrams');
    } else {
      const navigation = $('.site-header .site-navigation');
      check(navigation.length === 1 && !navigation.is('[hidden]') &&
        !$('.site-header .menu-toggle,.site-header [aria-controls="site-navigation"]').length &&
        navigation.find('a[href="/read-with-ai/"]').length === 1 &&
        navigation.find('a[href="/downloads/"]').length === 1, `Static header shows both primary actions: ${route}`);
      check($('.site-header .project-links').length === 1 && $('.site-footer .project-links').length === 1 &&
        textOf($, `.site-footer a[href="${archiveNotice}"]`) === 'Radiolaria OS on Zenodo', `Project repositories and local Zenodo notice: ${route}`);
      check($('dialog#zenodo-notice:not([open])').length === 1 && $('#zenodo-notice .archive-close').length === 1 &&
        $('#zenodo-notice .repository-links a').length === 2, `One initially closed notice with release mirrors: ${route}`);
      const navLinks = navigation.find('.primary-navigation a').toArray().map(node => $(node).attr('href'));
      check(navLinks[0] === '/understand/' && navLinks[1] === '/understand/multiroot/' && navLinks[2] === studyBase, 'Understand, MultiRoot and Rattle lead the primary menu', route);
    }
    if (contentRoutes.includes(route) || m3Routes.includes(route)) {
      check($('[data-pagefind-body]').length === 1, `Content indexing boundary: ${route}`);
      check($('link[rel="alternate"][type="text/markdown"]').attr('href') === `${route}index.md`, `Discoverable Markdown: ${route}`);
      check($('link[rel="describedby"]').attr('href') === '/read-with-ai/source-map.json', `Discoverable source map: ${route}`);
      check(!/\b(?:lorem ipsum|coming soon|image pending|TODO|TBD)\b/i.test(textOf($, 'article .prose')), `No unfinished placeholder prose: ${route}`);
    }
  }
  metrics.html_routes = html.size;
});

await section('Green M3.0 Preview 1', async () => {
  check(isDeepEqualJSON(map.green_preview1,m3Pointer(origin)), 'Root map includes the Preview index');
  check(isDeepEqualJSON(JSON.parse(await readFile(path.join(dist,m3Base,'index.json'),'utf8')),m3Index(origin)), 'Machine map preserves the Preview record types and routes');
  for (const [name,sha] of [...Object.entries(m3Files), ...m3Frames.map(f=>[f.file,f.sha256])]) {
    check(digest(await readFile(path.join(dist,m3Base,name)))===sha, 'Approved Green Preview bytes', name);
  }
  const ledger = html.get(recordBase).$;
  const md = await readFile(mdFile(recordBase),'utf8');
  check(ledger('.m3-stage').length===19 && ledger('.m3-claim').length===64, '19 stages and 64 Preview records');
  for (const c of m3Claims) {
    const text = normal(ledger('#'+m3Slug(c.id)).text());
    check([c.statement,c.limit].every(v=>md.includes(v) && text.includes(normal(v))), 'Preview claim and limits in both formats',c.id);
  }
  for (const route of m3Routes) {
    const page=html.get(route).$;
    const short = page('[data-m3]').attr('data-m3');
    if (/^(ZH|D)[1-4]$/.test(short)) check(page(`a.m3-presentation[href="${toursBase}#${short.toLowerCase()}"]`).length >= 2,'Full presentation is linked before and after the experiment',route);
    const reader=await readFile(mdFile(route),'utf8');
    check(page(`.m3-bar a[href="${mapBase}"]`).length === 1 && reader.includes(mapBase), 'The fifth map is linked in HTML and Markdown', route);
    if (route === m3Base) check(normal(page('#download .m3-scope').text()) === clientScope && reader.includes(clientScope), 'Downloads and reader explain client differences');
    check(reader.startsWith('# '+textOf(page,'h1')+'\n') && reader.includes(route),'Readable Preview page',route);
  }
});

await section('HTML and Markdown content parity', async () => {
  for (const route of contentRoutes) {
    const raw = await readFile(mdFile(route), 'utf8');
    const rendered = await renderer.render(raw);
    const $md = load(rendered.code);
    const actual = html.get(route).$;
    markdown.set(`${route}index.md`, { raw, $: $md });
    const page = pageByRoute.get(route);
    check(Buffer.byteLength(raw) > 500, `Nonempty retained Markdown body: ${route}`);
    check(!raw.includes('<!--'), `No unresolved content marker: ${route}`);
    check(textOf($md, 'h1') === page.title && textOf(actual, 'h1') === page.title, `Same title in representations: ${route}`);
    const heroParagraphs = actual('.hero-description p').length ? actual('.hero-description p') : actual('p.hero-description');
    const shortAnswerText = route === '/' ? heroParagraphs.toArray().map(el => normal(actual(el).text())).join(' ') : textOf(actual, 'article');
    const markdownShortAnswer = route === '/' ? $md('h1').first().nextAll('p').slice(0, 2).toArray().map(el => normal($md(el).text())).join(' ') : normal(raw);
    check(markdownShortAnswer.includes(normal(page.short_answer)) && shortAnswerText.includes(normal(page.short_answer)), `Same short answer: ${route}`);
    check(normal(raw).includes(normal(page.visitor_question)), `Markdown retains visitor question: ${route}`);
    const expectedHeadings = $md('h2,h3').toArray().map(el => [el.tagName, normal($md(el).text())]);
    const actualHeadings = actual('article .prose h2,article .prose h3').toArray().map(el => [el.tagName, normal(actual(el).text())]);
    check(JSON.stringify(actualHeadings) === JSON.stringify(expectedHeadings), `Same substantive headings: ${route}`);
    const expectedBlocks = bodyBlocks($md);
    const actualBlocks = articleBlocks(actual, 'article .prose');
    check(expectedBlocks.length > 5 && JSON.stringify(actualBlocks) === JSON.stringify(expectedBlocks), `Same paragraphs, evidence, limits and sources: ${route}`, `Expected ${expectedBlocks.length} blocks; actual ${actualBlocks.length}. First mismatch ${expectedBlocks.findIndex((value, i) => value !== actualBlocks[i])}.`);
  }
  const readerMD = await readFile(mdFile(readerRoute), 'utf8');
  markdown.set(`${readerRoute}index.md`, { raw: readerMD, $: load((await renderer.render(readerMD)).code) });
  metrics.markdown_routes = markdown.size;
});

await section('Complete progressive disclosures retain visible claim scope', async () => {
  for (const route of contentRoutes) {
    const $ = html.get(route).$;
    const page = pageByRoute.get(route);
    if (route === '/evidence/') continue;
    if (milestoneRoutes.includes(route)) {
      const visible = new Set($('article a[href]').toArray().map(node => $(node).attr('href')));
      check(page.sources.every(id => {
        const source = [...milestoneSources, ...evidenceSources].find(source => source.id === id);
        return source && (visible.has(source.url) || visible.has(evidenceReadingUrl(source.url)));
      }), `Milestone references are accessible in the server HTML: ${route}`);
      continue;
    }
    const sources = $('details[data-secondary-disclosure="sources"]');
    check(sources.length === 1 && sources.is('[open]'), `Complete source disclosure starts open without JavaScript: ${route}`);
    check(sources.find('li.source-record').length === page.sources.length, `Source disclosure retains every bibliographic record: ${route}`);
    check($('#sources-and-scope').parents('details').length === 0, `Source heading remains outside disclosure: ${route}`);
    for (const node of $('details[data-secondary-disclosure]').toArray()) {
      const detail = $(node);
      check(detail.is('[open]') && detail.children('summary').length === 1, `Native disclosure has an open server state and one summary: ${route}`);
    }
    for (const claim of claims.filter(c => c.case === page.id)) {
      const heading = $(`[data-evidence-claim="${claim.id}"]`);
      const siblings = heading.nextUntil('h2,h3');
      const visible = normal(siblings.not('details').text());
      const fields = siblings.filter('details[data-secondary-disclosure="fields"]');
      check(heading.length === 1 && heading.parents('details').length === 0 && heading.text() === claim.title, `Claim title remains outside disclosure: ${claim.id}`);
      check(visible.includes(normal(claim.text)) && visible.includes(claim.record_id) && visible.includes(normal(claim.scope)) && visible.includes(normal(claim.evidence_class.replaceAll('_', ' '))), `Claim explanation, identity, class and scope remain outside disclosure: ${claim.id}`);
      check(siblings.not('details').find('a').toArray().some(node => descriptiveLinkText($,node) === `View source — ${claim.record_id}`), `Primary source remains outside disclosure: ${claim.id}`);
      check(fields.length === 1 && fields.find('li').length === claim.fields.length, `Disclosure retains exactly the recorded field rows: ${claim.id}`);
    }
  }
});

await section('Meaning and entry-route requirements', async () => {
  const vision = html.get('/vision/').$;
  for (const id of ['human-ai-symbiosis', 'work-across-devices', 'reusable-capabilities', 'computing-without-repetition', 'build-the-way-it-runs', 'the-next-use']) check(vision(`[id="${id}"]`).length === 1, `Vision anchor: ${id}`);
  for (const id of ['programming-the-intention','one-pizzeria-a-changing-day']) check(vision(`[id="${id}"]`).length === 1, `Task06 Vision anchor: ${id}`);
  const visionHeadings = vision('article .prose h2').toArray().map(el => vision(el).attr('id'));
  const insertion = visionHeadings.indexOf('programming-the-intention');
  check(insertion > 0 && visionHeadings[insertion-1] === 'human-ai-symbiosis' && visionHeadings[insertion+1] === 'work-across-devices', 'New intention section follows Human AI symbiosis and precedes Work across devices');
  const imagined = vision('#one-pizzeria-a-changing-day').nextUntil('h2');
  check(normal(imagined.text()).includes('An imagined application, not a recorded demonstration.') && imagined.find('details').length === 0, 'Pizzeria imagined label is ordinary visible text beside its example');
  check(normal(imagined.text()).includes('run today’s pizzeria under its owner’s conditions') && normal(imagined.text()).includes('compatible integration and admission before use'), 'Pizzeria continuing intention retains concrete owner conditions and integration limit');
  check(textOf(vision,'article .prose').includes('Creating a shared capability, integrating and admitting it in an owner’s installation, configuring local data and policy, and executing a particular task are separate kinds of work.'), 'Creation, admission, configuration and execution remain distinct');
  const start = html.get('/read-with-ai/start/').$;
  check(start('article .prose a[href="/vision/#programming-the-intention"]').length === 1, 'AI start directly links new continuing-intention section');
  const headings = start('article .prose h2').toArray().map(el => normal(start(el).text()));
  const purpose = headings.indexOf('Purpose and horizon');
  check(purpose >= 0 && headings[purpose + 1] === 'Reference today', 'AI start preserves adjacent purpose/horizon and present-reference sections');
  for (const route of ['/vision/', '/understand/', '/read-with-ai/start/']) {
    const text = textOf(html.get(route).$, 'article');
    check(/within (?:a |one |the )?task|inside (?:a |one |the )?task/i.test(text) && /between tasks|across tasks/i.test(text) && /ecosystem/i.test(text), `Three reuse levels remain visible: ${route}`);
  }
  for (const id of ['workspace', 'wedding', 'football', 'sentinel', 'testflix', 'airline', 'supplier', 'experience', 'external-drs']) check(html.get('/demonstrations/').$(`[id="${id}"]`).length === 1, `Demonstration direction: ${id}`);
  const prompts = await readJSON(path.join(root, 'src/data/prompts.json'));
  for (const prompt of prompts) {
    const route = prompt.id === 'handoff' ? '/workshop/work-assistant-handoff/' : '/read-with-ai/';
    check(textOf(html.get(route).$, 'article').includes(normal(prompt.text)) && normal(markdown.get(`${route}index.md`).raw).includes(normal(prompt.text)), `Visible prompt parity: ${prompt.id}`);
  }
  check(html.get('/').$('a[href="/understand/"]').length > 0 && html.get('/understand/').$('a[href="/demonstrations/workspace/"]').length > 0, 'Home → Understand → Workspace path exists');
  const fieldSource = map.sources.find(s => s.id === 'workspace-fields');
  check(html.get('/demonstrations/workspace/').$(`a[href="${fieldSource.url}"]`).length > 0, 'Workspace opens exact supporting field file');
  check(html.get('/research/').$('#reference-today').length === 1, 'Research has a stable current-reference section');
  for (const claim of claims) {
    const route = map.pages.find(p=>p.id===claim.case)?.route;
    if(!route){check(false, `Claim has route: ${claim.id}`);continue;}
    const content = textOf(html.get(route).$, 'article');
    const mdText = normal(markdown.get(`${route}index.md`).raw);
    check(content.includes(claim.record_id) && mdText.includes(claim.record_id), `Evidence record identity in both forms: ${claim.record_id}`);
    for (const field of claim.fields) {
      const value = typeof field.value === 'string' ? field.value : JSON.stringify(field.value);
      check(content.includes(field.pointer) && content.includes(value) && mdText.includes(field.pointer) && mdText.includes(value), `Claim field parity: ${claim.record_id} ${field.pointer}`);
    }
  }
});

await section('Original handoff identity and safe complete reader', async () => {
  const publicBytes = await readFile(path.join(root, 'public/downloads', handoffName));
  const distBytes = await readFile(path.join(dist, 'downloads', handoffName));
  check(publicBytes.length === 201587 && digest(publicBytes) === handoffHash, 'Public handoff matches independently supplied identity');
  check(distBytes.equals(publicBytes), 'Build preserves original handoff bytes');
  const reader = html.get(readerRoute).$;
  const nodes = reader('pre.handoff-text, .handoff-text pre');
  const text = nodes.toArray().map(el => reader(el).text()).join('');
  check(nodes.length > 0 && text === publicBytes.toString('utf8'), 'Complete reader text reconstructs original exactly');
  const $readerMD = markdown.get(`${readerRoute}index.md`).$;
  const markdownText = $readerMD('pre code').toArray().map(el => $readerMD(el).text()).join('');
  check(markdownText === publicBytes.toString('utf8'), 'Full reader Markdown preserves every source section');
  check(nodes.find('script,iframe,object,embed').length === 0, 'Quoted handoff contains no executable DOM');
  check(reader('[data-pagefind-body]').length === 0 && reader('[data-pagefind-ignore="all"]').length > 0, 'Full handoff reader explicitly excluded from search');
  check(markdown.get(`${readerRoute}index.md`).raw.includes('longer than the short AI start'), 'Long reader declares its reading scope');
  const llms = await readFile(path.join(dist, 'llms.txt'));
  const start = await readFile(mdFile('/read-with-ai/start/'));
  metrics.llms_utf8_bytes = llms.length;
  metrics.ai_start_utf8_bytes = start.length;
  metrics.handoff_bytes = publicBytes.length;
  metrics.handoff_sha256 = digest(publicBytes);
  check(llms.length > 100 && llms.length <= 32768, 'llms.txt within 32768 UTF-8 bytes');
  check(start.length > 100 && start.length <= 32768, 'AI start Markdown within 32768 UTF-8 bytes');
  for(const [label, bytes] of [['AI start',start],['llms.txt',llms]]) for(const term of ['#quantum','#semantic-changes','Amazon Braket','gpt-6-astra']) check(bytes.toString().includes(term),`${label} retains event anchor or actor: ${term}`);
  check(llms.toString().includes(origin) && !llms.toString().includes('BEGIN VERBATIM SOURCE'), 'llms.txt is a local map, not the full handoff');
});

await section('Artifact catalog consistency', async () => {
  registry = [...await readJSON(path.join(root, 'src/data/artifacts.json')), ...await readJSON(path.join(root, 'src/data/case-readers.generated.json'))];
  const output = await readJSON(path.join(dist, 'downloads/artifacts.json'));
  artifacts = Array.isArray(output) ? output : output.artifacts;
  check(Array.isArray(artifacts) && artifacts.length === 29 && registry.length === 29, 'Twenty focus files, eight release assets and one handoff');
  check(expectedAssets.every(name => artifacts.some(a => a.filename === name)), 'Required download filenames are present');
  const downloads = textOf(html.get('/downloads/').$, 'article');
  const downloadMD = markdown.get('/downloads/index.md').raw;
  const originals = await readJSON(path.join(root,'src/data/original-publications.json'));
  check(JSON.stringify(output.original_publications)===JSON.stringify(originals.map(item=>({...item,alternatives:sourceAlternatives(item.original_url),source_links_url:documentLinksUrl(item.id),reading_url:evidenceReadingUrl(item.download_url || item.original_url,origin)}))),'Original publication metadata is preserved with additive navigation');
  check(originals.length===23 && new Set(originals.map(a=>a.id)).size===23,'23 distinct original publication records');
  for(const item of originals) {
    check(item.role==='original_publication' && !item.local_route,'Original is separately linked, not mirrored: '+item.id);
    check(item.source_ids.length>0 && item.source_ids.every(id=>map.sources.some(s=>s.id===id)),'Original source IDs resolve: '+item.id);
    check(item.case_ids.every(id=>requiredCaseIds.includes(id)||id==='football-authorship'),'Original case IDs resolve: '+item.id);
    check(Number.isSafeInteger(item.bytes)&&item.bytes>0,'Original size has a basis: '+item.id);
    check(item.sha256===null || /^[a-f0-9]{64}$/.test(item.sha256),'Original hash shape: '+item.id);
    check(downloadMD.includes(evidenceReadingUrl(item.original_url)) && downloads.includes(item.filename),'Original visible in HTML and Markdown: '+item.id);
  }
  for (const item of artifacts) {
    const original = registry.find(a => a.filename === item.filename);
    check(Boolean(original), `Artifact comes from registry: ${item.filename}`);
    if (!original) continue;
    for (const key of ['purpose', 'version', 'bytes', 'media_type', 'sha256', 'hash_basis']) check(item[key] === original[key], `Artifact registry parity: ${item.filename} ${key}`);
    check(Number.isSafeInteger(item.bytes) && item.bytes > 0 && /^[a-f0-9]{64}$/.test(item.sha256), `Artifact identity shape: ${item.filename}`);
    const url = item.local_route ? new URL(item.local_route, origin).href : original.original_url;
    check(item.original_url === url, `Artifact source URL: ${item.filename}`);
    check(JSON.stringify(item) === JSON.stringify({ ...original, original_url: url, alternatives:sourceAlternatives(original.original_url),source_links_url:documentLinksUrl(original.id),reading_url:evidenceReadingUrl(original.download_url || url,origin) }), `Complete artifact record and compatible navigation: ${item.filename}`);
    const byteLabel = item.bytes.toLocaleString('en-US');
    check(downloads.includes(item.filename) && downloads.includes(byteLabel) && downloadMD.includes(item.filename) && downloadMD.includes(byteLabel), `Download names and exact byte counts visible: ${item.filename}`);
    check(item.hash_basis === (item.local_route ? 'locally_verified_bytes' : 'publisher_release_metadata'), `Honest hash basis: ${item.filename}`);
  }
});

const resolvedDocs = new Map();
async function resolveLocal(url) {
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { return null; }
  const direct = path.resolve(dist, `.${pathname}`);
  if (!direct.startsWith(`${dist}${path.sep}`) && direct !== dist) return null;
  const candidates = pathname.endsWith('/') ? [path.join(direct, 'index.html')] : [direct, path.join(direct, 'index.html'), `${direct}.html`];
  for (const file of candidates) {
    try { if ((await stat(file)).isFile()) return file; } catch { /* try the next static-file form */ }
  }
  return null;
}
let viewAnchors;
async function validateLink(value, from, kind) {
  if (!value || value === '#') { check(false, `${kind} has a real target`, `${from}: ${value}`); return; }
  if (/^(?:mailto|tel):/i.test(value)) {
    if (value.startsWith('mailto:')) check(/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+(?:\?.*)?$/.test(value), 'Valid mailto syntax', `${from}: ${value}`);
    return;
  }
  if (value.startsWith('data:')) return;
  let url;
  try { url = new URL(value, new URL(from, origin)); } catch { check(false, 'Parseable link URL', `${from}: ${value}`); return; }
  check(['http:', 'https:'].includes(url.protocol), 'No executable or unsupported URL scheme', `${from}: ${value}`);
  if (url.origin !== origin) return;
  check(!url.pathname.endsWith('.md/'), 'Markdown URLs have no trailing slash', `${from}: ${value}`);
  const file = await resolveLocal(url);
  check(Boolean(file), 'Internal target exists', `${from} → ${value}`);
  if (!file || !url.hash || !/\.(?:html|md)$/.test(file)) return;
  let $target = resolvedDocs.get(file);
  if (!$target) {
    const text = await readFile(file, 'utf8');
    $target = load(file.endsWith('.md') ? (await renderer.render(text)).code : text);
    resolvedDocs.set(file, $target);
  }
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (url.pathname === studyBase && sceneIds.includes(anchor)) {
    const script = await readFile(path.join(dist,studyBase,'study.js'),'utf8');
    check(script.includes('"slug": "' + anchor + '"'), 'Known interactive Rattle view', value);
    return;
  }
  if (url.pathname === mapBase && (/^M[0-9]$/.test(anchor) || m3Claims.some(c=>c.id===anchor))) {
    const facts = JSON.parse($target('#facts').text());
    check(/^M[0-9]$/.test(anchor) ? facts.some(c=>c.stage===anchor) : facts.some(c=>c.id===anchor), 'Known Mathematics 3.0 chapter or record', value);
    return;
  }
  if (url.pathname === mathBase) {
    viewAnchors ??= mathAnchors(JSON.parse($target('#data').text()));
    check(viewAnchors.has(anchor), 'Radik deep link resolves to a view, scene, chapter, story or rule', `${from} → ${value}`);
    return;
  }
  check($target('[id]').toArray().some(el => $target(el).attr('id') === anchor), 'Internal anchor exists', `${from} → ${value}`);
}

await section('All HTML and Markdown links, not only navigation', async () => {
  const files = await inventory(dist);
  let count = 0;
  for (const file of files.filter(file => /\.(?:html|md)$/.test(file) && ![...oneRequestAssetPaths, ...radikAssetPaths].includes(path.relative(dist,file)))) {
    const relative = '/' + path.relative(dist, file).split(path.sep).join('/');
    const from = relative.endsWith('/index.html') ? relative.slice(0, -10) : relative;
    const text = await readFile(file, 'utf8');
    const $ = load(file.endsWith('.md') ? (await renderer.render(text)).code : text);
    for (const el of $('a[href],link[href],script[src],img[src],source[src],video[src],audio[src]').toArray()) {
      await validateLink($(el).attr('href') || $(el).attr('src'), from, el.tagName);
      count++;
    }
  }
  metrics.local_and_external_link_occurrences = count;
  const sitemap = load(await readFile(path.join(dist, 'sitemap.xml'), 'utf8'), { xmlMode: true });
  const urls = sitemap('loc').toArray().map(el => sitemap(el).text());
  check(urls.length >= contentRoutes.length && new Set(urls).size === urls.length, 'XML sitemap is nonempty with unique URLs');
  for (const value of urls) {
    const url = new URL(value);
    check(url.origin === origin && allRoutes.includes(url.pathname) && !['/404.html', '/search/'].includes(url.pathname), 'Sitemap contains only implemented indexable content and sitemap pages', value);
    await validateLink(value, '/', 'sitemap');
  }
  const human = html.get('/sitemap/').$;
  check(urls.includes(new URL(mapBase,origin).href) === policy.sitemapIncludes(mapBase), 'Mathematics 3.0 map follows the XML sitemap policy');
  check([toursBase, mapBase, ...contentRoutes, ...m3Routes, atlasBase, mathBase, studyBase].every(route => human(`main a[href="${route}"]`).length > 0), 'Human sitemap contains every content page');
});

await section('Prepared image provenance and exact public asset identities', async () => {
  assetManifest = await readJSON(path.join(root, 'src/data/assets.generated.json'));
  check(assetManifest.version === 'radiolaria-task03-assets-v1' && assetManifest.source_files_unchanged === true && assetManifest.generated_artwork === false, 'Task03 uses derivatives of unchanged supplied artwork');
  check(assetManifest.sources.length === 7 && new Set(assetManifest.sources.map(s => s.id)).size === 7, 'Asset manifest preserves seven distinct supplied source identities');
  check(assetManifest.assets.length > 0 && new Set(assetManifest.assets.map(a => a.id)).size === assetManifest.assets.length && new Set(assetManifest.assets.map(a => a.local_route)).size === assetManifest.assets.length, 'Derivative asset IDs and routes are unique');
  for (const asset of assetManifest.assets) {
    check(/^\/assets\/[a-z0-9-]+\.webp$/.test(asset.local_route) && asset.filename === path.basename(asset.local_route), `Only explicitly named WebP derivatives enter public assets: ${asset.id}`);
    check(assetManifest.sources.some(source => source.id === asset.source_id && source.used), `Derivative points to a used supplied source: ${asset.id}`);
    const publicBytes = await readFile(path.join(root, 'public', asset.local_route));
    const distBytes = await readFile(path.join(dist, asset.local_route));
    const dimensions = webpDimensions(publicBytes);
    check(publicBytes.length === asset.bytes && digest(publicBytes) === asset.sha256 && distBytes.equals(publicBytes), `Derivative public/build bytes and hash: ${asset.id}`);
    check(dimensions.width === asset.width && dimensions.height === asset.height && asset.media_type === 'image/webp', `Actual derivative dimensions and media type: ${asset.id}`);
    check(!assetManifest.sources.some(source => source.sha256 === asset.sha256), `Derivative is not an unprocessed source board: ${asset.id}`);
  }
  check(assetManifest.total_derivative_bytes === assetManifest.assets.reduce((sum, asset) => sum + asset.bytes, 0), 'Derivative total byte count is exact');
  const atlasHomeMedia = new Set([
    ...atlasMedia.filter(file => /\/home(-small)?\.svg$/.test(file)),
    ...multiRootEntryMedia, ...mathHomeMedia,
  ]);
  const architectureImage = (route, source) => ['/','/understand/one-request/'].includes(route) &&
    ((oneRequestAssetPaths.includes(source?.slice(1)) && /\.(png|svg)$/.test(source)) ||
     (route === '/' && atlasHomeMedia.has(source?.slice(1))));
  const uxImage = (route, source) => uxImages.assets.find(asset => asset.path === source && asset.routes.includes(route));
  for (const [route, { $ }] of html) for (const image of $('img').toArray()) {
    const node = $(image);
    const asset = assetManifest.assets.find(asset => asset.local_route === node.attr('src'));
    const radikImage = radikRoutes.includes(route) && radikAssets.find(asset => asset.dimensions && `/${asset.path}` === node.attr('src'));
    const localIllustration = route === '/' && node.attr('src') === '/radik/assets/21.2/media/03-warehouse-recorded.png';
    const milestoneImage = milestoneRoutes.includes(route) && milestoneData.gallery.frames.find(frame => frame.site_path === node.attr('src'));
    const capture = route === m3Base && m3Frames.find(f=>node.attr('src')===m3Base+f.file);
    if (capture) check(Number(node.attr('width')) === capture.width && Number(node.attr('height')) === capture.height && node.attr('alt')?.includes(capture.caption), 'Caption and exact size for the masked Preview frame', capture.file);
    const derivative = uxImage(route, node.attr('src'));
    check(([mathBase, studyBase].includes(route) && node.attr('src') === './radiolaria.webp') || Boolean(asset || capture || radikImage || derivative || localIllustration || milestoneImage) || architectureImage(route, node.attr('src')), `Displayed image is explicitly allowlisted: ${route} ${node.attr('src')}`);
    const width = Number(node.attr('width')), height = Number(node.attr('height'));
    check(width > 0 && height > 0 && (!asset || Math.abs(width / height - asset.width / asset.height) < 0.001) && (!radikImage || (width === radikImage.dimensions[0] && height === radikImage.dimensions[1])), `Image reserves its intrinsic aspect ratio: ${route} ${node.attr('src')}`);
    check(node.attr('alt') !== undefined, `Image has a deliberate text alternative: ${route} ${node.attr('src')}`);
    if (milestoneImage) check(width === milestoneImage.width && height === milestoneImage.height, `Milestone capture dimensions: ${node.attr('src')}`);
    if (derivative) check(width === derivative.width && height === derivative.height, `UX derivative has exact intrinsic dimensions: ${node.attr('src')}`);
    for (const candidate of (node.attr('srcset') || '').split(',').filter(Boolean)) {
      const source = candidate.trim().split(/\s+/)[0];
      check(architectureImage(route, source) || uxImage(route, source) || assetManifest.assets.some(asset => asset.local_route === source), `Responsive image candidate is explicitly allowlisted: ${route} ${source}`);
    }
  }
  const home = html.get('/').$;
  const mathLink = home('#home-math-pane figure > a');
  check(mathLink.attr('href') === mathBase &&
    mathLink.find('picture img').attr('src') === '/' + mathHomeMedia[0] &&
    mathLink.find('picture source').attr('srcset') === '/' + mathHomeMedia[1],
    'The full Mathematics preview opens the interactive decision map at either width');
  for (const candidate of home('.architecture-switcher source[srcset]').toArray()) {
    const source = home(candidate).attr('srcset');
    check(architectureImage('/', source), 'Responsive homepage architecture diagram is allowlisted', source);
  }
  metrics.derivative_assets = assetManifest.assets.map(({ id, source_id, bytes, width, height, sha256 }) => ({ id, source_id, bytes, width, height, sha256 }));
});

await section('Publication allowlist and static-search outputs', async () => {
  for (const [view,scope] of [[html.get('/downloads/').$,'main '],[markdown.get('/downloads/index.md').$,'']]) {
    check(view(`${scope}a[href]`).toArray().some(el => new URL(view(el).attr('href'), origin).href === new URL(archiveNotice, origin).href), 'Downloads points to the on-demand Zenodo notice');
    check(view(`${scope}a[href]`).toArray().some(el => new URL(view(el).attr('href'),origin).pathname === '/downloads/artifacts.json'), 'Downloads links to the file registry');
  }
  for (const [route, { $ }] of html) {
    check(!$('a[href]').toArray().some(el => removedArchive.test($(el).attr('href'))), 'No active link to the removed record', route);
  }
  for (const name of ['llms.txt', 'downloads/index.md', 'about/index.md', 'read-with-ai/start/index.md', 'read-with-ai/sources.json']) {
    check(!removedArchive.test(await readFile(path.join(dist, name), 'utf8')), 'No removed archive URL in current reading material', name);
  }
  const preservedPaths = new Set([...Object.keys(studyFiles).map(name => studyBase.slice(1)+name), ...oneRequestAssetPaths, ...radikAssetPaths, ...milestoneAssetPaths, ...evidenceBriefs.map(brief => brief.href.slice(1))]);
  const timestampFiles = [
    ['archives/timestamp/Radiolaria-39.json', 12372, '1c0a61caf06e86be54b17da3f9f4f2d22760809c5808101756c6b779d3ec9fb5'],
    ['archives/timestamp/Radiolaria-39.json.ots', 4160, '458462dc92cc05c886a3a1b3e26b3d87f99fb8694663e2149f9d2c9bdf5b4daf']
  ];
  for (const [name, size, hash] of timestampFiles) {
    for (const folder of [path.join(root, 'public'), dist]) {
      const bytes = await readFile(path.join(folder, name));
      check(bytes.length === size && digest(bytes) === hash, 'Exact timestamp bytes', name);
    }
  }
  const publicAllowed = new Set([toursBase.slice(1)+'index.html', mapBase.slice(1)+'index.html', ...timestampFiles.map(([name]) => name), ...studyAssets, ...mathAssets, ...m3Originals, m3Base.slice(1)+'lab.css', m3Base.slice(1)+'index.json', ...atlasMedia, ...multiRootEntryMedia, 'robots.txt', '_headers', `downloads/${handoffName}`, ...preservedPaths,
    ...uxImages.assets.map(asset => asset.path.slice(1)),
    ...registry.filter(a => a.case_id).map(a => a.local_route.slice(1)),
    ...(assetManifest?.assets || []).map(a => a.local_route.slice(1)),
  ]);
  const distAllowed = new Set([...atlasOutputs, ...publicAllowed, 'llms.txt', 'sitemap.xml', '_redirects', 'downloads/artifacts.json', 'downloads/source-links/index.json', 'read-with-ai/repository-links.json', 'read-with-ai/source-map.json', 'read-with-ai/sources.json',
    'archives/index.json', 'archives/citations.json', ...references.map(r => r.bib.slice(1)),
    ...greenGeneratedPaths,
    ...allRoutes.map(route => path.relative(dist, routeFile(route))),
    ...[...contentRoutes, ...m3Routes, readerRoute].map(route => path.relative(dist, mdFile(route))),
    ...map.pages.map(page => new URL(page.topic_url).pathname.slice(1)),
  ]);
  const generatedStaticAsset = name => /^_astro\/[A-Za-z0-9_.-]+\.(?:js|css)$/.test(name) || /^pagefind\/(?:[A-Za-z0-9_.-]+\.(?:js|css|json|pagefind|pf_meta)|(?:index|fragment|filter)\/[A-Za-z0-9_.-]+\.(?:pf_index|pf_fragment|pf_filter))$/.test(name);
  for (const folder of [path.join(root, 'public'), dist]) {
    for (const file of await inventory(folder)) {
      const relative = path.relative(folder, file);
      check(folder === dist ? distAllowed.has(relative) || generatedStaticAsset(relative) : publicAllowed.has(relative), 'File is on the explicit publication allowlist', relative);
      check(!/(?:RADIOLARIA_SITE_WORKER_(?:PACKAGE|KICKOFF)|RADIOLARIA_WEBSITE_(?:ARCHITECTURE|EDITORIAL_ADDENDUM)|RADIOLARIA_SITE_CODEX_TASK|PRIVATE.*HANDOFF|MANAGER.*HANDOFF|\.env(?:\.|$)|(?:^|\/)\.git(?:\/|$))/i.test(relative), 'No private or working inputs in public output', relative);
      check(preservedPaths.has(relative) || (!/\.(?:zip|tar|gz|tgz|pdf|pptx|jpe?g|png)$/i.test(relative) && !/^RADIOLARIA_FULL_SOURCE/i.test(path.basename(file))), 'Only allowlisted binaries, no mirrored release binaries or full source bundles', relative);
      if (/\.(?:html|md|txt|json|js|css)$/.test(file)) {
        const text = await readFile(file, 'utf8');
        check(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}/.test(text), 'No recognizable private-key/token material', relative);
      }
    }
  }
  for (const asset of milestoneData.assets) for (const folder of [path.join(root, 'public'), dist]) {
    const raw = await readFile(path.join(folder, asset.site_path));
    check(raw.length === asset.bytes && digest(raw) === asset.sha256, 'Milestone approved asset retains its exact bytes', asset.site_path);
  }
  for (const asset of radikAssets) for (const folder of [path.join(root, 'public'), dist]) {
    const raw = await readFile(path.join(folder, asset.path));
    check(raw.length === asset.bytes && digest(raw) === asset.sha256, 'Radik approved asset retains its exact bytes', asset.path);
  }
  for (const asset of uxImages.assets) for (const folder of [path.join(root, 'public'), dist]) {
    const raw = await readFile(path.join(folder, asset.path));
    const size = webpDimensions(raw);
    check(raw.length === asset.bytes && digest(raw) === asset.sha256 && size.width === asset.width && size.height === asset.height, 'UX image matches its approved derivative manifest', asset.path);
  }
  const downloadRegistry = await readJSON(path.join(dist, 'downloads/artifacts.json'));
  check(JSON.stringify(downloadRegistry.software_releases) === JSON.stringify(greenReleases) && downloadRegistry.current_software_release_id === currentGreen.id, 'Download registry preserves prior versions and identifies R8-RC3 en.1');
  check(JSON.stringify(await readJSON(path.join(dist, currentGreen.metadata_url))) === JSON.stringify(greenReleaseMetadata), 'Versioned Green metadata is generated from the current release record');
  check(await readFile(path.join(dist, currentGreen.checksums_url), 'utf8') === greenChecksum, 'Versioned checksum uses the exact current SHA-256 and archive name');
  check(JSON.stringify(await readJSON(path.join(dist, legacyGreen.metadata_url))) === JSON.stringify(green213ReleaseMetadata), 'Historical Green 21.3 metadata stays at the versioned URL');
  check(await readFile(path.join(dist, legacyGreen.checksums_url), 'utf8') === green213Checksum, 'Historical Green 21.3 checksum stays at the versioned URL');
  const files = await inventory(path.join(dist, 'pagefind'));
  check(files.some(file => /pagefind\.js$/.test(file)) && files.some(file => /(?:\.wasm|wasm\.[^/]+\.pagefind)$/.test(file)), 'Built Pagefind JavaScript and search engine exist');
  check(files.some(file => /\.(?:pf_fragment|pf_index|pf_meta)$/.test(file)), 'Built Pagefind index is nonempty');
  const searchEntry = await readJSON(path.join(dist, 'pagefind/pagefind-entry.json'));
  check(searchEntry.languages?.en?.page_count === contentRoutes.length + 6 + readings.length + m3Routes.length, 'Pagefind indexes the English pages, maps, math guides, Rattle study and reader');
  check(html.get('/search/').$('[data-pagefind-body]').length === 0 && html.get('/sitemap/').$('[data-pagefind-body]').length === 0, 'Service pages do not enter content search');
  const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
  check(robots === policy.robotsText, `Exact deterministic ${policy.mode} robots policy`);
  const headers = await readFile(path.join(dist, '_headers'), 'utf8');
  check(headers === policy.headersText, `Exact deterministic ${policy.mode} static response headers`);
  check(/nosniff/i.test(headers) && /referrer-policy/i.test(headers), 'Security headers remain present');
  if (policy.mode === 'production') {
    const globalBlock = headers.split('\n/*\n')[1]?.split(/\n\s*\n/)[0] || '';
    check(!/X-Robots-Tag:/i.test(globalBlock), 'Production global static headers do not prohibit normal indexing');
    check(!/^Disallow:\s*\/\s*$/m.test(robots) && robots.includes('Sitemap: https://radiolaria.dev/sitemap.xml'), 'Production origin robots allows public reading with exact sitemap');
    check(/^Content-Signal: search=yes, ai-input=yes, ai-train=yes$/m.test(robots) && !/^Disallow:/mi.test(robots), 'Production permits search, AI reading and AI training under the owner policy');
  }
});

await section('Evidence, publisher sources, and Workspace verification', async () => {
  const route = '/evidence/';
  const $ = html.get(route).$;
  for (const brief of evidenceBriefs) for (const folder of [path.join(root,'public'),dist]) {
    const pdf = await readFile(path.join(folder,brief.href));
    check(pdf.length === brief.bytes && digest(pdf) === brief.sha256 && pdf.subarray(0,5).toString()==='%PDF-','Exact Evidence brief bytes',brief.href);
  }
  const catalogue = html.get('/milestones/').$;
  for (const url of [...previewSource('report'),...previewSource('guide')]) check(catalogue(`#math3-preview1 a[href="${url}"]`).length === 1, 'Preview milestone links to its research mirror', url);
  check(catalogue('#month-2026-12 .milestone-card').first().find('h3 a').attr('href') === mapBase && catalogue('#month-2026-12 .milestone-card').eq(1).find('h3 a').attr('href') === studyBase && catalogue('#month-2026-12 .milestone-card').eq(2).find('h3 a').attr('href') === '/milestones/radik-m224/' && catalogue('#month-2026-12 .milestone-card h3 a[href="/milestones/multiroot-evidence/"]').length===1 && catalogue('#month-2026-12 .milestone-card h3 a[href="/milestones/green-r8-rc3-two-macs/"]').length===1 && catalogue('#month-2026-12 .milestone-card h3 a[href="/milestones/gutenberg-ninth-box/"]').length===1 && catalogue(`#month-2026-12 #${round2Milestone.id}`).length===1 && catalogue(`#${round2Milestone.id} h3 a`).attr('href') === round2Milestone.evidenceUrl && catalogue(`#${round2Milestone.id} a[href="${round2Milestone.operatorUrl}"]`).length===1, 'Both R8 stories appear in December and Round 2 retains both links');
  for (const id of ['mill-discovery-choice', 'mill-directory-identity', 'green-linux-seller']) {
    const href = '/milestones/' + id + '/';
    check(catalogue('#month-2026-12 .milestone-card h3 a[href="' + href + '"]').length === 1, 'One December card for ' + id);
    check(html.has(href), 'Compiled story for ' + id);
  }
  for (const [name,count] of [['All',38],['Radik',23],['Core',15]]) check(catalogue(`button[data-filter="${name}"] span`).text()===String(count),`Milestone count: ${name}`);
  check(catalogue('a.mr-bookmark[href="/milestones/multiroot-evidence/"]').length === 1, 'Math bookmark points to the same milestone');
  const multiMap = html.get('/understand/multiroot/').$;
  const study = html.get(studyBase).$;
  check(html.get('/').$(`.hero-copy a.rattle-feature[href="${studyBase}"]`).length === 1, 'Home features Rattle before the maps');
  check(multiMap(`.mr-journey a[href="${studyBase}#exp-r5"]`).length === 1 && multiMap(`#network a[href="${studyBase}"]`).length === 1, 'MultiRoot opens R5 and the interactive study');
  for (const hash of ['study-steps', 'experiments', 'exp-r5']) {
    check(catalogue(`#radik-rattle a[href="${studyBase}#${hash}"]`).length === 1 && study('#' + hash).length === 1, 'Rattle milestone links to ' + hash);
  }
  for (const dest of ['/understand/', '/understand/multiroot/#network', '/milestones/#radik-rattle']) {
    check(study(`a[href="${dest}"]`).length > 0, 'Rattle links back to ' + dest);
  }
  check(multiMap('#mr-work #chart0 svg').length === 2 && multiMap('#otlp tbody tr').length === 18, 'MultiRoot includes both pizza diagrams and the 18 recorded spans');
  check(evidencePublic.records.length === 38, '38 evidenced contributions and releases');
  check(evidencePublic.records.filter(r => r.id === 'wimse-pos03-reverse-intact' && r.group === 'records' && !r.head).length === 1,
    'POS-03 retains its original anchor as a merged profile control');
  const webml = evidencePublic.records.filter(r => r.id === 'webml-evals-order-and-rounding');
  check(webml.length === 1 && webml[0].group === 'records' && !('head' in webml[0]) &&
    webml[0].event_date === '2026-12-23' && webml[0].date_basis === 'Merged' &&
    webml[0].sources.some(s => s.url === 'https://github.com/webmachinelearning/built-in-ai-evals/commit/f9aa62f996b11e0041f0ea0ff5794bc3d4517ded'),
    'WebML #1 keeps one anchor with the merged evaluator and test sources');
  check(isDeepEqualJSON(evidencePublic.page.groups.map(g => evidencePublic.records.filter(r => r.group === g.id).length), [3,27,8]),
    'Evidence groups contain three highlights, twenty-seven records and eight open contributions');
  const $md = markdown.get(route+'index.md').$;
  for (const view of [$,$md]) {
    check(view('.evidence-record').length === evidencePublic.records.length &&
      view('.evidence-record > .evidence-details').length === evidencePublic.records.length,
      'Every Evidence record has one disclosure');
    for (const group of evidencePublic.page.groups) {
      const ids = view(`#${group.id}`).closest('.evidence-group').find('.evidence-record > h3[id]')
        .toArray().map(node => view(node).attr('id'));
      check(isDeepEqualJSON(ids, evidencePublic.records.filter(record => record.group === group.id).map(record => record.id)),
        `Evidence order and anchors: ${group.id}`);
    }
    for (const record of evidencePublic.records) {
      const card=view(`h3[id="${record.id}"]`).closest('.evidence-record');
      check(card.length===1 && card.find('summary').text()==='Sources and reproducibility' && card.find('a.evidence-action').attr('href')===record.sources[0].url,`Evidence card and primary destination: ${record.id}`);
    }
  }
  const round2 = evidencePublic.records.find(record => record.id === 'aaif-round2-reference-replay');
  for (const view of [$,$md]) {
    const card = view('#aaif-round2-reference-replay').closest('article');
    check(card.find(`a[href="${round2.brief.href}"]`).text() === round2.brief.label &&
      !card.find(`a[href="${round2.previous_brief.href}"]`).length, 'Round 2 links the current brief in both formats');
    const details = card.find('details');
    check(details.find('p').first().text() === round2.details, 'Updated Round 2 account is rendered verbatim');
    const liveManifest = round2.sources.find(source => source.label === 'Live archive manifest (SHA-256)');
    check(details.find(`a[href="${liveManifest.url}"]`).text() === liveManifest.label, 'Live manifest has its own link');
    const snapshots = details.find('[data-operator-snapshot]');
    check(snapshots.length === round2.operator_snapshots.length, 'Archive history exposes all dated operator snapshots');
    for (const [i, snapshot] of round2.operator_snapshots.entries()) {
      const row = snapshots.eq(i);
      check(row.find('a').attr('href') === snapshot.source &&
        row.find('time').attr('datetime') === snapshot.publishedUTC &&
        row.find('time').text().endsWith(' UTC') &&
        isDeepEqualJSON(row.find('code').toArray().map(node => view(node).text()),
          [snapshot.archive, snapshot.manifest, snapshot.csv].filter(Boolean)),
        'Snapshot links to its announcement and preserves the complete digests', snapshot.label);
    }
    const history = details.find('[data-operator-history]');
    check(history.find('a').attr('href') === round2.operator_archive.source.url &&
      history.find('time').text() === '2026-12-09' &&
      history.text().includes(round2.operator_archive.archive_sha256) &&
      history.text().includes(round2.operator_archive.manifest_sha256),
      'Previous digests are explicitly dated as historical');
    check(details.find('p').toArray().some(node => view(node).text() === round2.pdf_note),
      'PDF v2 is identified as a historical brief');
    check(details.find('h4').filter((_, node) => view(node).text() === 'Case record format')
      .next('p').text() === round2.case_record_format.summary, 'Record format is separate from the reproduction result');
    const jumpTargets = view('.evidence-jumps a').toArray().map(a => view(a).attr('href'));
    check(isDeepEqualJSON(jumpTargets, evidencePublic.page.groups.map(g => '#' + g.id)),
      'Evidence navigation links each public group once');
    for (const id of ['aaif-prior-context-replay','agentproto-mailbox-reply-correlation']) {
      const card = view('#' + id).closest('article');
      check(card.length === 1 && card.find('.evidence-action').length === 1 &&
        card.find('p').first().text().includes(evidencePublic.records.find(r=>r.id===id)?.status || 'MISSING'),
        'Evidence shows one external source and a status for ' + id);
    }
    const ack = view('#openssf-guide-acknowledgement').closest('article');
    check(ack.find('.evidence-action').attr('href')?.includes('acknowledgements.html') &&
      ack.text().includes('David A. Wheeler') && !ack.text().includes('undefined'),
      'The guide links its acknowledgements first and retains the byline');
    const signingCard = view('#openssf-model-signing-binding').closest('article');
    const signingPR = signingCard.find('a[href="https://github.com/ossf/model-signing-spec/pull/21"]');
    check(signingPR.length === 1 && !signingPR.parents('details').length, 'Model Signing has one visible PR link');
  }
  const downloadRoute = '/radik/download/';
  for (const view of [html.get(downloadRoute).$,markdown.get(downloadRoute+'index.md').$]) {
    for (const [url,label] of [
      [currentGreen.mirror_release_url,'GitLab release page'],
      [currentGreen.mirror_download_url,'Download from GitLab'],
      [currentGreen.source_manifest_url,'Release manifest'],
    ]) {
      const anchor = view(`a[href="${url}"]`).filter((_,node) => view(node).text() === label);
      check(anchor.length === 1 && (anchor.attr('aria-label') ?? anchor.text()) === label,
        'Green release and installer destinations have distinct visible and accessible labels', label);
    }
  }
  check(isDeepEqualJSON((await readJSON(path.join(dist,'read-with-ai/source-maps/evidence.json'))).public_evidence,evidencePublic),'Public Evidence dataset is discoverable in its AI topic');
  check((await readFile(path.join(dist,'_redirects'),'utf8'))==='/github-status/ /downloads/source-links/ 301\n','Legacy URL is one permanent redirect to the source catalogue');
  check(html.get('/').$('#github-access-temporarily-unavailable').attr('href')==='https://github.com/AAkhtanin/hedgehog-os','Old Home anchor now opens the project');
  const web=html.get('/demonstrations/workspace/').$;
  check(web('#verify-on-linux').length===1 && web('a[href="https://github.com/AAkhtanin/hedgehog-os/wiki/verify-workspace-linux"]').length===1,'Linux instructions and Wiki are accessible');
  for (const route of ['/', '/understand/']) {
    const $ = html.get(route).$;
    check(isDeepEqualJSON($('.architecture-switcher-labels article > a').map((_,el)=>$(el).attr('href')).get(),
      [atlasBase, '/understand/multiroot/#network', mathBase, studyBase, mapBase]), 'Five entries with direct links in order: ' + route);
  }
  check(isDeepEqualJSON(await readJSON(path.join(dist,greenR8.metadata_url)),r8Metadata) &&
    await readFile(path.join(dist,greenR8.checksums_url),'utf8') === r8Checksum, 'Preserve the R8 package and checksum');
  check(html.get('/radik/play/').$('[data-pizzeria-download]').attr('href') === legacyGreen.download_url, 'Online Pizzeria uses 21.3-r05');
  for (const route of ['/', '/downloads/', '/radik/', '/radik/download/', '/build/']) {
    const $=html.get(route).$;
    check($('[data-green-download]').length === 1 && $('[data-green-download]').attr('href')===currentGreen.download_url,`Current installer on ${route}`);
  }
});
function isDeepEqualJSON(a,b) {return JSON.stringify(a)===JSON.stringify(b);}
await section('Bounded commercial licensing and governance context', async () => {
  const about = html.get('/about/').$;
  const commercial = about('[data-section="commercial-licensing"]');
  const commercialParagraphs = [
    'Andrii Akhtanin retains the rights to his original work on the Radiolaria core and its underlying technology (Background IP).',
    'The public packages support independent verification under their published licences.',
    'For commercial licensing, pilot integrations or R&D collaboration, contact andrii@radiolaria.dev.',
    'Alternative proprietary, OEM, embedded or enterprise terms can be discussed for rights held by the author. Any licence grant requires a separate written agreement. Existing AGPL-3.0-only licences and third-party terms remain unchanged.',
    'Technology acquisition with a defined technical handover can also be discussed. Commercial use under AGPL-3.0-only does not require a separate commercial agreement when its conditions are met.',
    'Commercial licensing basis · Stewardship draft',
  ];
  const aboutSections = about('.prose > [data-section]').toArray().map(el => about(el).attr('data-section'));
  check(commercial.length === 1 && commercial.children('h2#commercial-licensing').text() === 'Commercial licensing' && aboutSections.indexOf('commercial-licensing') === aboutSections.indexOf('authorship-and-rights') + 1 && aboutSections.indexOf('contact') === aboutSections.indexOf('commercial-licensing') + 1, 'Commercial licensing is one ordinary About section between existing rights and Contact');
  check(JSON.stringify(commercial.children('p').toArray().map(el => editorialText(about.html(el)))) === JSON.stringify(commercialParagraphs), 'Commercial contact, written-agreement boundary, existing AGPL/third-party terms and permitted commercial use retain the exact approved paragraphs');
  check(commercial.find('a[href="mailto:andrii@radiolaria.dev"]').length === 1 && normal(commercial.find('a[href="mailto:andrii@radiolaria.dev"]').text()) === 'andrii@radiolaria.dev', 'The licensing contact has a real selectable mailto address without parameters');
  for (const [label, original] of [['Commercial licensing basis', 'https://github.com/AAkhtanin/hedgehog-os/blob/main/COMMERCIAL-LICENSING.md'], ['Stewardship draft', 'https://github.com/AAkhtanin/hedgehog-os/blob/main/docs/showcase/radiolaria_os_v01/STEWARDSHIP_DRAFT.md']]) {
    const github = commercial.find(`[data-source-pair="${original}"] a[href="${original}"]`);
    check(github.length === 1 && descriptiveLinkText(about,github) === label, `Compact licensing source link: ${label}`);
  }
  const research = html.get('/research/').$;
  const governance = research('[data-section="governance-context"]');
  const governanceParagraphs = [
    'Safety commitments need controls that people can inspect: what may run, who may authorise it, and what evidence shows the outcome. A policy states the obligation; an execution system must make the relevant checks concrete.',
    'Radiolaria provides a technical basis for that work: local decision authority, scoped action permissions, cryptographic evidence and verification of recorded execution. The Incident-to-Proof Atlas connects defined failure cases to refusal boundaries and useful continuations. Source routes let reviewers inspect the mechanisms and their stated trust assumptions.',
    'The 29 September 2026 White House Accord on Super Intelligence calls for internal controls, internal review, independent external assessment and board oversight. It is a voluntary commitment, not a certification standard. Radiolaria offers mechanisms and recorded evidence relevant to selected execution controls; it does not replace independent auditors, corporate oversight or a deployment-specific compliance assessment.',
  ];
  const researchSections = research('.prose > [data-section]').toArray().map(el => research(el).attr('data-section'));
  check(governance.length === 1 && governance.children('h2#governance-context').text() === 'From governance commitments to executable controls' && researchSections.indexOf('governance-context') === researchSections.indexOf('a-better-score-cannot-buy-a-forbidden-action') + 1 && researchSections.indexOf('sources-and-scope') === researchSections.indexOf('governance-context') + 1, 'Governance context follows the final technical section and precedes Sources and scope');
  check(governance.children('p.eyebrow').length === 1 && normal(governance.children('p.eyebrow').text()) === 'Engineering interpretation · 3 October 2026' && governance.find('time[datetime="2026-10-03"]').length === 1 && map.sources.find(source => source.id === 'lg-v01-accord')?.source_date === '2026-09-29', 'Document date and website engineering-interpretation date remain explicitly distinct');
  check(JSON.stringify(governance.children('p').not('.eyebrow').toArray().map(el => editorialText(research.html(el)))) === JSON.stringify(governanceParagraphs), 'Research contains exactly the three approved governance paragraphs with voluntary/non-certification and deployment-specific limits');
  for (const [label, href] of [['Incident-to-Proof Atlas', '/research/incident-atlas/'], ['Source routes', map.sources.find(source => source.id === 'implementation-routes').url], ['White House Accord on Super Intelligence', 'https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence']]) check(governance.find(`a[href="${href}"]`).length === 1 && descriptiveLinkText(research,governance.find(`a[href="${href}"]`)) === label, `Governance context links the exact primary/evidence route: ${label}`);
  for (const [route, sectionNode, paragraphs, requiredSources] of [['/about/', commercial, commercialParagraphs, ['lg-v01-commercial', 'lg-v01-stewardship', 'lg-v01-gnu-faq']], ['/research/', governance, governanceParagraphs, ['lg-v01-accord']]]) {
    const page = pageByRoute.get(route);
    const md = markdown.get(`${route}index.md`).$;
    const editorialDate = route === '/about/' ? '2026-12-22' : '2026-12-26';
    check(page.updated_at === editorialDate && requiredSources.every(id => page.sources.includes(id)), `New section has its actual editorial date and bounded source bindings: ${route}`);
    check(paragraphs.every(text => editorialText(md.root().html()).includes(text)), `All licensing/governance wording and limits remain present in Markdown: ${route}`);
    check(sectionNode.find('details,form,input,button,iframe,script,img').length === 0, `New section is visible ordinary content without forms, hidden text or third-party embeds: ${route}`);
    check(!/commercial licence granted|automatic AGPL exemption|exclusive ownership of everything|patent-cleared|legally certified|regulator-approved|complete compliance|universal safety|is (?:a law|an executive order)/i.test(sectionNode.text()), `No automatic licence grant, universal compliance or false legal-standard status: ${route}`);
  }
  for (const [route, record] of html) if (route !== githubStatusRoute) for (const [label, href, group] of [['Commercial licensing', '/about/#commercial-licensing', '/about/'], ['Governance context', '/research/#governance-context', '/research/#reference-today']]) {
    const link = record.$(`footer a[href="${href}"]`);
    check(link.length === 1 && normal(link.text()) === label && link.parent().find(`a[href="${group}"]`).length === 1, `Exactly one ordinary footer link in its existing navigation group: ${route} ${label}`);
  }
});

await section('Task04 shared editorial content and readable event hierarchy', async () => {
  const editorial = await readJSON(path.join(root, 'src/data/editorial.json'));
  const home = html.get('/').$;
  const understand = html.get('/understand/').$;
  const formula = item => `${item.left} ≠ ${item.right}`;
  const formulaTexts = ($) => $('[data-formula]').toArray().map(el => normal($(el).text()));
  check(JSON.stringify(formulaTexts(home)) === JSON.stringify(editorial.home_formula_order.map(i => formula(editorial.formulas[i]))), 'Home uses the four shared formulas in their authored order');
  check(JSON.stringify(formulaTexts(understand)) === JSON.stringify(editorial.formulas.map(formula)), 'Understand exposes all seven shared formulas in authored order');
  for (const item of editorial.formulas) check(textOf(understand, '.formula-explanations').includes(item.explanation), 'Formula keeps its human explanation', formula(item));
  const bridge = home('[data-home-bridge]');
  const heroIntro = [
    'Radiolaria OS is a computing architecture with a working execution kernel and runtime. In Green Cockpit, Radik’s interface, you can try work that continues across models, programs and independent owners.',
    'The published reference v0.1 includes source code, contracts and recorded demonstrations—a foundation for building domain-specific systems.',
  ];
  const heroParagraphs = home('.hero-description p').length ? home('.hero-description p') : home('p.hero-description');
  check(textOf(home, 'h1') === 'Computing, assembled around intent.' && heroParagraphs.length === 1 && normal(heroParagraphs.text()) === heroIntro[0] && textOf(home, '#what-you-can-examine-today').includes('What you can examine today') && textOf(home, '.home-what-you-can-examine-today').includes(heroIntro[1]), 'Home keeps the headline, one introduction and the separate reference description');
  check(heroParagraphs.eq(0).find('strong').length === 1 && normal(heroParagraphs.eq(0).find('strong').text()) === 'Radiolaria OS is a computing architecture with a working execution kernel and runtime.', 'Home hero emphasizes only the requested first sentence');
  const homeMarkdown = markdown.get('/index.md');
  check(normal(homeMarkdown.$.text()).includes(heroIntro[0]) && homeMarkdown.raw.includes(heroIntro[1]), 'Home Markdown retains the introduction and the separate reference description');
  const homeSources = map.pages.find(page => page.route === '/')?.sources || [];
  check(['chapter-time-memory', 'authoring-how', 'architecture-lock', 'airline-showcase', 'chapter-verification', 't2-atlas-readme', 'chapter-compute', 'chapter-experience', 't2-reuse-checked', 't2-experience-ledger'].every(id => homeSources.includes(id)), 'Home V02 machine source map retains all ten reviewed mechanism-source bindings');
  const bridgeColumns = [
    { eyebrow: 'CONTINUING WORK', heading: 'Keep context. Continue the work.', body: 'Intent, inputs, results and decisions stay connected. When conditions change, Radiolaria keeps usable results and recomputes affected work. Continue the task instead of rebuilding its context across applications.', link: 'See selective recomputation →', href: '/demonstrations/workspace/' },
    { eyebrow: 'ZERO TRUST', heading: 'Cryptography. Verifiable replay.', body: 'Reasoning, permission and action stay separate. Protected secrets stay outside LLM context; owners retain independent authority. Digital signatures and hash-linked records provide a cryptographic audit trail. Offline replay checks recorded traces without repeating effects.', link: 'Examine the evidence →', href: '/research/#evidence-and-verification' },
    { eyebrow: 'COMPUTE CHOICE', heading: 'Replaceable models. Compute collapse.', body: 'Choose a compatible model for the task: smaller, stronger, or none when ordinary code is enough. Compute collapse replaces eligible repeat computation with checked reuse of a still-valid result. Permissions are checked again.', link: 'See computation reused →', href: '/demonstrations/experience/#reuse-avoids-domain-work-and-keeps-current-review' },
  ];
  check(home('h2#human-attention-should-not-be-the-glue-between-applications').length === 1 && textOf(home, 'h2#human-attention-should-not-be-the-glue-between-applications') === 'What Radiolaria changes', 'Home V02 uses its new H2 and retains the incoming-link anchor');
  check(bridge.length === 1 && bridge.children('section').length === 3, 'Home V02 has exactly three distinct mechanism columns');
  for (const [index, expected] of bridgeColumns.entries()) {
    const column = bridge.children('section').eq(index);
    const body = column.children('p').not('.eyebrow').filter((_, el) => home(el).find('a').length === 0);
    check(column.find('.eyebrow').length === 1 && normal(column.find('.eyebrow').text()) === expected.eyebrow && column.find('h3').length === 1 && normal(column.find('h3').text()) === expected.heading, `Home V02 ordered eyebrow and H3: ${expected.eyebrow}`);
    // The owner's exact supplied first body has 28 whitespace-delimited words;
    // the approximate 30–42-word guideline must not cause padding or a rewrite.
    check(body.length === 1 && normal(body.text()) === expected.body && normal(body.text()).split(/\s+/).length >= 28 && normal(body.text()).split(/\s+/).length <= 42, `Home V02 retains the concise mechanism and permission boundaries: ${expected.eyebrow}`);
    check(column.find('a').length === 1 && column.find('a').attr('href') === expected.href && normal(column.find('a').text()) === expected.link, `Home V02 exact evidence link: ${expected.eyebrow}`);
  }
  check(!bridge.find('.eyebrow').toArray().some(el => ['Before', 'With Radiolaria', 'Outcome'].includes(normal(home(el).text()))), 'Sequential Before/With/Outcome labels are removed only from the Home bridge');
  const events = home('[data-home-event]');
  check(events.length === 3 && events.find('h3').length === 3 && events.find('.event-qualifier').length === 3, 'Three main event cards retain an event and essential qualifier');
  check(events.find('details').length === 0 && ['no claim of quantum advantage', 'live-origin and captured re-execution', 'transaction effects were mock'].every(text => normal(events.text()).includes(text)), 'Strong Home facts keep their essential limits outside disclosures');
  check(home('[data-authorship-strip]').length === 1 && home('[data-authorship-strip] a[href="/build/football-authorship/"]').length === 1 && textOf(home, '[data-authorship-strip]').includes('separately accepted within a finite scope'), 'External authorship keeps a separate visible entry and acceptance boundary');
  const demoCards = await readJSON(path.join(root, 'src/data/demo-cards.json'));
  const demoIds = ['workspace', 'wedding', 'incident-atlas', 'football', 'airline', 'supplier', 'sentinel', 'testflix', 'external-drs'];
  const demoTitles = ['Ephemeral Computer', 'Wedding Seating', 'Incident-to-Proof Atlas', 'Football', 'Airline', 'Supplier', 'Landslide Sentinel', 'Testflix', 'External DRS'];
  check(JSON.stringify(demoCards.map(card => card.id)) === JSON.stringify(demoIds) && JSON.stringify(demoCards.map(card => card.title)) === JSON.stringify(demoTitles), 'Demo V03 retains the nine supplied names and order, with Atlas in the first row');
  const demoIntroLead = 'Different tasks. One kernel. One constitution.';
  const demoIntroBody = 'Each demonstration uses the Radiolaria kernel under one shared constitution for work, evidence, time and authority. Domain tasks and adapters change; these common rules remain. The examples show recurring problem patterns that can be adapted to similar tasks in other domains.';
  const demoIntro = home('.home-explore-the-demonstrations .home-section-content > p');
  check(home('h2#explore-the-demonstrations').length === 1 && textOf(home, 'h2#explore-the-demonstrations') === 'Explore the demonstrations', 'Home retains its accepted demo heading and section anchor');
  check(normal(demoIntro.eq(0).text()) === demoIntroLead && normal(demoIntro.eq(0).find('strong').text()) === demoIntroLead && normal(demoIntro.eq(1).text()) === demoIntroBody && !textOf(home, '.prose').includes('Follow the task, the work that ran and the evidence it left.'), 'V04 intro is one ordinary bold lead followed by the exact shared-kernel paragraph, replacing the old subtitle');
  check(homeMarkdown.raw.includes(`**${demoIntroLead}**\n\n${demoIntroBody}`) && ['authoring-how', 'architecture-lock'].every(id => homeSources.includes(id)), 'V04 introduction has exact Markdown parity and existing architecture/authoring sources');
  check(JSON.stringify(home('.home-demo-grid > article').toArray().map(el => home(el).attr('data-demo-card'))) === JSON.stringify(demoIds) && home('.home-demo-grid #a-resource-disappears-the-work-continues a[href="/demonstrations/workspace/"]').length === 1, 'Nine Home cards retain their ordered IDs and the useful Workspace anchor');
  const catalogue = html.get('/demonstrations/').$;
  const cases = await readJSON(path.join(root, 'src/data/cases.generated.json'));
  check(catalogue('[data-case-card]').length === 10 && JSON.stringify(catalogue('[data-case-card]').toArray().map(el => catalogue(el).attr('data-case-card'))) === JSON.stringify([...demoIds, 'experience']), 'Catalogue keeps all ten case IDs: nine shared cards plus Experience');
  for (const route of ['/', '/demonstrations/']) {
    const topic = await readJSON(path.join(dist, new URL(map.pages.find(page => page.route === route).topic_url).pathname));
    check(JSON.stringify(topic.demonstration_cards) === JSON.stringify(demoCards), `Machine topic retains complete authored card records: ${route}`);
    check(demoCards.flatMap(card => card.source_ids).every(id => topic.page.sources.includes(id)), `Every card source binding appears in the page metadata: ${route}`);
  }
  for (const expected of demoCards) {
    check(expected.source_ids.length > 0 && expected.source_ids.every(id => map.sources.some(source => source.id === id)), `Demo card resolves its actual evidence/context sources: ${expected.id}`);
    const bodyWords = normal(expected.body).split(/\s+/).length;
    // The owner's exact Wedding paragraph has 43 whitespace-separated words;
    // the 45–60-word guidance is approximate and must not pad approved prose.
    check(bodyWords >= 43 && bodyWords <= 60, `Demo card retains its substantive supplied body: ${expected.id}`);
    for (const [route, $, selector, heading] of [['/', home, `[data-demo-card="${expected.id}"]`, 'h3'], ['/demonstrations/', catalogue, `[data-case-card="${expected.id}"]`, 'h2']]) {
      const card = $(selector);
      check(card.length === 1 && card.find(heading).length === 1 && normal(card.find(heading).text()) === expected.title, `Demo card visible title and hierarchy: ${route} ${expected.id}`);
      check(card.find(`${heading} a`).length === 1 && card.find(`${heading} a`).attr('href') === expected.href && card.find('a a').length === 0, `One named primary case link without nested anchors: ${route} ${expected.id}`);
      for (const field of ['eyebrow', 'lead', 'body', 'scope']) check(card.find(`.demo-card-${field}`).length === 1 && normal(card.find(`.demo-card-${field}`).text()) === expected[field], `Complete visible card ${field}: ${route} ${expected.id}`);
      check(card.find('details').length === 0 && card.find('a').length === (route === '/' ? 1 : 3), `Card meaning and scope stay visible with only the primary link and catalogue Reader links: ${route} ${expected.id}`);
      const md = markdown.get(`${route}index.md`).$;
      const title = md(heading).filter((_, el) => normal(md(el).text()) === expected.title);
      check(title.length === 1 && title.find('a').attr('href') === expected.href && ['eyebrow', 'lead', 'body', 'scope'].every(field => normal(md.text()).includes(expected[field])), `Machine Markdown retains card title, destination and every text field: ${route} ${expected.id}`);
    }
  }
  for (const c of cases) {
    const card = catalogue(`[data-case-card="${c.id}"]`);
    check(card.length === 1 && card.find(`h2#${c.id}`).length === 1, `Catalogue retains stable heading anchor: ${c.id}`);
    if (!demoIds.includes(c.id)) check(normal(card.find('h2').text()) === c.label && normal(card.find('h3').text()) === c.title, `Existing additional catalogue entry keeps its full hierarchy: ${c.id}`);
    check(card.find('a a').length === 0 && card.find('a[href$=".xml"]').length === 1 && card.find('a[href$=".txt"]').length === 1, `Independent readable case and Reader links — ${c.id}`);
  }
  const introductions = await readJSON(path.join(root, 'src/data/demo-introductions.json'));
  check(JSON.stringify(Object.keys(introductions).sort()) === JSON.stringify(['workspace', 'wedding', 'sentinel', 'football', 'incident-atlas'].sort()), 'Only five authorized case introductions have web editorial overlays');
  for (const [id, intro] of Object.entries(introductions)) {
    const page = map.pages.find(page => page.id === id);
    check((!intro.title || page.title === intro.title) && (!intro.short_answer || page.short_answer === intro.short_answer) && intro.source_ids.every(source => page.sources.includes(source)), `Web introduction title, lead and source bindings are explicit: ${id}`);
    for (const paragraph of intro.paragraphs || []) {
      const text = normal(load((await renderer.render(paragraph)).code).text());
      check(editorialText(html.get(page.route).$('.prose').html()).includes(text) && editorialText(markdown.get(`${page.route}index.md`).$.root().html()).includes(text), `Web introduction paragraph matches HTML and Markdown: ${id}`);
    }
  }
  const workspace = html.get('/demonstrations/workspace/').$;
  check(textOf(workspace, 'article').includes('Ephemeral Workspace / EWS') && textOf(workspace, 'article').includes('not a bootable replacement for macOS'), 'Ephemeral Computer retains its historical searchable alias and existing-Host boundary');
  const wedding = html.get('/demonstrations/wedding/').$;
  check(wedding('.prose a[href="https://arxiv.org/html/2604.10497v3"]').length >= 1 && ['independent 12-guest instance is not a reproduction', 'not a claim of quantum advantage or physical quantum error correction'].every(text => textOf(wedding, '.prose').includes(text)), 'Wedding academic context is attributed and distinct from its independent hardware evidence');
  const sentinel = html.get('/demonstrations/sentinel/').$;
  check(sentinel('.prose a').toArray().some(el => descriptiveLinkText(sentinel,el) === 'Research-to-execution map' && sentinel(el).attr('href').endsWith('/research_context_v01.md')), 'Sentinel provides the named direct research-to-execution source route');
  const football = html.get('/demonstrations/football/').$;
  check(football('.prose a[href="/build/football-authorship/"]').toArray().filter(el => normal(football(el).text()) === 'Built from HOW + WHAT by an external AI; independently examined and admitted.').length === 1, 'Football has one clear authorship introduction link');
  const readers = [...artifacts, ...await readJSON(path.join(root, 'src/data/original-publications.json'))];
  check(editorial.retention.length === 8 && new Set(editorial.retention.map(item => item.id)).size === 8, 'One shared factual index with eight distinct relationships');
  for (const fact of editorial.retention) {
    check(fact.source_ids.every(id => map.sources.some(source => source.id === id)) && fact.claim_ids.every(id => claims.some(claim => claim.id === id)) && (!fact.reader_id || readers.some(reader => reader.id === fact.reader_id)), `Editorial index resolves accepted facts and Readers: ${fact.id}`);
    check((fact.supporting_routes || []).every(link => readers.some(reader => reader.id === link.reader_id && reader.case_id === link.case_id) && map.pages.some(page => page.id === link.case_id && page.route === link.route)), `Supporting editorial case/Reader destinations resolve: ${fact.id}`);
    for (const route of ['/demonstrations/', '/understand/one-kernel/', '/read-with-ai/start/']) {
      const $ = html.get(route).$;
      check(textOf($, '.prose').includes(fact.text) && $('a').toArray().some(el => $(el).attr('href') === fact.route && normal($(el).text()) === fact.label), `Shared factual index text and destination: ${route} ${fact.id}`);
    }
  }
  const search = html.get('/search/').source;
  check(/<noscript>\s*<style>[^<]*#site-search[^<]*display:\s*none/.test(search), 'No-JS search supplies a browse fallback instead of an inert form');
  check(!/Decentralised Record System|EST\.\s*2024|quantum refrigerator/i.test(home('article').text()), 'No unsupported concept-image claims enter Home');
});

await section('Static initial-resource budgets', async () => {
  const home = html.get('/').$;
  const queue = [];
  for (const el of home('script[src],link[rel="stylesheet"],link[rel="preload"],link[rel="modulepreload"],img[src],video[src],audio[src],source[src]').toArray()) queue.push(home(el).attr('src') || home(el).attr('href'));
  // Count every responsive candidate conservatively; a browser selects one.
  for (const el of home('[srcset]').toArray()) for (const candidate of home(el).attr('srcset').split(',')) queue.push(candidate.trim().split(/\s+/)[0]);
  const seen = new Set();
  const resources = [{ path: '/index.html', bytes: Buffer.byteLength(html.get('/').source), gzip_bytes: gzipSync(html.get('/').source).length, type: 'html' }];
  while (queue.length) {
    const value = queue.shift();
    if (!value || value.startsWith('data:')) continue;
    const url = new URL(value, origin);
    check(url.origin === origin, 'Home loads no third-party initial resource', value);
    if (url.origin !== origin || seen.has(url.pathname)) continue;
    seen.add(url.pathname);
    check(!/pagefind|\.(?:pdf|zip|xml|pptx)$/i.test(url.pathname), 'Home does not eagerly load search or documents', url.pathname);
    const file = await resolveLocal(url);
    if (!file) { check(false, 'Initial resource exists', url.pathname); continue; }
    const bytes = await readFile(file);
    const type = path.extname(file).slice(1);
    resources.push({ path: url.pathname, bytes: bytes.length, gzip_bytes: gzipSync(bytes).length, type });
    if (type === 'css') {
      for (const match of bytes.toString().matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) queue.push(new URL(match[1], url).href);
    }
    if (type === 'js') {
      // Static module imports only; dynamic imports are lazy by definition.
      for (const match of bytes.toString().matchAll(/(?:\bimport\s*(?:[^;]*?\sfrom\s*)?|\bexport\s+[^;]*?\sfrom\s*)["']([^"']+)["']/g)) queue.push(new URL(match[1], url).href);
    }
  }
  const inlineJS = home('script:not([src]):not([type="application/ld+json"])').toArray().map(el => home(el).text()).join('\n');
  const jsGzip = resources.filter(r => r.type === 'js').reduce((sum, r) => sum + r.gzip_bytes, 0) + (inlineJS ? gzipSync(inlineJS).length : 0);
  const totalGzip = resources.reduce((sum, r) => sum + r.gzip_bytes, 0);
  const totalRaw = resources.reduce((sum, r) => sum + r.bytes, 0);
  metrics.initial_resources = resources;
  metrics.main_js_gzip_bytes = jsGzip;
  metrics.initial_resource_gzip_bytes = totalGzip;
  metrics.initial_resource_raw_bytes = totalRaw;
  metrics.budget_method = 'Conservative static HTML resource declarations including every srcset candidate, plus CSS URL and static JS-import closure; gzip level default. Separate from actual HTTP transfer measurements and field Core Web Vitals.';
  check(jsGzip <= 100 * 1024, 'Main JavaScript <=100 KiB gzip');
  check(totalGzip <= 1_000_000, 'Initial resources <=1 MB gzip');
  check(totalRaw <= 1_000_000, 'Initial resources also <=1 MB before compression');
});

await section('Published website preservation, legacy anchors, facts and case Readers', async () => {
  const preservation = JSON.parse(execFileSync('python3', ['scripts/verify-one-request.py'], {cwd:root,encoding:'utf8'}));
  await section('Task06 historical anchors', async () => {
    const baseline = await readJSON(path.join(root,'review/task06-baseline-anchors.json'));
    check(Object.keys(baseline.routes).length === 30, 'Task06 uses the complete actual Task04 30-route anchor baseline');
    for(const [route, old] of Object.entries(baseline.routes)) for(const id of old.ids) check(html.get(route)?.$(`[id="${id}"]`).length === 1, `Retained Task04 anchor: ${route}#${id}`);
    metrics.baseline_anchor_comparison = 'PASS: recorded actual Task04 before anchors retained';
  });
  for(const id of ['semantic-changes','quantum']) check(html.get('/demonstrations/wedding/').$(`[id="${id}"]`).length===1, `Wedding stable anchor ${id}`);
  for(const [route, value] of html) for(const a of value.$('.table-of-contents a[href^="#"]').toArray()) check(value.$(`[id="${value.$(a).attr('href').slice(1)}"]`).length===1, `TOC target: ${route} ${value.$(a).text()}`);
  const cases = await readJSON(path.join(root,'src/data/cases.generated.json'));
  check(preservation.result === 'PASS', 'Immutable accepted evidence, current Reader fields and available before comparison');
  metrics.task06_preservation = { result: preservation.result, before: preservation.before, completion_status: preservation.completion_status, immutable_files: preservation.immutable_files.length, payloads: preservation.reader_payloads.length, report: `review/evidence-a2-${policy.mode}-one-request-preservation.json` };
  metrics.reader_serialization_delta = preservation.reader_payloads.filter(row => row.changed).map(row => ({id: row.id, before: row.before, after: row.after}));
  check(JSON.stringify(cases.map(c=>c.id).sort())===JSON.stringify([...requiredCaseIds].sort()),'Exact ten focus case IDs');
  const expectations = {
    wedding:['Rigetti','Cepheus-1-108Q','Braket','Gemini','W3','W4','33','42','1000','63','31','local_repair','SR3','USED'],
    workspace:['EWS3R2','ALREADY_EXITED','-9','16000','SILENT_CONTINUE','250'],
    football:['30','63','70','OFFER_READY','BOOK','REVOKED'],
    sentinel:['LS2R2','CONTROLLED_BARRIER_STUB','research','150'],
    testflix:['V09','V10','renewal','PLAYING'],
    airline:['12','bank','mock'], supplier:['6','BLOCKED','HELD','MIXED'],
    experience:['9','4/3','3/4','N4-04'], 'external-drs':['E','B','C','revocation'],
    'incident-atlas':['20','15','five','seven','consumer']
  };
  for(const c of cases) {
    const document=normal(markdown.get(`${c.route}index.md`).raw);
    for(const term of expectations[c.id]) check(document.toLowerCase().includes(term.toLowerCase()),`Independent case fact: ${c.id} ${term}`);
    const readers=artifacts.filter(a=>a.case_id===c.id);
    check(readers.length===2 && readers.some(a=>a.media_type==='application/xml') && readers.some(a=>a.media_type.startsWith('text/plain')),'XML/TXT pair: '+c.id);
    for(const a of readers){const bytes=await readFile(path.join(dist,a.local_route));check(bytes.length===a.bytes && digest(bytes)===a.sha256,'Actual focus bytes/hash: '+a.id);check(bytes.equals(await readFile(path.join(root,'public',a.local_route))),'Public/build focus bytes match: '+a.id);}
  }
  const parsed=JSON.parse(execFileSync('python3',['scripts/verify-readers.py'],{cwd:root,encoding:'utf8'}));
  check(parsed.result==='PASS','Real XML parser and XML/TXT semantic parity');
  metrics.reader_validation=parsed;
});

await section('Private input markers including Pagefind fragments', async () => {
  const privateMarkers=['PRIVATE_MISTRAL_DIALOGUE','01_TASK02_MASTER_BRIEF','02_MISTRAL_READING_GENESIS','RADIOLARIA_SITE_CODEX_TASK_02','RADIOLARIA_SITE_TASK02_WALKER','RADIOLARIA_SITE_CODEX_TASK_03','RADIOLARIA_SITE_TASK03_PACKAGE','RADIOLARIA_SITE_CODEX_TASK_04','RADIOLARIA_SITE_CODEX_TASK_06','RADIOLARIA_SITE_WALKER_TASK06','approved-layout.png','749028 bytes','4307 строк','/Users/admin/','/private/tmp/radiolaria-task'];
  const publicFiles=await inventory(dist);
  for(const file of publicFiles){
    let bytes=await readFile(file);
    if(/\.pf_fragment$/.test(file) && bytes[0]===0x1f && bytes[1]===0x8b)bytes=gunzipSync(bytes);
    if(/\.(html|md|txt|json|xml|js|pf_fragment)$/.test(file)){
      const text=bytes.toString('utf8');
      if (/\.(html|js)$/.test(file)) check(!/\b__VITE_PRELOAD__\b/.test(text), 'No unresolved Vite preload marker: '+path.relative(dist,file));
      check(!privateMarkers.some(m=>text.includes(m)),'No private markers: '+path.relative(dist,file));
      if (policy.mode === 'production') {
        check(!/https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?=[:/\s"'<]|$)/i.test(text), 'No workstation website URLs in production: '+path.relative(dist,file));
        check(!/Local review draft|Updated local draft|Local editorial candidate/.test(text), 'No obsolete draft status in production: '+path.relative(dist,file));
      }
    }
  }
});

const failed = checks.filter(check => !check.pass);
const report = {
  result: failed.length ? 'FAIL' : 'PASS',
  site_origin: origin,
  site_mode: policy.mode,
  output_dir: policy.outputDir,
  edition: policy.edition,
  checked_at: new Date().toISOString(),
  scope: 'Local static build, content parity, routes, evidence identity and declared-resource inspection. HTTP status, actual search results and visual/keyboard checks are separate browser checks.',
  totals: { assertions: checks.length, passed: checks.length - failed.length, failed: failed.length },
  metrics,
  failures: failed,
  checks: checks.map(({ name, pass }) => ({ name, pass })),
  not_run: ['External link bulk validation', 'Runtime/evidence/provider execution', 'Cloudflare response-header application', 'Field Core Web Vitals', 'HTTP/search/visual checks in this script'],
};
await mkdir(path.join(root, 'review'), { recursive: true });
await writeFile(path.join(root, `${reportPrefix}-build-validation.json`), JSON.stringify(report, null, 2) + '\n');
console.log(`${report.result}: ${checks.length - failed.length}/${checks.length} assertions; ${html.size} HTML routes; ${markdown.size} Markdown routes.`);
console.log(`AI start ${metrics.ai_start_utf8_bytes ?? '?'} bytes; llms.txt ${metrics.llms_utf8_bytes ?? '?'} bytes; main JS gzip ${metrics.main_js_gzip_bytes ?? '?'} bytes.`);
for (const failure of failed.slice(0, 25)) console.error(`FAIL ${failure.name}${failure.detail ? ': ' + failure.detail : ''}`);
if (failed.length > 25) console.error(`${failed.length - 25} more failures in ${reportPrefix}-build-validation.json.`);
process.exitCode = failed.length ? 1 : 0;

if (!failed.length) {
  const files = {};
  for (const file of (await inventory(dist)).sort()) { const bytes=await readFile(file); files[path.relative(dist,file)]={bytes:bytes.length,sha256:digest(bytes)}; }
  await writeFile(path.join(root,`${reportPrefix}-payload-manifest.json`),JSON.stringify({task:'Task06',mode:policy.mode,origin,output_dir:policy.outputDir,edition:policy.edition,checked_at:new Date().toISOString(),files},null,2)+'\n');
}
