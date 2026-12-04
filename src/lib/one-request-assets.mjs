// The source package is mounted byte for byte. Its standalone index.html
// is excluded, leaving the public page to the normal Astro route generator.
export const oneRequestAssetPaths = [
  'README.md', 'ARCHITECTURE.md', 'ARCHITECTURE.pdf', 'architecture.svg',
  'architecture.png', 'fintech.svg', 'fintech.png', 'SHA256SUMS.txt',
].map(filename => 'understand/one-request/' + filename);
