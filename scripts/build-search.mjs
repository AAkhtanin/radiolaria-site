import * as pagefind from 'pagefind';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getSitePolicy } from '../src/lib/origin.mjs';
import { studyReader } from '../src/lib/rattle-study.mjs';
import { readings } from '../src/lib/radik-math.mjs';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { load } from 'cheerio';

const out = getSitePolicy().outputDir;
const renderer = await createMarkdownProcessor({ syntaxHighlight: false });
function checked(result) {
  if (result.errors?.length) throw new Error(result.errors.join('\n'));
  return result;
}
const { index } = checked(await pagefind.createIndex());
try {
  const site = checked(await index.addDirectory({path:out}));
  for (const {route,title} of readings) {
    const raw = await readFile(path.join(out,route), 'utf8');
    const content = load((await renderer.render(raw)).code)('body').text();
    checked(await index.addCustomRecord({
      url:route, language:'en', content,
      meta:{title:'Radik · ' + title + ' (Markdown)'}, filters:{genre:['Mathematics']},
    }));
  }
  const reader = await readFile(path.join(out,studyReader), 'utf8');
  checked(await index.addCustomRecord({
    url:studyReader, language:'en', content:load((await renderer.render(reader)).code)('body').text(),
    meta:{title:'Radik × Rattle · Research reader (Markdown)'}, filters:{genre:['Research']}
  }));
  checked(await index.writeFiles({outputPath:path.join(out,'pagefind')}));
  console.log('Indexed',site.page_count,'HTML pages and',readings.length,'Radik guides and one research reader.');
} finally {
  await pagefind.close();
}
