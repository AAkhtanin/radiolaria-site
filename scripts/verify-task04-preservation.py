#!/usr/bin/env python3
"""Task04 evidence preservation and exact editorial Reader before/after map.

Uses the portable actual-before dist and its verified manifest. Does not execute
source evidence or equate static preservation with independent reader acceptance.
"""
from pathlib import Path
import datetime
import difflib
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BEFORE = ROOT / 'review/task04-baseline/dist'


def digest(b):
    return hashlib.sha256(b).hexdigest()


def identity(b):
    return {'bytes': len(b), 'sha256': digest(b)}


def load(name):
    return json.loads((ROOT / name).read_text())


def immutable(name):
    return (name == 'package-lock.json'
            or name in {'src/data/sources.json', 'src/data/claims.json', 'src/data/artifacts.json',
                        'src/data/original-publications.json', 'src/data/assets.generated.json',
                        'src/data/site-sources.generated.json', 'src/data/site-claims.generated.json'}
            or re.fullmatch(r'src/data/task02-.+-(?:sources|claims)\.json', name)
            or name.startswith('public/assets/')
            or name == 'public/downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt'
            or re.match(r'review/(?:task0[23]-|TASK_0[23]_REPORT|TASK0[23]_FILE_LIST)', name))


def xml_sections(raw):
    assert b'<!DOCTYPE' not in raw.upper() and b'<!ENTITY' not in raw.upper()
    doc = ET.fromstring(raw)
    return doc, [{'id': s.get('id'), 'title': s.findtext('title'), 'text': s.findtext('text') or ''}
                 for s in doc.findall('section')]


def main():
    initial = load('review/task04-input-state.json')
    baseline_available = BEFORE.is_dir() and not BEFORE.is_symlink()
    if (BEFORE.exists() or BEFORE.is_symlink()) and not baseline_available:
        raise RuntimeError('Existing portable before is not an ordinary directory')
    manifest_path = ROOT / 'review/task04-baseline/manifest.json'
    if baseline_available:
        baseline = load('review/task04-baseline/manifest.json')
        if baseline.get('kind') == 'UNAVAILABLE' or not baseline.get('files'):
            raise RuntimeError('Existing before requires its original complete manifest')
        old_catalog = json.loads((BEFORE / 'downloads/artifacts.json').read_text())
        old_readers = {r['id']: r for r in old_catalog['artifacts'] if r.get('case_id')}
    else:
        baseline = load('review/task04-baseline/manifest.json') if manifest_path.is_file() else {
            'task': 'Task04-before', 'kind': 'UNAVAILABLE', 'source_fingerprint': None,
            'files': {}, 'reason': 'Portable actual-before dist and original manifest are absent; no substitute before was generated.'}
        if not manifest_path.exists():
            manifest_path.parent.mkdir(parents=True, exist_ok=True)
            manifest_path.write_text(json.dumps(baseline, indent=2) + '\n')
        old_readers = {}
        anchors_path = ROOT / 'review/task04-baseline-anchors.json'
        if not anchors_path.exists():
            anchors_path.write_text(json.dumps({'task': 'Task04', 'kind': 'UNAVAILABLE', 'routes': {}, 'reason': 'The before build and its anchor snapshot are absent; current links/IDs still require normal validation.'}, indent=2) + '\n')
    before_status = {'status': 'AVAILABLE' if baseline_available else 'UNAVAILABLE',
                     'comparison': 'RUN' if baseline_available else 'NOT_RUN',
                     'reason': 'Actual portable dist is present and must pass every recorded hash.' if baseline_available else 'Portable actual-before dist is physically absent; current evidence and immutable backup hashes remain mandatory.',
                     'expected_manifest_kind': baseline['kind']}
    (ROOT / 'review/task04-baseline/availability.json').write_text(json.dumps(before_status, indent=2) + '\n')
    current = load('src/data/case-readers.generated.json')
    results, failures = [], []

    def check(ok, meaning, detail=None):
        if not ok:
            failures.append({'check': meaning, 'detail': detail})
        return bool(ok)

    for name, expected in initial['backup']['files'].items():
        if not immutable(name):
            continue
        path = ROOT / name
        actual = identity(path.read_bytes()) if path.is_file() and not path.is_symlink() else None
        passed = check(actual == expected, 'Accepted immutable file unchanged', name)
        results.append({'path': name, 'before': expected, 'after': actual, 'unchanged': passed})
    # Verify the portable before bytes rather than trusting a source-machine path.
    for name, expected in (baseline['files'].items() if baseline_available else []):
        path = BEFORE / name
        check(path.is_file() and not path.is_symlink() and identity(path.read_bytes()) == expected,
              'Portable actual-before manifest readback', name)
    check(len(current) == 20 and (not baseline_available or len(old_readers) == 20), 'Twenty current Reader identities and available before coverage')
    payloads, case_checks = [], []
    by_case = {}
    for record in current:
        old = old_readers.get(record['id'])
        if baseline_available:
            check(old is not None, 'Stable Reader ID', record['id'])
            if old is None:
                continue
            check(all(old[k] == record[k] for k in ('id', 'case_id', 'filename', 'local_route', 'version', 'media_type')),
                  'Stable V01 Reader route, filename and media type', record['id'])
        extension = 'xml' if record['media_type'] == 'application/xml' else 'txt'
        expected_name = 'RADIOLARIA_SITE_FOCUS_' + record['case_id'].replace('-', '_').upper() + '_V01.' + extension
        check(record['id'] == 'site-focus-' + record['case_id'] + '-' + extension
              and record['filename'] == expected_name and record['local_route'] == '/downloads/cases/' + expected_name
              and record['version'] == 'V01', 'Current canonical Reader identity', record['id'])
        before = (BEFORE / old['local_route'].lstrip('/')).read_bytes() if old else None
        after = (ROOT / 'public' / record['local_route'].lstrip('/')).read_bytes()
        if before is not None:
            check(identity(before) == {'bytes': old['bytes'], 'sha256': old['sha256']}, 'Before Reader identity', record['id'])
        check(identity(after) == {'bytes': record['bytes'], 'sha256': record['sha256']}, 'Current Reader identity', record['id'])
        check(0 < len(after) <= 128 * 1024, 'Complete bounded Reader', record['id'])
        check(record.get('editorial_revision') == 'Task04 editorial revision'
              and re.fullmatch(r'\d{4}-\d{2}-\d{2}', record.get('editorial_revised_at', '')),
              'Explicit Task04 editorial metadata', record['id'])
        if old:
            check(set(old['source_ids']).issubset(record['source_ids']), 'Retained Reader source coverage', record['id'])
        row = {'id': record['id'], 'case_id': record['case_id'], 'filename': record['filename'],
               'before': {**identity(before), 'sections': old['section_count']} if before is not None else None,
               'after': {**identity(after), 'sections': record['section_count']},
               'changed': before != after if before is not None else None, 'before_comparison': 'RUN' if before is not None else 'NOT_RUN', 'revision': record.get('editorial_revision'),
               'revision_date': record.get('editorial_revised_at')}
        if record['media_type'] == 'application/xml':
            old_doc, old_sections = xml_sections(before) if before is not None else (None, [])
            new_doc, new_sections = xml_sections(after)
            old_body = '\n\n'.join(s['text'] for s in old_sections)
            new_body = '\n\n'.join(s['text'] for s in new_sections)
            by_case[record['case_id']] = new_body
            check(new_doc.get('editorial-revision') == 'Task04', 'XML editorial revision', record['id'])
            source_index = {source['id']: source for source in load('src/data/site-sources.generated.json')}
            for source_id in record['source_ids']:
                source = source_index.get(source_id)
                check(source is not None, 'Current Reader source ID resolves', source_id)
                if source:
                    expected_source = f"- [{source['title']}]({source.get('local_route') or source['url']}) — {source['source_role'].replace('_', ' ')}; ref `{source['ref']}`; path `{source['path']}`. Source date: {source['source_date']}. Access: {source['access_state']}; checked {source['checked_at']}."
                    check(expected_source in new_body, 'Current complete source record and access basis', {'reader': record['id'], 'source': source_id})
            if record['case_id'] != 'incident-atlas':
                check(any(section['title'] == 'Case identity' and 'Limits:' in section['text'] for section in new_sections),
                      'Current case identity and explicit limits are present', record['id'])
            else:
                check(any(section['title'] == 'Reading, replay and original publication' for section in new_sections),
                      'Atlas retains its reading/replay scope section; full claim scopes are checked separately', record['id'])
            check(bool(re.search(r'^```[^\n]*\n[\s\S]*?^```[ \t]*$', new_body, re.M)),
                  'Current selected code/data excerpt is present', record['id'])
            if before is None:
                row['section_order_after'] = [{'id': section['id'], 'title': section['title']} for section in new_sections]
                row['section_text_deltas'] = None
                case_checks.append({'case': record['case_id'], 'before_comparison': 'NOT_RUN', 'current_sources_and_case_limits_checked': True})
                payloads.append(row)
                continue
            old_fences = re.findall(r'^```[^\n]*\n[\s\S]*?^```[ \t]*$', old_body, re.M)
            missing_fences = [identity(f.encode()) for f in old_fences if f not in new_body]
            check(not missing_fences, 'All original selected code/data excerpts remain exact', record['id'])
            source_lines = next(s['text'] for s in old_sections if s['id'] == 'sources').splitlines()
            missing_sources = [line for line in source_lines if line.strip() and line not in new_body]
            check(not missing_sources, 'Full original bibliographic records and attribution retained', record['id'])
            old_urls = sorted(set(re.findall(r'https://[^\s)<>]+', old_body)))
            missing_urls = [url for url in old_urls if url not in new_body]
            check(not missing_urls, 'Original immutable evidence routes retained', record['id'])
            protected = [s for s in old_sections if re.search(r'case identity|what.*not|boundar|limitations|scope and limits', s['title'], re.I)]
            protected_status = [{'title': s['title'], 'retained_complete_text': s['text'] in new_body} for s in protected]
            check(all(x['retained_complete_text'] for x in protected_status), 'Case identity and existing dedicated limits retained completely', record['id'])
            old_map = {s['title']: s for s in old_sections}
            new_map = {s['title']: s for s in new_sections}
            deltas = []
            for title in dict.fromkeys([s['title'] for s in old_sections] + [s['title'] for s in new_sections]):
                a, b = old_map.get(title), new_map.get(title)
                at, bt = a['text'] if a else '', b['text'] if b else ''
                if at != bt:
                    deltas.append({'title': title, 'before_id': a['id'] if a else None,
                                   'after_id': b['id'] if b else None,
                                   'before': identity(at.encode()) if a else None,
                                   'after': identity(bt.encode()) if b else None,
                                   'text_delta': ''.join(difflib.unified_diff(at.splitlines(keepends=True), bt.splitlines(keepends=True), fromfile='Task04-before', tofile='Task04-editorial', n=2))})
            row['section_text_deltas'] = deltas
            row['section_order_before'] = [{'id': s['id'], 'title': s['title']} for s in old_sections]
            row['section_order_after'] = [{'id': s['id'], 'title': s['title']} for s in new_sections]
            case_checks.append({'case': record['case_id'], 'selected_excerpts': len(old_fences),
                                'missing_excerpts': missing_fences, 'missing_source_records': missing_sources,
                                'missing_evidence_urls': missing_urls, 'protected_sections': protected_status})
        payloads.append(row)
    # Full claim text, evidence class/scope, record ID and every exact field row,
    # including pointer decoding/projection/source notes; not a keyword tally.
    claims = load('src/data/site-claims.generated.json')
    for claim in claims:
        if claim['case'] not in by_case:
            continue  # external authorship retains its pinned original reader and HTML/MD checks
        body = by_case[claim['case']]
        check(all(text in body for text in [claim['title'], claim['text'], claim['record_id'], claim['scope'], claim['evidence_class'].replace('_', ' ')]),
              'Reader retains complete factual claim and scope', claim['id'])
        for field in claim['fields']:
            value = field['value'] if isinstance(field['value'], str) else json.dumps(field['value'], ensure_ascii=False, separators=(',', ':'))
            parts = [field['pointer'], value] + [str(field[k]) for k in ('source_id', 'decode', 'decoded_pointer', 'projection_pointer') if field.get(k)]
            check(all(part in body for part in parts), 'Reader retains exact field value and provenance', {'claim': claim['id'], 'pointer': field['pointer']})
    report = {'task': 'Task04', 'result': 'FAIL' if failures else 'PASS',
              'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
              'scope': 'Static structural preservation and exact evidence/field/source checks. Editorial narrative deltas are allowed and enumerated; no cold model trial or browser claim.',
              'ACTUAL_COLD_READER': 'NOT_RUN', 'before': before_status,
              'completion_status': 'PARTIAL_LOCAL_RESULT' if not baseline_available else 'STATIC_SCOPE_ONLY', 'baseline_kind': baseline['kind'],
              'baseline_source_fingerprint': baseline['source_fingerprint'],
              'immutable_files': results, 'portable_before_files_verified': len(baseline['files']) if baseline_available else 0,
              'reader_payloads': payloads, 'reader_case_preservation': case_checks,
              'failures': failures}
    (ROOT / 'review/task04-preservation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report, ensure_ascii=False))
    return 1 if failures else 0


if __name__ == '__main__':
    sys.exit(main())
