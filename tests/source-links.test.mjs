import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
import {
  sourcePair, sourceAlternatives, sourceLinkRegistry, gitlabLineFragment,
  splitRepositoryRef, pairHtmlLinks, pairMarkdownLinks,
  githubStatusRoute, isGitHubUrl, evidenceReadingUrl,
} from '../src/lib/source-links.mjs';

const github = 'https://github.com/AAkhtanin/hedgehog-os';
const gitlab = 'https://gitlab.com/radiolaria/radiolaria-os';
const pin = '800f38c3407b3f4ec93dc943c977ffeecb614881';
const weddingPath = 'docs/showcase/radiolaria_os_v01/chapters/08_wedding.md';
const wedding = `${github}/blob/${pin}/${weddingPath}#what-the-mathematics-checks`;
const weddingGitLab = `${gitlab}/-/blob/${pin}/${weddingPath}#what-the-mathematics-checks`;
const dossier = `${github}/blob/${pin}/docs/showcase/gate5_reference_v01/dossiers/A.md#A11`;
const pairs = text => load(text, null, false)('[data-source-pair]');

test('historical file and both heading/custom anchors retain the exact original pin and path', () => {
  const row = sourcePair(wedding);
  assert.ok(row, 'Wedding heading must have inspected mapping evidence');
  assert.equal(row.gitlab_url, weddingGitLab);
  assert.equal(row.ref, pin);
  assert.equal(row.path, weddingPath);
  assert.equal(row.fragment, 'what-the-mathematics-checks');
  const custom = sourcePair(dossier);
  assert.ok(custom);
  assert.equal(custom.gitlab_url, `${gitlab}/-/blob/${pin}/docs/showcase/gate5_reference_v01/dossiers/A.md#A11`);
  assert.equal(custom.gitlab_fragment, 'A11');
  assert.equal(sourcePair(weddingGitLab).github_url, wedding);
});

test('line ranges retain both endpoints with GitLab line-anchor syntax', () => {
  assert.equal(gitlabLineFragment('#L328-L331'), '#L328-331');
  assert.equal(gitlabLineFragment('L252-L255'), '#L252-255');
  assert.equal(gitlabLineFragment('#L328'), '#L328');
  assert.equal(gitlabLineFragment('#A11'), '#A11');
  const row = sourcePair(`${github}/blob/${pin}/hedgehog/external_drs/gate5_contracts_v01.py#L328-L331`);
  assert.ok(row);
  assert.equal(row.gitlab_url, `${gitlab}/-/blob/${pin}/hedgehog/external_drs/gate5_contracts_v01.py#L328-331`);
});

test('slash refs and encoded path characters are resolved against known refs, not first slash', () => {
  const refs = ['main', 'review/proof', 'review/proof/accepted'];
  assert.deepEqual(splitRepositoryRef('review%2Fproof%2Faccepted/docs/a%20b%23c.md', refs), {
    ref: 'review/proof/accepted', path: 'docs/a b#c.md',
  });
  assert.deepEqual(splitRepositoryRef('review/proof/accepted/docs/%E2%88%86.xml', refs), {
    ref: 'review/proof/accepted', path: 'docs/∆.xml',
  });
  assert.deepEqual(splitRepositoryRef('review/proof/accepted', refs), {ref:'review/proof/accepted', path:''});
  assert.equal(splitRepositoryRef('mainland/docs/proof.md', refs), null);
  assert.equal(splitRepositoryRef('unknown/ref/docs/proof.md', refs), null);
});

test('unsupported resources and other projects never receive invented counterparts', () => {
  const unsupported = [
    `${github}/issues/1`, `${github}/discussions/1`, `${github}/actions/runs/1`,
    `${github}/blob/${pin}/does-not-exist.md`,
    'https://github.com/google/or-tools',
    'https://github.com/flatironinstitute/masala_public',
    'https://github.com/AAkhtanin/radik/blob/6498c827571f50c0dde2d0f0a1d1e03d6ab6e968/README.md',
    'https://gitlab.com/radiolaria/radik/-/tree/wip/stage08-resume0195-20261109',
  ];
  for (const url of unsupported) {
    assert.equal(sourcePair(url), null, url);
    assert.equal(sourceAlternatives(url), null, url);
    const md = `[Original record](${url})`;
    const expected = isGitHubUrl(url) ? githubStatusRoute : url;
    if (isGitHubUrl(url)) assert.equal(load(pairMarkdownLinks(md))('a').attr('href'), expected);
    else assert.equal(pairMarkdownLinks(md), md);
    const $ = load(pairHtmlLinks(`<p><a href="${url}">Original record</a></p>`, true));
    assert.equal($('[data-source-pair]').length, 0);
    assert.equal($('a').attr('href'), expected);
  }
});

test('the exact release asset counterpart is a direct download, and raw links stay raw', () => {
  const filename = 'RADIOLARIA_PRESENTATION.pdf';
  const tag = 'radiolaria-os-reference-g6b6f-v01';
  const row = sourcePair(`${github}/releases/download/${tag}/${filename}`);
  assert.ok(row);
  assert.equal(row.gitlab_url, `${gitlab}/-/releases/${tag}/downloads/${filename}`);
  const raw = sourceLinkRegistry.mappings.find(row => row.kind === 'raw');
  assert.ok(raw, 'An inspected raw source URL is in the mapping registry');
  assert.match(raw.gitlab_url, /\/-\/raw\//);
  assert.doesNotMatch(raw.gitlab_url, /\/-\/blob\//);
  assert.equal(sourcePair(raw.gitlab_url).github_url, raw.github_url);
});

test('paired HTML preserves the label, the GitHub status action and the direct GitLab link', () => {
  const output = pairHtmlLinks(`<p>Inspect <a href="${wedding}"><strong>Wedding</strong> mathematics</a>.</p>`, true);
  const $ = load(output, null, false);
  assert.equal($('[data-source-pair]').length, 1);
  assert.equal($('.repository-description').text(), 'Wedding mathematics');
  assert.equal($('.repository-description strong').text(), 'Wedding');
  const links = $('.repository-links a').toArray();
  assert.deepEqual(links.map(a=>$(a).text()), ['GitHub', 'GitLab']);
  assert.deepEqual(links.map(a=>$(a).attr('href')), [githubStatusRoute, weddingGitLab]);
  assert.deepEqual(links.map(a=>$(a).attr('aria-label')), ['Wedding mathematics — GitHub', 'Wedding mathematics — GitLab']);
  assert.equal($('script,button,a[onclick],a[href="#"],a[tabindex="-1"]').length, 0);
  assert.equal($('.repository-links [aria-hidden="true"]').text(), ' · ');
  assert.equal($('a a').length, 0);
});

test('existing GitLab links receive the original GitHub equivalent once', () => {
  const output = pairHtmlLinks(`<p><a href="${weddingGitLab}">Wedding mathematics</a></p>`, true);
  const $ = load(output, null, false);
  assert.equal($('[data-source-pair]').length, 1);
  assert.equal($(`a[href="${githubStatusRoute}"]`).length, 1);
  assert.equal($(`a[href="${weddingGitLab}"]`).length, 1);
  assert.equal(pairHtmlLinks(output, true), output);
});

test('Markdown inline and reference-style source links have the same pair and retain definitions', () => {
  const inline = `Before [Wedding mathematics](${wedding}) after.`;
  const reference = `Before [Wedding mathematics][Proof] after.\n\n[Proof]: ${wedding} "Original source"\n`;
  const outInline = pairMarkdownLinks(inline);
  const outReference = pairMarkdownLinks(reference);
  for (const output of [outInline, outReference]) {
    const $ = load(output, null, false);
    assert.equal($('[data-source-pair]').length, 1);
    assert.equal($('.repository-description').text(), 'Wedding mathematics');
    assert.deepEqual($('.repository-links a').toArray().map(a=>$(a).attr('href')), [githubStatusRoute, weddingGitLab]);
    assert.ok(output.startsWith('Before '));
    assert.ok(output.includes(' after.'));
    assert.equal(pairMarkdownLinks(output), output);
  }
  assert.ok(outReference.endsWith(`[Proof]: ${wedding} "Original source"\n`));
});

test('inline raw-HTML links in Markdown keep their label inside the resulting pair', () => {
  const output = pairMarkdownLinks(`Before <a href="${wedding}"><em>Wedding</em> mathematics</a> after.`);
  const $ = load(output, null, false);
  assert.equal($('[data-source-pair]').length, 1);
  assert.equal($('.repository-description').text(), 'Wedding mathematics');
  assert.equal($('.repository-links a').length, 2);
  assert.equal($('a').length, 2);
  assert.equal(pairMarkdownLinks(output), output);
});

test('code examples and frozen quoted-code content remain byte-for-byte unchanged', () => {
  const snippet = `[Wedding mathematics](${wedding})`;
  const md = `\`\`\`text\n${snippet}\n<a href="${wedding}">Quoted source</a>\n\`\`\`\n\nInline \`${snippet}\`.\n`;
  assert.equal(pairMarkdownLinks(md), md);
  const html = `<pre><code>&lt;a href="${wedding}"&gt;Quoted source&lt;/a&gt;</code></pre><p><code>${wedding}</code></p>`;
  const output = pairHtmlLinks(html, true);
  assert.equal(pairs(output).length, 0);
  assert.equal(output, html);
});

test('host parsing routes raw GitHub downloads and keeps unrelated addresses direct', () => {
  const raw = 'https://raw.githubusercontent.com/some/project/main/docs.txt';
  const input = `Raw address: ${raw}\n\n[Elsewhere](https://example.org/github.com/notes)`;
  const result = pairMarkdownLinks(input);
  assert.equal(load(result)('a').attr('href'), githubStatusRoute);
  assert.equal(load(result)('a').attr('data-github-origin'), raw);
  assert.match(result, /\[Elsewhere\]\(https:\/\/example\.org\/github\.com\/notes\)/);
  assert.equal(evidenceReadingUrl(wedding, 'https://radiolaria.dev'), weddingGitLab);
  assert.equal(evidenceReadingUrl(raw, 'https://radiolaria.dev'), 'https://radiolaria.dev/github-status/');
});

test('repeated editorial transformation cannot multiply existing pairs', () => {
  const md = `[Wedding mathematics](${wedding}) and [Admission dossier](${dossier}).`;
  const once = pairMarkdownLinks(md);
  let repeated = once;
  for (let i=0; i<3; i++) repeated=pairMarkdownLinks(repeated);
  assert.equal(repeated, once);
  assert.equal(pairs(repeated).length, 2);
  const html = pairHtmlLinks(`<article>${once}</article>`, true);
  assert.equal(pairHtmlLinks(html, true), html);
  assert.equal(pairs(html).length, 2);
  assert.equal(load(html, null, false)('a').length, 4);
});

test('compatible structured alternatives retain identity and a source evidence basis', () => {
  const alternatives = sourceAlternatives(wedding);
  assert.equal(alternatives.github, wedding);
  assert.equal(alternatives.gitlab, weddingGitLab);
  assert.equal(alternatives.ref, pin);
  assert.equal(alternatives.path, weddingPath);
  assert.equal(alternatives.fragment, 'what-the-mathematics-checks');
  assert.ok(Array.isArray(alternatives.basis) && alternatives.basis.length > 0);
  assert.deepEqual(sourceAlternatives(weddingGitLab), alternatives);
});
