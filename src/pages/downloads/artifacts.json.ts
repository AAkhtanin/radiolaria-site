import type { APIRoute } from 'astro';
import { artifacts, originals, origin } from '../../lib/content';
import { evidenceReadingUrl } from '../../lib/source-links.mjs';
import { currentGreen, greenReleases } from '../../lib/green-releases.mjs';
const withReadingUrl = <T extends { original_url: string, download_url?: string }>(record: T) => ({
  ...record,
  reading_url: evidenceReadingUrl(record.download_url || record.original_url, origin),
});
export const GET: APIRoute = () => new Response(JSON.stringify({ version: 'radiolaria-site-artifacts-v2', artifacts: artifacts.map(withReadingUrl), original_publications: originals.map(withReadingUrl), software_releases: greenReleases, current_software_release_id: currentGreen.id }, null, 2) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
