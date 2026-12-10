import documents from '../data/document-source-links.json' with { type: 'json' };
import { sourceAlternatives, sourceLinkRegistry } from './source-links.mjs';

export const documentLinksRoute = '/downloads/source-links/';
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const documentLinksUrl = id => documents.documents.some(d=>d.id===id) ? `${documentLinksRoute}#document-${id}` : null;
export const documentLinksMarkdown = id => documentLinksUrl(id) ? `[Source links for this document](${documentLinksUrl(id)})` : '';
export function documentLinksData() {
  return {...documents, documents:documents.documents.map(doc=>({...doc,
    links:doc.links.map(link=>({...link, alternatives:sourceAlternatives(link.url),
      ...(!sourceAlternatives(link.url) ? {exception:sourceLinkRegistry.exceptions.find(e=>e.original_url===link.url || e.github_url===link.url)?.reason || 'No verified GitLab equivalent; original URL retained.'} : {})})),
  }))};
}
export function documentIndexMarkdown() {
  return documentLinksData().documents.map(doc=> {
    const verified=doc.links.filter(l=>l.alternatives).length;
    return `<h3 id="document-${escape(doc.id)}">${escape(doc.filename)}</h3>\n\n${escape(doc.title)}. ${escape(doc.coverage)}\n\n${verified} of ${doc.links.length} indexed addresses have verified GitHub and GitLab counterparts. ${doc.extracted_unique_urls} distinct URLs extracted from this document; ${doc.associated_unique_urls} source-registry associations.\n\n[Open original document](${doc.document_url})\n\n<details class="document-link-index">\n<summary>Show source locations and alternatives for ${escape(doc.filename)}</summary>\n\n${doc.links.map(link=>`- [${escape(link.label).replaceAll('[','&#91;').replaceAll(']','&#93;')}](${link.url})\n  - Location: ${link.locations.map(escape).join('; ')}.${link.source_ids.length ? ` Source IDs: ${link.source_ids.map(escape).join(', ')}.` : ''}${link.exception ? `\n  - Source note: ${escape(link.exception)}` : ''}`).join('\n')}\n\n</details>\n`;
  }).join('\n');
}
