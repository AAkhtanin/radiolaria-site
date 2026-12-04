#!/usr/bin/env node
// Produce a visual-only, network-independent representation of verified public
// build HTML. This does not publish, start a server, or claim HTTP/browser checks.
import { readFileSync, writeFileSync, mkdirSync, realpathSync, lstatSync } from 'node:fs';
import { resolve, relative, dirname, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';

const root = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const args = process.argv.slice(2);
const options = {};
for (let i = 0; i < args.length; i += 2) {
  if (!['--dist', '--route', '--label', '--out-dir'].includes(args[i]) || !args[i + 1]) throw new Error('Usage: node scripts/task06-inline-snapshot.mjs --dist <verified-dist> --route /vision/ --label before|after [--out-dir review/task06-snapshot-inputs]');
  if (options[args[i]]) throw new Error('Duplicate option');
  options[args[i]] = args[i + 1];
}
if (!options['--dist'] || !options['--route'] || !['before', 'after'].includes(options['--label'])) throw new Error('Explicit verified dist, route and before/after label are required');
const dist = realpathSync(resolve(options['--dist']));
const route = options['--route'];
if (!/^\/(?:[a-z0-9-]+\/)*$/.test(route) && route !== '/404.html') throw new Error('Only a normalized built HTML route is accepted');
const htmlRelative = route === '/404.html' ? '404.html' : `${route.slice(1)}index.html`;
const outputDirectory = resolve(root, options['--out-dir'] || 'review/task06-snapshot-inputs');
if (!relative(resolve(root, 'review'), outputDirectory).startsWith('task06-') || !outputDirectory.startsWith(resolve(root, 'review') + sep)) throw new Error('Snapshot inputs must remain in the private review/task06-* area');
const sources = [];
const cache = new Map();
function readPublic(path, kind) {
  const lexical = resolve(dist, path);
  if (!lexical.startsWith(dist + sep) || !lstatSync(lexical).isFile() || lstatSync(lexical).isSymbolicLink()) throw new Error('Source must be a regular public build file');
  const actual = realpathSync(lexical);
  if (!actual.startsWith(dist + sep)) throw new Error('Public source escapes build directory');
  if (!cache.has(actual)) {
    const bytes = readFileSync(actual);
    if (bytes.length > 2_000_000) throw new Error('Unexpectedly large visual input');
    cache.set(actual, bytes);
    sources.push({ public_path: '/' + relative(dist, actual).split(sep).join('/'), kind, bytes: bytes.length, sha256: sha(bytes) });
  }
  return cache.get(actual);
}
function localPath(url) {
  if (url.startsWith('data:') || url.startsWith('#')) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) throw new Error('External resource URL is not allowed in supplied HTML');
  const path = decodeURIComponent(new URL(url, 'https://radiolaria.dev' + route).pathname);
  if (path.includes('..') || path.includes('\\')) throw new Error('Unsafe resource path');
  return path.slice(1);
}
function inlineImage(url) {
  if (url.startsWith('data:image/webp;base64,')) return url;
  const path = localPath(url);
  if (!path || extname(path) !== '.webp' || !path.startsWith('assets/')) throw new Error('Only existing local WebP resources may be embedded');
  return 'data:image/webp;base64,' + readPublic(path, 'image').toString('base64');
}
function inlineCSS(css) {
  if (/@import\b/i.test(css) || /sourceMappingURL/i.test(css)) throw new Error('CSS imports/source maps require explicit review');
  return css.replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/g, (all, quote, url) => url.startsWith('#') ? all : `url("${inlineImage(url.trim())}")`);
}
const original = readPublic(htmlRelative, 'html');
const $ = load(original.toString('utf8'), { scriptingEnabled: false });
const originalIds = $('[id]').map((_, el) => $(el).attr('id')).get();
const scriptsRemoved = $('script').length;
$('script').remove();
const textBefore = $('body').text().replace(/\s+/g, ' ').trim();
let handlersRemoved = 0;
$('*').each((_, el) => {
  for (const name of Object.keys(el.attribs || {})) if (/^on/i.test(name)) { $(el).removeAttr(name); handlersRemoved++; }
});
if ($('iframe, object, embed, audio, video, base').length) throw new Error('Unsupported active/external embedding in source HTML');
const stylesheetCount = $('link[rel="stylesheet"]').length;
$('link[rel="stylesheet"]').each((_, el) => {
  const href = $(el).attr('href'); const path = href && localPath(href);
  if (!path || extname(path) !== '.css') throw new Error('Unexpected stylesheet source');
  const css = inlineCSS(readPublic(path, 'stylesheet').toString('utf8'));
  const style = $('<style></style>').text(css);
  if ($(el).attr('media')) style.attr('media', $(el).attr('media'));
  $(el).replaceWith(style);
});
// Resource hints cannot load anything in this visual-only input. Ordinary
// canonical, Markdown alternate, source and navigation links are preserved.
const hints = $('link[rel="preload"], link[rel="modulepreload"], link[rel="prefetch"], link[rel="preconnect"], link[rel="dns-prefetch"]');
const resourceHintsRemoved = hints.length; hints.remove();
$('style').each((_, el) => $(el).text(inlineCSS($(el).text())));
$('[style]').each((_, el) => $(el).attr('style', inlineCSS($(el).attr('style'))));
$('img, source').each((_, el) => {
  const src = $(el).attr('src'); if (src) $(el).attr('src', inlineImage(src));
  const srcset = $(el).attr('srcset');
  if (srcset) $(el).attr('srcset', srcset.split(',').map(item => {
    const [url, descriptor, extra] = item.trim().split(/\s+/);
    if (!url || extra || descriptor && !/^\d+(?:\.\d+)?[wx]$/.test(descriptor)) throw new Error('Unsupported srcset');
    return inlineImage(url) + (descriptor ? ' ' + descriptor : '');
  }).join(', '));
  if (el.tagName === 'img') $(el).attr('loading', 'eager');
});
$('head').prepend('<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">');
if ($('[src]').toArray().some(el => !/^(?:img|source)$/.test(el.tagName) || !$(el).attr('src').startsWith('data:image/webp;base64,'))) throw new Error('Non-embedded source remains');
if ($('body').text().replace(/\s+/g, ' ').trim() !== textBefore) throw new Error('Visible body text changed');
const afterIds = $('[id]').map((_, el) => $(el).attr('id')).get();
if (JSON.stringify(originalIds) !== JSON.stringify(afterIds)) throw new Error('Anchor inventory changed');
const html = $.html();
if (/\/Users\/|\/private\/tmp|\.task06-backups|CLOUDFLARE_API_TOKEN/.test(html)) throw new Error('Private marker found in transformed HTML');
if (Buffer.byteLength(html) > 3_000_000) throw new Error('Transformed input exceeds bounded visual size');
mkdirSync(outputDirectory, { recursive: true });
const name = `${options['--label']}-${route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replaceAll('/', '-')}`;
const output = resolve(outputDirectory, `${name}.html`);
const receiptPath = resolve(outputDirectory, `${name}.json`);
const receipt = {
  task: 'Task06', prepared_at: new Date().toISOString(), phase: options['--label'], route,
  source_dist: dist, output_html: relative(root, output), sources,
  transformed: { bytes: Buffer.byteLength(html), sha256: sha(Buffer.from(html)) },
  changes: { scripts_removed: scriptsRemoved, inline_handlers_removed: handlersRemoved, resource_hints_removed: resourceHintsRemoved, stylesheets_embedded: stylesheetCount, images: 'Same public WebP bytes, embedded as data URLs; eager loading only for complete static capture', csp: 'Network/script/form execution disabled for this supplied-HTML rendering' },
  preserved: ['Visible body text after removing executable scripts', 'Ordered anchor IDs', 'Ordinary navigation/canonical/Markdown/source links', 'Original CSS and WebP content'],
  scope: 'Prepared actual-build HTML for Cloudflare supplied-HTML rendering. Not a live URL, deployment, HTTP routing, clipboard, keyboard, native zoom or dynamic search result.',
  screenshot: 'NOT_RUN; this helper does not call a browser or external API',
  request_blueprint: { method: 'POST', path: '/accounts/f73e03e2155d8f2b8911cf2010a787d4/browser-rendering/snapshot', body_fields: { html: 'Read output_html bytes locally; never substitute a private task/report', setJavaScriptEnabled: false, viewport: { width: 1440, height: 900 }, screenshotOptions: { fullPage: true, type: 'png' }, rejectRequestPattern: ['^https?://.*'] }, response: 'Cloudflare response.result.screenshot is base64 PNG; decode into private review. result.content is rendered HTML; meta describes this rendering. API status200 is not a live target HTTP200 for html input.' }
};
writeFileSync(output, html, { flag: 'wx' });
writeFileSync(receiptPath, JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ output_html: relative(root, output), receipt: relative(root, receiptPath), transformed: receipt.transformed, source_files: sources.length, scope: receipt.scope }));
