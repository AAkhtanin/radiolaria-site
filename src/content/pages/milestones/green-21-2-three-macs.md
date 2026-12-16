---
id: "milestone-green-21-2-three-macs"
route: "/milestones/green-21-2-three-macs/"
title: "Three owners complete one purchase across three Macs"
visitor_question: "What does this record show?"
short_answer: "The customer lost the bank’s reply, then found the same kitchen ticket as the pizzeria. Three participants’ captures and eleven signatures connect the stages of one training purchase."
genre: "milestone"
sources: ["milestone-source-b528e5d2ecde2b10", "milestone-source-fb1113a98581abdf", "milestone-source-8e23cd74821bfee9", "milestone-source-e3bf4c243a5f19f2", "milestone-source-c6848455c0114169", "milestone-source-f985f8c13e313593", "milestone-source-1ff683e0e54e3161", "milestone-source-f2f08bd4ea0b28b1"]
related_pages: ["/understand/multiroot/#pizza", "/milestones/multiroot-evidence/", "/milestones/", "/milestones/green-21-3-live-questions/", "/milestones/station-workshop-owner-decision/"]
updated_at: "2026-12-04"
---

Experiment: 2026-12-03 · Radik

**Three people · three physical Macs reported by participants · external DRS · training funds**

## What happened

The customer’s first screen showed a missing bank reply. The bank’s screen showed the recorded payment. The pizzeria’s screen showed the accepted order. The participants had different views of the same purchase.

On 3 December, three people ran Radik on their own Macs as customer, bank and pizzeria. An external directory service, DRS, returned menu revision 2. The customer ordered one mushroom pizza and three lemonades for 21.75 GAME EUR. The bank recorded 21.31 for the seller and a 0.44 fee; the kitchen separately signed its acceptance.

The gallery follows that handoff. The customer’s first capture shows the missing reply and the basket. The bank’s capture shows one debit. The pizzeria’s capture shows the accepted order. A fourth capture brings the story back to the customer: the same order and kitchen ticket are now visible there too.

The screenshots give the records a human point of view. The offline verifier provides a different check: eleven Ed25519 signatures and the bindings between discovery, the order, the bank’s statements and the kitchen ticket. The customer’s preserved order, bank statement and kitchen ticket match the other published copies byte for byte.

The bank could confirm payment; the pizzeria still controlled acceptance. The directory helped find the offer and carried no payment authority. These owners completed a shared training purchase while keeping those decisions separate.

## Participant views

<!-- milestone-gallery -->

## Conditions and scope

- The organizer confirmed the mapping: customer — M4 Pro; bank — M5; pizzeria and kitchen — M3 Pro. Device identity and capture timing are operator evidence, not properties established by the signatures. Exact capture times are not known.
- Funds are simulated, and the record ends at simulated kitchen acceptance. The one-debit count is a local observation; the preserved records do not establish complete bank-ledger coverage.
- No end-to-end OpenTelemetry trace was recorded for this three-Mac session. The nine-call rehearsal and its trace belong to the separate 21.3 experiment.

<!-- milestone-evidence -->
