---
id: "external-drs"
route: "/demonstrations/external-drs/"
title: "Another owner's result became a checked local input."
visitor_question: "Can I use another owner's evidence while keeping my own decision and its history?"
short_answer: "A checked result from another owner changed the receiving calculation from 96 to 102 while its local limit stayed 100. Revocation later blocked current use; recorded history remained readable after the tested restart."
genre: "demonstration"
sources: [t2-drs-dossier, t2-drs-r1, t2-drs-r2, t2-drs-terminal, t2-drs-rollback, t2-drs-code, t2-shared-evidence-contract, t2-football-producer, t2-football-body, t2-football-context, t2-football-consumer, t2-gate5-reader-index]
related_pages: [/demonstrations/football/, /demonstrations/testflix/, /demonstrations/sentinel/, /understand/one-kernel/, /research/geometry/]
updated_at: '2026-10-02'
task: "Find a relevant external result, obtain an allowed body, check its current applicability and use it in a local calculation without inheriting the publisher's authority."
roles: [Source owner and native producer Work, Requesting owner and local consumer Work, Separate local Roots, Persisted LocalDRS pointer index, Signed release and authenticated STATUS checks, Controlled peer processes and independent examiner]
observed_result: "G52 calibration changed the local result from 96 to 102 under the same limit 100; revoked status survived the tested requester restart. G54D1 separately records producer E → published B → checked C → actual requester Work."
case_identity: "G52 lifecycle calibration, G54C representation probe and G54D1 football are separate finite profiles."
source_basis: [t2-drs-r1, t2-drs-r2, t2-drs-terminal, t2-drs-rollback, t2-football-body, t2-football-context, t2-football-consumer]
limits: [Controlled numerical observations and pinned test identities, Two-process inherited-pipe exchange rather than a deployed global network, No production identity or global discovery claim, Historical signature records do not restore current authority, Restart scope does not cover whole-machine rollback or power-loss recovery]
---

One owner computes a correction from its observations. Another owner uses that checked result with its own readings and limit. When the source correction changes, the receiving result changes from 96 to 102 and calls for review; the receiving owner still decides locally.

The exchange adds context in stages: a computed result, a published body with its provenance, then a checked context for this recipient and use. That last context becomes input to actual local work. The exact E, B and C records below make the chain inspectable.

The recorded profile uses two local processes and controlled numerical observations. A later revocation blocks current use while history survives the tested requester restart; this is not a claim of a deployed global network or whole-machine rollback recovery.

[Read with your assistant: focus XML](/downloads/cases/RADIOLARIA_SITE_FOCUS_EXTERNAL_DRS_V01.xml) · [Plain text](/downloads/cases/RADIOLARIA_SITE_FOCUS_EXTERNAL_DRS_V01.txt)

## The receiving calculation changed from 96 to 102

Owner A has a reference value of 100 and three observations. Owner B has its own readings, `[103,106,109]`, and its own assessment limit, 100. A computes a correction; B receives a permitted, checked fragment and applies it through typed local Work.

**Before:** A's observations `[110,110,110]` yield correction −10. B's mean is 106, so its corrected result is 96, within its reference limit. **Change:** a new source revision uses `[104,104,104]`, yielding correction −4. **After:** B's readings and local limit remain the same, but its result becomes 102 and its assessment becomes `REVIEW_REQUIRED`.

These exact selected fields are from `source/g52/evidence/lifecycle_06/B/r1/accepted.json` and `r2/accepted.json` under [Gate 5 at immutable publication ref 800f38c3407b3f4ec93dc943c977ffeecb614881][g5]:

| Selector | Revision 1 | Revision 2 |
| --- | --- | --- |
| `/work/inputs/offset_num` | −10 | −4 |
| `/work/inputs/readings` | `[103,106,109]` | `[103,106,109]` |
| `/work/outputs/corrected_num` | 96 | 102 |
| `/claim/limit` | 100 | 100 |
| `/claim/assessment` | WITHIN_REFERENCE_LIMIT | REVIEW_REQUIRED |

The recorded `/claim/work_result_ref` binds each report to its actual Work result. This is causal consumption: imported information changes the receiving calculation. Accepting the faithful second report does not declare 102 within the limit. The first result stays historical; it is not edited into the second. This G52 profile uses controlled numerical observations, not a physical sensor installation or an LLM calibration role.

## An address starts the exchange; it does not grant the body

DRS organizes addressable relations among material, provenance, time, conflicts and possible reuse. A pointer helps a task locate a relevant object; detailed material can remain with its owner. In the recorded G52 lifecycle, B has a persisted LocalDRS lookup before receiving the body.

The next steps have separate grounds. B's local policy and Root review govern requesting the material. A authenticates the request and decides whether to disclose the body to that requester and use. B then checks whether the received material is applicable to its own current task. A source signature does not replace any of those local decisions.

The peers are separate processes with local state, keys and Root reviews, exchanging signed messages over inherited operating-system pipes. Pinned identities come from the declared test trust configuration. This is an implemented bounded exchange. Global discovery, internet-wide trust infrastructure and production identity remain beyond its scope.

## E becomes B, then C, then a consumer's input

The [shared evidence contract][contract] names three causally different objects:

| Object | What it contains | Why it exists at this stage |
| --- | --- | --- |
| E | The producer Work's result | The computation has completed |
| B | E plus publication, source, Work, review and time references | Completed Work can now be reviewed and published |
| C | B plus checked current status and local request context | The recipient has obtained evidence needed for this use |

An earlier producer result cannot contain the identity of its future review. A published body cannot already know a later status observation. The preservation rule concerns the embedded result and causal links, not byte equality of E, B and C.

The [Football main capture](/demonstrations/football/) demonstrates the chain with a second content profile. At `source/g54d1/SUPERVISOR_EVIDENCE/p7_candidate_f779b790/worker/`, the producer's decoded `publisher/evidence/shift/venue_work.json#/outputs/offer_json` equals `publisher/evidence/shift/offer_body.json#/offer`. The requester context's `/body` equals that whole published body. Finally, the requester's decoded `requester/evidence/shift/requester_work.json#/inputs/offer_json` equals the whole checked context C. Its decoded output reports `OFFER_READY`, total 6300 minor EUR and zero dispatch or mutations.

These are separate inspected files with an actual downstream consumer. The distinct G54C numerical probe isolates the representation contract; it is not counted as another two-peer exchange or booking.

## Authenticated STATUS still needs to permit current use

Source freshness and status freshness answer different questions. The finite source interval ends at the earliest of its declared end, creation plus TTL, and observation plus maximum permitted age. A late local ingestion does not refresh an old measurement. STATUS separately binds the pointer, publisher, requester, request revision and nonce. In this reference its checked interval is at most sixty seconds.

The distinction between authentication and applicability is explicit in [gate5_contracts_v01.py, lines 328–331][code], at the same immutable ref:

```python
def check_status(envelope, pointer, request, policy, now, history):
    key,entry=authenticate_status(envelope,pointer,request,policy,now,history)
    require(entry['state']=='ACTIVE','status_not_active')
    return key,entry
```

A correctly signed revocation is useful evidence that the source must no longer be used. Authenticating it is not the same as approving use. The source's read/disclosure permission is also distinct from permission for a subsequent business action.

## Revocation stops use while history survives restart

In G52's [terminal observation][terminal], `/status/value/entry/state` is `REVOKED`. The receiver authenticates and persists that status before refusing further current use. Its high-water record belongs to the specific publisher, pointer and status stream.

The requester process then exits and is reaped while the publisher remains alive. A new requester loads the existing index, budgets, imports and history under the declared bootstrap. Replaying the older signed ACTIVE response is refused: [restart_old_active.json][rollback] records `/reason: status_rollback`. A lawful new source revision has its own pointer/status stream and can support new reviewed work.

The published lifecycle also preserves three ordinary historical queries, each with a fresh local read review, zero remote sends and zero new Work. The narrower supplied verifier makes no new Root decisions. Neither operation reactivates the source. This proves the recorded persisted restart behavior; it does not cover rolling back an entire machine snapshot or untested power-loss recovery.

## Inspect the selected evidence

<!-- claim-cards -->

The [External DRS dossier][dossier] distinguishes G52 exchange and restart, G54C contract checks and G54D1 Football. [Presentation PDF][pdf] · [Technical appendix PDF][appendix] · [Original external_drs.xml][reader] (111,568 bytes). The [Reader index][index] identifies its separate common source corpus. The smaller site focus contains the first explanation offline; it does not claim to replace the entire source audit.

## This is the same kernel

[Football](/demonstrations/football/) uses the exchange for an offer, while [Testflix](/demonstrations/testflix/) shows why payment history and current renewal consent have different lifetimes. [Sentinel](/demonstrations/sentinel/) asks whether an observation is fresh for the decision at hand. In each relationship, useful history stays while current applicability is checked again.

See [one kernel](/understand/one-kernel/) for the connections and [Geometry](/research/geometry/) for the ownership, memory and time views. They connect these historical profiles without pretending they were a single execution or an already deployed worldwide federation.

[g5]: https://github.com/AAkhtanin/hedgehog-os/tree/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01
[contract]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/gate5_authoring_kit_v01/SHARED_EVIDENCE_CONTRACT.md
[code]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/hedgehog/external_drs/gate5_contracts_v01.py#L328-L331
[terminal]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/source/g52/evidence/lifecycle_06/B/terminal_observation.json
[rollback]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/source/g52/evidence/lifecycle_06/B/restart_old_active.json
[dossier]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/dossiers/D.md
[pdf]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/external_drs_v01.pdf
[appendix]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/technical_appendix_v01.pdf
[reader]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/reader/external_drs.xml
[index]: https://github.com/AAkhtanin/hedgehog-os/blob/800f38c3407b3f4ec93dc943c977ffeecb614881/docs/showcase/gate5_reference_v01/READER_INDEX.json
