import type { APIRoute } from 'astro';
import { sourceMap } from '../../lib/content';
export const GET: APIRoute = async () => new Response(JSON.stringify(await sourceMap(), null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
