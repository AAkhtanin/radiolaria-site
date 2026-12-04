// The same authored case and evidence text supplies HTML/MD and offline readers.
export const prettyRole = value => String(value).replaceAll('_', ' ');
export function claimMarkdown(caseId, claims, sources) {
  return claims.filter(c => c.case === caseId).map(c => {
    const source = sources.find(s => s.id === c.source_refs[0]);
    if (!source) throw new Error(`Unknown claim source: ${c.id}`);
    return `### ${c.title}\n\n${c.text}\n\nRecord: **${c.record_id}**. Class: ${prettyRole(c.evidence_class)}. Scope: ${c.scope}\n\n` +
      c.fields.map(f => `- \`${f.pointer}\`: \`${typeof f.value === 'string' ? f.value : JSON.stringify(f.value)}\`${f.source_id ? ` · source ID: ${f.source_id}` : ''}${f.decode ? ` · decode: ${f.decode}` : ''}${f.decoded_pointer ? ` · decoded pointer: \`${f.decoded_pointer}\`` : ''}${f.projection_pointer ? ` · projection: \`${f.projection_pointer}\`` : ''}`).join('\n') +
      `\n\n[View source — ${c.record_id}](${source.url})\n`;
  }).join('\n');
}
export function caseCoreMarkdown(entry, claims, sources) {
  let body = entry.body.trim();
  const evidence = claimMarkdown(entry.data.id, claims, sources);
  if (body.includes('<!-- claim-cards -->')) body = body.replace('<!-- claim-cards -->', evidence);
  else if (evidence) body += `\n\n## Recorded fields and their scope\n\n${evidence}`;
  // Download metadata lives outside the reader's own payload (no checksum cycle).
  body = body.replaceAll('<!-- case-readers -->', '');
  if (entry.data.case_identity) body += `\n\n## Case identity\n\n**${entry.data.case_identity}**\n\nTask: ${entry.data.task}\n\nRoles: ${entry.data.roles.join('; ')}.\n\nObserved result: ${entry.data.observed_result}\n\nLimits:\n\n${entry.data.limits.map(limit => `- ${limit}`).join('\n')}\n`;
  return body;
}
export function sourceNotesMarkdown(ids, sources) {
  return ids.map(id => {
    const s = sources.find(source => source.id === id);
    if (!s) throw new Error(`Unknown source: ${id}`);
    return `- [${s.title}](${s.local_route || s.url}) — ${prettyRole(s.source_role)}; ref \`${s.ref}\`; path \`${s.path}\`. Source date: ${s.source_date}. Access: ${s.access_state}; checked ${s.checked_at}.`;
  }).join('\n');
}
