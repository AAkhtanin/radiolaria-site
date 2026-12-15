---
id: "radik-checkpoints"
route: "/radik/checkpoints/"
title: "Engineering checkpoints"
visitor_question: "What did the published Radik rehearsal demonstrate?"
short_answer: "Compare the Green Cockpit 21.2 field purchase on three physical Macs with the Green Cockpit 21.3-r05 live rehearsal on one Mac."
genre: "Engineering evidence"
sources: ["radik-green-field-and-live", "radik-green-21-3-rehearsal", "radik-green-21-2-field-purchase", "radik-green-21-2-guide", "radik-green-21-2-report", "radik-station-workshop"]
related_pages: ["/radik/play/", "/radik/local/", "/radik/principles/"]
updated_at: "2026-12-03"
---

## From local checks to the training release

[Follow the 31 engineering checkpoints](https://github.com/AAkhtanin/radiolaria-radik/blob/c946867168f2a3bead705c74dfebdeeba8148ba5/docs/public/green-r8-rc3/CHECKPOINTS.md) · [Read the register as CSV](https://github.com/AAkhtanin/radiolaria-radik/blob/c946867168f2a3bead705c74dfebdeeba8148ba5/docs/public/green-r8-rc3/CHECKPOINTS.csv)

## One field purchase and one live rehearsal

<!-- green-walkthrough-card -->

<h2 id="field-run-2026-12-03">A field purchase, from discovery to kitchen acceptance</h2>

[Public field records](https://github.com/AAkhtanin/radiolaria-radik/tree/d45533dfb1a15542032ce5201af0b181abcce328/docs/public/evidence/green-21-2-field-drs) · [Read the field milestone and see the four participant captures](/milestones/green-21-2-three-macs/).

**3 December 2026 · Green Cockpit 21.2 · three participants on three Macs · simulated funds**

The customer ordered one mushroom pizza and three lemonades. Their screen initially reported that the bank response was unavailable. The bank had recorded the payment, and the customer later saw the same kitchen ticket as the pizzeria. The signed documents let a reader follow this order across the participants’ records.

**21.75 GAME_EUR paid = 21.31 payable to the seller + 0.44 bank fee.**

| Follow the purchase | Inspect the record |
| --- | --- |
| The pizzeria published menus 1 and 2. | The seller signed each menu pointer and the external directory (DRS) acknowledged both publications. |
| The customer found the current menu. | A signed DRS `FOUND` reply selected revision 2. The order references its pointer and menu hash. |
| The bank recorded the payment. | A signed `POSTED` statement and a separate signed settlement bind the same order and its amounts. The bank’s local export reports one debit and a balance of 58.25 GAME_EUR. |
| The kitchen accepted the order. | The signed ticket binds that order and its bank statement. The kitchen runs under the pizzeria’s authority and signs its own acceptance. |

The two bank documents exported from the bank match the corresponding records supplied with the seller’s evidence, byte for byte. A later export from the customer also matches three files byte for byte: the order, the bank statement and the kitchen ticket. This additional comparison preserves the count of **11 distinct Ed25519 signatures**.

[Inspect the pinned checkpoint](https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/README.md) · [Download evidence ZIP](https://gitlab.com/radiolaria/radik/-/raw/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/downloads/RADIK_21_2_FIELD_DRS_TRACE_20261203_V2.zip?inline=false) · [Read the verifier](https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/verify.mjs)

### Verify the saved documents

Download the evidence ZIP (32,980 bytes). Its SHA-256 is:

```text
8acdb2ec588b8fb230d525ea3b02eb86813e7c19ea7fd38d3eeec6a060adf101
```

Extract the ZIP and open Terminal in its **RADIK_21_2_FIELD_DRS_TRACE** folder. Using Node.js, run:

```sh
shasum -a 256 -c SHA256SUMS.txt
node verify.mjs
```

The first command checks the 18 entries in the original file manifest. The verifier uses Node’s built-in modules to check the 11 distinct signatures and the links between the discovery, order, bank and kitchen records. It runs offline. The public keys identify the signers within this evidence set; establishing their external identity requires a trusted enrollment or fingerprint. For the later customer export, open the checkpoint directory in a repository checkout and run `node participants/customer/verify.mjs`. This checks all four [customer manifest entries](https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/participants/customer/SHA256SUMS.txt), including the three byte-identical copies above. The supplement is published alongside the original V2 ZIP. [Read the customer verifier](https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/participants/customer/verify.mjs).

### What was observed in the field

Participants supplied hardware details for three MacBook Pro computers: an M3 Pro with 36 GB on macOS 26.5.2, an M4 Pro with 48 GB on macOS 26.6.2, and an M5 with 24 GB on macOS 26.6.2. The VPS summary records three player keys and three public IPv4 addresses. The operator compared two routing tables and reported three distinct route-origin autonomous systems. The public package contains those summaries. The public summaries omit raw addresses and routing table contents.

The signature checks establish the documents for this particular order. The single-debit count and final wallet balance come from the bank’s local observation. The participant reports also describe a 60-second menu-request expiry during order entry and a separate live pricing question that stopped at `game_allowance_owned_participant`, using 0 of 9 role attempts. The kitchen recorded a local event. The session produced no end-to-end OpenTelemetry export, and the field package does not document the guests’ first-launch prompts.

The package does not establish ledger completeness, general exactly-once behavior, a new recovery or restart experiment, a model-call audit, or a packet or OTLP capture.

<h2 id="green-21-3-rehearsal">Three owners ask Green Cockpit, then settle one purchase</h2>

[Read the full saved answers and inspect the original purchase trace](/milestones/green-21-3-live-questions/).

**3 December 2026 · Green Cockpit 21.3-r05 · three installations on one physical Mac · simulated funds**

| Owner | Result in the rehearsal |
| --- | --- |
| Pizzeria and kitchen | Three completed role calls. Green Cockpit proposed keeping the mushroom pizza at 14.25. The owner approved menu revision 3 and the customer read it. |
| Bank | Three completed role calls. For a hypothetical 21.75 sale at 2%, half-up rounding gives a fee of 0.44 and a merchant payment of 21.31. |
| Customer | Three completed role calls. On menu 3 a mushroom pizza and two lemonades cost 19.25. The basket leaves 0.75 of the 20.00 shopping budget. |

Three questions across Orchestrator, Architect and Critic produced **nine completed live calls**, three per question.

**Actual settlement:** 19.25 GAME EUR paid, 0.39 fee and 18.86 to the merchant. The customer’s training account went from 80.00 to 60.75. When the first bank response was lost, the customer read the original outcome. There was one debit and one kitchen ticket. The draft survived over four minutes of typing delay, followed by a further pause of over two minutes before confirmation under fresh signed menu evidence.

After a full restart, all three installations reopened their saved role answers and the original order. The trace downloaded from history matched the original export byte for byte. It contained 18 spans, including five `drs.discover` and two `menu.read` spans. The original release published an XML summary and supporting instructions. The preserved OTLP exports are available with the [purchase trace](/milestones/green-21-3-live-questions/trace/): [original export](/assets/milestones/green-21-3-live-questions/purchase-original.otlp.json) and [export after restart](/assets/milestones/green-21-3-live-questions/purchase-after_restart.otlp.json). The customer measured the directory request and verified its signed response. An independent server-side DRS span was not observed. The 21.3 rehearsal used a single Mac. A new guest network route, first launch on a fresh Mac and a separate owner account each require their own observation before claiming coverage.

[Read the published XML](https://gitlab.com/radiolaria/radik/-/raw/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/REPORT.xml) · [Read the release guide](https://gitlab.com/radiolaria/radik/-/blob/3f3b8ba9d322313d555171f071d7787d49132c90/docs/public/online-pizzeria-21-3/README.md) · [Inspect the release commit](https://gitlab.com/radiolaria/radik/-/commit/3f3b8ba9d322313d555171f071d7787d49132c90) · [Review the earlier three-Mac field checkpoint](https://gitlab.com/radiolaria/radik/-/blob/e5de896206c72b68a985009ad43a6b15c438df20/docs/public/evidence/green-21-2-field-drs/README.md)

[View the full presentation](/radik/field-and-live/).

## Online Pizzeria 21.2 · one code, three local decisions

Three separate Apple Silicon installations on **one physical Mac** joined one room through the public VPS. A shared invitation code enrolled the installations; each claimed its own seat. The pizzeria admitted the players, the bank activated its tariff, and the seller accepted the fee before the customer confirmed the basket.

| Recorded 21.2 result | Value |
| --- | --- |
| Training purchase | **21.75 GAME EUR** |
| Merchant share and bank fee | **21.31 + 0.44** |
| Customer wallet after the debit | **58.25** from **80.00** |
| Effects | **One debit, one kitchen ticket** |
| Missing bank reply | Original bank and kitchen records compared; same order reopened in role history after restart |
| Model attempts | **0** |

The publisher's report records **eight signed artifacts checked**. It supplies the reported outcomes and scope; this XML is not a standalone replay of all eight original artifacts. The site's download check verifies the installer bytes. The separate verifier below belongs to Station–Workshop.

[Read the 21.2 acceptance XML](/radik/assets/21.2/downloads/FIELD_REPORT_21_2.xml) · [Field sheet](/radik/assets/21.2/downloads/FIELD_SHEET_EN.md) · [Pinned release guide](https://gitlab.com/radiolaria/radik/-/blob/013b4737c26151d6f2f3f2d77c71e6b7dcfca663/docs/public/online-pizzeria-21-2/README.md) · [Documentation commit](https://gitlab.com/radiolaria/radik/-/commit/013b4737c26151d6f2f3f2d77c71e6b7dcfca663) · [Installer commit](https://gitlab.com/radiolaria/radik/-/commit/74f90e6fed7a63a055a4d0cb18b84014e3f68964)

The later [3 December field purchase](#field-run-2026-12-03) involved three physical Macs. Its network observations and eleven verified signatures belong to that separate session. A second purchase at 22.10, a changed tariff, role rotation and a successful model-assisted price proposal remain outside that field purchase. The field evidence does not document the guests’ first-launch prompts.

Earlier two-round results belong to the [archived 21.1 field checkpoint](https://gitlab.com/radiolaria/radik/-/blob/2224d1b76d1ba13c151ab587f0cdc99f0ce93171/docs/public/online-pizzeria-field/README.md).

## Station → Workshop · who could authorize code authorship?

[Read the milestone on the workshop owner’s decision](/milestones/station-workshop-owner-decision/).

A station asked when a technician and a test stand would be free together for 35 minutes. The workshop returned a signed response requiring its own owner's decision. At that point it had spent zero author calls and installed zero modules.

1. **The workshop owner grants authority.** One live orchestrator call and one author call supplied source for the missing operation.
2. **Two local Hosts examine and admit the code.** Each Host checked the same 86-byte WebAssembly module on 8,000 inputs. The two hosts issued distinct local admissions. Each parent calculation consumed the return from its own child operation.
3. **The station accepts the signed proposal.** The workshop offered minutes **[95, 130)** from the beginning of the shift. The station accepted the proposal in the same case. There were zero bookings and zero equipment commands.

<img src="/radik/assets/21.2/media/station-workshop.svg" alt="The station asks for a document. A separate workshop-owner decision precedes authorship, and the signed offer returns to the station." width="1600" height="900" loading="lazy" decoding="async">

[Read the illustrated PDF](/radik/assets/21.2/downloads/PRESENTATION.pdf) · [Download editable slides](/radik/assets/21.2/downloads/PRESENTATION.pptx) · [Read the presentation text](/radik/assets/21.2/downloads/PRESENTATION.md) · [Claim-to-evidence map](/radik/assets/21.2/downloads/EVIDENCE_MAP.md)

### Inspect the saved case offline

[Download the evidence archive with HTML reader and verifier](/radik/assets/21.2/downloads/RADIK_STATION_WORKSHOP_PUBLIC_20261202.tar.gz) · [English experiment XML](/radik/assets/21.2/downloads/STATION_WORKSHOP.xml) · [Two admissions diagram](/radik/assets/21.2/media/two-local-admissions.svg)

1. Extract the evidence archive. In **Station Workshop**, open **index.html**. Follow the original request, the workshop’s owner grant and the resulting offer.
2. To rerun the public verifier, open Terminal in that folder and run `node verify.mjs`. The published replay used Node.js 26 and requires no network or model login.
3. The verifier checks the signed chains, rejects a genuine response attached to the wrong request, executes the supplied Wasm and checks the two recorded parent/child links. The private scheduling documents stay with the workshop. The publication includes an enrollment roster. Its independently communicated fingerprint is what allows a reviewer to establish trust in its keys.

The signed final offer binds the module hash and both parent identifiers. The public case also includes selected runtime details for inspection; these details are not all independently signed. The replay checks the saved relations and executes the supplied pure Wasm. It does not recreate the original owner interaction, service shutdown or native admission process.

Evidence archive: 68,375 bytes · SHA-256 `51166c8c54f888c3f24120c9520eb2eeb27989324141a56ae28d67fcde398c30`.

[Checkpoint source commit](https://gitlab.com/radiolaria/radik/-/commit/9b9ecd32d175da7c30d6ce7e42184f4b41828a10) · [Presentation commit](https://gitlab.com/radiolaria/radik/-/commit/884f2841528f53c9cd751b4de03a0f9f8a7d20c5) · [Published verifier and evidence map](https://gitlab.com/radiolaria/radik/-/blob/9b9ecd32d175da7c30d6ce7e42184f4b41828a10/docs/public/evidence/station-workshop-live-u3/README.md)

## Architecture and earlier live work

The architecture note traces a request across independent owners. Its diagrams show which party can approve an operation and which records connect the decisions. An earlier banking checkpoint shows a bank-authored tariff used in a training settlement. Each experiment has its own account of live calls, signed evidence and replay conditions.

[Architecture PDF](/radik/assets/21.2/downloads/ARCHITECTURE.pdf) · [Architecture commit](https://gitlab.com/radiolaria/radik/-/commit/3b785edbe0150e39b31f47da25ca6a6507880d16) · [Bank-authored tariff and settlement](https://gitlab.com/radiolaria/radik/-/blob/64da091d791f82318c9885bad68688dc2041d857/docs/public/evidence/bank-authored-tariff-settlement/README.md)

## Read the architecture in familiar engineering terms

[Stable intermediate results, information hiding, bounded work and owner decisions](/radik/principles/) connect the observed mechanisms to established systems concepts. The source map keeps those interpretations separate from the recorded tests.
