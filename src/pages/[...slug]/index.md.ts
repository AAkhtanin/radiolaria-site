import type { APIRoute } from 'astro';
import { allEntries, serializePage, handoffDocument, handoffRoute } from '../../lib/content';
export async function getStaticPaths() {
  return [
    ...(await allEntries()).map(entry => ({ params: { slug: entry.data.route.slice(1, -1) || undefined }, props: { entry, reader: false } })),
    { params: { slug: handoffRoute.slice(1, -1) }, props: { entry: undefined, reader: true } },
  ];
}
export const GET: APIRoute = async ({ props }) => new Response(
  props.reader ? handoffDocument().markdown : await serializePage(props.entry),
  { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
);
