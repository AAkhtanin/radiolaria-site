import release from '../data/radik-green-21-3.json' with { type: 'json' };
import images from '../data/site-ux-images.json' with { type: 'json' };
import { currentGreen as green } from './green-releases.mjs';

const launch = `${green.guide_route}#first-launch`;
const warehouse = '/radik/local/#follow-the-stock-count-from-27-to-19-in-warehouse';
const size = `${(green.bytes / 1_000_000).toFixed(1)} MB`;
const warehouseCrop = images.assets.find(asset => asset.path === images.warehouse.cropped);
export const greenMetadata = `Apple Silicon · ${green.version} · ${size}`;
const download = `<a class="button button-primary" data-green-download href="${green.download_url}">Download Green Cockpit for Mac</a>`;
export const greenFirstLaunch = `<a class="text-link" href="${launch}">First launch</a>`;
export const greenActions = `<div class="guide-actions">${download}${greenFirstLaunch}</div>`;
export const homeGreenActions = `<div class="hero-actions">${download}<a class="button button-secondary" href="#try-the-work-yourself">See it in action</a></div>`;
export const greenInstallDetails = `<a data-green-release-pair href="${green.release_url}">GitHub release</a> · [Download from GitLab](${green.mirror_download_url}) · [Pinned mirror file](${green.pinned_download_url}) · [SHA-256 file](${green.checksums_url}) · [Release metadata (JSON)](${green.metadata_url}) · [Publisher checksums](${release.published_checksum_url})

| Release detail | Value |
| --- | --- |
| Platform | ${green.platform} |
| Archive | \`${green.filename}\` |
| Size | ${green.bytes.toLocaleString('en-US')} bytes |
| SHA-256 | \`${green.sha256}\` |

In the folder containing the archive, run:

\`\`\`sh
shasum -a 256 ${green.filename}
\`\`\`

Compare the first 64 characters with the SHA-256 in the table. The distribution includes its runtime, source files, license and third-party notices. [Release instructions](${green.documentation_url}) · [Published source map](${release.published_source_map_url}).`;

export const greenSampleOrder = 'Please put 1 mushroom pizza and two lemonades in my cart.';
export const greenCopyOrder = `<div class="copy-order"><code id="sample-order">${greenSampleOrder}</code><button type="button" data-copy-order>Copy order</button><span id="copy-status" role="status" aria-live="polite"></span></div>`;

export const greenOwnerQuestion = `1. In your originating role, open **Ask my Green → Prepare an ordinary Green task → Open the task in Green**. Pizzeria, Bank and Customer can each ask a question.
2. On first use, review the displayed policy and select **Create workspace**. Sign in to your own account if prompted.
3. In **Review task and files**, inspect the public inputs and the displayed role allowance. Approve the question within that allowance and select **Send**. To withdraw an outstanding allowance, select **Revoke this question’s allowance**.
4. After the answer, choose **End live session**, return to your original role and select **Verify the completed Green answer**.

The owner separately decides whether to publish a menu change, activate a tariff or confirm an exact purchase. A saved answer in history is the recorded result of the original question.`;

const fieldCheckpoint = '/radik/checkpoints/#field-run-2026-12-03';
const liveCheckpoint = release.rehearsal.site_section;
export const greenEvidenceSummary = `Three people completed a purchase on three physical Macs with Green Cockpit 21.2. Their records connect signed discovery, a 21.75 GAME EUR settlement and a kitchen ticket. The public package lets a reader verify eleven signatures. [Examine the field purchase](${fieldCheckpoint}).

With Green Cockpit 21.3-r05, three independent installations on one physical Mac joined a hosted room. Each owner authorized one question for their role. The questions produced nine completed calls across Orchestrator, Architect and Critic. One 19.25 GAME EUR purchase produced one debit and one kitchen ticket. [Inspect the 21.3 rehearsal](${liveCheckpoint}) · [View the presentation](${release.presentation.route}).`;

const quoteContexts = [
  ['Pizzeria', 'The owner reviewed the price recommendation and signed menu revision 3.'],
  ['Bank', 'This answer concerns a hypothetical 21.75 GAME EUR sale. The recorded 19.25 purchase had a 0.39 fee and 18.86 for the seller.'],
  ['Customer', 'The recorded basket cost 19.25 against a question budget of 20.00. The 0.75 was unspent budget. The recorded post-purchase wallet balance was 60.75.'],
];
export const greenWalkthroughCard = `<div class="guide-cards green-experiments">
  <section><h3>21.2 · Three physical Macs</h3><p><strong>21.75 GAME EUR</strong> · 0.44 bank fee · 21.31 seller proceeds</p><p>Three people, external DRS and 11 distinct signatures. No end-to-end OpenTelemetry trace was recorded for this field purchase.</p></section>
  <section><h3>21.3-r05 · Three installations on one Mac</h3><p><strong>19.25 GAME EUR</strong> · 0.39 bank fee · 18.86 seller proceeds</p><p>Nine completed live calls from three owner questions. One debit, one ticket and 18 purchase spans. Wallet: 80.00 → 60.75 GAME EUR.</p></section>
</div>

<p class="guide-actions"><a class="button button-primary" href="${release.presentation.route}">View the presentation</a> <a href="${release.presentation.walkthrough_url}">Published walkthrough</a> <a href="${release.presentation.zip_url}">Download presentation ZIP</a></p>

[Verify the 21.2 field records](${fieldCheckpoint}) · [Inspect the 21.3 rehearsal](${liveCheckpoint})

<details>
<summary>Read three excerpts from the saved answers</summary>

${release.rehearsal.live_questions.map((item, index) => `**${quoteContexts[index][0]}**\n\n> “${item.verified_answer_excerpt}”\n\n${quoteContexts[index][1]}`).join('\n\n')}

</details>`;

export const warehousePreview = `<figure class="green-screenshot">
  <img src="${warehouseCrop.path}" width="${warehouseCrop.width}" height="${warehouseCrop.height}" alt="Warehouse workspace showing a recorded filter count revised from 27 to 19" decoding="async">
  <figcaption>Recorded Warehouse workspace from field guide 21.1-field.2. <a href="${images.warehouse.original}">Open the full screenshot</a>.</figcaption>
</figure>`;

export const greenPaths = home => `<div class="green-paths">
  ${warehousePreview}
  <div class="guide-cards">
    <section><h3><a href="/radik/play/">Play with two friends</a></h3><p>Use three installations to take the Pizzeria, Bank and Customer roles and compare the records of one training order.</p>${home ? '<p><a href="/radik/checkpoints/#field-run-2026-12-03">Inspect the three-Mac field purchase</a></p>' : ''}</section>
    <section><h3><a href="${warehouse}">Explore on your own</a></h3><p>Follow the recorded Warehouse count from 27 to 19. Viewing the example needs no model session.</p></section>
  </div>
</div>`;

export function downloadChoices(presentationUrl) {
  const cover = images.assets.find(asset => asset.path === images.presentation);
  return `<div class="guide-cards download-choices">
  <section><h2 id="radik-green-for-mac">Green Cockpit for Mac</h2><p>${greenMetadata}</p><p>Try a shared training order or explore a local workspace.</p>${greenActions}</section>
  <section><h2>Visual presentation</h2><img src="${cover.path}" width="${cover.width}" height="${cover.height}" alt="Cover of the Radiolaria Reference v0.1 visual presentation" decoding="async"><p><a class="button button-secondary" data-release-open="presentation" href="${presentationUrl}">Open PDF</a></p></section>
  <section><h2>Read with AI</h2><p>Start with a guide for your assistant and follow its source links.</p><p><a class="button button-secondary" href="/read-with-ai/">Read with AI</a></p></section>
</div>`;
}
