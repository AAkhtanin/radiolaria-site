---
id: "supplier"
route: "/demonstrations/supplier/"
title: "One supplier was blocked. Permitted work still continued."
visitor_question: "Can procurement make useful progress while part of the evidence remains unresolved?"
short_answer: "Corrected evidence opened Supplier A’s payment path. Separate approval allowed one bounded mock payment; Supplier B stayed BLOCKED, the shipment HELD and the overall business outcome MIXED."
sources: ["t2-supplier-report", "t2-supplier-index", "t2-domain-ledger", "t2-two-domain"]
related_pages: ["/demonstrations/airline/", "/demonstrations/workspace/", "/demonstrations/testflix/", "/understand/one-kernel/", "/research/geometry/"]
task: "Review B2B Water Filter procurement, inventory, supplier, contract, invoice and bank conditions; perform only the separately approved mock scope."
roles: ["Human approving Supplier A scope", "Local Root retaining action decisions", "Gemini 2.5 Flash in six semantic duties", "Warehouse, legal, accounting, supplier and bank-policy evidence branches", "Local validators and mock Bank Corridor"]
observed_result: "Supplier A mock path PASS; Supplier B BLOCKED; shipment HELD; overall business outcome MIXED."
case_identity: "Supplier S1; full_wow_v1_2_manual_live_multillm_fractal_trace_v01; execution head e1fe7bfc44fe482814b1957840b6d8c434cad5c6"
source_basis: ["t2-supplier-report", "t2-supplier-index"]
limits: ["Six historical live model calls in S1; later deterministic probes are distinct", "No real payment or shipment release", "Public summaries do not establish a separately named Root instance for every evidence branch", "Atlas/G36 learner profiles are not retroactively part of this run"]
updated_at: "2026-10-02"
genre: "demonstration"
---

A Water Filter procurement task has several unresolved parts. Correcting the evidence makes Supplier A ready for review, while Supplier B's problems remain. The person can approve A's limited payment scope without declaring the whole order ready.

That approved mock payment path completes. Supplier B stays blocked and the shipment stays held. The useful result is progress on the permitted part of the task, with the unfinished business outcome still visible.

Six historical Gemini 2.5 Flash calls inform the evidence review. Correction, owner approval and mock execution are distinct steps; no real payment or shipment release is claimed.

## A procurement task with several unfinished parts

A Water Filter B2B procurement request brings together warehouse inventory, supplier availability, contract and insurance status, invoice reconciliation and bank policy. The task is useful only if it can distinguish what may proceed from what still lacks a basis.

**Supplier Water Filter · 6 Gemini 2.5 Flash calls · Supplier A mock path completed · shipment held.** The [public-safe S1 report](https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/evidence/two_domain_all_real_sealed_evidence_program_v01/supplier_water_filter/supplier_safe_execution_report_v01.json) records a technical PASS alongside a business outcome of MIXED. These labels answer different questions.

## Correct the evidence, then obtain permission

| Stage | Changed basis and recorded consequence |
| --- | --- |
| Before: S-N1 | Inventory shortage, legal/insurance deficiencies and Supplier B invoice or delay issues remain visible. Root is `NOT_READY`; A awaits correction, B is `BLOCKED`, shipment `HELD`. |
| Correction: S-C1 | Revised evidence triggers fresh validation. A reaches `SUPPLIER_A_SCOPED_REVIEW_READY`; no action packet or payment receipt exists yet. |
| Approval: S-P1 | Explicit human approval covers Supplier A only. Root creates a scoped packet after amount, beneficiary, policy, adapter, expiry and forbidden-scope checks. |
| Execution: S-P2 | The bounded mock Bank Corridor validates intent, consent, order and terminal receipt; Supplier A is `PASS`. |
| After: S-M1 | Overall outcome is `MIXED`; Supplier B remains `BLOCKED`, shipment `HELD`, receipt `EVIDENCE_ONLY`. |

Corrected information does not replace approval. The previous Root final remains historical evidence; new facts initiate new validation and a scoped decision. The permitted path is useful precisely because it does not require pretending that the rest of the order is ready.

## Six semantic duties inform the local review

| Model duty | Supplied meaning and downstream use |
| --- | --- |
| Top-level orchestrator | Selects evidence branches for inventory, suppliers, legal, accounting, banks and merge review |
| Semantic architect | Proposes validation obligations and a candidate result for parent/Root review |
| Legal extractor | Interprets contract or insurance evidence in the legal branch |
| Accounting explainer | Interprets invoice and purchase-order mismatch |
| Supplier B note interpreter | Keeps an unstructured supplier statement within an advisory evidence boundary |
| Bank policy reviewer | Provides policy interpretation to the bounded bank branch |

The model is `gemini-2.5-flash`. S1 records six provider calls, six completions and six locally passing actor validations, with no retry or fallback. Runtime canonicalizes proposals, validators check the evidence and Root decides. Warehouse, legal and accounting branches are not thereby six independent Roots.

The report stores the safe actor summaries as JSON strings. Decoding `/actor_safe_summaries/0` reveals `/selected_branch_ids`; the architect at index 1 returns `/source_route_id` matching the orchestrator's proposal and the candidate recommendation `/root_recommendation="needs_more_evidence"`. The corresponding executed progression is recorded in `/scenarios`, rather than inferred from successful model JSON alone.

## The consumer performs only the approved part

The exact scenario sequence is in [the public evidence index](https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/evidence/two_domain_all_real_sealed_evidence_program_v01/supplier_water_filter/supplier_safe_evidence_index_v01.json) at publication ref `800f38c3407b3f4ec93dc943c977ffeecb614881`. Its selected saved fields show the difference between readiness and execution:

```text
/scenario_rows/2/packet_status = ABSENT
/scenario_rows/3/packet_status = ROOT_CREATED_SCOPED
/scenario_rows/4/corridor_status = PASS
/scenario_rows/4/receipt_status = EVIDENCE_ONLY
```

S-P2's actual consumer is the mock Bank Corridor: validated mock payment intent, mock consent, mock payment order and terminal mock receipt. It completes one permitted branch without releasing the shipment. The report records one Corridor execution and one Root-created action packet; `real_payment_executed=false` and `real_shipment_released=false` remain explicit.

<!-- claim-cards -->

## A refusal has a useful neighbour

S-F1 removes human approval and records `NO_ACTION_APPROVAL`, a rejected packet and Supplier A `NOT_EXECUTED`. Its lawful neighbour is S-P1 followed by S-P2. S-F2 changes packet/Corridor scope; S-F3 tries to turn a receipt into new permission. Those probes retain their own deterministic classifications and do not add live calls to S1.

The [Incident Atlas](/research/incident-atlas/) and later Supplier learning profiles have separate evidence identities. Their experience consumers are not silently added to this six-call historical execution.

## Read the presentation and exact scenario map

The [two-domain master presentation](https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/two_domain_master_v01/hedgehog_os_two_domain_master_showcase_v01.pdf) covers Airline and Supplier. Its [source ledger](https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/two_domain_master_v01/hedgehog_os_two_domain_master_showcase_sources_v01.json) points to the S1 report and nine-row scenario index. No dedicated original Supplier domain XML was established here; the small site reader is a new focus assembled from these public sources.

## This is the same kernel

[Workspace](/demonstrations/workspace/) retains useful photograph work when an optional resource disappears. Supplier preserves an approved business branch while other branches remain blocked. [Testflix](/demonstrations/testflix/) likewise requires fresh consent when conditions change. [Airline](/demonstrations/airline/) shows explicitly independent owner finals; do not infer that every Supplier evidence branch has that ownership structure. See the [one-kernel map](/understand/one-kernel/) and [Geometry](/research/geometry/) for the shared relations and their distinct profiles.
