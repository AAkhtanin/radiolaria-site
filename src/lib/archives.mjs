import data from '../data/archives.json' with { type: 'json' };

const { records, creator, radikSnapshot } = data;
const m224 = records.find(item => item.id === 'm224');
const doiUrl = doi => 'https://doi.org/' + doi;
const heritage = id => 'https://archive.softwareheritage.org/' + id;
const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const archiveSources = [
  ['b2share', 'Green M2.24 · B2SHARE deposit', m224.record, m224.version],
  ['doi', 'Green M2.24 · version DOI', doiUrl(m224.doi), m224.doi],
  ['series', 'B2SHARE · all versions', doiUrl(m224.seriesDoi), m224.seriesDoi],
].map(([key, title, url, ref]) => ({
  id: 'radik-m224-' + key, title, url, path: url, ref, origin: 'public_publication',
  source_role: 'archive_record', source_date: m224.issued, checked_at: '2026-12-22',
  access_state: 'Public record and version relationship checked against DataCite.'
}));

// Only the registered version is a DOI citation. Earlier items cite their release tags.
export function citationFor(r) {
  const year = r.issued.slice(0, 4);
  const link = r.doi ? doiUrl(r.doi) : r.record;
  const author = creator.family + ', ' + creator.given;
  const extra = r.doi ? ' (Version ' + r.version + ')' : '';
  const text = `${author} (${year}). ${r.title}${extra} [Software]. ${r.publisher || 'GitHub'}. ${link}`;
  const csl = {
    id: 'radiolaria-' + r.id, type: 'software', title: r.title, author: [creator],
    issued: { 'date-parts': [r.issued.split('-').map(Number)] }, version: r.version,
    publisher: r.publisher || 'GitHub', URL: link, ...(r.doi ? { DOI: r.doi } : {})
  };
  const fields = { author, title: '{' + r.title + '}', year, version: r.version,
    publisher: csl.publisher, ...(r.doi ? { doi: r.doi } : {}), url: link, note: 'Software' };
  const bibtex = `@misc{Akhtanin${year}${r.id.replaceAll('-', '')},
${Object.entries(fields).map(([k, v]) => '  ' + k + ' = {' + v + '}').join(',\n')}
}`;
  return { text, csl, bibtex };
}

export const references = records.map(r => ({
  ...r, source: heritage(r.swhid), bib: '/archives/' + r.id + '.bib',
  citation: citationFor(r)
}));
export const archiveIndex = {
  version: 'radiolaria-archives-v1', radikRepository: { swhid: radikSnapshot, url: heritage(radikSnapshot) },
  rights: 'AGPL-3.0-only for Radiolaria OS source and Radik software. Other components retain their own rights and notices.',
  records: references
};
const descriptions = {
  m224: `<p>Trace a scheduling decision from a team’s calendar to a booking. The deposit brings together ARM64 software, an offline decision map, 24 studies and the Mathematics 2.0-r1 reference.</p>
<p class="archive-links"><a class="button button-primary" href="${m224.record}">Open B2SHARE</a> <a href="${m224.archive}">Download all 18 files</a></p>
<p class="archive-hint">185.4 MB · Start with <code>00-Start-Here-Radik-M2.24.pdf</code>. The original <code>SHA256SUMS-ZENODO.txt</code> covers the other 17 files.</p>
<p><a href="/understand/radik-math/">Explore the decision map</a> · <a href="/understand/radik-math/r1/SHA256SUMS.txt">Check the R1 files</a></p>`,
  'green-21-3-r05': `<p>Compare the field run on three Macs in 21.2 with the 21.3 rehearsal on one Mac. Three independent installations completed nine live calls and a separate purchase.</p>
<p><a href="/radik/field-and-live/">Field and Live</a> · <a href="/milestones/green-21-3-live-questions/">Inspect the rehearsal</a></p>`,
  'frozen-reference': `<p>The frozen v0.1 release preserves the execution kernel, contracts and recorded demonstrations. Use this reference when discussing the architecture itself.</p>
<p><a href="/downloads/">Reference downloads</a> · <a href="/downloads/artifacts.json">File sizes and SHA-256</a></p>`
};

function sourceLink(id, label) {
  return `<a href="${heritage(id)}">${label}</a><code>${id}</code>`;
}

function renderRecord(r) {
  const citationId = 'citation-' + r.id;
  const { text, bibtex } = r.citation;
  const idNote = r.doi
    ? `<p class="archive-id-line">Version DOI · <a href="${doiUrl(r.doi)}">${r.doi}</a></p>
<p class="archive-id-line">All versions · <a href="${doiUrl(r.seriesDoi)}">${r.seriesDoi}</a></p>`
    : `<p class="archive-id-line">Historical Zenodo DOI · <code>${r.historicalDoi}</code></p>`;
  return `<section class="archive-entry" id="${r.id}" aria-labelledby="${r.id}-title">
<div class="archive-description">
<p class="eyebrow">${r.subtitle}</p>
<h2 id="${r.id}-title">${r.name}</h2>
${descriptions[r.id]}
<div class="archive-source">${sourceLink(r.swhid, r.swhid.includes(':rev:') ? 'Software Heritage · revision' : 'Software Heritage · source directory')}</div>
</div>
<div class="archive-citation">
<p class="eyebrow">${r.doi ? 'Cite this version' : 'Cite the release'} · <time datetime="${r.issued}">${r.issued}</time></p>
<p id="${citationId}">${esc(text.slice(0, -r.citation.csl.URL.length))}<a data-direct-source href="${r.citation.csl.URL}">${r.citation.csl.URL}</a></p>
<div class="archive-controls" data-pagefind-ignore>
<button hidden type="button" class="button button-secondary" data-copy-target="${citationId}" aria-label="Copy citation for ${r.name}">Copy citation</button>
<a href="${r.bib}" download>Download .bib</a>
</div>
<details class="archive-bib"><summary>BibTeX</summary>
<pre data-pagefind-ignore><code>${esc(bibtex)}</code></pre>
</details>
${idNote}
</div>
</section>`;
}

export function archiveBody() {
  const choices = references.map(r => `<a href="#${r.id}">${r.name}</a>`).join('');
  return `<nav class="archive-jumps" aria-label="Choose a release">${choices}</nav>

${references.map(renderRecord).join('\n\n')}

<div class="archive-fileset">
<h2 id="source-snapshot">Repository snapshot and citation data</h2>
<p>Use the snapshot to inspect Radik across branches and tags. The directories above identify individual source trees.</p>
<div class="archive-source">${sourceLink(radikSnapshot, 'Software Heritage · Radik repository')}</div>
<p><a href="/archives/index.json">Archive records (JSON)</a> · <a href="/archives/citations.json" download>Import citations (CSL-JSON)</a> · <a href="/archives/index.md">Read as Markdown</a></p>
</div>`;
}
