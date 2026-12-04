import type { APIRoute } from 'astro';
import { llmsText } from '../lib/content';
export const GET: APIRoute = async () => {
  const text = await llmsText();
  if (Buffer.byteLength(text, 'utf8') > 32768) throw new Error('llms.txt exceeds 32768 bytes');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
