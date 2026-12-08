# One purchase, eighteen recorded spans

Follow the saved purchase from the customer to the bank and kitchen.

Visitor question: What does this record show?

Genre: milestone. Website explanation · Updated 2026-12-04.

## Recorded purchase spans

Start is relative to the earliest start recorded in the export, `1796308252271484000` Unix nanoseconds. These are observations from one purchase. The client recorded its directory request. The export has no separate directory-service (DRS) server span and does not include the nine earlier model calls. Use the timings to follow this purchase; they do not establish performance across runs.

<div class="milestone-filter" data-milestone-filter hidden>
<div role="group" aria-label="Filter spans"><button type="button" data-filter="All" aria-pressed="true">All <span>18</span></button><button type="button" data-filter="Customer" aria-pressed="false">Customer <span>15</span></button><button type="button" data-filter="Bank" aria-pressed="false">Bank <span>2</span></button><button type="button" data-filter="Kitchen" aria-pressed="false">Kitchen <span>1</span></button></div>
<p role="status" aria-live="polite">18 spans</p>
</div>

<div class="table-scroll milestone-trace" role="region" tabindex="0" aria-label="Recorded purchase spans">
<table><caption>All 18 purchase spans</caption><thead><tr><th scope="col">Operation</th><th scope="col">Service</th><th scope="col">Span ID</th><th scope="col">Parent span ID</th><th scope="col">Start (s)</th><th scope="col">Duration (ms)</th></tr></thead>
<tbody>
<tr data-filter-item="Customer"><td>purchase</td><td>Customer</td><td><code>9fba89c56a2f7bfd</code></td><td>—</td><td>0.000000</td><td>953246.671</td></tr>
<tr data-filter-item="Customer"><td>menu.read</td><td>Customer</td><td><code>3b32e3a609ebc7d2</code></td><td><code>9fba89c56a2f7bfd</code></td><td>7.298800</td><td>1115.282</td></tr>
<tr data-filter-item="Customer"><td>drs.discover</td><td>Customer</td><td><code>8f3ac11a91a848ae</code></td><td><code>3b32e3a609ebc7d2</code></td><td>7.302335</td><td>288.357</td></tr>
<tr data-filter-item="Customer"><td>menu.read</td><td>Customer</td><td><code>79ae35afa79c9ae1</code></td><td><code>9fba89c56a2f7bfd</code></td><td>358.116623</td><td>1101.619</td></tr>
<tr data-filter-item="Customer"><td>drs.discover</td><td>Customer</td><td><code>bdb84278be2dbc2f</code></td><td><code>79ae35afa79c9ae1</code></td><td>358.122009</td><td>273.048</td></tr>
<tr data-filter-item="Customer"><td>cart.review</td><td>Customer</td><td><code>bc8b3e167bddf8a5</code></td><td><code>9fba89c56a2f7bfd</code></td><td>712.502114</td><td>1671.618</td></tr>
<tr data-filter-item="Customer"><td>drs.discover</td><td>Customer</td><td><code>d680d6513f6f8c8f</code></td><td><code>bc8b3e167bddf8a5</code></td><td>712.506519</td><td>283.021</td></tr>
<tr data-filter-item="Customer"><td>drs.discover</td><td>Customer</td><td><code>c9f42b54b9044c44</code></td><td><code>bc8b3e167bddf8a5</code></td><td>713.602043</td><td>265.752</td></tr>
<tr data-filter-item="Customer"><td>payment.confirm</td><td>Customer</td><td><code>5a5e264ba8cd0d64</code></td><td><code>9fba89c56a2f7bfd</code></td><td>886.809399</td><td>7304.417</td></tr>
<tr data-filter-item="Customer"><td>drs.discover</td><td>Customer</td><td><code>88eb9380102c041b</code></td><td><code>5a5e264ba8cd0d64</code></td><td>886.817316</td><td>370.863</td></tr>
<tr data-filter-item="Customer"><td>bank.post</td><td>Customer</td><td><code>e4e8bb2405b1dd8b</code></td><td><code>5a5e264ba8cd0d64</code></td><td>889.234906</td><td>4877.949</td></tr>
<tr data-filter-item="Bank"><td>bank.post.handle</td><td>Bank</td><td><code>116ba304049b6789</code></td><td><code>e4e8bb2405b1dd8b</code></td><td>889.330457</td><td>4738.915</td></tr>
<tr data-filter-item="Customer"><td>payment.read_original</td><td>Customer</td><td><code>180c90def1ca28a3</code></td><td><code>9fba89c56a2f7bfd</code></td><td>934.485448</td><td>403.072</td></tr>
<tr data-filter-item="Customer"><td>bank.reconcile</td><td>Customer</td><td><code>e16fbb5e39ce5df3</code></td><td><code>180c90def1ca28a3</code></td><td>934.748999</td><td>138.742</td></tr>
<tr data-filter-item="Bank"><td>bank.reconcile.handle</td><td>Bank</td><td><code>135f9ece6886ecae</code></td><td><code>e16fbb5e39ce5df3</code></td><td>934.799262</td><td>34.990</td></tr>
<tr data-filter-item="Customer"><td>kitchen.request_ticket</td><td>Customer</td><td><code>2f711ed5a34e4d66</code></td><td><code>9fba89c56a2f7bfd</code></td><td>951.906130</td><td>1340.207</td></tr>
<tr data-filter-item="Customer"><td>kitchen.request</td><td>Customer</td><td><code>b026f98873317824</code></td><td><code>2f711ed5a34e4d66</code></td><td>952.183758</td><td>1058.110</td></tr>
<tr data-filter-item="Kitchen"><td>kitchen.request.handle</td><td>Kitchen</td><td><code>6514ce0b7ecf8b79</code></td><td><code>b026f98873317824</code></td><td>952.275941</td><td>911.572</td></tr>
</tbody></table>
</div>

[Original OTLP export](../../../public/assets/milestones/green-21-3-live-questions/purchase-original.otlp.json) · [OTLP export after restart](../../../public/assets/milestones/green-21-3-live-questions/purchase-after_restart.otlp.json). The exports match in all 8,612 bytes. The historical report records the restart.

## Source identity

<ul class="milestone-evidence">
<li id="source-milestone-source-e3a861bbc98ebcc8"><a href="../../../public/assets/milestones/green-21-3-live-questions/purchase-original.otlp.json">Purchase trace — original</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-3-live-questions/purchase-original.otlp.json</code></dd>
<dt>SHA-256</dt><dd><code>da006b3d8d36d3f37508c7040ae9dbfad8971043e139be50c3aab51967dce753</code></dd>
<dt>Size</dt><dd>8612 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-579822df2c0ffa05"><a href="../../../public/assets/milestones/green-21-3-live-questions/purchase-after_restart.otlp.json">Purchase trace — after restart</a> <span>Supplied record · received 4 December 2026</span>
<details><summary>Source identity</summary><dl>

<dt>Path</dt><dd><code>/assets/milestones/green-21-3-live-questions/purchase-after_restart.otlp.json</code></dd>
<dt>SHA-256</dt><dd><code>da006b3d8d36d3f37508c7040ae9dbfad8971043e139be50c3aab51967dce753</code></dd>
<dt>Size</dt><dd>8612 bytes</dd>
</dl></details></li>
</ul>

## Continue reading

- [Nine live calls, then the same purchase after restart](../README.md)
- [Radiolaria milestones](../../README.md)
