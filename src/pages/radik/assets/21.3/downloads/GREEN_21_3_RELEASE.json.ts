import type { APIRoute } from 'astro';
import { green213ReleaseMetadata } from '../../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(JSON.stringify(green213ReleaseMetadata, null, 2) + '\n', {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
