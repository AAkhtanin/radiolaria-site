#!/usr/bin/env python3
"""Task06 canonical project export and separately authorized, single Downloads copy.

Default: package/read back in deliverables/task06, without Downloads writes.
--deliver-downloads: copy the already verified six canonical files once; no build,
no deploy, no report mutation, no archive repack. External receipt records outcome.
"""
from pathlib import Path, PurePosixPath
import argparse
import datetime
import hashlib
import html
import importlib.util
import json
import os
import pwd
import re
import shutil
import stat
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
CANONICAL = ROOT / 'deliverables/task06'
REPORT = 'TASK_06_REPORT_RU.txt'
ZIP_NAME = 'RADIOLARIA_SITE_TASK06_REVIEW.zip'
RECEIPT = 'TASK06_DELIVERY_RECEIPT.json'
DEPLOY_RECEIPT = 'TASK06_DEPLOYMENT_RECEIPT.json'
LIVE_RECEIPT = 'TASK06_LIVE_VERIFICATION.json'
SPEC = importlib.util.spec_from_file_location('task06_package', ROOT / 'scripts/package-task06.py')
PACK = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PACK)
NAMES = (PACK.ARCHIVE_NAME, PACK.ARCHIVE_NAME + '.sha256', REPORT, ZIP_NAME, DEPLOY_RECEIPT, LIVE_RECEIPT)

def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()

def sha(raw):
    return hashlib.sha256(raw).hexdigest()

def regular(path):
    return path.exists() and stat.S_ISREG(path.lstat().st_mode) and not path.is_symlink()

def identity(path):
    PACK.require(regular(path), 'Expected regular file: ' + str(path))
    raw = path.read_bytes()
    PACK.require(bool(raw), 'Empty deliverable: ' + str(path))
    return {'path': str(path.absolute()), 'bytes':len(raw), 'sha256':sha(raw)}

def source_fingerprint():
    files = {}
    for top in ('src','scripts','tests','public'):
        for path in sorted((ROOT/top).rglob('*')):
            relative = path.relative_to(ROOT)
            if regular(path) and PACK.allowlisted(relative) and not PACK.excluded(relative):
                files[relative.as_posix()] = sha(path.read_bytes())
    for name in ('package.json','package-lock.json','astro.config.mjs','tsconfig.json','playwright.config.ts','.node-version','wrangler.production.jsonc'):
        path = ROOT/name
        if name == 'wrangler.production.jsonc' and not path.exists():
            continue
        PACK.require(regular(path), 'Missing fingerprint input: ' + name)
        files[name] = sha(path.read_bytes())
    files = dict(sorted(files.items()))
    return {'fingerprint':sha(json.dumps(files,separators=(',',':'),ensure_ascii=False).encode()),
            'basis':'SHA256 of sorted relative file-to-SHA mapping of allowlisted src/scripts/tests/public plus pinned runtime/build and production deployment configuration; excludes review/docs/output/backups/deliverables/cache.',
            'files':files}

def write_json(path, record):
    raw = (json.dumps(record,ensure_ascii=False,indent=2)+'\n').encode()
    fd, temp = tempfile.mkstemp(prefix='.task06-receipt-',dir=path.parent)
    try:
        with os.fdopen(fd,'wb') as stream: stream.write(raw)
        os.replace(temp,path)
    finally:
        if os.path.lexists(temp): Path(temp).unlink()
    PACK.require(path.read_bytes() == raw, 'Receipt readback mismatch')

def build_review_zip(destination,payload):
    prefix = 'Radiolaria_Task06_Review/'
    screenshots = sorted(name for name in payload if name.startswith('review/task06-') and PurePosixPath(name).suffix.lower() in {'.png','.webp'} and '/task06-inputs/' not in name)
    entries = {'report/'+REPORT:payload['review/'+REPORT]}
    for name,raw in payload.items():
        if name.startswith('review/task06-') and not name.startswith('review/task06-inputs/') and PurePosixPath(name).suffix.lower() in {'.json','.txt','.md','.png','.webp'}:
            entries[name] = raw
    for name in (DEPLOY_RECEIPT,LIVE_RECEIPT): entries[name] = payload['review/'+name]
    manifest = [{'path':name,'bytes':len(payload[name]),'sha256':sha(payload[name])} for name in screenshots]
    entries['screenshots.json'] = (json.dumps({'scope':'Saved screenshot files only. Consult visual-review and snapshot-input receipts for supplied-HTML, local, or live surface; capture is not visual acceptance.','count':len(manifest),'files':manifest},indent=2)+'\n').encode()
    summary = json.loads(payload['review/task06-validation-summary.json'])
    status = summary.get('status',summary.get('release_status','SEE_REPORT'))
    entries['README.txt'] = (f'RADIOLARIA TASK06\nRelease status: {status}\nSaved image captures: {len(screenshots)}\nOpen index.html and report/{REPORT}.\n'
        'Deployment, live HTTP, AI reader, browser visual and delivery are separate statuses. A static PASS does not prove live acceptance.\n'
        'The return archive contains the exact validated production build and bounded rollback metadata; no full prechange build or recursive deliverables.\n'
        'If visual/AI reading remains unverified, follow review/task06-external-reader-check.txt. No script here rebuilds or deploys.\n').encode()
    linked = ['report/'+REPORT, DEPLOY_RECEIPT,LIVE_RECEIPT,'review/task06-validation-summary.json','review/task06-external-reader-check.txt','screenshots.json','README.txt']+screenshots
    links = ''.join(f'<li><a href="{html.escape(n,quote=True)}">{html.escape(n)}</a></li>' for n in linked)
    entries['index.html'] = ('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
        '<title>Radiolaria Task06 review</title><style>body{font:17px/1.6 system-ui;max-width:78ch;margin:2rem auto;padding:0 1rem}a{overflow-wrap:anywhere}</style>'
        f'<h1>Radiolaria Task06</h1><p>Status: {html.escape(str(status))}. Saved image captures: {len(screenshots)}.</p>'
        '<p>Each report states its measured scope. Unavailable browser or external AI checks remain explicitly unverified.</p><ul>'+links+'</ul>'
        + ('<p>No screenshot files are available. No reference image is substituted.</p>' if not screenshots else '')+'</html>').encode()
    with zipfile.ZipFile(destination,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as archive:
        for name,raw in sorted(entries.items()):
            info = zipfile.ZipInfo(prefix+name);info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=(stat.S_IFREG|0o644)<<16
            archive.writestr(info,raw)
    return verify_zip(destination)

def verify_zip(path):
    prefix='Radiolaria_Task06_Review/'
    with zipfile.ZipFile(path) as archive:
        infos=archive.infolist(); names=[i.filename for i in infos]
        PACK.require(len(names)==len(set(names)), 'Duplicate ZIP members')
        for item in infos:
            p=PurePosixPath(item.filename)
            PACK.require(not p.is_absolute() and '..' not in p.parts and '\\' not in item.filename and p.parts[0]=='Radiolaria_Task06_Review' and stat.S_ISREG(item.external_attr>>16),'Unsafe ZIP member: '+item.filename)
        PACK.require(archive.testzip() is None,'ZIP CRC failure')
        manifest=json.loads(archive.read(prefix+'screenshots.json'))
        for record in manifest['files']:
            raw=archive.read(prefix+record['path'])
            PACK.require({'bytes':len(raw),'sha256':sha(raw)}=={k:record[k] for k in ('bytes','sha256')}, 'Screenshot identity mismatch')
        for target in re.findall(r'href="([^"]+)"',archive.read(prefix+'index.html').decode()):
            PACK.require(prefix+html.unescape(target) in names,'Broken REVIEW index link: '+target)
        return {'safe_regular_members':len(names),'crc':'PASS','index_links':'PASS','actual_screenshots':manifest['count']}

def verify_delivery(directory,expected=None):
    records={name:identity(directory/name) for name in NAMES}
    if expected:
        for name,record in records.items():
            PACK.require(all(record[k]==expected[name][k] for k in ('bytes','sha256')),'Canonical/copy identity mismatch: '+name)
    PACK.require((directory/(PACK.ARCHIVE_NAME+'.sha256')).read_text()==records[PACK.ARCHIVE_NAME]['sha256']+'  '+PACK.ARCHIVE_NAME+'\n','Final TAR sidecar mismatch')
    payload=PACK.readback(directory/PACK.ARCHIVE_NAME)
    for name in (REPORT,DEPLOY_RECEIPT,LIVE_RECEIPT):
        PACK.require((directory/name).read_bytes()==payload['review/'+name], 'Separate report/receipt differs from closed TAR: '+name)
    zip_report=verify_zip(directory/ZIP_NAME)
    with zipfile.ZipFile(directory/ZIP_NAME) as archive:
        for name in (DEPLOY_RECEIPT,LIVE_RECEIPT):
            PACK.require(archive.read('Radiolaria_Task06_Review/'+name)==payload['review/'+name],'Review receipt differs from RETURN')
        PACK.require(archive.read('Radiolaria_Task06_Review/report/'+REPORT)==payload['review/'+REPORT], 'Review report differs from RETURN')
    return records,{'safe_tar_full_readback':'PASS','internal_sha256':'PASS','manifest_entries':len(payload)-1,'archive_files':len(payload),'sidecar':'PASS','separate_report_and_receipts':'PASS','review_zip':zip_report}

def preserve_and_copy(source,destination,names,previous_prefix):
    PACK.require(destination.is_dir() and not destination.is_symlink(),'Destination must be an ordinary existing directory')
    old={name:identity(destination/name) for name in (*names,RECEIPT) if os.path.lexists(destination/name)}
    previous=None
    if old:
        previous=destination/(previous_prefix+datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ'))
        previous.mkdir()
        for name,expected in old.items():
            with (previous/name).open('xb') as stream: stream.write((destination/name).read_bytes())
            PACK.require(all(identity(previous/name)[k]==expected[k] for k in ('bytes','sha256')),'Previous delivery backup mismatch')
    temporary={}
    try:
        for name in names:
            fd,temp=tempfile.mkstemp(prefix='.radiolaria-task06-copy-',dir=destination)
            with os.fdopen(fd,'wb') as stream: stream.write((source/name).read_bytes())
            temporary[name]=Path(temp)
            PACK.require(all(identity(temporary[name])[k]==identity(source/name)[k] for k in ('bytes','sha256')),'Copy staging mismatch')
        for name in names:
            target=destination/name
            PACK.require(identity(target)==old[name] if name in old else not os.path.lexists(target),'Destination changed concurrently: '+name)
            os.replace(temporary.pop(name),target)
    finally:
        for p in temporary.values(): p.unlink(missing_ok=True)
    return str(previous) if previous else None

def export_project(stage_only=False):
    fingerprint=source_fingerprint()
    recorded=json.loads((ROOT/'review/task06-source-fingerprint.json').read_text())
    PACK.require(recorded==fingerprint,'Source fingerprint is stale; freeze final source/reports before export')
    staging=Path(tempfile.mkdtemp(prefix='radiolaria-task06-export-')); package=staging/'package'; package.mkdir()
    package_result=PACK.package(package/PACK.ARCHIVE_NAME)
    outputs=staging/'outputs'; outputs.mkdir()
    for name in (PACK.ARCHIVE_NAME,PACK.ARCHIVE_NAME+'.sha256'): shutil.copyfile(package/name,outputs/name)
    payload=PACK.readback(outputs/PACK.ARCHIVE_NAME)
    for name in (REPORT,DEPLOY_RECEIPT,LIVE_RECEIPT): (outputs/name).write_bytes(payload['review/'+name])
    build_review_zip(outputs/ZIP_NAME,payload)
    expected,readback=verify_delivery(outputs)
    if stage_only: return {'task':'Task06','DELIVERY_PROJECT':'NOT_ATTEMPTED','DELIVERY_DOWNLOADS':'NOT_ATTEMPTED','staging':str(outputs),'outputs':expected,'readback':readback,'scope':'Staging only; canonical delivery has not occurred.'}
    PACK.require(not (ROOT/'deliverables').is_symlink() and not CANONICAL.is_symlink(),'Canonical delivery path cannot be linked')
    CANONICAL.mkdir(parents=True,exist_ok=True)
    previous=preserve_and_copy(outputs,CANONICAL,NAMES,'previous-')
    records,readback=verify_delivery(CANONICAL,expected)
    receipt={'task':'Task06','checked_at':now(),'DELIVERY_PROJECT':'VERIFIED','DELIVERY_DOWNLOADS':'NOT_ATTEMPTED','source_fingerprint':fingerprint['fingerprint'],'outputs':records,'readback':readback,'previous_project_delivery':previous,'scope':'Canonical project-local files were reopened and verified; receipt is external to closed TAR. No publication or live acceptance status is promoted by export.'}
    write_json(CANONICAL/RECEIPT,receipt)
    (CANONICAL/'README.txt').write_text('The six canonical Task06 deliverables are in this directory. TASK06_DELIVERY_RECEIPT.json records exact read-back identities and independent project/Downloads delivery states. Earlier same-name deliveries are preserved in previous-* directories, excluded from every archive. The optional --deliver-downloads exporter operation performs no build or deployment and never repeats the recorded attempt for these same files.\n')
    return {**receipt,'receipt':str(CANONICAL/RECEIPT),'package':package_result}

def deliver_downloads():
    PACK.require(regular(CANONICAL/RECEIPT),'Verify canonical project export before a Downloads attempt')
    receipt=json.loads((CANONICAL/RECEIPT).read_text())
    PACK.require(receipt['DELIVERY_PROJECT']=='VERIFIED','Canonical project delivery was not verified')
    records,readback=verify_delivery(CANONICAL,receipt['outputs'])
    if receipt.get('DELIVERY_DOWNLOADS') != 'NOT_ATTEMPTED':
        return {**receipt,'operation':'NOT_REPEATED','reason':'The single Downloads attempt for this immutable export has already been recorded.'}
    receipt.update({'DELIVERY_DOWNLOADS':'ATTEMPT_STARTED','downloads_attempt_started_at':now()})
    write_json(CANONICAL/RECEIPT,receipt)
    downloads=Path(pwd.getpwuid(os.getuid()).pw_dir)/'Downloads'
    try:
        PACK.require(downloads.is_dir() and not downloads.is_symlink(),'Actual account Downloads must exist as an ordinary directory')
        previous=preserve_and_copy(CANONICAL,downloads,NAMES,'RADIOLARIA_SITE_TASK06_previous_delivery_')
        copied,checked=verify_delivery(downloads,records)
        receipt.update({'DELIVERY_DOWNLOADS':'VERIFIED','downloads':str(downloads),'downloads_outputs':copied,'downloads_readback':checked,'previous_downloads_delivery':previous,'downloads_attempt_finished_at':now()})
        write_json(downloads/RECEIPT,receipt)
    except (OSError,RuntimeError) as error:
        receipt.update({'DELIVERY_DOWNLOADS':'BLOCKED','downloads':str(downloads),'operation_error':repr(error),'downloads_attempt_finished_at':now(),'retry':'STOP: no automatic retry, permission changes, security changes, or repack.'})
    write_json(CANONICAL/RECEIPT,receipt)
    return {**receipt,'receipt':str(CANONICAL/RECEIPT)}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    group=parser.add_mutually_exclusive_group()
    group.add_argument('--stage-only',action='store_true')
    group.add_argument('--deliver-downloads',action='store_true')
    args=parser.parse_args()
    result=deliver_downloads() if args.deliver_downloads else export_project(args.stage_only)
    print(json.dumps(result,ensure_ascii=False,indent=2))

if __name__=='__main__': main()
