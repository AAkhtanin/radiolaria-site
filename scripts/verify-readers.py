#!/usr/bin/env python3
"""Parse the complete offline readers without DTD/entity/network support."""
from pathlib import Path
import hashlib
import json
import datetime
import subprocess
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
policy = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {getSitePolicy} from './src/lib/origin.mjs'; console.log(JSON.stringify(getSitePolicy()));"], cwd=root, text=True))
edition = policy['edition']
registry = json.loads((root / 'src/data/case-readers.generated.json').read_text())
expected = {'workspace', 'wedding', 'football', 'sentinel', 'testflix', 'airline', 'supplier', 'experience', 'external-drs', 'incident-atlas'}
assert {r['case_id'] for r in registry} == expected and len(registry) == 20
checked = []
for case in sorted(expected):
    entries = [r for r in registry if r['case_id'] == case]
    rx = next(r for r in entries if r['media_type'] == 'application/xml')
    rt = next(r for r in entries if r['media_type'].startswith('text/plain'))
    xb = (root / 'public' / rx['local_route'].lstrip('/')).read_bytes()
    tb = (root / 'public' / rt['local_route'].lstrip('/')).read_bytes()
    for b, r in [(xb, rx), (tb, rt)]:
        assert (root / policy['outputDir'] / r['local_route'].lstrip('/')).read_bytes() == b
        assert len(b) == r['bytes'] and hashlib.sha256(b).hexdigest() == r['sha256']
    assert b'<!DOCTYPE' not in xb.upper() and b'<!ENTITY' not in xb.upper()
    doc = ET.fromstring(xb)
    assert doc.tag == 'site-focus-reader' and doc.attrib['id'] == case
    assert doc.attrib.get('editorial-revision') == edition['revision']
    assert rx.get('editorial_revision') == rt.get('editorial_revision') == edition['label']
    assert rx.get('editorial_revised_at') == rt.get('editorial_revised_at') == doc.attrib['date'] == edition['date']
    assert len(xb) <= 128 * 1024 and len(tb) <= 128 * 1024
    sections = doc.findall('section')
    assert len(sections) == int(doc.attrib['section-count']) == rx['section_count']
    assert len({s.attrib['id'] for s in sections}) == len(sections)
    assert [s.attrib['id'] for s in sections] == rx['section_ids']
    txt = tb.decode('utf8')
    for i, section in enumerate(sections):
        text = section.findtext('text')
        assert text and text.strip() in txt, (case, section.attrib['id'], 'TXT lost XML content')
        assert int(section.attrib['number']) == i + 1
        assert section.attrib['next'] == (sections[i+1].attrib['id'] if i+1 < len(sections) else 'END')
    assert doc.findtext('end') in txt and txt.rstrip().endswith(doc.findtext('end'))
    body = '\n'.join(s.findtext('text') for s in sections)
    assert '```' in body, (case, 'No concrete selected code/evidence excerpt')
    assert 'https://github.com/AAkhtanin/hedgehog-os/blob/' in body
    assert '/understand/one-kernel/' in body and '/research/geometry/' in body
    assert '<script' not in ''.join(ET.tostring(c, encoding='unicode') for c in doc if c.tag != 'section').lower()
    checked.append({'case': case, 'sections': len(sections), 'xml_bytes': len(xb), 'txt_bytes': len(tb), 'same_complete_content': True})
report = {'result': 'PASS', 'site_mode': policy['mode'], 'edition': edition, 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'parser': 'Python ElementTree; DTD/entities rejected before parsing', 'scope': 'Local complete Reader identity, section/EOF, XML/TXT parity and fixed Task06 publication metadata; no runtime or cold-reader execution.', 'cases': checked}
(root / f"review/task06-{policy['mode']}-reader-validation.json").write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report))
