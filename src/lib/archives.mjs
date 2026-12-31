import { load } from 'cheerio';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import data from '../data/archives.json' with { type: 'json' };

const { records, researchNote: note, creator, radikSnapshot, timestamp } = data;
const m224 = records.find(item => item.id === 'm224');
const doiUrl = doi => 'https://doi.org/' + doi;
const heritage = id => 'https://archive.softwareheritage.org/' + id;
const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const softwareSources = [
  ['b2share', 'Green M2.24 · B2SHARE deposit', m224.record, m224.version],
  ['doi', 'Green M2.24 · version DOI', doiUrl(m224.doi), m224.doi],
  ['series', 'B2SHARE · all versions', doiUrl(m224.seriesDoi), m224.seriesDoi],
].map(([key, title, url, ref]) => ({
  id: 'radik-m224-' + key, title, url, path: url, ref, origin: 'public_publication',
  source_role: 'archive_record', source_date: m224.issued, checked_at: '2026-12-22',
  access_state: 'Public record and version relationship checked against DataCite.'
}));

export const archiveSources = softwareSources.concat([
  ['b2share', 'Research note · B2SHARE deposit', note.record, note.version],
  ['doi', 'Research note · version DOI', doiUrl(note.doi), note.doi],
  ['series', 'Research note · all versions', doiUrl(note.seriesDoi), note.seriesDoi],
].map(([key, title, url, ref]) => ({
  id: note.id + '-' + key, title, url, path: url, ref, origin: 'public_publication',
  source_role: 'archive_record', source_date: note.issued, checked_at: note.issued,
  access_state: 'Version and series checked against DataCite. All four public files verified.'
})));

// Only registered versions are DOI citations. Earlier items cite their release tags.
export function citationFor(r) {
  const year = r.issued.slice(0, 4);
  const link = r.doi ? doiUrl(r.doi) : r.record;
  const author = creator.family + ', ' + creator.given;
  const kind = r.type === 'report' ? 'Report' : 'Software';
  const extra = r.doi ? ' (Version ' + r.version + ')' : '';
  const text = `${author} (${year}). ${r.title}${extra} [${kind}]. ${r.publisher || 'GitHub'}. ${link}`;
  const csl = {
    id: 'radiolaria-' + r.id, type: r.type || 'software', title: r.title, author: [creator],
    issued: { 'date-parts': [r.issued.split('-').map(Number)] }, version: r.version,
    publisher: r.publisher || 'GitHub', URL: link, ...(r.doi ? { DOI: r.doi } : {})
  };
  const fields = { author, title: '{' + r.title + '}', year, version: r.version,
    publisher: csl.publisher, ...(r.doi ? { doi: r.doi } : {}), url: link, note: kind };
  const bibtex = `@misc{Akhtanin${year}${r.id.replaceAll('-', '')},
${Object.entries(fields).map(([k, v]) => '  ' + k + ' = {' + v + '}').join(',\n')}
}`;
  return { text, csl, bibtex };
}

export const references = records.map(r => ({
  ...r, source: heritage(r.swhid), bib: '/archives/' + r.id + '.bib',
  ...(r.swhid.startsWith('swh:1:dir:') ? { releasePackage: { swhid: r.swhid, url: heritage(r.swhid) } } : {}),
  sourceRevision: { swhid: r.sourceRevisionSwhid, url: heritage(r.sourceRevisionSwhid) },
  ...(r.documentationRevisionSwhid ? { documentationRevision: {
    swhid: r.documentationRevisionSwhid, url: heritage(r.documentationRevisionSwhid)
  } } : {}),
  citation: citationFor(r)
})).concat([{ ...note, bib: '/archives/' + note.id + '.bib', citation: citationFor(note) }]);
export const archiveIndex = {
  version: 'radiolaria-archives-v1', radikRepository: { swhid: radikSnapshot, url: heritage(radikSnapshot) },
  rights: 'AGPL-3.0-only for Radiolaria OS source and Radik software. Other components retain their own rights and notices.',
  records: references, timestamp
};
const green = references.find(r => r.id === 'green-21-3-r05');
const releaseDates = `GitLab first published this build on ${green.issued}. The GitHub mirror followed on ${green.githubPublished}.`;
const descriptions = {
  [note.id]: `<p>Two checks on the same three pairwise distributions each give a unique answer. The two answers assign positive probability to disjoint sets of outcomes.</p>
<p>Andrii Akhtanin gives written arguments, executable examples and Lean 4 proofs of the finite path criterion and selected arithmetic results.</p>
<p class="archive-links"><a class="button button-primary" href="${note.record}">Open the four files</a> <a href="/understand/radik-math-3/#files">Mathematics 3.0 · Study links</a></p>
<p class="archive-hint">Start with <code>Two-checks.pdf</code>. The ZIP contains the full study at <code>${note.revision.slice(0,8)}</code>. The README and SHA-256 list accompany it. The DOI identifies this research note. Green software releases have separate records.</p>`,
  m224: `<p>Trace a scheduling decision from a team’s calendar to a booking. The deposit brings together ARM64 software, an offline decision map, 24 studies and the Mathematics 2.0-r1 reference.</p>
<p class="archive-links"><a class="button button-primary" href="${m224.record}">Open B2SHARE</a> <a href="${m224.archive}">Download all 18 files</a></p>
<p class="archive-hint">185.4 MB · Start with <code>00-Start-Here-Radik-M2.24.pdf</code>. The original <code>SHA256SUMS-ZENODO.txt</code> covers the other 17 files.</p>
<p><a href="/understand/radik-math/">Explore the decision map</a> · <a href="/understand/radik-math/r1/SHA256SUMS.txt">Check the R1 files</a></p>`,
  'green-21-3-r05': `<p>Compare the field run on three Macs in 21.2 with the 21.3 rehearsal on one Mac. Three independent installations completed nine live calls and a separate purchase.</p>
<p class="archive-hint">${releaseDates}</p>
<p><a href="/radik/field-and-live/">Field and Live</a> · <a href="/milestones/green-21-3-live-questions/">Inspect the rehearsal</a></p>`,
  'frozen-reference': `<p>The frozen v0.1 release preserves the execution kernel, contracts and recorded demonstrations. Use this reference when discussing the architecture itself.</p>
<p><a href="/downloads/">Reference downloads</a> · <a href="/downloads/artifacts.json">File sizes and SHA-256</a></p>`
};

function sourceLink(id, label) {
  return `<a href="${heritage(id)}">${label}</a> <code>${id}</code>`;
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
${r.releasePackage ? `<p class="archive-source">${sourceLink(r.releasePackage.swhid, 'Software Heritage · release package contents')}</p>` : ''}
${r.sourceRevision ? `<p class="archive-source">${sourceLink(r.sourceRevision.swhid, r.releasePackage ? 'Source revision' : 'Software Heritage · source revision')}</p>` : ''}
${r.documentationRevision ? `<p class="archive-source">${sourceLink(r.documentationRevision.swhid, 'Mathematics 2.0-r1 documentation')}</p>` : ''}
</div>
<div class="archive-citation">
<p class="eyebrow">${r.doi ? 'Cite this version' : r.githubPublished ? 'Original release' : 'Cite the release'} · <time datetime="${r.issued}">${r.issued}</time></p>
<p id="${citationId}">${esc(text.slice(0, -r.citation.csl.URL.length))}<a data-direct-source href="${r.citation.csl.URL}">${r.citation.csl.URL}</a></p>
<div class="archive-controls" data-pagefind-ignore>
<button hidden type="button" class="button button-secondary" data-copy-target="${citationId}" aria-label="Copy citation for ${r.name}">Copy citation</button>
<p class="bib-link"><a href="${r.bib}" download>Download .bib</a></p>
</div>
<details class="archive-bib"><summary>BibTeX</summary>
<pre data-pagefind-ignore><code>${esc(bibtex)}</code></pre>
</details>
${idNote}
</div>
</section>`;
}

export function archiveBody() {
  const choices = references.map(r => `<a href="#${r.id}">${r.type === 'report' ? 'Research note' : r.name}</a>`).join('');
  return `<nav class="archive-jumps" aria-label="Releases, research and verification">${choices}<a href="#timestamp">Check a file</a></nav>

${references.map(renderRecord).join('\n\n')}

${renderTimestamp()}

<div class="archive-fileset">
<h2 id="source-snapshot">Repository snapshot and citation data</h2>
<p>Use the snapshot to inspect Radik across branches and tags. Each Radik card links to the unpacked release and the corresponding source revision. The M2.24 card also links to the later Mathematics 2.0-r1 documentation.</p>
<p class="archive-source">${sourceLink(radikSnapshot, 'Software Heritage · Radik repository')}</p>
<p><a href="/archives/index.json">Archive records (JSON)</a> · <a href="/archives/citations.json" download>Import citations (CSL-JSON)</a> · <a href="/archives/index.md">Read as Markdown</a></p>
</div>`;
}

// Read exact original bytes at build time. A digest lookup never sends a visitor's input to a server.
const raw = readFileSync('public' + timestamp.inventory.url);
if (createHash('sha256').update(raw).digest('hex') !== timestamp.inventory.sha256) {
  throw new Error('The timestamp inventory changed');
}
const inventory = JSON.parse(raw.toString('utf8'));
const groups = timestamp.groups.map(group => {
  const record = references.find(x => x.id === group.id);
  const release = inventory.releases.find(x => x.id === group.inventoryId);
  if (!record || release?.files?.length !== group.files) throw new Error('Invalid timestamp coverage');
  return { label: record.name, items: release.files };
});
const lookup = groups.flatMap(g => g.items.map(f => [f.sha256, g.label, f.name, f.bytes]));
const tally = groups.map(g => `${g.label} (${g.items.length})`).join(' · ');
const { inventory: manifest, proof, blocks } = timestamp;
const verifyCommand = 'ots --no-cache --no-default-whitelist verify -f Radiolaria-39.json Radiolaria-39.json.ots';
const explainer = 'Is your copy the same file we released? Check it against one inventory covering all three releases. The OpenTimestamps proof links that inventory to three Bitcoin blocks.';
const checked = 'On 23 December 2026, the block hashes, Merkle roots and header times matched both Blockstream and mempool.space. We have yet to verify the proof with our own Bitcoin Core node.';
const limits = 'The proof shows that the inventory existed by the time the blocks were mined. It does not identify the author, establish ownership or date a public release.';
const how = 'Save both files in the same folder. Keep the JSON exactly as downloaded. With the OpenTimestamps client and a synced Bitcoin Core node, run this command in that folder.';
const linkFor = (site, block) => `https://${site}/block/${block.block_hash}`;
const showTime = b => b.header_utc.slice(11, 19);
const links = [
  [manifest, 'Radiolaria-39.json', 'Inventory'],
  [proof, 'Radiolaria-39.json.ots', 'Proof']
];

function renderTimestamp() {
  return `<section class="archive-proof" id="timestamp" aria-labelledby="timestamp-title">
<div class="archive-description">
<p class="eyebrow">OpenTimestamps · 39 files</p>
<h2 id="timestamp-title">Check a release file</h2>
<p>${explainer}</p>
<p class="archive-hint">${tally}</p>
<p class="archive-links">${links.map(([file, name, title]) => `<a class="button button-secondary" href="${file.url}" download="${name}">${title} (.${name.split('.').pop()})</a>`).join(' ')}</p>
<p class="archive-hint">Compare the size and SHA-256 of your original download with its entry in the inventory. Save both the inventory and the proof.</p>
<details class="archive-bib"><summary>Get a file’s SHA-256</summary>
<p>Open a terminal in the download folder. Replace <code>FILE</code> with the exact file name, including its extension.</p>
<p>macOS · <code>shasum -a 256 "FILE"</code></p>
<p>Linux · <code>sha256sum "FILE"</code></p>
<p>Windows PowerShell · <code>Get-FileHash -Algorithm SHA256 -LiteralPath "FILE"</code></p>
<p>Compare the 64 hexadecimal characters in the output with the recorded checksum.</p>
</details>
<details class="archive-bib"><summary>Verify with Bitcoin Core</summary>
<p>${how}</p>
<pre data-pagefind-ignore><code>${verifyCommand}</code></pre>
${links.map(([file, name]) => `<p class="archive-source">${name} · ${file.bytes} bytes · SHA-256 <code>${file.sha256}</code></p>`).join('\n')}
</details>
</div>
<div class="archive-evidence">
<div data-pagefind-ignore id="archive-lookup" data-items="${esc(JSON.stringify(lookup))}" hidden>
<label for="archive-digest">Find a file by SHA-256</label>
<div id="lookup-tip" class="archive-hint">Paste the 64 characters of a checksum. Your browser searches the inventory locally.</div>
<div class="lookup-row">
<input id="archive-digest" type="text" placeholder="SHA-256" autocomplete="off" spellcheck="false" autocapitalize="none" aria-describedby="lookup-tip"/>
<button type="button" class="button button-primary" id="archive-find">Check</button>
</div>
<p id="archive-answer" role="status" aria-live="polite"></p>
</div>
<p class="eyebrow">Bitcoin · 22 December 2026 · UTC</p>
${blocks.map(b => `<p class="archive-block"><strong>${b.height}</strong> <time datetime="${b.header_utc}">${showTime(b)}</time> <span><a href="${linkFor('blockstream.info', b)}" aria-label="Block ${b.height} on Blockstream">Blockstream</a> · <a href="${linkFor('mempool.space', b)}" aria-label="Block ${b.height} on mempool.space">mempool.space</a></span></p>`).join('\n')}
<p>${checked}</p>
<p class="archive-hint">${limits}</p>
</div>
</section>`;
}

// Read the same prose in document order, without asking text readers to parse page controls.
export function archiveMarkdown(origin) {
  const $ = load(archiveBody(), null, false);
  const literal = value => '`' + value + '`';
  const lines = [];
  $('h2, p, pre').each((_, el) => {
    const row = $(el);
    if (el.tagName === 'pre') {
      lines.push('```' + (row.text().startsWith('@') ? 'bibtex' : 'sh') + '\n' + row.text() + '\n```');
      return;
    }
    const link = a => `[${a.text()}](${new URL(a.attr('href'), origin).href})`;
    row.find('a,code').each((_, child) => {
      const a = $(child);
      // A verbatim citation URL is a bibliographic value. Keep it as printed.
      a.text(child.tagName === 'code' || a.is('[data-direct-source]') ? literal(a.text()) : link(a));
    });
    const text = row.text().trim();
    if (text) lines.push((el.tagName === 'h2' ? '## ' : '') + text);
  });
  return lines.join('\n\n');
}
