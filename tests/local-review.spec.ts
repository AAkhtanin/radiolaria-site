import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { createServer } from 'node:http';
import { resolve, extname, sep } from 'node:path';
import { getSiteOrigin } from '../src/lib/origin.mjs';
import { inspectTask04Baseline, readTask04SourceFingerprint } from '../scripts/task04-review-utils.mjs';

const origin = getSiteOrigin();
const demoCards = JSON.parse(readFileSync('src/data/demo-cards.json', 'utf8')) as { id: string; title: string; eyebrow: string; lead: string; body: string; scope: string; href: string }[];
async function expectDemoCards(page: Page, catalogue = false) {
  const selector = catalogue ? '[data-case-card]' : '.home-demo-grid > [data-demo-card]';
  const attribute = catalogue ? 'data-case-card' : 'data-demo-card';
  const heading = catalogue ? 'h2' : 'h3';
  const width = await page.evaluate(() => innerWidth);
  if (!catalogue) {
    const intro = page.locator('.home-explore-the-demonstrations .home-section-content > p');
    await expect(intro.nth(0)).toHaveText('Different tasks. One kernel. One constitution.');
    await expect(intro.nth(0).locator('strong')).toHaveText('Different tasks. One kernel. One constitution.');
    await expect(intro.nth(1)).toHaveText('Each demonstration uses the Radiolaria kernel under one shared constitution for work, evidence, time and authority. Domain tasks and adapters change; these common rules remain. The examples show recurring problem patterns that can be adapted to similar tasks in other domains.');
    await expect(page.getByText('Follow the task, the work that ran and the evidence it left.', { exact: true })).toHaveCount(0);
  }
  await expect(page.locator(selector)).toHaveCount(catalogue ? 10 : 9);
  expect(await page.locator(selector).evaluateAll((items, name) => items.map(el => el.getAttribute(name)), attribute)).toEqual([...demoCards.map(card => card.id), ...(catalogue ? ['experience'] : [])]);
  for (const expected of demoCards) {
    const card = page.locator(`[${attribute}="${expected.id}"]`);
    expect(await card.evaluate(el => parseFloat(getComputedStyle(el).rowGap)), `${expected.id} keeps the intended Home/catalogue block spacing`).toBe(catalogue ? 14 : 10);
    await expect(card.locator(heading)).toHaveText(expected.title);
    await expect(card.locator(`${heading} a`)).toHaveAttribute('href', expected.href);
    await expect(card.locator(`${heading} a`)).toHaveAccessibleName(expected.title);
    await expect(card.locator('a')).toHaveCount(catalogue ? 3 : 1);
    await expect(card.locator('a a, details')).toHaveCount(0);
    for (const field of ['eyebrow', 'lead', 'body', 'scope'] as const) {
      const text = card.locator(`.demo-card-${field}`);
      await expect(text).toHaveText(expected[field]); await expect(text).toBeVisible();
      const style = await text.evaluate(el => ({ size: parseFloat(getComputedStyle(el).fontSize), lineHeight: parseFloat(getComputedStyle(el).lineHeight), overflow: getComputedStyle(el).textOverflow, clamp: getComputedStyle(el).webkitLineClamp, clipped: el.scrollHeight > el.clientHeight + 1 }));
      expect(style.overflow).not.toBe('ellipsis'); expect(['none', ''].includes(style.clamp)).toBe(true); expect(style.clipped).toBe(false);
      if (field === 'body') {
        const expectedSize = catalogue ? (width <= 700 ? 17 : 18) : 16;
        expect(style.size, `${expected.id} keeps exact Home density and unchanged catalogue type`).toBeCloseTo(expectedSize, 2);
        expect(style.lineHeight / style.size, `${expected.id} keeps the correct Home/catalogue line spacing`).toBeCloseTo(catalogue ? 1.6 : 1.5, 2);
      }
    }
    if (catalogue) {
      await expect(card.locator('a[href$=".xml"]')).toBeVisible();
      await expect(card.locator('a[href$=".txt"]')).toBeVisible();
    }
  }
  const columns = await page.locator(catalogue ? '.case-grid' : '.home-demo-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length);
  expect(columns, 'Demo cards adapt to desktop, tablet and mobile').toBe(width > 1100 ? 3 : width > 700 ? 2 : 1);
}
const homeBridgeColumns = [
  { eyebrow: 'CONTINUING WORK', heading: 'Keep context. Continue the work.', href: '/demonstrations/workspace/', link: 'See selective recomputation →' },
  { eyebrow: 'ZERO TRUST', heading: 'Cryptography. Verifiable replay.', href: '/research/#evidence-and-verification', link: 'Examine the evidence →' },
  { eyebrow: 'COMPUTE CHOICE', heading: 'Replaceable models. Compute collapse.', href: '/demonstrations/experience/#reuse-avoids-domain-work-and-keeps-current-review', link: 'See computation reused →' },
];
async function expectHomeBridge(page: Page) {
  await expect(page.locator('h1')).toHaveText('Computing, assembled around intent.');
  const intro = page.locator('.hero-description p, p.hero-description');
  await expect(intro).toHaveText([
    'Radiolaria OS is a computing architecture with a working execution kernel and runtime. It assembles AI models, programs, solvers, services and devices around a continuing human task, connecting computation, memory, time and each owner’s authority.',
    'The published reference v0.1 includes source code, contracts and recorded demonstrations—a foundation for building domain-specific systems.',
  ]);
  await expect(intro.first().locator('strong')).toHaveText('Radiolaria OS is a computing architecture with a working execution kernel and runtime.');
  await expect(page.locator('h2#human-attention-should-not-be-the-glue-between-applications')).toHaveText('What Radiolaria changes');
  const bridge = page.locator('[data-home-bridge]'); await expect(bridge).toBeVisible();
  const columns = bridge.locator(':scope > section'); await expect(columns).toHaveCount(3);
  for (const [index, expected] of homeBridgeColumns.entries()) {
    const column = columns.nth(index);
    await expect(column.locator('.eyebrow')).toHaveText(expected.eyebrow);
    await expect(column.locator('h3')).toHaveText(expected.heading);
    await expect(column.locator('a')).toHaveText(expected.link);
    await expect(column.locator('a')).toHaveAttribute('href', expected.href);
    await expect(column.locator('a')).toBeVisible();
  }
  await expect(columns.nth(0)).toContainText('recomputes affected work');
  await expect(columns.nth(1)).toContainText('Protected secrets stay outside LLM context');
  await expect(columns.nth(1)).toContainText('Offline replay checks recorded traces without repeating effects');
  await expect(columns.nth(2)).toContainText('checked reuse of a still-valid result');
  await expect(columns.nth(2)).toContainText('Permissions are checked again.');
  for (const oldLabel of ['Before', 'With Radiolaria', 'Outcome']) await expect(bridge.locator('.eyebrow').filter({ hasText: new RegExp(`^${oldLabel}$`) })).toHaveCount(0);
}
const contentRoutes = [
  '/', '/vision/', '/understand/', '/demonstrations/', '/demonstrations/workspace/',
  '/build/', '/research/', '/about/', '/read-with-ai/', '/read-with-ai/start/',
  '/workshop/', '/workshop/work-assistant-handoff/', '/downloads/',
  '/demonstrations/wedding/', '/demonstrations/football/', '/demonstrations/sentinel/',
  '/demonstrations/testflix/', '/demonstrations/airline/', '/demonstrations/supplier/',
  '/demonstrations/experience/', '/demonstrations/external-drs/', '/research/incident-atlas/',
  '/research/geometry/', '/build/football-authorship/', '/understand/growth/', '/understand/one-kernel/',
] as const;
const utilityRoutes = ['/search/', '/sitemap/', '/404.html', '/workshop/work-assistant-handoff/read/'] as const;
const routes = [...contentRoutes, ...utilityRoutes];
const focusCases = ['workspace', 'wedding', 'football', 'sentinel', 'testflix', 'airline', 'supplier', 'experience', 'external-drs', 'incident-atlas'];
const handoffPath = '/downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt';
const baselineDist = resolve(process.env.TASK04_BASELINE_DIST || 'review/task04-baseline/dist');
const baselineState = inspectTask04Baseline(baselineDist, resolve('dist'));
const reviewDir = resolve(process.env.TASK04_REVIEW_DIR || 'review');
const shotDir = resolve(reviewDir, 'task04-screenshots');
const widths = [1440, 1024, 390, 320] as const;
const comparisonPages = [['/', 'home'], ['/demonstrations/', 'catalogue']] as const;
const detailPages = [
  ['/demonstrations/wedding/', 'wedding'], ['/research/incident-atlas/', 'incident-atlas'],
  ['/build/football-authorship/', 'football-authorship'], ['/workshop/', 'workshop'],
  ['/read-with-ai/start/', 'ai-start'], ['/understand/one-kernel/', 'one-kernel'],
] as const;
const shotPages = [...comparisonPages, ...detailPages];
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
function treeFingerprint(root: string) {
  const rows: [string, string][] = [];
  const visit = (directory: string) => {
    for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) visit(path);
      else if (entry.isFile()) rows.push([path.slice(root.length + 1), sha256(readFileSync(path))]);
    }
  };
  visit(root);
  return { files: rows.length, sha256: sha256(Buffer.from(JSON.stringify(rows))), basis: 'Sorted relative file paths and each regular file SHA-256' };
}
function save(name: string, value: unknown) {
  mkdirSync(reviewDir, { recursive: true });
  writeFileSync(resolve(reviewDir, `task04-${name}.json`), JSON.stringify({ recorded_at: new Date().toISOString(), ...value as object }, null, 2) + '\n');
}
function htmlFile(root: string, route: string) {
  return resolve(root, `.${route.endsWith('/') ? route + 'index.html' : route}`);
}
async function noHorizontalOverflow(page: Page, label: string) {
  const size = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  expect(size.scrollWidth, label).toBeLessThanOrEqual(size.width + 1);
  return size;
}
async function expectOpenAncestors(page: Page, id: string) {
  const target = page.locator(`[id="${id}"]`);
  await expect(target).toBeVisible();
  expect(await target.evaluate(el => {
    const states = []; let parent = el.parentElement;
    while (parent) { if (parent instanceof HTMLDetailsElement) states.push(parent.open); parent = parent.parentElement; }
    return states;
  })).not.toContain(false);
}

// This read-only loopback server exists only for the duration of the future
// screenshot test. It renders the preserved Task04 current-prechange build; it does not rebuild it.
async function serveBaseline() {
  const mime: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.wasm': 'application/wasm' };
  const server = createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname);
      let file = htmlFile(baselineDist, pathname);
      if (!file.startsWith(baselineDist + sep)) { res.writeHead(403).end(); return; }
      if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end('Missing preserved baseline route'); return; }
      res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(readFileSync(file));
    } catch { res.writeHead(400).end(); }
  });
  await new Promise<void>((done, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', done); });
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Baseline server has no loopback address');
  return { origin: `http://127.0.0.1:${address.port}`, close: () => new Promise<void>((done, reject) => server.close(error => error ? reject(error) : done())) };
}

test('exact 26 content routes, 30 HTML files, Markdown, real 404 and original handoff bytes', async ({ request, page }) => {
  expect(contentRoutes).toHaveLength(26);
  expect(routes).toHaveLength(30);
  expect(new Set(routes).size).toBe(30);
  const built: string[] = [];
  function visit(directory: string) {
    for (const e of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, e.name);
      if (e.isDirectory()) visit(path);
      else if (e.name.endsWith('.html')) built.push(path);
    }
  }
  visit(resolve('dist'));
  expect(built.sort()).toEqual(routes.map(route => htmlFile(resolve('dist'), route)).sort());
  for (const route of routes) {
    const response = await request.get(route);
    if (route === '/404.html') expect([200, 404]).toContain(response.status());
    else expect(response.status(), route).toBe(200);
    expect(response.headers()['content-type'], route).toMatch(/^text\/html(?:;|$)/i);
    expect(await response.text(), route).toMatch(/<h1\b/);
  }
  for (const route of contentRoutes) {
    const markdown = await request.get(`${route}index.md`);
    expect(markdown.status(), route).toBe(200);
    expect(markdown.headers()['content-type'], route).toMatch(/^text\/(?:markdown|plain)(?:;|$)/i);
    expect((await markdown.body()).length, route).toBeGreaterThan(500);
  }
  expect((await request.get('/workshop/work-assistant-handoff/read/index.md')).status()).toBe(200);
  const missing = await request.get('/this-page-does-not-exist-task04/');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('find your way');
  const download = await request.get(handoffPath);
  const bytes = await download.body();
  expect(download.status()).toBe(200);
  expect(download.headers()['content-type']).toMatch(/^text\/plain(?:;|$)/i);
  expect(bytes.byteLength).toBe(201587);
  expect(sha256(bytes)).toBe('923094f179625462303dd70d1e84ad4482de257ed97b5375c417516fce4700f7');
  expect(bytes.equals(readFileSync(`public${handoffPath}`))).toBe(true);
  const sourceMap = await request.get('/read-with-ai/source-map.json');
  expect(sourceMap.status()).toBe(200); expect(sourceMap.headers()['content-type']).toMatch(/^application\/json(?:;|$)/i);
  const map = await sourceMap.json() as { pages: { route: string; topic_url: string }[] };
  expect(map.pages.map(entry => entry.route).sort()).toEqual([...contentRoutes].sort());
  for (const entry of map.pages) {
    expect(new URL(entry.topic_url).origin).toBe(origin);
    const topic = await request.get(entry.topic_url); expect(topic.status(), entry.route).toBe(200);
    expect(topic.headers()['content-type']).toMatch(/^application\/json(?:;|$)/i);
  }
  await page.goto('/workshop/work-assistant-handoff/read/');
  expect((await page.locator('pre.handoff-text').allTextContents()).join('')).toBe(bytes.toString('utf8'));
  expect(await page.locator('.handoff-text script').count()).toBe(0);
});

test('all 20 focus downloads have their declared bytes, hashes, case links and complete structure', async ({ request, page }) => {
  const readers = JSON.parse(readFileSync('src/data/case-readers.generated.json', 'utf8')) as { id: string; case_id: string; local_route: string; filename: string; bytes: number; sha256: string; section_count: number; section_ids: string[] }[];
  expect(readers).toHaveLength(20);
  expect(new Set(readers.map(r => r.id)).size).toBe(20);
  expect([...new Set(readers.map(r => r.case_id))].sort()).toEqual([...focusCases].sort());
  await page.goto('/downloads/');
  const observed = [];
  for (const reader of readers) {
    expect(readers.filter(r => r.case_id === reader.case_id)).toHaveLength(2);
    await expect(page.locator(`main a[href="${reader.local_route}"]`).first()).toBeVisible();
    const response = await request.get(reader.local_route);
    expect(response.status(), reader.id).toBe(200);
    expect(response.headers()['content-type'], reader.id).toMatch(reader.filename.endsWith('.xml') ? /^(?:application|text)\/xml(?:;|$)/i : /^text\/plain(?:;|$)/i);
    const bytes = await response.body();
    expect(bytes.length, reader.id).toBe(reader.bytes);
    expect(sha256(bytes), reader.id).toBe(reader.sha256);
    expect(bytes.equals(readFileSync(`public${reader.local_route}`)), reader.id).toBe(true);
    const text = bytes.toString('utf8');
    expect(text).toContain('END OF DOCUMENT');
    if (reader.filename.endsWith('.xml')) {
      const structure = await page.evaluate(xml => {
        const doc = new DOMParser().parseFromString(xml, 'application/xml');
        return { errors: doc.querySelectorAll('parsererror').length, count: doc.querySelectorAll('section').length, ids: [...doc.querySelectorAll('section')].map(s => s.id), caseId: doc.documentElement.getAttribute('id') };
      }, text);
      expect(structure).toEqual({ errors: 0, count: reader.section_count, ids: reader.section_ids, caseId: reader.case_id });
    } else expect(text).toContain(`CONTENTS · ${reader.section_count} sections · one file`);
    observed.push({ id: reader.id, http_status: response.status(), bytes: bytes.length, sha256: sha256(bytes) });
  }
  save('reader-downloads', { scope: 'Actual HTTP response bodies compared to local generated manifest and public bytes', observed });
});

test('Home → Understand → Workspace preserves the precise evidence route', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('link', { name: 'Understand Radiolaria' }).first().click();
  await expect(page).toHaveURL(/\/understand\/$/);
  await page.getByRole('link', { name: 'Workspace demonstration', exact: true }).click();
  await expect(page).toHaveURL(/\/demonstrations\/workspace\/$/);
  await expect(page.getByRole('link', { name: 'View source — P_temporal', exact: true })).toHaveAttribute('href', /800f38c3407b3f4ec93dc943c977ffeecb614881\/docs\/showcase\/radiolaria_os_v01\/references\/ews\/selected_field_projections.json$/);
  expect(errors).toEqual([]);
});

// Independent acceptance facts: opening a matching title alone does not prove
// that the reader reached the required explanation or the correct episode.
const searchMeaning = {
  workspace: [/16,000 PCM samples/, /photograph work remains retained/, /old action packet has expired/],
  quantum: [/W4 is a separate revision-1 problem/, /Rigetti Cepheus-1-108Q through Amazon Braket/, /10 logical qubits/, /local_repair: false/, /does not establish physical quantum error correction, noise suppression or quantum advantage/],
  wedding: [/Gemini 2\.5 Flash/, /WEDDING_INTENT_ORCHESTRATOR/, /WEDDING_REQUIREMENT_ARCHITECT/, /two REPLACE amendments/, /review → compile → solve → validate → consume/],
  runtime: [/three real Gemini 2\.5 Flash proposals: EXACT, SHIFT and VERIFY/, /allowance vector to \[0,30,0\]/, /VERIFY model did not see the later receipt/, /external model that wrote the program belongs to the authorship story/],
  authorship: [/External gpt-6-astra, ultra, default author/, /16\/16 native cases, 56 events and seven isolated mock executor starts/, /three Gemini runtime proposals are a separate experiment and a different model role/, /G55L subsequently admitted and published/, /Source admission does not turn a manifest into permission/],
  growth: [/WorkOutputBindingV01/, /WorkHistoricalOutputV01/, /parent consumes the retained child's exact result together with the newly computed selected child's result/, /RETIRED_RUNTIME_REFERENCE/],
  supplier: [/Supplier Water Filter/, /Supplier B remains BLOCKED/, /shipment HELD/, /business outcome of MIXED/, /six provider calls/, /Explicit human approval covers Supplier A only/],
  drs: [/receiving calculation changed from 96 to 102/, /E becomes B, then C, then a consumer's input/, /REVOKED/, /status_rollback/, /persist.*status before refusing further current use/],
  incident: [/20 case cards, 15 risk families, five domains, five experience consumers and seven effective samples/, /separate publication from the Geometry Atlas/, /CONTROLLED_BARRIER_STUB/, /Ticket and payment corridors are NOT_RUN here/],
  geometry: [/seven ways of looking at the same activity/, /distinct from the Incident-to-Proof Atlas/, /conceptual map, not a recorded composite execution/, /GEO-7 — Creating a component does not grant its authority/],
  testflix: [/Main V09 history/, /Separate V10 A\/B/, /plan:ab31 at 600 minor EUR/, /renewal='EXPLICIT_ONLY'/, /The Atlas is a separate playback profile/],
  legacy: [],
} satisfies Record<string, RegExp[]>;
const searchCases = [
  ['SILENT_CONTINUE', '/demonstrations/workspace/', 'workspace'],
  ['Rigetti', '/demonstrations/wedding/#quantum', 'quantum'], ['Cepheus', '/demonstrations/wedding/#quantum', 'quantum'],
  ['Braket', '/demonstrations/wedding/#quantum', 'quantum'], ['quantum', '/demonstrations/wedding/#quantum', 'quantum'],
  ['Gemini', '/demonstrations/wedding/', 'wedding'], ['model', '/demonstrations/wedding/', 'wedding'],
  ['Words changed the work that ran', '/demonstrations/wedding/#semantic-changes', 'wedding'],
  ['Gemini', '/demonstrations/football/', 'runtime'], ['model', '/demonstrations/football/', 'runtime'],
  ['Gemini', '/build/football-authorship/', 'authorship'], ['model', '/build/football-authorship/', 'authorship'],
  ['morphogenesis', '/understand/growth/', 'growth'], ['growth', '/understand/growth/', 'growth'],
  ['child', '/understand/growth/', 'growth'], ['nested', '/understand/growth/', 'growth'],
  ['Supplier', '/demonstrations/supplier/', 'supplier'], ['water filter', '/demonstrations/supplier/', 'supplier'],
  ['External DRS', '/demonstrations/external-drs/', 'drs'], ['revocation', '/demonstrations/external-drs/', 'drs'],
  ['Incident Atlas', '/research/incident-atlas/', 'incident'], ['Geometry', '/research/geometry/', 'geometry'], ['Geometry Atlas', '/research/geometry/', 'geometry'],
  ['HOW', '/build/football-authorship/', 'authorship'], ['WHAT', '/build/football-authorship/', 'authorship'],
  ['Testflix', '/demonstrations/testflix/', 'testflix'], ['renewal', '/demonstrations/testflix/', 'testflix'],
  ['Radiolaria', '*', 'legacy'], ['Hedgehog', '*', 'legacy'], ['Work', '*', 'legacy'], ['Root', '*', 'legacy'], ['memory', '*', 'legacy'],
] as const;
for (const [query, route, meaning] of searchCases) test(`Pagefind finds and opens ${query} → ${route}`, async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  const requested: string[] = []; page.on('request', req => requested.push(req.url()));
  await page.goto('/search/');
  await page.waitForLoadState('networkidle');
  expect(requested.some(url => url.includes('/pagefind/'))).toBe(false);
  await page.getByLabel('Search terms').fill(query);
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  const result = route === '*' ? page.locator('#search-results a').first() : page.locator(`#search-results a[href="${route}"]`).first();
  await expect(result).toBeVisible();
  const row = route === '*' ? page.locator('#search-results > li').first() : page.locator('#search-results > li').filter({ has: page.locator(`a[href="${route}"]`) });
  await expect(row.locator(':scope > h2 a')).not.toHaveText('Read result');
  await expect(row.locator(':scope > p')).toHaveText(/\S[\s\S]{30,}/);
  expect(requested.some(url => url.includes('/pagefind/'))).toBe(true);
  await result.click();
  if (route === '*') expect([...contentRoutes]).toContain(new URL(page.url()).pathname);
  else await expect.poll(() => { const u = new URL(page.url()); return u.pathname + u.hash; }).toBe(route);
  await expect(page.locator('h1')).toBeVisible();
  if (meaning === 'quantum') await expect(page.locator('#quantum')).toBeVisible();
  const body = page.locator('.reading-content');
  for (const expected of searchMeaning[meaning]) await expect(body, `${query}: ${expected}`).toContainText(expected);
  expect(errors).toEqual([]);
});

test('search type filter narrows actual Workspace evidence', async ({ page }) => {
  await page.goto('/search/');
  await page.getByLabel('Search terms').fill('SILENT_CONTINUE');
  await page.getByLabel('Kind of material').selectOption('demonstration');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  const result = page.locator('#search-results > li > h2 a[href="/demonstrations/workspace/"]');
  await expect(result).toBeVisible();
  const destinations = await page.locator('#search-results > li > h2 a').evaluateAll(links => links.map(el => new URL((el as HTMLAnchorElement).href).pathname));
  expect(destinations.length).toBeGreaterThan(0);
  expect(destinations.every(path => /^\/demonstrations\/[^/]+\/$/.test(path))).toBe(true);
  await result.click();
  await expect(page).toHaveURL(/\/demonstrations\/workspace\/$/);
});

test('all routes reflow at four widths; catalogue exposes a concrete case in the first viewport', async ({ page, browser }) => {
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  const external: string[] = []; page.on('request', request => { if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== origin) external.push(request.url()); });
  const consoleErrors: string[] = []; page.on('console', message => { if (message.type() === 'error' && !message.location().url.endsWith('/404.html')) consoleErrors.push(message.text()); });
  const broken: string[] = []; page.on('response', response => { if (response.status() >= 400 && new URL(response.url()).pathname !== '/404.html') broken.push(`${response.status()} ${response.url()}`); });
  const measurements = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      measurements.push({ route, ...await noHorizontalOverflow(page, `${route} at ${width}px`), scale: 1 });
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/demonstrations/');
  const top = await page.locator('main #workspace').boundingBox();
  expect(top).not.toBeNull();
  expect(top!.y).toBeLessThan(900);
  expect(errors).toEqual([]);
  expect(broken).toEqual([]);
  expect(consoleErrors).toEqual([]); expect(external).toEqual([]);
  save('reflow', { browser: browser.version(), method: 'Actual layout viewport widths at normal text size; not a browser zoom measurement', measurements });
});

test('Task04 comparison and after screenshots record actual captures and unavailable before separately', async ({ page, browser }) => {
  test.setTimeout(300_000);
  mkdirSync(shotDir, { recursive: true });
  const shots: object[] = [];
  let baseline: Awaited<ReturnType<typeof serveBaseline>> | undefined;
  let beforeContext: Awaited<ReturnType<typeof browser.newContext>> | undefined;
  let beforePage: Page | undefined;
  let beforeReason = baselineState.reason;
  if (baselineState.status === 'AVAILABLE') {
    try {
      baseline = await serveBaseline();
      beforeContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      beforePage = await beforeContext.newPage();
    } catch (error) { beforeReason = `Before service unavailable: ${String(error)}`; }
  }
  const snapshot = async (target: Page, base: string, phase: string, route: string, name: string, width: number, height: number, mode: 'full' | 'viewport' | 'footer' | 'evidence-open' | 'evidence-closed' = 'full') => {
    await target.setViewportSize({ width, height }); await target.goto(`${base}${route}`); await target.waitForLoadState('networkidle');
    const filename = `${shotDir}/${phase}-${name}-${width}x${height}.png`;
    if (mode === 'full' || mode === 'footer') {
      await target.locator('footer').scrollIntoViewIfNeeded();
      for (const img of await target.locator('footer img').all()) await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true);
      if (mode === 'full') await target.evaluate(() => scrollTo(0, 0));
    }
    if (mode.startsWith('evidence-')) {
      const detail = target.locator('details[data-secondary-disclosure="fields"]').first();
      const shouldOpen = mode === 'evidence-open';
      if (await detail.evaluate(el => (el as HTMLDetailsElement).open) !== shouldOpen) await detail.locator('summary').click();
      await detail.locator('..').screenshot({ path: filename });
    } else if (mode === 'footer') await target.locator('footer').screenshot({ path: filename });
    else await target.screenshot({ path: filename, fullPage: mode === 'full' });
    const file = htmlFile(phase === 'before' ? baselineDist : resolve('dist'), route);
    shots.push({ phase, route, width, height, capture: mode, filename, source_html_sha256: sha256(readFileSync(file)), captured_at: new Date().toISOString(), status: 'CAPTURED_PENDING_VISUAL_REVIEW' });
  };
  try {
    for (const width of widths) for (const [route, name] of comparisonPages) {
      if (baseline && beforePage && !beforeReason) {
        try { await snapshot(beforePage, baseline.origin, 'before', route, name, width, 900); }
        catch (error) { beforeReason = `Before page/capture unavailable: ${String(error)}`; }
      }
      if (beforeReason || !baseline || !beforePage) shots.push({ phase: 'before', route, width, height: 900, status: 'UNAVAILABLE', reason: beforeReason || 'Preserved baseline could not be served; no before image substituted.' });
      await snapshot(page, origin, 'after', route, name, width, 900);
    }
    for (const width of [1440, 390]) for (const [route, name] of detailPages) await snapshot(page, origin, 'after', route, name, width, 900);
    await snapshot(page, origin, 'after', '/', 'home-first-viewport', 1280, 800, 'viewport');
    await snapshot(page, origin, 'after', '/', 'home-full', 1280, 800);
    for (const width of [1440, 390]) {
      await snapshot(page, origin, 'after', '/', 'footer', width, 900, 'footer');
      await snapshot(page, origin, 'after', '/demonstrations/wedding/', 'wedding-evidence-open', width, 900, 'evidence-open');
      await snapshot(page, origin, 'after', '/demonstrations/wedding/', 'wedding-evidence-closed', width, 900, 'evidence-closed');
    }
  } finally {
    await beforeContext?.close(); await baseline?.close();
    save('screenshots', { run_id: process.env.TASK04_RUN_ID, baseline: baselineState, before_service: beforePage && !beforeReason ? 'AVAILABLE' : 'UNAVAILABLE_OR_PARTIAL', before_reason: beforeReason, current_source_fingerprint: readTask04SourceFingerprint(resolve('.')), current_build_fingerprint: treeFingerprint(resolve('dist')), current_origin: origin, browser: browser.version(), visual_review: 'NOT_PERFORMED_BY_SCREENSHOT_CAPTURE', shots });
  }
});

test('Home communicates the bridge, three proof events, authorship and shared formulas', async ({ page }) => {
  const observations = [];
  const homeFormulaText = ['Capability ≠ Authority', 'Proposal ≠ Authority', 'Result ≠ Permission', 'Delegating Work ≠ Delegating Authority'];
  const labels = Object.fromEntries([...demoCards.map(card => [card.id, card.title]), ['experience', 'Experience']]);
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 1024, height: 900 }, { width: 390, height: 900 }, { width: 320, height: 900 }]) {
    await page.setViewportSize(viewport); await page.goto('/');
    const brand = page.locator('.site-header').getByRole('link', { name: 'Radiolaria home', exact: true });
    await expect(brand).toHaveAttribute('href', '/'); await expect(brand.locator('[data-brand-mark]')).toBeVisible();
    await expect(page.locator('h1')).toHaveText('Computing, assembled around intent.');
    const bridge = page.locator('[data-home-bridge]'); await expect(bridge).toBeVisible();
    await expectHomeBridge(page);
    await expectDemoCards(page);
    await expect(page.locator('h2#explore-the-demonstrations')).toHaveText('Explore the demonstrations');
    const events = page.locator('[data-home-event]'); await expect(events).toHaveCount(3);
    await expect(events).toContainText([/Rigetti.*Cepheus-1-108Q.*Amazon Braket/s, /Gemini 2\.5 Flash/, /Three owners.*No SuperRoot/s]);
    await expect(events.nth(0)).toContainText(/no claim of quantum advantage/i);
    await expect(events.nth(1)).toContainText(/live.origin.*captured re.execution/i);
    await expect(events.nth(2)).toContainText(/effects were mock|mock transaction/i);
    for (const [index, href] of ['/demonstrations/wedding/#quantum', '/demonstrations/wedding/#semantic-changes', '/demonstrations/airline/'].entries()) await expect(events.nth(index).locator(`a[href="${href}"]`)).toBeVisible();
    const authorship = page.locator('[data-authorship-strip]'); await expect(authorship).toBeVisible();
    await expect(authorship).toContainText(/outside AI.*could not admit itself/s); await expect(authorship).toContainText(/HOW.*WHAT/);
    await expect(authorship.locator('a[href="/build/football-authorship/"]')).toBeVisible();
    for (const formula of homeFormulaText) await expect(page.locator('[data-formula]').filter({ hasText: formula }).first()).toBeVisible();
    await expect(page.locator('#a-resource-disappears-the-work-continues')).toHaveCount(1);
    for (const href of ['/demonstrations/workspace/', '/demonstrations/wedding/', '/demonstrations/football/', '/demonstrations/airline/', '/demonstrations/supplier/', '/research/incident-atlas/', '/demonstrations/', '/understand/one-kernel/', '/understand/growth/', '/demonstrations/external-drs/', '/workshop/', '/vision/']) await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
    if (viewport.width >= 1280) {
      for (const selector of ['.home-hero h1', '.hero-description', '.hero-actions', '.reference-status']) {
        const box = await page.locator(selector).last().boundingBox(); expect(box, selector).not.toBeNull();
        expect(box!.y + box!.height, `${selector} remains within the first screen`).toBeLessThanOrEqual(viewport.height);
      }
      const bodyStart = await bridge.boundingBox(); expect(bodyStart!.y, 'The explanatory bridge begins on a laptop screen').toBeLessThan(viewport.height);
    }
    if (viewport.width === 1024) {
      const overlap = await page.locator('.site-header a:visible, .site-header button:visible').evaluateAll(items => {
        const boxes = items.map(el => el.getBoundingClientRect());
        return boxes.some((a, i) => boxes.slice(i + 1).some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1));
      });
      expect(overlap, 'Tablet header links must not overlap').toBe(false);
    }
    await page.locator('footer').scrollIntoViewIfNeeded();
    for (const img of await page.locator('img:visible').all()) await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true);
    const assets = await page.locator('img').evaluateAll(images => images.map(node => { const el = node as HTMLImageElement; return { src: el.currentSrc || el.src, width: el.getAttribute('width'), height: el.getAttribute('height'), loaded: el.complete && el.naturalWidth > 0, alt: el.getAttribute('alt') }; }));
    for (const asset of assets) { expect(new URL(asset.src).origin).toBe(origin); expect(Number(asset.width)).toBeGreaterThan(0); expect(Number(asset.height)).toBeGreaterThan(0); }
    await expect(page.locator('[data-hero-art]')).toHaveAttribute('alt', ''); await expect(page.locator('[data-hero-art]')).not.toHaveAttribute('loading', 'lazy');
    await expect(page.locator('[data-footer-cameo]')).toHaveAttribute('alt', ''); await expect(page.locator('[data-footer-cameo]')).toHaveAttribute('loading', 'lazy');
    expect(await page.locator('footer').evaluate(el => ['fixed', 'absolute'].includes(getComputedStyle(el).position))).toBe(false);
    observations.push({ viewport, assets, ...await noHorizontalOverflow(page, 'Home with prepared web images') });
    await page.goto('/demonstrations/'); const cards = page.locator('[data-case-card]'); await expect(cards).toHaveCount(10);
    await expectDemoCards(page, true);
    await expect(cards.locator('a a')).toHaveCount(0);
    for (const id of focusCases) {
      const label = page.locator(`h2#${id}`); await expect(label).toHaveCount(1); await expect(label).toHaveText(labels[id]);
      const card = cards.filter({ has: page.locator(`h2#${id}`) });
      const event = card.locator(id === 'experience' ? 'h3' : '.demo-card-lead').first(); await expect(event).toBeVisible(); await expect(event).toHaveText(/.{12,}/);
      expect(await label.evaluate(el => parseFloat(getComputedStyle(el).fontSize)), `${id} has a human-readable name`).toBeGreaterThanOrEqual(18);
      for (const heading of [label, event]) expect(await heading.evaluate(el => getComputedStyle(el).textOverflow)).not.toBe('ellipsis');
      await expect(card.locator('a[href$=".xml"]')).toBeVisible(); await expect(card.locator('a[href$=".txt"]')).toBeVisible();
    }
    await expect(page.locator('main a[href="/demonstrations/wedding/#quantum"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/demonstrations/wedding/#semantic-changes"]').first()).toBeVisible();
    await noHorizontalOverflow(page, 'Catalogue cards');
  }
  await page.goto('/understand/');
  for (const formula of [...homeFormulaText, 'Measurement ≠ Decision', 'Memory ≠ Renewed Consent', 'Evidence ≠ Permission']) await expect(page.locator('[data-formula]').filter({ hasText: formula }).first()).toBeVisible();
  for (const route of ['/demonstrations/wedding/', '/research/incident-atlas/', '/read-with-ai/start/']) { await page.goto(route); await expect(page.locator('[data-hero-art], [data-footer-cameo]')).toHaveCount(0); }
  save('home-cards-assets', { observations, scope: 'Actual content visibility, card identity/hierarchy, image loading and layout. Screenshot comparison remains separate visual review.' });
});

test('native source and evidence disclosures keep qualifiers visible and restore hash history', async ({ page }) => {
  await page.goto('/demonstrations/wedding/');
  const fields = page.locator('details[data-secondary-disclosure]').filter({ has: page.locator('[id^="field-"]') }).first();
  const sources = page.locator('details[data-secondary-disclosure]').filter({ has: page.locator('[id^="source-"]') }).first();
  const fieldId = await fields.locator('[id^="field-"]').first().getAttribute('id');
  const sourceId = await sources.locator('[id^="source-"]').first().getAttribute('id');
  expect(fieldId).toBeTruthy(); expect(sourceId).toBeTruthy();
  await expect(fields).not.toHaveAttribute('open', ''); await expect(sources).not.toHaveAttribute('open', '');
  await expect(fields.locator('summary')).toHaveText('Exact recorded fields');
  await expect(page.locator('summary a, summary button')).toHaveCount(0);
  const fieldContainer = fields.locator('..');
  await expect(fieldContainer).toContainText(/Record:.*Class:.*Scope:/s);
  for (const text of [/Record:/, /Scope:/]) await expect(fieldContainer.getByText(text).first()).toBeVisible();
  await expect(fieldContainer.getByRole('link', { name: /^View source/ }).first()).toBeVisible();
  for (const id of ['quantum', 'semantic-changes']) {
    const section = page.locator(`#${id}`); await expect(section).toBeVisible();
    expect(await section.evaluate(el => el.closest('details'))).toBeNull();
  }
  await fields.locator('summary').focus(); await page.keyboard.press('Enter'); await expect(fields).toHaveAttribute('open', '');
  await page.keyboard.press('Space'); await expect(fields).not.toHaveAttribute('open', '');
  await page.goto(`/demonstrations/wedding/#${fieldId}`); await expectOpenAncestors(page, fieldId!); await expect(page.locator(`[id="${fieldId}"]`)).toBeInViewport();
  await page.evaluate(id => { location.hash = id; }, sourceId!); await expectOpenAncestors(page, sourceId!);
  await page.goBack(); await expect(page).toHaveURL(new RegExp(`#${fieldId}$`)); await expectOpenAncestors(page, fieldId!);
  await page.goForward(); await expect(page).toHaveURL(new RegExp(`#${sourceId}$`)); await expectOpenAncestors(page, sourceId!);
  save('disclosures', { route: '/demonstrations/wedding/', fieldId, sourceId, checks: ['native keyboard toggle', 'initial hash', 'hashchange', 'Back', 'Forward', 'ancestor details visible'] });
});

for (const kind of ['source', 'field'] as const) test(`a real Pagefind ${kind}-heading result opens its disclosure target`, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/demonstrations/wedding/');
  const heading = page.locator(`details[data-secondary-disclosure] h4[id^="${kind}-"]`).first();
  const id = await heading.getAttribute('id'); const query = (await heading.textContent())!.trim();
  expect(id).toBeTruthy(); expect(query.length).toBeGreaterThan(3);
  await page.goto('/search/'); await page.getByLabel('Search terms').fill(query); await page.getByRole('button', { name: 'Search', exact: true }).click();
  const result = page.locator(`#search-results a[href="/demonstrations/wedding/#${id}"]`);
  await expect(result).toBeVisible(); mkdirSync(shotDir, { recursive: true });
  const resultShot = `${shotDir}/after-search-${kind}-1440x900.png`;
  await page.screenshot({ path: resultShot, fullPage: true });
  await result.click(); await expectOpenAncestors(page, id!); await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
  const targetShot = `${shotDir}/after-search-${kind}-target-1440x900.png`;
  await page.screenshot({ path: targetShot, fullPage: false });
  save(`search-disclosure-${kind}`, { query, route: page.url(), target: id, method: 'Actual built Pagefind heading result clicked without modifying href or DOM', screenshots: [
    { filename: resultShot, route: `/search/?q=${encodeURIComponent(query)}`, width: 1440, height: 900, stage: 'after', source_html_sha256: sha256(readFileSync('dist/search/index.html')), status: 'CAPTURED_PENDING_VISUAL_REVIEW' },
    { filename: targetShot, route: page.url(), width: 1440, height: 900, stage: 'after', source_html_sha256: sha256(readFileSync('dist/demonstrations/wedding/index.html')), status: 'CAPTURED_PENDING_VISUAL_REVIEW' },
  ] });
});

test('Chromium print opens complete sources and fields then restores prior disclosure states', async ({ page }) => {
  await page.goto('/demonstrations/wedding/');
  const first = page.locator('details[data-secondary-disclosure]').first();
  await first.locator('summary').click();
  const before = await page.locator('details').evaluateAll(details => details.map(el => (el as HTMLDetailsElement).open));
  await page.evaluate(() => {
    const events: { name: string; states: boolean[] }[] = [];
    (window as typeof window & { task04PrintEvents?: typeof events }).task04PrintEvents = events;
    for (const name of ['beforeprint', 'afterprint']) addEventListener(name, () => events.push({ name, states: [...document.querySelectorAll<HTMLDetailsElement>('details[data-secondary-disclosure]')].map(el => el.open) }));
  });
  mkdirSync(reviewDir, { recursive: true });
  const pdf = await page.pdf({ path: resolve(reviewDir, 'task04-print-wedding.pdf'), format: 'A4', printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  const events = await page.evaluate(() => (window as typeof window & { task04PrintEvents?: { name: string; states: boolean[] }[] }).task04PrintEvents!);
  expect(events.some(event => event.name === 'beforeprint' && event.states.length > 0 && event.states.every(Boolean))).toBe(true);
  expect(events.some(event => event.name === 'afterprint')).toBe(true);
  expect(await page.locator('details').evaluateAll(details => details.map(el => (el as HTMLDetailsElement).open))).toEqual(before);
  save('print', { method: 'Actual Chromium printToPDF and its observed beforeprint/afterprint lifecycle; PDF visual inspection remains separate', bytes: pdf.length, sha256: sha256(pdf), events, state_restored: true });
});

test('200% text resize is measured separately from native browser zoom', async ({ page }) => {
  const measurements = [];
  for (const route of contentRoutes) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    const fonts = await page.evaluate(() => {
      const before = parseFloat(getComputedStyle(document.documentElement).fontSize);
      document.documentElement.style.fontSize = `${before * 2}px`;
      return { before, after: parseFloat(getComputedStyle(document.documentElement).fontSize) };
    });
    expect(fonts.after).toBe(fonts.before * 2);
    measurements.push({ route, fonts, ...await noHorizontalOverflow(page, `${route} with root text doubled`) });
  }
  save('text-resize-200', { method: 'Computed root font size doubled; text-resize check, explicitly NOT native browser zoom', measurements });
});

test('native browser 200% zoom is verified or explicitly left unestablished', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/demonstrations/');
  const measure = () => page.evaluate(() => ({ width: innerWidth, dpr: devicePixelRatio, outer: outerWidth, visualScale: visualViewport?.scale }));
  const before = await measure();
  const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
  await page.keyboard.press(`${modifier}+0`);
  for (let i = 0; i < 5; i++) await page.keyboard.press(`${modifier}+Equal`);
  const after = await measure();
  const established = Math.abs(after.dpr / before.dpr - 2) < .05 && Math.abs(before.width / after.width - 2) < .05;
  if (!established) {
    save('native-zoom-200', { status: 'NOT_ESTABLISHED', before, after, method: 'Browser keyboard zoom shortcuts; observed scale failed the required 2× DPR and half-layout-width relation', next: 'Run headed Chrome and verify actual browser UI 200%; do not count text-resize or screenshot scaling as native zoom.' });
    test.skip(true, 'Browser shortcuts did not establish actual 200% zoom; manual headed-browser check remains required.');
    return;
  }
  const measurements = [];
  for (const [route] of shotPages) { await page.goto(route); measurements.push({ route, ...await noHorizontalOverflow(page, `native 200% zoom: ${route}`) }); }
  mkdirSync(shotDir, { recursive: true });
  await page.screenshot({ path: `${shotDir}/native-zoom-200.png`, fullPage: true });
  save('native-zoom-200', { status: 'OBSERVED_200_PERCENT', before, after, measurements });
  await page.keyboard.press(`${modifier}+0`);
});

test('keyboard navigation and mobile menu have visible focus and Escape recovery', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  const toggle = page.getByRole('button', { name: /Menu/ });
  await toggle.focus(); await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  const first = page.locator('.primary-navigation a').first();
  await expect(first).toBeFocused();
  expect(await first.evaluate(el => getComputedStyle(el).outlineStyle)).not.toBe('none');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await page.goto('/demonstrations/wedding/');
  const mobileTOC = page.locator('details[data-mobile-toc]');
  if (await mobileTOC.count() && !await mobileTOC.evaluate(el => (el as HTMLDetailsElement).open)) {
    await mobileTOC.locator('summary').focus(); await page.keyboard.press('Enter');
  }
  const quantum = page.locator('nav[aria-label="On this page"] a[href="#quantum"]');
  await quantum.focus(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#quantum$/);
  await expect(page.locator('#quantum')).toBeVisible();
  await page.goto('/'); await page.locator('.hero-actions a').first().focus(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/understand\/$/);
  await page.goto('/'); const eventLink = page.locator('[data-home-event] a').first();
  await eventLink.focus(); expect(await eventLink.evaluate(el => getComputedStyle(el).outlineStyle)).not.toBe('none');
  await page.keyboard.press('Enter'); await expect(page).toHaveURL(/\/demonstrations\/wedding\/#quantum$/);
  const xml = page.getByRole('navigation', { name: 'Read this case' }).getByRole('link', { name: 'Download XML', exact: true });
  const txt = page.getByRole('navigation', { name: 'Read this case' }).getByRole('link', { name: 'Download TXT', exact: true });
  await xml.focus(); await page.keyboard.press('Tab'); await expect(txt).toBeFocused();
  const txtUrl = new URL((await txt.getAttribute('href'))!, origin).href;
  const responsePromise = page.waitForResponse(response => response.url() === txtUrl);
  await page.keyboard.press('Enter'); expect((await responsePromise).status()).toBe(200);
  await page.goto('/search/'); await page.getByLabel('Search terms').focus();
  await page.keyboard.type('Rigetti'); await page.keyboard.press('Enter');
  const quantumResult = page.locator('#search-results a[href="/demonstrations/wedding/#quantum"]').first();
  await expect(quantumResult).toBeVisible(); await quantumResult.focus(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/demonstrations\/wedding\/#quantum$/);
  save('keyboard', { viewport: { width: 320, height: 900 }, checks: ['skip-link to main', 'native menu open and Escape focus recovery', 'mobile native TOC anchor', 'CTA Enter', 'proof-card Enter with visible focus', 'Reader XML to TXT Tab and actual TXT HTTP Enter', 'search form Enter and result Enter'] });
});

test('clipboard works and denial retains visible, selectable fallback text', async ({ page, context, browser }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  await page.goto('/about/#contact');
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('andrii@radiolaria.dev');
  await expect(page.locator('main a[href="mailto:andrii@radiolaria.dev"]')).toBeVisible();
  await page.goto('/read-with-ai/');
  await page.locator('[data-copy-block="understand"] button').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Help me understand Radiolaria as a whole');
  const blocked = await browser.newContext({ baseURL: origin, viewport: { width: 320, height: 900 } });
  await blocked.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('test denied')) } }); });
  const fallback = await blocked.newPage();
  await fallback.goto('/read-with-ai/');
  await fallback.locator('[data-copy-block="evaluate"] button').click();
  await expect(fallback.locator('[data-copy-block="evaluate"] [role="status"]')).toContainText('Clipboard unavailable');
  expect(await fallback.evaluate(() => getSelection()?.toString())).toContain('Evaluate one specific claim');
  await fallback.goto('/about/#contact');
  await fallback.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(fallback.getByLabel('Text to copy')).toHaveValue('andrii@radiolaria.dev');
  await blocked.close();
});

test('no-JS content, navigation, complete handoff and focus Reader links remain usable', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: origin, javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  for (const route of contentRoutes) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.primary-navigation a').first()).toBeVisible();
    expect((await page.locator('article[data-pagefind-body]').innerText()).length).toBeGreaterThan(500);
    await noHorizontalOverflow(page, `no JavaScript: ${route}`);
    for (const detail of await page.locator('details[data-secondary-disclosure]').all()) {
      await expect(detail).toHaveAttribute('open', '');
      for (const target of await detail.locator('[id^="field-"], [id^="source-"]').all()) await expect(target).toBeVisible();
    }
  }
  await page.goto('/');
  await expectHomeBridge(page);
  await expectDemoCards(page);
  for (const formula of ['Capability ≠ Authority', 'Proposal ≠ Authority', 'Result ≠ Permission', 'Delegating Work ≠ Delegating Authority']) await expect(page.locator('[data-formula]').filter({ hasText: formula }).first()).toBeVisible();
  await page.goto('/search/');
  expect(await page.locator('main').innerText()).toContain('Interactive search needs JavaScript. All content remains available through the site map');
  await expect(page.locator('noscript a')).toHaveAttribute('href', '/sitemap/');
  await expect(page.locator('#site-search')).not.toBeVisible();
  await page.goto('/read-with-ai/');
  await expect(page.locator('[data-copy-block="explore"] blockquote')).toContainText('Explore how');
  await page.goto('/workshop/work-assistant-handoff/read/');
  expect((await page.locator('pre.handoff-text').allTextContents()).join('')).toBe(readFileSync(`public${handoffPath}`, 'utf8'));
  await page.goto('/demonstrations/');
  await expectDemoCards(page, true);
  for (const id of focusCases) await expect(page.locator(`#${id}`)).toBeAttached();
  await page.goto('/downloads/');
  const readers = JSON.parse(readFileSync('src/data/case-readers.generated.json', 'utf8')) as { local_route: string }[];
  for (const reader of readers) await expect(page.locator(`main a[href="${reader.local_route}"]`).first()).toBeVisible();
  await context.close();
});

test('reduced motion, lazy resources and measured text/button contrast retain local budgets', async ({ page, browser }) => {
  const resources: { url: string; bytes: number; gzip: number }[] = [];
  const pending: Promise<void>[] = [];
  page.on('response', response => {
    if (response.url().startsWith(origin)) pending.push((async () => { const bytes = await response.body(); resources.push({ url: response.url(), bytes: bytes.length, gzip: gzipSync(bytes).length }); })());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/'); await page.waitForLoadState('networkidle'); await Promise.all(pending);
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
  expect(await page.evaluate(() => [...document.querySelectorAll('*')].filter(el => getComputedStyle(el).animationName !== 'none').length)).toBe(0);
  expect(resources.every(r => !/\.(zip|xml|pdf|pptx)|pagefind|handoff/i.test(r.url))).toBe(true);
  const initialBytes = resources.reduce((n, r) => n + r.bytes, 0);
  expect(initialBytes).toBeLessThanOrEqual(1_000_000);
  const scriptText = (await page.locator('script').allTextContents()).join('\n');
  const mainJsGzip = gzipSync(scriptText).length + resources.filter(r => /\.js$/.test(r.url)).reduce((n, r) => n + r.gzip, 0);
  expect(mainJsGzip).toBeLessThanOrEqual(102400);
  const contrasts = await page.evaluate(() => {
    const selectors = ['.hero-description', '.primary-navigation a', '.button-primary', '.button-secondary', '.reference-status', '.event-qualifier', '.formula-primary .not-equal', '.authorship-strip a'];
    const channels = (rgb: string) => (rgb.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    const luminance = (rgb: number[]) => rgb.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((v, c, i) => v + c * [.2126, .7152, .0722][i], 0);
    return selectors.map(selector => {
      const el = document.querySelector(selector); if (!el) throw new Error(`Missing contrast target ${selector}`);
      const style = getComputedStyle(el); let ancestor: Element | null = el; let background = 'rgb(255, 255, 255)';
      while (ancestor) { const color = getComputedStyle(ancestor).backgroundColor; if (color !== 'transparent' && color !== 'rgba(0, 0, 0, 0)') { background = color; break; } ancestor = ancestor.parentElement; }
      const a = luminance(channels(style.color)), b = luminance(channels(background));
      return { selector, foreground: style.color, background, ratio: (Math.max(a, b) + .05) / (Math.min(a, b) + .05) };
    });
  });
  contrasts.forEach(c => expect(c.ratio, c.selector).toBeGreaterThanOrEqual(4.5));
  await page.keyboard.press('Tab'); await page.locator('.hero-actions .button-secondary').focus();
  const focusContrast = await page.locator('.hero-actions .button-secondary').evaluate(el => {
    const style = getComputedStyle(el);
    const channels = (rgb: string) => (rgb.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    const luminance = (rgb: number[]) => rgb.map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((v, c, i) => v + c * [.2126, .7152, .0722][i], 0);
    let ancestor = el.parentElement; let background = 'rgb(255, 255, 255)';
    while (ancestor) { const color = getComputedStyle(ancestor).backgroundColor; if (color !== 'transparent' && color !== 'rgba(0, 0, 0, 0)') { background = color; break; } ancestor = ancestor.parentElement; }
    const a = luminance(channels(style.outlineColor)), b = luminance(channels(background));
    return { selector: '.hero-actions .button-secondary:focus-visible', focused: document.activeElement === el, style: style.outlineStyle, width: parseFloat(style.outlineWidth), foreground: style.outlineColor, background, ratio: (Math.max(a, b) + .05) / (Math.min(a, b) + .05) };
  });
  expect(focusContrast.focused).toBe(true); expect(focusContrast.style).not.toBe('none'); expect(focusContrast.width).toBeGreaterThan(0); expect(focusContrast.ratio).toBeGreaterThanOrEqual(3);
  save('browser-metrics', { browser: browser.version(), origin, initialBytes, mainJsGzip, resources, contrasts, focusContrast, scope: 'Cold local Chromium response bodies; default gzip recompression; selected computed text and focus foreground/background pairs. Not field Core Web Vitals or a complete accessibility audit.' });
});
