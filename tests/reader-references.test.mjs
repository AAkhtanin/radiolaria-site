import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { topicReaderIds, validateReaderReferences, validateTopicReaderReferences, validateEmittedClaims } from '../src/lib/reader-references.mjs';

const json = name => JSON.parse(readFileSync(new URL(`../src/data/${name}`, import.meta.url), 'utf8'));
const aggregate = kind => [
  ...json(`${kind}.json`),
  ...readdirSync(new URL('../src/data/', import.meta.url)).filter(n => new RegExp(`^task02-.+-${kind}\\.json$`).test(n)).sort().flatMap(json),
];
const fixture = () => structuredClone({ claims: aggregate('claims'), sources: aggregate('sources'), artifacts: [...json('artifacts.json'), ...json('case-readers.generated.json')], originalPublications: json('original-publications.json') });
const topicFixture = (data, id) => ({ page: { id }, reader_ids: topicReaderIds(id, data.claims, data.artifacts) });

test('all 14 corrected primary references resolve, retaining exact authorship identity', () => {
  const data = fixture();
  const primary = data.claims.filter(c => Object.hasOwn(c, 'reader_id'));
  assert.equal(primary.length, 14);
  assert.deepEqual(Object.fromEntries(['wedding', 'football', 'external-drs', 'football-authorship'].map(id => [id, primary.filter(c => c.case === id).map(c => c.reader_id)])), {
    wedding: Array(6).fill('site-focus-wedding-xml'),
    football: Array(3).fill('site-focus-football-xml'),
    'external-drs': Array(2).fill('site-focus-external-drs-xml'),
    'football-authorship': Array(3).fill('original-21'),
  });
  const original = data.originalPublications.find(r => r.id === 'original-21');
  assert.equal(original.path, 'docs/showcase/gate5_reference_v01/reader/independent_authoring.xml');
  assert.equal(original.ref, '800f38c3407b3f4ec93dc943c977ffeecb614881');
  assert.equal(original.bytes, 57068);
  assert.equal(original.sha256, 'da7dc727cce80abaf52945c301177c34c43fee308611f6e337481ab39e6b7650');
  assert.equal(original.hash_basis, 'locally_read_git_blob_bytes');
  assert.equal(original.access_state, 'LOCAL_GIT_BYTES_VERIFIED; anonymous web open failed: Cache miss');
  assert.equal(validateReaderReferences(data).primary_references, 14);
  assert.deepEqual(topicFixture(data, 'football-authorship').reader_ids, ['original-21']);
  for (const id of new Set(data.claims.map(c => c.case))) validateTopicReaderReferences(topicFixture(data, id), data);
});

for (const [caseId, oldID] of [['wedding', 'site-focus-wedding'], ['football', 'site-focus-football'], ['external-drs', 'site-focus-external-drs'], ['football-authorship', 'original-gate5-independent-authoring']]) {
  test(`reject historical unresolved ID ${oldID} on a cloned claim`, () => {
    const data = fixture();
    data.claims.find(c => c.case === caseId).reader_id = oldID;
    assert.throws(() => validateReaderReferences(data), /unknown reader ID/);
  });
}

test('reject unknown, empty and non-string primary IDs', () => {
  for (const id of ['reader-that-does-not-exist', '', '   ', null, 21]) {
    const data = fixture();
    data.claims.find(c => c.case === 'wedding').reader_id = id;
    assert.throws(() => validateReaderReferences(data), /unknown reader ID|nonempty ID string/);
  }
});

test('reject existing focus or original readers belonging to another case', () => {
  for (const id of ['site-focus-football-xml', 'original-21']) {
    const data = fixture();
    data.claims.find(c => c.case === 'wedding').reader_id = id;
    assert.throws(() => validateReaderReferences(data), /belongs to a different case/);
  }
});

test('singular primary reference is XML; TXT remains a topic alternative', () => {
  const data = fixture();
  data.claims.find(c => c.case === 'wedding').reader_id = 'site-focus-wedding-txt';
  assert.throws(() => validateReaderReferences(data), /primary reader .* is not XML/);
});

test('reject duplicate IDs across the local and original namespaces', () => {
  const data = fixture();
  data.originalPublications[0].id = 'site-focus-wedding-xml';
  assert.throws(() => validateReaderReferences(data), /Duplicate artifact\/original reader namespace ID/);
});

test('reject unknown claim and explicit field sources', () => {
  for (const field of [false, true]) {
    const data = fixture();
    if (field) data.claims[0].fields[0].source_id = 'missing-source';
    else data.claims[0].source_refs[0] = 'missing-source';
    assert.throws(() => validateReaderReferences(data), /unknown (?:field )?source ID/);
  }
});

test('topic references preserve both local formats and the authorship original', () => {
  for (const [caseId, omitted] of [['wedding', 'site-focus-wedding-xml'], ['wedding', 'site-focus-wedding-txt'], ['football-authorship', 'original-21']]) {
    const data = fixture();
    const topic = topicFixture(data, caseId);
    topic.reader_ids = topic.reader_ids.filter(id => id !== omitted);
    assert.throws(() => validateTopicReaderReferences(topic, data), /missing reader ID/);
  }
});

test('topic rejects unknown, wrong-case and duplicate IDs', () => {
  for (const id of ['unknown-reader', 'site-focus-football-xml', 'site-focus-wedding-xml']) {
    const data = fixture();
    const topic = topicFixture(data, 'wedding');
    topic.reader_ids.push(id);
    assert.throws(() => validateTopicReaderReferences(topic, data), /unknown reader ID|different case|duplicate reader_ids/);
  }
  const data = fixture();
  const topic = topicFixture(data, 'wedding');
  topic.reader_ids.push('original-14');
  assert.throws(() => validateTopicReaderReferences(topic, data), /differs from the local-pair and claim-reference union/);
});

test('emitted claim parity detects removed, altered and duplicate records', () => {
  const data = fixture();
  assert.equal(validateEmittedClaims(structuredClone(data.claims).reverse(), data.claims), 37);
  for (const mutate of [rows => rows.pop(), rows => { rows[0].scope = 'changed scope'; }, rows => rows.push(rows[0])]) {
    const emitted = structuredClone(data.claims);
    mutate(emitted);
    assert.throws(() => validateEmittedClaims(emitted, data.claims), /Emitted claims differ|Duplicate emitted claim ID/);
  }
});
