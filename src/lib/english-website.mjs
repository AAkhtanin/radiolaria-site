import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const textExtensions = /\.(?:html|md|svg|js|mjs|css|json|txt|xml|csv)$/i;
const localePath = /(?:^|\/)(?:ru|ru-ru|ru\.html|ru\.md)(?:\/|$)/i;
const localeLink = /(?:[?&]lang=ru\b|\/atlas\/ru(?:\/|["']))/i;
const nonEnglishMarkup = /\b(?:xml:lang|hreflang|lang)\s*=\s*["'](?!en(?:-|["']))[a-z]{2,3}(?:-[a-z]+)?["']/i;

function containsCyrillic(text) {
  const encoded = /&#(?:x([a-f\d]{1,6})|(\d{1,7}));|\\u(?:\{([a-f\d]{1,6})\}|([a-f\d]{4}))/gi;
  const normalized = text.replace(encoded, (match, hexEntity, decimal, hexCodePoint, unicode) => {
    const code = decimal ? Number(decimal) : parseInt(hexEntity || hexCodePoint || unicode, 16);
    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
  return /\p{Script=Cyrillic}/u.test(normalized);
}

export async function verifyEnglishWebsite(directory) {
  const violations = [];
  async function scan(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      const relative = path.relative(directory, file);
      if (localePath.test(relative)) violations.push(relative + ': locale path');
      if (entry.isDirectory()) {
        await scan(file);
        continue;
      }
      if (!entry.isFile() || !textExtensions.test(file)) continue;
      const text = await readFile(file, 'utf8');
      if (containsCyrillic(text)) violations.push(relative + ': Cyrillic text');
      if (/\.(?:html|md|svg)$/i.test(file) && (nonEnglishMarkup.test(text) || localeLink.test(text))) {
        violations.push(relative + ': non-English locale markup');
      }
    }
  }
  await scan(directory);
  if (violations.length) throw new Error('English-only website output:\n' + violations.join('\n'));
}
