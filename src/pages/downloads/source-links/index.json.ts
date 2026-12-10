import { documentLinksData } from '../../../lib/document-links.mjs';
import { evidenceReadingUrl, sourceForReading } from '../../../lib/source-links.mjs';
export const GET = () => {
  const index = documentLinksData();
  const documents = index.documents.map(doc => ({
    ...doc,
    reading_url: evidenceReadingUrl(doc.document_url),
    links: doc.links.map(link => sourceForReading(link)),
  }));
  return new Response(JSON.stringify({ ...index, documents }, null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
