---
id: "milestone-green-live-missing-operation"
route: "/milestones/green-live-missing-operation/"
title: "A live task acquires the operation it was missing"
visitor_question: "What does this record show?"
short_answer: "Green Cockpit asked a live author for a missing selector, examined its WebAssembly and used the returned value. A changed task found the retained source and admitted the same bytes again."
genre: "milestone"
sources: ["milestone-source-9a1e236422a6aa67", "milestone-source-03ee53d2192be5eb", "milestone-source-60cbbd07076efe03"]
related_pages: ["/milestones/", "/milestones/station-workshop-owner-decision/", "/milestones/green-guest-rehearsal/"]
updated_at: "2026-12-04"
---

Experiment: 2026-12-02 · Radik

**One local Green Cockpit workflow · finite selector · three completed live calls across two tasks**

## What happened

A workshop operator needed the earliest 35 minutes when a technician and a test stand would both be available. Green Cockpit could read the calendars and enumerate the candidate positions, but its native catalogue lacked the operation that selected the first position allowed by both resources.

A live author supplied that small operation in WebAssembly text. The local decision owner admitted the examined module, and the parent calculation used its returned position to select minutes 95–130 of the shift. The saved record links the admitted bytes, child return and parent result.

The operator then changed the technician’s availability. The new task found the earlier source through LocalDRS and obtained its own examination and admission. The module bytes stayed the same; the input and answer changed. The remaining overlap was only 30 minutes, so no interval met the 35-minute request.

Each recorded examination covered 8,000 inputs for the specified finite selector. The original task used an orchestrator and author call; the revision used one orchestrator call. The session closed with three provider calls, no retries and no bookings.

## Conditions and scope

- This is one finite informational operation. The test does not establish arbitrary code correctness or a booking capability.
- The two operations use the same module bytes but distinct local admissions; retrieving source does not preserve earlier permission.

<!-- milestone-evidence -->
