# Three owners complete one purchase across three Macs

The customer lost the bank’s reply, then found the same kitchen ticket as the pizzeria. Three participants’ captures and eleven signatures connect the stages of one training purchase.

Visitor question: What does this record show?

Genre: milestone. Website explanation · Updated 2026-12-04.

Experiment: 2026-12-03 · Radik

**Three people · three physical Macs reported by participants · external DRS · training funds**

## What happened

The customer’s first screen showed a missing bank reply. The bank’s screen showed the recorded payment. The pizzeria’s screen showed the accepted order. The participants had different views of the same purchase.

On 3 December, three people ran Radik on their own Macs as customer, bank and pizzeria. An external directory service, DRS, returned menu revision 2. The customer ordered one mushroom pizza and three lemonades for 21.75 GAME EUR. The bank recorded 21.31 for the seller and a 0.44 fee; the kitchen separately signed its acceptance.

The gallery follows that handoff. The customer’s first capture shows the missing reply and the basket. The bank’s capture shows one debit. The pizzeria’s capture shows the accepted order. A fourth capture brings the story back to the customer: the same order and kitchen ticket are now visible there too.

The screenshots give the records a human point of view. The offline verifier provides a different check: eleven Ed25519 signatures and the bindings between discovery, the order, the bank’s statements and the kitchen ticket. The customer’s preserved order, bank statement and kitchen ticket match the other published copies byte for byte.

The bank could confirm payment; the pizzeria still controlled acceptance. The directory helped find the offer and carried no payment authority. These owners completed a shared training purchase while keeping those decisions separate.

## Participant views

Captures from the 3 December 2026 field session, published with installation identifiers masked. The organizer confirmed which Mac belonged to each role.

<div class="milestone-gallery">
<figure class="milestone-frame">
<h3>Customer · waiting for the bank’s reply</h3>
<p class="milestone-device">MacBook Pro M4 Pro · 48 GB</p>
<a href="../../public/assets/milestones/green-21-2-three-macs/01-customer-awaiting-bank.png" aria-label="Open full-size image: Customer · waiting for the bank’s reply"><img src="../../public/assets/milestones/green-21-2-three-macs/01-customer-awaiting-bank.png" width="1280" height="744" alt="Customer view showing a 21.75 GAME EUR basket and an unavailable bank response." loading="lazy" decoding="async"></a>
<figcaption>The customer sees a 21.75 GAME EUR basket and “Bank response unavailable.” Menu revision 2, the world and the basket match the recorded purchase. The order number is visible in the later customer capture. <a href="../../public/assets/milestones/green-21-2-three-macs/01-customer-awaiting-bank.png" aria-label="Open full-size public copy: Customer · waiting for the bank’s reply">Open full-size public copy</a></figcaption>
</figure>
<figure class="milestone-frame">
<h3>Bank · one debit recorded</h3>
<p class="milestone-device">MacBook Pro M5 · 24 GB</p>
<a href="../../public/assets/milestones/green-21-2-three-macs/02-bank-one-debit.png" aria-label="Open full-size image: Bank · one debit recorded"><img src="../../public/assets/milestones/green-21-2-three-macs/02-bank-one-debit.png" width="1280" height="795" alt="Bank view showing one debit, a 0.44 GAME EUR fee and a 21.31 settlement to the pizzeria." loading="lazy" decoding="async"></a>
<figcaption>The bank’s own view shows one debit: 21.75 GAME EUR, with 21.31 for the seller and a 0.44 bank fee. The displayed training-wallet balance is 58.25. This is the bank’s view, not the document disclosed to the merchant. <a href="../../public/assets/milestones/green-21-2-three-macs/02-bank-one-debit.png" aria-label="Open full-size public copy: Bank · one debit recorded">Open full-size public copy</a></figcaption>
</figure>
<figure class="milestone-frame">
<h3>Pizzeria and kitchen · the order is accepted</h3>
<p class="milestone-device">MacBook Pro M3 Pro · 36 GB</p>
<a href="../../public/assets/milestones/green-21-2-three-macs/04-pizzeria-kitchen-ticket.png" aria-label="Open full-size image: Pizzeria and kitchen · the order is accepted"><img src="../../public/assets/milestones/green-21-2-three-macs/04-pizzeria-kitchen-ticket.png" width="2276" height="2194" alt="Pizzeria view showing the published menu, settlement and accepted kitchen ticket for the same order." loading="lazy" decoding="async"></a>
<figcaption>Menu revision 2, the bank settlement and the kitchen ticket are visible to the pizzeria owner. The order and ticket identifiers match the customer’s later capture. The pizzeria and kitchen share one owner. <a href="../../public/assets/milestones/green-21-2-three-macs/04-pizzeria-kitchen-ticket.png" aria-label="Open full-size public copy: Pizzeria and kitchen · the order is accepted">Open full-size public copy</a></figcaption>
</figure>
</div>

<div class="milestone-return-frame"><figure class="milestone-frame">
<h3>Customer · the same kitchen ticket</h3>
<p class="milestone-device">MacBook Pro M4 Pro · 48 GB</p>
<a href="../../public/assets/milestones/green-21-2-three-macs/03-customer-kitchen-ticket.png" aria-label="Open full-size image: Customer · the same kitchen ticket"><img src="../../public/assets/milestones/green-21-2-three-macs/03-customer-kitchen-ticket.png" width="1280" height="736" alt="Customer view showing kitchen acceptance and the same order and ticket identifiers as the pizzeria." loading="lazy" decoding="async"></a>
<figcaption>The customer now sees “Kitchen accepted this order” and the same order and ticket identifiers as the pizzeria. This follow-up completes the view from both ends of the handoff. <a href="../../public/assets/milestones/green-21-2-three-macs/03-customer-kitchen-ticket.png" aria-label="Open full-size public copy: Customer · the same kitchen ticket">Open full-size public copy</a></figcaption>
</figure></div>

## Conditions and scope

- The organizer confirmed the mapping: customer — M4 Pro; bank — M5; pizzeria and kitchen — M3 Pro. Device identity and capture timing are operator evidence, not properties established by the signatures. Exact capture times are not known.
- Funds are simulated, and the record ends at simulated kitchen acceptance. The one-debit count is a local observation; the preserved records do not establish complete bank-ledger coverage.
- No end-to-end OpenTelemetry trace was recorded for this three-Mac session. The nine-call rehearsal and its trace belong to the separate 21.3 experiment.

## Inspect the evidence

<ul class="milestone-evidence">
<li id="source-milestone-source-b528e5d2ecde2b10"><a href="https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/README.md">Green-21-2-field-drs — README</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>e5de896206c72b68a985009ad43a6b15c438df20</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/green-21-2-field-drs/README.md</code></dd>
<dt>SHA-256</dt><dd><code>e82c95fef890087b21adc2a96608f2baf62fc1d72ea3f6a7a4aa3feb9a437df1</code></dd>
<dt>Size</dt><dd>8035 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-fb1113a98581abdf"><a href="https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/verify.mjs">offline signature verifier</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>e5de896206c72b68a985009ad43a6b15c438df20</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/green-21-2-field-drs/verify.mjs</code></dd>
<dt>SHA-256</dt><dd><code>266461acef1c3f77bf25ce87a2893f9e68b32db1a5c6414b74fadcd38e0f9125</code></dd>
<dt>Size</dt><dd>9757 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-8e23cd74821bfee9"><a href="https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/participants/customer/verify.mjs">customer copies verifier</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>e5de896206c72b68a985009ad43a6b15c438df20</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/green-21-2-field-drs/participants/customer/verify.mjs</code></dd>
<dt>SHA-256</dt><dd><code>6c498f2409a4bb1ea2dcc1aed8e8bd406fdf4d876363a1b6596e89e644933e78</code></dd>
<dt>Size</dt><dd>1727 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-e3bf4c243a5f19f2"><a href="https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/NETWORKS.json">attributed network summary</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>e5de896206c72b68a985009ad43a6b15c438df20</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/green-21-2-field-drs/NETWORKS.json</code></dd>
<dt>SHA-256</dt><dd><code>1463ed5ea515eb3fd54ec0a68e679495cf8d7f7c52d0df7168dd74f323843363</code></dd>
<dt>Size</dt><dd>1237 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-c6848455c0114169"><a href="../../public/assets/milestones/green-21-2-three-macs/01-customer-awaiting-bank.png">Customer · waiting for the bank’s reply</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-2-three-macs/01-customer-awaiting-bank.png</code></dd>
<dt>SHA-256</dt><dd><code>12b5f2943bdee599056ed22ffdf4bc09e46d68b325b8b83885cc526e1d96f108</code></dd>
<dt>Size</dt><dd>312447 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-f985f8c13e313593"><a href="../../public/assets/milestones/green-21-2-three-macs/02-bank-one-debit.png">Bank · one debit recorded</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-2-three-macs/02-bank-one-debit.png</code></dd>
<dt>SHA-256</dt><dd><code>176d0ccd4a9de361609c2471fd602b8ca643d22d25a51d675e8ad2a36167cdcf</code></dd>
<dt>Size</dt><dd>341955 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-1ff683e0e54e3161"><a href="../../public/assets/milestones/green-21-2-three-macs/04-pizzeria-kitchen-ticket.png">Pizzeria and kitchen · the order is accepted</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-2-three-macs/04-pizzeria-kitchen-ticket.png</code></dd>
<dt>SHA-256</dt><dd><code>d2937e8fc55ffc4dd0cfd02909dff187ec9a40bced796e391d2c92b521effcb4</code></dd>
<dt>Size</dt><dd>408341 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-f2f08bd4ea0b28b1"><a href="../../public/assets/milestones/green-21-2-three-macs/03-customer-kitchen-ticket.png">Customer · the same kitchen ticket</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-2-three-macs/03-customer-kitchen-ticket.png</code></dd>
<dt>SHA-256</dt><dd><code>1a21533092c5a00e5921278510d1796df9b58b32af21da32d765bd9b87edf66d</code></dd>
<dt>Size</dt><dd>413404 bytes</dd>
</dl></details></li>
</ul>

## Supporting records

- [Self-service rooms prepare the three-participant game](../supporting-records/README.md#green-21-2-local-rooms)

## Continue reading

- [Radiolaria milestones](../README.md)
- [Nine live calls, then the same purchase after restart](../green-21-3-live-questions/README.md)
- [A workshop owner authorises code for a station’s request](../station-workshop-owner-decision/README.md)
