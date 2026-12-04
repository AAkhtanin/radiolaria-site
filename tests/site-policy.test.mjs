import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { getSitePolicy, getSiteOrigin, siteEdition } from '../src/lib/origin.mjs';
import { staticPolicyIntegration } from '../src/lib/static-policy.mjs';

const preview = () => getSitePolicy({ SITE_MODE: 'preview', SITE_ORIGIN: 'http://127.0.0.1:4321' });
const production = () => getSitePolicy({ SITE_MODE: 'production', SITE_ORIGIN: 'https://radiolaria.dev' });

test('missing mode is preview even when the bundler uses NODE_ENV=production', () => {
  const policy = getSitePolicy({ NODE_ENV: 'production', SITE_ORIGIN: 'http://localhost:4321' });
  assert.equal(policy.mode, 'preview');
  assert.equal(policy.outputDir, 'dist-preview');
  assert.equal(policy.robotsMeta('/vision/'), 'noindex,nofollow');
  assert.throws(() => getSitePolicy({ NODE_ENV: 'production', SITE_ORIGIN: 'https://radiolaria.dev' }));
});

test('origin is required and only the two named modes exist', () => {
  for (const env of [{}, { SITE_MODE: 'production' }, { SITE_ORIGIN: '' }, { SITE_MODE: '', SITE_ORIGIN: 'http://localhost' }, { SITE_MODE: 'staging', SITE_ORIGIN: 'https://radiolaria.dev' }, { SITE_MODE: 'Production', SITE_ORIGIN: 'https://radiolaria.dev' }]) assert.throws(() => getSitePolicy(env));
});

test('preview accepts only explicit HTTP loopback names and valid ports', () => {
  for (const origin of ['http://localhost', 'http://localhost:4321/', 'http://127.0.0.1:65000', 'http://[::1]:4321']) {
    assert.equal(getSiteOrigin({ SITE_MODE: 'preview', SITE_ORIGIN: origin }), new URL(origin).origin);
  }
  for (const origin of ['https://localhost', 'http://127.1:4321', 'http://2130706433', 'http://0.0.0.0:4321', 'http://localhost.evil.example', 'http://localhost:65536', 'http://localhost:0', 'http://user@localhost', 'http://localhost/path', 'http://localhost/?q=x', 'http://localhost/#x', ' http://localhost', 'http://localhost\n']) assert.throws(() => getSitePolicy({ SITE_MODE: 'preview', SITE_ORIGIN: origin }), origin);
});

test('production requires the exact approved HTTPS origin without URL-normalization shortcuts', () => {
  for (const origin of ['https://radiolaria.dev', 'https://radiolaria.dev/']) assert.equal(getSiteOrigin({ SITE_MODE: 'production', SITE_ORIGIN: origin }), 'https://radiolaria.dev');
  for (const origin of ['http://radiolaria.dev', 'https://www.radiolaria.dev', 'https://radiolaria.dev:443', 'https://radiolaria.dev:8443', 'https://radiolaria.dev.', 'https://RADIOLARIA.DEV', 'https://user@radiolaria.dev', 'https://radiolaria.dev/path', 'https://radiolaria.dev/?', 'https://radiolaria.dev/#', 'https://radiolaria.dev/../', 'https://radiolaria.dev.evil.example', 'https://radiolaria.dev\\@evil.example', 'http://127.0.0.1:4321']) assert.throws(() => getSitePolicy({ SITE_MODE: 'production', SITE_ORIGIN: origin }), origin);
});

test('production normal pages and machine files have no inherited robots restriction', () => {
  const policy = production();
  for (const route of ['/', '/vision/', '/demonstrations/wedding/', '/read-with-ai/', '/read-with-ai/start/', '/workshop/work-assistant-handoff/read/', '/downloads/cases/example.xml']) assert.equal(policy.robotsMeta(route), null);
  assert.match(policy.robotsText, /^User-agent: \*\nContent-Signal: [^\n]+\nAllow: \/\n/);
  assert.match(policy.robotsText, /Sitemap: https:\/\/radiolaria\.dev\/sitemap\.xml/);
  assert.doesNotMatch(policy.robotsText, /Disallow/);
  const globalHeaders = policy.headersText.split('\n\n').find(block => block.split('\n').includes('/*'));
  assert.doesNotMatch(globalHeaders, /X-Robots-Tag/);
  assert.match(globalHeaders, /X-Content-Type-Options: nosniff/);
  assert.match(globalHeaders, /Referrer-Policy: strict-origin-when-cross-origin/);
  for (const type of ['text/markdown', 'application/xml', 'application/json', 'text/plain']) assert.ok(policy.headersText.includes(`Content-Type: ${type}; charset=utf-8`));
});

test('service exceptions are exact and the secondary host rule cannot match radiolaria.dev', () => {
  const policy = production();
  assert.equal(policy.robotsMeta('/search/'), 'noindex,follow');
  assert.equal(policy.robotsMeta('/404.html'), 'noindex,nofollow');
  assert.equal(policy.sitemapIncludes('/search/'), false);
  assert.equal(policy.sitemapIncludes('/404.html'), false);
  assert.equal(policy.sitemapIncludes('/sitemap/'), true);
  assert.match(policy.headersText, /https:\/\/long-math-84ec\.akhtanin\.workers\.dev\/\*\n  X-Robots-Tag: noindex, nofollow/);
  assert.doesNotMatch(policy.headersText, /https:\/\/radiolaria\.dev\/\*\n  X-Robots-Tag/);
});

test('preview is denied to crawlers and its labels cannot be inherited by production', () => {
  const before = preview(); const publicPolicy = production(); const after = preview();
  assert.equal(before.robotsText, 'User-agent: *\nDisallow: /\n');
  assert.doesNotMatch(before.robotsText, /^(?:Content-Signal|Allow):/mi);
  assert.match(before.headersText, /\/\*\n  X-Robots-Tag: noindex, nofollow/);
  assert.equal(publicPolicy.labels.footer, 'Website edition');
  assert.equal(publicPolicy.labels.status, 'Website explanation');
  assert.doesNotMatch(publicPolicy.labels.searchFailure, /built preview/);
  assert.equal(after.labels.footer, before.labels.footer);
  assert.equal(after.headersText, before.headersText);
  assert.equal(publicPolicy.outputDir, 'dist');
});

test('production permits search, AI reading and AI training for public content', () => {
  const robots = production().robotsText;
  assert.deepEqual([...robots.matchAll(/^User-agent:\s*(.+)$/gm)].map(match => match[1]), ['*']);
  const signals = [...robots.matchAll(/^Content-Signal:\s*(.+)$/gm)];
  assert.equal(signals.length, 1);
  assert.deepEqual(Object.fromEntries(signals[0][1].split(',').map(signal => signal.trim().split('='))), {
    search: 'yes', 'ai-input': 'yes', 'ai-train': 'yes',
  });
  assert.doesNotMatch(robots, /Disallow:|(?:search|ai-input)=no\b/i);
  for (const origin of ['http://localhost:4321', 'http://127.0.0.1:4321', 'http://[::1]:4321']) {
    const policy = getSitePolicy({ SITE_MODE: 'preview', SITE_ORIGIN: origin });
    assert.equal(policy.robotsText, 'User-agent: *\nDisallow: /\n');
    assert.equal(policy.robotsMeta('/'), 'noindex,nofollow');
  }
});

test('preview → production → preview writes isolated serving controls without changing production', async () => {
  const root = await mkdtemp(join(tmpdir(), 'radiolaria-policy-'));
  try {
    const emit = async policy => {
      const dir = join(root, policy.outputDir); await mkdir(dir, { recursive: true });
      await staticPolicyIntegration(policy).hooks['astro:build:done']({ dir: pathToFileURL(dir + '/') });
      return Promise.all(['robots.txt', '_headers'].map(name => readFile(join(dir, name), 'utf8')));
    };
    const initial = await emit(preview()); const published = await emit(production()); const again = await emit(preview());
    assert.deepEqual(again, initial);
    assert.deepEqual(await Promise.all(['robots.txt', '_headers'].map(name => readFile(join(root, 'dist', name), 'utf8'))), published);
    assert.notDeepEqual(initial, published);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('Reader edition is explicit and invariant across modes rather than clock-derived', () => {
  assert.equal(siteEdition.revision, 'Task06');
  assert.equal(siteEdition.date, '2026-10-02');
  assert.match(siteEdition.reader_metadata_replacements[0].after, /^Task06 publication metadata revision · 2026-10-02\. Website publication edition;/);
  assert.deepEqual(preview().edition, production().edition);
  assert.equal(preview().edition.reader_edition, 'site-2026-10-02-task06-publication');
});
