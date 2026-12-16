---
id: "milestone-mill-directory-identity"
route: "/milestones/mill-directory-identity/"
title: "The mill was there all three times. Why did the kitchen find it only once?"
visitor_question: "How did the kitchen know it was talking to directory B?"
short_answer: "A separate channel supplied a fingerprint before the operator saw the card. Only the matching case led to permission and a product search. The two unasked questions have no result count."
genre: "milestone"
sources: ["milestone-source-bd6c31b4176b5c49", "milestone-source-5a34a3aa346e6782", "milestone-source-a060ed20c5a0fa60"]
related_pages: ["/understand/multiroot/#move", "/milestones/", "/milestones/mill-discovery-choice/", "/radik/download/"]
updated_at: "2026-12-16"
---

Experiment · 2026-12-15 · Radik

**M1b · Three restores on one computer · Programmatic operator**

The mill kept its flour on the market through all three trials. The kitchen found it once. What should it report for the other two runs?

In our [earlier experiment](/milestones/mill-discovery-choice/), the kitchen checked a short code against the directory card it had received. Songbo Bu asked how the kitchen knew what identity to expect before it saw that card.

[Download the three trials](/assets/milestones/mill-directory-identity/RADIK_M1B_READER_EN.zip)

## What would you write in the empty cells?

We restored the same clean kitchen three times. Directory B, the mill, its signed offer and the purchasing rule stayed fixed. We changed the evidence available to the kitchen’s operator.

| What the kitchen had | Operator’s decision | Flour queries sent | Listings found |
| --- | --- | ---: | ---: |
| B’s address alone | Ask for identity | 0 | — |
| B’s card and a matching fingerprint | Allow a read-only search | 2 | 1 |
| The very same card and a conflicting fingerprint | Withhold permission | 0 | — |

<details>
<summary>Why leave two dashes when the mill was there all along?</summary>

We could see the mill from the experiment’s observation point. The kitchen could only report what it had asked. In the first and third runs it never asked for flour.

Earlier, directory A had actually answered a flour query after the mill withdrew. **That answer really was zero.** We included the original signed reply for comparison.

</details>

## How the kitchen got a second opinion

Before the kitchen inspected the card, a process on the owner’s side read the directory’s public certificate directly. The kitchen operator received its full fingerprint through a separate channel. We also prepared a conflicting fingerprint from a different test certificate.

The matching fingerprint let the operator make a decision. The operator still had to grant permission to search. An identity check went out first. The first flour lookup found the mill. Opening the result checked the same listing again. **Two lookups, one offer.**

Vale Stone Mill signed a reply confirming availability for one bag. Its signed terms set the price of one kilogram at **2.45 GAME EUR**. The kitchen’s limit was 3.00. Nothing was ordered or reserved.

## How do we know the mill stayed there?

Seven observations followed the service through the final trial. The withdrawal came afterwards. The lab kept the listing in B throughout this comparison. The zero from A comes from the earlier move.

A program acted as the kitchen operator on one laboratory computer. Both channels shared an administrator. We trusted the owner-side channel to identify B correctly. The operator withheld consent in the conflict trial. We did not test an incorrect manual approval. Local observations record when no request left the kitchen.

## Change one digit yourself

Extract the ZIP and open **Reader/index.html**. Switch between matching and conflicting fingerprints, then inspect the earlier zero. You can read the records offline without installing anything.

With Node.js 22.12 or later, run these commands from **Reader**.

```sh
node verify.mjs
node controls.mjs
node verify.mjs --expect owner
node verify.mjs --expect control
```

To try your own comparison, copy the full fingerprint shown in the reader, change its last digit and pass it to `node verify.mjs --expect`. This predicts the operator’s decision offline. It grants no permission and sends no query. The recorded conflict used a second certificate.

[Go back to the wet bag and competing mills](/milestones/mill-discovery-choice/)

<!-- milestone-evidence -->
