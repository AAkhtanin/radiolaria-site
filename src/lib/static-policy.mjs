import { writeFile } from 'node:fs/promises';
import { getSitePolicy } from './origin.mjs';

export function staticPolicyIntegration(policy = getSitePolicy()) {
  return {
    name: 'radiolaria-static-policy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await Promise.all([
          writeFile(new URL('robots.txt', dir), policy.robotsText),
          writeFile(new URL('_headers', dir), policy.headersText),
        ]);
      },
    },
  };
}
