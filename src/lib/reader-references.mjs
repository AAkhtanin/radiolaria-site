// Bounded, synchronous checks of the site's small registries. No source fetch,
// corpus traversal or runtime execution is part of reference resolution.
const owns = (record, key) => Object.prototype.hasOwnProperty.call(record, key);
const requireID = (id, label) => {
  if (typeof id !== 'string' || !id.trim()) throw new Error(`${label}: expected a nonempty ID string`);
  return id;
};

function uniqueIndex(records, label) {
  if (!Array.isArray(records)) throw new Error(`${label}: expected an array`);
  const index = new Map();
  for (const record of records) {
    const id = requireID(record.id, label);
    if (index.has(id)) throw new Error(`Duplicate ${label} ID: ${id}`);
    index.set(id, record);
  }
  return index;
}

export function readerIndex(artifacts, originalPublications) {
  return uniqueIndex([...artifacts, ...originalPublications], 'artifact/original reader namespace');
}

function resolveForCase(index, id, caseId, label, primary = false) {
  requireID(id, label);
  const target = index.get(id);
  if (!target) throw new Error(`${label}: unknown reader ID ${id}`);
  const matches = target.role === 'original_publication'
    ? Array.isArray(target.case_ids) && target.case_ids.includes(caseId)
    : target.case_id === caseId;
  if (!matches) throw new Error(`${label}: reader ${id} belongs to a different case than ${caseId}`);
  if (primary && target.media_type !== 'application/xml') throw new Error(`${label}: primary reader ${id} is not XML`);
  return target;
}

export function topicReaderIds(caseId, claims, artifacts) {
  return [...new Set([
    ...artifacts.filter(a => a.case_id === caseId).map(a => a.id),
    ...claims.filter(c => c.case === caseId).flatMap(c => [
      ...(owns(c, 'reader_id') ? [c.reader_id] : []),
      ...(c.reader_ids || []),
    ]),
  ])];
}

export function validateReaderReferences({ claims, sources, artifacts, originalPublications }) {
  const sourceIndex = uniqueIndex(sources, 'source');
  uniqueIndex(claims, 'claim');
  const index = readerIndex(artifacts, originalPublications);
  let primaryReferences = 0;
  let fieldSourceReferences = 0;
  for (const claim of claims) {
    requireID(claim.case, `Claim ${claim.id} case`);
    if (!Array.isArray(claim.source_refs) || !claim.source_refs.length) throw new Error(`Claim ${claim.id}: missing source_refs`);
    for (const id of claim.source_refs) {
      requireID(id, `Claim ${claim.id} source_refs`);
      if (!sourceIndex.has(id)) throw new Error(`Claim ${claim.id}: unknown source ID ${id}`);
    }
    if (!Array.isArray(claim.fields)) throw new Error(`Claim ${claim.id}: missing fields`);
    for (const field of claim.fields) {
      // Historical selected-projection fields inherit the claim's primary
      // source. An explicit field source must resolve in the same namespace.
      const id = owns(field, 'source_id') ? requireID(field.source_id, `Claim ${claim.id} field source_id`) : claim.source_refs[0];
      if (!sourceIndex.has(id)) throw new Error(`Claim ${claim.id}: unknown field source ID ${id}`);
      fieldSourceReferences++;
    }
    if (owns(claim, 'reader_id')) {
      resolveForCase(index, claim.reader_id, claim.case, `Claim ${claim.id} reader_id`, true);
      primaryReferences++;
    }
    if (owns(claim, 'reader_ids')) {
      if (!Array.isArray(claim.reader_ids)) throw new Error(`Claim ${claim.id}: reader_ids must be an array`);
      for (const id of claim.reader_ids) resolveForCase(index, id, claim.case, `Claim ${claim.id} reader_ids`);
    }
  }
  for (const caseId of new Set(artifacts.filter(a => a.case_id).map(a => a.case_id))) {
    const pair = artifacts.filter(a => a.case_id === caseId);
    if (pair.length !== 2 || pair.filter(a => a.media_type === 'application/xml').length !== 1 || pair.filter(a => a.media_type?.startsWith('text/plain')).length !== 1) {
      throw new Error(`Case ${caseId}: expected the retained XML/TXT focus pair`);
    }
  }
  return { claims: claims.length, sources: sources.length, primary_references: primaryReferences, field_source_references: fieldSourceReferences, reader_namespace: index.size };
}

export function validateTopicReaderReferences(topic, { claims, artifacts, originalPublications }) {
  const caseId = requireID(topic.page?.id, 'Topic page ID');
  const index = readerIndex(artifacts, originalPublications);
  if (!Array.isArray(topic.reader_ids)) throw new Error(`Topic ${caseId}: reader_ids must be an array`);
  if (new Set(topic.reader_ids).size !== topic.reader_ids.length) throw new Error(`Topic ${caseId}: duplicate reader_ids`);
  for (const id of topic.reader_ids) resolveForCase(index, id, caseId, `Topic ${caseId} reader_ids`);
  const expected = topicReaderIds(caseId, claims, artifacts);
  for (const id of expected) {
    if (!topic.reader_ids.includes(id)) throw new Error(`Topic ${caseId}: missing reader ID ${id}`);
  }
  if (topic.reader_ids.length !== expected.length) throw new Error(`Topic ${caseId}: reader_ids differs from the local-pair and claim-reference union`);
  return topic.reader_ids.length;
}

export function validateEmittedClaims(emitted, sourceClaims) {
  uniqueIndex(emitted, 'emitted claim');
  uniqueIndex(sourceClaims, 'source claim');
  const sort = rows => [...rows].sort((a, b) => a.id.localeCompare(b.id));
  if (JSON.stringify(sort(emitted)) !== JSON.stringify(sort(sourceClaims))) throw new Error('Emitted claims differ from the authored source aggregate');
  return emitted.length;
}
