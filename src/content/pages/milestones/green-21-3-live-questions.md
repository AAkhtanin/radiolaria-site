---
id: "milestone-green-21-3-live-questions"
route: "/milestones/green-21-3-live-questions/"
title: "Nine live calls, then the same purchase after restart"
visitor_question: "What does this record show?"
short_answer: "Three owners asked different questions and completed a 19.25 GAME EUR purchase. The saved answers reopened after restart; both supplied copies of the 18-span purchase trace are byte-identical."
genre: "milestone"
sources: ["milestone-source-5c1ccc25fd5d88f4", "milestone-source-001a9dcfa0417b03", "milestone-source-1f57ac191f5541e7", "milestone-source-c4f6786291a92286", "milestone-source-21a707078d2edbf2", "milestone-source-83b3d1eb08660d6e", "milestone-source-d05d8748ae016447", "milestone-source-e3a861bbc98ebcc8", "milestone-source-579822df2c0ffa05"]
related_pages: ["/understand/multiroot/#otlp", "/milestones/", "/milestones/green-21-2-three-macs/"]
updated_at: "2026-12-04"
---

Experiment: 2026-12-03 · Radik

**Three installations on one physical Mac · nine live role calls · Radik / Green Cockpit 21.3-r05**

## What happened

A pizzeria owner wanted a price recommendation. A bank owner wanted to explain its fee. A customer wanted lunch within a 20 GAME EUR budget. Each asked through Green Cockpit, Radik’s interface, in three separate installations on one Mac.

Each saved answer records three completed role calls: Orchestrator, Architect and Critic. Across the three questions, that is nine live calls. Their records show zero effects from the advice itself; the purchase remained a separate action.

The pizzeria kept the mushroom pizza at 14.25 and published menu revision 3. The customer bought one pizza and two lemonades for 19.25 GAME EUR. The bank kept 0.39 and allocated 18.86 to the seller. The wallet moved from 80.00 to 60.75. The customer’s answer correctly described 0.75 remaining from the smaller shopping budget.

The rehearsal report records recovery of the original bank outcome after the first reply was lost: one debit and one kitchen ticket. After the installations restarted, the same answers and order reopened. The two supplied purchase-trace files — the original and the download from reopened history — now let a reader check one part directly: all 8,612 bytes match, including 18 OpenTelemetry spans.

The result ties ordinary questions to a purchase that can still be inspected later. The saved answers explain the advice; the purchase records and trace show the subsequent transaction.

## Saved answers

<!-- milestone-answers -->

## Purchase trace

The two supplied exports match in all 8,612 bytes and contain 18 purchase spans: 15 customer, 2 bank and 1 kitchen. Model-call completions are recorded separately in the answer exports. The historical report describes the restart and second export; matching bytes verify preservation of these files.

[Explore all 18 purchase spans](/milestones/green-21-3-live-questions/trace/)

## Conditions and scope

- All three installations ran on one physical Mac. This is a separate session from the three-Mac 21.2 field purchase.
- Nine completed model calls are recorded in the three answer exports. The 18 spans describe the purchase trace; they are not a complete trace of those model calls. The directory request is observed from the client; no independent DRS server span is present.
- The bank’s answer uses a hypothetical 21.75 GAME EUR sale and a conditional rounding calculation. That example is distinct from this session’s actual 19.25 purchase. Historical screenshots of the three saved answers were not recovered.

<!-- milestone-evidence -->
