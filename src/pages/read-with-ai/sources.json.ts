import { sources } from '../../lib/content';
import { sourceForReading } from '../../lib/source-links.mjs';
export const GET = () => new Response(JSON.stringify({ version: 'radiolaria-site-sources-v2', sources: sources.map(source => sourceForReading(source)) }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
