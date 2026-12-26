// Pagefind returns matching sections in document order. Prefer a matching title
// and the engine's strongest location score so a source deep in a page remains
// reachable from the short result list.
const normal = text => String(text).toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export function selectSearchSections(subResults, query, limit = 4) {
  const needle = normal(query);
  return (subResults || []).filter(section => section.url.includes('#')).map((section, order) => ({
    section, order,
    titleMatch: needle && normal(section.title).includes(needle) ? 1 : 0,
    strongest: Math.max(0, ...(section.weighted_locations || []).map(location => Number(location.balanced_score) || 0)),
  })).sort((a, b) => b.titleMatch - a.titleMatch || b.strongest - a.strongest || a.order - b.order).slice(0, limit).map(item => item.section);
}

// Accept the study's printed title, a plain keyboard "x" and the common spelling "Ratel".
export function searchTerms(query) {
  const name = query.trim();
  if (/^radik\s*(?:×|x)\s*(?:rattle|ratel)$/i.test(name)) return 'Radik Rattle';
  return /^ratel$/i.test(name) ? 'Rattle' : name;
}
