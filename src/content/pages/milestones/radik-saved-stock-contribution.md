---
id: "milestone-radik-saved-stock-contribution"
route: "/milestones/radik-saved-stock-contribution/"
title: "A saved stock contribution survives a changed branch"
visitor_question: "What does this record show?"
short_answer: "A live inventory task changed from 28 to 36 after a source revision. The exact retained West contribution survived a change of branch while the changed work was recomputed."
genre: "milestone"
sources: ["milestone-source-19e614cafe626b6c", "milestone-source-e17c81675a5e49b1"]
related_pages: ["/milestones/", "/milestones/radik-checkout-recovery-and-private-views/", "/milestones/radik-green-station-preview/"]
updated_at: "2026-12-04"
---

Recorded / accepted: 2026-11-27 · Radik

**Live stock revision · 28 → 36 · retained contribution**

## What happened

The inventory task began with 22 pieces at East and six at West, giving a total of 28. Only East’s source changed: the revised document reported six boxes, while a packing sheet specified five pieces per box. The new total was 36.

The useful result was more than the arithmetic. West moved from branch B to branch A, yet its accepted terminal return kept exactly the same identity. Radik retained that contribution under current checks. East required new work: a child read the packing conversion, the parent used the returned factor, and the final Root combined the new 30 with the retained six.

The fresh pair used three real model-role calls for each task. Reading both saved answers after a process restart added none. The published report, input identities and source patch explain the changed computation and retained contribution.

This was one local inventory pair, and its totals assume that East and West describe additive stock. The report does not settle possible overlap between the inventories. Complete independent recomputation of the original witness digests would require the private source evidence archive.

## Conditions and scope

- One measured pair, additive-stock assumption
- Original full witness archive absent from public extract
- Original installer remains its22Nov build; patch describes this separate candidate

<!-- milestone-evidence -->
