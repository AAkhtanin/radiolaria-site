import type { APIRoute } from 'astro';
import { r8Metadata } from '../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(JSON.stringify(r8Metadata, null, 2) + '\n', {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
