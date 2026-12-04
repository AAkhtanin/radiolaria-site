import { load } from 'cheerio';

// Only reparent existing rendered nodes. The authored body, Markdown and Reader
// serialization remain the source of every factual paragraph and field value.
export function presentContent(html, { page, caseRecords, claims, markdownUrl }) {
  const $ = load(`<div id="presentation-root">${html}</div>`, null, false);
  const root = $('#presentation-root');
  const groups = [];
  let current;
  for (const node of root.contents().toArray()) {
    if (node.type === 'tag' && node.name === 'h2') {
      const id = $(node).attr('id');
      if (!id) throw new Error(`Section without a stable ID: ${page.id}`);
      current = { id, nodes: [] };
      groups.push(current);
    }
    if (!current) { current = { id: 'introduction', nodes: [] }; groups.push(current); }
    current.nodes.push(node);
  }
  const sections = groups.filter(group => group.nodes.some(node => node.type === 'tag' || (node.type === 'text' && node.data.trim()))).map(group => {
    const section = $('<section class="content-section"></section>');
    section.attr('data-section', group.id);
    for (const node of group.nodes) section.append(node);
    return { id: group.id, element: section, type: 'story' };
  });
  root.empty();
  for (const section of sections) root.append(section.element);

  for (const claim of claims.filter(item => item.case === page.id)) {
    const heading = root.find('h3').filter((_, node) => $(node).text() === claim.title).first();
    if (!heading.length) throw new Error(`Claim heading disappeared: ${claim.id}`);
    const siblings = heading.nextUntil('h2,h3');
    const fields = siblings.filter('ul').first();
    if (!fields.length) throw new Error(`Recorded fields disappeared: ${claim.id}`);
    const disclosure = $('<details open data-secondary-disclosure="fields" class="evidence-disclosure"><summary>Exact recorded fields</summary></details>');
    fields.before(disclosure);
    fields.attr('id', `fields-${claim.id}`);
    fields.children('li').each((i, node) => {
      const item = $(node);
      if (i === 0) {
        const pointer = item.children('code').first();
        const anchor = $('<h4 class="field-anchor"></h4>').attr('id', `field-${claim.id}-${i + 1}`);
        pointer.before(anchor); anchor.append(pointer);
      } else item.attr('id', `field-${claim.id}-${i + 1}`);
    });
    disclosure.append(fields);
    heading.attr('data-evidence-claim', claim.id);
  }

  for (const section of sections) {
    const el = section.element;
    if (section.id === 'introduction' && caseRecords.some(c => c.id === page.id)) el.attr('id', 'case-story');
    if (section.id === 'sources-and-scope') {
      section.type = 'sources';
      const list = el.children('ul').first();
      if (!list.length || list.children('li').length !== page.sources.length) throw new Error(`Source list changed: ${page.id}`);
      const tools = $('<div class="source-actions" data-ui-only data-pagefind-ignore></div>');
      tools.append($('<span></span>').text(`${page.sources.length} source records`));
      tools.append($('<a>Markdown</a>').attr('href', markdownUrl));
      tools.append($('<a>Source map</a>').attr('href', `/read-with-ai/source-maps/${page.id}.json`));
      list.before(tools);
      const disclosure = $('<details open data-secondary-disclosure="sources" class="source-disclosure"><summary>Full references and publication scope</summary></details>');
      list.before(disclosure); disclosure.append(list);
      list.children('li').each((index, node) => {
        const item = $(node).addClass('source-record');
        const link = item.children('a').first();
        const heading = $('<h4 class="source-record-title"></h4>').attr('id', `source-${page.sources[index]}`);
        link.before(heading); heading.append(link);
      });
    }
    if (section.id === 'continue-reading') {
      section.type = 'related'; el.addClass('related-reading');
    }
    if (page.id === 'home' && el.find('.formula-set').length) section.type = 'hero-formulas';
    if (page.id === 'demonstrations' && caseRecords.some(c => c.id === section.id)) section.type = 'case-card';
    el.attr('data-section-type', section.type);
    el.find('table').each((index, table) => {
      if ($(table).parent().hasClass('table-scroll')) return;
      const wrapper = $('<div class="table-scroll" role="region" tabindex="0"></div>').attr('aria-label', `${el.children('h2').text()} — table ${index + 1}`);
      $(table).before(wrapper); wrapper.append(table);
    });
  }
  return {
    html: root.html() || '',
    sections: sections.map(section => ({ id: section.id, type: section.type, html: section.element.html() || '' })),
  };
}
