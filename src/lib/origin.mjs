import { originals as mathFiles } from './radik-math.mjs';
import editionRecord from '../data/site-edition.json' with { type: 'json' };

export const siteEdition = Object.freeze({ ...editionRecord });
export const productionOrigin = 'https://radiolaria.dev';
const serviceRobots = Object.freeze({ '/search/': 'noindex,follow', '/404.html': 'noindex,nofollow' });

// NODE_ENV describes the bundler, never permission to publish this website.
// There is no origin default: preview callers must name their actual loopback URL.
export function getSitePolicy(env = process.env) {
  const mode = env.SITE_MODE === undefined ? 'preview' : env.SITE_MODE;
  if (!['preview', 'production'].includes(mode)) throw new Error('SITE_MODE must be preview or production.');
  const raw = env.SITE_ORIGIN;
  if (typeof raw !== 'string' || !raw || raw !== raw.trim()) throw new Error('Set an explicit SITE_ORIGIN without surrounding whitespace for the selected SITE_MODE.');
  const allowed = mode === 'production'
    ? /^https:\/\/radiolaria\.dev\/?$/
    : /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::[1-9]\d{0,4})?\/?$/;
  if (!allowed.test(raw)) throw new Error(mode === 'production'
    ? 'Production requires the exact origin https://radiolaria.dev.'
    : 'Preview requires an explicit HTTP localhost, 127.0.0.1 or [::1] origin.');
  let url;
  try { url = new URL(raw); } catch { throw new Error('SITE_ORIGIN is not a valid origin.'); }
  if (url.pathname !== '/' || url.search || url.hash || url.username || url.password) throw new Error('SITE_ORIGIN must not contain credentials, a path, query or fragment.');
  const production = mode === 'production';
  const labels = Object.freeze({
    footer: production ? 'Website edition' : 'Local review draft',
    status: production ? 'Website explanation' : 'Local editorial candidate',
    scopeNoun: production ? 'website explanation' : 'local editorial candidate',
    sourceRole: production ? 'public website edition' : 'local editorial candidate',
    sitemapDescription: production ? 'Every available Radiolaria page, with a useful question for each.' : 'Every available page in the local Radiolaria candidate, with a useful question for each.',
    sitemapIntro: production ? 'Read by the question you bring. These pages are all available in this website edition; the broader editorial plan stays outside the public map.' : 'Read by the question you bring. These pages are all available in this local candidate; the broader editorial plan stays outside the public map.',
    notFound: production ? 'This address does not match a page on this website. Start with the whole system or choose a question from the site map.' : 'This address does not match a page in the local candidate. Start with the whole system or choose a question from the site map.',
    searchDescription: production ? 'Search the explanations, demonstrations and guides. Filter by material type.' : 'Search the local explanations, demonstrations and guides. Filter by material type.',
    searchFailure: production ? 'The search index could not be loaded. Use the site map below, or reload this page and try again.' : 'The search index could not be loaded. Use the site map below, or retry on the built preview.',
  });
  const robotsMeta = route => production ? (serviceRobots[route] || null) : 'noindex,nofollow';
  // The owner permits search, AI reading and AI training on the public site.
  // Content-Signal syntax: https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/
  const robotsText = production ? `User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\n\nSitemap: ${url.origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';
  const headersText = [
    '# Generated from the explicit site policy. Static Assets rules; Astro preview does not apply them.',
    '/*',
    ...(production ? [] : ['  X-Robots-Tag: noindex, nofollow']),
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
    ...[['md', 'text/markdown'], ['bib', 'application/x-bibtex'], ['xml', 'application/xml'], ['json', 'application/json'], ['txt', 'text/plain']].flatMap(([ext, type]) => [`/*.${ext}`, `  Content-Type: ${type}; charset=utf-8`, '']),
    ...mathFiles.flatMap(file => [file.route, `  Content-Disposition: attachment; filename="${file.name}"`, '']),
    '/archives/timestamp/Radiolaria-39.json',
    '  Content-Disposition: attachment; filename="Radiolaria-39.json"', '',
    '/archives/timestamp/Radiolaria-39.json.ots',
    '  Content-Type: application/octet-stream',
    '  Content-Disposition: attachment; filename="Radiolaria-39.json.ots"', '',
    '/downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt',
    '  Content-Disposition: attachment; filename="RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt"',
    '',
    ...(production ? ['/search/', '  X-Robots-Tag: noindex, follow', '', '/search/index.html', '  X-Robots-Tag: noindex, follow', '', '/404.html', '  X-Robots-Tag: noindex, nofollow', '', 'https://long-math-84ec.akhtanin.workers.dev/*', '  X-Robots-Tag: noindex, nofollow', ''] : []),
  ].join('\n');
  return Object.freeze({ mode, origin: url.origin, outputDir: production ? 'dist' : 'dist-preview', edition: siteEdition, labels, robotsMeta, robotsText, headersText, sitemapIncludes: route => !Object.hasOwn(serviceRobots, route) });
}

export const getSiteOrigin = (env = process.env) => getSitePolicy(env).origin;
