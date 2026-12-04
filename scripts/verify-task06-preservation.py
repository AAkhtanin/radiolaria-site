#!/usr/bin/env python3
"""Task06: actual accepted Task04 baseline; only publication metadata changes in Readers.

A compact, byte-bound section/registry record makes the comparison portable without
shipping either complete prechange tree or the unrelated Task03 baseline build.
"""
from pathlib import Path
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]

def digest(b):
    return hashlib.sha256(b).hexdigest()

def identity(b):
    return {'bytes': len(b), 'sha256': digest(b)}

def load(name):
    return json.loads((ROOT / name).read_text())

def policy():
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {getSitePolicy} from './src/lib/origin.mjs'; console.log(JSON.stringify(getSitePolicy()));"], cwd=ROOT, text=True))

def immutable(name):
    return (name == 'package-lock.json'
            or name.startswith('src/content/') and name not in {'src/content/pages/vision.md', 'src/content/pages/ai-start.md'}
            or name.startswith('src/data/') and name != 'src/data/case-readers.generated.json'
            or name.startswith('public/assets/')
            or name == 'public/downloads/RADIOLARIA_PUBLIC_WORK_HANDOFF_EN_V01_20261001.txt'
            or bool(re.match(r'review/(?:task0[234]-|TASK_0[234]_REPORT|TASK0[234]_FILE_LIST)', name)))

def licensing_governance_changes(check):
    """Bound the two additions before passing exact preimages down the chain."""
    base = ROOT / 'deliverables/licensing-governance-v01/before'
    if not (base / 'file-identities.json').is_file():
        return {}, []
    frozen = json.loads((base / 'file-identities.json').read_text())
    allowed = {'src/content/pages/about.md', 'src/content/pages/research.md', 'src/components/Footer.astro', 'src/lib/content.ts'}
    overrides, rows = {}, []
    for name in sorted(allowed):
        saved, current = base / name, ROOT / name
        if not check(saved.is_file() and current.is_file() and not saved.is_symlink() and not current.is_symlink(),
                     'Licensing/governance comparison uses regular captured/current source files', name):
            continue
        before_raw, after_raw = saved.read_bytes(), current.read_bytes()
        authentic = check(identity(before_raw) == frozen.get(name), 'Licensing/governance before matches its captured identity', name)
        before_text, after_text = before_raw.decode(), after_raw.decode()
        if name.startswith('src/content/'):
            source_line = re.compile(r'^sources: \[([^\n]*)\]$', re.M)
            old_sources, new_sources = source_line.findall(before_text), source_line.findall(after_text)
            valid_sources = len(old_sources) == len(new_sources) == 1
            additions = ['lg-v01-commercial', 'lg-v01-stewardship', 'lg-v01-gnu-faq'] if name.endswith('about.md') else ['lg-v01-accord']
            if valid_sources:
                parse = lambda value: [part.strip().strip('\"\'') for part in value.split(',') if part.strip()]
                valid_sources = parse(new_sources[0]) == parse(old_sources[0]) + additions
            check(valid_sources, 'Only the reviewed source IDs are appended, retaining every prior source binding', name)
            valid_date = check(before_text.count("updated_at: '2026-10-02'") == 1 and after_text.count("updated_at: '2026-10-03'") == 1,
                               'Only the two edited pages receive the actual editorial date', name)
            normalized = after_text.replace("updated_at: '2026-10-03'", "updated_at: '2026-10-02'", 1)
            if old_sources:
                normalized = source_line.sub(lambda _: f'sources: [{old_sources[0]}]', normalized)
            if name.endswith('about.md'):
                section = re.compile(r'^## Commercial licensing\n.*?(?=^## Contact\n)', re.M | re.S)
                normalized, count = section.subn('', normalized)
            else:
                section = re.compile(r'\n<h2 id="governance-context">From governance commitments to executable controls</h2>\n.*\Z', re.S)
                normalized, count = section.subn('', normalized)
                normalized = normalized.rstrip() + '\n'
            passed = check(authentic and valid_sources and valid_date and count == 1 and normalized == before_text,
                           'Only the new bounded section, appended sources and editorial date change; all prior page prose stays exact', name)
        elif name.endswith('Footer.astro'):
            normalized = after_text
            valid_links = True
            for link in ['<a href="/about/#commercial-licensing">Commercial licensing</a>', '<a href="/research/#governance-context">Governance context</a>']:
                valid_links = check(normalized.count(link) == 1, 'Exactly one new ordinary footer link', link) and valid_links
                normalized = normalized.replace(link, '', 1)
            passed = check(authentic and valid_links and normalized == before_text, 'Footer adds only the two requested links; every prior footer byte remains unchanged')
        else:
            old_import = "import cardContextSources from '../data/demo-card-sources.json';"
            new_import = old_import + "\nimport licensingGovernanceSources from '../data/licensing-governance-sources.json';"
            expected = before_text.replace(old_import, new_import, 1).replace('[...rawSources, ...cardContextSources]', '[...rawSources, ...cardContextSources, ...licensingGovernanceSources]', 1)
            expected = expected.replace("version: 'radiolaria-site-source-map-v2', site_origin: origin, updated_at: '2026-10-02'", "version: 'radiolaria-site-source-map-v2', site_origin: origin, updated_at: '2026-10-03'", 1)
            passed = check(authentic and before_text.count(old_import) == 1 and after_text == expected,
                           'Shared content changes only by importing/appending the reviewed source registry and dating that source-map revision')
        overrides[name] = before_raw
        rows.append({'path': name, 'before': identity(before_raw), 'after': identity(after_raw), 'bounded_comparison': passed})
    protected = [name for name in frozen if name.startswith('src/') and name not in allowed
                 or name.startswith('public/') or name.startswith('dist/downloads/') and name.endswith(('.xml', '.txt'))
                 or name in {'dist/robots.txt', 'dist/_headers', 'scripts/generate-readers.mjs'} or '/' not in name]
    for name in protected:
        current = ROOT / name
        passed = check(current.is_file() and not current.is_symlink() and identity(current.read_bytes()) == frozen[name],
                       'Licensing/governance retains V04 cards/density, all other content/registries/Readers, originals, generator, policy and config bytes', name)
        rows.append({'path': name, 'before': frozen[name], 'unchanged': passed})
    return overrides, rows

def demo_v04_changes(check, accepted_overrides=None):
    """Validate only the final card edits, then retain the earlier proof chain."""
    base = ROOT / 'deliverables/demo-cards-final-v04/before'
    if not (base / 'file-identities.json').is_file():
        return {}, []
    frozen = json.loads((base / 'file-identities.json').read_text())
    overrides, rows = {}, []
    replacements = {
        'workspace': {'body': "From a user's photo-and-video request, the Radiolaria kernel assembled available capabilities into a temporary computing environment. When the audio process was deliberately stopped, photo results survived and only affected media work was recomputed. Approved output remained after teardown; a cryptographically anchored evidence package could still be checked offline."},
        'football': {
            'lead': 'An outside AI wrote the domain. The kernel ran it.',
            'body': 'An external AI received a general HOW kit and a football-pitch booking WHAT, without the target implementation. Its code actually ran the workflow: revised requests, offers, consent checks and mock bookings. After recorded corrections, it passed a 16-case independent examination and was separately admitted as a new domain on the existing kernel.'},
        'testflix': {'body': 'Model roles interpret preferences and provider terms; user, bank, provider and device keep separate decisions. Paid periods, playback sessions and device grants have separate lifetimes. Changed renewal terms require fresh consent. A saved payment does not buy another period, and an expired grant cannot be stretched to keep playback alive.'},
    }
    allowed = {'src/content/pages/home.md', 'src/styles/global.css', 'src/data/demo-cards.json'}
    for name in sorted(allowed):
        saved, current = base / name, ROOT / name
        safe = saved.is_file() and current.is_file() and not saved.is_symlink() and not current.is_symlink()
        if not check(safe, 'Demo V04 uses regular captured before/current files', name):
            continue
        before_raw, after_raw = saved.read_bytes(), current.read_bytes()
        authentic = check(identity(before_raw) == frozen.get(name), 'Demo V04 before matches its captured identity', name)
        before_text, after_text = before_raw.decode(), after_raw.decode()
        if name.endswith('home.md'):
            old = 'Follow the task, the work that ran and the evidence it left.'
            new = ('**Different tasks. One kernel. One constitution.**\n\n'
                   'Each demonstration uses the Radiolaria kernel under one shared constitution for work, evidence, time and authority. Domain tasks and adapters change; these common rules remain. The examples show recurring problem patterns that can be adapted to similar tasks in other domains.')
            passed = check(authentic and before_text.count(old) == 1 and after_text == before_text.replace(old, new, 1),
                           'Demo V04 changes only the exact demo introduction; Home hero, bridge, headings, links, metadata and all other bytes stay accepted')
        elif name.endswith('demo-cards.json'):
            expected = before_text
            previous = json.loads(before_text)
            for card in previous:
                for field, value in replacements.get(card['id'], {}).items():
                    old, new = json.dumps(card[field], ensure_ascii=False), json.dumps(value, ensure_ascii=False)
                    check(expected.count(old) == 1, 'Each V04 card-field replacement is unique', {'id': card['id'], 'field': field})
                    expected = expected.replace(old, new, 1)
            passed = check(authentic and len(previous) == 9 and after_text == expected,
                           'Demo V04 changes exactly three bodies and Football lead; all six other cards and every remaining field/format byte stay exact')
        else:
            rule = re.compile(r'^[ \t]*([^{}\n]+)\{([^{}]*)\}[ \t]*\n?', re.M)
            selectors = {'.home-demo-grid .demo-card', '.home-demo-grid .demo-card .demo-card-body', '.home-explore-the-demonstrations .home-section-content > p + p'}
            def scoped_css(text, validate=False):
                def omit(match):
                    selector = match.group(1).strip()
                    if selector not in selectors:
                        return match.group(0)
                    if validate:
                        declarations = dict(part.strip().split(':', 1) for part in match.group(2).split(';') if part.strip())
                        declarations = {key.strip(): value.strip() for key, value in declarations.items()}
                        if selector == '.home-demo-grid .demo-card':
                            check(declarations == {'gap': '10px'}, 'V04 Home card container changes only its 10px internal gap')
                        elif selector == '.home-explore-the-demonstrations .home-section-content > p + p':
                            check(declarations == {'margin-top': '10px'}, 'V04 demo introduction changes only its 10px paragraph spacing')
                        else:
                            check(set(declarations) <= {'font-size', 'line-height'} and declarations.get('line-height', '1.5') == '1.5'
                                  and ('font-size' not in declarations or bool(re.fullmatch(r'calc\(\s*16rem\s*/\s*(?:18|17)\s*\)', declarations['font-size']))),
                                  'V04 Home body changes only its rem-based 16px size and 1.5 line height', declarations)
                    return ''
                return rule.sub(omit, text)
            found = [match.group(1).strip() for match in rule.finditer(after_text) if match.group(1).strip() in selectors]
            check(sorted(found) == sorted(['.home-demo-grid .demo-card', '.home-demo-grid .demo-card .demo-card-body', '.home-demo-grid .demo-card .demo-card-body', '.home-explore-the-demonstrations .home-section-content > p + p']),
                  'V04 CSS has only the four specified desktop/mobile body, card-gap and introduction-spacing rules')
            passed = check(authentic and scoped_css(before_text) == scoped_css(after_text, True),
                           'Demo V04 CSS changes only named Home card density rules; catalogue typography, global rules and all other CSS bytes stay exact')
        overrides[name] = before_raw
        rows.append({'path': name, 'before': identity(before_raw), 'after': identity(after_raw), 'bounded_comparison': passed})
    protected = [name for name in frozen if name.startswith('src/') and name not in allowed
                 or name.startswith('public/') or name.startswith('dist/downloads/') and name.endswith(('.xml', '.txt'))
                 or name == 'scripts/generate-readers.mjs' or '/' not in name]
    for name in protected:
        current = ROOT / name
        passed = check(current.is_file() and not current.is_symlink() and identity((accepted_overrides or {}).get(name, current.read_bytes())) == frozen[name],
                       'Demo V04 retains all other source, cases, registries, Readers, assets, originals, generator and config bytes', name)
        rows.append({'path': name, 'before': frozen[name], 'unchanged': passed})
    return overrides, rows

def demo_v03_changes(check, accepted_overrides=None):
    """Chain the bounded cards delta onto the already accepted Home V02 source.

    Never substitute a new baseline for the older Task06 comparison: the exact
    saved Home/CSS are passed back through that comparison after this one.
    """
    base = ROOT / 'deliverables/demo-cards-v03/before'
    if not (base / 'file-identities.json').is_file():
        return {}, []
    frozen = json.loads((base / 'file-identities.json').read_text())
    overrides, rows = {}, []
    for name in ('src/content/pages/home.md', 'src/styles/global.css'):
        saved, current = base / name, ROOT / name
        safe = saved.is_file() and current.is_file() and not saved.is_symlink() and not current.is_symlink()
        if not check(safe, 'Demo V03 uses regular exact before/current files', name):
            continue
        before_raw, after_raw = saved.read_bytes(), current.read_bytes()
        authentic = check(identity(before_raw) == frozen.get(name), 'Demo V03 before matches its captured file identity', name)
        before_text = before_raw.decode()
        after_text = (accepted_overrides or {}).get(name, after_raw).decode()
        if name.endswith('home.md'):
            region = re.compile(r'^## Explore the demonstrations\n.*?(?=^\[View all demonstrations →\]\(/demonstrations/\))', re.M | re.S)
            before_regions, after_regions = region.findall(before_text), region.findall(after_text)
            expected_region = ('## Explore the demonstrations\n\n'
                               'Follow the task, the work that ran and the evidence it left.\n\n'
                               '<!-- home-demo-cards -->\n\n')
            exact_region = check(len(before_regions) == len(after_regions) == 1 and after_regions[0] == expected_region,
                                 'Home V03 changes only the exact retained heading, supplied subtitle and shared-card marker')
            source_line = re.compile(r'^sources: \[([^\n]*)\]$', re.M)
            old_sources, new_sources = source_line.findall(before_text), source_line.findall(after_text)
            valid_sources = len(old_sources) == len(new_sources) == 1
            if valid_sources:
                parse = lambda value: [part.strip().strip('\"\'') for part in value.split(',') if part.strip()]
                prior, actual = parse(old_sources[0]), parse(new_sources[0])
                known = {row['id'] for row in load('src/data/site-sources.generated.json')}
                valid_sources = len(actual) == len(set(actual)) and [item for item in actual if item in prior] == prior and all(item in known for item in actual)
            check(valid_sources, 'Demo V03 Home retains ordered source IDs and may only add existing registered sources')
            mask = lambda text: source_line.sub('sources: [BOUND_SOURCE_IDS]', region.sub('<!-- bounded Demo V03 region -->\n', text))
            passed = check(authentic and exact_region and valid_sources and mask(before_text) == mask(after_text),
                           'Demo V03 preserves the exact accepted hero, bridge and all Home bytes outside its demo region/source bindings')
        else:
            rule = re.compile(r'^[ \t]*([^{}\n]+)\{[^{}]*\}[ \t]*\n?', re.M)
            def scoped_css(text):
                def omit(match):
                    selectors = [selector.strip() for selector in match.group(1).split(',')]
                    allowed = all(re.match(r'^\.demo-card(?=$|[\s.:>#\[])', selector)
                                  or selector in {'.home-demo-grid', '.catalogue-page .case-grid'}
                                  for selector in selectors)
                    return '' if allowed else match.group(0)
                return rule.sub(omit, text)
            passed = check(authentic and scoped_css(before_text) == scoped_css(after_text),
                           'Demo V03 CSS changes only demo grids/cards; every hero, bridge, global type and unrelated rule byte remains exact')
        overrides[name] = before_raw
        rows.append({'path': name, 'before': identity(before_raw), 'after': identity(after_raw), 'bounded_comparison': passed})
    # Editorial web overlays cannot rewrite historical source prose or Reader bytes.
    protected = [name for name in frozen if name.startswith('src/content/') and name != 'src/content/pages/home.md'
                 or name.startswith('public/') or name.startswith('dist/downloads/') and name.endswith(('.xml', '.txt'))
                 or name.startswith('src/data/') or name == 'scripts/generate-readers.mjs']
    for name in protected:
        current = ROOT / name
        passed = check(current.is_file() and not current.is_symlink() and identity((accepted_overrides or {}).get(name, current.read_bytes())) == frozen[name],
                       'Demo V03 retains original case prose, factual registries, public files and every historical Reader byte', name)
        rows.append({'path': name, 'before': frozen[name], 'unchanged': passed})
    return overrides, rows

def home_final_changes(initial, check, accepted_overrides=None):
    """Permit only the owner-requested Home strip, exact hero intro and scoped CSS.

    The backed-up current Home/CSS must themselves match the accepted baseline.
    Nothing else is removed from the Task06 immutable comparison.
    """
    base = ROOT / 'deliverables/home-final/before'
    home_name = 'src/content/pages/home.md'
    before_path = base / home_name
    if not before_path.is_file():
        return []
    rows = []
    for name in (home_name, 'src/styles/global.css'):
        saved, current = base / name, ROOT / name
        safe = saved.is_file() and not saved.is_symlink() and current.is_file() and not current.is_symlink()
        if not check(safe, 'Home V02 comparison uses regular before/current source files', name):
            continue
        before_raw, after_raw = saved.read_bytes(), current.read_bytes()
        authentic = check(identity(before_raw) == initial['backup']['files'][name], 'Home V02 before is exact accepted source, not a replacement baseline', name)
        before_text = before_raw.decode()
        after_text = (accepted_overrides or {}).get(name, after_raw).decode()
        passed = False
        if name == home_name:
            expected_intro = ('Radiolaria OS is a computing architecture with a working execution kernel and runtime. '
                              'It assembles AI models, programs, solvers, services and devices around a continuing human task, connecting computation, memory, time and each owner’s authority.\n\n'
                              'The published reference v0.1 includes source code, contracts and recorded demonstrations—a foundation for building domain-specific systems.')
            def intro_value_and_mask(text):
                start = re.search(r'^short_answer: ', text, re.M)
                if not start:
                    return None, None
                following = re.search(r'^[A-Za-z_][A-Za-z0-9_-]*:', text[start.end():], re.M)
                if not following:
                    return None, None
                end = start.end() + following.start()
                raw = text[start.end():end].rstrip('\n')
                if raw.startswith('"'):
                    value = json.loads(raw)
                elif raw.splitlines()[0] in ('|', '|-'):
                    lines = raw.splitlines()[1:]
                    if not all(not line.strip() or line.startswith('  ') for line in lines):
                        return None, None
                    value = '\n'.join(line[2:] if line.strip() else '' for line in lines).strip()
                else:
                    return None, None
                return value, text[:start.start()] + 'short_answer: BOUNDED_OWNER_INTRO\n' + text[end:]
            _, before_text_masked = intro_value_and_mask(before_text)
            actual_intro, after_text_masked = intro_value_and_mask(after_text)
            valid_intro = check(actual_intro == expected_intro and before_text_masked is not None,
                                'Home hero permits only the exact two owner-supplied paragraphs; title and other metadata remain protected')
            source_line = re.compile(r'^sources: \[([^\n]*)\]$', re.M)
            before_sources, after_sources = source_line.findall(before_text), source_line.findall(after_text)
            valid_sources = len(before_sources) == len(after_sources) == 1
            if valid_sources:
                parse = lambda value: [part.strip().strip('\"\'') for part in value.split(',') if part.strip()]
                prior, actual = parse(before_sources[0]), parse(after_sources[0])
                registered = {row['id'] for row in load('src/data/site-sources.generated.json')}
                approved_additions = {'chapter-time-memory', 'authoring-how', 'architecture-lock', 'airline-showcase', 'chapter-verification', 't2-atlas-readme', 'chapter-compute', 'chapter-experience', 't2-reuse-checked', 't2-experience-ledger'}
                valid_sources = (len(actual) == len(set(actual)) and [item for item in actual if item in prior] == prior
                                 and set(actual) - set(prior) == approved_additions and all(item in registered for item in actual))
            check(valid_sources, 'Home V02 keeps every previous source binding and adds exactly the ten reviewed existing source IDs')
            strip = re.compile(r'<h2 id="human-attention-should-not-be-the-glue-between-applications">[^\n]+</h2>\s*\n\s*<div class="home-bridge" data-home-bridge>.*?</div>', re.S)
            before_mask, before_count = strip.subn('<!-- bounded Home V02 strip -->', before_text_masked or before_text)
            after_mask, after_count = strip.subn('<!-- bounded Home V02 strip -->', after_text_masked or after_text)
            passed = check(authentic and valid_intro and valid_sources and before_count == after_count == 1
                           and source_line.sub('sources: [BOUND_SOURCE_IDS]', before_mask) == source_line.sub('sources: [BOUND_SOURCE_IDS]', after_mask),
                           'Home V02 changes only the exact hero intro, named H2/three-column strip and additive source bindings; all other Home bytes remain exact')
        else:
            valid_spacing = check(len(re.findall(r'\.hero-description \+ \.hero-description\s*\{\s*margin-top:\s*16px;\s*\}', after_text)) == 1,
                                  'Home hero adds only the requested 16px inter-paragraph spacing rule')
            rule = re.compile(r'^[ \t]*([^{}\n]+)\{[^{}]*\}[ \t]*\n?', re.M)
            def scoped_css(text):
                def omit(match):
                    selectors = [selector.strip() for selector in match.group(1).split(',')]
                    allowed = all(re.match(r'^\.home-bridge(?=$|[\s.:>#\[])', selector)
                                  or selector == '.home-human-attention-should-not-be-the-glue-between-applications'
                                  or selector == '.hero-description + .hero-description'
                                  for selector in selectors)
                    return '' if allowed else match.group(0)
                return rule.sub(omit, text)
            passed = check(authentic and valid_spacing and scoped_css(before_text) == scoped_css(after_text),
                           'Home V02 CSS changes stay inside home-bridge, the named strip selector and exact hero paragraph spacing; every other CSS byte stays exact')
        rows.append({'path': name, 'before': identity(before_raw), 'after': identity(after_raw), 'allowed_delta': 'Home V02 exact hero intro, named strip and source bindings only' if name == home_name else 'Home V02 named strip CSS and exact hero paragraph spacing only', 'bounded_comparison': passed})
    return rows

def xml(raw):
    assert b'<!DOCTYPE' not in raw.upper() and b'<!ENTITY' not in raw.upper()
    return ET.fromstring(raw)

def compact_before(initial):
    out = ROOT / 'review/task06-reader-before.json'
    before = Path(initial['before_dist'])
    if not before.is_dir():
        if not out.is_file():
            raise RuntimeError('Actual Task04 before and its compact verified Reader record are both unavailable')
        return load('review/task06-reader-before.json')
    assert not before.is_symlink()
    frozen = initial['backup']['files']
    for name, expected in frozen.items():
        if name.startswith('dist/'):
            path = before / name[5:]
            assert path.is_file() and not path.is_symlink() and identity(path.read_bytes()) == expected, name
    catalog = json.loads((before / 'downloads/artifacts.json').read_text())
    records = [r for r in catalog['artifacts'] if r.get('case_id')]
    assert len(records) == 20
    details = {}
    for r in records:
        raw = (before / r['local_route'].lstrip('/')).read_bytes()
        assert identity(raw) == {'bytes': r['bytes'], 'sha256': r['sha256']}
        row = {'identity': identity(raw)}
        if r['media_type'] == 'application/xml':
            doc = xml(raw)
            row.update({'attributes': doc.attrib, 'title': doc.findtext('title'), 'contents': doc.findtext('contents'), 'end': doc.findtext('end'),
                        'sections': [{'attributes': s.attrib, 'title': s.findtext('title'), 'text': identity((s.findtext('text') or '').encode()),
                                      **({'introduction': s.findtext('text')} if s.get('id') == 'introduction' else {})}
                                     for s in doc.findall('section')]})
        else:
            intro, rest = raw.decode().split('\n\nCONTENTS · ', 1)
            row.update({'introduction': intro, 'remainder': identity(rest.encode())})
        details[r['id']] = row
    result = {'task': 'Task06', 'kind': 'ACTUAL_ACCEPTED_TASK04_COMPACT_READER_BASELINE',
              'source_fingerprint': initial['source_fingerprint'],
              'basis': 'Every actual Task04 dist file was opened and checked against the prechange backup mapping; exact Reader body/section identities and metadata are retained here without a duplicate full build.',
              'dist_files_verified': sum(n.startswith('dist/') for n in frozen), 'records': records, 'payloads': details}
    raw = (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()
    if out.exists():
        assert out.read_bytes() == raw, 'Compact actual-before record must remain immutable'
    else:
        out.write_bytes(raw)
    return result

def main():
    cfg = policy()
    mode = cfg['mode']
    edition = cfg['edition']
    initial = load('review/task06-input-state.json')
    before = compact_before(initial)
    current = load('src/data/case-readers.generated.json')
    old = {r['id']: r for r in before['records']}
    failures, rows, immutable_rows = [], [], []
    def check(ok, meaning, detail=None):
        if not ok: failures.append({'check': meaning, 'detail': detail})
        return bool(ok)
    accepted_licensing, scoped_licensing_changes = licensing_governance_changes(check)
    accepted_demo, scoped_demo_v04_changes = demo_v04_changes(check, accepted_licensing)
    accepted_home, scoped_demo_changes = demo_v03_changes(check, {**accepted_licensing, **accepted_demo})
    scoped_home_changes = home_final_changes(initial, check, accepted_home)
    for name, expected in initial['backup']['files'].items():
        if not immutable(name): continue
        if name == 'src/content/pages/home.md' and any(row['path'] == name for row in scoped_home_changes):
            continue  # The exact bounded comparison above replaces only this Home row.
        p = ROOT / name
        actual = identity(accepted_licensing.get(name, p.read_bytes())) if p.is_file() and not p.is_symlink() else None
        passed = check(actual == expected, 'Accepted Task04 immutable file unchanged', name)
        immutable_rows.append({'path': name, 'before': expected, 'after': actual, 'unchanged': passed,
                               **({'comparison_basis': 'Captured pre-licensing bytes, after the exact bounded current comparison above', 'current': identity(p.read_bytes())} if name in accepted_licensing else {})})
    check(len(current) == len(old) == 20 and {r['id'] for r in current} == set(old), 'Exact twenty stable Reader identities')
    replacements = load('src/data/site-edition.json')['reader_metadata_replacements']
    def update_intro(text):
        for item in replacements:
            check(text.count(item['before']) == 1, 'Each sanctioned metadata substitution applies exactly once', item['before'])
            text = text.replace(item['before'], item['after'])
        return text
    mutable = {'bytes', 'sha256', 'edition', 'editorial_revision', 'editorial_revised_at', 'original_url'}
    for record in current:
        prior = old.get(record['id'])
        if prior is None: continue
        check({k:v for k,v in prior.items() if k not in mutable} == {k:v for k,v in record.items() if k not in mutable}, 'Only explicit publication metadata changes in Reader registry', record['id'])
        # original_url in the built catalog is a computed website URL; local generated registry leaves it empty.
        check(record.get('original_url') == '', 'Generated Reader preserves local original URL marker', record['id'])
        raw = (ROOT / 'public' / record['local_route'].lstrip('/')).read_bytes()
        built = (ROOT / cfg['outputDir'] / record['local_route'].lstrip('/')).read_bytes()
        check(identity(raw) == {'bytes': record['bytes'], 'sha256': record['sha256']} and raw == built, 'Exact public/built Reader byte identity', record['id'])
        details = before['payloads'][record['id']]
        checks = []
        if record['media_type'] == 'application/xml':
            doc = xml(raw)
            attrs = dict(details['attributes']); attrs['date'] = edition['date']; attrs['editorial-revision'] = edition['revision']
            check(doc.attrib == attrs, 'Only fixed XML publication metadata changes', record['id'])
            check(all(doc.findtext(k) == details[k] for k in ('title','contents','end')), 'XML title, index and EOF unchanged', record['id'])
            sections = doc.findall('section')
            check(len(sections) == len(details['sections']), 'Reader section count unchanged', record['id'])
            for section, previous in zip(sections, details['sections']):
                text = section.findtext('text') or ''
                expected = identity(update_intro(previous['introduction']).encode()) if 'introduction' in previous else previous['text']
                passed = check(section.attrib == previous['attributes'] and section.findtext('title') == previous['title'] and identity(text.encode()) == expected,
                               'Exact retained section order, body, scope, source and excerpt; only introduction publication labels differ', {'reader':record['id'],'section':section.get('id')})
                checks.append({'id':section.get('id'), 'unchanged': previous['text'] == identity(text.encode()), 'metadata_only_or_exact':passed, 'before':previous['text'], 'after':identity(text.encode())})
        else:
            intro, rest = raw.decode().split('\n\nCONTENTS · ', 1)
            check(intro == update_intro(details['introduction']), 'TXT permits only fixed introduction publication metadata', record['id'])
            check(identity(rest.encode()) == details['remainder'], 'TXT full contents/index/body/EOF unchanged', record['id'])
        rows.append({'id':record['id'],'case_id':record['case_id'],'filename':record['filename'],
                     'before':{**details['identity'],'sections':prior['section_count']},
                     'after':{**identity(raw),'sections':record['section_count']},
                     'changed':details['identity'] != identity(raw),'before_comparison':'RUN',
                     'allowed_delta':'Task06 fixed publication metadata only','sections':checks})
    report = {'task':'Task06','mode':mode,'result':'FAIL' if failures else 'PASS','checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),
              'scope':'Exact Task04 case prose, factual registries, originals, assets and historical reports; exact Reader sections/order/content with only documented publication metadata substitutions. No source execution or cold-reader trial.',
              'ACTUAL_COLD_READER':'NOT_RUN','before':{'status':'AVAILABLE','comparison':'RUN','kind':before['kind']},'completion_status':'STATIC_SCOPE_ONLY',
              'baseline_source_fingerprint':before['source_fingerprint'],'compact_baseline':identity((ROOT/'review/task06-reader-before.json').read_bytes()),
              'metadata_replacements':replacements,'immutable_files':immutable_rows,'scoped_home_changes':scoped_home_changes,'scoped_demo_changes':scoped_demo_changes,'scoped_demo_v04_changes':scoped_demo_v04_changes,'scoped_licensing_governance_changes':scoped_licensing_changes,'reader_payloads':rows,'failures':failures}
    (ROOT/f'review/task06-{mode}-preservation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(report,ensure_ascii=False))
    return 1 if failures else 0

if __name__ == '__main__':
    sys.exit(main())
