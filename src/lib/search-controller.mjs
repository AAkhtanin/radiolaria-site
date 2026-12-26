import { selectSearchSections, searchTerms } from './search-sections.mjs';
const form = document.querySelector('#site-search');
  const query = document.querySelector('#search-query');
  const genre = document.querySelector('#search-genre');
  const status = document.querySelector('#search-status');
  const results = document.querySelector('#search-results');
  let api;
  let sequence = 0;
  async function runSearch() {
    const request = ++sequence;
    results.replaceChildren();
    const value = query.value.trim();
    if (!value) { status.textContent = 'Enter a word or phrase, or browse the site map.'; query.focus(); return; }
    const url = new URL(location.href); url.searchParams.set('q', value);
    if (genre.value) url.searchParams.set('genre', genre.value); else url.searchParams.delete('genre');
    history.replaceState(null, '', url);
    status.textContent = 'Searching the site index…';
    try {
      const path = '/pagefind/pagefind.js';
      api ??= import(/* @vite-ignore */ path);
      const found = await (await api).search(searchTerms(value), genre.value ? { filters: { genre: genre.value } } : {});
      const items = await Promise.all(found.results.slice(0, 20).map(result => result.data()));
      if (request !== sequence) return;
      for (const item of items) {
        const li = document.createElement('li');
        const heading = document.createElement('h2');
        const link = document.createElement('a');
        link.href = item.url; link.textContent = item.meta.title || 'Read result'; heading.append(link);
        const excerpt = document.createElement('p');
        // Pagefind excerpts come from our built content. Preserve text and only its mark elements.
        const parsed = new DOMParser().parseFromString(item.excerpt, 'text/html');
        function appendSafe(node, parent) {
          if (node.nodeType === Node.TEXT_NODE) parent.appendChild(document.createTextNode(node.textContent || ''));
          else if (node instanceof Element && node.tagName === 'MARK') { const mark = document.createElement('mark'); mark.textContent = node.textContent; parent.appendChild(mark); }
          else for (const child of node.childNodes) appendSafe(child, parent);
        }
        for (const node of parsed.body.childNodes) appendSafe(node, excerpt);
        li.append(heading, excerpt);
        const sections = selectSearchSections(item.sub_results, value);
        if (sections.length) {
          const list = document.createElement('ul');
          list.className = 'search-section-links';
          for (const section of sections) {
            const row = document.createElement('li');
            const anchor = document.createElement('a');
            anchor.href = section.url; anchor.textContent = section.title;
            row.append(anchor); list.append(row);
          }
          li.append(list);
        }
        results.append(li);
      }
      status.textContent = `${found.results.length} result${found.results.length === 1 ? '' : 's'}${found.results.length > 20 ? ' · showing the first 20' : ''}.`;
    } catch {
      if (request !== sequence) return;
      api = undefined;
      status.textContent = form.dataset.searchFailure || 'The search index could not be loaded. Use the site map below, or reload this page and try again.';
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); void runSearch(); });
  const parameters = new URLSearchParams(location.search);
  query.value = parameters.get('q') || '';
  genre.value = parameters.get('genre') || '';
  if (query.value) void runSearch();
