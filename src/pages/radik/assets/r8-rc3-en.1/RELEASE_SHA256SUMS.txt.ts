import type { APIRoute } from 'astro';
import { r8Checksum } from '../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(r8Checksum, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
