import { load } from 'cheerio';
import pageFragment from '../fragments/one-request/ONE_REQUEST_CONTENT.html?raw';
import homeFragment from '../fragments/one-request/HOME_ENTRY.html?raw';
import understandFragment from '../fragments/one-request/UNDERSTAND_ENTRY.html?raw';

export const oneRequestRoute = '/understand/one-request/';
export const oneRequestHeadingId = 'one-task-independent-owners-inspectable-results';
const proposedFixture = '#proposed-coo-demonstration-useful-work-with-separate-ownership';

function entryMarkup(fragment) {
  const $ = load(fragment, null, false);
  // ReadingLayout supplies the outer section. Keep its heading at the top level.
  return $('section.rla-entry').html().trim();
}

export function oneRequestPageMarkup() {
  const $ = load(pageFragment, null, false);
  const article = $('article.rla-architecture');
  article.children('h1').remove(); // ReadingLayout renders the same heading and ID.
  article.find('a[href],img[src]').each((_, node) => {
    const element = $(node);
    const attribute = node.name === 'img' ? 'src' : 'href';
    const url = element.attr(attribute);
    if (url === 'ARCHITECTURE.md' + proposedFixture) element.attr(attribute, proposedFixture);
    else if (/^(?:ARCHITECTURE\.(?:md|pdf)|SHA256SUMS\.txt|(?:architecture|fintech)\.(?:png|svg))$/.test(url)) {
      element.attr(attribute, oneRequestRoute + url);
    }
    if (node.name === 'img') {
      const [width, height] = url === 'fintech.png' ? [2060, 1380] : [2350, 1430];
      element.attr({ width: String(width), height: String(height) });
    }
  });
  article.find('details#detailed-note').attr({ open: '', 'data-secondary-disclosure': 'architecture-note' });
  article.find('.table-scroll').each((index, node) => {
    $(node).attr({ role: 'region', tabindex: '0', 'aria-label': `Architecture note table ${index + 1}` });
    $(node).find('th').attr('scope', 'col');
  });
  const checksum = article.find('a[href$="SHA256SUMS.txt"]');
  checksum.parent().contents().last().replaceWith(' cover the source package. Its index.html entry is for the standalone page. Checksums establish byte consistency, not independent identity or current permission.');
  article.children('footer').replaceWith('<p class="rla-revision">Documentation revision 1.1 · 1 December 2026.</p>');
  return article.html().trim();
}

export const oneRequestHomeMarkup = entryMarkup(homeFragment);
// Use the Home links in the same order. Keep the diagrams in the Home switcher.
const cards = load(oneRequestHomeMarkup, null, false);
cards('.architecture-switcher-labels label').each((i, label) => {
  cards(label).replaceWith('<span class="eyebrow">0' + (i + 1) + ' / ' + cards(label).text() + '</span>');
});
export const oneRequestUnderstandMarkup = entryMarkup(understandFragment) +
  '<nav class="architecture-switcher-labels map-directory" aria-label="Core Architecture, MultiRoot, Mathematics 2.0, Radik × Rattle and Mathematics 3.0">' +
  cards('.architecture-switcher-labels').html() + '</nav>';
