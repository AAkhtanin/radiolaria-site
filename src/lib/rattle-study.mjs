// The two study examples and the eight experiments are not external endorsements.
export const studyBase = '/understand/rattle-r6/';
export const studyTitle = 'Radik × Rattle · One case closes. Which one?';
export const studyReader = studyBase + 'Reader.md';
export const sceneIds = ['case', 'attempt', 'balance', 'reply'];
export const studyFiles = {
  'Reader.md': 'acd16b1347eb9df0dc4542a2d05ef52d319c0b7abfbda0ca7f1dc483c59744a8',
  'Machine-Manifest.json': 'ca2c3f77a9a82af0c8ae5951843d6a547b22cdd0d11eed5d0ac11aaac9dd48dc',
  'Research-Appendix.xml': '0f7a238f56aa232080e2fe42bef08d55c92a9b5bf3b581e0fa014ebc800f2072',
  'Radik-Rattle-Brief.pdf': '81001cd9c116c2ad9cbb0470e94b252a2c9ab0cecbc9bf838ce4df5f4acb8495',
  'Radik-Rattle-Research.zip': '2d855482c39db2c44073dc6095d453d588986b973a6ed344054dd494a3330457',
};
export const studyAssets = ['index.html','styles.css','study.js','radiolaria.webp',...Object.keys(studyFiles)].map(f=>studyBase.slice(1)+f);
export function studyIndex(origin) {
  const url = file => new URL(studyBase + file, origin).href;
  return {
    title:studyTitle, url:url(''), markdown_url:url('Reader.md'),
    scope:'Recorded small-model checks and separate Green component observations. Not a proof of the application.',
    research_lab:url('#experiments'), scenes:sceneIds.map(id=>url('#'+id)),
    manifest_url:url('Machine-Manifest.json'), appendix_url:url('Research-Appendix.xml'),
    downloads:Object.entries(studyFiles).map(([file,sha256])=>({url:url(file),sha256}))
  };
}
