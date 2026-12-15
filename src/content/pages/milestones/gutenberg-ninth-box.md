---
id: "milestone-gutenberg-ninth-box"
route: "/milestones/gutenberg-ninth-box/"
title: "The ninth box put the order €90 over budget"
visitor_question: "How did a change in paper add €250 when the printer held the price?"
short_answer: "Heavier paper reduced capacity from 19 to 17 albums per box. A ninth box triggered a €233 pallet fee. The buyer decided whether to change the order."
genre: "milestone"
sources: ["milestone-source-74d1750392b10f39", "milestone-source-a38e396344dd6d47", "milestone-source-c69902e82d7dd2b3", "milestone-source-cae2b29eacbe18cd"]
related_pages: ["/milestones/", "/milestones/green-r8-rc3-two-macs/", "/radik/download/"]
updated_at: "2026-12-15"
---

Experiment: 2026-12-14 · Radik

**Gutenberg R8E · guided research run · simulated payments and freight**

An exhibition needs 150 albums by Friday. The printer offers heavier paper at the same price. Would you take it?

[Try the calculator](/demonstrations/gutenberg/) · [Read the eight-page study](/assets/milestones/gutenberg-ninth-box/GUTENBERG.pdf) · [Download the offline kit](/assets/milestones/gutenberg-ninth-box/GUTENBERG_EN.zip)

## The printer kept the price

For 150 albums the printer charged €1,500 either way. At 130 g/m², 19 albums fit in a carton. At 150 g/m², only 17 fit. The extra box cost €5, the extra billed weight cost €12, and the ninth box triggered a €233 pallet fee.

| Quote for destination A | Boxes | Freight | Total |
| --- | ---: | ---: | ---: |
| 150 albums at 130 g/m² | 8 | €140 | €1,640 |
| 150 albums at 150 g/m² | 9 | €390 | €1,890 |
| 130 albums at 150 g/m² | 8 | €138 | €1,438 |

The second quote exceeded the €1,800 budget. Green paused. The buyer chose the smaller run.

Try 150 copies at **133** and **134 g/m²**. That single step adds €239 under this tariff. These two settings are a what-if calculation. The recorded change from 130 to 150 g/m² added €250.

## Where the model’s work reached the order

In R8E, six live model calls helped interpret the request and write a packing program before the first quote. Green checked the proposed calculation over 160 quantities and 50 paper weights. The parent task used the program’s return to prepare the packing manifest. The carrier priced that manifest. The buyer retained the spending decision.

An earlier controlled test shows why the check mattered. A faulty program got the 150-copy example right. It failed 466 exact fills. Try 19 albums at 130 g/m². They fit in one carton, and the faulty rule added an empty second carton.

## Two replies went missing

The printer recorded the order before its reply was lost. The buyer recovered the original receipt. The destination then changed. Nobody sent a delivery instruction for A. The buyer approved €188 for B. When that reply also went missing, the buyer recovered the existing booking.

After three real buyer restarts, the records showed one print order, one slot and one freight booking. The final training spend was **€1,488**, leaving **€312**. The €1,438 figure was a quote for A. No goods shipped. [Inspect the prices](/assets/milestones/gutenberg-ninth-box/QUOTES.csv).

## What you can reproduce

Open `Gutenberg/calculator/index.html` from the extracted kit. In the `Gutenberg` directory, run `node calculator/verify.mjs` with Node.js 22 or later. The arithmetic check covers 8,000 distinct input pairs. The full study also describes a separate refund case and five guided runs totaling 30 live calls and 155,664 recorded tokens, including R8E.

The signed research records remain private. The public calculator verifies the arithmetic. The downloadable Green training client offers a separate exercise with sellers and signed quotes.

<!-- milestone-evidence -->
