import historical from '../data/radik-green-21-2.json' with { type: 'json' };
import prior from '../data/radik-green-21-3.json' with { type: 'json' };
import current from '../data/green-r8-rc3-en1.json' with { type: 'json' };

export const green213 = prior.software_release;
export const greenReleaseSources = current.sources;
export const currentGreen = current.software_release;
export const greenReleases = [historical.software_release, green213, currentGreen];

export const greenChecksum = `${currentGreen.sha256}  ${currentGreen.filename}\n`;
export const greenReleaseMetadata = {
  version: currentGreen.version.replace(/^Green Cockpit /, ''),
  date: currentGreen.release_date,
  platform: currentGreen.platform,
  file: currentGreen.filename,
  bytes: currentGreen.bytes,
  sha256: currentGreen.sha256,
  download_url: currentGreen.download_url,
  source_manifest_url: currentGreen.source_manifest_url,
  mirror_download_url: currentGreen.mirror_download_url,
  release_url: currentGreen.release_url,
  mirror_release_url: currentGreen.mirror_release_url,
  documentation_commit: currentGreen.docs_commit,
  published_checksums_url: currentGreen.published_checksums_url,
  application_source_commit: currentGreen.application_source_commit,
  release_commit: currentGreen.release_commit,
  guide_url: currentGreen.documentation_url,
  checksum_url: currentGreen.checksums_url,
};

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

export const greenGeneratedPaths = [green213, currentGreen].flatMap(release => [release.metadata_url.slice(1), release.checksums_url.slice(1)]);
