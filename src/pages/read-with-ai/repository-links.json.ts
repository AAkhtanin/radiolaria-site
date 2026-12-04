import { sourceLinkRegistry } from '../../lib/source-links.mjs';
export const GET = () => new Response(JSON.stringify(sourceLinkRegistry, null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
