import registry from '../data/source-link-mappings.json' with { type: 'json' };
import artifacts from '../data/artifacts.json' with { type: 'json' };
import { currentGreen } from './green-releases.mjs';
import { load } from 'cheerio';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toString } from 'mdast-util-to-string';

// Only the inspected registry grants a counterpart. This is not a host rewrite.
export const sourceLinkRegistry = registry;
const lookup = new Map();
for (const row of registry.mappings) {
  lookup.set(row.github_url, row);
  lookup.set(row.gitlab_url, row);
}
export const sourcePair = url => lookup.get(url) || null;
export const githubStatusRoute = '/github-status/';
export const historicalSource = url => url ? registry.exceptions.find(row => row.historical_destination && [row.original_url, row.github_url].includes(url)) : undefined;

export function isGitHubUrl(url) {
  try {
    const { hostname, protocol } = new URL(url, 'https://radiolaria.dev');
    return ['http:', 'https:'].includes(protocol) && ['github.com', 'githubusercontent.com'].some(
      host => hostname === host || hostname.endsWith('.' + host),
    );
  } catch {
    return false;
  }
}

export const githubNavigationHref = url => historicalSource(url)?.historical_destination || url;

export function evidenceReadingUrl(url) {
  return sourcePair(url)?.github_url || githubNavigationHref(url);
}

export function sourceForReading(source) {
  const url = evidenceReadingUrl(source.url);
  return url === source.url ? source : { ...source, original_url: source.url, url };
}
const presentationDownload = artifacts.find(item => item.id === 'release-1').download_url;
// The catalogue has one direct action for the verified PDF. Bibliographic
// occurrences of the same release asset still receive both source links.
export const isDirectPresentationAction = link => link.attr('data-release-open') === 'presentation' && [presentationDownload, evidenceReadingUrl(presentationDownload)].includes(link.attr('href'));
export const sourceAlternatives = url => {
  const row = sourcePair(url);
  return row ? { github: row.github_url, gitlab: row.gitlab_url, status: row.status,
    ref: row.ref, path: row.path, fragment: row.fragment, gitlab_fragment: row.gitlab_fragment,
    basis: row.basis } : null;
};
export const gitlabLineFragment = fragment => fragment.replace(/^#?L(\d+)-L(\d+)$/, '#L$1-$2').replace(/^L(\d+)$/, '#L$1');
export function splitRepositoryRef(encodedPath, refs) {
  // A slash-bearing ref is resolved against an explicit known-ref set, longest first.
  const path = decodeURIComponent(encodedPath);
  for (const ref of [...refs].sort((a,b)=>b.length-a.length)) {
    if (path === ref || path.startsWith(ref + '/')) return {ref, path:path.slice(ref.length).replace(/^\//,'')};
  }
  return null;
}
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const labels = label => ({ 'GitHub':'', 'GitLab':'', 'GitLab mirror':'', 'GitHub ↗':'', 'GitLab ↗':'', 'Source on GitLab':'Source code', 'Source on GitLab ↗':'Source code', 'View on GitLab ↗':'View source', 'View on GitLab':'View source' })[label.trim()] ?? label;
const greenReleaseMirrorLabel = 'GitLab release page';

export function pairMarkup(url, label, labelHtml = null, isGreenRelease = false) {
  const pair = sourcePair(url);
  if (!pair) return null;
  const description = labels(label);
  const display = description === label && labelHtml !== null ? labelHtml : escape(description);
  const accessible = description || (pair.kind === 'project' ? 'Radiolaria OS source code' : 'Radiolaria source');
  const mirrorLabel = isGreenRelease ? greenReleaseMirrorLabel : 'GitLab mirror';
  const mirrorName = isGreenRelease ? mirrorLabel : `${accessible} — ${mirrorLabel}`;
  return `<span class="repository-reference" data-source-pair="${escape(pair.github_url)}">${display ? `<span class="repository-description">${display}</span> ` : ''}<span class="repository-links"><a href="${escape(githubNavigationHref(pair.github_url))}" aria-label="${escape(accessible)} — GitHub">GitHub</a><span aria-hidden="true"> · </span><a href="${escape(pair.gitlab_url)}" aria-label="${escape(mirrorName)}">${escape(mirrorLabel)}</a></span></span>`;
}
export function pairHtmlLinks(html, fragment = false) {
  const $ = load(html, null, !fragment);
  $('a[href]').each((_, node) => {
    const a = $(node);
    if (a.closest('[data-source-pair]').length || a.closest('pre,code').length) return;
    if (a.is('[data-direct-source]') || isDirectPresentationAction(a)) {
      a.attr('href', evidenceReadingUrl(a.attr('href')));
      return;
    }
    const url = a.attr('href');
    const isGreenRelease = a.is('[data-green-release-pair]') && url === currentGreen.release_url;
    const replacement = pairMarkup(url, a.text().trim(), a.html(), isGreenRelease);
    if (replacement) {
      a.replaceWith(replacement);
    } else if (githubNavigationHref(url) !== url) {
      a.attr('href', githubNavigationHref(url));
    }
  });
  return $.html();
}
const parser = unified().use(remarkParse).use(remarkGfm);
export function pairMarkdownLinks(markdown) {
  const tree = parser.parse(markdown);
  const definitions = new Map();
  const protectedRanges = [...markdown.matchAll(/<span\b[^>]*data-source-pair="[^"]*"[\s\S]*?<\/span><\/span>/g)].map(m=>[m.index,m.index+m[0].length]);
  const changes = [];
  const codeRanges = [];
  function collect(node) {
    if (node.type === 'definition') definitions.set(node.identifier.toLowerCase(), node.url);
    node.children?.forEach(collect);
  }
  collect(tree);
  function walk(node) {
    const start = node.position?.start.offset, end = node.position?.end.offset;
    if (start !== undefined && protectedRanges.some(([a,b])=>start>=a && start<b)) return;
    if (['code','inlineCode'].includes(node.type)) { codeRanges.push([start,end]); return; }
    if (node.type === 'definition') return;
    if (['link','linkReference'].includes(node.type)) {
      const url = node.url || definitions.get(node.identifier.toLowerCase());
      const label = toString(node);
      const replacement = pairMarkup(url, label) || (githubNavigationHref(url) !== url
        ? `<a href="${escape(githubNavigationHref(url))}">${escape(label)}</a>`
        : null);
      if (replacement) changes.push({start,end,replacement});
      return;
    }
    node.children?.forEach(walk);
  }
  walk(tree);
  for (const match of markdown.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)) {
    const start=match.index,end=start+match[0].length;
    if ([...protectedRanges,...codeRanges].some(([a,b])=>start>=a&&start<b) || changes.some(e=>start<e.end&&end>e.start)) continue;
    const replacement=pairHtmlLinks(match[0],true);
    if (replacement!==match[0]) changes.push({start,end,replacement});
  }
  for (const edit of changes.sort((a,b)=>b.start-a.start)) markdown=markdown.slice(0,edit.start)+edit.replacement+markdown.slice(edit.end);
  return markdown;
}
