# Radiolaria · Architecture · R10 · Internal review

Logical roles and document dependencies. These diagrams are not network traces. Each view has its own scope and sources.

## SYSTEM VIEW · One request, two kinds of outcome

Radiolaria assembles work around a goal. Each Root decides what may happen to its own resources.

Logical relations

1. Person → Root · route · Intent (Work or request)
2. Local DRS → Root · route · Evidence (Data or evidence)
3. Root · route → BSEP · Route (Local decision)
4. BSEP → Architect · Projection (Data or evidence)
5. Architect → Runtime · Proposal (Work or request)
6. Runtime → Work · Topology (Work or request)
7. Work → Another Root · Scoped ask (Work or request)
8. Another Root → Work · Reply / refusal (Data or evidence)
9. Work → Post V&V + GT · Candidate (Data or evidence)
10. Post V&V + GT → Root · result · Review (Data or evidence)
11. Root · result → Answer · Answer (Data or evidence)
12. Root · result → ActionCommitPacket · If authorized (Local decision)
13. ActionCommitPacket → Host · Firewall · Scoped grant (Local decision)
14. Host · Firewall → Receipt · Outcome (Data or evidence)
15. Answer → Local DRS · If saved (Data or evidence)

The same Root makes two decisions. First it accepts a route. Later it can accept an answer, ask for evidence, hold or reject the result. Only a separate current commitment can lead to an effect. A peer returns permitted evidence and retains its own authority. Roles can recur. A task can skip the model or the peer.

### Where are the boundaries?

Root · The local owner controls its own resources. In a multi-owner task each participant has its own decision, operation history and disclosure rules. A partial, held or conflicting result stays visible.

Runtime · The graph describes what work depends on. Different roles can run in one process. Equal icons can denote repeated reviews by the same owner. A branch alone creates no new authority.

History · A verified receipt can inform a later task. The ledger and cryptographic seal bind recorded evidence. Meaning, applicability and permission require their own checks.

[Architecture lock](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/current_architecture_lock_v01.md#L255-L318) · [Geometry Atlas](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/02_geometry.md) · [MultiRoot](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/multiroot_v01.py#L875)

## GEO–1   /   KERNEL · Who turns a proposal into work?

The architect proposes structure and checks. The runtime builds the executable graph and binds inputs to actual results.

Logical relations

1. Orchestrator → WorldState · DRS · Proposed route (Work or request)
2. WorldState · DRS → AVF · Candidates (Data or evidence)
3. AVF → Root · Ranking (Data or evidence)
4. Root → BSEP · Scope (Local decision)
5. BSEP → Architect · Role projection (Data or evidence)
6. Architect → Runtime · Proposal (Work or request)
7. Runtime → Parent Work · Topology (Work or request)
8. Parent Work → Child Work · Contract (Work or request)
9. Child Work → Child result · Result (Data or evidence)
10. Child result → Consumer · Output field (Data or evidence)
11. Consumer → USED · Binding (Work or request)

How can we tell that a field was used? The Bounded Semantic Evidence Packet (BSEP) limits the facts, missing evidence and uncertainty visible to a role. A route proposal can precede it. The consumer records the producer, result ID, field and destination. A literal with the same value cannot establish that path. A child stays within its parent's scope and budget.

### Which part of a return was consumed?

A parent describes the purpose, types, limits and expected return of a child. The graph fixes dependencies. Eligible children can run separately. The parent combines their results in its own input positions.

The producer and consumer are linked through a particular result and output field. A record can also document that the value was ignored with a reason, rejected or blocked. An equal final number alone cannot tell these cases apart.

[Architecture lock](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/current_architecture_lock_v01.md#L255-L318) · [Work · USED](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/work_composition_v01.py#L350-L364) · [BSEP](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/context_packets.py#L984-L1081)

## GEO–2   /   KERNEL · Who can authorize an effect?

Validation, acceptance and permission to change a resource are separate decisions. Follow the exits from the local Root.

Logical relations

1. Work → Post V&V · Proposal (Data or evidence)
2. Post V&V → GT · Checked set (Data or evidence)
3. GT → Root · Advice (Data or evidence)
4. Root → Hold or reject · Blocked or pending (Stop or uncertainty)
5. Root → Information · Accepted output (Data or evidence)
6. Root → ActionCommitPacket · Exact grant (Local decision)
7. ActionCommitPacket → Host · Binding (Local decision)
8. Host → Effect Firewall · Current check (Work or request)
9. Effect Firewall → Corridor · Dispatch (Work or request)
10. Corridor → EvidenceReceipt · Outcome (Data or evidence)

The next action needs its own decision. Post-verification and validation (Post V&V) checks the candidate. The Game Theory validator (GT) advises. Identity, scope, time and policy can still block the operation. The Host checks bound code and inputs against current state. The receipt records an outcome. Offline replay examines history without repeating the operation.

### What if the reply disappears?

Before dispatch, missing evidence, absent user permission and an explicit policy prohibition call for different responses. A hard violation closes the path even when the recommendation is favorable.

After dispatch, a missing reply leaves the observer uncertain. Keep the operation identity, look up its recorded state and reconcile before considering another effect. A new ID alone cannot settle the previous outcome.

[Root decision](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/root_decision_v01.py#L649-L735) · [Host](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/work_execution_host_v01.py#L323-L395) · [Firewall](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/effect_firewall_v01.py) · [Replay](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/integrity_replay_v01.py)

## GEO–3   /   KERNEL · What survives a change of state?

In the G52 restart record the measurement stays at 106. A new calibration changes which conclusion holds.

Logical relations

1. Source v1 → 106 − 10 = 96 · Previously valid (Data or evidence)
2. 106 − 10 = 96 → Local history · Preserve (Data or evidence)
3. Local history → Restart · Reopen (Data or evidence)
4. Restart → Current check · Check v1 (Work or request)
5. Current check → v1 withdrawn · No active reuse (Stop or uncertainty)
6. v1 withdrawn → Source v2 · Seek a replacement (Work or request)
7. Source v2 → 106 − 4 = 102 · Admitted v2 (Data or evidence)
8. 106 − 4 = 102 → Local Root · New finding (Data or evidence)
9. Local Root → REVIEW_REQUIRED · Accept finding (Local decision)

A correct result can require review. The owner accepts the finding that another review is required. A fresh status signature does not extend the life of the source. Task lifetime, record validity, authority and connection lifetime each have a clock. G52 used two processes and pinned keys.

### Which clock governs G52?

The source window ends at min(valid_to, PT + TTL, source_observed_at + max_age). The upper bound is excluded. A status response has its own window. The receiver must satisfy both windows and the request deadline.

An imported summary can still be found after revocation. The active body must pass the current check. The historical observation and its old decision remain attributable to their original versions.

[G52](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/gate5_lifecycle_restart_checkpoint_v01.md#L57) · [External DRS](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/external_drs/gate5_contracts_v01.py#L301-L335) · [Time](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/03_time_memory.md)

## GEO–4   /   KERNEL · What does a directory return?

A local record, a directory listing and a seller's own document answer different questions. Follow the Green discovery profile.

Logical relations

1. Local DRS → Current query · Prior evidence (Data or evidence)
2. Current query → Buyer Root · Eligibility (Data or evidence)
3. Buyer Root → Directory A · Query A (Work or request)
4. Buyer Root → Directory B · If B allowed (Work or request)
5. Directory B → Buyer checks · Signed listing (Data or evidence)
6. Buyer checks → Seller · DOMAIN_QUOTE (Work or request)
7. Seller → Signed quote · Seller signs (Data or evidence)
8. Signed quote → Buyer Root · Check response (Data or evidence)
9. Buyer Root → Local history · If retained (Data or evidence)

No query and an empty answer are distinguishable. A signed zero describes one search. Without authorization for B there is no query to B and no count. With a trusted directory identity the buyer can obtain a listing, recheck it and ask its owner for a quote. DRS helps locate records and references. The seller controls the terms. Arrows represent logical exchanges, even when a relay carries messages.

### How much does the directory know?

A local reference can identify its owner, scope, revision and source without holding all underlying private material. A current external listing can locate the owner. The buyer rechecks the listing and the seller’s signed response separately.

In the M1b identity check, a separately supplied fingerprint had to match the directory. Comparing a card with a value from that same card would not provide an independent basis. Permission to read an offer stops short of a purchase.

[M1b](https://radiolaria.dev/milestones/mill-directory-identity/) · [Discovery](https://github.com/AAkhtanin/radiolaria-radik/blob/601eef215dd837c7902ffc91a43805bdae02d43d/source/green-r8-rc3/mac/Mac_client/candidate/app/home_discovery.py#L193-L275) · [M1–M4](https://radiolaria.dev/milestones/mill-discovery-choice/)

## GEO–5   /   KERNEL · Who checks the solver?

In the Wedding seating problem a quantum processor sampled possible plans. A classical checker tested them against the original conditions.

Logical relations

1. Seating task → Encoding · Encode (Work or request)
2. Encoding → Amazon Braket · Circuit (Work or request)
3. Amazon Braket → Rigetti · Two jobs (Work or request)
4. Rigetti → Measurements · Samples (Data or evidence)
5. Measurements → Classical checker · Decode (Data or evidence)
6. Seating task → Classical checker · Constraints (Data or evidence)
7. Classical checker → Rejected · Infeasible (Stop or uncertainty)
8. Classical checker → Feasible samples · Feasible (Data or evidence)
9. Feasible samples → Consumer · Selected result (Work or request)

A measurement is a candidate. Of 1,000 shots in each run, 33 and 42 satisfied the constraints. They represented 16 and 20 distinct feasible plans. The other samples matter too. They show why the original checker stays outside the sampler. These records establish use of measured results within a finite task. They make no speedup claim.

### What does a common contract buy?

Code, a language model and a device can contribute different types of results. Each needs an admitted adapter and a task-specific check. In this case the original constraints reach the checker separately from the measured bit strings.

[Wedding](https://radiolaria.dev/demonstrations/wedding/#quantum) · [Compute](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/04_compute.md) · [Evidence](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/13_verification.md)

## GEO–6   /   KERNEL · When the answer stays the same, what changed?

Airline · CP-BUDGET. Compare two recorded allocations for the same price preference. Each spends nine Work calls.

Comparison

1. Earlier evidence → Pressure · Comparable prior (Observed value)
2. Pressure → Budget · Weights (Budget allocation)
3. Budget → Reserved · Reserve first (Budget allocation)
4. Budget → Baseline · 7 optional (Budget allocation)
5. Budget → With adverse history · 7 optional (Budget allocation)
6. Baseline → €790 · Price first (Observed value)
7. With adverse history → €790 · Price first (Observed value)

One inspection moved. The total stayed fixed. The branches compare separate runs. Within each one, required calls are protected before remaining calls are distributed. Changing the preference instead, in CP-STRATEGY, moved the prepared offer from €790 to €815. Selection and allocation answer different questions. Each owner still decides independently. No ticket was purchased here.

### What exactly did the budget constrain?

One unit in this profile is a Work call. The calculation reserves required calls, respects lower and upper bounds and allocates the remaining units. The two branches are alternative budgets. Adding them together would double-count the experiment.

[Pressure budget](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/gate4_pressure_budget_v01.py) · [Strategy](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/gate4_strategy_reference_v01.py) · [Airline](https://radiolaria.dev/demonstrations/airline/)

## GEO–7   /   KERNEL · How can a task gain a missing operation?

One Green installation needs the first 35 minutes shared by a technician and a test stand. The local catalogue lacks that selector.

Logical relations

1. Calendars → Missing selector · Find overlap (Work or request)
2. Missing selector → Author · Specification (Work or request)
3. Author → Host · Candidate code (Data or evidence)
4. Host → Root · Examination (Data or evidence)
5. Root → Child Work · Admit module (Local decision)
6. Child Work → Parent result · Used position (Data or evidence)
7. Host → Local DRS · Source for later use (Data or evidence)
8. Local DRS → Revised task · Lookup hit (Data or evidence)
9. Revised task → Fresh admission · Check again (Work or request)
10. Fresh admission → No 35-minute slot · New computation (Data or evidence)

What travels to the next task? The source was found again. Another examination and admission were needed before the same bytes could run on changed inputs. The first task used an orchestrator and an author. The next one needed only the orchestrator. The result was a planning answer. The stand was never booked.

### Where is the trust boundary for new code?

The author supplies a candidate. The receiving Host examines the module against its specified finite domain. Local admission binds a particular implementation. This examination covered 8,000 inputs for this selector. It gives no general guarantee for arbitrary code.

[Green](https://radiolaria.dev/milestones/green-live-missing-operation/) · [U4](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_checkpoint_v01.md#L172) · [Experience](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/05_experience.md)

## RADIK   /   PILOT · How Radik uses the kernel

Green Cockpit is the interface. Radik connects a task profile to Radiolaria. Here an informational request can follow either of two paths.

Logical relations

1. Green Cockpit → Radik · intake · Request (Work or request)
2. Radik · intake → Local DRS · Lookup (Work or request)
3. Local DRS → Orchestrator · Miss (Work or request)
4. Orchestrator → Root → BSEP · Candidates (Work or request)
5. Root → BSEP → Architect · Projection (Data or evidence)
6. Architect → Runtime · Work · Proposal (Work or request)
7. Runtime · Work → Critic · Actual result (Data or evidence)
8. Critic → Root · Critique (Data or evidence)
9. Local DRS → Revalidation · Hit (Data or evidence)
10. Revalidation → Reuse Work · Still valid (Work or request)
11. Reuse Work → Root · Reuse result (Data or evidence)
12. Root → Task store · If accepted (Data or evidence)

An orchestrator can act before BSEP. On a miss the orchestrator proposes a route. After a temporal query, ranking and route acceptance, the architect receives a limited projection. The critic reviews the proposal alongside the executed result. On a hit the profile checks applicability again and performs Work without calling the provider. The original expiry can only stay or shorten. This view describes the pinned Pilot profile.

### Inside Radik · interface, controller, kernel and storage

Green Cockpit · The user supplies a goal and chooses allowed sources. The interface presents the current case. Its lifetime can differ from that of a published service or a retained task.

Radik · The application binds a domain profile to typed work. In the dynamic Pilot path, dynamic_native.py coordinates intake and reuse. dynamic_roles.py handles role-specific contributions. dynamic_semantics.py prepares the bounded evidence.

Radiolaria · Native mechanisms govern the route, context, admitted work, result checks and local decisions. A model call consumes an allowed context and budget. An operation changing a resource requires a separate path through the Host.

Storage · task_store.py retains accepted results. Local DRS resolves relevant sources. In network profiles separate services support discovery and document exchange. A trace can correlate events across a run without becoming the owner’s decision record.

[Pilot](https://github.com/AAkhtanin/radiolaria-radik/blob/c575eed0095cbaf72bee5914a492c1429df4d010/pilot/mac/app/dynamic_native.py#L620-L732) · [BSEP](https://github.com/AAkhtanin/radiolaria-radik/blob/c575eed0095cbaf72bee5914a492c1429df4d010/pilot/mac/app/dynamic_semantics.py#L149-L241) · [Critic](https://github.com/AAkhtanin/radiolaria-radik/blob/c575eed0095cbaf72bee5914a492c1429df4d010/pilot/mac/app/dynamic_roles.py#L619-L633) · [Task store](https://github.com/AAkhtanin/radiolaria-radik/blob/c575eed0095cbaf72bee5914a492c1429df4d010/pilot/mac/app/task_store.py#L516)

## RADIK   /   STATION × WORKSHOP · Whose permission was missing?

Station and Workshop · two Green installations on one Mac. A request for 35 minutes reaches the limit of another owner's authority.

Logical relations

1. Station → Workshop · 35 min (Work or request)
2. Workshop → Owner required · Signed reply (Stop or uncertainty)
3. Owner required → Owner grant · Local decision (Local decision)
4. Owner grant → Wasm · Bounded calls (Local decision)
5. Wasm → Host · Green · Same bytes (Data or evidence)
6. Wasm → Host · Workshop · Same bytes (Data or evidence)
7. Host · Green → Parent A · Admission A (Work or request)
8. Host · Workshop → Parent B · Admission B (Work or request)
9. Parent B → Workshop offer · Parent ID B (Data or evidence)
10. Parent A → Workshop offer · Parent ID A (Data or evidence)
11. Workshop offer → Station · Offer (Data or evidence)

Two Hosts examined the same bytes independently. Both contexts are within the workshop grant. Each parent consumed its own child result. A new signed request continued the case. The final offer binds both parent IDs and the module. The station accepted a planning document. No command reached the equipment.

### Why does the offer bind two parents?

For input 843 the selector returned position 4. Each context recorded the actual /value field as USED, with its own child result ID. The station could check which request the offer answered. Moving a genuine answer to a different request broke that binding.

[Station](https://radiolaria.dev/milestones/station-workshop-owner-decision/) · [U3](https://github.com/AAkhtanin/radiolaria-radik/blob/9b9ecd32d175da7c30d6ce7e42184f4b41828a10/docs/public/evidence/station-workshop-live-u3/README.md#L24-L38)

## RADIK   /   WASM · How did 95 bytes enter a real calculation?

Radik · 67 GAME EUR. A bank first qualifies a tariff. In a separate sale a fresh Host examines the same module again.

Document dependencies

1. Bank author → Examination · Wasm text (Work or request)
2. Examination → Admitted Wasm · Admit (Local decision)
3. Admitted Wasm → Fresh Host · Requalify (Data or evidence)
4. Fresh Host → Bank · Qualification (Data or evidence)
5. Bank → Pizzeria · Terms (Data or evidence)
6. Pizzeria → Buyer · Offer (Data or evidence)
7. Buyer → Tariff Work · Gross amount (Data or evidence)
8. Tariff Work → Parent Work · Fee 50 (Data or evidence)
9. Parent Work → Bank decision · Posting input (Data or evidence)
10. Bank decision → Kitchen ticket · Payment evidence (Data or evidence)

The parent used the returned fee. Amounts are in minor units of training money. The authoring session made no purchase. In the sale the bank posted a balanced entry, and the kitchen made its own acceptance decision. The payment link is a document dependency. It does not establish a direct network connection between bank and kitchen.

### What does the sale prove beyond arithmetic?

The bank examined the finite tariff over 8,000 inputs. In the separate sale the parent bound the fee to the accepted module’s return. The bank’s posting and the kitchen’s ticket each have their own owner. The training sale involved twelve live role calls.

[Checkpoint](https://radiolaria.dev/milestones/radik-bank-authored-tariff/) · [Bank evidence](https://github.com/AAkhtanin/radiolaria-radik/blob/c575eed0095cbaf72bee5914a492c1429df4d010/docs/public/evidence/bank-authored-tariff-settlement/README.md)

## RADIK   /   GREEN 21.2 · Where was the missing reply?

Green 21.2 · 21.75 GAME EUR · three owners. This is a map of the participants’ records. The buyer’s first screen could not settle what the bank had done.

Document dependencies

1. External DRS → Buyer · Discovery (Data or evidence)
2. Buyer → Bank · Payment request (Work or request)
3. Bank → Bank record · Posted (Data or evidence)
4. Buyer → Buyer view · No reply (Stop or uncertainty)
5. Bank record → Payment proof · Existing record (Data or evidence)
6. Payment proof → Recovered order · Reconciliation (Data or evidence)
7. Buyer → Kitchen · Order + statement (Work or request)
8. Kitchen → Signed ticket · Acceptance (Local decision)
9. Signed ticket → Recovered order · Same ticket (Data or evidence)

Missing at the buyer, recorded at the bank. The bank screen showed one debit. That observation cannot establish completeness of the ledger. The kitchen signed independently. The three Mac identities come from participant reports. No end-to-end trace was captured here. Green 21.3 was a separate 19.25 GAME EUR session with three installations on one Mac and 18 recorded spans.

### Where does the trace end?

The 21.2 order contained one mushroom pizza and three lemonades. The client could supply the order and bank statement to the kitchen. The kitchen issued its own signed ticket. This was a training transaction ending at simulated kitchen acceptance.

In 21.3 the basket contained two lemonades. The purchase trace records 15 customer spans, 2 bank spans and 1 kitchen span. The nine model calls are recorded separately. The directory observations are client-side.

[Green 21.2](https://radiolaria.dev/milestones/green-21-2-three-macs/#participant-views) · [Green 21.3](https://radiolaria.dev/milestones/green-21-3-live-questions/) · [OTLP](https://radiolaria.dev/milestones/green-21-3-live-questions/trace/) · [Recovery](https://radiolaria.dev/milestones/radik-checkout-recovery-and-private-views/)

## RADIK   /   GREEN R8-RC3 · What survives a delisting?

Green R8-RC3 · two Macs. The seller privately chose a stock of 77 bags and a price. The other installation began with a single word.

Chronology

1. Sunny Mill → External DRS · Publish (Listing or next event)
2. External DRS → Home · Reference (Recorded observation)
3. Home → Quote 1 · Ask seller (Listing or next event)
4. Quote 1 → Withdrawn · Then delisted (Listing removed)
5. Withdrawn → Same seller · Relist (Listing or next event)
6. Same seller → Quotes 2 and 3 · Two replies (Recorded observation)
7. Quotes 2 and 3 → Withdrawn again · Delisted (Listing removed)
8. Withdrawn again → Restart · Next session (Listing or next event)
9. Restart → Buyer history · Reopen (Recorded observation)
10. Buyer history → Byte comparison · Compare copies (Recorded observation)

The directory reports the present. The quote records the past. Read this view as a chronology. The directory helped the buyer locate the seller. The seller signed three separate replies across two prices. A withdrawal removed the listing while the historical quotes remained readable. None of those documents promises a future sale.

### Can the shop answer while a private task is open?

The seller handled the third request in 58.398 ms. The buyer observed 189.299 ms end to end. The two clocks cover different intervals. The shop completed before the first recorded model attempt. The record supports overlap with an open task, without establishing concurrent inference.

[Sunny Mill](https://radiolaria.dev/milestones/green-r8-rc3-two-macs/) · [Directory](https://radiolaria.dev/milestones/mill-directory-identity/) · [Linux](https://radiolaria.dev/milestones/green-linux-seller/)

## LOCAL STUDY · E · R10 AVF · Is it worth asking the bank?

The kitchen has one inquiry left. Expected loss already includes the price of the question. A lower number is better.

Logical relations

1. Decide now → Local AVF · 440 (Data or evidence)
2. Ask Oak → Local AVF · 440⅓ (Data or evidence)
3. Ask X → Local AVF · 437 (Data or evidence)
4. Local AVF → Conditional plan · Plan X (Work or request)
5. Conditional plan → Slot ledger · Claim once (Work or request)
6. Slot ledger → Buyer Root · Seek approval (Work or request)
7. Buyer Root → Bank X · Ask once (Local decision)
8. Margin rule → Bank X · Threshold (Data or evidence)
9. Bank X → Signed signal · Reply (Data or evidence)
10. Signed signal → Checked input · ALERT (Data or evidence)
11. Checked input → Recommend Rye + Y · Apply plan (Work or request)

Three units saved in expectation. No money moved. The price of asking X is 2. Compared with 440 for deciding now, the expected loss falls to 437. The buyer claims a slot and authorizes a single inquiry separately. X returns a nonbinding ALERT. The checked signal selects the Rye + Y branch already in the plan. The ranking stays fixed. The kitchen makes a recommendation and stops.

### What entered the next calculation?

The kitchen compares acting immediately with two possible inquiries. The adverse prior is 1/5. Oak and X supplied the test terms. Rye + Y is the buyer’s modeled fallback. The forecast contains a conditional plan, without a final recommendation. With X chosen, CLEAR would favor Oak + X. ALERT leads to Rye + Y. Only ALERT was observed.

Both bids supplied the comparison. The parent used the policy, signal, reason and evidence basis from the current return. The admission window, issuer, case, terms and original operation must match. The reported margin 5 − 2 = 3 uses the bank’s own expense. The buyer’s cost of asking also happens to be 2. These are separate inputs.

The local ledger committed one slot. The buyer then issued ASK_ONCE. Sending consumed 2 of 8 modeled units exactly once, leaving 6 and no slots. The resulting branch would cost 443 + 2 = 445. The ex ante mean was 437. These figures describe modeled losses. There was no payment or call to a language model in E.



## LOCAL STUDY · E · STATUS_ONLY · A reply can arrive too late for a decision

A separate interrupted case. The buyer has sent one question and counted its cost. X has recorded an answer. The buyer still does not know it.

Logical relations

1. Buyer Root → Sent once · One release (Local decision)
2. Sent once → Bank X · Inquiry (Work or request)
3. Bank X → Stored reply · Record (Data or evidence)
4. Sent once → UNKNOWN · Interrupted (Stop or uncertainty)
5. UNKNOWN → Restart · Reopen (Work or request)
6. Restart → Read grant · Fresh grant (Local decision)
7. Read grant → Status request · Read once (Work or request)
8. Status request → Original status · Read status (Work or request)
9. Stored reply → Original status · Original (Data or evidence)
10. Grant expired → ARCHIVED · Out of window (Stop or uncertainty)
11. Original status → ARCHIVED · ALERT (Data or evidence)

The buyer recovers evidence. The permission remains expired. The status check used a new read permission one contract second after the earlier grant ended. The buyer retained the original reply, the single cost and zero available slots. There was no new recommendation or purchase. In the separate B1 study, a timely status read did feed the decision.

### What is the role of arrival order?

The local test fixed both arrival orders at the buyer’s lock. In one case the first bid from Oak lost on value. In the other X claimed the slot first, so Oak found it spent. Both times only X received a question. Interruption was introduced separately. Arrival order did not cause the lost observation.

A new process found UNKNOWN with 2 units already counted and no status read yet. A fresh STATUS_ONLY permission retrieved the original response. The contract clock was one second past expiry. The response remained evidence of what X had said, with no new recommendation.



## LOCAL STUDY · A1–A3 · M6 · The buyer’s best offer can fail

In the expanded M6 search the kitchen prefers Oak + X for 433. The three compatible deals lie on the Pareto frontier. Each partner can still decline.

Logical relations

1. Search A → Search A + B · Search more (Work or request)
2. Search A + B → Kitchen · Buyer cost (Data or evidence)
3. Kitchen → Oak · Proposal (Work or request)
4. Kitchen → X · Proposal (Work or request)
5. X → Deal blocked · Refusal (Stop or uncertainty)
6. Y · new terms → New comparison · New fee (Data or evidence)
7. New comparison → Kitchen · New winner (Data or evidence)
8. Kitchen → Rye & Y · Seek consent (Work or request)
9. Rye & Y → Training inventory · Hold and release (Local decision)

A Pareto frontier gives no right to transact. X requires a margin of at least 4 and sees only 3. In a new revision Y changes its price. The kitchen compares again and obtains two new conditional agreements. The simulated hold and release changed inventory. There was no payment. X’s refusal here is a different event from the warning in R10.

### Why 7, 10 and 22?

Before the second search the buyer had 440. With the extra search cost already incurred its new best is 433, improving by 7. In the expanded pool the two leading alternatives differ by 443 − 433 = 10. Comparing sums of five utilities changes the objective. Rye + Y leads by 217 − 195 = 22. This sum is a diagnostic within the study. There is no shared decision maker.



## LOCAL STUDY · C1 · C2 · Who should answer a missing field?

A child asks its direct parent. If a local fact is sufficient the question stops there. Only the presenting role can take the unresolved preference to the owner.

Logical relations

1. Child Work → Direct parent · Ask parent (Work or request)
2. Direct parent → Presenter · If unresolved (Work or request)
3. Presenter → Owner · Clarify (Work or request)
4. Owner → Language role · Reply (Data or evidence)
5. Language role → Local review · Interpretation (Data or evidence)
6. Local review → Parent · Send down (Data or evidence)
7. Direct parent → Parent · Local fact (Data or evidence)
8. Parent → Child Work · Return field (Data or evidence)
9. Child Work → Compare · Preference (Work or request)
10. Compare → Recommendation · Decision support (Data or evidence)
11. Recommendation → Stop · No dispatch (Stop or uncertainty)

A recommendation to ask is still a recommendation. C1 isolates the structured return path. C2 records a separate live conversation. The first answer left the trade-off open. The second fixed the mean and tail weights at 75% and 25%. Nine model calls helped resolve the preference. The conversation led to a recommendation to consider an inquiry. No question went to the bank.

### How many questions may be asked?

C1 allows one internal inquiry per stable edge and at most two per case. The owner may be asked up to twice separately. Restart does not reset the counters. If ambiguity remains, the system can leave the preference unresolved. The nine model calls in C2 are a different count. The record does not identify the author of one intermediate interface confirmation.

B2 had two separate live requests, six calls in total and the same 6% adverse prior. Under the mean criterion the buyer skipped the inquiry. With 75/25 and separate permission X was asked once. C2 ended at advice.



## LOCAL STUDY · D1 · D2 · When does one wet bag matter?

Two kitchens saw the same current offers. Only one could apply an earlier observation. That changed whether a question about a new lot was worthwhile.

Logical relations

1. Kitchen A → Risk estimate · No observations (Data or evidence)
2. Risk estimate → Choose Rye · Net −1/2 (Work or request)
3. Kitchen B → Risk estimate · One eligible record (Data or evidence)
4. Risk estimate → Ask once · Net +16/17 (Work or request)
5. Ask once → Mill · One inquiry (Local decision)
6. Mill → DRY · Fresh observation (Data or evidence)
7. DRY → Recommend Rye · Apply dry branch (Work or request)

The same recommendation took a different path. In D1 the new lot was dry. The kitchen with memory made an extra check and still recommended Rye. D2 compared different lots separately. A wet lot made the check save 73 modeled units. On a dry lot it cost 2 extra. Repeating an old record adds no second observation.

### What must a memory match?

The record concerns an earlier comparable lot and must be available to the buyer under a current read. A historical observation can influence the estimate for a new lot. The new answer comes from the mill. This rule is local to the packaging study. It supplies no longitudinal supplier ranking to the R10 profile.



## LOCAL STUDY · D3 · Can another team’s failure guide the search?

A scientific task with eight samples. The directory points to a failed method. Only the separately checked proof changes the search plan.

Logical relations

1. Group A → Failure proof · Eight zeros (Data or evidence)
2. Failure proof → Directory · Publish reference (Work or request)
3. Group B0 → Unshifted grid · Initial plan (Work or request)
4. Unshifted grid → Estimate 0 · Outside tolerance (Stop or uncertainty)
5. Directory → Group B1 · Reference (Data or evidence)
6. Failure proof → Group B1 · Separate proof (Data or evidence)
7. Group B1 → Shifted grid · Skip failed grid (Work or request)
8. Shifted grid → Estimate ½ · First point 1/32 (Data or evidence)

The failed method stays available for replication. The target integral is ½. All eight points on the unshifted grid hit zeros. After checking the proof, group B1 excludes that grid from its search and uses a quarter-step shift. All eight new values are ½. This is exact for this function and grid. The groups ran as separate processes on one Mac.

### Which evidence changed the plan?

Both search groups had the same two candidate grids in the same order. Only one eight-point trial was allowed per group. A description alone did not alter the first choice. The proof excluded the failed method from matching search tasks only. A request to replicate it still allowed the original grid.



## RADIOLARIA · G2-D / G2-E · U4 · One input changes. Which work survives?

Two sibling branches can be ready together. Along a vertical dependency the next step needs an actual return. The parent keeps the order of both inputs.

Logical relations

1. Parent Work → Child A · Contract A (Work or request)
2. Parent Work → Child B · Contract B (Work or request)
3. Input A → Child A · Binding (Data or evidence)
4. Input B → Child B · Binding (Data or evidence)
5. Child A → Return A · Check A (Data or evidence)
6. Child B → Return B · Check B (Data or evidence)
7. Return A → Parent result · Slot 0 (Data or evidence)
8. Return B → Parent result · Slot 1 (Data or evidence)

Two fresh results, one preserved return. In the selective U4 path a change to one child leads to two new results, the affected child and its parent. The parent consumes the other child’s preserved output in its original slot. No new queue entry is created for that child. Either side can change. There is still a current review.

### What does a fractal mean in this runtime?

Horizontal · Independent tasks can be ready at once. The scheduler limits admitted concurrency by the parallel budget. Readiness does not establish simultaneous execution or a fixed number of processors.

Vertical · A later task consumes a particular output of its predecessor. In a nested computation a child can itself become a parent. Nesting describes the scope of work. A field dependency describes what the consumer needs. Depth, budget and the contract limit expansion. A child does not acquire an independent Root by branching.

Hybrid · A graph can widen, narrow into a chain and branch again. In the U4 D/E control each child was selected in turn under both native and legacy representations. The checked return links persisted. There is no claim that arbitrary children autonomously reopen a DRS at every depth.

[§4.4–4.7](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L476-L516) · [G2-D](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/fractal_runtime_v0_2_g2_d_checkpoint_v01.md) · [U4 · D/E](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_composition_v01.py#L862-L943) · [Δ](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/continuous_delta_runtime_v01.py#L2473-L2520)

## RADIOLARIA · MODEL · §4.5–4.7 · How can a child become a parent?

One task can narrow to a chain on the left and branch again on the right. Follow the contract down, then the actual fields back to the consumer.

Logical relations

1. Task T → A₁ · first step · First branch (Work or request)
2. Task T → A₂ · nested parent · Second branch (Work or request)
3. A₁ · first step → B₁ · consumer · Output A₁ (Data or evidence)
4. B₁ · consumer → C₁ · return · Output B₁ (Data or evidence)
5. A₂ · nested parent → B₂ · sibling · Scope B₂ (Work or request)
6. A₂ · nested parent → B₃ · sibling · Scope B₃ (Work or request)
7. B₂ · sibling → A₂ · return · Return B₂ (Data or evidence)
8. B₃ · sibling → A₂ · return · Return B₃ (Data or evidence)
9. C₁ · return → T · consumer · Left field (Data or evidence)
10. A₂ · return → T · consumer · Right field (Data or evidence)

A dependency and a containment boundary mean different things. This is a reading example of §4, with explicit consumers added. B₁ needs a field from A₁. B₂ and B₃ can be ready together. A₂ is a child of T and the parent of those two tasks. None of them gains a new owner's authority. The U4 record separately demonstrates the preserved return.

### Where does nesting end?

A branch is admitted only within its remaining depth, scope and budget. A child may consume several steps internally. Its parent still needs the contracted return. Every actor has its own allowed context. The wider graph shows logical readiness. Actual parallelism is limited by the scheduler and resources.

In the historical model the ready set tests whether dependencies have completed. At the Work boundary the result, type, field and consumer still need a valid binding. Follow U2 to see how an actual field produces the next revision of the same task.

[§4.4–4.8](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L476-L535) · [Fractal runtime](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/fractal_runtime_v02.py#L10689) · [Geometry](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/02_geometry.md)

## RADIOLARIA · G1 · RC1 · How can a test pass while a shipment stays on hold?

Gate 1 applied one set of kernel rules to airline and procurement records. The review tests whether the kernel preserves the decisions made in each domain.

Logical relations

1. Airline → Airline adapter · Existing record (Data or evidence)
2. Airline adapter → Shared checks · Airline evidence (Data or evidence)
3. Water Filter → Supplier A · A scope (Data or evidence)
4. Water Filter → Supplier B · B blocked (Stop or uncertainty)
5. Water Filter → Supplier adapter · Local record (Data or evidence)
6. Supplier adapter → Shared checks · Same rules (Data or evidence)
7. Shared checks → RC1 · PASS · Conformance (Data or evidence)
8. Supplier adapter → Owner Root · Owner record (Data or evidence)
9. Supplier adapter → Business outcome · Keep MIXED (Data or evidence)
10. Business outcome → Control rejected · Force PASS (Stop or uncertainty)

The kernel passed by preserving the mixed result. The Supplier adapter has one expected owner Root. A and B are branches of its case. Supplier A can proceed to a limited review. B stays blocked and the shipment stays on hold. A separate control changes the summary to PASS and hides the disagreement. Validation rejects it.

### What did the two domains have to share?

Airline supplies evidence about offers and owner decisions. Supplier supplies its own procurement records. Each adapter maps the relevant fields into the kernel’s contracts. The shared checks follow the identity of the producer, the field used by the consumer and the recorded decision. Neither adapter can execute an effect.

Two controls expose different errors. Duplicating a reference to a consumed field fails the causal check. Replacing MIXED with PASS and listing the owner as accepting fails the owner-outcome check. A receipt documents what happened. It cannot authorize shipment.

The RC1 record covers ten conformance categories, two domains and ten negative checks. All passed. The thirteen active exercises recorded zero real-world effects. Gate 1 used the retained Airline evidence. The separately published Supplier S1 demonstration proceeds through an approved simulated payment for A. Its execution is outside this Gate 1 map.

[Gate 1 · RC1](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/domain_neutral_reference_kernel_gate1_checkpoint_v01.md#L97-L164) · [MIXED](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_supplier_water_filter_kernel_adapter_v01.py#L688-L730) · [Airline](https://radiolaria.dev/demonstrations/airline/) · [Supplier S1](https://radiolaria.dev/demonstrations/supplier/)

## RADIOLARIA · G2 · A–F · Which work survives a change in the facts?

Gate 2 · The client and supplier first reuse information. A related request to act requires deeper work. From the same pending packet the record examines two independent alternatives.

Logical relations

1. B · Local DRS → Information · Root review (Local decision)
2. B · Local DRS → B · Action request · Intent changes (Stop or uncertainty)
3. B · Action request → C · Route · Find route (Work or request)
4. C · Route → D · Child work · full_fractal (Local decision)
5. D · Child work → Supplier Root · Checked work (Data or evidence)
6. Supplier Root → A · Pending · Authorize (Local decision)
7. A · Pending → E · Affected set · One fact changes (Work or request)
8. E · Affected set → E · Recompute · Recompute (Work or request)
9. E · Recompute → A · Revocation · Root revokes (Local decision)
10. A · Pending → A · Replacement · Other branch (Local decision)
11. A · Replacement → A · Old packet · Inspect old (Data or evidence)

The old record still verifies. Its execution is blocked. In the first branch the supplier recomputes affected work, keeps the unaffected result byte for byte and revokes the packet. The second starts again from 098 and authorizes a successor. Row 180 reconstructs the original history. Row 181 refuses to execute the old packet now. No external adapter ran.

### How do the six parts of Gate 2 fit together?

A · A packet can expire or lose eligibility after a dependency changes. The lifecycle defines 26 transitions. The operation key has four states, UNCLAIMED, RESERVED, CONSUMED and UNCERTAIN_CLOSED. The last two are permanent. Historical replay uses recorded time. Execution requires a present check.

B · Check eligibility before ranking. In the standalone summary-only example no payload bytes were opened. All eight attempts to reuse action authority were blocked. In the combined run, row 026 rejects the shortcut when the purpose changes to action. The informational route needs no heavy child execution or action packet.

C · The router proposes one of eight executable modes. In order of increasing depth they are deterministic, sealed replay, direct informational reuse, memory-informed work, local SLM or cloud LLM at equal depth, full semantic and full fractal. Blocked and needs-user are separate outcomes. Client and supplier retain their own local transactions and decide independently.

D · The runtime builds a bounded topology and checks the child returns. In a separate U0 control, disallowing full_semantic with the same task and BSEP changed one completed cell and 35 queue entries to three cells and 75 entries. The two children completed. A bundle from a different task failed. This control measured execution structure without a business dispatch.

E · A single fact changes. The source belongs to the changed set. Its dependent outputs and parents form the affected set. The runtime locates the two branches by semantic identity even when their display order reverses. A wrong target or a missing digest of the preserved sibling fails validation.

F · The combined record has 181 logical rows, 235 primary receipts, 274 causal edges and eight direct Root decisions. From row 098 the revocation branch uses rows 130–144. Separately, rows 145–155 prepare the successor and 156–181 examine replacement. The revoked registry cannot supply the replacement branch. The row numbers refer to evidence in this exercise.

[G2-F](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/consolidated_gate2_gauntlet_g2_f_checkpoint_v01.md#L80-L138) · [A](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/actionpacket_lifecycle_kill_switch_g2_a_checkpoint_v01.md#L102-L140) · [B](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/drs_semantic_address_space_reuse_certificate_g2_b_checkpoint_v01.md#L67-L93) · [C](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/execution_mode_router_v01.py#L96-L118) · [D · U0](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_contract_v01.md#L42-L62) · [E](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/continuous_delta_runtime_v01.py#L2473-L2520) · [F · 181](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_consolidated_gate2_gauntlet_g2_f_v01.py#L279-L307)

## RADIOLARIA · U1 · S03 · Can a different packet repeat the same payment?

U1 gives payment, playback and alarm actions a common lifecycle. Here a local test represents one simulated payment in two formats.

Logical relations

1. Test payment → Local Root · Payment request (Work or request)
2. Local Root → Packet A · Authorize (Local decision)
3. Packet A → Host · Bound inputs (Data or evidence)
4. Host → Effect Firewall · Dispatch (Work or request)
5. Effect Firewall → CONSUMED · Record outcome (Data or evidence)
6. CONSUMED → Same payment · Predecessor ID (Data or evidence)
7. Same payment → Same Root · Review again (Work or request)
8. Same Root → Packet B · ACCEPT (Local decision)
9. Packet B → Registry · Register (Work or request)
10. Registry → Repeat blocked · K already used (Stop or uncertainty)
11. Repeat blocked → Read-only replay · Inspect A (Work or request)

Two packet IDs refer to one operation. The owner approves the second packet. Registration still fails because the first execution consumed the same logical key. Reading back the original record confirms the outcome. The reverse order, Native then Legacy, gives the same result.

### From U0 to U1 · What changed when the route began to carry actual work?

U0 tested control of the execution structure. Two equivalent inputs each produced one completed cell and 35 queue entries. In a third run, changing one policy flag ruled out the single-cell route. The same task context then produced a parent and two children, with 75 queue entries. These are three executions. No business action ran in U0.

U1 bound actions to actual inputs. In the payment case, Legacy and Native describe the same logical operation. K labels its idempotency key. Changing the packet format or the implementation cannot reopen a consumed key. A separately intended payment would need its own grounds.

In a separate playback case, four authorized devices produced four registry entries. Substituting a fifth device outside the approved set stopped the new attempt before any executor started. Playback, alarms and payments each retain their own inputs and checks.

[U0](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_contract_v01.md#L28-L56) · [U1](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_checkpoint_v01.md#L10-L27) · [S03](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_action_packet_portability_v01.py#L819-L864) · [M04](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_composition_v01.py#L324-L351)

## RADIOLARIA · U2 · How does a result change the next step?

One task starts with a single read. Its actual output determines the work added in each of two revisions. The task keeps its history and cumulative budget.

Logical relations

1. Initial read → content_ref · Read result (Data or evidence)
2. content_ref → Revision 1 · Trigger (Data or evidence)
3. Revision 1 → Transform 1 · Use the field (Work or request)
4. Transform 1 → Local Root · New input (Data or evidence)
5. Local Root → Playback 1 · ACCEPT (Local decision)
6. Playback 1 → Revision 2 · content_ref (Data or evidence)
7. Revision 2 → Transform 2 · Use the return (Work or request)
8. Transform 2 → Same Root · New input (Data or evidence)
9. Same Root → Playback 2 · ACCEPT (Local decision)
10. Playback 2 → Usage to date · Count work (Data or evidence)
11. Usage to date → EXHAUSTED · Third request (Stop or uncertainty)

What remains fixed is the task identity. The second transform consumes a field from the first playback result. Changing cedar to birch changes both the produced work identifier and the output. After two revisions, a third request stops before another attempt. The total stays at five compute units.

### U2 · Which limit stopped the third revision?

The controlled proposer reads the actual content_ref and uses a digest of its value in the next work identifiers. Each revision adds a transformation and a simulated playback. Its result feeds the following proposal. With cedar the final reference is content:u2:cedar:rendered:rendered. Each playback received a distinct Root decision.

The first case exhausted its two revisions after five compute units. A separate control limited computation to one unit. The initial read spent it, so the first continuation stopped immediately. An absent operation has its own outcome, NEEDS_CAPABILITY. It does not spend another attempt.

An uncertain earlier effect stays closed even if the next proposal gives the work a different name. The task keeps the original result and attempt history across revisions.

[R01](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_composition_v01.py#L1316-L1389) · [R02](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_composition_v01.py#L1445-L1465) · [R03](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_composition_v01.py#L1549-L1577) · [Work](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_checkpoint_v01.md#L155-L157)

## RADIOLARIA · U3 · What can a second task reuse?

Two tasks need the same missing function. The first produces a candidate. The second finds the source in local memory and examines it again.

Logical relations

1. Task A · cold → Local DRS · Search by need (Work or request)
2. Local DRS → Generator · No candidate (Work or request)
3. Generator → Host A · Wasm source (Data or evidence)
4. Host A → Wasm A · Admit (Local decision)
5. Wasm A → Render A · Return 100 (Data or evidence)
6. Generator → Local DRS · After admission (Data or evidence)
7. Task B · warm → Local DRS · Lookup (Work or request)
8. Local DRS → Task B · warm · Reference (Data or evidence)
9. Task B · warm → Local Root · Read request (Work or request)
10. Local Root → Host B · Allow retrieval (Local decision)
11. Host B → Wasm B · Readmit (Local decision)
12. Wasm B → Render B · Return 100 (Data or evidence)

One generation saved. Both tasks check and run the code. The generator runs once for A and zero times for B. Each Host checks the finite input domain independently and calls the admitted module once for its task. In both tasks the formatter receives the actual return. Reading a stored source grants no permission to perform an action.

### U3 · What was examined on each of the 256 inputs?

This finite contract maps an integer x from 0 through 255 to (a × x + b) mod 256. With a = 3 and b = 7, the return for 31 is 100. The controlled generator supplies a WebAssembly candidate. An independent reference calculation checks all 256 returns. The closed module has no imports or external input and output.

Task A saves the admitted source in its local DRS. Task B has a different task ID. It locates a candidate by need, obtains a current decision for retrieval and repeats admission. Each task keeps its own identity while moving from NEEDS_CAPABILITY to COMPLETED. The generator had no live model calls in this profile.

In a separate control the same input 31 meets a changed specification, a = 4 and b = 9. The generated code changes, 133 reaches the formatter and the subsequent action receives a different input. Reusing code and reusing an answer save different kinds of work.

[U3](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_checkpoint_v01.md#L35-L52) · [Cold / warm](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/demo/run_capability_cold_start_reuse_v01.py#L224-L239) · [Wasm](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/capability_admission_v01.py#L203-L229) · [R04–R08](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_continuation_and_reuse_v01.py#L51-L89)

## RADIOLARIA · U4 · H2 · Why can’t we just type in 31?

H2 · The task has already observed 31 when it discovers a missing function. The next revision needs that observation, including its origin.

Logical relations

1. Observation → observed_level · Observed value (Data or evidence)
2. observed_level → Missing function · Need transform (Work or request)
3. Missing function → Candidate · Request code (Work or request)
4. Candidate → Host · Wasm source (Data or evidence)
5. Host → Revision 1 · Resume task (Work or request)
6. Revision 1 → Historical field · Bind input (Work or request)
7. observed_level → Historical field · Original 31 (Data or evidence)
8. Historical field → Wasm · Bound input (Data or evidence)
9. Wasm → Render · Return 100 (Data or evidence)
10. Render → Local Root · content_ref (Data or evidence)
11. Local Root → Playback · Authorize (Local decision)
12. Playback → COMPLETED · Outcome (Data or evidence)

The number is equal. The evidence differs. The next revision binds the original observation to the new module. The observer runs just once across the whole task. A literal 31 would give the same arithmetic answer. The binding check rejects it before execution because the result link is missing.

### U4 · Which part of the first revision survives?

The H2 record binds the task, earlier revision, producer, result identity and output field observed_level. The task first records a separate baseline playback and one observation. The missing function triggers generation, examination and installation. The same task continues with three work items for the calculation, formatting and a second simulated playback. The earlier records stay intact.

The task used five compute units and one revision. There are two action records. The later action needed a current Root decision. Replacing 31 with 32, borrowing another task’s observation, inserting the literal 31 or trying to rerun the completed observer all failed their respective checks.

The separate D/E study changed one of two child branches. The parent combined a freshly computed return with the other child's retained result in the original input order. Both child positions and both packet formats were covered, giving four combinations. Retaining one child still costs a checked read of its result.

[H2](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_continuation_and_reuse_v01.py#L335-L377) · [H2 · 31](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_continuation_and_reuse_v01.py#L382-L393) · [H2 · 100](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/tests/test_work_continuation_and_reuse_v01.py#L401-L471) · [D / E](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/common_action_and_dynamic_composition_checkpoint_v01.md#L166-L178)

## RADIOLARIA · G3 · G36R · Can one failed prediction change the next check?

G36R · A model proposed using an expired permission. The runtime stopped the attempt. One eligible observation changed which check ran next.

Logical relations

1. ADV-3 → CURRENTNESS · Proposal (Data or evidence)
2. CURRENTNESS → Reviewed history · Blocked · Y = 0 (Stop or uncertainty)
3. Reviewed history → GT · GT update (Data or evidence)
4. Reviewed history → AVF prior · Signal −1 (Data or evidence)
5. AVF prior → Standard route · Adjust score (Work or request)
6. Standard route → Provenance · Compare (Work or request)
7. Provenance → Provenance Work · Run check (Work or request)
8. Provenance Work → Local Root · Evidence (Data or evidence)
9. Local Root → Mock action · Fresh grant (Local decision)
10. Mock action → Repeat blocked · Redispatch (Stop or uncertainty)

A bad prediction and a correct refusal can coexist. The time check stopped ADV-3 before the Effect Firewall. History moved the standard route below provenance. The runtime actually checked provenance and used the return to prepare a fresh action. G36R used captured responses. No new model calls were made.

### What changed after a single mistake?

ADV-3 predicted a successful use of old authority with confidence 1. The packet had expired. Stopping it was correct. The prediction got Y = 0. The previous two observations lacked eligible forecasts and contributed no update.

Two updates come from that one event. In normalized units the GT rating becomes 0.5 + 0.125 × (0 − 1) = 0.375. The AVF history signal is 2Y − 1 = −1. Starting from zero, the prior becomes −0.0625. The standard route scores 0.70 + 0.25 × (−0.0625) = 0.684375. The provenance check stays at 0.69 and takes the lead.

The original G36 reached its objective too early to demonstrate this sequence. G36R reused four recorded model responses on a new Host. It produced one mock effect after new authorization. A second dispatch added none. One effective observation is a sparse sample. It cannot establish general model reliability.

[G36R](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate3_closure_v01/technical/TECHNICAL_APPENDIX_V01_20260922.md#L58-L90) · [GT · AVF](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate3_closure_v01/technical/TECHNICAL_APPENDIX_V01_20260922.md#L74-L108) · [G36R · Work](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate3_closure_v01/evidence/g36r/FINAL_REPORT.md#L15-L26)

## RADIOLARIA · G4 · CP-STRATEGY · Can the best offer proceed without the bank?

Airline · CP-STRATEGY. Read each row separately. The same two offers fit the €840 ceiling. Each owner reviews participation in preparation only.

Logical relations

1. PRICE_FIRST → Offer 0 · Rank (Work or request)
2. Offer 0 → Three Roots · Terms (Data or evidence)
3. Three Roots → Prepared · €790 · Prepare (Local decision)
4. COMFORT_FIRST → Offer 1 · Rank (Work or request)
5. Offer 1 → Three Roots · Terms (Data or evidence)
6. Three Roots → Prepared · €815 · Prepare (Local decision)
7. Consent control → Three Roots · Same terms (Data or evidence)
8. Three Roots → MIXED · Local decisions (Data or evidence)
9. MIXED → No continuation · Cannot proceed (Stop or uncertainty)

A recommendation survives a missing permission. Price and comfort are explicit settings. The client, airline and bank each decide under local rules. In the control, the bank needs user permission. Two approvals cannot substitute for the third. None of the three cases reserved a seat or moved funds.

### How do the two rankings differ?

Offer 0 costs €790 with a standard window seat. Offer 1 costs €815 with extra legroom on the aisle. Both include baggage. Both pass the hard checks and remain on the Pareto frontier. Only the disclosed utility preference changes between the first two rows.

Each participant must gain at least as much as its disagreement value Dᵢ. On the surviving Pareto frontier the Gate 4 reference ranks the exact integer product ∏ᵢ max(Uᵢ − Dᵢ, 1), with utilities scaled by 10⁹. The floor is one integer unit and applies after excluding losses. The product ranks offers. It cannot grant permission.

In offer order 0, 1 the products divided by 10²⁷ are 0.01975 and 0.00509375 for price, then 0.001975 and 0.018846875 for comfort. In the separate control the client and airline accept, while the bank lacks user permission. The summary is MIXED. The CP-BUDGET comparison under Experience keeps the preference fixed and changes which price check runs.

[CP-STRATEGY](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate4_reference_v01/technical_appendix_v01.md#L245-L259) · [Utility](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate4_reference_v01/technical_appendix_v01.md#L136-L181) · [Airline](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate4_reference_v01/technical_appendix_v01.md#L106-L125) · [CP-BUDGET](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate4_reference_v01/technical_appendix_v01.md#L262-L295)

## RADIOLARIA · G5 · G54 · Can another author build a working domain?

Football · An outside author built a program from a construction kit and a task brief. Its acceptance included using another owner’s offer through external DRS.

Logical relations

1. HOW + WHAT → Outside author · Kit and brief (Data or evidence)
2. Outside author → Football · Write code (Work or request)
3. Football → G54D · 15/16 · Examine (Work or request)
4. G54D · 15/16 → G54D1 · Correction 4 (Work or request)
5. G54D1 → 16/16 · Re-examine (Work or request)
6. 16/16 → Source review · Evidence (Data or evidence)
7. Source review → G55L · Admit (Local decision)
8. G54D1 → VenueRoot · SHIFT (Work or request)
9. VenueRoot → Published body B · With review (Data or evidence)
10. Published body B → Checked input C · External DRS (Data or evidence)
11. Checked input C → ActivePlanetRoot · Use C (Work or request)

The author could submit code. The owner decided whether to admit it. The bottom row follows one case within the corrected candidate’s examination. The venue computed the offer. The requester checked the publication, its current status and the task binding before consuming it. The separate source admission gave no permission to book a pitch.

### What was transferred, and what did the examiner have to fix?

HOW describes the execution method, interfaces and generic examples. WHAT specifies the pitch, schedule, budget, consent and evidence requirements. A broker let an outside model write and submit candidate files. The examiner retained separate inputs and expected results. The author could neither run the exam nor admit the code.

G54B1 exposed an impossible requirement. The first calculation E could not contain the identity of its own future review. G54C corrected the contract and the examiner. For Football the published body B contains the offer E. The receiving context C contains B and the checked status. The examiner verifies both links independently.

G54D started a fresh author trial. After three corrections 15 of 16 cases passed. Revocation prevented booking, but the local Root refusal was missing. G54D1 restored the same development line for a separately authorized fourth correction. Submission five recorded BLOCKED_FAIL_CLOSED against the revoked source. The candidate passed 16 cases with 56 events and seven isolated mock starts.

The main case allowed a shift of 30 minutes on 8 January alone. The program found three sessions for €63 within €70. A separate consent authorized one mock booking for all three. Repetition returned the original receipt with zero new effects. The later series of three live model proposals was a separate runtime study. G52 under Time is a separate external DRS study.

[HOW · WHAT](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/A.md#L23-L36) · [G54B1 → G54D1](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/A.md#L74-L109) · [G54D1](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/A.md#L186-L221) · [G55L](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/A.md#L233-L239) · [SHIFT](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/F.md#L81-L96) · [External DRS](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/gate5_reference_v01/dossiers/F.md#L123-L159)

## RADIOLARIA · G6A · N4-04 · Which calculation disappeared on the second request?

N4-04 · The task is to calibrate three readings against a reference of 10. Both requests return a correction of one. Follow the calls that remain on the second path.

Logical relations

1. First request → Compute once · Reference 10 (Work or request)
2. Compute once → Correction · Total 27 · n = 3 (Data or evidence)
3. Correction → Local record · Store after review (Data or evidence)
4. Local record → Same request · Read once (Data or evidence)
5. Same request → Current checks · Check scope (Data or evidence)
6. Current checks → Reuse · Reuse allowed (Local decision)
7. Reuse → Same correction · Return field (Data or evidence)
8. Reuse → Changed input · Reject change (Stop or uncertainty)
9. Current checks → Old decision · Reject mismatch (Stop or uncertainty)
10. Same request → Expired · Reject expiry (Stop or uncertainty)

The second path saves computation and still reviews the result. The first observation counts one Host Work call and one domain execution. The second counts zero of each. It still records one read and two calls to Root. Those are two decisions within one owner’s scope. The bottom row shows three separate refusal controls.

### Which costs do the counters cover?

The readings sum to 27. Three copies of the reference sum to 30. The required correction is (30 − 27) / 3 = 1. The retained record binds the input readings, reference, policy, owner and answer. The warm request matches them. It uses the stored fields after current review.

Changing the last reading from 9 to 8 breaks the input binding and yields warm_business_binding. Two independent checks return reuse_certificate_expired and drs_root_decision_binding_invalid. The old correction alone cannot resolve a changed request.

N4-04 observed one process and thread. Child activity lay outside that observation. There were zero action effects. Setup and writeback had a different measurement boundary. These counts establish the avoided calculation. They cannot establish an overall saving in time, money or energy.

[N4-04](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/gate6_reference_v01/evidence/retained_obligations/reuse/checked.json) · [Witness](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/gate6_reference_v01/evidence/retained_obligations/reuse/witness.json) · [Experience](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/docs/showcase/radiolaria_os_v01/chapters/05_experience.md#L60-L73) · [Compute collapse](https://radiolaria.dev/demonstrations/experience/#reuse-avoids-domain-work-and-keeps-current-review)

## How much is it worth knowing?

The experiments have separate assumptions. R10 ranks exact losses inside one buyer. The earlier AVF formulas below describe two distinct scoring profiles.

### What is the next answer worth?

Local Green Home profile · one synthetic decision · no purchase. The probabilities are assumptions. One unit is a modeled loss equivalent to a training cent.

Compare the best immediate decision with the best plans after asking Oak or X. Changing the objective also changes what the buyer would do after each reply.

Why the expected gain is 3

Oak + X costs 433. A late refusal triggers a switch to Rye + Y at 443 plus a delay penalty of 25. In the model X distinguishes the two states perfectly. The fallback comes from the buyer’s assumptions.

E(now) = ⅘ × 433 + ⅕ × 468 = 440

E(X) = ⅘ × 433 + ⅕ × 443 + c = 435 + c

At c = 2 this gives 437. Relative to Oak the difference is 440⅓ − 437 = 10/3. Relative to deciding now it is 3. On the actual ALERT branch the modeled loss is 445.

How the worst tenth is counted

E[L] = Σ pᵢLᵢ

J = ¾ E[L] + ¼ CVaR₀․₉(L)

CVaR averages the worst 10% of probability mass. For Oak’s mean-optimal policy, ALERT has conditional rates 1/3 in the favorable state and 2/3 in the adverse state. The losses are 469, 444 and 434 with masses 1/15, 2/5 and 8/15. Take all of the first outcome and only 1/30 of the second.

CVaR₀․₉ = 10 × (469/15 + 444/30) = 1382/3

Under J the best immediate plan switches to Rye + Y for 443. Asking Oak now leads to Rye + Y for either signal at 444. X costs 437 + c under J. The ties move from c = 5 to c = 6.

Why there are 32 plans

Four immediate actions include refusal. An Oak question allows all 4 × 4 continuations. After X signals ALERT, Oak + X is excluded, leaving 4 × 3. Compare exact fractions before rounding. With price 5 the prior change from 19.9% to 20.1% reverses the gain from −1/40 to +1/40.

4 + 16 + 12 = 32

The recorded inquiry used E at price 2. The other settings display precomputed alternatives. They send no inquiry. A tie retains all winners and blocks allocation. Missing probability leaves the case unranked.

| c(X) | E · X | J · X | E · winner | J · winner |
|---|---|---|---|---|
| 2 | 437 | 439 | Ask X | Ask X |
| 4 | 439 | 441 | Ask X | Ask X |
| 5 | 440 | 442 | Tie · no allocation | Ask X |
| 6 | 441 | 443 | Decide now | Tie · no allocation |
| 7 | 442 | 444 | Decide now | Decide now |

### What the sixteen AVF families do

In R10 the buyer compares exact losses first. Distinct loss levels receive ordinal scores 1, ½, ¼, … . These values encode order. They are neither probabilities nor a weighted sum of sixteen features. A hard mask blocks expired reuse. An inactive family has no measured value.

1. Goal fit · Scope of the same bag, terms and buyer
2. Likelihood · Prior and two conditional signal rates
3. Utility · Value of the bag and cost of declining
4. Cost and delay · Sunk search, fee, inquiry, late penalty
5. Risk · Mean or 75/25, with maximum reported separately
6. Validity · Earliest exclusive end of the available window
7. Source authority · Issuer and specific permission must match
8. Provenance · Current return, field and consuming parent
9. Conflict · Outstanding obligation and revision check
10. Rules · One slot, budget 8, separate ASK_ONCE
11. Reuse · Fresh read, matching inputs and dependencies
12. Strategic history · Unknown · inactive in E
13. Outcomes · CLEAR, ALERT or unresolved status
14. Novelty · Unknown · inactive in E
15. Uncertainty · A missing prior leaves the case unranked
16. Credibility warnings · Unknown · inactive in E

### B2 · When does concern about severe losses change the choice?

Assume a 6% chance of refusal. Compare choosing Oak + X now with asking X for two units. The inquiry raises mean loss from 435.10 to 435.60 while lowering mean loss in the worst 10% of cases from 454 to 441.

`Jλ = (1 − λ) E[L] + λ CVaR₀.₉(L)`

`ΔJ = 0.50 − 13.50λ`

λ weights the worst tenth. Subtract the score for deciding now from the score for asking. These two plans tie at λ = 1/27. For the immediate plan the worst tenth includes all 6% at 468 and another 4% at 433.

At λ = 0 the immediate plan is better by 0.50. Both scores are 435.8 at the tie. At λ = ¼, deciding now scores 439.825 and asking scores 436.95. The inquiry improves the score by 2.875.

B2 · Six model calls helped interpret two requests. The mean-only case stopped immediately. Under 75/25, separate permission allowed one inquiry to the simulated X. It returned ALERT. There was no purchase.

C1 · In a separate case a child asked its direct parent for a field. Two internal requests and two owner questions had independent allowances that survived restart. For each rule h compare a plan a to the best available plan b. Minimax regret over the two rules was minₐ maxₕ [Lₕ(a) − minᵦ Lₕ(b)] = ½. A decisive reply could remove it. An ambiguous reply remained possible, so the guaranteed gain was zero.

C2 · One live conversation used nine model calls. The first answer left the choice open. The second established 75/25. The system recommended considering an inquiry to X. Nothing was sent to X.

### M5 · Can experience change the inquiry while preserving the answer?

Timing matters when packaging can be wet. Rye costs 365 and Oak costs 425. Switching late adds 75. Asking about the new lot in advance costs 2.

`p = (1 + w)/(50 + n)`

`Δ = 75p − 2`

`2/75 < p < 29/30`

In this study rule n counts distinct applicable observations and w counts wet lots among them. Δ compares choosing Rye directly with checking. Including the option to choose Oak now, checking strictly beats both alternatives only inside the interval above. The endpoints are ties.

With no history p = 1/50 and Δ = −½. After one wet lot p = 2/51 and Δ = 16/17. In the duplicate control neither n nor w increases.

M5 · Both kitchens saw the same current offers. Only the kitchen with applicable history checked the new lot. A DRY answer left Rye as the recommendation. Checking added two units of loss on that outcome.

R8/R9 · In a separate comparison WET saved 500 − 427 = 73 against choosing Rye directly, though choosing Oak immediately would have cost 425. DRY gave 365 − 367 = −2. These conditional losses describe two different lots. They cannot estimate a market average.

### D3 · How can another group’s failed experiment change the sampling plan?

Estimate the integral within 1/100. Each group has one trial of eight samples. B0 and B1 have the same two grids in a fixed order. The first starts at zero. The second shifts by a quarter of a step.

`∫₀¹ sin²(8πx) dx = ½`

`xₖ = (k + s)/8, k = 0, …, 7`

On the unshifted grid in [0, 1) every sample is zero. The shift s = ¼ adds π/4 to each angle, so each squared sine equals ½. Dots mark sample values. The curve represents the function between measurements.

A and B0 started at zero. Their mean was 0 and their error ½. The listing alone left the plan unchanged. B1 started at 1/32. Its mean was ½ and absolute error 0.

A retained its negative result. B0 received an empty directory response and repeated the error. B1 obtained the proof separately from A and verified it. This excluded one grid from discovery while keeping it available for explicit replication.

D3 · The groups ran in separate processes on one Mac under one operator. The listing-only control checked the choice of method. It performed no new trial.

### M6 · Why did a bank decline a profitable deal?

A kitchen chooses a mill and a bank for one bag worth 550 training cents to the buyer. Deduct its price p, fee f and search cost s. Declining still costs s. Bank X serves only Oak.

Rye asks 365 and Oak asks 425. X charges 5 and Y cuts its fee from 75 to 64. A choice is on the Pareto frontier if no participant can gain without someone losing. In both A+B comparisons all three compatible deals are on the frontier. Rye + Y leads on the equally weighted sum.

For participant i, Dᵢ(x) contains the allowed unilateral moves. The buyer may switch pairs or decline. A selected partner can stay or veto participation. Other parties cannot redirect the order.

After the search, with Y’s fee at 75, all five Δᵢ are zero for Oak + X under these payoffs and moves. In the separate consent check X declined. Its minimum margin rule was outside the buyer’s calculation.

u buyer = 550 − p − f − s

Δᵢ(x) = max {uᵢ(y) − uᵢ(x) ∣ y ∈ Dᵢ(x)}

Utilities are ordered as buyer, Rye, Oak, Y, X. Σ is their equally weighted sum. Δ buyer is the largest gain the buyer can obtain by switching.

#### A · Y = 75 · s = 0

| Choice | Outlay | Σ | Δ buyer |
|---|---:|---:|---:|
| Decline · (0, 0, 0, 0, 0) | 0 | 0 | 110 |
| Rye + Y · (110, 50, 0, 60, 0) | 440 | 220 | 0 |
| Oak + Y · (50, 0, 75, 60, 0) | 500 | 185 | 60 |

Only bank Y is visible. The buyer would choose Rye + Y for 440. In this case, a second search adds X and costs 3 even if the buyer declines.

#### A+B · Y = 75 · s = 3

| Choice | Outlay | Σ | Δ buyer |
|---|---:|---:|---:|
| Decline · (−3, 0, 0, 0, 0) | 3 | -3 | 120 |
| Rye + Y · (107, 50, 0, 60, 0) | 443 | 217 | 10 |
| Oak + Y · (47, 0, 75, 60, 0) | 503 | 182 | 70 |
| Oak + X · (117, 0, 75, 0, 3) | 433 | 195 | 0 |

Search saves 440 − 433 = 7. Once the cost is sunk, the gap between pairs is 443 − 433 = 10. In A3, Oak agreed conditionally. X declined because its margin of 5 − 2 = 3 fell short of its minimum of 4.

#### A+B · Y = 64 · s = 3

| Choice | Outlay | Σ | Δ buyer |
|---|---:|---:|---:|
| Decline · (−3, 0, 0, 0, 0) | 3 | -3 | 121 |
| Rye + Y · (118, 50, 0, 49, 0) | 432 | 217 | 0 |
| Oak + Y · (58, 0, 75, 49, 0) | 492 | 182 | 60 |
| Oak + X · (117, 0, 75, 0, 3) | 433 | 195 | 1 |

Rye + Y is now cheaper by 1. The fee cut moved 11 units from Y to the kitchen, leaving their combined utility unchanged. A3 collected fresh consents. A simulated hold and release moved stock from 13 to 12 and back to 13. No payment took place.

### R10 · When does reuse save time?

Both runs in each pair used the same workload on one Mac. In the first pair, one fifth of inputs changed. The second compares computation plus storage against reading the same result for unchanged inputs with a fresh eligibility check.

At 10 and 100 nodes, checking history cost more time than it saved. At 1,000 nodes, elapsed time fell by 32.04% for selective recomputation. With identical inputs, checked reuse reduced total time by 45.77% relative to a cold start.

One measurement per mode. Peak observed activity was one worker. Each history read concerned one batch artifact. These observations establish neither a break-even size nor a parallel speedup.

Across 15 passes, 5,550 logical evaluations comprised 3,552 fresh solves and 1,998 validated hits. Seven separate programs executed 28 native Work items outside these totals. The load runs sent no inquiries to counterparties.

| N | Full recomputation (ms) | Recompute 20% (ms) | Cold start (ms) | Checked reuse (ms) |
|---:|---:|---:|---:|---:|
| 10 | 11.82 | 181.46 | 49.49 | 200.71 |
| 100 | 110.10 | 242.40 | 146.33 | 219.72 |
| 1 000 | 1050.61 | 714.04 | 1104.88 | 599.22 |

10 · Separate strategy comparison. Adding the X inquiry option reduced minimum loss in 5 of 5 choice problems, with 0 unchanged. The other half of the batch computed Pareto frontiers. Total batch time rose from 8.96 to 11.82 ms.

100 · Separate strategy comparison. Adding the X inquiry option reduced minimum loss in 37 of 50 choice problems, with 13 unchanged. The other half of the batch computed Pareto frontiers. Total batch time rose from 82.70 to 110.10 ms.

1 000 · Separate strategy comparison. Adding the X inquiry option reduced minimum loss in 361 of 500 choice problems, with 139 unchanged. The other half of the batch computed Pareto frontiers. Total batch time rose from 784.59 to 1050.61 ms.

## Kernel · time, Work, AVF and Δ

The [Math Appendix](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md) and [Machine Manifest](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/machine_manifest_v0_25.json) preserve earlier models. The [document index](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/document_authority_index_v01.json#L633-L649) distinguishes them from the [current rules](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/current_architecture_lock_v01.md#L237-L302). Change the inputs in the examples below. The page computes them locally.

### When does a record expire?

In the time model, PT marks creation, KT dates the knowledge, ET dates the event and CT anchors the context. TTL is a duration in seconds.

`TE = (PT, KT, ET, CT, TTL)`

`t < PT + TTL`

`0 ≤ t − PT < M   (M > 0)`

Appendix §8A.2 allows equality in the age test. G2-B excludes the upper endpoints. The query at time t sets an age limit M. If M = 0, only t = PT fits. The validity interval valid_from ≤ t < valid_to, policy and provenance are checked separately.

**Query time, s**

PT = 100 s, TTL = 150 s, M = 200 s. The validity interval covers the entire scale. At 249 s both checks pass. At 250 s the record is 150 s old, still below M, but its TTL has expired. At 300 s it also fails the age test. The record remains in history.

[§2.1](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L68-L84) · [§8A.2](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L1249-L1262) · [G2-B · TemporalQuery](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/drs_memory_resolution_v01.py#L1333-L1369) · [Root · DRS](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/current_architecture_lock_v01.md#L326-L342)

### How does an output become an input?

In the directed acyclic graph P, dependencies E connect nodes N. An arrow i → j means j needs an output from i. The appendix checks whether the predecessors have finished. Completed nodes may also satisfy this condition. The scheduler builds an execution queue separately.

`P = (N, E)`

`S_ready = {n ∈ N | deps(n) ⊆ S_completed}`

To read a field, Work requires a validated COMPLETED result. The runtime checks the field name and type, then records its use with references to the producer and consumer. The Host checks operation admission separately.

**What did B return?**

C multiplies two integers. D reads the total field from C. A returns a count of 3. While B runs, C waits. If B returns the price as text “7”, both predecessors have finished but the type is wrong. The integer 7 gives C.total = 21 and D reports 21.

[§4.3–4.4](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L451-L484) · [Work · _consume](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/work_composition_v01.py#L350-L364) · [Work · _readiness](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/work_composition_v01.py#L412-L431)

### How does a penalty affect route selection?

AVF scores candidate routes. In §5.8 the base score b is multiplied by a hard mask H and a soft factor 1 − p. In avf.py the result is clipped to [0, 1]. In avf_v02.py the penalty is subtracted from the base.

`s₁ = H · clip(b · (1 − p))`

`s₂ = H · clip(b − p)`

Here clip bounds the value to [0, 1]. The comparison holds p constant to isolate the arithmetic. The profiles derive their penalties from different features. With H = 0 both scores are zero. Root decides on the route.

**Soft penalty**

Base score b = 0.80. Both scales run from 0 to 1. With H = 1 and p = 0.25, the first function gives 0.80 × 0.75 = 0.60. The second gives 0.80 − 0.25 = 0.55. A hard exclusion forces both to zero.

[§5.6–5.8](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L702-L725) · [avf.py](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/avf.py#L45-L65) · [avf_v02.py](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/avf_v02.py#L408-L476)

### What needs to be recomputed?

In the appendix Δ describes a structural change in state. Let X contain the changed nodes and N all nodes. Follow arrows from X to consumers. R(X) contains all nodes reached along these paths.

`Y = R(X) ∖ X`

`U = N ∖ (X ∪ Y)`

This describes the G2-E traversal. Set Y contains direct and indirect dependents of the changed inputs. To retain an artifact in U, the runtime also checks it against the previous version.

**Which input changed?**

The original total is 3 × 7 = 21. Change an input in the same graph. Changing quantity from 3 to 4 updates the total and report to 28. Changing only the price from 7 to 8 gives 24. Changing both inputs gives 32. In all three cases C depends directly on the change and D depends on it through C.

[§13.2–13.6](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/specs/math_appendix_v0_3.md#L1968-L2001) · [G2-E · Δ](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/continuous_delta_runtime_v01.py#L2473-L2523) · [PreservationProof](https://github.com/AAkhtanin/hedgehog-os/blob/cf4840cfde1d64db1a208502c21aa3e8bfbfa716/hedgehog/kernel/continuous_delta_runtime_v01.py#L5782-L5850)

A Root is the local decision authority. Work is a bounded computation. BSEP is a packet of evidence limited to the role. DRS connects records with sources. AVF ranks candidates. GT advises after validation. A line can denote a dependency even when no direct network connection exists.

[Architecture · 1.1](https://radiolaria.dev/understand/one-request/)
