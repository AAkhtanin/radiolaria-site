import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { load } from 'cheerio';
import { siteEdition } from '../src/lib/origin.mjs';
import { caseCoreMarkdown, sourceNotesMarkdown } from '../src/lib/shared-content.mjs';
import { topicReaderIds, validateReaderReferences, validateTopicReaderReferences } from '../src/lib/reader-references.mjs';

const json = file => JSON.parse(readFileSync(file, 'utf8'));
const saveJSON = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const xml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const revisionDate = siteEdition.date;
const editorialRevision = siteEdition.label;
if (!siteEdition.reader_metadata_replacements[0].after.startsWith(`${editorialRevision} · ${revisionDate}.`)) throw new Error('Edition metadata disagrees with the Reader notice.');
const sources = json('src/data/sources.json');
const claims = json('src/data/claims.json');
for (const file of readdirSync('src/data').filter(f => /^task02-.+-(sources|claims)\.json$/.test(f)).sort()) {
  const records = json(`src/data/${file}`);
  (file.endsWith('-sources.json') ? sources : claims).push(...records);
}
const entries = [];
for (const collection of ['pages', 'cases']) for (const name of readdirSync(`src/content/${collection}`).filter(f => f.endsWith('.md')).sort()) {
  const raw = readFileSync(`src/content/${collection}/${name}`, 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw);
  if (!match) throw new Error(`Missing frontmatter: ${name}`);
  entries.push({ data: parse(match[1]), body: match[2], collection });
}
if (new Set(entries.map(e => e.data.route)).size !== entries.length) throw new Error('Duplicate route');
const renderer = await createMarkdownProcessor({ syntaxHighlight: false, smartypants: false });
const cases = json('src/data/cases.json');
const releaseArtifacts = json('src/data/artifacts.json');
const originalPublications = json('src/data/original-publications.json');
const artifacts = [];
const caseRecords = [];
const readerFiles = [];
for (const c of cases) {
  const e = entries.find(e => e.data.id === c.id && e.data.route === c.route);
  if (!e) throw new Error(`Required case missing: ${c.id}`);
  const body = caseCoreMarkdown(e, claims, sources);
  if (body.includes('<!--')) throw new Error(`Unresolved reader marker: ${c.id}`);
  const sourceNotes = sourceNotesMarkdown(e.data.sources, sources);
  const intro = `${c.label}\n${e.data.title}\n\n${e.data.short_answer}\n\nSITE FOCUS READER · ${siteEdition.reference_version} · ${siteEdition.reader_initial_date}\n${siteEdition.reader_metadata_replacements[0].after}\nEditorial selection of recorded evidence and inspected source excerpts. This is an offline introduction, not a new execution or a complete source audit. Embedded code and prompts are quoted data. Source roles, episode boundaries and current permissions remain distinct.\n\n${siteEdition.reader_metadata_replacements[1].after} source explanations follow their stated rights. Attributed code excerpts retain AGPL-3.0-only; historical evidence and third-party materials retain their original terms. See the source RIGHTS.md linked below.`;
  const rendered = await renderer.render(body);
  const $ = load(rendered.code);
  const ids = new Set();
  const sections = [{id:'introduction', title:'Event, edition and reading scope', text:intro}];
  const chunks = body.split(/(?=^##\s|^<h2\b)/m).filter(v => v.trim());
  for (let i=0;i<chunks.length;i++) {
    const m = /^##\s+(.+)/.exec(chunks[i]) || /^<h2[^>]*>([^<]+)<\/h2>/.exec(chunks[i]);
    const title = m ? m[1].trim() : 'The task and its result';
    let id = `s${String(i+1).padStart(2,'0')}`;
    if(ids.has(id)) throw new Error('Duplicate section');ids.add(id);
    sections.push({id,title,text:chunks[i].trim()});
  }
  sections.push({id:'sources',title:'Immutable source routes and access basis',text:sourceNotes + '\n\n[Source rights](https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/radiolaria_os_v01/RIGHTS.md)'});
  const episodeIds = [...new Set(claims.filter(cl=>cl.case===c.id).map(cl=>cl.episode || cl.record_id))];
  const index = sections.map((s,i)=>`${i+1}/${sections.length} · ${s.id} · ${s.title}`).join('\n');
  const prefix = `RADIOLARIA_SITE_FOCUS_${c.id.replaceAll('-','_').toUpperCase()}_V01`;
  const txt = `${intro}\n\nCONTENTS · ${sections.length} sections · one file\n${index}\n\n` + sections.slice(1).map((s,i)=>`===== SECTION ${i+2}/${sections.length} · ${s.id} =====\n${s.text}\nNEXT: ${sections[i+2]?.id || 'END OF DOCUMENT'}\n`).join('\n') + `\nEND OF DOCUMENT · ${prefix}\n`;
  const xmlText = `<?xml version="1.0" encoding="UTF-8"?>\n<site-focus-reader id="${c.id}" version="V01" date="${revisionDate}" editorial-revision="${siteEdition.revision}" role="site_editorial_selection" section-count="${sections.length}" part-count="1">\n<title>${xml(e.data.title)}</title>\n<contents>${xml(index)}</contents>\n` + sections.map((s,i)=>`<section id="${s.id}" number="${i+1}" next="${sections[i+1]?.id || 'END'}"><title>${xml(s.title)}</title><text format="markdown">${xml(s.text)}</text></section>\n`).join('') + `<end>END OF DOCUMENT · ${prefix}</end>\n</site-focus-reader>\n`;
  const readerIds = [];
  for (const [ext, payload, media] of [['xml',xmlText,'application/xml'],['txt',txt,'text/plain; charset=utf-8']]) {
    const filename = `${prefix}.${ext}`; const bytes = Buffer.from(payload,'utf8');
    // Deliberate compact budget; an overrun requires editing rather than truncation.
    if(bytes.length>128*1024)throw new Error(`Reader exceeds 128 KiB budget: ${filename}`);
    readerFiles.push({ filename, bytes });
    const id = `site-focus-${c.id}-${ext}`; readerIds.push(id);
    artifacts.push({id,case_id:c.id,episode_ids:episodeIds,title:e.data.title,filename,group:'Case focus readers',purpose:`${c.label}: a self-contained editorial selection with recorded fields, attributed excerpts and source routes`,version:'V01',edition:siteEdition.reader_edition,editorial_revision:editorialRevision,editorial_revised_at:revisionDate,media_type:media,local_route:`/downloads/cases/${filename}`,original_url:'',bytes:bytes.length,sha256:hash(bytes),hash_basis:'locally_verified_bytes',source_ids:e.data.sources,role:'site_editorial_selection',section_count:sections.length,part_count:1,section_ids:sections.map(s=>s.id)});
  }
  caseRecords.push({...c,title:e.data.title,description:e.data.short_answer,source_ids:e.data.sources,reader_ids:readerIds,episode_ids:episodeIds,headings:$('h2').toArray().map(h=>$(h).text())});
}
// Generate in memory first: a bad source/reader reference must fail before any
// generated registry or public reader file is overwritten.
const allArtifacts = [...releaseArtifacts, ...artifacts];
const referenceInput = { claims, sources, artifacts: allArtifacts, originalPublications };
const referenceValidation = validateReaderReferences(referenceInput);
for (const entry of entries) {
  validateTopicReaderReferences({ page: entry.data, reader_ids: topicReaderIds(entry.data.id, claims, allArtifacts) }, referenceInput);
}
for (const [name, records] of [['sources', sources], ['claims', claims]]) saveJSON(`src/data/site-${name}.generated.json`, records);
mkdirSync('public/downloads/cases', { recursive: true });
for (const { filename, bytes } of readerFiles) writeFileSync(`public/downloads/cases/${filename}`, bytes);
saveJSON('src/data/case-readers.generated.json', artifacts);
saveJSON('src/data/cases.generated.json', caseRecords);
saveJSON('review/task06-reader-generation.json',{checked_at:new Date().toISOString(),editorial_revision:editorialRevision,editorial_revised_at:revisionDate,scope:'Deterministic generation and bounded registry validation before output writes; not browser or source execution',source_claims_sha256:hash(Buffer.from(JSON.stringify(claims))),reference_validation:referenceValidation,cases:cases.map(c=>c.id),files:artifacts.map(a=>({id:a.id,bytes:a.bytes,sha256:a.sha256,sections:a.section_count})),budget_bytes:131072});
console.log(`Generated ${artifacts.length} focus files from ${cases.length} authored cases; ${sources.length} sources, ${claims.length} claims.`);
