import { defineConfig } from 'astro/config';
import { getSitePolicy } from './src/lib/origin.mjs';
import { staticPolicyIntegration } from './src/lib/static-policy.mjs';
import { sourceLinksIntegration } from './src/lib/source-links-integration.mjs';
const policy = getSitePolicy();

export default defineConfig({
  site: policy.origin,
  outDir: `./${policy.outputDir}`,
  integrations: [staticPolicyIntegration(policy), sourceLinksIntegration()],
  output: 'static',
  trailingSlash: 'always',
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
  build: { format: 'directory' },
  // Keep the Pagefind entry as an external module. Astro's early inlining can
  // otherwise remove this ignored dynamic-import chunk before Vite resolves
  // its preload marker. Other scripts and assets keep the existing defaults.
  vite: { build: { assetsInlineLimit: (_filePath, content) => content.includes('/pagefind/pagefind.js') ? false : undefined } },
  markdown: { syntaxHighlight: false },
});
