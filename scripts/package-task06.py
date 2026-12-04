#!/usr/bin/env python3
"""Create the Task 06 return from an allowlisted snapshot, then read it back.

The destination must be a new, empty directory outside the project. Both the
archive and its checksum are created exclusively. No build or runtime is run.
"""
from pathlib import Path, PurePosixPath
import gzip
import hashlib
import io
import json
import os
import re
import stat
import sys
import tarfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE_NAME = 'RADIOLARIA_SITE_TASK06_RETURN.tar.gz'
ARCHIVE_ROOT = 'radiolaria-site'
ROOT_FILES = {
    'AGENTS.md', 'SITE_STATE.md', 'CONTENT_MAP.md', 'README.md', '.gitignore',
    '.node-version', 'package.json', 'package-lock.json', 'astro.config.mjs',
    'tsconfig.json', 'wrangler.preview.example.jsonc', 'wrangler.production.jsonc', 'playwright.config.ts',
}
GENERATED_INVENTORIES = {'FILE_LIST.txt', 'SHA256SUMS.txt', 'review/TASK06_FILE_LIST.txt'}
FOLDERS = {'src', 'public', 'dist', 'scripts', 'tests', 'review'}
EXCLUDED_PARTS = {
    '.git', 'node_modules', '.astro', '__pycache__', '.cache', '.pytest_cache',
    '.DS_Store', '.env', 'test-results', 'playwright-report',
    'task02-playwright-artifacts', 'task03-playwright-artifacts', 'task04-playwright-artifacts', 'task06-playwright-artifacts', 'task-inputs',
    '.task06-backups', 'deliverables', 'dist-preview', 'task04-baseline',
    'source-cache', 'source-caches', 'baseline', 'prechange', 'backup', 'backups',
    'credentials', 'browser-profiles', 'profiles',
}
PRIVATE_NAME_FRAGMENTS = (
    'PRIVATE_MISTRAL', 'PRIVATE_DIALOGUE', 'MASTER_BRIEF', 'MISTRAL_READING_GENESIS',
    'RADIOLARIA_SITE_CODEX_TASK_', 'RADIOLARIA_SITE_WORKER_KICKOFF_',
    'RADIOLARIA_WEBSITE_ARCHITECTURE_', 'RADIOLARIA_WEBSITE_EDITORIAL_ADDENDUM_',
    'RADIOLARIA_SITE_WORKER_PACKAGE_', 'RADIOLARIA_SITE_TASK02_WALKER_',
    'RADIOLARIA_SITE_TASK03_PACKAGE_',
    'PACKAGE_MANIFEST', 'ASSET_MAP',
    'RADIOLARIA_FULL_SOURCE', 'RADIOLARIA_REVIEW_BUNDLE',
)
ARCHIVE_SUFFIXES = ('.zip', '.tar', '.tar.gz', '.tgz', '.gz', '.bz2', '.xz', '.7z')
HANDOFF = 'RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt'
HANDOFF_SHA = '923094f179625462303dd70d1e84ad4482de257ed97b5375c417516fce4700f7'
HANDOFF_BYTES = 201587
CASE_IDS = (
    'workspace', 'wedding', 'football', 'sentinel', 'testflix', 'airline',
    'supplier', 'experience', 'external-drs', 'incident-atlas',
)
# Independent required coverage: do not derive this list from the generator.
PAGE_ROUTES = {
    'home': '', 'vision': 'vision', 'understand': 'understand',
    'demonstrations': 'demonstrations', 'build': 'build', 'research': 'research',
    'about': 'about', 'read-with-ai': 'read-with-ai', 'ai-start': 'read-with-ai/start',
    'workshop': 'workshop', 'handoff': 'workshop/work-assistant-handoff',
    'downloads': 'downloads', 'incident-atlas': 'research/incident-atlas',
    'geometry': 'research/geometry', 'football-authorship': 'build/football-authorship',
    'growth': 'understand/growth', 'one-kernel': 'understand/one-kernel',
}
CONTENT_ROUTES = {**PAGE_ROUTES, **{
    case: f'demonstrations/{case}' for case in CASE_IDS if case != 'incident-atlas'
}}
FOCUS_NAMES = {
    f'RADIOLARIA_SITE_FOCUS_{case.upper().replace("-", "_")}_V01.{extension}'
    for case in CASE_IDS for extension in ('xml', 'txt')
}
# Six reviewed derivatives, not the seven original source sheets/photographs.
# The payload manifest must bind this exact allowlist to their actual bytes.
ASSET_PATHS = {
    f'assets/{stem}-{size}.webp'
    for stem, sizes in (
        ('radiolaria-lockup', (190, 380)),
        ('radiolaria-sculpture', (320, 640)),
        ('wright-cameo', (140, 280)),
    ) for size in sizes
}
PUBLIC_PATHS = {'_headers', 'robots.txt', f'downloads/{HANDOFF}'} | {
    f'downloads/cases/{name}' for name in FOCUS_NAMES
} | ASSET_PATHS
UTILITY_PATHS = {
    '404.html', 'search/index.html', 'sitemap/index.html', 'sitemap.xml', 'llms.txt',
    'downloads/artifacts.json', 'read-with-ai/source-map.json',
    'read-with-ai/sources.json', 'workshop/work-assistant-handoff/read/index.html',
    'workshop/work-assistant-handoff/read/index.md',
}
BUILT_PATHS = PUBLIC_PATHS | UTILITY_PATHS | {
    '/'.join(filter(None, (route, 'index.' + extension)))
    for route in CONTENT_ROUTES.values() for extension in ('html', 'md')
} | {f'read-with-ai/source-maps/{page_id}.json' for page_id in CONTENT_ROUTES}
BASELINE_REVIEW_NAMES = {
    'FILE_LIST.txt', 'TASK02_FILE_LIST.txt', 'TASK_02_REPORT_RU.txt',
    'task02-input-state.json', 'task02-validation-summary.json',
    'task02-reader-generation.json', 'task02-reading-answer-key.json',
    'task02-offline-review.txt', 'task02-original-artifacts.json',
    'task02-original-link-checks.json', 'task02-compute-sources.json',
    'task02-domains-sources.json', 'task02-kernel-sources.json',
    'task02-workspace-source-checks.json', 'task02-browser-plan.json',
    'task02-browser-results.json', 'task02-browser-attempt.txt',
}
REQUIRED_REVIEW = {
    'review/TASK_06_REPORT_RU.txt', 'review/task06-input-state.json',
    'review/task06-baseline-anchors.json', 'review/task06-reader-before.json',
    'review/task06-production-build-validation.json', 'review/task06-preview-build-validation.json',
    'review/task06-reader-generation.json', 'review/task06-production-reader-validation.json',
    'review/task06-preview-reader-validation.json', 'review/task06-production-offline-search.json',
    'review/task06-preview-offline-search.json', 'review/task06-validation-summary.json',
    'review/task06-production-preservation.json', 'review/task06-preview-preservation.json',
    'review/task06-source-fingerprint.json', 'review/task06-editorial-review.json',
    'review/task06-visual-review.json', 'review/task06-production-payload-manifest.json',
    'review/TASK06_DEPLOYMENT_RECEIPT.json', 'review/TASK06_LIVE_VERIFICATION.json',
    'review/task06-external-reader-check.txt', 'review/TASK_04_REPORT_RU.txt',
    'review/task04-validation-summary.json', 'review/task04-preservation.json',
    'review/task04-source-fingerprint.json', 'review/task04-editorial-map.json',
    'review/task04-visual-review.json',
}
TASK06_INPUT_PATHS = {
    'review/task06-inputs/RADIOLARIA_SITE_CODEX_TASK_06.txt',
    'review/task06-inputs/RADIOLARIA_SITE_WALKER_TASK06_20261002_RU.txt',
    'review/task04-inputs/RADIOLARIA_SITE_CODEX_TASK_04.txt',
    'review/task04-inputs/approved-layout.png', 'review/task04-inputs/provenance.json',
}




def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def file_digest(path):
    result = hashlib.sha256()
    with path.open('rb') as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b''):
            result.update(chunk)
    return result.hexdigest()


def excluded(relative):
    if relative.as_posix() in {'review/task04-local-review-export-receipt.json', 'review/task06-delivery-receipt.json'}:
        return True  # receipt is explicitly outside every closed RETURN
    if relative.as_posix() in TASK06_INPUT_PATHS:
        return False
    return (any(part in EXCLUDED_PARTS or part.startswith('.env') for part in relative.parts)
            or any(fragment in relative.name.upper() for fragment in PRIVATE_NAME_FRAGMENTS)
            or relative.name.lower().endswith(ARCHIVE_SUFFIXES)
            or relative.suffix in {'.pyc', '.pyo', '.bak', '.tmp', '.swp'})


def allowlisted(relative):
    name = relative.as_posix()
    if name in ROOT_FILES or name in GENERATED_INVENTORIES:
        return True
    top, *rest = relative.parts
    inner = '/'.join(rest)
    if top == 'public':
        return inner in PUBLIC_PATHS
    if top == 'dist':
        if inner in BUILT_PATHS:
            return True
        if re.fullmatch(r'_astro/[A-Za-z0-9_.-]+\.(?:css|js|woff2?)', inner):
            return True
        return bool(re.fullmatch(
            r'pagefind/(?:[A-Za-z0-9_.-]+\.(?:js|css|json|pf_meta|pagefind)|'
            r'(?:filter|fragment|index)/[A-Za-z0-9_.-]+\.(?:pf_filter|pf_fragment|pf_index))', inner))
    if top == 'src':
        if inner == 'content.config.ts':
            return True
        if len(rest) == 3 and rest[:2] == ['content', 'pages']:
            return rest[2] in {page_id + '.md' for page_id in PAGE_ROUTES}
        if len(rest) == 3 and rest[:2] == ['content', 'cases']:
            return rest[2] in {case + '.md' for case in CASE_IDS if case != 'incident-atlas'}
        source_extensions = {
            'components': {'.astro'}, 'layouts': {'.astro'},
            'data': {'.json', '.ts'}, 'lib': {'.ts', '.js', '.mjs'},
            'pages': {'.astro', '.ts'}, 'styles': {'.css'},
        }
        return bool(rest and relative.suffix in source_extensions.get(rest[0], set()))
    if top in {'scripts', 'tests'}:
        return (relative.suffix in {'.py', '.ts', '.js', '.mjs'}
                or name in {'scripts/run-task03-local-review.command', 'scripts/run-task04-local-review.command', 'scripts/run-task06-local-review.command'})
    if top == 'review':
        if name in TASK06_INPUT_PATHS:
            return True
        if len(rest) == 1:
            return (inner in BASELINE_REVIEW_NAMES
                    or inner in {'TASK_03_REPORT_RU.txt', 'TASK_04_REPORT_RU.txt', 'TASK_06_REPORT_RU.txt', 'TASK03_FILE_LIST.txt', 'TASK04_FILE_LIST.txt', 'TASK06_DEPLOYMENT_RECEIPT.json', 'TASK06_LIVE_VERIFICATION.json'}
                    or bool(re.fullmatch(r'task0[346]-[a-z0-9-]+\.(?:json|txt|md)', inner)))
        if rest[0] == 'task06-snapshot-inputs':
            return relative.suffix.lower() == '.json' and len(rest) == 2
        if rest[0] in {'task06-screenshots'}:
            return relative.suffix.lower() in {'.png', '.webp', '.json'}
        if re.fullmatch(r'task06-(?:local-review|browser|live-browser)-[0-9A-Za-z-]+', rest[0]):
            if any(part in {'artifacts', 'browser-artifacts'} for part in rest):
                return False
            return relative.suffix.lower() in {'.json', '.txt', '.md', '.png', '.webp', '.pdf'}
        return False
    return False


def selected_files():
    selected = {}
    for name in sorted(ROOT_FILES):
        path = ROOT / name
        require(path.exists() and not path.is_symlink() and path.is_file(),
                f'Missing or nonregular required project file: {name}')
        selected[name] = path
    for folder in sorted(FOLDERS):
        directory = ROOT / folder
        require(directory.is_dir() and not directory.is_symlink(),
                f'Missing or linked project directory: {folder}')
        for current, directories, filenames in os.walk(directory, followlinks=False):
            kept = []
            for name in sorted(directories):
                path = Path(current) / name
                relative = path.relative_to(ROOT)
                if excluded(relative):
                    continue
                require(not path.is_symlink(), f'Symlink is not allowed: {relative}')
                kept.append(name)
            directories[:] = kept
            for name in sorted(filenames):
                path = Path(current) / name
                relative = path.relative_to(ROOT)
                if excluded(relative) or relative.as_posix() in GENERATED_INVENTORIES:
                    continue
                require(stat.S_ISREG(path.lstat().st_mode),
                        f'Nonregular project file is not allowed: {relative}')
                if allowlisted(relative):
                    selected[relative.as_posix()] = path
                elif folder in {'public', 'dist'}:
                    raise RuntimeError(f'Unexpected public/build file outside allowlist: {relative}')
    return selected


def required_paths():
    content = {f'src/content/pages/{page_id}.md' for page_id in PAGE_ROUTES}
    content |= {f'src/content/cases/{case}.md' for case in CASE_IDS if case != 'incident-atlas'}
    return (ROOT_FILES | GENERATED_INVENTORIES | REQUIRED_REVIEW | content
            | {f'public/{name}' for name in PUBLIC_PATHS if name not in {'robots.txt','_headers'}}
            | {f'dist/{name}' for name in BUILT_PATHS}
            | {'dist/pagefind/pagefind.js', 'dist/pagefind/pagefind-entry.json',
               'src/data/case-readers.generated.json', 'src/data/cases.json',
               'src/data/site-sources.generated.json', 'src/data/site-claims.generated.json',
               'src/data/task02-compute-claims.json', 'src/data/original-publications.json',
               'src/data/assets.generated.json', 'src/lib/reader-references.mjs',
               'scripts/generate-readers.mjs', 'scripts/verify-build.mjs',
               'scripts/verify-readers.py', 'scripts/verify-search.mjs',
               'scripts/package-task06.py', 'scripts/package-return.py', 'scripts/prepare-task03-assets.mjs',
               'scripts/run-task03-local-review.command', 'scripts/run-task03-local-review.mjs',
               'scripts/run-task04-local-review.command', 'scripts/run-task04-local-review.mjs',
               'scripts/export-task06.py', 'scripts/verify-task06-preservation.py',
               'scripts/task04-review-utils.mjs', 'src/data/site-edition.json',
               'tests/local-review.spec.ts', 'tests/reader-references.test.mjs'})


def webp_dimensions(raw):
    require(raw[:4] == b'RIFF' and raw[8:12] == b'WEBP'
            and int.from_bytes(raw[4:8], 'little') + 8 == len(raw),
            'Derivative must be a complete WebP RIFF file')
    offset = 12
    while offset + 8 <= len(raw):
        kind = raw[offset:offset + 4]
        size = int.from_bytes(raw[offset + 4:offset + 8], 'little')
        start = offset + 8
        require(start + size <= len(raw), 'Truncated WebP chunk')
        if kind == b'VP8X' and size >= 10:
            return (int.from_bytes(raw[start + 4:start + 7], 'little') + 1,
                    int.from_bytes(raw[start + 7:start + 10], 'little') + 1)
        if kind == b'VP8L' and size >= 5 and raw[start] == 0x2f:
            bits = int.from_bytes(raw[start + 1:start + 5], 'little')
            return ((bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1)
        offset = start + size + size % 2
    raise RuntimeError('WebP dimension header not found')


def verify_assets(payload):
    manifest = json.loads(payload['src/data/assets.generated.json'])
    require(manifest['version'] == 'radiolaria-task03-assets-v1'
            and manifest['source_files_unchanged'] is True
            and manifest['generated_artwork'] is False, 'Wrong asset provenance contract')
    sources = {source['id']: source for source in manifest['sources']}
    require(len(sources) == len(manifest['sources']) == 7, 'Seven supplied asset identities required')
    assets = manifest['assets']
    require(len(assets) == 6 and len({asset['id'] for asset in assets}) == 6
            and {asset['local_route'].lstrip('/') for asset in assets} == ASSET_PATHS,
            'Exact six-derivative asset allowlist required')
    for asset in assets:
        route = asset['local_route']
        require(route == '/assets/' + asset['filename'] and asset['media_type'] == 'image/webp',
                f'Unsafe derivative route or media type: {asset["id"]}')
        source = sources.get(asset['source_id'])
        require(source and source['used'], f'Derivative lacks an authorised source: {asset["id"]}')
        raw = payload['public' + route]
        require(raw == payload['dist' + route], f'Public/build asset mismatch: {route}')
        require(len(raw) == asset['bytes'] and digest(raw) == asset['sha256'],
                f'Derivative bytes/hash mismatch: {route}')
        require(webp_dimensions(raw) == (asset['width'], asset['height']),
                f'Actual derivative dimensions mismatch: {route}')
        require(all(asset['sha256'] != original['sha256'] for original in sources.values()),
                f'Unprocessed visual source included: {route}')
    require(manifest['total_derivative_bytes'] == sum(asset['bytes'] for asset in assets),
            'Derivative total byte count mismatch')


def verify_machine_references(payload):
    def aggregate(kind):
        rows = json.loads(payload[f'src/data/{kind}.json'])
        for name in sorted(payload):
            if re.fullmatch(fr'src/data/task02-[a-z0-9-]+-{kind}\.json', name):
                rows += json.loads(payload[name])
        return rows

    claims, sources = aggregate('claims'), aggregate('sources')
    require(len(claims) == len({claim['id'] for claim in claims}) == 37,
            'Exactly 37 distinct authored claims required')
    require(len(sources) == len({source['id'] for source in sources}) == 125,
            'Exactly 125 distinct authored sources required')
    require(json.loads(payload['src/data/site-claims.generated.json']) == claims,
            'Generated claims differ from source aggregate')
    require(json.loads(payload['src/data/site-sources.generated.json']) == sources,
            'Generated sources differ from source aggregate')
    catalog = json.loads(payload['dist/downloads/artifacts.json'])
    originals = json.loads(payload['src/data/original-publications.json'])
    require(len(originals) == 23 and catalog['original_publications'] == originals,
            'Original publication metadata changed during emission')
    all_readers = catalog['artifacts'] + originals
    index = {reader['id']: reader for reader in all_readers}
    require(len(index) == len(all_readers) == 52, 'Reader namespace must resolve exactly once')
    source_ids = {source['id'] for source in sources}
    primary_count = 0
    for claim in claims:
        require(claim['source_refs'] and all(source in source_ids for source in claim['source_refs']),
                f'Unresolved claim sources: {claim["id"]}')
        require(all(field.get('source_id', claim['source_refs'][0]) in source_ids
                    for field in claim['fields']), f'Unresolved field source: {claim["id"]}')
        for reader_id in ([claim['reader_id']] if 'reader_id' in claim else []) + claim.get('reader_ids', []):
            require(isinstance(reader_id, str) and reader_id.strip() and reader_id in index,
                    f'Unresolved Reader ID: {claim["id"]}')
            target = index[reader_id]
            belongs = (claim['case'] in target.get('case_ids', [])
                       if target.get('role') == 'original_publication'
                       else target.get('case_id') == claim['case'])
            require(belongs, f'Reader belongs to a different case: {claim["id"]}')
        if 'reader_id' in claim:
            primary_count += 1
            require(index[claim['reader_id']]['media_type'] == 'application/xml',
                    f'Primary Reader must be XML: {claim["id"]}')
    require(primary_count == 14, 'All fourteen corrected primary Reader IDs required')
    for page_id in CONTENT_ROUTES:
        topic = json.loads(payload[f'dist/read-with-ai/source-maps/{page_id}.json'])
        expected_claims = [claim for claim in claims if claim['case'] == page_id]
        require(topic['claims'] == expected_claims, f'Topic claims changed: {page_id}')
        expected_ids = {reader['id'] for reader in catalog['artifacts'] if reader.get('case_id') == page_id}
        for claim in expected_claims:
            if 'reader_id' in claim:
                expected_ids.add(claim['reader_id'])
            expected_ids.update(claim.get('reader_ids', []))
        require(len(topic['reader_ids']) == len(expected_ids)
                and set(topic['reader_ids']) == expected_ids, f'Topic Reader union changed: {page_id}')
        require(topic['artifacts_url'] == topic['site_origin'] + '/downloads/artifacts.json',
                f'Topic lacks the artifact resolution route: {page_id}')



def verify_reader_metadata(payload, before):
    edition = json.loads(payload['src/data/site-edition.json'])
    require(edition['revision'] == 'Task06' and edition['date'] == '2026-10-02'
            and edition['reference_version'] == 'V01', 'Fixed Task06 website metadata required')
    replacements = edition['reader_metadata_replacements']
    require(len(replacements) == 2, 'Only two documented Reader introduction substitutions allowed')
    old_records = {r['id']: r for r in before['records']}
    current = json.loads(payload['src/data/case-readers.generated.json'])
    mutable = {'bytes','sha256','edition','editorial_revision','editorial_revised_at','original_url'}
    for record in current:
        prior = old_records[record['id']]
        require({k:v for k,v in prior.items() if k not in mutable} == {k:v for k,v in record.items() if k not in mutable}, 'Archived Reader immutable registry fields changed: '+record['id'])
        require(record['editorial_revised_at'] == edition['date'] and record['edition'] == edition['reader_edition'] and record['editorial_revision'] == edition['label'], 'Reader fixed publication metadata differs from explicit edition')
        details = before['payloads'][record['id']]
        raw = payload['public' + record['local_route']]
        def updated(text):
            for replacement in replacements:
                require(text.count(replacement['before']) == 1, 'Ambiguous Reader metadata substitution')
                text = text.replace(replacement['before'],replacement['after'])
            return text
        if record['media_type'] == 'application/xml':
            doc = ET.fromstring(raw)
            attrs = dict(details['attributes']); attrs['date'] = edition['date']; attrs['editorial-revision'] = edition['revision']
            require(doc.attrib == attrs and all(doc.findtext(k) == details[k] for k in ('title','contents','end')), 'Archived Reader non-editorial XML structure changed')
            sections = doc.findall('section')
            require(len(sections) == len(details['sections']), 'Archived Reader section count changed')
            for section, prior_section in zip(sections, details['sections']):
                text = (section.findtext('text') or '').encode()
                expected = prior_section['text']
                if 'introduction' in prior_section:
                    transformed = updated(prior_section['introduction']).encode()
                    expected = {'bytes':len(transformed),'sha256':digest(transformed)}
                require(section.attrib == prior_section['attributes'] and section.findtext('title') == prior_section['title'] and {'bytes':len(text),'sha256':digest(text)} == expected, 'Reader prose/source/section order changed outside publication metadata: '+record['id'])
        else:
            introduction, rest = raw.decode().split('\n\nCONTENTS · ',1)
            rest = rest.encode()
            require(introduction == updated(details['introduction']) and {'bytes':len(rest),'sha256':digest(rest)} == details['remainder'], 'TXT body/index/EOF changed outside metadata: '+record['id'])


def verify_payload(payload):
    missing = required_paths() - payload.keys()
    require(not missing, 'Required Task 06 files missing: ' + ', '.join(sorted(missing)))
    require(len(CONTENT_ROUTES) == 26 and len(FOCUS_NAMES) == 20, 'Required coverage changed')
    for name in payload:
        path = PurePosixPath(name)
        require(not path.is_absolute() and '..' not in path.parts and '\\' not in name,
                f'Unsafe payload path: {name}')
        require(allowlisted(path) and not excluded(path), f'Payload outside allowlist: {name}')
    require(sum(name.startswith('dist/') and name.endswith('.html') for name in payload) == 30,
            'Exactly thirty built HTML routes required')
    require(sum(name.startswith('dist/') and name.endswith('.md') for name in payload) == 27,
            'Exactly twenty-seven built Markdown routes required')
    verify_assets(payload)
    verify_machine_references(payload)
    for folder in ('public', 'dist'):
        raw = payload[f'{folder}/downloads/{HANDOFF}']
        require(len(raw) == HANDOFF_BYTES and digest(raw) == HANDOFF_SHA,
                f'Original public handoff changed in {folder}')
    readers = json.loads(payload['src/data/case-readers.generated.json'])
    require(len(readers) == 20, 'Reader registry must contain exactly 20 focus formats')
    records = {record['filename']: record for record in readers}
    require(len(records) == 20 and set(records) == FOCUS_NAMES, 'Reader coverage or identity mismatch')
    for case in CASE_IDS:
        stem = f'RADIOLARIA_SITE_FOCUS_{case.upper().replace("-", "_")}_V01'
        for extension in ('xml', 'txt'):
            name = f'{stem}.{extension}'
            raw = payload[f'public/downloads/cases/{name}']
            require(raw == payload[f'dist/downloads/cases/{name}'], f'Public/build Reader mismatch: {name}')
            record = records[name]
            require(record['case_id'] == case and record['bytes'] == len(raw)
                    and record['sha256'] == digest(raw)
                    and record['local_route'] == f'/downloads/cases/{name}',
                    f'Reader registry does not bind actual bytes: {name}')
            require(0 < len(raw) <= 128 * 1024, f'Reader exceeds complete payload budget: {name}')
            require(b'END OF DOCUMENT' in raw, f'Reader end marker missing: {name}')
            if extension == 'xml':
                require(b'<!DOCTYPE' not in raw.upper() and b'<!ENTITY' not in raw.upper(),
                        f'XML declarations are not allowed: {name}')
                document = ET.fromstring(raw)
                require(document.tag == 'site-focus-reader' and document.get('id') == case
                        and document.get('editorial-revision') == 'Task06'
                        and document.get('date') == record.get('editorial_revised_at'),
                        f'Incorrect focus XML identity: {name}')
                require(len(document.findall('section')) == int(document.get('section-count', '0')),
                        f'Incorrect XML section count: {name}')
        sections = document.findall('section')
        txt = payload[f'public/downloads/cases/{stem}.txt'].decode('utf-8')
        require(len({section.get('id') for section in sections}) == len(sections),
                f'Duplicate XML section IDs: {case}')
        for index, section in enumerate(sections):
            text = section.findtext('text')
            next_id = sections[index + 1].get('id') if index + 1 < len(sections) else 'END'
            require(text and text.strip() in txt and section.get('next') == next_id
                    and int(section.get('number', '0')) == index + 1,
                    f'XML/TXT content or continuation mismatch: {case}')
        require(txt.rstrip().endswith(document.findtext('end') or '\0'),
                f'XML/TXT end marker mismatch: {case}')
    # Sanctioned Task06 publication metadata changes payloads. The current identities must
    # match the exact before/after map, while frozen originals stay unchanged.
    preservation = json.loads(payload['review/task06-production-preservation.json'])
    require(preservation['result'] == 'PASS' and not preservation['failures'],
            'Task06 evidence preservation is not passing')
    changes = {record['id']: record for record in preservation['reader_payloads']}
    require(len(changes) == 20, 'Complete twenty-format editorial payload map required')
    for record in readers:
        change = changes.get(record['id'], {})
        require(change.get('after') == {'bytes': record['bytes'], 'sha256': record['sha256'],
                                      'sections': record['section_count']},
                'Stale Task06 Reader preservation map: ' + record['id'])
        require(record.get('editorial_revision') == json.loads(payload['src/data/site-edition.json'])['label'],
                'Reader is missing its explicit editorial revision')
    frozen = json.loads(payload['review/task06-input-state.json'])['backup']['files']
    for row in preservation['immutable_files']:
        require(row['unchanged'] and row['before'] == row['after'] == frozen.get(row['path']),
                'Changed accepted immutable file or disconnected preservation basis')
        if row['path'] in payload:
            raw = payload[row['path']]
            require({'bytes': len(raw), 'sha256': digest(raw)} == row['before'],
                    'Stale immutable preservation record: ' + row['path'])
    before = json.loads(payload['review/task06-reader-before.json'])
    require(before['source_fingerprint'] == json.loads(payload['review/task06-input-state.json'])['source_fingerprint']
            and before['kind'] == 'ACTUAL_ACCEPTED_TASK04_COMPACT_READER_BASELINE', 'Task06 before must be the actual accepted Task04 snapshot')
    require({'bytes':len(payload['review/task06-reader-before.json']),'sha256':digest(payload['review/task06-reader-before.json'])} == preservation['compact_baseline'], 'Compact before identity disconnected from preservation report')
    verify_reader_metadata(payload,before)
    require(preservation['before']['comparison'] == 'RUN' and preservation['before']['status'] == 'AVAILABLE', 'Task06 exact before comparison required')
    require(all(row['allowed_delta'] == 'Task06 fixed publication metadata only' and all(s['metadata_only_or_exact'] for s in row['sections']) for row in preservation['reader_payloads']), 'Reader body or section change outside publication metadata')
    initial = json.loads(payload['review/task06-input-state.json'])
    for name, meta in initial['input_files'].items():
        raw = payload['review/task06-inputs/' + name]
        require({'bytes':len(raw),'sha256':digest(raw)} == meta, 'Task06 private instruction provenance mismatch')
    production = json.loads(payload['review/task06-production-payload-manifest.json'])
    require(production['mode'] == 'production' and production['origin'] == 'https://radiolaria.dev' and production['output_dir'] == 'dist', 'Archive must contain the validated production output')
    require(set(production['files']) == {n[5:] for n in payload if n.startswith('dist/')}, 'Production payload manifest must cover every exact public file')
    for name, expected in production['files'].items():
        raw = payload['dist/' + name]
        require({'bytes':len(raw),'sha256':digest(raw)} == expected, 'Archived production payload differs from validated bytes: ' + name)
    for mode in ('preview','production'):
        for kind in ('build-validation','reader-validation','offline-search','preservation'):
            result = json.loads(payload[f'review/task06-{mode}-{kind}.json'])
            require(result['result'] == 'PASS' and result.get('site_mode',result.get('mode')) == mode, 'Task06 mode check is not passing or names the wrong mode: ' + mode + '/' + kind)
    require(payload['dist/robots.txt'] == b'User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: /\n\nSitemap: https://radiolaria.dev/sitemap.xml\n', 'Production robots skeleton differs from explicit public policy')
    global_headers = payload['dist/_headers'].decode().split('\n/*\n',1)[1].split('\n\n',1)[0]
    require('X-Robots-Tag:' not in global_headers, 'Production inherited a global indexing prohibition')
    summary = json.loads(payload['review/task06-validation-summary.json'])
    for name in ('TASK06_DEPLOYMENT_RECEIPT.json','TASK06_LIVE_VERIFICATION.json'):
        require(isinstance(json.loads(payload['review/' + name]), dict), 'Private release receipt must be JSON: ' + name)
    fingerprint = json.loads(payload['review/task06-source-fingerprint.json'])
    fingerprint_files = fingerprint['files']
    for name, expected_hash in fingerprint_files.items():
        require(name in payload and digest(payload[name]) == expected_hash,
                'Source fingerprint is stale or names an excluded file: ' + name)
    encoded_mapping = json.dumps(dict(sorted(fingerprint_files.items())), separators=(',', ':'), ensure_ascii=False).encode()
    require(digest(encoded_mapping) == fingerprint['fingerprint'], 'Source fingerprint mapping checksum mismatch')
    # Public output is checked again from the closed archive, including compressed search fragments.
    private_markers = [b'RADIOLARIA_SITE_CODEX_TASK_', b'RADIOLARIA_SITE_WALKER_TASK06', b'approved-layout.png',
                       b'/Users/admin/', b'/private/tmp/radiolaria-task', b'PRIVATE_MISTRAL_DIALOGUE']
    for name, raw in payload.items():
        if not name.startswith(('public/', 'dist/')):
            continue
        if name.endswith('.pf_fragment') and raw[:2] == b'\x1f\x8b':
            raw = gzip.decompress(raw)
        if PurePosixPath(name).suffix in {'.html', '.md', '.txt', '.json', '.xml', '.js', '.pf_fragment'}:
            require(not any(marker in raw for marker in private_markers), 'Private input leaked into public output: ' + name)
            require(not re.search(rb'https?://(?:localhost|127\.0\.0\.1|\[::1\])(?=[:/\s\"\'<]|$)', raw, re.I), 'Workstation website URL leaked into production: ' + name)


def readback(destination, payload=None):
    with tarfile.open(destination, 'r:gz') as archive:
        members = archive.getmembers()
        expected = {f'{ARCHIVE_ROOT}/{name}' for name in payload} if payload is not None else None
        names = [member.name for member in members]
        require(len(names) == len(set(names)) and (expected is None or set(names) == expected),
                'Archive members do not match the snapshot exactly')
        archived = {}
        for member in members:
            path = PurePosixPath(member.name)
            require(member.isfile() and not path.is_absolute() and '..' not in path.parts
                    and '\\' not in member.name and path.parts[0] == ARCHIVE_ROOT
                    and '/'.join(path.parts) == member.name,
                    f'Unsafe archive path/type: {member.name}')
            name = path.relative_to(ARCHIVE_ROOT).as_posix()
            content = archive.extractfile(member).read()
            if payload is not None:
                require(content == payload[name], f'Archive byte mismatch: {name}')
            archived[name] = content
        expected_list = ''.join(name + '\n' for name in sorted(archived)).encode('utf-8')
        require(archived['FILE_LIST.txt'] == expected_list, 'Root FILE_LIST does not cover every member')
        require(archived['review/TASK06_FILE_LIST.txt'] == expected_list,
                'Task 06 review inventory differs from root FILE_LIST')
        checksums = {}
        for line in archived['SHA256SUMS.txt'].decode('utf-8').splitlines():
            require(bool(re.fullmatch(r'[0-9a-f]{64}  .+', line)), 'Malformed SHA256SUMS line')
            sha, name = line.split('  ', 1)
            require(name not in checksums, f'Duplicate checksum entry: {name}')
            checksums[name] = sha
        require(set(checksums) == set(archived) - {'SHA256SUMS.txt'},
                'SHA256SUMS must cover all ordinary files except itself')
        for name, sha in checksums.items():
            require(digest(archived[name]) == sha, f'Archived checksum mismatch: {name}')
        verify_payload(archived)
        return archived


def package(requested):
    requested = Path(requested).expanduser().absolute()
    require(requested.name == ARCHIVE_NAME, f'The archive must be named {ARCHIVE_NAME}')
    require(requested.parent.is_dir(), 'Create a fresh destination directory before packaging.')
    destination = requested.parent.resolve() / requested.name
    checksum = destination.with_name(destination.name + '.sha256')
    require(not destination.is_relative_to(ROOT) or destination.parent == ROOT / 'deliverables/task06', 'Only canonical deliverables/task06 is an allowed in-project destination.')
    require(not os.path.lexists(destination) and not os.path.lexists(checksum),
            'Refusing to overwrite the archive or sidecar; choose a new return directory.')
    require(not any(destination.parent.iterdir()),
            'The return directory must be empty; use a fresh directory for every package version.')

    paths = selected_files()
    payload = {name: path.read_bytes() for name, path in sorted(paths.items())}
    all_names = set(payload) | GENERATED_INVENTORIES
    inventory = ''.join(name + '\n' for name in sorted(all_names)).encode('utf-8')
    payload['FILE_LIST.txt'] = inventory
    payload['review/TASK06_FILE_LIST.txt'] = inventory
    payload['SHA256SUMS.txt'] = ''.join(
        f'{digest(data)}  {name}\n' for name, data in sorted(payload.items())
    ).encode('utf-8')
    verify_payload(payload)
    # Inventory is archive-only. Historic project inventories are never rewritten.

    made_archive = made_checksum = False
    try:
        # Reserve both names exclusively; cleanup only files created by this call.
        with checksum.open('x', encoding='utf-8') as sidecar:
            made_checksum = True
            with destination.open('xb') as output:
                made_archive = True
                with gzip.GzipFile(filename='', mode='wb', fileobj=output, mtime=0) as compressed:
                    with tarfile.open(fileobj=compressed, mode='w') as archive:
                        for name, data in sorted(payload.items()):
                            info = tarfile.TarInfo(f'{ARCHIVE_ROOT}/{name}')
                            info.size = len(data)
                            info.mode = (paths[name].stat().st_mode & 0o777) if name in paths else 0o644
                            info.uid = info.gid = info.mtime = 0
                            info.uname = info.gname = ''
                            archive.addfile(info, io.BytesIO(data))
            readback(destination, payload)
            sha = file_digest(destination)
            sidecar.write(f'{sha}  {destination.name}\n')
        require(checksum.read_text(encoding='utf-8') == f'{file_digest(destination)}  {destination.name}\n',
                'Closed archive/sidecar readback mismatch')
    except BaseException:
        if made_archive:
            destination.unlink(missing_ok=True)
        if made_checksum:
            checksum.unlink(missing_ok=True)
        raise
    return {
        'result': 'PASS', 'task': 'TASK06', 'archive': str(destination),
        'checksum': str(checksum), 'bytes': destination.stat().st_size,
        'sha256': sha, 'files': len(payload), 'manifest_entries': len(payload) - 1,
        'content_entries': len(CONTENT_ROUTES), 'html_routes': 30, 'markdown_routes': 27,
        'focus_formats': len(FOCUS_NAMES), 'derivative_assets': len(ASSET_PATHS),
        'verified': 'Safe regular members; explicit allowlist; every snapshot byte and SHA; '
                    'complete FILE_LIST; required Task06 source/build/readers/assets/review/launcher; '
                    'public/dist handoff identity; 14 Reader refs and topic unions; '
                    'Reader byte identities and XML/TXT parity; WebP size/hash/dimensions; archive sidecar.',
        'status_scope': 'Packaging verification only; source review reports retain their actual PASS/NOT_RUN status.',
    }


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(f'Usage: python3 scripts/package-return.py /new/empty/directory/{ARCHIVE_NAME}')
    print(json.dumps(package(sys.argv[1]), indent=2))
