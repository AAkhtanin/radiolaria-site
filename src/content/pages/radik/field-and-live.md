---
id: "radik-field-and-live"
route: "/radik/field-and-live/"
title: "One purchase across independent owners"
visitor_question: "How did two Green Cockpit purchases connect work across independent owners?"
short_answer: "How a menu, a bank payment and a kitchen ticket stayed linked across independent owners in two December experiments."
genre: "Engineering evidence"
sources: ["radik-green-field-and-live","radik-green-21-2-field-purchase","radik-green-21-3-rehearsal"]
related_pages: ["/radik/checkpoints/#field-run-2026-12-03","/radik/checkpoints/#green-21-3-rehearsal","/radik/download/"]
updated_at: "2026-12-03"
---

[Green 21.3-r05 source and citation](/archives/#green-21-3-r05)

## What survived two withdrawals?

The seller changed a price from 7.77 to 6.66 GAME EUR. Once both listings were gone, the buyer could still reopen both signed prices offline. The trial ended at the quote.

[Read the two-Mac field study](/milestones/green-r8-rc3-two-macs/)

Green Cockpit · 3 December 2026

<nav aria-label="Contents" class="guide-actions"><a href="#field">The field purchase</a><a href="#live">Three live answers</a><a href="#trace">Recovery and trace</a></nav>

<h2 id="field">Two experiments, two orders</h2>

<div class="guide-cards green-experiments"><section><h3>21.2 · Three physical Macs</h3><p><strong>21.75 GAME EUR</strong></p><p>One mushroom pizza and three lemonades. The bank recorded a 0.44 fee and 21.31 for the seller.</p><p><strong>11 signatures</strong> verify the links between the discovery, payment and kitchen records.</p><p>The field session retained a local kitchen event. No end-to-end OpenTelemetry trace was recorded.</p></section><section><h3>21.3-r05 · Three installs on one Mac</h3><p><strong>19.25 GAME EUR</strong></p><p>One mushroom pizza and two lemonades. The bank recorded a 0.39 fee and 18.86 for the seller.</p><p><strong>9 live calls</strong> produced three role answers. The purchase left one debit and one kitchen ticket.</p></section></div>

<p>On 3 December 2026, three people joined one room on three physical Macs. The pizzeria published two menu revisions. The customer received a signed FOUND reply for revision 2 from the external directory (DRS). Its pointer and content hash identify the menu used by the order. The bank recorded payment. The kitchen signed its own ticket for that order. The customer’s exported order, bank statement and ticket matched the other copies byte for byte. <a href="https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/README.md">Inspect the field records</a></p>

<h2 id="live">What the models answered</h2>

<p>In Green Cockpit 21.3 each owner authorized one question. The Orchestrator, Architect and Critic each completed a call on that question. These excerpts come from the three saved, verified answers.</p>

<article><h3>Pizzeria · set a price</h3><div><blockquote>“I recommend keeping the mushroom pizza at 14.25 GAME EUR.”</blockquote><p>The owner reviewed the recommendation and signed menu revision 3. The customer then read the new revision.</p></div></article>

<article><h3>Bank · explain the fee</h3><div><blockquote>“If the bank rounds the fee to the nearest minor unit with halves rounded up, the fee is 0.44 GAME EUR and net settlement is 21.31 GAME EUR.”</blockquote><p>The bank was asked about a hypothetical 21.75 sale. For the actual 19.25 purchase, the ledger shows a 0.39 fee and 18.86 for the seller.</p></div></article>

<article><h3>Customer · stay within budget</h3><div><blockquote>“You can add 2 whole lemonades and have 0.75 GAME EUR left.”</blockquote><p>One mushroom pizza cost 14.25 and each lemonade 2.50. The proposal totalled 19.25 against a budget of 20.00. The customer confirmed that basket. The 0.75 was unused question budget. The bank balance after the purchase was 60.75 GAME EUR.</p></div></article>

<h2 id="trace">Recovering the original payment</h2>

<p>The first bank reply was lost. Green Cockpit read the original payment result and the kitchen issued one ticket. After a full restart the bank still showed one debit and the customer’s account held 60.75 GAME EUR. The purchase trace downloaded from history matched the first export byte for byte.</p>

<p><strong>What the trace shows.</strong> The bank’s posting and reconciliation spans share an order ID and a document hash. The two exports are byte-identical. The run report records one debit and one kitchen ticket after restart.</p>
<p><code>bank.post.handle</code> · <code>bank.reconcile.handle</code> · <code>radik.order.id</code> · <code>radik.signed.document.sha256</code></p>
<p><a data-direct-source href="https://raw.githubusercontent.com/AAkhtanin/radiolaria-radik/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/REPORT.xml">Run report (XML)</a> · <a href="/assets/milestones/green-21-3-live-questions/purchase-original.otlp.json">Original OTLP export</a> · <a href="/assets/milestones/green-21-3-live-questions/purchase-after_restart.otlp.json">OTLP export after restart</a> · <a href="/milestones/green-21-3-live-questions/trace/">Explore the 18 spans</a>. The client observed its directory request. No separate DRS server span was recorded.</p>

<details><summary>Inspect the 18 recorded spans by operation</summary><table><thead><tr><th scope="col">Operation</th><th scope="col">Count</th></tr></thead><tbody>
<tr><td><code>bank.post</code></td><td>1</td></tr>
<tr><td><code>bank.post.handle</code></td><td>1</td></tr>
<tr><td><code>bank.reconcile</code></td><td>1</td></tr>
<tr><td><code>bank.reconcile.handle</code></td><td>1</td></tr>
<tr><td><code>cart.review</code></td><td>1</td></tr>
<tr><td><code>drs.discover</code></td><td>5</td></tr>
<tr><td><code>kitchen.request</code></td><td>1</td></tr>
<tr><td><code>kitchen.request.handle</code></td><td>1</td></tr>
<tr><td><code>kitchen.request_ticket</code></td><td>1</td></tr>
<tr><td><code>menu.read</code></td><td>2</td></tr>
<tr><td><code>payment.confirm</code></td><td>1</td></tr>
<tr><td><code>payment.read_original</code></td><td>1</td></tr>
<tr><td><code>purchase</code></td><td>1</td></tr>
</tbody></table></details>

<h2 id="how-we-repeat-the-work">How we repeat the work</h2>

<p>The field run establishes the route used by those participants and networks. Three independent installations let engineers repeat application changes on one Mac while keeping the owners, their approvals and their records separate. A change to transport, guest installation or account sign-in is a reason to repeat the corresponding field check.</p>

<a href="https://gitlab.com/radiolaria/radik/-/raw/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/downloads/RADIK_21_2_FIELD_DRS_TRACE_20261203_V2.zip?inline=false">Download the original 21.2 evidence</a> · <a href="https://gitlab.com/radiolaria/radik/-/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/README.md">Read the 21.3 release guide</a>

[Three-Mac field milestone](/milestones/green-21-2-three-macs/) · [Published walkthrough](https://gitlab.com/radiolaria/radik/-/blob/d45533dfb1a15542032ce5201af0b181abcce328/docs/public/evidence/green-field-and-live/README.md) · [Download presentation ZIP](https://gitlab.com/radiolaria/radik/-/raw/d45533dfb1a15542032ce5201af0b181abcce328/docs/public/evidence/green-field-and-live/downloads/Green_Field_and_Live_EN.zip?inline=false) · [Download and first launch](/radik/download/).
