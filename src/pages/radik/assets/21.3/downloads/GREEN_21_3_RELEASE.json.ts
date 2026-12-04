import type { APIRoute } from 'astro';
import { greenReleaseMetadata } from '../../../../../lib/green-releases.mjs';

export const GET: APIRoute = () => new Response(JSON.stringify(greenReleaseMetadata, null, 2) + '\n', {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
