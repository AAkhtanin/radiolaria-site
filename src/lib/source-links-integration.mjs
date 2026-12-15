import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pairHtmlLinks, pairMarkdownLinks } from './source-links.mjs';

import { oneRequestAssetPaths } from './one-request-assets.mjs';
import { radikAssetPaths } from './radik-assets.mjs';
import { milestoneAssetPaths } from './milestones.mjs';

export function sourceLinksIntegration() {
  return { name: 'radiolaria-repository-alternatives', hooks: {
    'astro:build:done': async ({dir}) => {
      async function visit(folder) {
        for (const entry of await readdir(folder,{withFileTypes:true})) {
          const file=path.join(folder,entry.name);
          if (entry.isDirectory()) {await visit(file);continue;}
          if (!/\.(html|md)$/.test(entry.name) && entry.name !== 'llms.txt') continue;
          const relative = path.relative(fileURLToPath(dir), file);
          if (oneRequestAssetPaths.includes(relative) || radikAssetPaths.includes(relative) || milestoneAssetPaths.includes(relative)) continue;
          const before=await readFile(file,'utf8');
          const after=entry.name.endsWith('.html') ? pairHtmlLinks(before) : pairMarkdownLinks(before);
          if (after!==before) await writeFile(file,after);
        }
      }
      // Frozen TXT/XML/PDF/ZIP/PPTX are deliberately outside this editorial transform.
      await visit(fileURLToPath(dir));
    },
  }};
}
