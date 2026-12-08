# A model-selected basket becomes one authorised purchase

Three live customer-role calls produced a checked basket. A separate purchase decision led to one bank debit and one kitchen ticket; reading the original bank record resolved a withheld reply.

Visitor question: What does this record show?

Genre: milestone. Website explanation · Updated 2026-12-04.

Experiment: 2026-12-02 · Radik

**One Mac · three participant installations · local Linux DRS · training funds**

## What happened

The customer wanted one mushroom pizza to share among three people and a lemonade each, within a budget of 23 GAME EUR. The model selected the items and quantities. Native work checked their prices against menu revision 3, and the receiving participant checked the transferred basket again.

The checked basket cost 22.10 GAME EUR. Accepting an answer did not purchase it: the customer separately authorised that exact proposal. The bank recorded a 22.10 debit, allocated 21.66 to the merchant and 0.44 as its fee. The kitchen then issued its own ticket for the same order.

The run also withheld the bank acknowledgement. The customer recovered the original signed outcome instead of starting another payment. Reopening the participant interfaces showed the same order, one debit and one ticket. A separately tested 31.70 basket did not inherit permission to buy the 22.10 basket.

This checkpoint connects a useful model product to a bounded action across distinct participants. Its evidence records the request and returned cart, native checks, review, signed transfer, purchase mandate and final outcomes. The successful run used three customer-role calls; four earlier calls remain separately accounted for.

## Conditions and scope

- The installations and loopback peers ran on one developer-controlled Mac; the Linux DRS ran in Docker Desktop on that Mac.
- UI/history reopening is recorded. A full bank and kitchen service restart, public-VPS checkout and independent second operator were not established by this run.
- The archive verifier inspects retained evidence. Starting the packaged training game runs a separate controlled 67.00 scenario.

## Inspect the evidence

<ul class="milestone-evidence">
<li id="source-milestone-source-d9cb67b675bc5b7f"><a href="https://gitlab.com/radiolaria/radik/-/blob/9120bd9f11681d6d18b78dd8b9d956e894f6b8d1/docs/public/evidence/network-19-typed-cart/README.md">Network-19-typed-cart — README</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>9120bd9f11681d6d18b78dd8b9d956e894f6b8d1</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/network-19-typed-cart/README.md</code></dd>
<dt>SHA-256</dt><dd><code>5920b893f11fb9ef16bb53baa1222b886c0747f4c7540da26010816e189ff4bc</code></dd>
<dt>Size</dt><dd>8987 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-630e072ea39fa244"><a href="https://gitlab.com/radiolaria/radik/-/blob/9120bd9f11681d6d18b78dd8b9d956e894f6b8d1/docs/public/evidence/network-19-typed-cart/PUBLICATION.json">source, build and archive identities</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>9120bd9f11681d6d18b78dd8b9d956e894f6b8d1</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/network-19-typed-cart/PUBLICATION.json</code></dd>
<dt>SHA-256</dt><dd><code>865efbb36cf7ed107180d42311156e996e5eb4ce1d736972021d13e4f39e14ee</code></dd>
<dt>Size</dt><dd>5332 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-0655a39efe8bba76"><a href="https://gitlab.com/radiolaria/radik/-/blob/9120bd9f11681d6d18b78dd8b9d956e894f6b8d1/docs/public/evidence/network-19-typed-cart/EVIDENCE_MAP.md">claim map</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>9120bd9f11681d6d18b78dd8b9d956e894f6b8d1</code></dd>
<dt>Path</dt><dd><code>docs/public/evidence/network-19-typed-cart/EVIDENCE_MAP.md</code></dd>
<dt>SHA-256</dt><dd><code>7afd45376c2b122be0b68787e4dec6643140457074c59a9bf0278ae22743ce6f</code></dd>
<dt>Size</dt><dd>5394 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-f9ea9171d6ca4280"><a href="https://gitlab.com/radiolaria/radik/-/blob/9842ca5f930a864c8fdb49733fd389b9ced826e8/source/network-19/README.md">accepted source</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>9842ca5f930a864c8fdb49733fd389b9ced826e8</code></dd>
<dt>Path</dt><dd><code>source/network-19/README.md</code></dd>
<dt>SHA-256</dt><dd><code>92630f353d476e99c5d90383dfbcec034a3c1b0eff5c028936021848e06f55e7</code></dd>
<dt>Size</dt><dd>1785 bytes</dd>
</dl></details></li>
</ul>

## Continue reading

- [Radiolaria milestones](../README.md)
- [A guest joins a shared world, then loses access when revoked](../green-guest-rehearsal/README.md)
- [A bank-authored tariff becomes part of a settled sale](../radik-bank-authored-tariff/README.md)
