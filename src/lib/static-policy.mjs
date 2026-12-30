import { fileURLToPath } from 'node:url';
import { verifyEnglishWebsite } from './english-website.mjs';
import { emitArchitecture } from './architecture-atlas.mjs';
import { studyBase, studyReader } from './rattle-study.mjs';
import { toursBase, mapBase, base as marketBase } from './m3-preview.mjs';
import { mathBase, readings } from './radik-math.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { getSitePolicy } from './origin.mjs';

// Derive only the site's origin, indexing and discovery from the build mode.
// Astro copies the signed-off R1 files without any serialisation.
async function emitMath(dir, policy) {
  const dest = new URL(mathBase.slice(1), dir);
  const url = new URL(mathBase, policy.origin).href;
  const robots = policy.robotsMeta(mathBase);
  await mkdir(dest, {recursive:true});
  for (const file of ['index.html', ...readings.map(r => r.file)]) {
    let source = (await readFile('public' + mathBase + file, 'utf8')).replaceAll('https://radiolaria.dev' + mathBase, url)
      .replaceAll('https://radiolaria.dev/archives/', policy.origin + '/archives/');
    if (file === 'index.html') {
      source = source.replace('</head>', `<meta property="og:url" content="${url}">` +
        (robots ? `<meta name="robots" content="${robots}">` : '') + '</head>');
    }
    await writeFile(new URL(file, dest), source);
  }
}

// The portable copy works offline. The site copy follows the active origin and discovery policy.
async function emitMath3Map(dir, policy, mapBase) {
  const file = mapBase.slice(1) + 'index.html';
  const url = new URL(mapBase, policy.origin).href;
  const robots = policy.robotsMeta(mapBase);
  const html = (await readFile('public/' + file, 'utf8'))
    .replace('<link rel="canonical" href="https://radiolaria.dev' + mapBase + '">', '')
    .replaceAll('href="https://radiolaria.dev/', 'href="/')
    .replace('/milestones/#green-preview1', '/milestones/#math3-preview1')
    .replace('<main>', '<main data-pagefind-body data-pagefind-filter="genre:Mathematics">')
    .replace('</head>', '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '">' +
      '<link rel="alternate" type="text/markdown" href="' + marketBase + 'index.md">' +
      '<link rel="describedby" type="application/json" href="' + marketBase + 'index.json">' +
      (robots ? '<meta name="robots" content="' + robots + '">' : '') + '</head>')
    .replace('</body>', `<script>if(location.protocol==='file:'){for(const a of document.querySelectorAll('a[href^="/"]')){if(!a.getAttribute("href").startsWith("//"))a.href="https://radiolaria.dev"+a.getAttribute("href")}}</script></body>`)
    .replace('</footer>', '<nav class="footerlinks" aria-label="About and research">' +
      '<a href="/about/">About</a> <a href="/about/#commercial-licensing">Commercial licensing</a> ' +
      '<a href="/research/#reference-today">Research</a> <a href="/research/#governance-context">Governance context</a></nav></footer>');
  await mkdir(new URL(mapBase.slice(1), dir), {recursive:true});
  await writeFile(new URL(file, dir), html);
}

async function emitStudy(dir, policy) {
  const file = studyBase.slice(1) + 'index.html';
  const url = new URL(studyBase, policy.origin).href;
  const robots = policy.robotsMeta(studyBase);
  const html = (await readFile('public/' + file, 'utf8')).replace('</head>',
    '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '">' +
    '<link rel="alternate" type="text/markdown" href="' + studyReader + '">' +
    '<link rel="describedby" type="application/json" href="' + studyBase + 'Machine-Manifest.json">' +
    (robots ? '<meta name="robots" content="' + robots + '">' : '') + '</head>');
  await mkdir(new URL(studyBase.slice(1), dir), {recursive:true});
  await writeFile(new URL(file, dir), html);
}

export function staticPolicyIntegration(policy = getSitePolicy()) {
  return {
    name: 'radiolaria-static-policy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await Promise.all([
          emitArchitecture(dir, policy),
          emitMath(dir, policy),
          emitMath3Map(dir, policy, mapBase),
          emitMath3Map(dir, policy, toursBase),
          emitStudy(dir, policy),
          writeFile(new URL('robots.txt', dir), policy.robotsText),
          writeFile(new URL('_headers', dir), policy.headersText),
          writeFile(new URL('_redirects', dir), '/github-status/ /downloads/source-links/ 301\n'),
        ]);
        await verifyEnglishWebsite(fileURLToPath(dir));
      },
    },
  };
}
