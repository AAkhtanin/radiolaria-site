import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { getSitePolicy } from '../src/lib/origin.mjs';

const policy = getSitePolicy();
const root = fileURLToPath(new URL('../', import.meta.url));
const runner = fileURLToPath(new URL('../node_modules/pagefind/lib/runner/bin.cjs', import.meta.url));
execFileSync(process.execPath, [runner, '--site', policy.outputDir], { cwd: root, stdio: 'inherit' });
