import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';
import { getSiteOrigin } from './src/lib/origin.mjs';

const runId = process.env.TASK04_RUN_ID || new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
process.env.TASK04_RUN_ID = runId;
const reviewDir = resolve(process.env.TASK04_REVIEW_DIR || `review/task04-browser-${runId}`);
process.env.TASK04_REVIEW_DIR = reviewDir;

// The built preview is started separately with the same SITE_ORIGIN used to build.
// No browser installation, preview launch or network workaround is performed here.
export default defineConfig({
  testDir: './tests',
  testMatch: 'local-review.spec.ts',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 120_000,
  expect: { timeout: 15_000 },
  outputDir: resolve(reviewDir, 'task04-playwright-artifacts'),
  reporter: [['list'], ['json', { outputFile: resolve(reviewDir, 'task04-browser-results.json') }]],
  use: {
    baseURL: getSiteOrigin(),
    channel: process.env.PLAYWRIGHT_EXECUTABLE_PATH ? undefined : (process.env.PLAYWRIGHT_CHANNEL || 'chrome'),
    launchOptions: process.env.PLAYWRIGHT_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH } : undefined,
    headless: process.env.PLAYWRIGHT_HEADED !== '1',
    viewport: { width: 1440, height: 900 },
    actionTimeout: 15_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
