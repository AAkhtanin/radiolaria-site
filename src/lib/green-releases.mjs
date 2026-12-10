import historical from '../data/radik-green-21-2.json' with { type: 'json' };
import current from '../data/radik-green-21-3.json' with { type: 'json' };

export const currentGreen = current.software_release;
export const greenReleases = [historical.software_release, currentGreen];

export const greenChecksum = `${currentGreen.sha256}  ${currentGreen.filename}\n`;
export const greenReleaseMetadata = {
  version: currentGreen.version.replace(/^Green Cockpit /, ''),
  date: current.sources[0].source_date,
  platform: currentGreen.platform,
  file: currentGreen.filename,
  bytes: currentGreen.bytes,
  sha256: currentGreen.sha256,
  download_url: currentGreen.download_url,
  pinned_download_url: currentGreen.pinned_download_url,
  mirror_download_url: currentGreen.mirror_download_url,
  release_url: currentGreen.release_url,
  mirror_release_url: currentGreen.mirror_release_url,
  documentation_commit: currentGreen.docs_commit,
  installer_commit: currentGreen.installer_commit,
  application_source_commit: currentGreen.application_source_commit,
  release_commit: currentGreen.release_commit,
  guide_url: currentGreen.documentation_url,
  checksum_url: currentGreen.checksums_url,
};
