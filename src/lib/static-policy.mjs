import { fileURLToPath } from 'node:url';
import { verifyEnglishWebsite } from './english-website.mjs';
import { emitArchitecture } from './architecture-atlas.mjs';
import { writeFile } from 'node:fs/promises';
import { getSitePolicy } from './origin.mjs';

export function staticPolicyIntegration(policy = getSitePolicy()) {
  return {
    name: 'radiolaria-static-policy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await Promise.all([
          emitArchitecture(dir, policy),
          writeFile(new URL('robots.txt', dir), policy.robotsText),
          writeFile(new URL('_headers', dir), policy.headersText),
          writeFile(new URL('_redirects', dir), '/github-status/ /downloads/source-links/ 301\n'),
        ]);
        await verifyEnglishWebsite(fileURLToPath(dir));
      },
    },
  };
}
