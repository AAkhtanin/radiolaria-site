#!/usr/bin/env python3
"""Package Task04 and deliver four verified canonical files to the user's Downloads.

No build or browser execution. --review-dir attaches a completed launcher run;
--stage-only exercises packaging/readback without touching Downloads.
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
import shlex
import shutil
import stat
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
REPORT = 'TASK_04_REPORT_RU.txt'
ZIP_NAME = 'RADIOLARIA_SITE_TASK04_REVIEW.zip'
RECEIPT = 'RADIOLARIA_SITE_TASK04_DELIVERY_RECEIPT.json'
SPEC = importlib.util.spec_from_file_location('task04_package', ROOT / 'scripts/package-return.py')
PACK = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PACK)


def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def sha(data):
    return hashlib.sha256(data).hexdigest()


def regular(path):
    return path.exists() and stat.S_ISREG(path.lstat().st_mode) and not path.is_symlink()


def identity(path):
    PACK.require(regular(path), 'Expected regular file: ' + str(path))
    data = path.read_bytes()
    PACK.require(data, 'Empty deliverable: ' + str(path))
    return {'path': str(path.absolute()), 'bytes': len(data), 'sha256': sha(data)}


def source_fingerprint():
    files = {}
    for top in ('src', 'scripts', 'tests', 'public'):
        for path in sorted((ROOT / top).rglob('*')):
            if path.is_file() and not path.is_symlink() and not any(p in PACK.EXCLUDED_PARTS for p in path.relative_to(ROOT).parts):
                relative = path.relative_to(ROOT)
                if PACK.allowlisted(relative) and not PACK.excluded(relative):
                    files[relative.as_posix()] = sha(path.read_bytes())
    for name in ('package.json', 'package-lock.json', 'astro.config.mjs', 'tsconfig.json', 'playwright.config.ts', '.node-version'):
        files[name] = sha((ROOT / name).read_bytes())
    files = dict(sorted(files.items()))
    return {'fingerprint': sha(json.dumps(files, separators=(',', ':'), ensure_ascii=False).encode()),
            'basis': 'SHA256 of sorted relative file-to-SHA mapping of allowlisted src/scripts/tests/public plus pinned runtime/build configuration; excludes review/docs/dist/cache.',
            'files': files}


def refresh_run(review_dir):
    relative = PurePosixPath(review_dir)
    PACK.require(not relative.is_absolute() and '..' not in relative.parts
                 and len(relative.parts) == 2 and relative.parts[0] == 'review'
                 and re.fullmatch(r'task04-local-review-[0-9A-Za-z-]+', relative.parts[1]),
                 '--review-dir must be a project-relative timestamped Task04 run directory')
    directory = ROOT / relative
    PACK.require(directory.is_dir() and not directory.is_symlink(), 'Local review directory missing')
    status_file = directory / 'task04-local-review-status.json'
    PACK.require(regular(status_file), 'Completed launcher status missing: ' + str(status_file))
    status = json.loads(status_file.read_text())
    summary_path = ROOT / 'review/task04-validation-summary.json'
    summary = json.loads(summary_path.read_text())
    summary['latest_local_review'] = {'directory': relative.as_posix(), 'attached_at': now(), 'status_record': status}
    # Launcher screenshots still need human inspection; an automated export never promotes readiness.
    summary['status'] = 'PARTIAL_LOCAL_RESULT'
    summary['ACTUAL_COLD_READER'] = 'NOT_RUN'
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n')
    report_path = ROOT / 'review' / REPORT
    text = report_path.read_text()
    marker = '\nTASK04_POST_LAUNCHER_RUN_BEGIN\n'
    text = text.split(marker)[0].rstrip()
    text += marker + 'НОВЫЙ ЛОКАЛЬНЫЙ ПРОГОН ПОСЛЕ ПЕРВОНАЧАЛЬНОГО ВОЗВРАТА\n'
    text += 'Дата присоединения: ' + now() + '\nКаталог: ' + relative.as_posix() + '\n'
    text += 'Ниже — актуальная запись launcher. Ранее описанные ограничения среды относятся к прежнему прогону. Экспорт не подменяет visual-inspected или native zoom и автоматически не повышает готовность. ACTUAL_COLD_READER=NOT_RUN.\n'
    text += json.dumps(status, ensure_ascii=False, indent=2) + '\nTASK04_POST_LAUNCHER_RUN_END\n'
    report_path.write_text(text)
    return status


def build_review_zip(destination, payload):
    prefix = 'Radiolaria_Task04_Review/'
    screenshots = sorted(name for name in payload if name.startswith('review/task04-')
                         and not name.startswith(('review/task04-inputs/', 'review/task04-baseline/'))
                         and PurePosixPath(name).suffix.lower() in {'.png', '.webp'})
    entries = {'report/' + REPORT: payload['review/' + REPORT]}
    for name, data in payload.items():
        if (name.startswith('review/task04-') and not name.startswith('review/task04-baseline/')
                and (PurePosixPath(name).suffix in {'.json', '.txt', '.md'} or name in screenshots)):
            # The full task is in RETURN; the convenient review keeps provenance/layout/results.
            if name.endswith('RADIOLARIA_SITE_CODEX_TASK_04.txt'):
                continue
            entries[name] = data
    if 'review/task04-inputs/approved-layout.png' in payload:
        entries['review/task04-inputs/approved-layout.png'] = payload['review/task04-inputs/approved-layout.png']
    launcher = ROOT / 'scripts/run-task04-local-review.command'
    PACK.require(regular(launcher), 'The linked real project launcher is missing')
    wrapper = '#!/bin/zsh\nset -eu\nRADIOLARIA_TASK04_PROJECT=' + shlex.quote(str(ROOT)) + '\n'
    wrapper += 'if [[ ! -f "$RADIOLARIA_TASK04_PROJECT/scripts/run-task04-local-review.command" ]]; then\n'
    wrapper += '  print -u2 -- "Project moved. Extract RETURN and run radiolaria-site/scripts/run-task04-local-review.command there."\n  exit 1\nfi\n'
    wrapper += 'exec /bin/zsh "$RADIOLARIA_TASK04_PROJECT/scripts/run-task04-local-review.command" "$@"\n'
    entries['RUN_TASK04_LOCAL_REVIEW.command'] = wrapper.encode()
    manifest = [{'path': name, 'bytes': len(payload[name]), 'sha256': sha(payload[name])} for name in screenshots]
    entries['screenshots.json'] = (json.dumps({'scope': 'Actual screenshot files only; presence is not visual PASS.',
                                            'count': len(manifest), 'files': manifest}, indent=2) + '\n').encode()
    status = json.loads(payload['review/task04-validation-summary.json']).get('status', 'SEE_REPORT')
    message = (f'RADIOLARIA TASK04 — REVIEW PACKAGE\nStatus: {status}\nActual screenshots: {len(screenshots)}\n'
               'Open index.html and report/TASK_04_REPORT_RU.txt. Screenshot capture alone is not visual acceptance.\n'
               'If screenshots are absent, the package contains actual statuses and a runnable continuation, not fabricated pictures.\n'
               f'RUN_TASK04_LOCAL_REVIEW.command calls the verified project launcher at {launcher}.\n'
               'On another machine, extract RETURN and run its scripts/run-task04-local-review.command.\n'
               'The launcher uses the portable Task04-before build in RETURN, performs checks and creates a fresh Downloads export.\n')
    entries['README.txt'] = message.encode()
    links = ''.join(f'<li><a href="{html.escape(name, quote=True)}">{html.escape(name)}</a></li>' for name in screenshots)
    entries['index.html'] = ('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
        '<title>Radiolaria Task04 review</title><style>body{font:17px/1.6 system-ui;max-width:75ch;margin:2rem auto;padding:0 1rem}a{overflow-wrap:anywhere}</style>'
        f'<h1>Radiolaria Task04</h1><p>Status: {html.escape(status)}. Actual screenshots: {len(screenshots)}.</p>'
        '<p><a href="report/TASK_04_REPORT_RU.txt">Report in Russian</a> · <a href="README.txt">How to review or continue</a> · <a href="screenshots.json">Actual screenshot manifest</a></p>'
        '<p>Capture alone is not visual acceptance. See each result’s actual scope.</p>'
        + ('<ul>' + links + '</ul>' if links else '<p>No website screenshots were produced in this run. The saved report states the exact remaining checks.</p>')
        + '</html>').encode()
    with zipfile.ZipFile(destination, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name, data in sorted(entries.items()):
            info = zipfile.ZipInfo(prefix + name)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = (stat.S_IFREG | (0o755 if name.endswith('.command') else 0o644)) << 16
            archive.writestr(info, data)
    verify_zip(destination)
    return {'actual_screenshots': len(screenshots), 'review_files': len(entries)}


def verify_zip(path):
    with zipfile.ZipFile(path) as archive:
        infos = archive.infolist()
        names = [item.filename for item in infos]
        PACK.require(len(names) == len(set(names)), 'Duplicate ZIP members')
        for item in infos:
            p = PurePosixPath(item.filename)
            mode = item.external_attr >> 16
            PACK.require(not p.is_absolute() and '..' not in p.parts and '\\' not in item.filename
                         and p.parts[0] == 'Radiolaria_Task04_Review' and stat.S_ISREG(mode),
                         'Unsafe ZIP path/type: ' + item.filename)
        PACK.require(archive.testzip() is None, 'Review ZIP CRC mismatch')
        manifest = json.loads(archive.read('Radiolaria_Task04_Review/screenshots.json'))
        for record in manifest['files']:
            raw = archive.read('Radiolaria_Task04_Review/' + record['path'])
            PACK.require(len(raw) == record['bytes'] and sha(raw) == record['sha256'], 'Review screenshot identity mismatch')
        index = archive.read('Radiolaria_Task04_Review/index.html').decode()
        for target in re.findall(r'href="([^"]+)"', index):
            PACK.require('Radiolaria_Task04_Review/' + html.unescape(target) in names, 'Broken review index link')
        return {'safe_regular_members': len(names), 'crc': 'PASS', 'actual_screenshots': len(manifest['files'])}


def verify_delivery(directory, expected):
    records = {}
    for name, item in expected.items():
        actual = identity(directory / name)
        PACK.require(actual['bytes'] == item['bytes'] and actual['sha256'] == item['sha256'], 'Copied output differs: ' + name)
        records[name] = actual
    tar = directory / PACK.ARCHIVE_NAME
    line = (directory / (PACK.ARCHIVE_NAME + '.sha256')).read_text()
    PACK.require(line == records[PACK.ARCHIVE_NAME]['sha256'] + '  ' + PACK.ARCHIVE_NAME + '\n', 'Downloads checksum mismatch')
    payload = PACK.readback(tar)
    PACK.require((directory / REPORT).read_bytes() == payload['review/' + REPORT], 'Downloads report differs from archived report')
    zip_check = verify_zip(directory / ZIP_NAME)
    return records, {'tar_safe_members_full_file_list_sha256_readback': 'PASS', 'sidecar': 'PASS',
                     'report_matches_tar': 'PASS', 'review_zip': zip_check,
                     'archive_files': len(payload), 'manifest_entries': len(payload) - 1}


def deliver(staging, expected, run_context=None):
    # pwd is the operating-system account database; HOME is never reassigned.
    downloads = Path(pwd.getpwuid(os.getuid()).pw_dir) / 'Downloads'
    PACK.require(downloads.is_dir() and not downloads.is_symlink(), 'Expected existing user Downloads directory')
    downloads = downloads.resolve()
    names = list(expected)
    existing = {}
    for name in names + [RECEIPT]:
        path = downloads / name
        if os.path.lexists(path):
            existing[name] = identity(path)
    previous = None
    if existing:
        stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
        previous = downloads / ('RADIOLARIA_SITE_TASK04_previous_delivery_' + stamp)
        previous.mkdir()
        for name, item in existing.items():
            with (previous / name).open('xb') as output:
                output.write((downloads / name).read_bytes())
            copied = identity(previous / name)
            PACK.require(copied['bytes'] == item['bytes'] and copied['sha256'] == item['sha256'], 'Previous delivery backup mismatch')
    # Stage sibling files exclusively, verify them, then replace only the four named outputs.
    temporary = {}
    try:
        for name in names:
            fd, value = tempfile.mkstemp(prefix='.radiolaria-task04-delivery-', dir=downloads)
            target = Path(value)
            with os.fdopen(fd, 'wb') as output:
                output.write((staging / name).read_bytes())
            actual = identity(target)
            PACK.require(actual['sha256'] == expected[name]['sha256'] and actual['bytes'] == expected[name]['bytes'], 'Delivery staging mismatch')
            temporary[name] = target
        for name in names:
            canonical = downloads / name
            if name in existing:
                PACK.require(identity(canonical) == existing[name], 'Canonical output changed after its backup: ' + name)
            else:
                PACK.require(not os.path.lexists(canonical), 'Canonical output appeared during export: ' + name)
            os.replace(temporary.pop(name), canonical)
    finally:
        for path in temporary.values():
            path.unlink(missing_ok=True)
    records, readback = verify_delivery(downloads, expected)
    receipt = {'task': 'Task04', 'result': 'DELIVERED_AND_READ_BACK', 'checked_at': now(),
               'downloads': str(downloads), 'outputs': records, 'run_context': run_context,
               'previous_delivery': str(previous) if previous else None, 'readback': readback,
               'scope': 'Final copies in Downloads were opened and verified. Receipt remains outside the closed RETURN archive; no readiness promotion or publication.'}
    receipt_path = downloads / RECEIPT
    if receipt_path.exists():
        PACK.require(RECEIPT in existing and identity(receipt_path) == existing[RECEIPT], 'Existing receipt changed during delivery')
    raw = (json.dumps(receipt, ensure_ascii=False, indent=2) + '\n').encode()
    fd, temp = tempfile.mkstemp(prefix='.radiolaria-task04-receipt-', dir=downloads)
    with os.fdopen(fd, 'wb') as output:
        output.write(raw)
    os.replace(temp, receipt_path)
    PACK.require(receipt_path.read_bytes() == raw, 'Receipt readback mismatch')
    return {**receipt, 'receipt': str(receipt_path)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--review-dir')
    parser.add_argument('--stage-only', action='store_true', help='Validate standalone exports without writing Downloads')
    args = parser.parse_args()
    run_record = refresh_run(args.review_dir) if args.review_dir else None
    fingerprint = source_fingerprint()
    (ROOT / 'review/task04-source-fingerprint.json').write_text(json.dumps(fingerprint, indent=2) + '\n')
    summary_path = ROOT / 'review/task04-validation-summary.json'
    summary = json.loads(summary_path.read_text())
    preservation = json.loads((ROOT / 'review/task04-preservation.json').read_text())
    if preservation.get('before', {}).get('status') == 'UNAVAILABLE':
        summary['status'] = 'PARTIAL_LOCAL_RESULT'
        summary['before'] = preservation['before']
        report_path = ROOT / 'review' / REPORT
        report_text = report_path.read_text()
        if 'TASK04_PORTABLE_BEFORE_UNAVAILABLE' not in report_text:
            report_path.write_text(report_text.rstrip() + '\n\nTASK04_PORTABLE_BEFORE_UNAVAILABLE\nФактическая переносная before-сборка отсутствует. Before/after payload и недоступные anchor/screenshot comparisons: NOT_RUN. Текущие facts/fields/sources/readers и immutable backup mapping проверены; недостающий before не подменён. Статус остаётся PARTIAL_LOCAL_RESULT.\n')
    summary['source_fingerprint'] = fingerprint['fingerprint']
    summary['source_fingerprint_basis'] = fingerprint['basis']
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n')
    staging = Path(tempfile.mkdtemp(prefix='radiolaria-task04-export-'))
    package_dir = staging / 'package'
    package_dir.mkdir()
    package = PACK.package(package_dir / PACK.ARCHIVE_NAME)
    # The packager's directory stays exclusive. Four deliverables are assembled next to it.
    outputs_dir = staging / 'outputs'
    outputs_dir.mkdir()
    for name in (PACK.ARCHIVE_NAME, PACK.ARCHIVE_NAME + '.sha256'):
        shutil.copyfile(package_dir / name, outputs_dir / name)
    payload = PACK.readback(outputs_dir / PACK.ARCHIVE_NAME)
    (outputs_dir / REPORT).write_bytes(payload['review/' + REPORT])
    zip_details = build_review_zip(outputs_dir / ZIP_NAME, payload)
    expected = {name: identity(outputs_dir / name) for name in (PACK.ARCHIVE_NAME, PACK.ARCHIVE_NAME + '.sha256', REPORT, ZIP_NAME)}
    verify_delivery(outputs_dir, expected)
    if args.stage_only:
        result = {'task': 'Task04', 'result': 'STAGING_VALIDATED_NOT_DELIVERED', 'staging': str(outputs_dir),
                  'outputs': expected, 'package': package, 'review': zip_details, 'downloads_write': 'NOT_ATTEMPTED'}
    else:
        try:
            result = deliver(outputs_dir, expected, {'review_dir': args.review_dir, 'run_id': run_record.get('run_id') if run_record else None, 'source_fingerprint': fingerprint['fingerprint']})
        except OSError as error:
            failure = {'task': 'Task04', 'result': 'DOWNLOADS_DELIVERY_BLOCKED', 'staging': str(outputs_dir),
                       'operation_error': repr(error), 'outputs': expected, 'downloads_delivery': 'NOT_CONFIRMED'}
            path = staging / 'DELIVERY_NOT_COMPLETED.json'
            path.write_text(json.dumps(failure, ensure_ascii=False, indent=2) + '\n')
            raise RuntimeError('Downloads delivery failed; no permission change or escalation attempted. ' + str(path)) from error
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
