import { allEntries, topicSourceMap } from '../../../lib/content';
export async function getStaticPaths() {
  return (await allEntries()).map(e => ({ params: { topic: e.data.id } }));
}
export async function GET({ params }: { params: { topic?: string } }) {
  return new Response(JSON.stringify(await topicSourceMap(params.topic!), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
