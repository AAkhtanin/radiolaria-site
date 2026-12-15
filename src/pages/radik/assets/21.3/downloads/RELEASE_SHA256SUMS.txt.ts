import type { APIRoute } from 'astro';
import { green213Checksum } from '../../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(green213Checksum, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
