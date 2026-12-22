import type { APIRoute } from 'astro';
import { references } from '../../lib/archives.mjs';
export const getStaticPaths = () => references.map(r => ({
  params: { name: r.id }, props: { bib: r.citation.bibtex }
}));
export const GET: APIRoute = ({ props }) => new Response(props.bib + '\n', {
  headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' }
});
