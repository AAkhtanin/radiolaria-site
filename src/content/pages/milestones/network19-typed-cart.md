---
id: "milestone-network19-typed-cart"
route: "/milestones/network19-typed-cart/"
title: "A model-selected basket becomes one authorised purchase"
visitor_question: "What does this record show?"
short_answer: "Three live customer-role calls produced a checked basket. A separate purchase decision led to one bank debit and one kitchen ticket; reading the original bank record resolved a withheld reply."
genre: "milestone"
sources: ["milestone-source-d9cb67b675bc5b7f", "milestone-source-630e072ea39fa244", "milestone-source-0655a39efe8bba76", "milestone-source-f9ea9171d6ca4280"]
related_pages: ["/milestones/", "/milestones/green-guest-rehearsal/", "/milestones/radik-bank-authored-tariff/"]
updated_at: "2026-12-04"
---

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

<!-- milestone-evidence -->
