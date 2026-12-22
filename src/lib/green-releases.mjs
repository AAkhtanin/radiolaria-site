import historical from '../data/radik-green-21-2.json' with { type: 'json' };
import prior from '../data/radik-green-21-3.json' with { type: 'json' };
import r8 from '../data/green-r8-rc3-en1.json' with { type: 'json' };

import current from '../data/green-m224.json' with { type: 'json' };

export const greenR8 = r8.software_release;
export const green213 = prior.software_release;
export const greenReleaseSources = [...r8.sources, ...current.sources];
export const currentGreen = current.software_release;
export const greenReleases = [historical.software_release, green213, greenR8, currentGreen];

const checksum = release => `${release.sha256}  ${release.filename}\n`;
const metadata = release => ({
  version: release.version.replace(/^Green Cockpit /, ''),
  date: release.release_date,
  platform: release.platform,
  file: release.filename,
  bytes: release.bytes,
  sha256: release.sha256,
  download_url: release.download_url,
  source_manifest_url: release.source_manifest_url,
  mirror_download_url: release.mirror_download_url,
  release_url: release.release_url,
  mirror_release_url: release.mirror_release_url,
  documentation_commit: release.docs_commit,
  published_checksums_url: release.published_checksums_url,
  application_source_commit: release.application_source_commit,
  release_commit: release.release_commit,
  guide_url: release.documentation_url,
  checksum_url: release.checksums_url,
});

export const greenChecksum = checksum(currentGreen);
export const greenReleaseMetadata = metadata(currentGreen);
export const r8Checksum = checksum(greenR8);
export const r8Metadata = metadata(greenR8);

export const green213Checksum = `${green213.sha256}  ${green213.filename}\n`;
export const green213ReleaseMetadata = {
  version: green213.version.replace(/^Green Cockpit /, ''),
  date: prior.sources[0].source_date,
  platform: green213.platform,
  file: green213.filename,
  bytes: green213.bytes,
  sha256: green213.sha256,
  download_url: green213.download_url,
  pinned_download_url: green213.pinned_download_url,
  mirror_download_url: green213.mirror_download_url,
  release_url: green213.release_url,
  mirror_release_url: green213.mirror_release_url,
  documentation_commit: green213.docs_commit,
  installer_commit: green213.installer_commit,
  application_source_commit: green213.application_source_commit,
  release_commit: green213.release_commit,
  guide_url: green213.documentation_url,
  checksum_url: green213.checksums_url,
};

export const greenGeneratedPaths = [green213, greenR8, currentGreen].flatMap(release => [release.metadata_url.slice(1), release.checksums_url.slice(1)]);
