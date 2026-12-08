---
id: "milestone-compose-and-reuse-work"
route: "/milestones/compose-and-reuse-work/"
title: "A task continues with retained work and reusable capabilities"
visitor_question: "What does this record show?"
short_answer: "Work gained a common way to compose other work and continue with results already produced. In a finite example, a missing pure capability was created, examined and used in the same task. A later request found it in local memory and admitted it again for current use."
genre: "milestone"
sources: ["milestone-source-dab4673270bc6779", "milestone-source-e1dc767a1a9f8120", "milestone-source-bc5391ded52ae803", "milestone-source-47c43e5db6c94204", "milestone-source-bedde9b23570d7a0"]
related_pages: ["/milestones/", "/milestones/testflix-current-consent/", "/milestones/reuse-recheck-and-continue/"]
updated_at: "2026-12-04"
---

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

<!-- milestone-evidence -->
