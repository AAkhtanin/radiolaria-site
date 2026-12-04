// Task04 local fallback. Uses installed tools only; no browser download, security
// changes, credentials, external service or existing server lifecycle operations.
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync, openSync, closeSync, realpathSync, readdirSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { inspectTask04Baseline, readTask04SourceFingerprint } from './task04-review-utils.mjs';

const root = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
process.chdir(root);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const write = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
const alive = pid => { try { process.kill(pid, 0); return true; } catch { return false; } };
const pause = ms => new Promise(done => setTimeout(done, ms));
const baselineDefault = resolve(root, 'review/task04-baseline/dist');

// Public Astro API avoids CLI7 auto-backgrounding and per-root lock reuse. Its
// own process stays alive after this launcher finishes. strictPort prevents Vite
// from silently moving away from the origin used for the preceding build.
if (process.argv[2] === '--serve-owned-preview') {
  const [runDirectory, runId, portText] = process.argv.slice(3);
  const port = Number(portText);
  if (!runDirectory || !runId || !Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid owned-preview parameters');
  const { preview } = await import('astro');
  const server = await preview({ root, server: { host: '127.0.0.1', port }, vite: { preview: { strictPort: true } } });
  if (server.port !== port) { await server.stop(); throw new Error('Preview port differs from the built origin'); }
  const record = { run_id: runId, pid: process.pid, cwd: root, origin: `http://127.0.0.1:${port}`, port: server.port, started_at: new Date().toISOString(), mode: 'owned detached Astro preview API; HTTP loopback; strictPort', state: 'RUNNING' };
  write(resolve(runDirectory, 'task04-preview-process.json'), record);
  let stopSignal;
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => {
    stopSignal = signal; await server.stop();
  });
  await server.closed();
  write(resolve(runDirectory, 'task04-preview-process.json'), { ...record, state: 'STOPPED', stopped_at: new Date().toISOString(), signal: stopSignal || null });
  process.exit(0);
}

if (process.argv.length > 2) throw new Error('Run this launcher without arguments. Optional settings: RADIOLARIA_PREVIEW_PORT, TASK04_BASELINE_DIST, PLAYWRIGHT_HEADED.');
const runId = randomUUID();
const runDirectory = resolve(root, 'review', `task04-local-review-${new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-')}`);
mkdirSync(runDirectory, { recursive: false });
const statusPath = resolve(runDirectory, 'task04-local-review-status.json');
const externalExportReceiptPath = resolve(homedir(), `Downloads/RADIOLARIA_SITE_TASK04_LOCAL_REVIEW_${runId}.json`);
const status = { task: 'Task04', run_id: runId, site_root: root, started_at: new Date().toISOString(), state: 'PREREQUISITES', commands: [], browser: 'NOT_RUN', screenshots_visual_review: 'NOT_RUN', native_zoom: 'NOT_RUN', preview: null, export: 'NOT_RUN' };
function record() { write(statusPath, status); write(resolve(root, 'review/task04-local-review-status.json'), { ...status, detailed_report: relative(root, statusPath) }); }
function atLeast(version, required) { const parts = version.replace(/^v/, '').split('.').map(Number); return parts[0] > required[0] || parts[0] === required[0] && (parts[1] > required[1] || parts[1] === required[1] && parts[2] >= required[2]); }
function fingerprint(directory) {
  const records = [];
  const visit = dir => { for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const path = resolve(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink is not a preserved baseline file: ${path}`);
    if (entry.isDirectory()) visit(path); else if (entry.isFile()) records.push([relative(directory, path), digest(readFileSync(path))]);
  } };
  visit(directory); return { files: records.length, sha256: digest(Buffer.from(JSON.stringify(records))), basis: 'Sorted relative file paths and SHA-256 of each regular file' };
}
async function run(command, args, logName, env = process.env) {
  const start = new Date().toISOString(); const logPath = resolve(runDirectory, logName); const fd = openSync(logPath, 'wx');
  console.log(`\n> ${command} ${args.join(' ')}\nLog: ${logPath}`);
  const result = await new Promise((done, reject) => {
    const child = spawn(command, args, { cwd: root, env, stdio: ['inherit', 'pipe', 'pipe'], shell: false });
    child.stdout.on('data', chunk => { process.stdout.write(chunk); writeFileSync(fd, chunk); });
    child.stderr.on('data', chunk => { process.stderr.write(chunk); writeFileSync(fd, chunk); });
    child.once('error', reject); child.once('close', (code, signal) => done({ code, signal }));
  }).finally(() => closeSync(fd));
  status.commands.push({ command, args, started_at: start, ended_at: new Date().toISOString(), log: relative(root, logPath), ...result }); record(); return result;
}
async function selectPort() {
  const requested = process.env.RADIOLARIA_PREVIEW_PORT;
  if (requested && (!/^\d+$/.test(requested) || +requested < 1024 || +requested > 65535)) throw new Error('RADIOLARIA_PREVIEW_PORT must be an unprivileged port number');
  const reserve = async candidate => {
    const server = createServer();
    await new Promise((done, reject) => { server.once('error', reject); server.listen(candidate, '127.0.0.1', done); });
    const address = server.address(); const port = address.port;
    await new Promise((done, reject) => server.close(error => error ? reject(error) : done()));
    return port;
  };
  try { return await reserve(requested ? Number(requested) : 0); }
  catch (error) {
    if (!requested || error.code !== 'EADDRINUSE') throw error;
    console.log(`Requested port ${requested} is occupied; its process is untouched. Selecting a free loopback port before building.`);
    return reserve(0);
  }
}
let ownedChild;
let exportHasStarted = false;
try {
  if (!atLeast(process.versions.node, [22, 12, 0])) throw new Error('Installed Node >=22.12.0 is required');
  const packageInfo = json(resolve(root, 'package.json')); const lock = json(resolve(root, 'package-lock.json'));
  if (packageInfo.name !== 'radiolaria-site' || lock.name !== packageInfo.name) throw new Error('Launcher is not inside the expected standalone site project');
  const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', resolve(homedir(), 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome')].find(existsSync);
  if (!chrome) throw new Error('Installed Google Chrome was not found. This launcher does not install a browser.');
  const npmVersionLog = 'task04-npm-version.txt';
  const npmResult = await run('npm', ['--version'], npmVersionLog);
  const npmVersion = readFileSync(resolve(runDirectory, npmVersionLog), 'utf8').trim();
  if (npmResult.code !== 0 || !atLeast(npmVersion, [9, 6, 5])) throw new Error('Installed npm >=9.6.5 is required');
  const python = await run('python3', ['--version'], 'task04-python-version.txt');
  const pythonVersion = readFileSync(resolve(runDirectory, 'task04-python-version.txt'), 'utf8').trim().replace(/^Python\s+/, '');
  if (python.code !== 0 || !atLeast(pythonVersion, [3, 9, 0])) throw new Error('Installed Python >=3.9 is required by the Task04 exporter; this launcher does not install it');
  const baseline = inspectTask04Baseline(resolve(process.env.TASK04_BASELINE_DIST || baselineDefault), resolve(root, 'dist'));
  status.baseline = baseline; status.tools = { node: process.version, npm: npmVersion, python: pythonVersion, chrome }; record();
  if (baseline.status !== 'AVAILABLE') console.log(`Before baseline UNAVAILABLE: ${baseline.reason}. After checks will continue; no before image is substituted.`);
  const expectedDependencies = { ...packageInfo.dependencies, ...packageInfo.devDependencies };
  const needsInstall = Object.entries(expectedDependencies).some(([name, version]) => { try { return json(resolve(root, 'node_modules', name, 'package.json')).version !== version || lock.packages[`node_modules/${name}`]?.version !== version; } catch { return true; } });
  if (needsInstall) { const install = await run('npm', ['ci'], 'task04-npm-ci.txt', { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }); if (install.code !== 0) throw new Error('Pinned npm ci failed; see its log'); }
  // Choose before any build: canonical/Markdown/sitemap all use this exact origin.
  const port = await selectPort(); const origin = `http://127.0.0.1:${port}`;
  const env = { ...process.env, SITE_ORIGIN: origin, RADIOLARIA_PREVIEW_PORT: String(port), ASTRO_TELEMETRY_DISABLED: '1', TASK04_BASELINE_DIST: baseline.path, TASK04_RUN_ID: runId, TASK04_REVIEW_DIR: runDirectory, PLAYWRIGHT_EXECUTABLE_PATH: chrome, PLAYWRIGHT_HEADED: process.env.PLAYWRIGHT_HEADED || '1' };
  status.state = 'VERIFYING'; status.origin = origin; status.port_selected_before_build = true; record();
  const verify = await run('npm', ['run', 'verify'], 'task04-verify.txt', env); if (verify.code !== 0) throw new Error('Task04 verify failed; preview and browser were not started');
  status.source_fingerprint = readTask04SourceFingerprint(root); status.build_fingerprint = fingerprint(resolve(root, 'dist')); status.built_at = new Date().toISOString();
  const expectedHome = readFileSync(resolve(root, 'dist/index.html'));
  if (!expectedHome.toString().includes(`<link rel="canonical" href="${origin}/"`)) throw new Error('Built Home canonical does not match selected origin');
  const log = openSync(resolve(runDirectory, 'task04-owned-preview.txt'), 'wx');
  ownedChild = spawn(process.execPath, [fileURLToPath(import.meta.url), '--serve-owned-preview', runDirectory, runId, String(port)], { cwd: root, env, detached: true, stdio: ['ignore', log, log], shell: false });
  closeSync(log); ownedChild.unref();
  let spawnError; ownedChild.once('error', error => { spawnError = error; });
  const processPath = resolve(runDirectory, 'task04-preview-process.json');
  const deadline = Date.now() + 30_000;
  while (!existsSync(processPath) && Date.now() < deadline) { if (spawnError) throw spawnError; if (!ownedChild.pid || !alive(ownedChild.pid)) throw new Error('Owned preview exited before readiness; see task04-owned-preview.txt'); await pause(200); }
  if (!existsSync(processPath)) throw new Error('Owned preview did not become ready within 30 seconds');
  const preview = json(processPath);
  if (preview.run_id !== runId || preview.pid !== ownedChild.pid || preview.origin !== origin || preview.cwd !== root) throw new Error('Owned preview process identity mismatch');
  const response = await fetch(origin, { signal: AbortSignal.timeout(10_000), cache: 'no-store' }); const body = Buffer.from(await response.arrayBuffer());
  if (response.status !== 200 || digest(body) !== digest(expectedHome)) throw new Error('HTTP preview does not serve the exact newly built Home');
  status.preview = { ...preview, alive_checked_at: new Date().toISOString(), alive: alive(preview.pid), http_status: response.status, home_sha256: digest(body), identity: 'HTTP bytes match newly built dist; owned child PID and run ID match' };
  status.preview.stop_command = `kill -TERM ${preview.pid}`; status.preview.stop_scope = 'Only this recorded owned PID, after confirming it is still this preview process; never an unrelated reused PID.';
  status.state = 'BROWSER_RUNNING'; record(); console.log(`\nVerified built preview: ${origin}/\nOwned PID: ${preview.pid}. Existing preview processes were untouched.\n`);
  const browser = await run('npm', ['run', 'test:browser'], 'task04-browser-output.txt', env);
  status.browser = browser.code === 0 ? 'SUITE_EXIT_0_REVIEW_SKIPS_AND_VISUAL_SCOPE' : 'FAILED_OR_BLOCKED';
  const reporter = resolve(runDirectory, 'task04-browser-results.json');
  if (existsSync(reporter)) { const report = json(reporter); status.browser_stats = report.stats; status.browser_report = relative(root, reporter); }
  const zoom = resolve(runDirectory, 'task04-native-zoom-200.json'); if (existsSync(zoom)) status.native_zoom = json(zoom).status;
  status.preview.alive = alive(preview.pid); status.preview.alive_checked_at = new Date().toISOString();
  status.state = 'LOCAL_CHECKS_FINISHED_VISUAL_REVIEW_PENDING'; status.result = 'PARTIAL_LOCAL_RESULT'; status.ended_at = new Date().toISOString(); record();
  console.log(`\n${status.preview.alive ? 'Preview remains running' : 'Preview has stopped'}: ${origin}/\nOwned process stop command (after confirming identity): ${status.preview.stop_command}\nReport: ${statusPath}\nScreenshots must be opened for visual acceptance. Native 200% browser zoom status: ${status.native_zoom}.\nNo READY status is inferred from capture or skipped tests.`);
  // Packaging runs only after a coherent verify/build and completed suite attempt.
  // The exporter preserves prior canonical deliveries and rechecks the actual
  // Downloads copies, including TAR members, report equality and review ZIP CRC.
  const exportScript = resolve(root, 'scripts/export-task04.py');
  if (!existsSync(exportScript)) throw new Error('Task04 exporter is missing; no fresh Downloads delivery can be claimed');
  status.export = 'RESULT_IN_EXTERNAL_DELIVERY_RECEIPT'; record();
  exportHasStarted = true;
  const exportStarted = new Date().toISOString();
  let exportOutput = '';
  const exported = await new Promise((done, reject) => {
    const child = spawn('python3', [exportScript, '--review-dir', relative(root, runDirectory)], { cwd: root, env, stdio: ['inherit', 'pipe', 'pipe'], shell: false });
    child.stdout.on('data', chunk => { process.stdout.write(chunk); exportOutput += chunk.toString(); });
    child.stderr.on('data', chunk => { process.stderr.write(chunk); exportOutput += chunk.toString(); });
    child.once('error', reject); child.once('close', (code, signal) => done({ code, signal }));
  });
  const receiptPath = resolve(homedir(), 'Downloads/RADIOLARIA_SITE_TASK04_DELIVERY_RECEIPT.json');
  // The run report was frozen before export. Keep this final receipt outside the
  // already-closed archive; do not silently mutate its packaged report afterward.
  const delivery = existsSync(receiptPath) ? json(receiptPath) : null;
  const freshReceipt = delivery?.run_context?.run_id === runId && resolve(root, delivery?.run_context?.review_dir || '.') === runDirectory && delivery?.run_context?.source_fingerprint === status.source_fingerprint.fingerprint;
  const exportReceipt = { task: 'Task04', run_id: runId, export_started_at: exportStarted, recorded_at: new Date().toISOString(), exporter_exit: exported.code, downloads_receipt: receiptPath, receipt_present: existsSync(receiptPath), receipt_matches_this_run: freshReceipt, stdout_stderr: exportOutput.slice(-65536), result: exported.code === 0 && freshReceipt ? 'EXPORTED_READBACK_RECEIPT_AVAILABLE' : 'EXPORT_FAILED' };
  writeFileSync(externalExportReceiptPath, JSON.stringify(exportReceipt, null, 2) + '\n', { flag: 'wx' });
  console.log(`Fresh Downloads export: ${exportReceipt.result}\nDelivery receipt: ${receiptPath}`);
  process.exitCode = exported.code || (!freshReceipt ? 1 : 0) || browser.code || (status.native_zoom !== 'OBSERVED_200_PERCENT' ? 2 : 0);
} catch (error) {
  status.state = 'FAILED_OR_BLOCKED'; status.error = String(error); status.ended_at = new Date().toISOString();
  if (ownedChild?.pid) status.owned_process_at_failure = { pid: ownedChild.pid, alive: alive(ownedChild.pid), log: relative(root, resolve(runDirectory, 'task04-owned-preview.txt')) };
  if (!exportHasStarted) record();
  else writeFileSync(externalExportReceiptPath, JSON.stringify({ task: 'Task04', run_id: runId, recorded_at: new Date().toISOString(), result: 'EXPORT_FAILED', error: String(error), note: 'Project and packaged run reports were not modified after export started.' }, null, 2) + '\n', { flag: 'wx' });
  console.error(`\nLocal review stopped: ${error}\nReport: ${statusPath}\nNo existing process was stopped and no security setting was changed.`); process.exitCode = 1;
}
