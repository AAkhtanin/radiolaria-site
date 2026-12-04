// Read-only validation shared by the Task04 browser suite and local launcher.
import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export function readTask04SourceFingerprint(siteRoot) {
  // Reuse the exporter's one canonical allowlist/serialization algorithm. runpy
  // imports its definitions only; -B prevents Python cache writes. No export runs.
  const value = JSON.parse(execFileSync('python3', ['-B', '-c', 'import runpy,json,sys; m=runpy.run_path(sys.argv[1]); print(json.dumps(m["source_fingerprint"]()))', resolve(siteRoot, 'scripts/export-task04.py')], { cwd: siteRoot, encoding: 'utf8' }));
  if (!/^[a-f0-9]{64}$/.test(value.fingerprint || '') || !value.files || !value.basis) throw new Error('Canonical Task04 source fingerprint is incomplete');
  return { fingerprint: value.fingerprint, basis: value.basis, file_count: Object.keys(value.files).length };
}

export function inspectTask04Baseline(candidate, currentDist) {
  const output = { status: 'UNAVAILABLE', path: resolve(candidate), manifest_path: resolve(dirname(candidate), 'manifest.json'), kind: null, source_fingerprint: null, files: 0, reason: null };
  try {
    if (!existsSync(output.path)) throw new Error('Frozen before dist does not exist');
    output.path = realpathSync(output.path);
    if (existsSync(currentDist) && output.path === realpathSync(currentDist)) throw new Error('Current dist cannot be used as its own before image');
    if (!existsSync(output.manifest_path)) throw new Error('Frozen baseline manifest is missing beside dist');
    const manifest = JSON.parse(readFileSync(output.manifest_path, 'utf8'));
    if (!manifest.kind || !/^[a-f0-9]{64}$/.test(manifest.source_fingerprint || '') || !manifest.files || Array.isArray(manifest.files)) throw new Error('Baseline provenance manifest is incomplete');
    const actual = [];
    const visit = directory => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = resolve(directory, entry.name);
        if (entry.isSymbolicLink()) throw new Error('Baseline contains a symlink');
        if (entry.isDirectory()) visit(path);
        else if (entry.isFile()) actual.push(relative(output.path, path).split(sep).join('/'));
        else throw new Error('Baseline contains a non-regular member');
      }
    };
    visit(output.path);
    const declared = Object.keys(manifest.files);
    if (JSON.stringify(actual.sort()) !== JSON.stringify(declared.sort())) throw new Error('Baseline file inventory differs from its manifest');
    for (const name of declared) {
      if (isAbsolute(name) || name.split('/').some(part => !part || part === '..' || part === '.')) throw new Error('Unsafe baseline manifest path');
      const file = resolve(output.path, name);
      if (!file.startsWith(output.path + sep) || !lstatSync(file).isFile()) throw new Error('Invalid baseline file');
      const bytes = readFileSync(file); const expected = manifest.files[name];
      if (bytes.length !== expected.bytes || sha(bytes) !== expected.sha256) throw new Error(`Baseline byte/hash mismatch: ${name}`);
    }
    for (const name of ['index.html', 'demonstrations/index.html']) if (!manifest.files[name]) throw new Error(`Missing required before page: ${name}`);
    return { ...output, status: 'AVAILABLE', kind: manifest.kind, source_fingerprint: manifest.source_fingerprint, files: declared.length, manifest_sha256: sha(readFileSync(output.manifest_path)) };
  } catch (error) {
    return { ...output, reason: String(error), continuation: 'After checks continue; before screenshots are explicitly UNAVAILABLE and never substituted.' };
  }
}
