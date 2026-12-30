import type { APIRoute } from 'astro';
import { base, pathFor, ids } from '../../../lib/m3-preview.mjs';
import { reader } from '../../../lib/m3-reader.mjs';
export function getStaticPaths() {
  return ids.map(id => ({ params: { study: pathFor(id).slice(base.length)+'index' }, props: { id } }));
}
export const GET: APIRoute = ({props}) => new Response(reader(props.id), { headers: {'Content-Type':'text/markdown; charset=utf-8'} });
