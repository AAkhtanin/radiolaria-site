import { greenStories } from './green-stories.mjs';
import release from '../data/radik-green-21-3.json' with { type: 'json' };
import images from '../data/site-ux-images.json' with { type: 'json' };
import { currentGreen as green, green213, greenReleases } from './green-releases.mjs';

const launch = green.guide_route;
const warehouse = '/radik/local/#follow-the-stock-count-from-27-to-19-in-warehouse';
const size = `${(green.bytes / 1_000_000).toFixed(1)} MB`;
const warehouseCrop = images.assets.find(asset => asset.path === images.warehouse.cropped);
export const greenMetadata = `Apple silicon · ${green.version} · Mac download ${size}`;
const download = `<a class="button button-primary" data-green-download href="${green.download_url}">Download Green Cockpit for Mac</a>`;
export const greenFirstLaunch = `<a class="text-link" href="${launch}">First steps and checksums</a>`;
export const greenActions = `<div class="guide-actions">${download}${greenFirstLaunch}</div>`;
export const homeGreenActions = `<div class="hero-actions">${download}<a class="button button-secondary" href="/understand/radik-math/">Explore the decision map</a><a class="rg8-jump" href="#try-the-work-yourself">Two-Mac game · R8</a></div>`;
export const greenReleaseLinks = `[GitHub release page](${green.release_url}) · [GitLab release page](${green.mirror_release_url}) · <a data-direct-source href="${green.source_manifest_url}">Release manifest</a>`;

const [green212] = greenReleases;
export const earlierGreenLinks = `**Green Cockpit 21.3-r05** · [Release page](${green213.release_url}) · [Mac archive](${green213.mirror_download_url}) · [Pinned mirror file](${green213.pinned_download_url}) · [Local checksum](${green213.checksums_url}) · [Release metadata](${green213.metadata_url}) · [Publisher checksums](${release.published_checksum_url}) · [Release instructions](${green213.documentation_url}) · [Published source map](${release.published_source_map_url})

**Green Cockpit 21.2** · [Mac archive](${green212.download_url}) · [Field records](/milestones/green-21-2-three-macs/)`;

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

export const greenPaths = home => home ? greenStories : `<div class="guide-cards">
  <section><h3><a href="/radik/play/">Play with two friends · 21.3-r05</a></h3><p>One of you runs the bank. One runs a pizzeria. One places an order. What can each of you prove if the bank’s reply goes missing?</p><a href="/milestones/green-21-2-three-macs/#participant-views">Compare the three players’ screens from Green 21.2</a></section>
  <section><h3><a href="/demonstrations/gutenberg/">Try the ninth box in your browser</a></h3><p>A model wrote a packing program. A printer offered heavier paper for free. Change the paper and see why the buyer had to rethink the order.</p></section>
  <section><h3><a href="${warehouse}">Replay the Warehouse count</a></h3><p>Explore an earlier local example on your own. Can you change the stock count from 27 to 19 without recounting the loose filters?</p></section>
</div>`;

export function downloadChoices(presentationUrl) {
  const cover = images.assets.find(asset => asset.path === images.presentation);
  return `<div class="guide-cards download-choices">
  <section><h2 id="radik-green-for-mac">Green Cockpit for Mac</h2><p>${greenMetadata}</p><p><strong>Start with one item.</strong> Ask for one unit with two in stock. Now empty the shelf and ask again. After you reopen Home, can you still find the decision and its receipt?</p>${greenActions}</section>
  <section><h2>Visual presentation</h2><img src="${cover.path}" width="${cover.width}" height="${cover.height}" alt="Cover of the Radiolaria Reference v0.1 visual presentation" decoding="async"><p><a class="button button-secondary" data-release-open="presentation" href="${presentationUrl}">Open PDF</a></p></section>
  <section><h2>Read with AI</h2><p>Start with a guide for your assistant and follow its source links.</p><p><a class="button button-secondary" href="/read-with-ai/">Read with AI</a></p></section>
</div>`;
}
