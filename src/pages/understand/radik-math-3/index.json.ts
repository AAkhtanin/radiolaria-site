import type { APIRoute } from 'astro';
import { origin } from '../../../lib/content';
import { index } from '../../../lib/m3-preview.mjs';

export const GET: APIRoute = () => new Response(JSON.stringify(index(origin))+'\n', {
  headers: { 'Content-Type': 'application/json; charset=utf-8' }
});
