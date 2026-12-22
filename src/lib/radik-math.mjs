import edition from '../data/green-m224.json' with { type: 'json' };

export const mathBase = '/understand/radik-math/';
export const mathTitle = 'Radik · Mathematics 2.0';
export const readings = [
  ['index.md', 'Decision map'],
  ['formulas.md', 'Formula guide · 224 rules'],
  ['history.md', '24 chapters · 33 stories'],
  ['faq.md', 'Questions and answers'],
].map(([file, title]) => ({file, title, route: mathBase + file}));

export const originals = edition.reference.files.map(file => ({...file, route: mathBase + 'r1/' + file.name}));
export const mathHomeMedia = ['decision.svg', 'decision-small.svg'].map(file => mathBase.slice(1) + file);
export const mathAssets = ['index.html', 'radik.js', 'styles.css', 'radiolaria.webp', 'r1/SHA256SUMS.txt',
  ...readings.map(item => item.file), ...originals.map(file => 'r1/' + file.name)
].map(file => mathBase.slice(1) + file).concat(mathHomeMedia);

export function mathIndex(origin) {
  const url = route => new URL(route, origin).href;
  return {
    title: mathTitle, url: url(mathBase), citation: url('/archives/#m224'), milestone: url('/milestones/radik-m224/'),
    application_commit: edition.software_release.release_commit, documentation_commit: edition.reference.commit,
    reference: edition.reference.version, tag: edition.reference.tag, source_ids: edition.sources.map(s => s.id),
    markdown: readings.map(r => ({title:r.title, url:url(r.route)})),
    files: originals.map(({route, ...file}) => ({...file, url:url(route)})),
    checksums: url(mathBase + 'r1/SHA256SUMS.txt'),
  };
}

// Validate links into the hash router against the shipped data, not a blanket hash exception.
export function mathAnchors(data) {
  const entries = ['home','map','math','history','try','ai','faq','formulas',
    'math-risk','math-correction','math-packing','math-links','math-index',
    ...['pareto','product','stability','source','methods','list'].map(part => 'formulas-' + part),
    ...data.sc.flatMap(scene => ['map-' + scene.id, ...scene.states.map((_,i) => 'map-' + scene.id + '-' + i)]),
    ...Object.keys(data.titles).map(n => 'stage-' + n),
    ...data.stories.map(story => 'stage-' + story.id),
    ...Object.keys(data.m.records).map(id => 'rule-' + id),
  ];
  return new Set(entries);
}
