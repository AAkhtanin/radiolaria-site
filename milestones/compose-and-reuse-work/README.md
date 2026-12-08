# A task continues with retained work and reusable capabilities

Work gained a common way to compose other work and continue with results already produced. In a finite example, a missing pure capability was created, examined and used in the same task. A later request found it in local memory and admitted it again for current use.

Visitor question: What does this record show?

Genre: milestone. Website explanation · Updated 2026-12-04.

Published / closed: 2026-09-11 · Core

**Retained work · finite PURE capabilities · local reuse**

## What happened

A useful task often needs several pieces of work and must continue after some of them have already completed. The U1–U4 implementation supplied a common way to compose those pieces, consume their actual returned fields and preserve completed results across a continuation.

The local owner reviewed an action after its required inputs existed. A continuation revised the same task from its intermediate results instead of replaying effects that had already happened. Native nonpayment actions and the legacy payment path retained the same lifecycle rules while keeping their operations distinct.

A separate finite example addressed a missing pure capability. The capability was generated, examined and consumed in the same task, then stored in local DRS. Later retrieval required current admission again; the warm path did not call the generator.

The accepted profile was deliberately narrow: pure integer computation on Wasmtime 48 and macOS arm64, without WASI or world I/O, with 256 actual u8-domain trials per admission. This demonstrates bounded composition and local reuse, not arbitrary-program certification, a free-text planner or federation between DRS installations.

## Conditions and scope

- Controlled proposals, zero project model/real adapter calls in the reviewed lane.
- Wasmtime48/macOS arm64, no WASI/world I/O; not arbitrary software certification.
- Local DRS is not a demonstrated federation; U1–U4 is not a new architectural Gate.

## Inspect the evidence

<ul class="milestone-evidence">
<li id="source-milestone-source-dab4673270bc6779"><a href="https://gitlab.com/radiolaria/radiolaria-os/-/blob/0012aa19568e852d68498813a90a1f8854e09fb2/docs/common_action_and_dynamic_composition_checkpoint_v01.md">Common action and dynamic composition checkpoint v01</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>0012aa19568e852d68498813a90a1f8854e09fb2</code></dd>
<dt>Path</dt><dd><code>docs/common_action_and_dynamic_composition_checkpoint_v01.md</code></dd>
<dt>SHA-256</dt><dd><code>fd708a885e0635e9f82bb8baad212f9cbd6db363888a8ae380893a718201e5e9</code></dd>
<dt>Size</dt><dd>24546 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-e1dc767a1a9f8120"><a href="https://gitlab.com/radiolaria/radiolaria-os/-/blob/0012aa19568e852d68498813a90a1f8854e09fb2/docs/common_action_and_dynamic_composition_contract_v01.md">Common action and dynamic composition contract v01</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>0012aa19568e852d68498813a90a1f8854e09fb2</code></dd>
<dt>Path</dt><dd><code>docs/common_action_and_dynamic_composition_contract_v01.md</code></dd>
<dt>SHA-256</dt><dd><code>7f747d14065c11e6194fce94aabcd107693e7d27cd75c5558c37cef0a0a3092d</code></dd>
<dt>Size</dt><dd>89306 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-bc5391ded52ae803"><a href="https://gitlab.com/radiolaria/radiolaria-os/-/blob/0012aa19568e852d68498813a90a1f8854e09fb2/tests/test_work_composition_v01.py">Test work composition v01.py</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>0012aa19568e852d68498813a90a1f8854e09fb2</code></dd>
<dt>Path</dt><dd><code>tests/test_work_composition_v01.py</code></dd>
<dt>SHA-256</dt><dd><code>aa83388fd756a34442e836a0830226fd44fc38362561c40a6d222ad3a6de87bc</code></dd>
<dt>Size</dt><dd>131755 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-47c43e5db6c94204"><a href="https://gitlab.com/radiolaria/radiolaria-os/-/blob/0012aa19568e852d68498813a90a1f8854e09fb2/hedgehog/capability_admission_v01.py">Capability admission v01.py</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>0012aa19568e852d68498813a90a1f8854e09fb2</code></dd>
<dt>Path</dt><dd><code>hedgehog/capability_admission_v01.py</code></dd>
<dt>SHA-256</dt><dd><code>2261347c11f7535522653f0a2e301bed69cbbc5e0ef737bc4a37d2b9954b0cda</code></dd>
<dt>Size</dt><dd>18116 bytes</dd>
</dl></details></li>
<li id="source-milestone-source-bedde9b23570d7a0"><a href="https://gitlab.com/radiolaria/radiolaria-os/-/blob/0012aa19568e852d68498813a90a1f8854e09fb2/hedgehog/capability_memory_binding_v01.py">Capability memory binding v01.py</a> <span>Pinned publication source</span>
<details><summary>Source identity</summary><dl>
<dt>Commit</dt><dd><code>0012aa19568e852d68498813a90a1f8854e09fb2</code></dd>
<dt>Path</dt><dd><code>hedgehog/capability_memory_binding_v01.py</code></dd>
<dt>SHA-256</dt><dd><code>6e4f2ca3be12a1e9a93d7b59318d9a6ba90ea6f43bbd9bccc81d8bdefe1b1b79</code></dd>
<dt>Size</dt><dd>31977 bytes</dd>
</dl></details></li>
</ul>

## Continue reading

- [Radiolaria milestones](../README.md)
- [Preferences change the choice; renewal needs fresh consent](../testflix-current-consent/README.md)
- [Reuse useful work and recompute what changed](../reuse-recheck-and-continue/README.md)
