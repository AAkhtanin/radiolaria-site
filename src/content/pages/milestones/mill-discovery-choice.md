---
id: "milestone-mill-discovery-choice"
route: "/milestones/mill-discovery-choice/"
title: "The mill moved. Can the cook still refuse a wet bag?"
visitor_question: "Can a kitchen find a mill after it moves, and can its cook refuse a delivery locally?"
short_answer: "The kitchen checked the new directory before searching. In a separate handoff the cook could refuse the bag locally. Purchasing approval left that decision open."
genre: "milestone"
sources: ["milestone-source-f4c779077c931b50", "milestone-source-11758623e57f21cf", "milestone-source-e0264ea2fe768385", "milestone-source-cae2b29eacbe18cd"]
related_pages: ["/understand/multiroot/#move", "/milestones/", "/milestones/mill-directory-identity/", "/radik/download/"]
updated_at: "2026-12-16"
---

Publication · 2026-12-14 · Radik

**Trials on 13–14 December 2026 · M1–M3 · Separate M4 note**

A kitchen needs a bag of flour. Its usual mill has moved. The cook has no supplier name, no offer link and no introduction. Can the kitchen find the same flour? And if the bag arrives wet, who can say no?

Songbo Bu suggested those two tests in a discussion on the DINRG mailing list. We ran both, then gave the kitchen two mills to choose from.

[Download the three experiments](/assets/milestones/mill-discovery-choice/After-the-mill-moves.zip) · [What happened when we changed one reference?](/milestones/mill-directory-identity/)

## A mill leaves one directory and joins another

Directory A was still answering. A search for flour came back with a signed result. **Zero listings.**

A fresh kitchen received only the address of directory B. Green asked for its identity and stopped before attempting a connection. Could the kitchen reach B? That run never tested it.

On another clean installation, the operator checked B’s card and allowed a search. One word, *flour*, brought the kitchen its first introduction to the mill. The mill had kept the same signed terms. One kilogram cost 2.45 GAME EUR, inside the kitchen’s 3.00 limit.

## Purchasing said yes. Can the cook still say no?

We took both directories and the mill offline. We started each trial from the same registered handoff, with an empty shelf. Here is what changed in the kitchen.

| Inspection note | Cook’s decision | Bags on the shelf |
| --- | --- | --- |
| Dry bag, intact packaging. | Accept | 1 |
| The bag is wet. | Refuse | 0 |
| Visual inspection completed. | Accept | 1 |
| Visual inspection completed. | Refuse | 0 |

The last two notes are identical. The cook’s decisions differ. Each trial kept its own signed record. The purchasing rule stayed fixed throughout.

The test driver supplied the observations and decisions. No sensor judged the flour. The experiment asks whether the cook can exercise local discretion after purchasing has approved the terms.

## What does one more cent buy?

We added a second mill. Both offered a one-kilogram bag. Rye Mill asked 3.65 GAME EUR and Oak Mill asked 4.25. With two eligible retail sellers, Rye won.

Then Rye supplied valid proof that it was a wholesaler. Oak won without changing either price. When Rye’s proof was missing, the kitchen left the class unknown. Both conditions excluded Rye under this retail rule, for different reasons.

<details>
<summary>Give the buyer 4.24 GAME EUR. Then add one cent.</summary>

At 4.24, neither offer qualifies when Rye is excluded. At 4.25, Oak qualifies. Recalculate both cases from the saved offers with the two commands below. No new offer is requested.

</details>

## Where did the money go when the cook refused?

In a separate follow-up, **refusing the wet bag left the debit in place**. In one history a refund restored the 10.00 GAME EUR balance. In another, a free replacement left the buyer with one bag and 6.35. A third case closed before sending and allowed a new purchase at 4.25 after approval.

The engineering record below summarizes those three M4 histories. The downloadable experiments cover discovery, the handoff and competition (M1–M3). They do not replay M4.

## Try it offline

Extract the ZIP and open **After-the-mill-moves/index.html**. Compare the two identical inspection notes. Then change the cheaper seller’s class.

For an independent calculation, run these commands in the folder containing the page with Node.js 22.12 or later.

```sh
node verify.mjs
node controls.mjs
node verify.mjs --ceiling 424
node verify.mjs --ceiling 425
```

The figures are training amounts. The competing mills ran on one Mac. The price comparison created no payment or reservation.

One question remained. The kitchen had compared the code on the screen with a code from the same exported card. [How could it know which directory to expect in the first place?](/milestones/mill-directory-identity/)

<!-- milestone-evidence -->
