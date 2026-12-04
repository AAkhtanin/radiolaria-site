import type { APIRoute } from 'astro';
import { greenChecksum } from '../../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(greenChecksum, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
