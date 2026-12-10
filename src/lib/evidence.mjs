import { createHash } from 'node:crypto';
import data from '../data/evidence.json' with { type: 'json' };

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, label) => `<a href="${escape(url)}">${escape(label)}</a>`;
const sourceLink = source => link(source.url, source.label);
const code = value => `<code>${escape(value)}</code>`;
const time = value => `<time datetime="${escape(value)}">${escape(value)}</time>`;

export const contactLine = '[Commercial licensing, pilot integrations and R&D collaboration](/about/#commercial-licensing) · [andrii@radiolaria.dev](mailto:andrii@radiolaria.dev)';
export const evidencePage = data.page;
export const evidencePublic = data;
const round2 = data.records.find(record => record.id === 'aaif-round2-reference-replay');
export const round2Milestone = {
  ...round2.milestone,
  date: round2.event_date,
  date_label: round2.status,
  track: 'Core',
  scope: round2.milestone.context,
  evidenceUrl: data.page.route + '#' + round2.id,
  operatorUrl: round2.sources[0].url,
};
export const evidenceBrief = round2.brief;
export const evidenceBriefs = [round2.brief, round2.previous_brief];

export const evidenceSources = [...new Map([...data.records, data.verify].flatMap(record => [
  ...record.sources,
  ...(record.artifacts || []).flatMap(artifact => [
    ...(artifact.url ? [{url:artifact.url,label:artifact.path,sha256:artifact.sha256}] : []),
    {url:artifact.receipt,label:`Receipt for ${artifact.path}`},
  ]),
]).map(source => [source.url,{
  id:'external-evidence-'+createHash('sha256').update(source.url).digest('hex').slice(0,16),
  title:source.label, origin:'public_evidence', url:source.url,
  path:new URL(source.url).pathname, ref:source.url.match(/\/[0-9a-f]{40}(?=\/|#|$)/)?.[0].slice(1) || null,
  source_role:'Public evidence', source_date:null, checked_at:data.page.reviewed_on,
  access_state:'See cited publication',...(source.sha256 ? {sha256:source.sha256} : {}),
}])).values()];

function recordDates(record) {
  return `<p class="evidence-dates">${record.event_date ? `${escape(record.date_basis || 'Event')} · ${time(record.event_date)} <span aria-hidden="true">·</span> ` : ''}Sources checked · ${time(record.reviewed_on)}</p>`;
}

function reproducibility(record) {
  const sources = record.sources.slice(1).filter(source => !source.placement);
  const update = record.operator_update;
  const details = [
    ...sources.map(source => `<li>${sourceLink(source)}</li>`),
    ...(update ? [`<li data-operator-update>${escape(update.label)}<br>Archive SHA-256 ${code(update.digests['bitgrit-aaif-round2-evidence.tar.gz'])}<br>Manifest SHA-256 ${code(update.digests['MANIFEST.sha256'])}</li>`] : []),
    ...((record.releases || []).map(release=>`<li>${escape(release.version)} · ${time(release.date)}</li>`)),
    ...((record.revisions || []).map(revision=>`<li>${escape(revision.role)} · ${escape(revision.repository)} · ${code(revision.commit)}</li>`)),
    ...(record.head ? [`<li>Pull request head · ${code(record.head)}</li>`] : []),
    ...(record.release ? [`<li>Reference release · ${escape(record.release)}</li>`] : []),
    ...((record.artifacts || []).map(artifact => `<li>${artifact.url ? link(artifact.url, artifact.path) : escape(artifact.path)} · ${link(artifact.receipt,'Receipt')}<br>SHA-256 ${code(artifact.sha256)}</li>`)),
  ];
  const archive = record.operator_archive;
  if (archive) details.push(`<li data-operator-history>Historical snapshot · Rev ${archive.revision} · ${time(archive.at.slice(0,10))}<br>Archive SHA-256 ${code(archive.archive_sha256)}<br>Manifest SHA-256 ${code(archive.manifest_sha256)}</li>`);
  return `<details class="evidence-details"><summary>Sources and reproducibility</summary>
${record.details ? `<p>${escape(record.details)}</p>` : ''}
${recordDates(record)}
<ul>${details.join('\n')}</ul>
</details>`;
}

function recordMarkup(record) {
  const exampleSource = record.sources.find(source => source.placement === 'example');
  const actions = record.sources.filter(source => source.placement === 'action');
  return `<article class="evidence-record">
<p class="evidence-context">${escape(record.project)} <span>${escape(record.status)}</span></p>
<h3 id="${record.id}">${escape(record.title)}</h3>
<p>${escape(record.summary)}</p>${record.example ? `\n<p>${escape(record.example)}${exampleSource ? ` ${sourceLink(exampleSource)}` : ''}</p>` : ''}
<p class="evidence-scope">${escape(record.scope)}</p>
<p><a class="evidence-action" href="${escape(record.sources[0].url)}">${escape(record.sources[0].label)}</a>${actions.map(source => ` · ${sourceLink(source)}`).join('')}${record.brief ? ` · ${link(record.brief.href, record.brief.label)}` : ''}</p>
${reproducibility(record)}
</article>`;
}

export function evidenceBody() {
  const verify = data.verify;
  return [...data.page.groups.map(group => `<section class="evidence-group evidence-group-${group.id}">
<h2 id="${group.id}">${escape(group.label)}</h2>
${group.note ? `<p class="evidence-scope">${escape(group.note)}</p>` : ''}
<div class="evidence-records">${data.records.filter(record=>record.group===group.id).map(recordMarkup).join('\n')}</div>
</section>`),
    `## ${verify.title}

${verify.summary}

${verify.scope}

[Verify on Linux](${verify.instructions}) · [Workspace verification Wiki](https://github.com/AAkhtanin/hedgehog-os/wiki/verify-workspace-linux)

${contactLine}`,
  ].join('\n\n');
}
