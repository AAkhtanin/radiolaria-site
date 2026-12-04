---
id: "radik-principles"
route: "/radik/principles/"
title: "Useful computation under its owner's control"
visitor_question: "What engineering principles can I inspect in Radik?"
short_answer: "Trace stable intermediate results, explicit interfaces and independent owner decisions back to recorded examples."
genre: "Engineering evidence"
sources: ["radik-green-21-2-guide", "radik-station-workshop"]
related_pages: ["/radik/checkpoints/", "/radik/local/"]
updated_at: "2026-12-03"
---

The Station–Workshop record follows a concrete question: who can authorize a workshop to create and run the computation it needs? The owner decision, two local admissions and signed outcomes make that boundary inspectable. The terms below describe how those mechanisms fit together.

## Stable intermediate results

The same 86-byte module was retained with an exact hash, examined in two execution contexts and used in each context's parent calculation. A checked component can support later work without recreating every earlier step. A receiving owner still decides whether it may execute there.

This is a useful application of **stable intermediate forms**: preserve completed parts so further work can build on them. The correspondence describes composition; it does not imply perpetual validity, automatic publication to a directory or a measured speedup for this application. [Conceptual source: Simon, 1962](https://web.mit.edu/6.033/2007/wwwdocs/papers/protected/simon-complexity.pdf).

## Explicit interfaces and information hiding

The station requested a result through an interface. The workshop retained its scheduling inputs and its authority to approve code authorship. The station could inspect the signed offer and the public evidence made available for review.

**Information hiding** organizes a module around internal design decisions that other modules do not need to depend on. In Radik, permissions, signatures and local admission supply additional operational boundaries. Task decomposition and authority topology remain distinct: a child operation does not automatically create an independent owner. [Conceptual source: Parnas, 1972](https://doi.org/10.1145/361598.361623).

## Bounded search and explicit acceptance

The workshop's grant allowed one orchestrator call and one author call. Each host examined the supplied module over all 8,000 inputs in the declared finite domain. The result is an exact, bounded claim that a reader can check.

**Bounded rationality** is a useful vocabulary for decisions made with limited information and computation. Radik's published grant and exam specify the actual allowance and acceptance conditions. An authorization rule such as requiring the owner to change a budget or acceptance condition is a rule of this system; it is not supplied by the theory of bounded rationality. [Conceptual source: Simon, 1955](https://iiif.library.cmu.edu/file/Simon_box00063_fld04838_bdl0001_doc0001/Simon_box00063_fld04838_bdl0001_doc0001.pdf).

## Local work and exchange of results

Generation and examination were local work. The two participants exchanged requests and signed outcomes. This gives a concrete way to discuss limited coupling between components while preserving explicit interfaces.

**Near decomposability** concerns systems whose internal and intercomponent interactions can be treated on different time scales under specified mathematical conditions. It is an architectural analogy here: the published experiment does not establish a Simon–Ando dynamic model, quantitative separation of time scales or an error bound for aggregation. Message frequency alone does not determine authority. [Conceptual source: Simon and Ando, 1961](https://www.jstor.org/stable/1909285).

## Put the owner's attention at the decision

The workshop presented the need for a decision before model authorship began. In the game, the owner reviews the exact action: a fee, a price publication or a purchase. The saved records remain available for inspection, including unresolved outcomes.

Treating **attention as a limited resource** helps explain this interface goal. It is a design principle; no measured reduction in human workload is claimed by these checkpoints. [Conceptual source: Simon, 1971](https://atelierdesfuturs.org/wp-content/uploads/2025/07/1971-simon.pdf).

## Inspect the mechanisms

[Station–Workshop presentation](/radik/assets/21.2/downloads/PRESENTATION.pdf) · [Claim-to-evidence map](/radik/assets/21.2/downloads/EVIDENCE_MAP.md) · [Offline evidence and verification commands](/radik/checkpoints/#inspect-the-saved-case-offline) · [One task across independent owners](/understand/one-request/)

These are specific correspondences between established concepts and observed mechanisms. The implementation evidence remains the basis for claims about Radik. Full bibliographic details and the reviewed scope are available in the [source map](/radik/assets/21.2/downloads/ENGINEERING_SOURCES.json).
