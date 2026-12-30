import { readFileSync } from 'node:fs';
import data from '../data/milestones.json' with { type: 'json' };
import { round2Milestone } from './evidence.mjs';
import { studyBase, studyTitle } from './rattle-study.mjs';

import { toursBase, mapBase, base as marketBase, recordBase, source as previewSource } from './m3-preview.mjs';

const math3Milestone = {
  id: 'math3-preview1', date: '2026-12-30', date_label: 'Published',
  track: 'Radik', scope: 'Mathematics 3.0 · Developer preview',
  title: 'Green M3.0 Preview 1 · How much do we need to know?', evidenceUrl: mapBase,
  summary: 'The cheapest price can stay the same while the list of winners changes. Change the goal and see why Green may need one more answer. Follow the decision from a printing quote to the training market.'
};

const rattleMilestone = {
  id: 'radik-rattle', date: '2026-12-26', date_label: 'Published',
  track: 'Radik', scope: 'Formal verification with Rattle and AnTT',
  title: studyTitle, evidenceUrl: studyBase,
  summary: 'Two reports traded places. The count stayed right, but the wrong case closed. Rattle caught the swap. A second experiment kept the right case and traced its evidence to a cancelled attempt.'
};

const catalogueRoute = '/milestones/';
const liveRoute = '/milestones/green-21-3-live-questions/';
const traceRoute = liveRoute + 'trace/';
const supportingRoute = '/milestones/supporting-records/';
const route = item => catalogueRoute + item.id + '/';
const catalogue = new Map(data.catalogue.map(item => [item.id, item]));
const sources = new Map(data.sources.map(source => [source.id, source]));
const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dayLabel = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const date = value => new Date(value + 'T00:00:00Z');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const dateMark = item => item.date ? `<time datetime="${item.date}">${dayLabel.format(date(item.date))}</time> <span>${escape(item.date_label)}</span>` : 'Date unrecorded';
const sourceLink = (source, title = source.title) => `<a href="${escape(source.url)}">${escape(title)}</a>`;
const readAsset = path => JSON.parse(readFileSync(process.cwd() + '/public' + path, 'utf8'));
const filters = (options, noun) => `<div class="milestone-filter" data-milestone-filter hidden>
<div role="group" aria-label="Filter ${noun}">${options.map(([name, total], index) => `<button type="button" data-filter="${name}" aria-pressed="${index === 0}">${name} <span>${total}</span></button>`).join('')}</div>
<p role="status" aria-live="polite">${options[0][1]} ${noun}</p>
</div>`;

function figure(frame, headingLevel) {
  return `<figure class="milestone-frame">
<h${headingLevel}>${escape(frame.title_en)}</h${headingLevel}>
<p class="milestone-device">${escape(frame.device_label)}</p>
<a href="${frame.site_path}" aria-label="Open full-size image: ${escape(frame.title_en)}"><img src="${frame.site_path}" width="${frame.width}" height="${frame.height}" alt="${escape(frame.alt_en)}" loading="lazy" decoding="async"></a>
<figcaption>${escape(frame.caption_en)} <a href="${frame.site_path}" aria-label="Open full-size public copy: ${escape(frame.title_en)}">Open full-size public copy</a></figcaption>
</figure>`;
}

function catalogueBody() {
  const entries = [...data.catalogue, round2Milestone, rattleMilestone, math3Milestone].sort((a,b) => b.date.localeCompare(a.date));
  const months = Map.groupBy(entries, item => item.date.slice(0, 7));
  const preview = data.gallery.frames[0];
  const options = [['All', entries.length], ...['Radik', 'Core'].map(track => [track, entries.filter(item => item.track === track).length])];
  return `<p><a href="${supportingRoute}">Supporting records</a> cover earlier trials, corrections and releases connected to these stories.</p>

<a class="mr-bookmark" href="/milestones/multiroot-evidence/">
  <svg viewBox="0 0 66 66" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g fill="#5542a5"><circle cx="12" cy="10" r="5"/><circle cx="12" cy="25" r="5"/><circle cx="12" cy="40" r="5"/></g><g fill="#10665c"><circle cx="33" cy="10" r="5"/><circle cx="33" cy="25" r="5"/><circle cx="33" cy="40" r="5"/><circle cx="33" cy="55" r="5"/></g><g fill="#99501c"><circle cx="54" cy="25" r="5"/><circle cx="54" cy="55" r="5"/></g><path d="M7 55h10M49 10h10M49 40h10" stroke="#9e97b8" stroke-width="2.5" stroke-linecap="round"/></svg>
  <span><span class="mr-b-name">MultiRoot · Mathematics</span><span class="mr-b-title">What survives the loss of one export?</span></span>
  <span class="mr-b-formula">min(2, 3, 2, 2) = 2 &gt; 1</span><span class="mr-b-arrow" aria-hidden="true">→</span>
</a>

${filters(options, 'milestones')}

${[...months].map(([month, items]) => `<div class="milestone-month" data-filter-group id="month-${month}">
<h2>${monthLabel.format(date(month + '-01'))}</h2>
${items.map(item => `<article class="milestone-card" data-filter-item="${item.track}"${item.evidenceUrl ? ` id="${item.id}"` : ''}>
<p class="milestone-date">${dateMark(item)}</p>
<div>
<p class="milestone-device">${item.track} · ${escape(item.scope)}</p>
<h3><a href="${item.evidenceUrl || route(item)}">${escape(item.title)}</a></h3>
<p>${escape(item.summary)}</p>
${item.id === 'radik-m224' ? `<p><strong>139 albums. Can we make the budget?</strong> Seven boxes are full. Six albums still need to travel. That last box changes the shipping bill. See how the team checked its quote with six training euros to spare.</p>
<p><a href="/understand/radik-math/#stage-22b">Follow the quote</a> · <a href="/understand/radik-math/#math-packing">Change the print run</a> · <a href="/understand/radik-math/#history">Explore all 24 chapters</a></p>` : ''}
${item.id === 'green-21-2-three-macs' ? `<a href="${route(item)}#participant-views" class="milestone-card-image"><img src="${preview.site_path}" alt="${escape(preview.alt_en)}" width="${preview.width}" height="${preview.height}" loading="lazy" decoding="async"></a>` : ''}
<p class="milestone-actions">${item.id === math3Milestone.id
  ? `<a href="${toursBase}">Presentation atlas</a> <a href="${marketBase}">Try the market</a> <a href="${marketBase}#studies">8 experiments</a> <a href="${recordBase}">19 stages and 64 records</a> <a href="${marketBase}#download">Installation</a> <a href="${marketBase}#offline-lab">Offline lab</a> <a href="${recordBase}#files">XML and JSON</a> <a href="${previewSource('guide')[0]}">README on GitHub</a> <a href="${previewSource('guide')[1]}">README on GitLab</a> <a href="${previewSource('report')[0]}">Research on GitHub</a> <a href="${previewSource('report')[1]}">Research on GitLab</a>`
  : item.id === rattleMilestone.id
  ? `<a href="${studyBase}#study-steps">16 research steps</a> <a href="${studyBase}#experiments">8 experiments</a> <a href="${studyBase}#exp-r5">MultiRoot · R5 proof</a>`
  : item.evidenceUrl
  ? `<a href="${item.evidenceUrl}">Inspect the evidence</a> ${sourceLink({url:item.operatorUrl}, 'Operator report')}`
  : `<a href="${route(item)}" aria-label="Read the milestone: ${escape(item.title)}">Read the milestone</a> ${sourceLink(sources.get(item.sources[0]), 'Inspect the evidence')}`}</p>
</div>
</article>`).join('\n')}
</div>`).join('\n\n')}`;
}

function evidence(ids) {
  return `<ul class="milestone-evidence">
${ids.map(id => {
    const source = sources.get(id);
    const provenance = source.ref ? 'Pinned publication source' : source.local_route ? 'Supplied record · received 4 December 2026' : 'Publisher release page';
    return `<li id="source-${id}">${sourceLink(source)} <span>${provenance}</span>
${source.ref || source.sha256 ? `<details><summary>Source identity</summary><dl>
${source.ref ? `<dt>Commit</dt><dd><code>${source.ref}</code></dd>` : ''}
${source.path ? `<dt>Path</dt><dd><code>${escape(source.path)}</code></dd>` : ''}
${source.sha256 ? `<dt>SHA-256</dt><dd><code>${source.sha256}</code></dd>` : ''}
${source.bytes ? `<dt>Size</dt><dd>${source.bytes} bytes</dd>` : ''}
</dl></details>` : ''}</li>`;
  }).join('\n')}
</ul>`;
}

function supportingBody() {
  return data.supporting.map(item => `<section class="milestone-support-record">
<h2 id="${item.id}">${escape(item.title)}</h2>
<p class="milestone-device">${dateMark(item)} · ${item.track}</p>
<p>${escape(item.summary)}</p>
<p>Part of <a href="${route(catalogue.get(item.parent))}">${escape(catalogue.get(item.parent).title)}</a></p>
<ul>${item.sources.map(id => `<li>${sourceLink(sources.get(id))}</li>`).join('')}</ul>
</section>`).join('\n\n');
}

const traceAssets = data.assets.filter(asset => asset.site_path.endsWith('.otlp.json'));
function traceBody() {
  const trace = readAsset(traceAssets[0].site_path);
  const spans = trace.resourceSpans.flatMap(resource => {
    const name = resource.resource.attributes.find(attribute => attribute.key === 'service.name').value.stringValue;
    const service = { 'radik.customer':'Customer', 'radik.bank':'Bank', 'radik.kitchen':'Kitchen' }[name];
    if (!service) throw new Error(`Unexpected purchase trace service: ${name}`);
    return resource.scopeSpans.flatMap(scope => scope.spans.map(span => ({
      name: span.name, service, id: span.spanId, parent: span.parentSpanId,
      start: BigInt(span.startTimeUnixNano), end: BigInt(span.endTimeUnixNano),
    })));
  }).sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
  const base = spans[0].start;
  const options = [['All', spans.length], ...['Customer', 'Bank', 'Kitchen'].map(service => [service, spans.filter(span => span.service === service).length])];
  return `## Recorded purchase spans

Start is relative to the earliest start recorded in the export, \`${base}\` Unix nanoseconds. These are observations from one purchase. The client recorded its directory request. The export has no separate directory-service (DRS) server span and does not include the nine earlier model calls. Use the timings to follow this purchase; they do not establish performance across runs.

${filters(options, 'spans')}

<div class="table-scroll milestone-trace" role="region" tabindex="0" aria-label="Recorded purchase spans">
<table><caption>All 18 purchase spans</caption><thead><tr><th scope="col">Operation</th><th scope="col">Service</th><th scope="col">Span ID</th><th scope="col">Parent span ID</th><th scope="col">Start (s)</th><th scope="col">Duration (ms)</th></tr></thead>
<tbody>
${spans.map(span => `<tr data-filter-item="${span.service}"><td>${escape(span.name)}</td><td>${span.service}</td><td><code>${escape(span.id)}</code></td><td>${span.parent ? `<code>${escape(span.parent)}</code>` : '—'}</td><td>${(Number(span.start - base) / 1e9).toFixed(6)}</td><td>${(Number(span.end - span.start) / 1e6).toFixed(3)}</td></tr>`).join('\n')}
</tbody></table>
</div>

[Original OTLP export](${traceAssets[0].site_path}) · [OTLP export after restart](${traceAssets[1].site_path}). The exports match in all 8,612 bytes. The historical report records the restart.

## Source identity

${evidence(traceAssets.map(asset => data.sources.find(source => source.url === asset.site_path).id))}`;
}

function answersBody() {
  const roles = ['Pizzeria', 'Bank', 'Customer'];
  const context = {
    Bank: 'The example of 21.75 GAME EUR is hypothetical. The recorded purchase totalled 19.25, of which 18.86 went to the seller and 0.39 to the bank.',
    Customer: 'The 0.75 GAME EUR was left in the shopping budget of 20.00. The wallet balance after purchase was 60.75.',
  };
  return 'The three saved records account for nine completed role calls and zero effects from the advice itself. The purchase was a separate action.\n\n' + roles.map(role => {
    const path = '/assets' + liveRoute + role.toLowerCase() + '-answer.json';
    const answer = readAsset(path);
    return `### Saved answer · ${role}

<blockquote class="milestone-answer"><p>${escape(answer.result.statement)}</p></blockquote>

[Original answer JSON — ${role}](${path})

${context[role] || ''}`.trim();
  }).join('\n\n');
}

export function milestoneBody(page, authored) {
  const primary = catalogue.get(page.id.slice('milestone-'.length));
  const supporting = primary && data.supporting.filter(item => item.parent === primary.id);
  const markers = {
    '<!-- milestone-catalogue -->': catalogueBody,
    '<!-- milestone-support -->': supportingBody,
    '<!-- milestone-trace -->': traceBody,
    '<!-- milestone-gallery -->': () => `${data.gallery.caption}

<div class="milestone-gallery">
${data.gallery.frames.slice(0, 3).map(frame => figure(frame, 3)).join('\n')}
</div>

<div class="milestone-return-frame">${figure(data.gallery.frames[3], 3)}</div>`,
    '<!-- milestone-answers -->': answersBody,
    '<!-- milestone-evidence -->': () => `## Inspect the evidence

${evidence(page.sources)}${supporting?.length ? '\n\n## Supporting records\n\n' + supporting.map(item => `- [${item.title}](${supportingRoute}#${item.id})`).join('\n') : ''}`,
  };
  for (const [marker, generate] of Object.entries(markers)) {
    if (authored.includes(marker)) authored = authored.replace(marker, generate());
  }
  if (authored.includes('<!--')) throw new Error(`Unresolved milestone marker: ${page.id}`);
  return authored;
}

export const milestoneRoutes = data.routes;
export const milestoneSources = data.sources;
export const milestoneAssetPaths = data.assets.map(asset => asset.site_path.slice(1));
export const milestoneBreadcrumbs = Object.fromEntries([
  [catalogueRoute, 'Milestones'], [supportingRoute, 'Supporting records'], [traceRoute, 'Purchase trace'],
  ...data.catalogue.map(item => [route(item), item.title]),
]);
export const milestoneTrace = {
  route: traceRoute,
  published_with: liveRoute,
  exports: traceAssets.map(({site_path, sha256, bytes}) => ({url:site_path, sha256, bytes})),
};

export function milestoneMetadata(page) {
  const item = catalogue.get(page.id.slice('milestone-'.length));
  if (!item) return undefined;
  const { date, date_label, date_basis, event_date, publication_date, track, scope, evidence_type } = item;
  return { milestone: { date, date_label, date_basis, event_date, publication_date, track, scope, evidence_type } };
}
