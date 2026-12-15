import release from '../data/green-r8-rc3-en1.json' with { type: 'json' };
import { currentGreen } from './green-releases.mjs';

const asset = part => {
  const item = release.assets.find(a => a.name.includes(part));
  if (!item?.github?.includes('/' + currentGreen.release_tag + '/')) throw new Error('Check the public Green package for ' + part);
  return item.github;
};
const linux = asset('-Linux-arm64-');
const owner = asset('-Mac-Owner-arm64-');
const guide = currentGreen.documentation_url.replace('README.md','LINUX_EN.md');
export const linuxLink = `<a class="button button-secondary" data-green-linux href="${linux}">Download Linux seller · ARM64</a>`;
const boxRow = count => Array.from({ length: count }, () => '<i></i>').join('');

export const shop = `<div class="rg8" id="green-cockpit-r8-rc3">
<div class="rg8-pair">
<div>
<p class="rg8-label">Green Cockpit · Training preview · Two Macs</p>
<h3>Keep two numbers secret.</h3>
<p>Imagine you sell moonlight by the jar. Name your shop. How much for one jar? How many do you have?</p>
<p>Publish your shop in the public DRS directory. Give a friend just <strong>one search word</strong>. Can they call you back with both numbers?</p>
<p>Offer a discount. Let your friend get the new price. Then take your shop down. Can they show you the original price with the internet switched off?</p>
<p class="rg8-small">Two Apple silicon Macs. No personal server, directory account or AI subscription needed. Use fictional goods. Listings are public for up to an hour.</p>
<p class="rg8-links"><a href="/radik/download/#open-green">Set up my shop</a> <a href="/milestones/green-r8-rc3-two-macs/">Compare the two records</a></p>
</div>
<div class="rg8-field">
<p class="rg8-label">Field notes · 15 Dec 2026 · R8-RC3</p>
<h3>We didn’t know the price either.</h3>
<p>Someone outside our team installed Green on their own Mac, opened a shop and chose both numbers in private. We found the shop by a single word. Here’s what the seller’s Mac signed.</p>
<div class="rg8-price"><span><b>7.77</b> GAME EUR per bag</span><span><b>77</b> bags of 500 g</span></div>
<p>The seller confirmed both, took the listing down, came back at <strong>6.66</strong> and took it down again. The directory showed zero matches.</p>
<details><summary>What did we find offline?</summary><p><strong>Both prices.</strong> We restarted Green offline. Both signed quotes reopened, byte for byte.</p><p class="rg8-small">We guided one seller and used a programmatic buyer on a second Mac. The two computers agreed on all three replies, including a second quote at 6.66. We bought nothing.</p></details>
</div>
</div>
<p class="rg8-law"><strong>MultiRoot, in one shop.</strong> Your shop is a small domain you control. You set the price. DRS helps your friend find you. Your shop signs the answer and your friend owns their copy. <strong>You can take down your shop. You can’t erase that answer from their Mac.</strong></p>
<details><summary>What if the shop moves to another directory?</summary><p>We moved a flour mill and gave a new kitchen only the address of its new directory. The kitchen stopped before connecting. <a href="/milestones/mill-discovery-choice/">Follow the mill</a> or <a href="/milestones/mill-directory-identity/">try the same directory card with two different fingerprints</a>.</p></details>
<details><summary>Ten friends? Try a Saturday market.</summary><p>Give five shops the same fictional product and a shared, unusual search word. Let each owner set a price. The other five hunt for the best deal before the listings expire. Compare your signed quotes, then swap sides.</p><p class="rg8-small">A game to try. Our field run used two Macs. Keep Green open while listed. Use made-up public details and GAME EUR. Asking for a price leaves stock untouched.</p></details>
</div>`;

export const pizza = `<div class="rg8">
<div class="rg8-pair rg8-pizza">
<div>
<p class="rg8-label">Online Pizzeria · Play with two friends</p>
<h3>Your bank took the money. The reply never came. Would you pay again?</h3>
<p>You order a pizza. One friend runs the bank. The other runs the kitchen. Each of you gets a different piece of the story.</p>
<p>Make one order with training money. Before you compare screens, write down what you can prove from yours alone.</p>
<p class="rg8-links"><a href="/radik/play/">Start a three-player room</a></p>
</div>
<div class="rg8-record">
<p class="rg8-label">Three people · Three Macs · Green 21.2 · 3 Dec 2026</p>
<h3>One order, seen from three seats</h3>
<dl><div><dt>Customer</dt><dd>The bank’s reply never arrived.</dd></div><div><dt>Bank</dt><dd>One debit of <strong>21.75 GAME EUR</strong>.</dd></div><div><dt>Kitchen</dt><dd>One ticket. The customer later found the same ticket.</dd></div></dl>
<p class="rg8-links"><a href="/milestones/green-21-2-three-macs/#participant-views">Compare all four screenshots</a></p>
</div>
</div>
</div>`;

export const gutenberg = `<div class="rg8">
<div class="rg8-pair">
<div>
<p class="rg8-label">Gutenberg · A model writes the missing code</p>
<h3>Would you accept a free paper upgrade?</h3>
<p>You need 150 exhibition albums by Friday. Your budget is €1,800. Printing costs €1,500 and delivery costs €140. The printer offers heavier paper at no extra charge.</p>
<p><strong>Your €1,640 quote jumps to €1,890. Green stops.</strong> The printer kept that promise. The ninth box triggered a pallet charge. Delivery alone went up by €250.</p>
<p>Green lacked one piece of code. How many albums fit in a 12 kg carton? A language model wrote the packing program in WebAssembly text format. Green compiled it, checked it against 8,000 cases and used its output to make a loading plan. The carrier priced that plan and signed the quote.</p>
<p><strong>All six model calls ended before the first quote.</strong> The code kept working as the buyer changed the paper, then the quantity.</p>
<p class="rg8-links"><a href="/demonstrations/gutenberg/">Change the paper yourself</a> <a href="/milestones/gutenberg-ninth-box/">Follow the order through three restarts</a></p>
</div>
<div class="rg8-paper">
<p class="rg8-label">Try a smaller change · 150 albums · Simulated prices</p>
<h3>How much can one gram per square metre cost?</h3>
<p>Start with 133 g/m² paper. The print bill is fixed at €1,500.</p>
<div class="rg8-total"><b>133 g/m²</b><span aria-hidden="true">${boxRow(8)}</span><b>€1,642</b></div>
<p class="rg8-small">8 cartons · 19 albums fit in each full carton.</p>
<details><summary>Switch to 134 g/m²</summary><div class="rg8-total"><b>134 g/m²</b><span aria-hidden="true">${boxRow(9)}</span><b>€1,881</b></div><p>Only 18 fit now. Eight boxes take 144 albums. <strong>The last six need a ninth box.</strong></p><p>That box costs €5. The extra billed weight costs €1. The carrier now requires a pallet for €233. You just crossed the budget by €81.</p><p><strong>One gram per square metre. €239 more.</strong></p></details>
</div>
</div>
<details><summary>Why check 8,000 orders to pack one?</summary><p>In an earlier test, two programs agreed on the 150 albums. Only one was right. Try 19 albums on 130 g/m² paper. They fill a carton exactly. The faulty program counted an extra empty box. It failed 466 cases, although it passed the very order we wanted.</p><p>For the later run, Green checked the packing program against 160 quantities and 50 paper weights before each of three uses. Those 24,000 checks covered 8,000 distinct inputs.</p></details>
<details><summary>Two replies went missing. Did the buyer order twice?</summary><p>In the recorded run, the change from 130 to 150 g/m² triggered a ninth box. Green stopped at €1,890. The buyer kept the heavier paper and chose 130 copies. Eight boxes again.</p><p>The printer’s reply disappeared after it accepted the job. Later, the carrier’s reply disappeared too. Across three buyer restarts, Green recovered both original receipts. One print order. One freight booking to the buyer’s new destination. €1,488 in training funds, leaving €312.</p><p class="rg8-small">This research run used local training suppliers. The two paper weights above are a separate calculation you can try in the browser. No books shipped.</p></details>
</div>`;

export const server = `<div class="rg8 rg8-server"><div><h3>Close the owner window. Can your friend still find you?</h3><p>We put a shop on a Linux server and closed the owner window on the Mac. DRS still returned its signed listing. To try it, run the seller on Linux ARM64 and manage it from an Apple silicon Mac with macOS 14 or later.</p></div><div><p class="rg8-links"><a href="${linux}">Download the Linux ARM64 service</a> <a href="${owner}">Download Mac Owner for Linux</a> <a href="${guide}">Set up the server</a> <a href="/milestones/green-linux-seller/">What the directory saw</a></p></div></div>`;

export const greenStories = [shop, server, pizza, gutenberg].join('\n');
