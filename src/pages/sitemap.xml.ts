import type { APIRoute } from 'astro';
import { absolute, allEntries, handoffRoute, policy } from '../lib/content';
import { toursBase, mapBase, routes as previewRoutes } from '../lib/m3-preview.mjs';
import { studyBase } from '../lib/rattle-study.mjs';
import { mathBase } from '../lib/radik-math.mjs';
import { atlasBase } from '../lib/architecture-atlas.mjs';
export const GET: APIRoute = async () => {
  const routes = [...(await allEntries()).map(e => e.data.route), ...previewRoutes, toursBase, mapBase, handoffRoute, atlasBase, mathBase, studyBase, '/search/', '/sitemap/'].filter(policy.sitemapIncludes);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${absolute(route)}</loc></url>`).join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
