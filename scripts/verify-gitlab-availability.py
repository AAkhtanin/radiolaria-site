#!/usr/bin/env python3
"""Check the bounded website update against the actual published V01 inputs."""
from pathlib import Path
import csv
import datetime
import hashlib
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'deliverables/gitlab-availability-20261109'
BEFORE = OUT / 'before'
PUBLISHED_MANIFEST = ROOT / 'deliverables/licensing-governance-v01/build-manifest.json'
PROJECT = 'https://gitlab.com/radiolaria/radiolaria-os'
OLD = 'https://github.com/AAkhtanin/hedgehog-os'
RELEASE = PROJECT + '/-/releases/radiolaria-os-reference-g6b6f-v01'
NOTICE = 'Our GitHub repository is temporarily unavailable following a suspected automated anti-spam flag. We’ve contacted GitHub Support and are awaiting their response. In the meantime, Radiolaria OS source code and the original release documents are available on GitLab.'

def identity(raw):
    return {'bytes': len(raw), 'sha256': hashlib.sha256(raw).hexdigest()}

def main():
    failures, immutable, readers = [], [], []
    def check(ok, detail):
        if not ok: failures.append(detail)
    manifest_raw = PUBLISHED_MANIFEST.read_bytes()
    check(identity(manifest_raw)['sha256'] == '66f713551a0b7033f963c666f85bb5375e1c68724f1f0024005e38a886ba7218', 'Exact manifest named by the published V01 version')
    manifest = json.loads(manifest_raw)
    allowed = {'src/components/Header.astro', 'src/components/Footer.astro', 'src/components/PageTools.astro',
               'src/data/navigation.ts', 'src/data/artifacts.json', 'src/lib/content.ts', 'src/styles/global.css',
               'src/content/pages/home.md', 'src/content/pages/about.md', 'src/content/pages/ai-start.md',
               'src/content/pages/downloads.md', 'scripts/verify-build.mjs'}
    for name, expected in manifest['source_files'].items():
        check(identity((BEFORE / name).read_bytes()) == expected, 'Captured published input: ' + name)
        if name in allowed: continue
        actual = identity((ROOT / name).read_bytes())
        check(actual == expected, 'Unrelated source/public/config preserved: ' + name)
        immutable.append({'path': name, 'before': expected, 'after': actual, 'unchanged': actual == expected})
    for name, expected in manifest['files'].items():
        if name.startswith(('downloads/cases/', 'assets/')) or name in {'robots.txt', '_headers', 'downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt'}:
            actual = identity((ROOT / 'dist' / name).read_bytes())
            check(actual == expected, 'Frozen Reader/asset/handoff/policy: ' + name)
            if name.startswith('downloads/cases/'):
                readers.append({'id': name, 'before': expected, 'after': actual, 'changed': actual != expected})
    mapping = json.loads((ROOT / 'src/data/repository-links.json').read_text())
    check(mapping['project'] == PROJECT and mapping['release'] == RELEASE, 'Exact canonical project and release')
    for old, new in mapping['source_routes'].items():
        expected = PROJECT if old == OLD else RELEASE if old == OLD + '/releases/tag/radiolaria-os-reference-g6b6f-v01' else PROJECT + '/-/' + old.removeprefix(OLD + '/')
        check(old.startswith(OLD) and new == expected, 'Explicit source route preserves its ref/path: ' + old)
    rows = {r['label']: r for r in csv.DictReader((OUT / 'website_and_downstream_links.tsv').open(), delimiter='\t')}
    old_artifacts = json.loads((BEFORE / 'src/data/artifacts.json').read_text())
    artifacts = json.loads((ROOT / 'src/data/artifacts.json').read_text())
    check(len(artifacts) == len(old_artifacts) == 9, 'Existing artifact identities retained')
    for previous, item in zip(old_artifacts, artifacts):
        check({k:v for k,v in item.items() if k != 'download_url'} == previous, 'Original URL/hash/size/provenance retained: ' + item['filename'])
        if item['id'].startswith('release-'):
            row = rows[item['filename']]
            check(item.get('download_url') == row['url'] and item['bytes'] == int(row['bytes']) and item['sha256'] == row['sha256'], 'Direct download matches authoritative migration TSV: ' + item['filename'])
    home = (ROOT / 'src/content/pages/home.md').read_text()
    section = re.compile(r'^## GitHub access temporarily unavailable\n.*?(?=^<h2 id="human-attention)', re.M | re.S)
    matches = section.findall(home)
    check(len(matches) == 1 and NOTICE in matches[0], 'One exact, removable Home notice')
    normalized = section.sub('', home).replace("updated_at: '2026-11-09'", "updated_at: '2026-10-02'")
    check(normalized == (BEFORE / 'src/content/pages/home.md').read_text(), 'Home preserved outside notice and edit date')
    about = (ROOT / 'src/content/pages/about.md').read_text()
    old_about = (BEFORE / 'src/content/pages/about.md').read_text()
    check(about.split('## Commercial licensing', 1)[1] == old_about.split('## Commercial licensing', 1)[1], 'Licensing and contact content unchanged')
    css = (ROOT / 'src/styles/global.css').read_text()
    css = re.sub(r'^  \.home(?:-section\.home)?-github-access-temporarily-unavailable[^\n]*\n', '', css, flags=re.M)
    check(css == (BEFORE / 'src/styles/global.css').read_text(), 'CSS additions affect only the notice')
    report = {'task': 'GitLab availability', 'mode': 'production', 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
              'result': 'FAIL' if failures else 'PASS', 'before': {'kind':'Actual published Licensing and Governance V01', 'comparison':'RUN'},
              'completion_status':'STATIC_SCOPE_ONLY', 'immutable_files':immutable, 'reader_payloads':readers, 'failures':failures}
    (OUT / 'preservation.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report))
    return bool(failures)

if __name__ == '__main__':
    sys.exit(main())
