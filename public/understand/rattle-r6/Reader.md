# One case closes. Which one?

Radik × Rattle · Recovery research · 26 December 2026

Imagine two refunds. Both replies passed a check. Only Beta’s result was saved. The caller receives both reports in the right order. Swap them inside the caller. Can the count alone expose the mistake?

[Interactive page](./index.html) · [Eight-page brief](./Radik-Rattle-Brief.pdf) · [Manifest](./Machine-Manifest.json) · [XML](./Research-Appendix.xml) · [Pinned evidence](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md)

Radik runs on Radiolaria. In this study the owner records a transaction, called a posting. The caller keeps a separate local record. Closing a case changes that local record. A reply comes from the owner. A report describes what a handler did with the reply. A witness identifies the check used for the write. The page displays recorded outcomes and model consequences. It runs no compiler or service.

## 01 · Which case? · CASE, PAIRS · PDF 1–3

**Which case gets the saved result?** Read each arrow as the caller applying one report to one case. Left inputs stay fixed. Alpha has no write. Beta has one.

| Control | Caller tuple | Alpha | Beta | Sealed obligations |
|---|---|---|---|---|
| Initial | `(alpha, beta)` | Pending | Closed | 8/8 |
| Swap the reports | `(beta, alpha)` | Closed on Beta’s report | Pending on Alpha’s report | 7/8 |
| Restore the reports | `(alpha, beta)` | Pending | Closed | 8/8 |

Both inputs meet the contract. One case closes either way. Only the middle row would close the wrong case. Rattle refuses this version before it can be used. The restored outputs match the originals byte for byte. Both series used one compiler on one physical host. The 65,536 byte pairs in the [offline illustration](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/check.py) include 256 with equal initial counts. This is a different denominator from the transition pairs below.

Rattle + AnTT · Recorded proof results for one library. Refunds illustrate the inputs.

[Caller · line 23](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/minimal/src/lib.rt#L16-L26) · [Patch](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/intentional-error.patch) · [Failed goal](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/B.stderr#L12-L16) · [Compiler guide](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/README_EN.md#direct-linux-run) · [PDF 1–3](./Radik-Rattle-Brief.pdf#page=1)

### What exactly did Rattle reject?

The report carries an acceptance bit and a write count. Its place in the pair identifies the case. The caller starts with Alpha `(true, 0)` and Beta `(true, 1)`. The swap occurs before two calls to the same helper, `receive`. Each call still satisfies its local contract.

The caller promises `((2, ca), (3, 0))`. The swap gives `((3, 0), (2, cb))`. Pending is 2 and closed is 3. Both sums are 5. The remaining copies sum to the same value exactly when the initial counts agree. Only then does the contract constrain that sum.

Only `assign-returns-clause-attribution` fails. Rattle skips the altered library. The arrows illustrate the rejected result. The two recorded series used the same compiler and physical host.

A separate finite comparison pairs 45 validation steps with 102 saves. Every swap changes which case closes. Of 4,590 pairs, 1,629 match the phase, 990 also match remaining copies and 414 also match the delivery profile. In 117 of those, a spare copy follows the wrong case. [See the counting rules](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/README.md?plain=1#L35-L37).

*What if the case is right but the check belongs to an earlier attempt?*

## 02 · Which attempt? · ATTEMPT · PDF 4

**One reply, four attempts.** A posting already exists. No second request to post is needed.

| Attempt | Input tag | Check and local result | Original witness | Changed witness |
|---|---:|---|---|---|
| 1 | 2 | Pass, row matches, rollback | None | None |
| 2 | 3 | Pass, row matches, rollback | None | None |
| 3 | 4 | Pass, row matches, commit | 4 | 3 |
| 4 | 5 | Already closed, no live tag or update | None | None |

Initial → **Use attempt 2’s check** → **Restore attempt 3’s check** gives 9/9 → 8/9 → 9/9. Change `let used = pool.1;` to `let used = pool.0;`. The one local commit and the one assumed posting survive the substitution. The fresh check still takes place. With the printed middle tags fixed, there are 2 × 251 = 502 compatible choices for the other inputs.

Separate sequential Rattle model · One posting is assumed. The replay fixes the check and storage inputs. In the separate Green experiment, a test harness retained the reply outside the buyer’s store.

[Witness · line 54](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/attempt/src/lib.rt#L36-L58) · [Patch](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/attempt/intentional-error.patch) · [Failed goal](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/attempt/diagnostic.txt#L7-L15) · [Model & illustration](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/attempt/README.md) · [PDF 4](./Radik-Rattle-Brief.pdf#page=4)

On page 4 of the PDF, TAG is the input tag. The fourth presentation has input 5 and produces no live witness. The experiment assumes access to the retained copy.

### Why does the third check still run in both versions?

The reply survives a rollback. The live check for that attempt ends. The third call checks the reply again before the caller chooses a tag. Change `pool.1` to `pool.0` and the caller passes a saved intermediate value from attempt 2. The helper faithfully records the tag it received.

Only `replay-returns-clause-origin` fails. The diagnostic fixes the middle tags at 3 and 4. Inputs 2 and 5 complete one possible sequence. The fourth presentation finds a closed case and gets no live tag.

The contract assumes four strictly increasing positive byte values. Generating them is an open obligation. The replay fixes the case, request, body, issuer and deadline checks to true. It supplies the current-row flag and transaction outcomes. The model computes the row match. Green did not expose these numeric tags. The study ZIP contains the driver for scene 01. Research Lab publishes drivers for both scenes.

*A receipt can belong to the right case and still tell you too little about the balance.*

## 03 · Which balance? · VIEW, COVER

**Is 410 still available?** The old receipt always says 410. A new order costs 350 GAME EUR. Choose when a separate spend of 100 outside the caller’s journal occurs.

| Option | Buyer reads | Owner before 350 | Outcome | Left |
|---|---:|---:|---|---:|
| No separate spend | 410 | 410 | A 350 posting would fit | 60 |
| Before the new read · initial | 310 | 310 | Caller stops before sending | 310 |
| After the new read | 410 | 310 | Owner refuses | 310 |

The last two rows represent different histories. No overdraft was observed. The deadline and snapshot experiments on PDF 7 concern a separate question.

Green M2.24 · Synthetic GAME EUR, selected Mac components. The no-spend option shows the arithmetic. The inspected card did not show a stale 410.

[Owner & buyer](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md?plain=1#L61-L71) · [Coverage](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md?plain=1#L81-L85) · [Thirty orders](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/coverage.py) · [Time example · PDF 7](./Radik-Rattle-Brief.pdf#page=7)

### Why could a later order for 10 stop with 310 at the owner?

In a follow-up the caller still counted the 350 as unresolved. Three reads gave 310 − 350 = −40 in local coverage. The owner still held 310. The caller stopped a new request for 10.

In a different two-obligation example, subtract only the issued amounts still absent from the chosen statement. Three views give `444 − 360 = 434 − 350 = 84 − 0 = 84`. Across 30 event orders, dropping obligations on local acknowledgement overstates coverage in 14. Always subtracting both understates it in 24. The two rules were separate controls. Only the owner can authorize the posting.

*What if a reply can tell you something true even when you have to reject it?*

## 04 · Which reply? · LEARN, BIT · PDF 5–6

**Can a rejected reply establish that the owner posted?** In single/61 the caller expects 9003. Both verified documents carry signature tick 60. Both are rejected for closure. These are alternatives, never a sequence.

| Reply | Full observation | Possible postings |
|---|---|---|
| 9002 | 61 → 61 | 0 or 1 |
| 9003 | 61 → 73 | 1 |

| Preset | Bit for 9002 / 9003 | Can the observer separate these two? | Original opportunities retained |
|---|---|---|---:|
| Verified match · initial | 0 / 1 | Yes | 8 of 8 |
| Signature time | 1 / 1 | No | 6 of 8 |
| Generic refusal | 0 / 0 | No | 0 of 8 |
| Match at tick 60 | 0 / 1 | Yes | 8 of 8 |

Learning of the posting grants no authority to close the case or to resend the action. The switches below and these presets control the same observation rule.

Finite observer · All reply classes have already been checked. The two rows are alternative continuations from single/61. The request number alone would be insufficient in an open system.

[Two branches](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/README.md?plain=1#L3-L16) · [Saved results](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/projections.json) · [Observer](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/observe.py#L36-L107) · [PDF 5–6](./Radik-Rattle-Brief.pdf#page=5)

### What exactly does one opportunity mean?

Across three delivery profiles, the full observer has 284 states. In 68 it cannot tell whether the owner posted. From 29 a path can close the case. From eight a path can establish posting even though closure is impossible. From 31 every allowed continuation leaves the outcome uncertain. The model makes no promise that a useful reply will arrive.

Keep all other observations fixed. For each original opportunity, follow every corresponding visible history after changing the rejection label. Each must still admit learning without closure. An observer that keeps only signature time has nine learn-only states of its own yet loses the original state 61 in both single and duplicate delivery.

*Compare two ways to keep all eight opportunities*

## Which check still counts?

In a separate Green component test, two calls validated the same reply. We paused the earlier call before its update. When the later call rolled back, the earlier call could still commit. When the later call committed, the earlier update matched no row. Choosing the newest check would lose the first path.

**What could a producer expose in its contract so a caller can prove at commit time that its check is still valid for this case and this attempt, while the producer keeps its state private?**

[Overlapping calls](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md#which-check-remained-live) · [Contract note](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/NOTE_EN.md) · [PDF 8](./Radik-Rattle-Brief.pdf#page=8)

## Two answers. One timestamp.

The owner reads the same request twice. A posting commits between reads. The first snapshot can be empty and the second can contain the receipt, even when both answers carry the same logical time.

NOT_FOUND → COMMIT → CONFIRMED

[Two reads](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/recorded.json#L153-L197) · [Recovery limits](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md?plain=1#L75-L79) · [PDF 7](./Radik-Rattle-Brief.pdf#page=7)

### Can the signature predate an empty lookup?

Yes. The owner signed inside an open transaction. Another connection still saw the older snapshot. The two answers carried one tick and reached the component at different times.

Two experimental readers recorded the absence and then refused the confirmation because they had closed the lookup. The released reader refused the first response because it required a prior debit. It could still accept the second.

### What did reopening recover?

In a lab test, reopening recovered a confirmation already saved on that device. Recovery before the first local save and delivery of both answers through the ordinary Green interface remain open. An empty lookup alone gives no permission to repeat the action.

### Why did two readers disagree?

In a separate test with distinct ticks, the caller asked first. The owner then signed and committed before reading the receipt. Home accepted the answer. The history reader required a signature no later than the question.

The released reader accepted three of six completed histories. A laboratory reader accepted six with a previously saved expected reply destination and comparable clocks. Restoring the original restored three. In three histories a later copy obtained the missing receipt. [All six orders](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md?plain=1#L44-L59).

### When does the deadline apply?

The check runs during verification. A call already checked can commit later. A new presentation at the deadline was refused in a controlled example. The four-attempt replay assumes a successful deadline check. [Component boundary](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md?plain=1#L87-L89).

## Two perfect scores can hide a difference.

Choose the output bit for each of four inputs, in order **20 other, 20 own, 60 other, 60 own**. The four digits specify a truth table. Each rejected presentation contributes one bit here. The rest of the observation remains visible. “Own” is a verified match in this fixture. Restore the match bit to return to 0101.

At **single/67** the expected request is now 9001. Read these [edges](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/automata.json) as alternatives from the same state.

| Symbol | Reply | Signature tick | Full edge | 0101 | 0001 |
|---:|---:|---:|---|---:|---:|
| 126 | 9002 | 20 | 67 → 67 | 0 | 0 |
| 145 | 9001 | 20 | 67 → 78 | 1 | 0 |
| 137 | 9001 | 60 | 67 → 78 | 1 | 1 |

Flip the second switch. The early match now looks like the unrelated reply. The later match can still establish the posting. That is why a particular path can disappear while the score stays at eight. This reading of the archived graph adds no new compiler result.

Δ counts the symmetric difference between the collections of possible-world sets, computed per profile and summed. It counts sets, not edges. [Recorded table](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/projections.json) · [Comparison rule](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/recheck.py#L70-L90).

| Code | Kept out of 8 | Learn-only states in new graph | Uncertain / total | Δ |
|---|---:|---:|---:|---:|
| `0000` | 0 | 0 | 76 / 291 | 21 |
| `0001` | 8 | 11 | 71 / 289 | 5 |
| `0010` | 2 | 2 | 74 / 290 | 14 |
| `0011` | 6 | 9 | 73 / 290 | 12 |
| `0100` | 3 | 6 | 76 / 295 | 17 |
| `0101` | 8 | 8 | 68 / 284 | 0 |
| `0110` | 5 | 8 | 74 / 294 | 10 |
| `0111` | 6 | 6 | 70 / 285 | 7 |
| `1000` | 6 | 6 | 70 / 285 | 7 |
| `1001` | 5 | 8 | 74 / 294 | 10 |
| `1010` | 8 | 8 | 68 / 284 | 0 |
| `1011` | 3 | 6 | 76 / 295 | 17 |
| `1100` | 6 | 9 | 73 / 290 | 12 |
| `1101` | 2 | 2 | 74 / 290 | 14 |
| `1110` | 8 | 11 | 71 / 289 | 5 |
| `1111` | 0 | 0 | 76 / 291 | 21 |

Only 0101 and 1010 also preserve the collection in each profile. Full observation has 1,614 labelled edges. Match alone has 1,609. A coding result for this closed four-input fixture makes no claim about arbitrary protocols.

### Reading the sixteen rows

Write the four bits as a, b, c, d in the order above. Two original states need c ≠ d. Three need a ≠ d. The other three can also distinguish a matching reply at tick 20 if a ≠ b. With [P] equal to 1 for a true condition and 0 otherwise, the recorded rows have

**K = 2[c ≠ d] + 3[a ≠ d] + 3[(a ≠ b) or (a ≠ d)].**

This finite calculation follows from the [graph structure](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/RETENTION.md). The [checker](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/check_retention.py) compares the formula against every reachable projected prefix and all sixteen codes. It uses Python, without a Rattle certificate. The groups are single/61 and duplicate/61, then single/65, duplicate/65 and ordinal/43, then single/67, duplicate/67 and ordinal/45. In these states an unrelated reply loops. A distinguishable match can lead to a state where the posting is known. Matching the original histories across the entire graph still matters. The [published comparison](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/observe.py#L56-L107) supplies that part. For K = 8 the bits must satisfy a = c and a ≠ d. This leaves b free. Keeping the original collections also requires b ≠ a, equivalently b = d under this condition. The three transition labels 126, 145 and 137 are symbol IDs.

## From a missing reply to a misplaced report

### R0 · Pin · Trace one refund

Radik is a working application built on Radiolaria. We traced a refund through the Green M2.24 Mac client. The owner posts the credit. The caller saves evidence of the outcome separately.

### R1 · Observe · What if the reply goes missing?

The same owner receipt can coexist with different durable records at the caller. After a restart, which record can the caller recover?

### R2 · Calibrate · Give the compiler a known answer

A program returned 42. Changing its contract to promise 43 caused rejection before execution. Restoring the contract brought back 42.

### R3 · Check · Separate four decisions

Reopen without sending a command. Prevent a second authorization after posting. Match the exact request. Ask for status without reissuing the action. Each step has its own deliberate error.

### R4 · Extend · Follow one case through any finite history

Induction in the original specification preserves the evidence needed for closure. A separate certificate covers 12,036 transitions. Adding retained replies changes the rules and requires a new argument.

### R5 · Compose · Combine two independent cases

Each joint history projects to two valid local histories under disjoint resources. The caller can still swap the reports. The short example isolates this error. Shared balances require separate analysis.

### R6 · Compare · Return to the Mac client

Controlled component runs revealed a disagreement between readers. A harness could present a retained reply after rollback. The sequential model then asked which check justified the write. A general correspondence proof remains open.

### What changes when we keep a copy?

The original graph has 1,611 states and 12,036 transitions. For b ≥ 1 additional presentations, the three sequential profiles have 2,181 + 570b states and 16,281 + 4,314b transitions. The unlimited model reuses states in a loop. With a retained reply and one spare delivery, 33 of 54 rollback destinations allow closure without a new owner read. Repeating local work can leave the posting count unchanged.

[Milestones](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/MILESTONES.md) · [Model size](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/finite/README.md?plain=1#L35-L41) · [Mathematics 2.0](https://radiolaria.dev/understand/radik-math/)

## Follow the eight experiments

Six models and two small examples ask where a decision can go wrong. Read each row as original A, deliberate change B, restored A2. The numbers count admitted answers. Every B failed its theorem. In P2 the count stayed at 13 because the proof of silence caught the extra command after the answer checks.

Research Lab holds the original publication sequence. Each row links to its own commit, one-line change, diagnostic and closed issue. The ninth commit adds the shared checks and index. The order records publication of earlier work.

**Lab index** · [GitHub](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/MILESTONE.md) · [GitLab](https://gitlab.com/radiolaria/research-lab/-/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/MILESTONE.md)

**Closed milestone 1** · [GitHub](https://github.com/AAkhtanin/radiolaria-research-lab/milestone/1) · [GitLab](https://gitlab.com/radiolaria/research-lab/-/milestones/1)

**Reproduction guide** · [GitHub](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/REPRODUCE.md) · [GitLab](https://gitlab.com/radiolaria/research-lab/-/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/REPRODUCE.md)

| Step | Question | Answers A → B → A2 | Why B failed | GitHub | GitLab |
| --- | --- | --- | --- | --- | --- |
| 1 · P2 | Reopen a case | 13 → 13 → 13 | proofs · `reopen-returns-clause-silent` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/1) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/164286d3a04dcfb780bcc120df36008a4b234bb9) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/1) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/164286d3a04dcfb780bcc120df36008a4b234bb9) |
| 2 · P1 | Keep a completed posting final | 75 → 74 → 75 | answers · `same_body_replay-returns-clause-capacity` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/2) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/2) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61) |
| 3 · P3 | Recognize the right reply | 41 → 40 → 41 | answers · `validate_reply-returns-clause-binding` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/ec435ad222475a421f82a7722bd3b348a955f694/models/P3) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/ec435ad222475a421f82a7722bd3b348a955f694/models/P3/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/ec435ad222475a421f82a7722bd3b348a955f694/models/P3/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/3) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/ec435ad222475a421f82a7722bd3b348a955f694) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/ec435ad222475a421f82a7722bd3b348a955f694/models/P3) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/ec435ad222475a421f82a7722bd3b348a955f694/models/P3/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/ec435ad222475a421f82a7722bd3b348a955f694/models/P3/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/3) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/ec435ad222475a421f82a7722bd3b348a955f694) |
| 4 · P4 | Read without acting | 84 → 83 → 84 | answers · `read_status-returns-clause-command` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/facdc412e2d423b60939537418cff6cf7a67a216/models/P4) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/facdc412e2d423b60939537418cff6cf7a67a216/models/P4/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/facdc412e2d423b60939537418cff6cf7a67a216/models/P4/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/4) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/facdc412e2d423b60939537418cff6cf7a67a216) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/facdc412e2d423b60939537418cff6cf7a67a216/models/P4) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/facdc412e2d423b60939537418cff6cf7a67a216/models/P4/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/facdc412e2d423b60939537418cff6cf7a67a216/models/P4/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/4) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/facdc412e2d423b60939537418cff6cf7a67a216) |
| 5 · R4 | Follow one case over time | 113 → 112 → 113 | answers · `receive-returns-clause-durable` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/28741b0f49ca11008544979ea01f015b87962d04/models/R4) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/28741b0f49ca11008544979ea01f015b87962d04/models/R4/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/28741b0f49ca11008544979ea01f015b87962d04/models/R4/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/5) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/28741b0f49ca11008544979ea01f015b87962d04) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/28741b0f49ca11008544979ea01f015b87962d04/models/R4) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/28741b0f49ca11008544979ea01f015b87962d04/models/R4/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/28741b0f49ca11008544979ea01f015b87962d04/models/R4/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/5) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/28741b0f49ca11008544979ea01f015b87962d04) |
| 6 · R5 | Keep two cases apart | 132 → 131 → 132 | answers · `assign-returns-clause-attribution` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5/series/B/theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/6) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/a6c71bd9db76120503b9dab8810c0c9d389e65ff) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5/series/B/theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/6) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/a6c71bd9db76120503b9dab8810c0c9d389e65ff) |
| 7 · CASE | Swap two reports | 8 → 7 → 8 | answers · `assign-returns-clause-attribution` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/70164a666e7d2de997f71d464030a50b7bb94577/examples/case) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/70164a666e7d2de997f71d464030a50b7bb94577/examples/case/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/70164a666e7d2de997f71d464030a50b7bb94577/examples/case/evidence/B-theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/7) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/70164a666e7d2de997f71d464030a50b7bb94577) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/70164a666e7d2de997f71d464030a50b7bb94577/examples/case) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/70164a666e7d2de997f71d464030a50b7bb94577/examples/case/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/70164a666e7d2de997f71d464030a50b7bb94577/examples/case/evidence/B-theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/7) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/70164a666e7d2de997f71d464030a50b7bb94577) |
| 8 · ATTEMPT | Trace one write through two rollbacks | 9 → 8 → 9 | answers · `replay-returns-clause-origin` | [Source](https://github.com/AAkhtanin/radiolaria-research-lab/tree/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt) · [Patch](https://github.com/AAkhtanin/radiolaria-research-lab/blob/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt/intentional-error.patch) · [Refusal](https://github.com/AAkhtanin/radiolaria-research-lab/blob/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt/evidence/B-theorem.stderr) · [Issue](https://github.com/AAkhtanin/radiolaria-research-lab/issues/8) · [Commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/422ec52935ce4ec370c6843b8176c4e8407d618a) | [Source](https://gitlab.com/radiolaria/research-lab/-/tree/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt) · [Patch](https://gitlab.com/radiolaria/research-lab/-/blob/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt/intentional-error.patch) · [Refusal](https://gitlab.com/radiolaria/research-lab/-/blob/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt/evidence/B-theorem.stderr) · [Issue](https://gitlab.com/radiolaria/research-lab/-/work_items/8) · [Commit](https://gitlab.com/radiolaria/research-lab/-/commit/422ec52935ce4ec370c6843b8176c4e8407d618a) |

[Integration commit](https://github.com/AAkhtanin/radiolaria-research-lab/commit/2e92ffc607b4c96dea4b49e95605eb223021160e) · [Mirror](https://gitlab.com/radiolaria/research-lab/-/commit/2e92ffc607b4c96dea4b49e95605eb223021160e) · [Lab inventory](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/SHA256SUMS)

For the complete collection, use the ninth checkout. In its root, `python3 -ISB verify.py` reads the recorded objects and repeats five finite calculations. Then `python3 -ISB check_controls.py` tests six deliberate changes and restores the originals. These commands run offline with Python 3.11+. A compiler replay requires a prepared checkout. The attempt driver, the six larger models and strict comparison require the recorded binary, which the collection does not include.

## Sixteen steps through the study

Each row tells you what the next experiment had to explain. The numbers in the last column identify related Lab records above. Several steps can share one record. The client observations and initial calibration have their own place in the narrative.

| Step | Question | What we learned | Lab records |
| --- | --- | --- | --- |
| R0 | What are we checking? | We pinned the Green M2.24 Mac client and followed a single operation across the caller and the owner. Each keeps a different record. | — |
| R1 | What survives a lost reply? | The same signed reply can coexist with different records at the caller. A restart exposes which one survived. | — |
| R2 | Can the tool reject a false promise? | A control program returned 42. A conflicting promise of 43 failed before execution. Restoring the original brought back 42. This calibrated the tool. | — |
| R3.1 · P2 | Reopen without acting | One extra command escaped on reopening. All 13 answers survived. The proof of silence caught the command. | [1](https://github.com/AAkhtanin/radiolaria-research-lab/tree/164286d3a04dcfb780bcc120df36008a4b234bb9/models/P2) |
| R3.2 · P1 | Can a finished operation be authorized again? | We deliberately reopened permission after a posting. The model caught that change before a second posting occurred. | [2](https://github.com/AAkhtanin/radiolaria-research-lab/tree/cbfdc8e9b40ae452a7bd40c8b0e53b829b3edb61/models/P1) |
| R3.3 · P3 | Whose reply is this? | The parties and amount agreed. The request number differed. A separate check at the write boundary kept the case open. | [3](https://github.com/AAkhtanin/radiolaria-research-lab/tree/ec435ad222475a421f82a7722bd3b348a955f694/models/P3) |
| R3.4 · P4 | What does an empty read allow? | An empty result can precede a later posting. Checking status must leave the caller without a new command to send. | [4](https://github.com/AAkhtanin/radiolaria-research-lab/tree/facdc412e2d423b60939537418cff6cf7a67a216/models/P4) |
| R4 | Does the rule hold for a longer history? | Induction covers every permitted finite history of the original one-operation model. A separate comparison covered 12,036 transitions. | [5](https://github.com/AAkhtanin/radiolaria-research-lab/tree/28741b0f49ca11008544979ea01f015b87962d04/models/R4) |
| R5.1 | Can we read each case on its own? | For two cases with independent resources, a combined history projects to a valid history for each case. | [6](https://github.com/AAkhtanin/radiolaria-research-lab/tree/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5) |
| R5.2 | One case closes. Which one? | The combined model and the two-function example both expose a report swap. A correct count can hide the wrong case. | [6](https://github.com/AAkhtanin/radiolaria-research-lab/tree/a6c71bd9db76120503b9dab8810c0c9d389e65ff/models/R5), [7](https://github.com/AAkhtanin/radiolaria-research-lab/tree/70164a666e7d2de997f71d464030a50b7bb94577/examples/case) |
| R6.1 | What crosses the application boundary? | We mapped calls, stored records and observations to model transitions for a selected Mac client path. | — |
| R6.2 | Do the two readers agree? | Controlled stops on either side of a commit exposed what the caller had saved. Home and the history reader disagreed on three of six event orders. | — |
| R6 refinement | Which check supported the write? | The harness kept the reply outside the buyer’s store. Two rollbacks preceded one commit. The sequential example follows that write. Two separate schedules test overlapping calls. | [8](https://github.com/AAkhtanin/radiolaria-research-lab/tree/422ec52935ce4ec370c6843b8176c4e8407d618a/examples/attempt) |
| R6.3 | Can both answers be true? | An operation committed between two snapshots. An absence and a later confirmation carried the same logical time. | — |
| R6.4 | What should happen to late evidence? | A laboratory reader kept the absence and linked the later confirmation to its operation. The harness supplied the second read. | — |
| R6.5 | What reached the ordinary client? | A component recovered an already saved confirmation. We could not establish the same path through the ordinary interface. The released client stayed at M2.24. | — |

The eight public experiments cover the model work and the two reductions. The [component observations](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/EVIDENCE.md#which-check-remained-live) have a different scope. The collection does not archive every private run or validate the entire application.

## Inspect the record or repeat the proof

1. Unpack the [42-file study](./Radik-Rattle-Research.zip) in a fresh directory. Preserve LF. From the study root with Python 3.11+, `python3 -ISB check.py` reads the diagnostic and checks small illustrations. `python3 -ISB verify.py` checks the inventory, compares XML and JSON and recomputes finite results including the retention formula. Neither command invokes Rattle or Green.
2. For a new eight-goal run, use the [Direct guide](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/example/README_EN.md) with Git, the [pinned checkout](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56) and a trusted Linux x86-64 compiler. The [small archive](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Rattle-Two-Reports.zip) covers this reduction. Inspect the named failure, the seven other goals and restored products. A generic build failure is insufficient.
3. Research Lab publishes both the [case driver](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/examples/case/reproduce.py) and the [attempt driver](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/examples/attempt/reproduce.py). Use its [reproduction instructions](https://github.com/AAkhtanin/radiolaria-research-lab/blob/2e92ffc607b4c96dea4b49e95605eb223021160e/REPRODUCE.md). A fresh run of the second example, the six models and strict comparison require the exact recorded compiler binary. Neither repository supplies it. The sequential attempt proof and the observations of overlapping calls have different scopes.

### Source index for readers and language models

For each claim identify the method, assumptions and failure it rules out. Explain which observation would still be missing before a caller could act. The code and data below are indexed by the published manifest. Use the XML and JSON with the study directory to resolve their relative file paths.

| Claim | Method | Location in the manifest |
|---|---|---|
| CASE | recorded_rattle_direct | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L526) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L16) |
| ATTEMPT | recorded_rattle_direct | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L554) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L30) |
| HISTORY | archived_model_induction | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L586) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L45) |
| JOINT | archived_model_induction | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L616) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L57) |
| PAIRS | finite_enumeration | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L645) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L68) |
| LEARN | finite_reachability | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L674) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L81) |
| BIT | exhaustive_finite_encoding | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L728) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L94) |
| BUDGET | finite_layer_decomposition | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L869) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L109) |
| ORDER | recorded_component_test | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L918) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L123) |
| TICK | recorded_component_test | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L941) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L134) |
| VIEW | recorded_component_test | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L964) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L145) |
| COVER | finite_accounting_control | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L983) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L155) |
| QUESTION | open_question | [JSON](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Machine-Manifest.json#L1007) · [XML](https://github.com/AAkhtanin/radiolaria-radik/blob/ca8bc506ed6e9c2734a7d3a867a99dd0dcc5c8d4/docs/public/rattle-r6/Research-Appendix.xml#L167) |
