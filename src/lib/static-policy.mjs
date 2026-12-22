import { fileURLToPath } from 'node:url';
import { verifyEnglishWebsite } from './english-website.mjs';
import { emitArchitecture } from './architecture-atlas.mjs';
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

export function staticPolicyIntegration(policy = getSitePolicy()) {
  return {
    name: 'radiolaria-static-policy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await Promise.all([
          emitArchitecture(dir, policy),
          emitMath(dir, policy),
          writeFile(new URL('robots.txt', dir), policy.robotsText),
          writeFile(new URL('_headers', dir), policy.headersText),
          writeFile(new URL('_redirects', dir), '/github-status/ /downloads/source-links/ 301\n'),
        ]);
        await verifyEnglishWebsite(fileURLToPath(dir));
      },
    },
  };
}
