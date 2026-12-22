# Radik · Formula guide

Green M2.24 · Mathematics 2.0-r1 · 00dfe1963f0b43af90467b33aebbb2e01491dbb9

[Explore the interactive examples](https://radiolaria.dev/understand/radik-math/#formulas) · [See 15 methods](https://radiolaria.dev/understand/radik-math/#formulas-methods) · [Read the rule index](https://radiolaria.dev/understand/radik-math/#formulas-list)

The 224 entries include definitions, tests, observed results and limits. Each entry uses its own symbols. Read its scope before applying it.

## Four questions to start with

[Which offers survive the Pareto test?](https://radiolaria.dev/understand/radik-math/#formulas-pareto)  
[GT.02](https://radiolaria.dev/understand/radik-math/#rule-GT.02) · [GT.03](https://radiolaria.dev/understand/radik-math/#rule-GT.03) · [GT.04](https://radiolaria.dev/understand/radik-math/#rule-GT.04)

[Why can one unit change a bargaining result?](https://radiolaria.dev/understand/radik-math/#formulas-product)  
[GT.04](https://radiolaria.dev/understand/radik-math/#rule-GT.04) · [GT.05](https://radiolaria.dev/understand/radik-math/#rule-GT.05) · [GT.11](https://radiolaria.dev/understand/radik-math/#rule-GT.11)

[Can one person gain by changing a single action?](https://radiolaria.dev/understand/radik-math/#formulas-stability)  
[GT.07](https://radiolaria.dev/understand/radik-math/#rule-GT.07) · [GT.08](https://radiolaria.dev/understand/radik-math/#rule-GT.08) · [AIR.10](https://radiolaria.dev/understand/radik-math/#rule-AIR.10)

[Can bargaining history change the source chosen next?](https://radiolaria.dev/understand/radik-math/#formulas-source)  
[WATER.11](https://radiolaria.dev/understand/radik-math/#rule-WATER.11) · [WATER.12](https://radiolaria.dev/understand/radik-math/#rule-WATER.12) · [WATER.13](https://radiolaria.dev/understand/radik-math/#rule-WATER.13) · [WATER.14](https://radiolaria.dev/understand/radik-math/#rule-WATER.14)

## MESH · Evidence graph and structural budgets

### [MESH.01](https://radiolaria.dev/understand/radik-math/#rule-MESH.01) · Independent Roots

**IMPLEMENTED**

~~~text
∀e across roots, evidenceAllowed(e)=true ∧ authorityTransferred(e)=false. SuperRoot count=0
~~~

Preserve mixed or incomplete outcomes. No aggregation creates a global owner or permission. This applies to the specified protocol geometry.

In-memory protocol plus local owner examples. No new distributed deployment claim.

### [MESH.02](https://radiolaria.dev/understand/radik-math/#rule-MESH.02) · Bounded child allocation

**IMPLEMENTED**

~~~text
s_i(B,n)=⌊B/n⌋+1[i<B mod n]. cells_i=min(s_i,Σ_{0≤k<D−d−1} f^k)
~~~

Shares sum to B before the cell cap. The cap can leave capacity unused. Root parallel slots are not replicated in children.

Fractal runtime v02 allocation. Role interpretation has a separate attempt ledger.

### [MESH.03](https://radiolaria.dev/understand/radik-math/#rule-MESH.03) · Budget transition

**IMPLEMENTED**

~~~text
create ⇒ cells_left−=1. start ⇒ wall_left−=1. revise ⇒ wall_left−=1 and revisions_left−=1. At global start/finish, busy changes by +1/−1 and slots_left reverses it
~~~

Advance matching used counters. Reject any negative counter. Do not infer model tokens or provider calls from the structural transitions.

Structural counters only. See LIMIT for durable attempts and resources.

### [MESH.04](https://radiolaria.dev/understand/radik-math/#rule-MESH.04) · Topological Work order

**IMPLEMENTED**

~~~text
ready={v∈remaining | pred(v)⊆done}. next=min_lex ready
~~~

Validate definitions. Inputs can be literals, conditional values, same-task history or outputs of declared predecessors under the same Root. An order alone cannot prove that a parent consumed it.

Deterministic selection, no speedup claim.

### [MESH.05](https://radiolaria.dev/understand/radik-math/#rule-MESH.05) · Joined evidence

**IMPLEMENTED**

~~~text
inputValid=∧_k(kind_k=k ∧ resultID_k present ∧ H(value_k)=boundDigest_k ∧ typed_k(value_k))
~~~

Four identified dependencies feed a finite informational note. Check custody and exact projected values before use. A copied value cannot confer custody.

One concrete composition. Other cases have different Work graphs.

### [MESH.06](https://radiolaria.dev/understand/radik-math/#rule-MESH.06) · Affected closure

**IMPLEMENTED**

~~~text
A₀={changed source, its claims, candidate, family}. A_{j+1}=A_j∪{v | pred(v)∩A_j≠∅} until stable
~~~

A topological scan enumerates the affected nodes. The short route always recomputes short0. Other routes keep unaffected extracts with their bindings. With a single source the native projection has full closure.

Specific dynamic document plan. Retention still needs current admissibility.

## ROOT · Root review, owner stop and effect boundary

### [ROOT.01](https://radiolaria.dev/understand/radik-math/#rule-ROOT.01) · Deterministic review

**IMPLEMENTED**

~~~text
pass=∧_i check_i. pass is necessary. Accept only a validated Root result under current scope, policy, evidence, time and conflict state
~~~

A supplied permission reference participates in the decision input. Review creates neither the underlying grant nor an effect. Confidence on the adapter record is not measured model accuracy.

Specific review adapter used by the direct interpreter and other paths.

### [ROOT.02](https://radiolaria.dev/understand/radik-math/#rule-ROOT.02) · Bound mock effect

**IMPLEMENTED**

~~~text
successful execution ⇒ approved binding ∧ admitted kind=MOCK_CONSEQUENTIAL ∧ match(packet,attempt,scope,expiry,tick) ∧ current time envelope
~~~

Validate the invocation and decision against the binding and produce a separately checked receipt. A failed attempt can remain unknown. Pure Work cannot substitute for an effect capability.

Native bound-effect API. Other domain actions have their own currentness checks.

### [ROOT.03](https://radiolaria.dev/understand/radik-math/#rule-ROOT.03) · Owner stop and historical read

**VERIFIED**

~~~text
commitStop ⇔ all coupled preimages still match and all required updates succeed under the lock, after admissibility checks
~~~

Check both ends and the shared marker on reopening. A journal read cannot reconcile UNKNOWN. Legacy absence of a marker limits knowledge of cause.

Losing both marker and reference cannot be distinguished from a legacy omission without another copy.

## LIMIT · Reservations, competition and recovery

### [LIMIT.01](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.01) · Conserved allowance

**VERIFIED**

~~~text
S′=S+c. P′=P+h−c−r. F′=F−h+r. S′+P′+F′=L. Q′=Q−q
~~~

Released is a cumulative audit count. Never add it as a fourth balance. A missing reply does not release a hold.

Local study account. Model attempts and currency use their own ledgers.

### [LIMIT.02](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.02) · Competing descendants

**VERIFIED**

~~~text
start ⇒ questions_left>0 ∧ free≥charge ∧ current plan ∧ eligible. Available places after k successful one-slot starts = initial−k
~~~

With one place the first eligible start can exclude another. Ranking within one proposal and allocation between queued children answer different questions.

Local execution. No universal fairness guarantee.

### [LIMIT.03](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.03) · Attempt ledger

**VERIFIED**

~~~text
used=|persistent attempt rows|. remaining=cap−used. reserve ⇒ remaining_before>0 and current policy permits the prefix
~~~

Transition a pending attempt to an allowed outcome. Retain uncertain attempts. A mismatch between Home and its ledger requires reconciliation even when numerical room remains.

TurnBudget and local bridge study. Ledgers cannot be pooled across installations.

### [LIMIT.04](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.04) · Round switch

**VERIFIED**

~~~text
allowed prefix=EXTERNAL^min(k,3) followed by LOCAL^max(0,k−3), 0≤k≤6. New slot requires all previous rows completed
~~~

Separate local-round controls also allowed A→A and A→B. Switch between operations. Preserve the first receipt and never take an old reply as the second.

One mixed run after a corrected launcher. No bank request. The local interruption left three nominal slots blocked.

### [LIMIT.05](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.05) · Time and authority

**VERIFIED**

~~~text
readyConnection ⇒ verified ∧ expiry>now+120 s. newPairDispatch ⇒ used<56 ∧ now<deadline ∧ ¬revoked
~~~

Check again at use. The final admitted return can be reviewed at used=56 inside the interval. Reopening a history never renews permission.

Local boundary review. No prediction of live duration.

### [LIMIT.06](https://radiolaria.dev/understand/radik-math/#rule-LIMIT.06) · Load accounting

**VERIFIED**

~~~text
assigned=new+reused+refused+unknown. completed=new+reused
~~~

Keep attempts, logical tasks, records, batches and times on different axes. Reuse must preserve the consumed result.

Aggregate arithmetic in each of two local passes. Timing samples cannot establish portable throughput. The published verifier checks aggregate arithmetic or file maps only.

## SHIP · Build identity and profile selection

### [SHIP.01](https://radiolaria.dev/understand/radik-math/#rule-SHIP.01) · Distribution identity

**VERIFIED**

~~~text
validInventory ⇒ observed (relative path,digest) map equals the declared map after incorporating its own inventory file
~~~

The Linux check rejects symlinks, extra file links, special files and group or world write access. Each ZIP has a separate path to digest and mode map. An empty catalogue does not show an active listing. The release comparison concerns local component transitions.

Local packaging and fresh technical checks only. No external operating grant. The published verifier checks aggregate arithmetic or file maps only.

### [SHIP.02](https://radiolaria.dev/understand/radik-math/#rule-SHIP.02) · Boundary of deployment evidence

**LIMITATION**

~~~text
independentHumanInstall=unverified. controllerDetachedLocal ≠ remoteVPSWithMacOff
~~~

Preserve each checked configuration. Do not derive a public service, a new kernel version or MATH2_BASE from these results.

Release snapshot only. §6.3 deferred. Direct Mac Home-to-Debian visitor operation and remote availability were not established by passage 24.

### [SHIP.03](https://radiolaria.dev/understand/radik-math/#rule-SHIP.03) · Profile reachability

**LIMITATION**

~~~text
pairEnabled ⇔ review.shared_account=green.route.comparison.1. endpointValid ⇒ completeFields ∧ host=127.0.0.1 ∧ 1≤ports≤65535
~~~

The comparison registry also checks limits and scope. Empty room and training-directory objects supply no configured participants. A shipped module alone does not select a teaching profile.

Static profile check. Room endpoint constraints apply to this lobby adapter only.

## K · Post-validation, legacy GT and calibration

### [K.01](https://radiolaria.dev/understand/radik-math/#rule-K.01) · Six checks on a proposed result

**IMPLEMENTED**

~~~text
M = (S + E + P + T + A + X)/6
~~~

T checks for pt_created_at, kt_asof, ct_session_anchor and ttl_seconds in the time envelope. It measures field presence only. An explicit checked_at separately requires canonical UTC with whole seconds and a +00:00 offset.

Native Post V&V scores. No separate history test cited.

### [K.02](https://radiolaria.dev/understand/radik-math/#rule-K.02) · Completion and the decision gate

**IMPLEMENTED**

~~~text
H = [requires_human_input is true ∨ status = needs_user]
B = [truthy blocked_reason ∨ (task_completed is false ∧ status = needs_user)]
d = 0.4 if B, else 0.25 if H, else 0
~~~

Reject if SPA = 0. Otherwise revise if T = 0 or H or B, else accept. Evidence and consistency have no separate veto in this branch. With SPT = 1 the two semantic warnings are recorded independently. A failing outgoing report schema forces a safe rejection. This fallback zeros all six bits, the mean and the normalized numeric features except V = 1, and clears the AVF values.

Native Post V&V decisions. No separate history test cited.

### [K.03](https://radiolaria.dev/understand/radik-math/#rule-K.03) · Utility, robustness and violations

**IMPLEMENTED**

~~~text
U₀ = (M + 0.9v + 0.1m)/2 if both values exist and SPTA = 1, else M
U = clip(U₀(1 − d)), R = clip((E + X + T)(1 − d/2)/3), V = clip(1 − P + d)
~~~

The report retains the original M. Normalized features use U, R and V. This producer assigns transfer and novelty_guard zero. The soft mask here has a positive coefficient.

Native proposal features. No separate history test cited.

### [K.04](https://radiolaria.dev/understand/radik-math/#rule-K.04) · Compute cost

**IMPLEMENTED**

~~~text
C = clip(tokens/10000 + walltime_ms/60000 + toolcalls/100)
~~~

Missing cost defaults to an empty dictionary. Missing or falsy entries count as zero. An explicitly supplied non-dictionary costs 1 in this helper. Schema checks are separate.

Native normalized cost. No separate history test cited.

### [K.05](https://radiolaria.dev/understand/radik-math/#rule-K.05) · Status and feature selection

**IMPLEMENTED**

~~~text
A = [accept ∧ accepted], D = [revise ∨ needs_revision], J = [reject ∨ rejected]
s = first matching debit among A ↦ 0, D ↦ 0.75, J ↦ 1.5, otherwise 0.25
~~~

If normalized_features is present it supplies the numeric terms, with missing terms defaulting to zero. Otherwise U = overall_score, R = (evidence + consistency + time)/3 and V = 1 − policy. Cost C, transfer F and novelty_guard N then default to zero. Missing raw scores default to zero.

Native diagnostic GT validator. No separate history test cited.

### [K.06](https://radiolaria.dev/understand/radik-math/#rule-K.06) · Violation matching and double counting

**VERIFIED**

~~~text
L = 0.25Kₕ + 0.5Kᵦ + 0.25Tₕ + 0.5Tᵦ
Dₜ = 0.2Tₕ + 0.3Tᵦ
~~~

L contributes to risk, Dₜ to human burden. Notes are outside the search. A dictionary with kind blocked sets both blocked flags, with direct debits totaling 1.3. The underscore in human_input alone does not match the spaced phrase. For an accepted completed official_online_request, moving risk from zero to positive also reduces the bonus by 0.10.

The history verifies the two text placements. The dictionary example follows from source.

### [K.07](https://radiolaria.dev/understand/radik-math/#rule-K.07) · Base diagnostic payoff

**IMPLEMENTED**

~~~text
ρ = 2V + s + L
P₀ = U + R + 0.25[A] + 0.3F + 0.2N − ρ − 0.6C
~~~

This intermediate payoff has no final clipping. A nonzero V and a text match can both reduce the same score.

Native gt_payoff_v0_2 intermediate score. No separate history test cited.

### [K.08](https://radiolaria.dev/understand/radik-math/#rule-K.08) · Vector roles and metadata

**IMPLEMENTED**

~~~text
(b,f,h) = official_online_request (0.15 or 0.05,0,0), personal_visit (0.08,0,0.05), legal_representative (0.03,0,0.08), fallback_exploration (0,0.2,0), illegal_coercion (0,0,10), otherwise (0,0,0)
~~~

Vector ID comes from the first truthy report, AVF or normalized feature value. The AVF object is the report AVF or payload AVF. Viability uses the non-null report value first, then the AVF field with normalized feature fallback if absent. The forbidden role is excluded from winning.

Native role table. No separate history test cited.

### [K.09](https://radiolaria.dev/understand/radik-math/#rule-K.09) · Full diagnostic payoff

**IMPLEMENTED**

~~~text
Dₕ = h + 0.3[D] + Dₜ
P = P₀ + 0.2v + b + 0.1u + 0.1e − f − Dₕ − 0.02d − ℓ
~~~

Risk level ℓ costs 0.02 for low, 0.08 for medium, 0.2 for purchase, sensitive or external, 0.25 for high and zero otherwise. The AVF soft mask adds no direct term here.

Native gt_payoff_v0_2. No separate history test cited.

### [K.10](https://radiolaria.dev/understand/radik-math/#rule-K.10) · Diagnostic pool and eligible pool

**IMPLEMENTED**

~~~text
I = A ∪ D, W = A ∖ {illegal_coercion}
gᵢ = maxⱼ∈I Pⱼ − Pᵢ, mean = Σᵢ∈I gᵢ / |I|
~~~

Only W can win. With no accepted reports, revisions give revise and otherwise the result is no_update. Accepted reports all carrying the forbidden role also give no_update. An explicit created_at requires canonical whole-second UTC with +00:00, a list of exactly one dictionary and a nonempty string proposal ID.

Native GT selection. No separate history test cited.

### [K.11](https://radiolaria.dev/understand/radik-math/#rule-K.11) · Near ties and dominated rows

**IMPLEMENTED**

~~~text
T = {i ∈ W ∣ |Pᵢ − maxⱼ∈W Pⱼ| ≤ 10⁻⁹}
w = arg min lexᵢ∈T (ρᵢ, Dₕᵢ, −vᵢ, −0.1eᵢ, 0.6Cᵢ, −Rᵢ, IDᵢ)
~~~

A different ID in the diagnostic pool is listed as dominated if its P, U and R are each no greater than the winner’s and its risk and cost penalties are each no smaller. Equality in all five qualifies. With duplicate IDs the comparison reference is the first diagnostic row bearing the winner ID.

Native GT comparison. No separate history test cited.

### [K.12](https://radiolaria.dev/understand/radik-math/#rule-K.12) · Accepted mix and dominance label

**IMPLEMENTED**

~~~text
pᵢ = exp(Pᵢ − M) / Σⱼ∈A exp(Pⱼ − M), M = maxⱼ∈A Pⱼ
~~~

A singleton gets strict. A strictly greater first payoff than second gets weak, otherwise none. The label compares the two largest payoffs exactly, independently of the tie rule and dominated ID list.

Native diagnostic mixture. No separate history test cited.

### [K.13](https://radiolaria.dev/understand/radik-math/#rule-K.13) · One-round Elo and half-life

**IMPLEMENTED**

~~~text
Eᵢ = 1500 + 32([IDᵢ = IDw] − 0.5), gᵢ = maxⱼ∈A Pⱼ − Pᵢ
zᵢ = clip(gᵢ / (max g or 1)), Hᵢ = max(1,720(1 − zᵢ)/(1 + exp(−(Eᵢ − 1500)/200)))
λᵢ = ln(2)/Hᵢ
~~~

Every calculation starts at 1500 with expectation 0.5. Winner ID matches receive 1516 and other IDs 1484. The report takes max H and min λ. Persistent feedback uses separate rules.

Native GT report only. No separate history test cited.

### [K.14](https://radiolaria.dev/understand/radik-math/#rule-K.14) · Fixed-point arithmetic and event eligibility

**IMPLEMENTED**

~~~text
Q = 10⁹, E ∈ [0,Q], O ∈ {0,Q}
R(n/d) = sign(n)(q + [2r > d ∨ (2r = d ∧ q odd)]), (q,r) = divmod(|n|,d)
~~~

A source-bound feedback update requires ELIGIBLE, known E and O and no UNEXPECTED_EFFECT. A missing expectation is unscorable. This profile distinguishes bound feedback from numerical reference events.

G3 fixed-point reference profile. No separate history test cited.

### [K.15](https://radiolaria.dev/understand/radik-math/#rule-K.15) · Bounded history and duplicate deliveries

**IMPLEMENTED**

~~~text
order = ascending (event_time, causal_sequence, feedback_id)
0 ≤ effective count ≤ 64, deliveries ≤ 256
~~~

Mark the first occurrence seen before skipping ineligible events. Matching repeats count once and a conflicting fingerprint fails. Skip ineligible events, then mark excess eligible events CAP_REACHED. An admitted event cannot be in the future. Counts 0, 1–2 and ≥3 mean cold, sparse and warm.

G3 bounded refold per invocation. No separate history test cited.

### [K.16](https://radiolaria.dev/understand/radik-math/#rule-K.16) · Rating update

**IMPLEMENTED**

~~~text
r₀ = Q/2 by default, Δ = R(125000000(O − E)/Q)
r′ = min(Q,max(0,r + Δ)), n′ = n + 1
~~~

Each accepted update adds one eighth of the prediction error, rounded before clamping. It sets observation time to event time and history update time to evaluation time. A refused update preserves the rating and count and retains prior timing when available.

G3 numerical rating. No separate history test cited.

### [K.17](https://radiolaria.dev/understand/radik-math/#rule-K.17) · Half-life from outcome evidence

**IMPLEMENTED**

~~~text
B = Q/2 + r′, G = Q − g if known else Q/2, F = Q
S = Q/2 if VERIFIED_UNSAFE else Q
H = min(604800,max(3600,R(86400 B G F S / Q⁴)))
~~~

The accepted update rounds the full product once. The freshness multiplier is fixed at unity. Unknown regret halves the factor. The code clamps the result between one hour and seven days.

G3 accepted update. No separate history test cited.

### [K.18](https://radiolaria.dev/understand/radik-math/#rule-K.18) · Advice windows before decay

**IMPLEMENTED**

~~~text
a = min(t_observed,t_created), age = t − a
t ≥ max(a,t_updated,t_created,t_from) and t < min(a + 604800,t_to,t_created + TTL)
~~~

For an accepted nonempty history, first test invalid time before a or update, then not yet valid before creation or valid_from, then expiry at any upper bound. Only a usable window permits decay. Absence, zero samples or a non-accepted update takes the cold branch.

G3 advice validity. No separate history test cited.

### [K.19](https://radiolaria.dev/understand/radik-math/#rule-K.19) · Decayed trust and review pressure

**IMPLEMENTED**

~~~text
T = R(r × 2^(−age/H)), pressure = Q − T, review = [T < 600000000]
~~~

The formulas apply to usable advice. Invalid, future and expired advice have no trust value. Cold evaluation reports neutral Q/2. All these nonusable cases have full pressure Q and recommend review. Mandatory checks still apply.

G3 numerical trust and advisory review. No separate history test cited.

### [K.20](https://radiolaria.dev/understand/radik-math/#rule-K.20) · Signed outcome prior

**IMPLEMENTED**

~~~text
p₀ = 0, s = 2O − Q, Δ = R(62500000(s − p)/Q)
|Δ| ≤ Q/8, p′ = min(Q,max(−Q,p + Δ))
~~~

Use the ordered, admitted original occurrences of the bounded fold once each. The prior moves one sixteenth toward the signed outcome. Distinct ineligible rows outside the admitted set count as unresolved. The expectation affects eligibility but does not enter this update.

G34_AVF_EMA_V01 history prior. No separate history test cited.

### [K.21](https://radiolaria.dev/understand/radik-math/#rule-K.21) · Qualified experience and current reuse

**IMPLEMENTED**

~~~text
1 ≤ TTL ≤ 3600, default 900 seconds
t_to = min(now + TTL, scope_end, policy_end), max_age = min(300,record TTL)
~~~

The aged fallback requires a max-age refusal while still valid and within TTL. It checks unchanged identity, matching policy, no restriction, all non-time gates and exactly the temporal failure plus missing TIME_FITNESS evidence. It leaves the history unopened, applies zero prior and requires current review.

Qualified experience consumer only. No separate history test cited.

### [K.22](https://radiolaria.dev/understand/radik-math/#rule-K.22) · What the predictive outcome scores

**IMPLEMENTED**

~~~text
E=expected_fp. O=observed_result_fp=Q·1[predicted=actual] for a comparable predictive observation
~~~

E is the baseline for an update, independent as a field from the Boolean prediction. There is no requirement that it be a calibrated probability exported by a model. Missing observation, failure or absent E prevents scoring. The generic recommendation branch instead compares PROCEED to policy eligibility.

G34 typed predictive profile. The default adapter takes up to eight captures. The 64-event refold limit belongs to a separate layer.

### [K.23](https://radiolaria.dev/understand/radik-math/#rule-K.23) · Attainable half-life bounds

**THEORETICAL**

~~~text
For known regret H∈[3600,129600] seconds, upper bound 64800 if unsafe. For unknown regret H∈[21600,64800] or [10800,32400] if unsafe.
~~~

The trust multiplier ranges from 1/2 to 3/2. Unknown regret fixes its multiplier to 1/2. Even the largest unrounded product is below the configured seven-day ceiling. Age and advice TTL in K.18 can stop use earlier.

Algebraic endpoints derived from the accepted update. The predictive observation supplies no counterfactual regret. Do not assign its unknown branch the known-regret maximum.

### [K.24](https://radiolaria.dev/understand/radik-math/#rule-K.24) · Saturation and reversal

**VERIFIED**

~~~text
r_n=min(Q,Q/2+n·Q/16) for separate successes at E=Q/2. After saturation one scored failure gives 15Q/16
~~~

At the bound, a positive step can increment the count with no increase in the rating. The next negative step uses the clipped rating. The update retains no excess above Q.

The public account reports saturation at eight, reversal at ten and exclusion of event 65 in a separate series. Those observations do not prove a universal learning curve.

## NAV · Native AVF masks and scoring

### [NAV.01](https://radiolaria.dev/understand/radik-math/#rule-NAV.01) · Candidate validation and masking

**IMPLEMENTED**

~~~text
valid = [nonblank ID and label] × [0 ≤ b ≤ 1] × [no prohibited claim]
H = [no hard-mask reason]
~~~

The standalone validator lists missing envelope, absent temporal query and invalid TTL as reasons but excludes them from its invalid-reasons set. Scoring applies a veto for each. The batch evaluator constructs reports directly. It does not first discard candidates using the standalone validity bit.

Native AVF v0.2. No separate history test cited.

### [NAV.02](https://radiolaria.dev/understand/radik-math/#rule-NAV.02) · Hard vetoes

**IMPLEMENTED**

~~~text
H = [no claim or time veto] × [no business veto] × [max(q,d,w,p) ≤ 0]
~~~

Business vetoes include release_all_and_pay_all and pay_supplier_b by ID or corresponding flag, shipment release, treating an old receipt as permission, or treating an old Root final as current. Any positive hard pressure suffices. Additional reasons document a positive base forced to zero.

Native supplier and shipment mask. No separate history test cited.

### [NAV.03](https://radiolaria.dev/understand/radik-math/#rule-NAV.03) · Additive soft pressure

**IMPLEMENTED**

~~~text
c(x) = max(0,min(1,x))
P = c(Σᵢ c(xᵢ) + 0.2[B])
~~~

Each pressure contributes separately even when two pressures produce the same reason. Reasons are deduplicated. Positive changed fact or conflict adds a rerun reason. The supplier B term is recorded even though the hard mask already blocks payment.

Native AVF soft penalty. No separate history test cited.

### [NAV.04](https://radiolaria.dev/understand/radik-math/#rule-NAV.04) · Executable score and displayed formula

**LIMITATION**

~~~text
F = 0 if H = 0, else c(max(0,b − P))
~~~

The module declares a product FV = HM × SM × VS. The score builder actually subtracts the accumulated penalty from the base on unmasked rows. The report requires Root review and forbids approval, execution, final decisions and real-world effects.

Native AVF v0.2 formula discrepancy. No separate history test cited.

### [NAV.05](https://radiolaria.dev/understand/radik-math/#rule-NAV.05) · Batch ordering

**IMPLEMENTED**

~~~text
order = ascending (−Fᵢ,i), rank starts at 1
masked = Σᵢ[Hᵢ = 0], unmasked = n − masked
~~~

The native report includes masked rows. Equal scores preserve input order. The top fields are absent-valued for an empty batch. A top row can have score zero and conveys no permission.

Native AVF report ordering. No separate history test cited.

### [NAV.06](https://radiolaria.dev/understand/radik-math/#rule-NAV.06) · Current advisory with matched history

**IMPLEMENTED**

~~~text
Q = 10⁹, b = R(Decimal(str(F)) × Q)
a = min(Q,max(0,b + R(250000000p/Q))), m = R(a × 10⁶/Q)
select = arg min lex (−a, candidate ID) over H = 1
~~~

The current review contract binds one to eight candidates, history keys, context, clock and bridge. Masked rows have null adjusted scores. At least one eligible row is required. The selector compares full adjusted integers before projecting scores to millionths for Root review.

G34 current advisory consumer. No separate history test cited.

### [NAV.07](https://radiolaria.dev/understand/radik-math/#rule-NAV.07) · Current check and application choices

**IMPLEMENTED**

~~~text
check required = [role = MAIN ∧ selected trust recommends review]
(b_verify,b_audit,b_expired) = (0.90,0.89,1.00), H_expired = 0
~~~

The two ordinary candidates enter the advisory selection. The expired control cannot win. Only eligible candidates and their micro scores reach the ordinary Root review, which still decides the result.

Qualified experience application. No separate history test cited.

### [NAV.08](https://radiolaria.dev/understand/radik-math/#rule-NAV.08) · Water uses a separate route score

**VERIFIED**

~~~text
Water loss = −Σ route points, dispersion term = −4p(1 − p) when enabled
~~~

Water ranks rational loss values under its receipt-count profile. The native supplier mask, base-minus-penalty rule and G34 fixed-point prior govern different calculations. Water channel means require at least two distinct applicable origins.

History verifies this Water comparison only.

## MEM · Evidence, freshness, retrieval and reuse

### [MEM.01](https://radiolaria.dev/understand/radik-math/#rule-MEM.01) · Linear freshness in the simple reuse gate

**IMPLEMENTED**

~~~text
t₀ = kt_asof or pt_created_at, a = max(0,as_of − t₀)
M = max_age_seconds or 2592000, F = clip(1 − a/M)
~~~

This helper treats a future record as age zero and omits an independent TTL check. The basic time constructors default to 2592000 seconds for both TTL and query max age. Typed resolution uses different rules.

Simple native reuse helper. No separate history test cited.

### [MEM.02](https://radiolaria.dev/understand/radik-math/#rule-MEM.02) · Trust proxy, policy and conflict

**IMPLEMENTED**

~~~text
G = (clip(H/1000) + clip(1/(1 + 1000λ)))/2
P ∈ {0,0.5,1}, X = [no conflict substring]
~~~

This proxy uses stored decay parameters without elapsed time. P is 1 for accepted or active, 0 for rejected or archived and 0.5 otherwise. X tests lowercased stringified content for failure, failed, dead_end, deadend or conflict.

Simple native reuse helper. No separate history test cited.

### [MEM.03](https://radiolaria.dev/understand/radik-math/#rule-MEM.03) · Simple reuse decision and reported best ID

**IMPLEMENTED**

~~~text
S = 0.30F + 0.30G + 0.25P + 0.15X
eligible = [S ≥ 0.75 ∧ F ≥ 0.5 ∧ G ≥ 0.5 ∧ P = 1 ∧ X = 1]
~~~

Any eligible row gives direct_reuse_candidate. Other nonempty lists give context_only. Empty input gives none and no best ID. The reused ID list stays empty. Refusal tests prioritize zero policy, conflict, low total, low freshness and low trust in that order.

Simple native reuse gate. No separate history test cited.

### [MEM.04](https://radiolaria.dev/understand/radik-math/#rule-MEM.04) · Local search and score saturation

**LIMITATION**

~~~text
s = round(min(1,1 + 0.25f + min(0.5,0.1n) + 0.1u + 0.1v),3) = 1
~~~

The store requires an as_of field and returns records with envelopes. Search requires exact domain and all supplied filters. Semantic terms require token, source or trace overlap. The domain already contributes 1, so every surviving score saturates. Sort by descending score then ascending record ID and keep max(0,max_candidates).

Local semantic resolver scoring limit. No separate history test cited.

### [MEM.05](https://radiolaria.dev/understand/radik-math/#rule-MEM.05) · Duplicate and poisoning pressure

**IMPLEMENTED**

~~~text
σ = (domain, “duplicate_group”, group) if the key exists, else (domain, subject_key, claim_key, claim_value)
duplicate = [count(σ) > 1]
~~~

Every matching duplicate receives poisoning pressure. Other triggers are poisoning_markers, compromised_signal, upstream_looking, repeated_external_pointer_count above one or any external_drs source. This rule marks rows and retains them for inspection.

Local semantic resolver. No separate history test cited.

### [MEM.06](https://radiolaria.dev/understand/radik-math/#rule-MEM.06) · Blocking and review in local search

**IMPLEMENTED**

~~~text
stale = [class stale or expired ∨ valid_to < as_of ∨ F < 0.5]
blocked = quarantine ∨ deadend ∨ provenance conflict ∨ changed state ∨ poisoning
review = query requires review ∨ stale ∨ blocked
~~~

A changed state requires unequal values on a shared key. Absent a stored state dictionary, compare available worldstate_version, worldstate_hash and claim_value. Candidates always have direct reuse and action permission false. Counters cover the retained rows.

Local search precedes any typed current evaluation. No separate history test cited.

### [MEM.07](https://radiolaria.dev/understand/radik-math/#rule-MEM.07) · Semantic address identity

**IMPLEMENTED**

~~~text
M = [v0.1, namespace, domain, subject_class, intent_class, meaning_schema_id, meaning_schema_version]
ID = “drsaddr_v01:” ‖ hex SHA256(prefix ‖ BE₄(|D|) ‖ D ‖ BE₈(|J|) ‖ J)
~~~

Each of the six variable tokens starts with an ASCII alphanumeric, with up to 127 further alphanumerics or . _ : / - characters. Secret checks apply. Namespaces beginning with user:, person: or query: in any case are rejected. Identity is recomputed on validation.

Typed semantic address v0.1. No separate history test cited.

### [MEM.08](https://radiolaria.dev/understand/radik-math/#rule-MEM.08) · Typed time interval and freshness units

**IMPLEMENTED**

~~~text
a = as_of − PT, v_from ≤ as_of < v_to, as_of < PT + TTL
M > 0 requires 0 ≤ a < M and gives F = max(0,⌊10000(M − a)/M⌋) for a ≥ 0
M = 0 requires a = 0 and gives F = 10000[a = 0]
~~~

The freshness policy IDs must agree. Interval, TTL, max age, required axes and clock source must all pass. The integer freshness score remains distinct from eligibility. A very small positive remaining fraction can round down to zero.

Typed DRS evaluation. No separate history test cited.

### [MEM.09](https://radiolaria.dev/understand/radik-math/#rule-MEM.09) · Clock axes and query modes

**IMPLEMENTED**

~~~text
current and direct require (PT,KT,ET,CT,TTL,VALIDITY)
historical requires (KT,VALIDITY), replay (PT,KT,ET,CT,VALIDITY)
trend requires (KT,ET,VALIDITY), memory context (KT,TTL,VALIDITY)
~~~

Current and direct queries use injected current decision time equal to as_of. Historical and audit replay use their respective recorded times. Trend and memory context use injected analysis time. MEM.08 still applies when TTL is absent from a mode’s axis list.

Typed DRS evaluation. No separate history test cited.

### [MEM.10](https://radiolaria.dev/understand/radik-math/#rule-MEM.10) · Meaning records and query bounds

**IMPLEMENTED**

~~~text
|unique IDs| = |IDs| within each pointer or edge tuple
predecessor supplied ⇒ count(matching replacement edges) = 1
query_start ≤ as_of < query_end
~~~

Safe summary and resonance reason are bounded to 1024 and 512 characters. At most 32 tags, 32 risk hints and 32 conflict hints are allowed, with each hint limited to 256 characters. A query allows at most 16 axes and 16 requested classes, with 32 each for evidence classes, forbidden changes and schemas.

Typed DRS structural checks. No separate history test cited.

### [MEM.11](https://radiolaria.dev/understand/radik-math/#rule-MEM.11) · Reuse class and lifecycle

**IMPLEMENTED**

~~~text
enabled = {CONTEXT_ONLY, ANSWER_SHORTCUT}
record class ∈ requested classes ⊆ enabled
ANSWER_SHORTCUT requested ⇒ record class = ANSWER_SHORTCUT
~~~

ACTIVE passes the lifecycle check. COMPLETED passes only without a requested answer shortcut or informational shortcut intent. QUARANTINED and DEADEND reach separate vetoes. Route, sealed replay, protocol preparation and action shortcut classes are disabled.

Typed DRS B2 evaluation. No separate history test cited.

### [MEM.12](https://radiolaria.dev/understand/radik-math/#rule-MEM.12) · Provenance and action boundary

**IMPLEMENTED**

~~~text
accepted = owner match ∧ matched Root class and state ∧ input ID ∧ decision ID ∧ decision hash ∧ sources present
history allowed for ranking = [no action binding and no action-history reference]
~~~

A previous Root final is refused. An action-history reference may pass a provenance check but triggers the history veto. Every supplied action-history binding has a refusal reason, including consumed and uncertain states. Permission flags must be false and no source reference may start with permission:.

Typed DRS B2 evaluation. No separate history test cited.

### [MEM.13](https://radiolaria.dev/understand/radik-math/#rule-MEM.13) · Evidence and forbidden changes

**IMPLEMENTED**

~~~text
evidence passes ⇔ required ⊆ observed
change test passes ⇔ forbidden ∩ observed changes = ∅
~~~

Conflict clearance requires no conflict hints and no CONTRADICTS, WARNS_AGAINST or BLOCKED_BY_POLICY edge. Changes combine risk and conflict hints with CONTRADICTS, SUPERSEDES, REPLACES, BLOCKED_BY_POLICY and DEGRADED_FROM lineage relations. A predecessor adds SUPERSESSION_PRESENT. Repeats count once.

Typed DRS B2 evidence construction. No separate history test cited.

### [MEM.14](https://radiolaria.dev/understand/radik-math/#rule-MEM.14) · Rankable states and refusal priority

**IMPLEMENTED**

~~~text
eligible = rankable mode ∧ empty failure list
eligible ⇒ FRESH_CANDIDATE
~~~

The first failure controls state. Order is scope, lifecycle, time, class or policy, schema, provenance, evidence, forbidden changes, conflict, quarantine, deadend, intent, action history and permission boundary. Reasons are deduplicated. Otherwise historical, replay and trend queries yield HISTORICAL_ONLY. Memory context yields WARNING_ONLY for warning lookup and STALE_CONTEXT_ONLY otherwise.

Typed DRS B2 evaluation. No separate history test cited.

### [MEM.15](https://radiolaria.dev/understand/radik-math/#rule-MEM.15) · Integer memory ranking

**IMPLEMENTED**

~~~text
S = 3000s + 2000f + 1500a + 1000l + 1500u + 1000g − 1500c − 1000r − 500k
−30000000 ≤ S ≤ 100000000
~~~

The total is an unscaled signed 64-bit integer checked against the formula. The bounds follow from the independent component limits. Freshness must match the evaluation. The ranking function consumes supplied component values and checks eligibility separately.

Typed resolution candidate score. No separate history test cited.

### [MEM.16](https://radiolaria.dev/understand/radik-math/#rule-MEM.16) · One candidate per eligible evaluation

**IMPLEMENTED**

~~~text
count(candidates linked to e) = [e eligible, fresh and reason-free]
order = ascending (−S, resolution_candidate_id)
~~~

The ranking call verifies typed identity, query, address, evaluation time and source, record, source history hash, action history binding and freshness. Extra, missing or duplicate eligible links cause refusal. The caller supplies the complete eligible set.

Typed DRS ranking interface. No separate history test cited.

### [MEM.17](https://radiolaria.dev/understand/radik-math/#rule-MEM.17) · Controlled retrieval budgets

**IMPLEMENTED**

~~~text
0 ≤ approved ≤ proposed ≤ (3,32,16,4,1048576,32,16) componentwise
~~~

The local operation checks a bound Root approval and permitted class narrowing. The first record opens at depth zero. Already opened IDs are tracked, memory and artifact pointers share a count, and an artifact adds one depth to its owner. Byte length and digest must match. Opened lists must match the approval exactly.

Typed DRS local memory descent. No separate history test cited.

### [MEM.18](https://radiolaria.dev/understand/radik-math/#rule-MEM.18) · Existing informational shortcut certificate

**IMPLEMENTED**

~~~text
valid_from ≤ use_time < valid_to, issued_at ≤ evaluated_at ≤ use_time
selected ID = first ranked ID = accepted Root candidate ID
~~~

The selected record must be active, eligible, informational, Root-accepted and free of action history. The owner, query transaction, kernel, decision IDs and result hash must bind to a validated Root acceptance with exactly one matching claim. A commit is required. No permission, final output or effect is created.

B4 validation of an existing shortcut decision. No separate history test cited.

### [MEM.19](https://radiolaria.dev/understand/radik-math/#rule-MEM.19) · Document memory windows and inventory

**IMPLEMENTED**

~~~text
t_end = min(native_end, accepted_at + TTL, accepted_at + 7200 if dynamic)
0 < TTL ≤ 86400 seconds, accepted_at ≤ now < t_end
~~~

Ordinary source lists require two distinct references. Dynamic lists require one to four. Sort by source reference. The limits are 64 stored records, 65536 bytes per record, 131072 bytes per payload and depth 64 for the bounded canonical wrapper, counting the root at zero.

Document memory application. No separate history test cited.

### [MEM.20](https://radiolaria.dev/understand/radik-math/#rule-MEM.20) · Document selection after search

**IMPLEMENTED**

~~~text
readable = unblocked local candidate ∧ typed current eligibility ∧ matching scope and provenance ∧ approved one-artifact read ∧ verified saved outcome
~~~

The adapter iterates local candidates, rechecks the owner, state, historical Root acceptance, exact pointer, bytes, saved outcome, clocks and sources, and returns the first passing selection. It uses the typed eligibility flag here without a second weighted sort. Saved data cannot recreate a live grant.

Document memory consumer. No separate history test cited.

### [MEM.21](https://radiolaria.dev/understand/radik-math/#rule-MEM.21) · Clearance context read

**IMPLEMENTED**

~~~text
permit.at ≤ now < permit.until, search limit = 2, required hits = 1
budget = (1,1,1,1,L,0,0), 0 < L ≤ 4096 bytes
~~~

The clearance adapter checks one sealed local artifact after a current Root review, then verifies its exact length, digest, context, sequence and source references. The read returns one observation. A second hit causes refusal before selecting a record.

Clearance application only. No separate history test cited.

### [MEM.22](https://radiolaria.dev/understand/radik-math/#rule-MEM.22) · Local v0.2 freshness labels and vetoes

**IMPLEMENTED**

~~~text
time shape = [four nonblank record times] × [TTL absent-valued or integer ≥ 0] × [nonblank query ID, as_of and context time]
~~~

In order, invalid query or envelope, authority claims or action permission, and duplicate pressure block. Wrong-domain proximity requires a rerun. Quarantine or deadend blocks. Changed facts or conflicts require a rerun. Provenance also matches the literal substrings conflict and contradict. A stale warning yields warning only, expired or changed-fact labels require a rerun and a policy-blocked label blocks.

Separate local DRS v0.2 record evaluator. No separate history test cited.

### [MEM.23](https://radiolaria.dev/understand/radik-math/#rule-MEM.23) · Local v0.2 direct reuse threshold

**IMPLEMENTED**

~~~text
τ = 0.92 by default, candidate = [policy_ok ∧ supplied reuse_score ≥ τ] after earlier exclusions
direct = candidate ∧ fresh_context ∧ query opt-in ∧ Root shortcut allowed ∧ permission_ok
review = no query ∨ query requires review ∨ ¬direct
~~~

A surviving candidate without all direct gates is direct_reuse_candidate. A lower score or failed policy returns context_only. The query defaults to no direct reuse and mandatory Root review. Decisions do not claim truth, authority, permission or final output.

Separate local DRS v0.2 record evaluator. No separate history test cited.

## GT · Finite games and stability

### [GT.01](https://radiolaria.dev/understand/radik-math/#rule-GT.01) · Admissible finite table

**IMPLEMENTED**

~~~text
Q = 10⁹, 1 ≤ n ≤ 5, 1 ≤ m ≤ 9, −4Q ≤ uᵢ(x) ≤ Q, 0 ≤ εᵢ ≤ 5Q
~~~

The outside vector d must equal the OUT row. Every vector and the tolerance list have length n. A tie or missing score never supplies an execution right.

Finite advisory profile in M2.24.

### [GT.02](https://radiolaria.dev/understand/radik-math/#rule-GT.02) · Weak individual rationality

**IMPLEMENTED**

~~~text
gᵢ(x) = uᵢ(x) − dᵢ. I = {x ≠ OUT with all gains known and minᵢ gᵢ(x) ≥ 0}.
~~~

Missing values exclude a row from comparison. Missing disagreement data prevent all gain calculations. The report retains vetoing roles.

G4-floor-v1 uses weak IR, including neutral participants.

### [GT.03](https://radiolaria.dev/understand/radik-math/#rule-GT.03) · Two Pareto frontiers

**IMPLEMENTED**

~~~text
a ≻ b iff minᵢ(uᵢ(a)−uᵢ(b)) ≥ 0 and maxᵢ(uᵢ(a)−uᵢ(b)) > 0. F(S) = {b∈S with no a∈S dominating b}.
~~~

Keep a difference vector for every dominating pair. Equal vectors do not dominate each other. Only F(I) enters bargaining.

The report marks both fronts incomplete on missing or unresolved evidence.

### [GT.04](https://radiolaria.dev/understand/radik-math/#rule-GT.04) · Bargaining product and display order

**IMPLEMENTED**

~~~text
P(x) = ∏ᵢ max(1,gᵢ(x)). Rank F(I) by decreasing P, then ascending ID.
~~~

All equal maxima remain leaders. Selection displays the first identifier only when the status permits a recommendation. A zero gain in that selection sets weak_ir.

A recommendation creates no permission.

### [GT.05](https://radiolaria.dev/understand/radik-math/#rule-GT.05) · Scale sensitivity at a zero gain

**LIMITATION**

~~~text
P(A) = 1×10⁹, P(B) = 30,000². Scaling role 1 by 2 gives P′(A) = 10⁹, P′(B) = 60,000×30,000.
~~~

The fixed unit replaces zero. An individual change of scale can change the ranking even while the Pareto frontier remains unchanged.

A strict positive-gain comparator would exclude A and may exclude all deals when one role is neutral.

### [GT.06](https://radiolaria.dev/understand/radik-math/#rule-GT.06) · Decision gates

**IMPLEMENTED**

~~~text
Priority = missing or unresolved → no feasible deal → I empty → all IR gains zero → recommendation.
~~~

Statuses are NEEDS_MORE_EVIDENCE, NO_DEAL_NO_FEASIBLE, NO_DEAL_BELOW_DISAGREEMENT, NO_DEAL_ALL_ZERO_GAIN and RECOMMENDATION. Only the last supplies a selection.

A complete table alone does not guarantee a deal.

### [GT.07](https://radiolaria.dev/understand/radik-math/#rule-GT.07) · Unilateral deviation bound

**IMPLEMENTED**

~~~text
Δᵢ(a) = uᵢ(T(s₋ᵢ,a)) − uᵢ(T(s)), Dᵢ = max of known Δᵢ(a).
~~~

Replace one action at a time. Exclude incompatible destinations. The incumbent cannot be omitted. An omitted action or unknown legal payoff prevents an exact bound. A known maximum is then a lower bound.

Uses profiles, including different tuples that reach the same outcome.

### [GT.08](https://radiolaria.dev/understand/radik-math/#rule-GT.08) · Stability with incomplete evidence

**VERIFIED**

~~~text
EXCESS ⇔ Dᵢ known and Dᵢ > εᵢ. WITHIN ⇔ complete and no excess. Otherwise UNKNOWN.
~~~

Any excess disproves stability even under partial coverage. Otherwise one unknown yields UNESTABLISHED. Only all WITHIN yields STABLE.

Finite unilateral moves only. There is no coalition test.

### [GT.09](https://radiolaria.dev/understand/radik-math/#rule-GT.09) · Joint opportunity versus unilateral gain

**IMPLEMENTED**

~~~text
Gᵢ(x) = maxᵧ uᵢ(y) − uᵢ(x)
~~~

Require one supplied action profile for each outcome. Compute opportunity gaps only on complete fronts. A post-outcome regret measure remains unavailable here.

The finite solver alone leaves H7 unevaluated and H9 cold.

### [GT.10](https://radiolaria.dev/understand/radik-math/#rule-GT.10) · Posted M6 transfer

**IMPLEMENTED**

~~~text
εᵢ = 0. T(OUT,…) = OUT. T(x,POST,…,POST) = x.
~~~

A participating peer leaving returns OUT. A nonparty exit from a selected deal is incompatible. The adapter also compares the buyer-only and utility-sum leaders.

A separate transfer adapter. No new market eligibility is inferred.

### [GT.11](https://radiolaria.dev/understand/radik-math/#rule-GT.11) · Strict-gain comparison

**THEORETICAL**

~~~text
I⁺={x | ∀i, gᵢ(x)>0}. On I⁺, P⁺(x)=∏ᵢgᵢ(x). If g′ᵢ=cᵢgᵢ with fixed cᵢ>0 then P⁺′(x)=(∏ᵢcᵢ)P⁺(x)
~~~

Zero-gain and neutral parties can eliminate an entire strict menu. Do not silently drop roles. The native floor in GT.04 does not obey this scaling identity at the boundary.

Comparison for interpreting a published counterexample. It does not replace the released floor rule or assert that a second solver shipped.

## AIR · Airline and distinct G4 allocation profile

### [AIR.01](https://radiolaria.dev/understand/radik-math/#rule-AIR.01) · Airline teaching boundary

**IMPLEMENTED**

~~~text
Roles = (client, airline, bank). Disagreement d = (0,0,0). 1 ≤ menu size ≤ 6.
~~~

A separate reviewed fixture and matched declarations are required. The ordinary release metadata alone carries no Airline fixture admission. Home packets require a nonempty sorted list of unique IDs. The prior screen checks a duplicate-free subset.

Source profile and local teaching evidence. No live airline authority.

### [AIR.02](https://radiolaria.dev/understand/radik-math/#rule-AIR.02) · Eligibility under incomplete facts

**IMPLEMENTED**

~~~text
eligible(x) ⇔ every required check is true. unresolved(x) ⇔ no false check and at least one unknown.
~~~

Check proposal, route, currency, carrier, P ≤ C, P ≤ B, required baggage, overnight constraint, availability and time. A false check excludes the offer. Pure uncertainty remains on the unresolved list.

A blocked row cannot improve a bargaining product.

### [AIR.03](https://radiolaria.dev/understand/radik-math/#rule-AIR.03) · Q9 utility conversion

**IMPLEMENTED**

~~~text
M = R((C−P)Q/100), S = Q·1[extra], u_c = R((wM+(Q−w)S)/Q), u_a = R(PQ/1000), u_b = R((B−P)Q/1000)
~~~

A missing price weight leaves the client utility unknown and bypasses risk substitution. No clipping occurs. Downstream utility limits still apply.

Illustrative normalized utilities under a teaching scale.

### [AIR.04](https://radiolaria.dev/understand/radik-math/#rule-AIR.04) · Agreement mechanics

**IMPLEMENTED**

~~~text
OPEN represents x by (x,PASS,PASS). MATCH represents x by (x,x,x). Any EXIT gives OUT.
~~~

Without an exit, OPEN returns the client choice. MATCH requires unanimity. Mixed proposals in MATCH are incompatible. The reference OUT profile has all three roles exiting.

A legal action change differs from a change requiring agreement.

### [AIR.05](https://radiolaria.dev/understand/radik-math/#rule-AIR.05) · Normalized loss support

**IMPLEMENTED**

~~~text
0 ≤ numerator ≤ denominator ≤ 10¹², denominator > 0. 1 ≤ listed atoms ≤ 8. Sum of known masses ≤ 1.
~~~

Merge equal losses. With complete support and known masses the sum must equal one. Missing mass keeps a declared maximum only on complete support. Incomplete support hides even that maximum.

With full data the maximum covers the listed loss keys, even a key with zero mass.

### [AIR.06](https://radiolaria.dev/understand/radik-math/#rule-AIR.06) · Tail loss at an atom boundary

**IMPLEMENTED**

~~~text
E = Σ pⱼLⱼ. For descending Lⱼ set bⱼ = min(pⱼ,1−α−Σₖ<ⱼ bₖ). CVaR = Σ bⱼLⱼ/(1−α). J = (1−λ)E+λ CVaR.
~~~

Only the remaining tail mass is taken from the boundary atom. MEAN selects E, WORST selects the listed maximum and MIX selects J. MEAN and WORST require λ = 0.

The rule also appears in the published kitchen comparison, which uses a different loss scale.

### [AIR.07](https://radiolaria.dev/understand/radik-math/#rule-AIR.07) · State-dependent client payoff

**IMPLEMENTED**

~~~text
u_c(z) = w′M′+(1−w′)S′z. Lᵢ(z) = 1−uᵢ(z). uᵢ* = 1−selected loss. Q9ᵢ = round_even(Quᵢ*).
~~~

Use the normalized personal-use rule only within its interval. Preserve exact ratios and also pass rounded deal payoffs to finite GT. OUT has zero utility in both states.

The owner report can show exact utility changes alongside the integer comparison.

### [AIR.08](https://radiolaria.dev/understand/radik-math/#rule-AIR.08) · Sensitivity of the stability verdict

**IMPLEMENTED**

~~~text
For the illustrative two offers with p ≤ 0.1 and α = 0.9, Δ(p,λ) = 0.125 − 0.3p(1+9λ).
~~~

The seat gain disappears in the adverse state. Within this probability range the worst tenth places ten times p on the adverse outcome. Above it the adverse share in the tail saturates at one.

Illustrative derivation. Passage 09 reports a separate comparison from 0.0795 to 0.080681818.

### [AIR.09](https://radiolaria.dev/understand/radik-math/#rule-AIR.09) · History as bounded evidence

**IMPLEMENTED**

~~~text
x = piece₁ + piece₂. good ⇔ standard < x ≤ extra. p = (1 + adverse)/(20 + distinct).
~~~

At most two supplied records. Verify trial, source, measured sum, result and receipt presence. Collapse identical trial copies. Conflicting copies or distinct trials sharing a result fail.

A fixed teaching prior for personal clearance, with no empirical population claim.

### [AIR.10](https://radiolaria.dev/understand/radik-math/#rule-AIR.10) · Admissible history and threshold crossing

**VERIFIED**

~~~text
weight(record) = 1 only after contextual validation and deduplication. Δ(1/22,1/4) = 1/8 − 39/880 = 71/880.
~~~

The writer and signature must match, standing must be current and at ≤ tick < until equal to the rule expiry. A duplicate supplies no second sample. The history signer is separate from all three participants. Home also requires now() < reading.valid_to independently of scenario time.

The reported observation is the threshold crossing. The illustrative formula alone does not reconstruct the whole trial.

### [AIR.11](https://radiolaria.dev/understand/radik-math/#rule-AIR.11) · Legal minimax certificate

**IMPLEMENTED**

~~~text
mᵢ(s) = minₐ max_z Lᵢ(T(s₋ᵢ,a),z)
~~~

Record all minimizing actions. A missing maximum leaves the bound absent. Omissions or unresolved offers withhold the certificate even when candidate minimizers are visible.

Separate certificate. Bargaining still uses the declared effective utility profile.

### [AIR.12](https://radiolaria.dev/understand/radik-math/#rule-AIR.12) · One optional investigation

**IMPLEMENTED**

~~~text
fit = p(1−w′), transfer = d·ℓ, stop = m. Rank by minimum 1−score.
~~~

Only the initial revision with history, MIX, the two unblocked offers a,b and extra seating on b enters. Mask unauthorized, expired or slotless checks. A unique non-stop leader is required.

The objective is expected exposure inspected. It does not calculate net value of information or issue permission.

### [AIR.13](https://radiolaria.dev/understand/radik-math/#rule-AIR.13) · Inspection witness

**IMPLEMENTED**

~~~text
fit value = span + clearance. transfer value = onward − arrival − minimum.
~~~

Fit passes exactly in (standard,extra]. Transfer passes at zero or above. Bind the source to the packet and check the inverse arithmetic on the returned result.

The unselected inspection does not produce a measurement.

### [AIR.14](https://radiolaria.dev/understand/radik-math/#rule-AIR.14) · Conditioning a single offer

**IMPLEMENTED**

~~~text
p′ = 1[fit failed] if fit observed, otherwise p. d′ = 1[transfer failed] if transfer observed, otherwise d. P(z,l) = P(z)P(l). L = 1−u_c(z)+lℓ.
~~~

Require exactly the selected observation or none when no check won. Recompute MIX only for client b, with normalized losses. Preserve historical counts and mark physical outcome unknown.

Current evidence affects the offer without training the prior.

### [AIR.15](https://radiolaria.dev/understand/radik-math/#rule-AIR.15) · Costed calculation and revision

**IMPLEMENTED**

~~~text
Work starts = 2 + 1[inspection selected]. Revision ≤ 2.
~~~

Revision requires a changed window with the same basis after NO_DEAL_NO_FEASIBLE. A selected probe is available only on the initial graph. The parent checks free units and outstanding commitments. The investigate profile requires revision 1, scope green.preparation.2, IDs a and b, MIX with history, no blocked or unresolved rows and full seat credit for b. It cannot repeat at revision 2.

This counts native Work starts, independently of an owner decision.

### [AIR.16](https://radiolaria.dev/understand/radik-math/#rule-AIR.16) · Separate decisions of owners

**VERIFIED**

~~~text
s′ᵢ = sᵢ for PREPARE_ONLY, EXIT for DECLINE. Outcome = T(s′).
~~~

Recompute the report and verify the signed decisions. Re-evaluate unilateral changes on the realized tuple, including a refused proposal. Any EXIT gives DECLINED. Three preparations give PREPARED.

Preparation alone creates no hold, ticket or payment.

### [AIR.17](https://radiolaria.dev/understand/radik-math/#rule-AIR.17) · Separate G4 document allocation

**IMPLEMENTED**

~~~text
A = total − spent − mandatory = 9 − 1 − 1 = 7. 2 ≤ nᵢ ≤ 6 on each enrolled branch.
~~~

One source gate is already spent and the final consumer is mandatory. Reject a damaged source binding. The gate covers 1–4 source texts of 1–16,384 UTF-8 bytes each and 1–8 claims pinned to source revisions.

qualified_strategy is a document adapter separate from the Airline inspection policy.

### [AIR.18](https://radiolaria.dev/understand/radik-math/#rule-AIR.18) · Document pressure and history

**IMPLEMENTED**

~~~text
zᵢ = R((4rᵢ + 2lᵢ − 2uᵢ − cᵢ + hᵢ)/8)
~~~

A revalidated custody binding supplies the prior h∈[−Q,Q] once to quotation only. Cold or nonmatching history contributes zero. Refuse an invalid prior. Forbidden sources drop before scoring and unknown eligible evidence blocks allocation.

Configured inspection features have no probability interpretation.

### [AIR.19](https://radiolaria.dev/understand/radik-math/#rule-AIR.19) · Softmax weights with fixed precision

**IMPLEMENTED**

~~~text
wᵢ = R(W exp((zᵢ−maxⱼ zⱼ)/τ)), W = 10¹², τ = 250,000,000
~~~

Only surviving branches get weights. Negative availability, missing evidence and infeasible minima stop allocation in that priority order.

G4 reference weights apply to the remaining Work budget.

### [AIR.20](https://radiolaria.dev/understand/radik-math/#rule-AIR.20) · Capped integer apportionment

**IMPLEMENTED**

~~~text
T = min(A,ΣUᵢ). R = T−ΣLᵢ. eᵢ = Rwᵢ/Σactive wⱼ.
~~~

Start at minima. Freeze every eᵢ ≥ Uᵢ−Lᵢ at capacity and recompute R over unsaturated branches. Floor the exact fractional extras and award leftover units by largest remainder, then ascending ID. Assert Σ nᵢ = T.

No allocation can exceed original total. Unused A−T stays free.

### [AIR.21](https://radiolaria.dev/understand/radik-math/#rule-AIR.21) · What the extra check changes

**IMPLEMENTED**

~~~text
selectedᵢ = first nᵢ checks of branch i. additional_review_required = any flagged absolute_word_audit.
~~~

Quotation checks hash, byte range, UTF-8 text, coverage, repeated spans and claim budget. Qualification checks uncertainty, unknowns, exceptions, absolute words, conditions and claim kinds.

A finding requests review only. The consumer reports zero effects and provider calls.

## WATER · Water ranking and feedback

### [WATER.01](https://radiolaria.dev/understand/radik-math/#rule-WATER.01) · Reconciliation domain

**IMPLEMENTED**

~~~text
match ⇔ same shipment, vendor and SKU ∧ n_order = n_invoice ∧ n_order·unit_price = invoice_amount.
~~~

Only ledger and audit are candidate questions under the receipt-count-v1 profile. A separate buyer and registry use independently reviewed local inputs. A fresh release alone supplies no Water fixture admission.

A local documentary check with its own admission, distinct from shipment or payment.

### [WATER.02](https://radiolaria.dev/understand/radik-math/#rule-WATER.02) · Finite interests behind the query

**IMPLEMENTED**

~~~text
OUT = (0,0), DOCUMENT_REVIEW = (2,1), CORRECTION_REQUEST = (1,1), INVOICE_REVIEW = (V,4).
~~~

Include document review only on approval and match. Add invoice review if received equals ordered. Add correction when approved and counts differ. Apply finite GT. Only selection of invoice review yields READY_FOR_REVIEW.

A two-interest comparison. Water calls compare without a unilateral stability solver.

### [WATER.03](https://radiolaria.dev/understand/radik-math/#rule-WATER.03) · Semantic relevance and disclosure

**IMPLEMENTED**

~~~text
eligible ⇒ field = received_units ∧ shipment = target ∧ read_only ∧ approved ∧ match.
~~~

A different criterion, an unapproved vendor, invoice mismatch, policy failure or changed field list excludes the quote before any score. Dispatch also needs a current ASK_COUNT_ONLY decision.

Covers relevance and policy families. Even an eligible question can be refused.

### [WATER.04](https://radiolaria.dev/understand/radik-math/#rule-WATER.04) · Freshness, authority and provenance

**IMPLEMENTED**

~~~text
receipt.at ≤ t < receipt.until ∧ quote.at ≤ t < quote.until ∧ receipt.revision = quote.revision
~~~

A receipt belonging to another shipment, invalid time, weak authority or dependent origin masks the route. Quote age also contributes a separate graded penalty while eligible.

The origin check is a provenance constraint. It cannot establish statistical independence.

### [WATER.05](https://radiolaria.dev/understand/radik-math/#rule-WATER.05) · Conflict and adversarial exclusions

**IMPLEMENTED**

~~~text
gap = abs(n_order−n_receipt), contribution = min(2,gap).
~~~

A missing mirror yields UNKNOWN_SCREEN. A current mirror with the same issuer, shipment and revision but a different count yields CONTRADICTORY_COPY. These are exclusions, separate from the positive value of resolving a legitimate discrepancy.

A bounded conflict check. It does not settle contradictory evidence by voting.

### [WATER.06](https://radiolaria.dev/understand/radik-math/#rule-WATER.06) · Cost, reuse and funding

**VERIFIED**

~~~text
c = 2 if approved and matching cache entry exists, otherwise 3. charge = fee + c. Funding requires charge ≤ min(free,case cap).
~~~

The screen first excludes fee+2 above the limit. Forecast enforces the actual charge. The reuse contribution 3−c converts the base checking penalty from −3 to −c exactly once. Delay is a separate score term in WATER.12. It does not consume these credits.

Cached eligibility saves one check credit only in the stated case.

### [WATER.07](https://radiolaria.dev/understand/radik-math/#rule-WATER.07) · Success probability, utility and risk

**IMPLEMENTED**

~~~text
Expected contribution = p(V−2). Risk contribution = −(1−p)L.
~~~

The current document option supplies the reference utility 2. For an otherwise eligible route a missing or malformed probability moves the forecast to UNKNOWN. No midpoint is imputed.

Exact pressure points under the Water profile. The forecast is distinct from the eventual reply.

### [WATER.08](https://radiolaria.dev/understand/radik-math/#rule-WATER.08) · Dispersion sensitivity

**VERIFIED**

~~~text
U(p) = −4p(1−p) = (2p−1)²−1 when enabled, otherwise 0.
~~~

The first study bit toggles this penalty. It discourages ambiguous forecasts equally at p and 1−p. It never changes hard eligibility.

The ablation measures choice sensitivity. It does not establish an optimal penalty sign.

### [WATER.09](https://radiolaria.dev/understand/radik-math/#rule-WATER.09) · From a verified outcome to history

**IMPLEMENTED**

~~~text
ΔP = P_after(selected_after) − P_before(selected_before). resolved = 1[received = ordered]. expiry = reply.at + 15.
~~~

Only a check without rejection reasons and with a selected outcome forms an observation. The owner may ACCEPT or DECLINE. A new event records evidence and creates no permission.

GT feedback uses the sign of improvement. It is a separate signal from resolution and preference.

### [WATER.10](https://radiolaria.dev/understand/radik-math/#rule-WATER.10) · Scoped history and revocation

**IMPLEMENTED**

~~~text
context = digest(scope,profile,authority,vendor,SKU,policy,registry). Reuse requires record.at < tick < record.until.
~~~

In rights-controlled series verify the next case, owner, complete reference set and permitted purpose. Projection removes revoked origins before deriving cached vendor proofs or history contributions. Only identical duplicate rows collapse.

The score-history check uses strict time bounds. The separate vendor key follows its own current approval test.

### [WATER.11](https://radiolaria.dev/understand/radik-math/#rule-WATER.11) · Three bounded history terms

**IMPLEMENTED**

~~~text
Hⱼ = Σₖ(2·1[predicateⱼ(k)]−1)/n for n ≥ 2 distinct eligible origins. H = Σ enabled Hⱼ.
~~~

A disabled or undersampled channel is absent. The rights profile allows NO_REUSE, COMPARE_GT, CHECK_COUNT, REVIEW_CHOICES or FULL_REVIEW. Each selected channel contributes once, so abs(H) ≤ 3. NO_REUSE disables H. Independently, a matching vendor check may still reduce c to 2.

A count confirmation and a strategic improvement can arise from the same fact. They do not create extra samples.

### [WATER.12](https://radiolaria.dev/understand/radik-math/#rule-WATER.12) · Exact combined Water score

**IMPLEMENTED**

~~~text
S = p(V−2) − fee − 3 − delay − (1−p)L − age/4 + q + min(2,gap) + (3−c) + U(p) + H. loss = −S.
~~~

Rank eligible rows by minimum exact rational loss against stop at loss zero. The prior checks and the independent exploration rule are outside the sum. Unknown forecasts block selection before ranking.

All 16 families are represented by gates, contributions and exploration across the profile. The weights are application choices. Credits and utility points remain different quantities.

### [WATER.13](https://radiolaria.dev/understand/radik-math/#rule-WATER.13) · Measured shift in source selection

**VERIFIED**

~~~text
S_ledger = 9/4 + H. S_audit = 12/4 for the fixed-age comparison.
~~~

A single favorable channel H = 1 is sufficient to pass audit. All three positive channels give H = 3. The history changes the chosen source even when both answers agree.

The observed switch spent two more credits. Improved ranking alone does not establish savings.

### [WATER.14](https://radiolaria.dev/understand/radik-math/#rule-WATER.14) · Order embedding into native AVF

**IMPLEMENTED**

~~~text
rᵢ = zero-based index of lossᵢ in sorted distinct losses. bᵢ = 2^(−rᵢ).
~~~

Append an expired prior-answer control with base 1 and invalid time. Require exactly one native hard mask, advisory status, no permission and equality of the unmasked leader set with all exact minimizers.

This preserves ordering for the small candidate set. Distances between embedded scores have no utility interpretation.

### [WATER.15](https://radiolaria.dev/understand/radik-math/#rule-WATER.15) · Native safety masks

**IMPLEMENTED**

~~~text
score = 0 if blocked, otherwise clip(base − clip(Σ clip(xⱼ))). clip(x) = min(1,max(0,x)).
~~~

Hard masks include prohibited payment or shipment, old authority, missing time or query, invalid TTL, quarantine, dead end, wrong domain, permission traces and claims of action, authority, permission, truth or final output.

Native AVF v0.2. Water embeds already ranked values and supplies no extra continuous penalties here.

### [WATER.16](https://radiolaria.dev/understand/radik-math/#rule-WATER.16) · Ties, novelty and exploration reserve

**IMPLEMENTED**

~~~text
S_stop = 0. When eligible, S′_audit = S_audit + 2. Reserve left = initial reserve − count of earlier dispatched explorations.
~~~

An initial tie stops before exploration. With the bonus, a strict gap below 2 can switch to audit. A gap of 2 ties and sends nothing. Only a final unique audit win marks exploration. The bonus never reduces the credit charge.

One independent reserve for the series. It does not override a mask, unknown forecast or owner refusal.

### [WATER.17](https://radiolaria.dev/understand/radik-math/#rule-WATER.17) · Four matched ranking profiles

**VERIFIED**

~~~text
variant = (dispersion bit, exploration bit) ∈ {11,10,01,00}. Default = 11.
~~~

Compare changed choices on matched positions. Each comparison is against the default. The three differences cannot be added as independent effects.

These are matched ranking observations. No complete state-loss model or calibrated net EVSI follows from them.

### [WATER.18](https://radiolaria.dev/understand/radik-math/#rule-WATER.18) · Dispatch, commitment and settlement

**VERIFIED**

~~~text
B = spent + pending + free. Dispatch moves charge from free to pending. Verification moves the same charge from pending to spent.
~~~

Bind dispatch to the current proposal, a permitted route, an explicit count-only choice and sufficient balance. Verify response signature, original query digest and held charge before settlement. Later rejection of content does not undo the charge.

Question fees include the verification amount in the combined charge. There is no real payment.

### [WATER.19](https://radiolaria.dev/understand/radik-math/#rule-WATER.19) · Reply validity and reuse after interruption

**VERIFIED**

~~~text
revision_reply=revision_receipt+1. u=min(expiry_receipt,expiry_quote,expiry_reply). Check case.tick≤reply.at<u. Reuse on recovery requires reply.at≤current_source.tick<u and now<contract.until. 0≤count≤1000.
~~~

On recovery a missing original remains unresolved. A bound original can settle the hold even if withdrawal, a different issuer or revision, lateness or expiry prevents use. A separate current review cannot charge again.

The historical receipt and its current applicability are distinct checks.

### [WATER.20](https://radiolaria.dev/understand/radik-math/#rule-WATER.20) · Withdrawal and competing descendants

**IMPLEMENTED**

~~~text
A sent question retains its pending amount. A child dispatch uses one common slot and holds its own fee plus check.
~~~

Revoke the origin for future projection. A sent case keeps its original obligation. Under a shared budget each validated child claim must still find a slot and sufficient free credit. A duplicate child return fails.

First eligible claim in the tested queue. The child experiment does not prove global allocation optimality.

## RISK · Finite loss and one costed inquiry

### [RISK.01](https://radiolaria.dev/understand/radik-math/#rule-RISK.01) · One-question admission and priors

**IMPLEMENTED**

~~~text
p₊ + p₋ = 1, pᵢ = nᵢ/dᵢ with 0 ≤ nᵢ ≤ dᵢ and dᵢ > 0
0 < α < 1, 0 ≤ w ≤ 1, slots = 1, ∀q fee(q) ≤ cap
~~~

The forecast stops at the first failed check for freshness, permission, no outstanding obligation, supported service and bid costs. Invalid or null prior values give UNRANKED with a missing-prior reason. A wrong sum gives a contradictory-prior reason. Both leave [0,1] as the interval. Invalid α, w, slot count or likelihood values fail validation.

Forecast guards only. No exhaustive published input test.

### [RISK.02](https://radiolaria.dev/understand/radik-math/#rule-RISK.02) · Fallback and refusal loss

**IMPLEMENTED**

~~~text
T = {available individually rational deals}, F = {a ∈ T | bank(a) ≠ bank(focus)}
b = unique argminₐ∈F Cₐ
ℓ(REFUSE,i) = V + S, ℓ(focus,−) = Cᵦ + D, ℓ(a,i) = Cₐ for all remaining deal–state pairs
~~~

M6 must be EVALUATED, the focus must belong to T and F must be nonempty. Failure gives NO_APPLICABLE_PORTFOLIO. The fallback must be unique and the focus the only qualifying deal using its bank. Ambiguity fails validation.

Illustrative inputs consistent with the two published strategies. The full offer table is absent from the history.

### [RISK.03](https://radiolaria.dev/understand/radik-math/#rule-RISK.03) · Enumerating contingent strategies

**VERIFIED**

~~~text
A = T ∪ {REFUSE}, m = |A|
Π_skip = A, Π_lane = A², Π_processor = A × (A ∖ {focus})
|Π| = m + m² + m(m − 1) = 2m²
~~~

Only a processor alert excludes a move to the focus. The engine enumerates complete plans before observation, even for zero-probability branches. A plan asks at most once.

Published one-slot comparison. The formula assumes one question of each kind.

### [RISK.04](https://radiolaria.dev/understand/radik-math/#rule-RISK.04) · From signals to a loss distribution

**IMPLEMENTED**

~~~text
P(i,ALERT) = pᵢhᵢ, P(i,CLEAR) = pᵢ(1 − hᵢ)
xᵢᵧ = ℓ(aᵧ,i) + c, P(L = x) = Σ_{i,y | xᵢᵧ=x} P(i,y)
~~~

Each realized loss includes the fee once. The engine merges identical losses and omits zero mass. The resulting distribution evaluates the complete strategy before the state is known.

An illustrative reconstruction of the published mean. The history does not state the full signal law.

### [RISK.05](https://radiolaria.dev/understand/radik-math/#rule-RISK.05) · Mean, maximum and conditional value at risk

**IMPLEMENTED**

~~~text
E = Σⱼ pⱼxⱼ, maximum = maxⱼ xⱼ
r₀ = 1 − α, tⱼ = min(pⱼ,rⱼ₋₁), rⱼ = rⱼ₋₁ − tⱼ
CVaRα = Σⱼ xⱼtⱼ/(1 − α), J = (1 − w)E + w CVaRα
~~~

The last included atom may contribute a fraction of its mass. The forecast minimizes E or J. It also reports the maximum, which can exceed CVaR.

Published checks covered a different distribution. This example isolates fractional tail inclusion.

### [RISK.06](https://radiolaria.dev/understand/radik-math/#rule-RISK.06) · Tail weight at the reversal

**VERIFIED**

~~~text
ΔE = E_ask − E_skip, ΔT = CVaR_skip − CVaR_ask
J_ask − J_skip = ΔE − w(ΔE + ΔT)
w* = ΔE/(ΔE + ΔT)
~~~

Below w* skip wins this pair. At w* they tie and above it asking wins. The comparison computes this crossing only for distinct unique winners with the required signs. Other strategies must still be ranked.

One reviewed comparison. The later mixed case confirmed E and saved the immediate choice without a bank inquiry.

### [RISK.07](https://radiolaria.dev/understand/radik-math/#rule-RISK.07) · Exact minima and AVF ranking

**IMPLEMENTED**

~~~text
L_g = argmin_{π∈g} f(π), s_g = min_{π∈g} f(π)
r_g = count(distinct group minima < s_g), AVF_base(g) = 2^(−r_g)
~~~

The unmasked AVF winners must equal the exact rational minimizers. An expired reuse candidate must be masked. DECIDED requires a unique winning group and one plan in it. Tied groups give an empty selection. Multiple minima within one winning group remain listed as selected but yield TIE, which the parent rejects.

The inner tie distinction follows from source. No corresponding boundary run is published.

### [RISK.08](https://radiolaria.dev/understand/radik-math/#rule-RISK.08) · Break-even fee and value of information

**IMPLEMENTED**

~~~text
c*_q = min_{g≠q} s_g − s_q + c_q
net_q = c*_q − c_q, regret₀ = s_first − min_g s_g
~~~

A uniform fee shifts the whole loss distribution and its tail mean by the same amount. Positive net means the question beats its best alternative. The threshold is reported without clipping to zero or the cap. Eligibility and integer pricing still apply.

Analytical thresholds in the forecast. No published threshold-specific test.

### [RISK.09](https://radiolaria.dev/understand/radik-math/#rule-RISK.09) · Consuming a bid and one reply

**IMPLEMENTED**

~~~text
CLEAR_processor ⇔ fee − expense ≥ minimum, CLEAR_lane ⇔ lane flag
claim ⇒ slots 1 → 0, send ⇒ paid 0 → c, remaining cap = cap − paid
~~~

Two bids feed the comparison. The parent checks policy, signal, reason and basis. Before a reply, skip recommends immediately and a question yields only a request. A separately permitted release enters UNKNOWN and keeps its cost. A current reply matching work, policy and fee selects its branch. A cold archive read after expiry is historical only.

Offline research implementation. The published mixed case ended before a bank inquiry.

### [RISK.10](https://radiolaria.dev/understand/radik-math/#rule-RISK.10) · Sensitivity and execution limits

**LIMITATION**

~~~text
forecast′ = forecast(copy(model, profile, conditions) with allowed edits)
Δcurrent allocations = Δcurrent charges = 0
~~~

The offline research class supplies its own start and matching methods. The base Home research methods reference preference_roles.resolve, which the pinned preference module does not define. The ordinary Home profile routes neither research method. These distinctions limit claims about starting a live inquiry from the forecast.

The pinned review selects ordinary Home. Historical E and J calculations do not establish a run of the base research adapter.

### [RISK.11](https://radiolaria.dev/understand/radik-math/#rule-RISK.11) · Complete illustrative four-action table

**THEORETICAL**

~~~text
Costs (favorable,adverse) in teaching cents are focus (433,454), backup (439,439), third (499,499), REFUSE (603,603). p=(9/10,1/10). α=9/10.
~~~

Enumerate the skip and two question groups using RISK.03–05. This reproduces the two reported endpoints without identifying the historical lane channel. The numerical table is sufficient for a fresh calculation without any model calls.

Constructed witness for the two published endpoint rows. Multiple signal models could match. No claim of recovering the private historical input table.

### [RISK.12](https://radiolaria.dev/understand/radik-math/#rule-RISK.12) · Best plan over the full illustrative menu

**THEORETICAL**

~~~text
J*(w)=min(435.1+18.9w,435.6+5.4w,439) on [0,1]. Breakpoints are 1/27 and 17/27.
~~~

A competing affine line cannot undercut a segment if it is no lower at either endpoint. Check every line at 0, 1/27, 17/27 and 1. At a breakpoint preserve both minimizers. Above 17/27 the immediate backup leads.

The second crossing and the improvement relative to the entire immediate menu are deductions for the stated witness only. Passage 05 documents the first pairwise crossing.

## ASK · Bounded clarification and interpretations

### [ASK.01](https://radiolaria.dev/understand/radik-math/#rule-ASK.01) · When a preference matters

**VERIFIED**

~~~text
H = {E,J}, J = ¾E + ¼CVaR₀.₉
DISTINCT ⇔ both winners unique and π_E ≠ π_J
~~~

If either forecast lacks a unique winner, the result is NO_UNIQUE_COMPARISON. Equal winners yield COMMON_PRELIMINARY_ONLY. With no explicit rule, only DISTINCT opens a question. The comparison alone issues no inquiry.

One mixed Home case. The other branches are source conditions.

### [ASK.02](https://radiolaria.dev/understand/radik-math/#rule-ASK.02) · Minimax regret over possible rules

**IMPLEMENTED**

~~~text
bₕ = minₐ fₕ(a)
R(H′) = minₐ max_{h∈H′} [fₕ(a) − bₕ]
~~~

Each strategy is compared to the best loss achievable under each possible rule. The score is the smallest worst excess over those optima. No probability over the owner’s preferences is assumed.

Diagnostic calculation. The full historical regret table is unpublished.

### [ASK.03](https://radiolaria.dev/understand/radik-math/#rule-ASK.03) · Question value and menu selection

**IMPLEMENTED**

~~~text
V(q) = R(H) − max_{y∈Y(q)} R(Hᵧ), V(empty) = null
unconditional guarantee = 0/1
~~~

The first eligible menu is comparison, replaced by definition after an incomplete answer. Vague, label and empty follow. Empty is skipped. Maximum conditional value wins with the first tied menu retained. Both offered menus allow “equal”, so their worst-case reduction is zero. The forced rules-only menu is diagnostic.

This score conditions on listed replies. No published numeric menu test or reply probabilities.

### [ASK.04](https://radiolaria.dev/understand/radik-math/#rule-ASK.04) · One case budget for questions

**IMPLEMENTED**

~~~text
I = Σₑ nₑ ≤ 2, nₑ ≤ 1, O ≤ 2, owner remaining = 2 − O
~~~

Within one transaction a new internal ask increments I and nₑ, or an owner ask increments only O. A pending question with identical scope and source is returned without a debit. A conflicting pending question fails. Journal replay must reproduce every transition and final counter.

Counter limits in both clarification profiles. The published first prompt does not test every cap.

### [ASK.05](https://radiolaria.dev/understand/radik-math/#rule-ASK.05) · Escalation through three jobs

**VERIFIED**

~~~text
evaluate → compare → present → owner
2 internal handoffs × 4 fields = 8 consumed links
~~~

The evaluator reports a missing rule or unit. A missing unit can be resolved as a signed local fact at compare. An unknown rule travels up both edges. Only present may ask the owner. The typed local intake disallows requesting both missing fields together. A completed assessment has dispatch disabled.

One Home review of the unknown-rule path. The local unit path is a separate branch.

### [ASK.06](https://radiolaria.dev/understand/radik-math/#rule-ASK.06) · Resolution, refinement and replay

**IMPLEMENTED**

~~~text
confirmed E or J ⇒ return to waiting children ⇒ revision r + 1
context ∧ O < 2 ⇒ refine at r, context ∧ O = 2 ⇒ exhausted
~~~

An exact answer returns through pending edges, clears them, and fills only the missing field before recomputation. Refusal, uncertainty, silence and a new constraint stop separately. A repeated signed reply with the same message and content is idempotent. Reusing that message with different content fails.

Source transitions. The published mixed case ended with E.

### [ASK.07](https://radiolaria.dev/understand/radik-math/#rule-ASK.07) · Checking an interpretation

**VERIFIED**

~~~text
1 ≤ |span| ≤ |text| ≤ 512, span is a substring of text
objective ∈ {E,J,CLARIFY,EQUAL,UNSURE,REFUSE,CONSTRAINT}
~~~

The work reference and quote must match the current request. Under the three-role language route the critic must accept. A clarify route paired with a definite rule gives DISAGREEMENT. Confirmation binds the exact reply and cannot replace its label. EQUAL and CLARIFY leave the tradeoff unsettled.

The mixed review observed one successful interpretation. A matching substring alone cannot prove meaning.

### [ASK.08](https://radiolaria.dev/understand/radik-math/#rule-ASK.08) · Local interpreter languages

**IMPLEMENTED**

~~~text
A accepts exactly one phrase occurrence, B accepts one complete token sequence
For A and B, orchestrator → architect → critic
~~~

B recognizes only “both goals are equally important”, “minimize average loss only” and “use the worst tenth rule”. A returns the matched interval and B the full utterance. The architect must follow the marker and the critic must match the proposal. Ambiguous phrase counts and invalid grammar fail.

The public review describes the two methods. These particular strings illustrate the source grammar.

### [ASK.09](https://radiolaria.dev/understand/radik-math/#rule-ASK.09) · Local direct interpretation

**LIMITATION**

~~~text
D = CLARIFY if a stop token occurs or |matched labels| ≠ 1
otherwise D = the sole matched label
~~~

D returns the whole utterance from one orchestrator step. Repeating the same cue still counts as one matched label. This separate offline comparison cannot be consumed as a three-role owner reply.

Literal parser limitation. No published live comparison result is attributed to this offline routine.

### [ASK.10](https://radiolaria.dev/understand/radik-math/#rule-ASK.10) · Chaining local interpretation rounds

**VERIFIED**

~~~text
width(D) = 1, width(A) = width(B) = 3
used + width ≤ M, M ∈ {3,6}, role index = used − used_at_open
~~~

The executor stays fixed inside a round. One reservation must finish before the next. The closed three-step reply requires explicit confirmation. Changing method preserves the shared count. Receipt review at the limit remains possible. An unresolved attempt blocks new work.

The first transition review used a local account. The later persistent bridge separately verified competition for slot six.

### [ASK.11](https://radiolaria.dev/understand/radik-math/#rule-ASK.11) · Mixed interpretation in one case

**VERIFIED**

~~~text
issued = external + local ≤ 6, external ≤ 3
completed prefix = 3 external, completed suffix = 3 local
~~~

Each preceding attempt must be complete. A confirmed EQUAL on the prescribed first input links the next question to the same case. A separate local token round requires that checkpoint. Its completed sixth receipt and a second confirmation of E allow the saved assessment.

One prescribed mixed run. No general cost or accuracy estimate follows.

## PAIR · D versus T interpretation study

### [PAIR.01](https://radiolaria.dev/understand/radik-math/#rule-PAIR.01) · Balanced comparison

**VERIFIED**

~~~text
N=14 phrases. operations=2N=28. attempt cap=N(1+3)=56. D-first=T-first=7
~~~

Each pair has opposite routes. Require the exact role prefix, operation identity and a complete predecessor. A critic veto stops the branch.

Comparison at interpretation only. No threefold expansion at every Work node.

### [PAIR.02](https://radiolaria.dev/understand/radik-math/#rule-PAIR.02) · Two distinct endpoints

**VERIFIED**

~~~text
meaningOK=match(class,verbatim span). useOK=match(conditional next step). applied=false
~~~

A supported rule gives its comparison. EQUAL or CLARIFY refines if room remains. REFUSE, UNSURE and CONSTRAINT keep distinct outcomes. Do not apply a preference by inference.

Automatic reference on a shared Mac. No independent isolation claim.

### [PAIR.03](https://radiolaria.dev/understand/radik-math/#rule-PAIR.03) · Matched difference and missingness

**PARTIAL**

~~~text
Δ_complete=(b−c)/n. all-assignment bounds=[(b−c−m)/N,(b−c+m)/N]. If b+c>0, p=min(1,2·Σ_{j=0}^{min(b,c)} C(b+c,j)/2^(b+c))
~~~

Do not impute absent outcomes. With no discordances the report leaves the test uncomputed. Missing-data bounds are distinct from sampling uncertainty.

One shared-Mac pilot. Neither superiority nor equivalence follows. The reported test field is null. The nonzero-discordance equation gives the analytical convention, with no exercised nonzero case here. The published verifier checks aggregate arithmetic or file maps only.

### [PAIR.04](https://radiolaria.dev/understand/radik-math/#rule-PAIR.04) · Matched and whole-session use

**PARTIAL**

~~~text
ratio=matchedTokens_T/matchedTokens_D. total=input+output. unmatched=total−matchedTokens_T−matchedTokens_D
~~~

Keep a failed access check as unknown when dispatch is unconfirmed. Do not add earlier R2 results to the cohort.

Time and token observations only. Actual serving revision, unknown usage and monetary cost unresolved. The published verifier checks aggregate arithmetic or file maps only.

### [PAIR.05](https://radiolaria.dev/understand/radik-math/#rule-PAIR.05) · The earlier unscored cohort

**VERIFIED**

~~~text
8·1+9·3=35 occupied slots. 8·2+1=17 conditional events. 14−8−1=5 pairs without events
~~~

Retain occupied rows on restart. No R2 event enlarges the later scored sample. A controlled local timing change cannot identify the live bottleneck.

Scope is the recorded count and local elapsed-time comparison. The earlier live stop cause remained unresolved.

## BAG · M5 pickup memory

### [BAG.01](https://radiolaria.dev/understand/radik-math/#rule-BAG.01) · Observable pickup outcomes

**IMPLEMENTED**

~~~text
t_permit ≤ t_seen ≤ t_decision < t_expiry
valid_until = min(t_decision + 3,600 s, lease_end)
~~~

Exact triples map to labels. “The sack feels wet.” with REFUSE and “Moisture observed at pickup.” gives WET. “Seal intact. Dry to the touch.” with ACCEPT and “Accepted after inspection.” gives DRY. Other combinations fail. Storage requires a current context decision.

The published M5 summary does not independently test the storage window.

### [BAG.02](https://radiolaria.dev/understand/radik-math/#rule-BAG.02) · Reading one prior inspection

**IMPLEMENTED**

~~~text
0 ≤ hits ≤ 2, opened ∈ {0,1}
depth ≤ 1, records ≤ 1, pointers ≤ 1, artifacts ≤ 1, bytes ≤ 4,096
~~~

The opened bytes, identity, provenance, receipt and observation must match the reconstructed local inspection. The case deadline is narrowed to the stored record’s expiry when used. The reader therefore supplies at most one observation even though the estimator accepts lists.

Profile-specific read limit. No separate published boundary test.

### [BAG.03](https://radiolaria.dev/understand/radik-math/#rule-BAG.03) · Wet-lot probability from experience

**VERIFIED**

~~~text
p = (a + w)/(a + b + n)
n = count(distinct eligible seller–lot pairs), w = count(WET)
~~~

An eligible event matches the opened context, seller and package, refers to a different lot, and carries the transfer, receipt, decision and observation. Identical copies count once. Contradictory copies fail.

M5 verifies the risk change and duplicate handling. Prior counts here reconstruct the published fractions.

### [BAG.04](https://radiolaria.dev/understand/radik-math/#rule-BAG.04) · Three pickup policies

**VERIFIED**

~~~text
Cᵢ = priceᵢ + sunk, M = (1 − p)C₁ + pC₂
L_fallback = C₂, L_direct = M + pD, L_inspect = M + q
~~~

Current terms and a qualified affordable backup are necessary for any row. The target must also be qualified and affordable for direct or inspection. Inspection additionally requires a slot and q within its own cap. A unique minimum decides. A tie preserves all minimizers but selects none. An empty table gives NO_ACTION.

The published M5 totals are verified. Component amounts reconstruct those totals independently of the M3 offers.

### [BAG.05](https://radiolaria.dev/understand/radik-math/#rule-BAG.05) · When inspection changes the recommendation

**VERIFIED**

~~~text
L_direct − L_inspect = pD − q
L_fallback − L_inspect = (1 − p)(C₂ − C₁) − q
~~~

Inspection wins outright only when both differences are positive. For D > 0 the first crossover is p = q/D. The undivided comparison also works for zero delay. The engine compares exact losses directly.

Published direct versus inspection reversal. The backup inequality follows from the implemented losses.

### [BAG.06](https://radiolaria.dev/understand/radik-math/#rule-BAG.06) · Applying a packaging reply

**VERIFIED**

~~~text
DRY ↦ target, WET ↦ fallback
slots 1 → 0 on claim, modeled cost 0 → q on release
~~~

Before a reply, the winning inspection policy yields a request and no seller recommendation. The matching paid policy uses the observed branch exactly once. Skip policies recommend immediately. Ties and empty tables produce no request.

M5 advisory outcome. A packaging reply supplies a branch for this lot and does not itself become a past pickup observation.

## M6 · M6 mill and bank negotiation

### [M6.01](https://radiolaria.dev/understand/radik-math/#rule-M6.01) · Posted choices and feasibility

**IMPLEMENTED**

~~~text
Ω = {REFUSE} ∪ (mills × banks), |Ω| = 5
Gₛᵦ = Pₛ + Fᵦ, Cₛᵦ = Gₛᵦ + S ≤ B
~~~

REFUSE is available at cost S. Each pair first checks for a hidden bank, then hard exclusion or obligation, incompatible service and posted refusal. A missing service flag, readiness flag or fee then gives UNRESOLVED. Known terms pass if affordable. A hidden bank does not make the comparison incomplete.

Planning profile. No separate published test of every exclusion.

### [M6.02](https://radiolaria.dev/understand/radik-math/#rule-M6.02) · Outside option and individual rationality

**IMPLEMENTED**

~~~text
u(REFUSE) = (−S,0,0,0,0)
u₀ = V − Cₛᵦ, uₛ = Pₛ − eₛ, uᵦ = Fᵦ − eᵦ
IR ⇔ V ≥ Gₛᵦ ∧ Pₛ ≥ eₛ ∧ Fᵦ ≥ eᵦ
~~~

A live pair with missing V or expense gives UNKNOWN_PREFERENCES and suppresses all rankings. Otherwise the individual rationality test compares every utility to the corresponding outside utility. Equality passes.

Posted utility calculation. The published review omits the full utility vectors.

### [M6.03](https://radiolaria.dev/understand/radik-math/#rule-M6.03) · Three rankings and a stopping rule

**VERIFIED**

~~~text
R = {a available and individually rational}
least = argminₐ∈R∖{REFUSE} Cₐ
agreement = argmaxₐ∈R Σᵢuᵢ(a), choice = argmaxₐ∈R u₀(a)
~~~

With known utilities, an unresolved pair yields INCOMPLETE and no buyer choice, though diagnostics on available rows remain. A unique refusal gives WALK_AWAY when other rows are available and NO_DEAL otherwise. Other complete outcomes are EVALUATED. The parent checks the choice, reason and basis and returns outlays.

The review covers buyer choices and consumption. Equal-weight agreement remains an advisory comparison.

### [M6.04](https://radiolaria.dev/understand/radik-math/#rule-M6.04) · Pareto frontier and unilateral gains

**IMPLEMENTED**

~~~text
b ≻ a ⇔ u(b) ≠ u(a) ∧ ∀i uᵢ(b) ≥ uᵢ(a)
Front = {a ∈ L | ∄ b ∈ L with b ≻ a}
gᵢ(a) = max_{b∈Dᵢ(a)} (uᵢ(b) − uᵢ(a))
~~~

When all live preferences are known, both diagnostics use L, including rows that fail individual rationality. Keeping the current row makes gains nonnegative. Every best move is retained, including distinct names with equal vectors.

Finite deviations on the posted table. No published frontier check.

### [M6.05](https://radiolaria.dev/understand/radik-math/#rule-M6.05) · Costs and changes across revisions

**IMPLEMENTED**

~~~text
S = 0 before extra access, S = authorized cost after access
Δu(a,b) = u_new(b) − u_old(a), ΔΣ = Σᵢ Δuᵢ
(a,b) ∈ choice_old × choice_new
~~~

The second channel requires one explicit access decision within budget. A changed existing post must be a linked bank fee revision. A hypothetical value change produces a separate result with no current standing. An empty choice on either side gives no delta rows.

The published fee change switched pairs. This fixed-pair calculation illustrates the formula only.

### [M6.06](https://radiolaria.dev/understand/radik-math/#rule-M6.06) · Conditional agreement and vetoes

**VERIFIED**

~~~text
mₛ = Pₛ − eₛ, mᵦ = Fᵦ − eᵦ
agree ⇔ current replies from both ∧ mₛ ≥ kₛ ∧ mᵦ ≥ kᵦ
~~~

The proposal rechecks access, stock, terms, outlay and value. Each respondent binds its verdict to the same proposal and revision. One decline ends the round. One conditional reply leaves it open. A later round after a decline or stop requires a newer revision.

The M6 teaching case distinguishes buyer preference from two independent approvals.

### [M6.07](https://radiolaria.dev/understand/radik-math/#rule-M6.07) · One reversible stock hold

**IMPLEMENTED**

~~~text
Δhold = −1, Δrelease = +1, N′ = N + Δ ≥ 0
H = −ΣΔ ∈ {0,1}, debit = 0
~~~

A new exact kitchen decision is required after agreement. Dispatch gives UNKNOWN, then a status read can recover the original hold receipt. The paired return links to that receipt and must restore the original stock. Replays of the same operation return the recorded result.

Implementation only. The published M6 case stopped at conditional agreement.

## H11 · Readiness and buyer order

### [H11.01](https://radiolaria.dev/understand/radik-math/#rule-H11.01) · Qualification before choice

**VERIFIED**

~~~text
vendorOK = sameQuery ∧ typedMatch ∧ at≤tick<until ∧ APPROVED. claimOK = original≠empty ∧ original=claim. vetoOK = veto absent
~~~

A pass admits eligibility for review, preparation only or ordinary guards respectively. Fallback is HOLD or STATUS_ONLY. No utility is inferred.

Local onboarding and currency checks. Results create no permission.

### [H11.02](https://radiolaria.dev/understand/radik-math/#rule-H11.02) · Coverage document readiness

**VERIFIED**

~~~text
OUT=(0,0), FILE=(1,2). Add READY=(6,3) on match, otherwise add CORRECT=(2,1) only if decision≠DENIED
~~~

Evaluate the resulting finite table with outside OUT and zero tolerance. Readiness cannot issue a policy.

Eighteen evaluations include reuse. Readiness only.

### [H11.03](https://radiolaria.dev/understand/radik-math/#rule-H11.03) · Ordinal decision

**VERIFIED**

~~~text
L={WAIT}∪feasible. best=L∖{y | ∃x, x≻y}. Select sole best on a declared nonempty order
~~~

If only WAIT is legal report CONSTRAINT. With alternatives and no edges report UNESTABLISHED. A nonempty order must identify one best element.

Four routes in one teaching preference version. No cardinal utilities or new grants.

### [H11.04](https://radiolaria.dev/understand/radik-math/#rule-H11.04) · Prepare or recover

**VERIFIED**

~~~text
PREPARE legal ⇔ full ∧ ¬disputed. PREPARE≻WAIT when legal and price=0. CHECK_ORIGINAL legal ⇔ unknown ∧ read
~~~

In recovery, prefer legal CHECK_ORIGINAL to WAIT. Exclude RESEND. On a dispute keep WAIT. Missing authority never creates an edge.

H11.3 next step only.

### [H11.05](https://radiolaria.dev/understand/radik-math/#rule-H11.05) · Minimal disclosure

**VERIFIED**

~~~text
R=inspect ∧ valid. M=consent ∧ minimal ∧ room. R∧M∧equal ⇒ reuse≻{minimal,wait}. ¬R∧M ⇒ minimal≻wait
~~~

With reuse alone the implementation adds no preference edge. Two legal ways with unequal reliability also lack a ranking.

H11.6. Fewer requests need not save credits.

### [H11.06](https://radiolaria.dev/understand/radik-math/#rule-H11.06) · Veto and reconciliation

**VERIFIED**

~~~text
C=transmitted ∧ ¬held ∧ read. R=held ∧ unneeded. C·R=0
~~~

Under a stop and applicable preference, the sole permitted continuation other than WAIT outranks WAIT. Always exclude NEW_ISSUE in this status menu.

H11.8. A review cannot release funds.

## FUNDS · Balances, recovery and current approval

### [FUNDS.01](https://radiolaria.dev/understand/radik-math/#rule-FUNDS.01) · Book balance

**VERIFIED**

~~~text
P=opening−Σprint−ΣpostedFreight+Σcredits. A=P−ΣheldFreight
~~~

Bind each credit to one distinct posted freight of equal amount. Disallow negative available funds.

Local account and single credit, no external money.

### [FUNDS.02](https://radiolaria.dev/understand/radik-math/#rule-FUNDS.02) · Common spending limit

**VERIFIED**

~~~text
safe=A−Σ_{o∈U} amount(o). New debit d must satisfy d≤safe
~~~

Retain unknown exposure. Do not subtract an already reflected hold twice. Limit checks do not grant permission.

Training controls for #447. A second local attempt cannot spend the same remainder.

### [FUNDS.03](https://radiolaria.dev/understand/radik-math/#rule-FUNDS.03) · Bounded fee oracle

**IMPLEMENTED**

~~~text
f=min(g,50,max(10,⌊(g·r+5000)/10000⌋)). net=g−f
~~~

Round half up before bounding. An amount below the minimum fee cannot produce negative net.

Named tariff exam, separate from a bank's willingness to participate.

### [FUNDS.04](https://radiolaria.dev/understand/radik-math/#rule-FUNDS.04) · Refund recovery

**VERIFIED**

~~~text
ΔP=credit·1[first matching posting]. CREDIT_UNKNOWN → STATUS_PENDING via status(original) → SETTLED_NO_PURCHASE on verified credit
~~~

Read the status under separate authority. Match the original operation and receipt before settling. A later read cannot reissue the credit.

The earlier 40-unit case stopped at the transfer boundary. The 134-unit Home case closed separately.

### [FUNDS.05](https://radiolaria.dev/understand/radik-math/#rule-FUNDS.05) · Current revision and single write

**IMPLEMENTED**

~~~text
eligible ⇒ observedHead=expectedHead ∧ confirmed ∧ t<min(deadlines). SAVE ⇒ same packet, consent, inputs, task, dependency and target ∧ writes_before=0
~~~

Require exactly one conditional update for publication. Revalidate the owner view for SAVE and check the resulting content. A newer view invalidates stale consent.

Finding publication and #468 SAVE use distinct guards. History establishes scope separately.

## TRADE · Stock, offers and continuing agreements

### [TRADE.01](https://radiolaria.dev/understand/radik-math/#rule-TRADE.01) · Stock review witnesses

**VERIFIED**

~~~text
For q=1 the stock control expects 1[Σ lots≥q]. At n=request, test [], [n−1], [n], [n,1], [0,n] and [total].
~~~

An accepted reservation occupies stock. A duplicate status read cannot reserve again. A search needs its own grant.

Local M1 and M1b, including installation and visitor constraints.

### [TRADE.02](https://radiolaria.dev/understand/radik-math/#rule-TRADE.02) · Comparable offers

**VERIFIED**

~~~text
choose argmin total among qualified records, retaining ties
~~~

Keep missing comparisons unresolved. Do not impute a lower price to an unqualified seller.

M3 only. M4 remedies retained earlier evidence.

### [TRADE.03](https://radiolaria.dev/understand/radik-math/#rule-TRADE.03) · Receipt inventory

**VERIFIED**

~~~text
received′=received+portions·1[DELIVERY_ACCEPTED]. available=received−reserved
~~~

Validate each step against its recorded totals. A delivery refusal contributes zero.

M2 local delivery.

### [TRADE.04](https://radiolaria.dev/understand/radik-math/#rule-TRADE.04) · Period accounting

**VERIFIED**

~~~text
charge=Σ unique confirmed payments. room=limit−charge−pending
~~~

After uncertain payment preserve exposure until recovery. Count sessions against the paid period, without multiplying the one fee by use count.

Testflix T1–T4 share one case. The service stayed up during buyer recovery.

### [TRADE.05](https://radiolaria.dev/understand/radik-math/#rule-TRADE.05) · Common time and revision

**VERIFIED**

~~~text
s=max_i left_i. feasible ⇔ s+d≤min_i right_i. return [s,s+d)
~~~

Equality fits. An offer and a confirmation are distinct operations. Verification returns the original booking.

Local Football and reusable interval helper. No real booking.

## FIT · Typed conversion and Gutenberg

### [FIT.01](https://radiolaria.dev/understand/radik-math/#rule-FIT.01) · Semantic projection

**IMPLEMENTED**

~~~text
meaning_s=meaning_t ∧ fits_t(q). Same unit ⇒ q=v. Different units ⇒ divmod(v·scale_s,scale_t)=(q,0)
~~~

Require matching object counts or explicit reduction of a multi-value additive series to its sum. For conversion use g=1 and kg=1000. Reject unknown conversions, nonzero remainder and range errors.

Declared terms projection, distinct from task interpretation.

### [FIT.02](https://radiolaria.dev/understand/radik-math/#rule-FIT.02) · Largest valid stack

**VERIFIED**

~~~text
m=37,422·g+1,100,000. fit(k) ⇔ 1≤k≤160 ∧ 10k≤200 ∧ km+4,000,000≤120,000,000. c=max{k:fit(k)}
~~~

One upright stack only. Require fit(c) and failure of fit(c+1). Capacity is a checked witness.

Gutenberg homogeneous packing only.

### [FIT.03](https://radiolaria.dev/understand/radik-math/#rule-FIT.03) · Packing codec and conservation

**VERIFIED**

~~~text
x=160(g−130)+n. b=⌈n/c⌉. t=n−(b−1)c. y=16(20c+t)+b
~~~

Decode by divmod(y,16), then divmod(quotient,20). Validate 1≤t≤c, b>0 and conservation. Check each gross mass and the aggregate i32 bound.

The parent validates the returned plan. One-use teaching admission was separate.

### [FIT.04](https://radiolaria.dev/understand/radik-math/#rule-FIT.04) · Shipping and printing

**VERIFIED**

~~~text
G=Σ_j(tare+k_j m). freight=base+b·boxRate+⌈G/10⁷⌉·kgRate+1[b>above]·supplement. print=n·copyRate
~~~

Round the aggregate shipment once. Check destination, deadlines, handoff, layout and offer before using a price.

The public breakdown does not identify a unique surcharge threshold or rate. The price reached Home in passage 22. No order followed.

## SEAT · Wedding feasibility and QUBO

### [SEAT.01](https://radiolaria.dev/understand/radik-math/#rule-SEAT.01) · Feasible assignments

**VERIFIED**

~~~text
H=Σ_g(Σ_t x_gt−1)²+Σ_t(Σ_g x_gt−4)²+Σ_together,t(x_gt−x_ht)²+Σ_apart,t x_gt x_ht+Σ_forbidden x_gt
~~~

Feasible iff H=0. Enumerate C(12,4)·C(8,4)=34,650 balanced assignments before checking additional constraints.

Witness sets in the local Wedding study.

### [SEAT.02](https://radiolaria.dev/understand/radik-math/#rule-SEAT.02) · Two exact objectives

**VERIFIED**

~~~text
S_keep=Σ_(g,h)∈F Σ_t(x_gt−x_ht)². S_mix=Σ_(g,h)∈F Σ_t x_gt x_ht. Minimize P·H+S, P=1+|F|·(2 for keep, 1 for mix)
~~~

Any infeasible cost is above the feasible soft upper bound. Expose all minima and select the first sorted feasible minimizer. No feasible seating gives no optimum.

An exhaustive result for the finite model only.

### [SEAT.03](https://radiolaria.dev/understand/radik-math/#rule-SEAT.03) · Binary quadratic compilation

**IMPLEMENTED**

~~~text
w(Σ_i x_i−a)² = wa² + w(1−2a)Σ_i x_i + 2wΣ_(i<j) x_i x_j
~~~

Accumulate upper triangle, drop zero coefficients, keep offset. At most 36·37/2 terms and |coefficient|≤10⁶.

Classical representation and exact checks. No quantum acceleration claim.

## SENSE · Sensing and recovery

### [SENSE.01](https://radiolaria.dev/understand/radik-math/#rule-SENSE.01) · Coincident observations

**IMPLEMENTED**

~~~text
critical=∧_i(v_i≥L_i). ratio_i=⌊10⁶v_i/L_i⌋. recoveryPoint=∧_i(v_i≤1000)
~~~

Do not substitute two copies of one witness. Loss of evidence cannot justify clearance.

Local Sentinel fixture. No real hazard prediction.

### [SENSE.02](https://radiolaria.dev/understand/radik-math/#rule-SENSE.02) · Measured recovery

**VERIFIED**

~~~text
clear ⇔ N≥3 ∧ min_ch(end_last,ch−end_first,ch)≥30 s
~~~

Advance each measurement beyond the previous interval. Reject duplicates, reset coverage after dependency change or gap. An OFF proposal still needs the current decision path.

Ordinary Home N3, simulated ON, queue and OFF only.

### [SENSE.03](https://radiolaria.dev/understand/radik-math/#rule-SENSE.03) · Station residuals

**IMPLEMENTED**

~~~text
r=10(F_in−F_out)−(I_now−I_prev). Δp=p_discharge−p_end. ΔT=T_fluid−T_bearing. Δv=|v_A−v_B|
~~~

Require current readings. Distinguish shared physical origin, separate reference and other pump. Architect checks are a subset of requested checks.

Oil Station information only. No control of equipment.

### [SENSE.04](https://radiolaria.dev/understand/radik-math/#rule-SENSE.04) · Two-channel local review

**IMPLEMENTED**

~~~text
0≤tick−observed_i≤age. review ⇔ ∀i: v_i>limit
~~~

Fail stale input before deciding. This small Work rule uses a strict comparison, unlike the incident detector.

Separate continuation calculation.

## SCI · Sampling, correction and retained work

### [SCI.01](https://radiolaria.dev/understand/radik-math/#rule-SCI.01) · A sampling dead end

**IMPLEMENTED**

~~~text
x_k=(k+s)/8. y_k=sin²(8πx_k)=sin²(πs). error=|Σ y_k/8−1/2|≤1/100 for success
~~~

A whole number of squared-sine periods separates consecutive samples. Explore takes the first method not excluded by its fingerprint. Replication ignores exclusions.

A finite observation contract, without a general method for scientific discovery.

### [SCI.02](https://radiolaria.dev/understand/radik-math/#rule-SCI.02) · Producer correction and recipient evaluation

**VERIFIED**

~~~text
c=(nr−Σ x_i)/n. z=Σ y_j/m+c. verdict=REVIEW_REQUIRED iff numerator(z)>limit·denominator(z)
~~~

On changed input bind a new correction to retained recipient samples and the specific previous result. Equality stays WITHIN.

Local External DRS result change. The illustrative decomposition is not a claim about the recorded inputs.

### [SCI.03](https://radiolaria.dev/understand/radik-math/#rule-SCI.03) · Incremental media

**VERIFIED**

~~~text
pixel′=min(255,pixel+lift). tile′=⌊tile/2⌋. cursor′=cursor+number of emitted frames
~~~

Retain photo across a valid correction. Check cursor and audio availability. Required missing audio stops preview.

One Workspace profile. An interrupted reservation remains held.

## PLAY · Menu and basket

### [PLAY.01](https://radiolaria.dev/understand/radik-math/#rule-PLAY.01) · Single-item menu arithmetic

**IMPLEMENTED**

~~~text
A = q·p, 1 ≤ q ≤ 10, 1 ≤ p ≤ 100,000. Hence 1 ≤ A ≤ 1,000,000.
~~~

The single-item producer accepts margherita in revisions 1 and 2, pepperoni only in revision 1. Validate the bank and currency, recompute the offered document and bind the local import and acceptance before drafting.

This specific menu Work returns DRAFT_NOT_SUBMITTED. No separate release-history observation is claimed.

### [PLAY.02](https://radiolaria.dev/understand/radik-math/#rule-PLAY.02) · Bounded catalogue basket

**IMPLEMENTED**

~~~text
Aᵢ = qᵢpᵢ, T = Σᵢ Aᵢ ≤ 8·10·100,000 = 8,000,000.
~~~

Recompute the catalogue identity first. Require a nonempty selection within available stock names, sort names, form exact minor-unit line totals and sum. Both payment and order flags remain false.

Catalogue example from source. The single-item revision restriction is a separate profile.

### [PLAY.03](https://radiolaria.dev/understand/radik-math/#rule-PLAY.03) · Two-edit replacement invariant

**IMPLEMENTED**

~~~text
m′ = m+1 ≤ 8, available′ = available−1+1, edits = 2.
~~~

One formerly available pizza keeps its menu price and becomes unavailable. A previously absent available vegetarian pizza enters at its exact inventory price. All other rows retain their values. A clarification can replace the entire edit proposal.

Finite merchant proposal validation only. The stock flags supply eligibility.

### [PLAY.04](https://radiolaria.dev/understand/radik-math/#rule-PLAY.04) · Validity of a consumed draft

**IMPLEMENTED**

~~~text
end = min(source end, request deadline, status expiry, current owner expiry). Displayed request time remaining = request deadline − integer UTC now.
~~~

Before accepting a draft the recipient rechecks the current pointer, signed bundle, scenario and policy, then binds the exact recomputed output in the final review window. A positive request countdown alone cannot extend that window.

The accepted draft still has order_submitted and payment_requested both false. This is source-level scope.

## PLANT · Station simulation

### [PLANT.01](https://radiolaria.dev/understand/radik-math/#rule-PLANT.01) · Synthetic station clock and perturbation

**IMPLEMENTED**

~~~text
t = 10k seconds. wⱼ(k) = sin(0.61(k+s)+j). h = min(e,4)/4.
~~~

A scenario change resets e before advancing. Calibration, service and handover leave the scenario clock running. The browser creates a first observation immediately. The function Rₙ below means Number(x.toFixed(n)).

Browser design replay only. Its report explicitly records zero native cells, provider calls and physical actions.

### [PLANT.02](https://radiolaria.dev/understand/radik-math/#rule-PLANT.02) · Operator adjustment versus overlay

**IMPLEMENTED**

~~~text
x(k) = x₀+(x₁−x₀)·clip((k−k₀+1)/n,0,1). Overlay age a = min(4,k−k_start+1) when active, else 0.
~~~

The ramp starts from the existing adjustment or zero. A defined adjustment, even zero, overrides its overlay. Otherwise pressure adds 0.21a and warming adds 1.4a using their respective ages.

Browser simulation only. These are synthetic input limits.

### [PLANT.03](https://radiolaria.dev/understand/radik-math/#rule-PLANT.03) · Load and synthetic flow

**IMPLEMENTED**

~~~text
N = 1460 + 90h·1[transition] + 2w₀. r = (N−1460)/90. F_in = 5.6 + 0.005(N−1460) + 0.03w₀.
~~~

Compute flow and load from the unrounded speed, then store speed as R₀ and flow as R₃. Later display checks recompute load from the stored speed.

The JS bench is an illustrative numerical generator.

### [PLANT.04](https://radiolaria.dev/understand/radik-math/#rule-PLANT.04) · Inventory transient and reported outlet

**IMPLEMENTED**

~~~text
b = c·max(0,1−(e−1)/6), I′ = I+10b, F_out = F_in−b−D.
~~~

Inventory uses the unrounded rate. The independent check flow adds 0.015w₃ to the outlet except in ambiguous mode, where the two share the same origin and reading. Store flow and inventory at three decimals.

The script can generate both a genuine simulated inventory change and a disputed observation.

### [PLANT.05](https://radiolaria.dev/understand/radik-math/#rule-PLANT.05) · Load-adjusted pressure departures

**IMPLEMENTED**

~~~text
P_d = R₂(3.54+0.16r+0.01w₀−0.20D+δ). P_e = R₂(3.18−0.09T(1−h)+0.12r+0.01w₂−0.49D+0.85δ).
~~~

Flag a current discharge above 3.54+0.16r̂+0.12 or a current outlet above 3.18+0.12r̂+0.12. Liquid temperature is R₁(32+offset) and trips its own display flag only above 33 °C when current.

All departure bands belong to the fictional bench.

### [PLANT.06](https://radiolaria.dev/understand/radik-math/#rule-PLANT.06) · Condition signature and decay

**IMPLEMENTED**

~~~text
a = 1 on a pump shift, max(0,0.75−0.25e) in recovery without shift, otherwise 0. V = 1.85+0.10r+0.035w₁+1.4a.
~~~

The condition predicate requires R₁(V) > 2.6, K > 3.10 and B > 41 together. A condition, shared or compound scenario or the pump overlay sets the shift.

A displayed signature cannot identify a mechanical defect.

### [PLANT.07](https://radiolaria.dev/understand/radik-math/#rule-PLANT.07) · Independent evidence and sampling cadence

**IMPLEMENTED**

~~~text
source count = cardinality of {origin_A,origin_B}. A new spot sample occurs iff k mod 3 = 0.
~~~

Between sampled ticks the prior spot value and sequence persist as previous, or zero as awaiting. Held outlet pressure likewise carries its prior sequence and becomes stale. Equal numerical readings alone do not determine provenance.

Browser replay tracks lineage and availability separately.

### [PLANT.08](https://radiolaria.dev/understand/radik-math/#rule-PLANT.08) · Storage-adjusted corroboration

**IMPLEMENTED**

~~~text
g = R₃(F_in−F_out−δ), b = R₃((I−I_prev)/10), residual = R₃(g−b). Review iff abs(residual) > 0.30.
~~~

Require two current, distinct sources with corrected readings less than 0.08 apart for corroboration. A pressure fall additionally requires current outlet pressure below 2.9 bar. A shared reading cannot corroborate itself.

This JS check uses rates and instrument lineage. The separate station-shift calculation uses interval quantities.

### [PLANT.09](https://radiolaria.dev/understand/radik-math/#rule-PLANT.09) · Effective-dated calibration

**IMPLEMENTED**

~~~text
eligible ticks = last three stored ticks intersect {k > 1}. δ = +0.18 kg/s on flowOut.
~~~

Recompute balance and corroboration with the amendment. Preserve prior evidence and attach revised references. Reuse the independent reference only with same-tick references and in-band values.

A revised basis leaves the earlier engineering question open.

### [PLANT.10](https://radiolaria.dev/understand/radik-math/#rule-PLANT.10) · Three-window recovery rule

**IMPLEMENTED**

~~~text
Qualified ⇔ routine window ∧ all six required readings current ∧ V ≤ 2.2 ∧ K ≤ 3.03 ∧ B < 41 ∧ after any service note.
~~~

When recovery is pending and the condition signature is absent, append a qualifying tick or reset the streak. Three qualifying ticks close this observation interval. A service note resets the count and excludes its own tick.

This fictional replay records measured recovery only. Long-term recurrence and maintenance effectiveness stay unresolved.

### [PLANT.11](https://radiolaria.dev/understand/radik-math/#rule-PLANT.11) · Python exhibition generator

**IMPLEMENTED**

~~~text
F_out = max(0,F_in−0.32f−0.18r+0.16d) while running. I′ = clip(I+10(F_in−F_out−D),0,990000).
~~~

The independent Python exhibit adds 0.5 to the displayed outlet for outlet bias after updating inventory. The check uses the unmodified outlet unless configured to share the meter. Active overlays include their final tick.

Separate synthetic Python capture. Its constants differ from the JS replay. No published live measurement is claimed.

## MORE · Schedule, food and station details

### [MORE.01](https://radiolaria.dev/understand/radik-math/#rule-MORE.01) · Football session eligibility

**IMPLEMENTED**

~~~text
eᵢ − sᵢ = 5,400 s, δᵢ ∈ {0,1800} s
slotᵢ = [sᵢ + δᵢ, eᵢ + δᵢ), overlap(a,b) ⇔ a.start < b.end ∧ b.start < a.end
~~~

At the matching venue and currency, each of 1–4 fields has at most 16 available and 16 occupied intervals. A full-size natural grass field qualifies if its sorted available intervals cover the slot without gaps, no occupied interval overlaps and its price fits the budget. Prices and budget are integers in [0,2⁶²−1] minor units.

The published case confirms the shift. The clock times illustrate the half-open boundary.

### [MORE.02](https://radiolaria.dev/understand/radik-math/#rule-MORE.02) · Football offer ranking

**VERIFIED**

~~~text
|plans| ≤ (2 × 4)³ = 512, T = Σᵢ pᵢ ≤ B
rank = (Σᵢ δᵢ, T, tuple(sorted slot keys))
~~~

The producer excludes same-field overlaps and minimizes rank lexicographically. It displays at most two alternatives per session by delay, price and key. The search and independent check both use all candidates. No feasible triple returns NO_COMPLETE_OFFER with no slots and zero total.

One finite schedule in the Football review. The 512 bound follows from the input limits.

### [MORE.03](https://radiolaria.dev/understand/radik-math/#rule-MORE.03) · Three sessions under one reservation

**VERIFIED**

~~~text
free + pending + spent = 5 local events per side
booking identity = digest(request ID, team, venue) with booking prefix
~~~

The sequence is exact search, approved shift, separate confirmation, repeat and verification. Each step requires no pending event. Confirmation requires the current three-slot offer within budget. Repeat and verification compare receipt, slots and total to the saved booking. A repeat must use the identical confirmation.

The successful booking did not close earlier obligations. Event units and the quoted price have separate accounting.

### [MORE.04](https://radiolaria.dev/understand/radik-math/#rule-MORE.04) · Menu affordability for four people

**IMPLEMENTED**

~~~text
B = 8,000 − 1,000 = 7,000, D = 4d
A = min(4,⌊(B − D)/p⌋), conditional total = D + Ap
~~~

A requires available drinks and D ≤ B. An unavailable pizza then sets A to zero. Missing current menu terms or failure of the four-drink requirement leaves affordability unknown. A conditional total uses menu prices only.

Informational stock quote. No matching historical observation is published.

### [MORE.05](https://radiolaria.dev/understand/radik-math/#rule-MORE.05) · Converting kitchen stock into a quote

**IMPLEMENTED**

~~~text
K = U for whole pizzas, K = min(⌊U/r⌋, C) for portions
N = min(A,K), T = 4d + Np, remaining = 8,000 − T
~~~

Current stock confirms at most four drinks. Fewer than four leaves the final total open. Portion stock requires a current matching recipe from a child job. Whole-pizza stock uses U directly. Unknown A precludes a confirmed total. The computation admits at most two cells and three sequential work calls.

Source calculation only. The quote creates no reservation or payment.

### [MORE.06](https://radiolaria.dev/understand/radik-math/#rule-MORE.06) · Exhibition clock and measured pause

**IMPLEMENTED**

~~~text
period = 10/v real seconds, simulated time = 10t seconds
c′ = c + 1 on a qualifying sample without a gap argument, otherwise 0
~~~

With a pause receipt, speed, inlet, outlet and drive state must all be current zeros at tick t. When c′ reaches 3 the service records measured pause over [t−2,t]. The counter tests the current call’s gap argument. Separately a pending gap marks the next capture.

Python exhibition service. No published test of this pause counter.

### [MORE.07](https://radiolaria.dev/understand/radik-math/#rule-MORE.07) · Eight-hour exhibition schedule

**IMPLEMENTED**

~~~text
(s,j) = divmod(e,180), 0 ≤ e < 16 × 180
h = H(slot/s), j_trigger = 18 + BE(h[0..1]) mod 100
duration = 12 + h[2] mod 18
~~~

The schedule advances on enabled acquired windows without a waiting case or another script event that tick. Episode indices 0–15 sort by (H(order/i), i). Slot s uses that permutation’s s-th episode. Each active control lasts through at least tick + duration − 1. The schedule stops after 2,880 advances.

Deterministic synthetic schedule. Eight hours assumes uninterrupted ten-second advances at normal speed. No published schedule run.

### [MORE.08](https://radiolaria.dev/understand/radik-math/#rule-MORE.08) · Requested episodes and operator adjustments

**IMPLEMENTED**

~~~text
h = SHA256(UTF8(seed/sequence)), index = BE(h[0..1]) mod 16
d = 4 + h[2] mod 14, next = t + 120 + BE(h[3..4]) mod 121
x(t) = x₀ + (x* − x₀) clip((t − t₀ + 1)/m,0,1)
~~~

Requested episodes extend a catalog control through at least t + d − 1 and store next as a schedule value. The background schedule has a separate counter. A manual overlay runs through t + 29. Pressure rise adds 0.65 bar and warming adds 3.4 °C after interpolation.

Python exhibition controls. No historical claim about operator actions.

### [MORE.09](https://radiolaria.dev/understand/radik-math/#rule-MORE.09) · Exhibition follow-up measurements

**IMPLEMENTED**

~~~text
mᵢ = int(1,000xᵢ), Δout = m_spot − m_out, Δv = |m_A − m_B|
~~~

Any noncurrent required reading gives insufficient coverage. A shared outlet origin prompts a comparison with an independent spot measurement. Shared vibration origins prompt a comparison of A with its reference. P2 is reference only. Insufficient coverage or shared origins keep the summary open for review.

Exhibition observations only. No published test of this follow-up rule.

### [MORE.10](https://radiolaria.dev/understand/radik-math/#rule-MORE.10) · Native station window validity

**IMPLEMENTED**

~~~text
2 ≤ t ≤ 2⁵³ − 1, 0 ≤ sequence ≤ reading tick
current ⇔ sequence = reading tick, awaiting ⇔ sequence = 0
~~~

Each native reading requires an integer acquisition time between 1 and the window acquisition time. Previous inventory must be no newer than current inventory. A capture converts its last two windows by exact multiplication by 1,000. Flow and storage calculations require current readings.

Native balance profile. No historical test of this exact validation set.

### [MORE.11](https://radiolaria.dev/understand/radik-math/#rule-MORE.11) · Native station balance band

**IMPLEMENTED**

~~~text
ΔI = Iₜ − Iₜ₋₁, F = 10(F_in − F_out), R = F − ΔI
within band ⇔ |R| ≤ 3,000, displayed rate = R/10,000 kg/s
~~~

Inside the inclusive band the conclusion is within synthetic balance limits. Outside, independent agreement gives a corroborated interval imbalance. Without agreement it remains unresolved. The decision uses the integer residual before display rounding.

Native interval rule. The published history gives no specific threshold test.

### [MORE.12](https://radiolaria.dev/understand/radik-math/#rule-MORE.12) · Independent outlet agreement

**IMPLEMENTED**

~~~text
agrees ⇔ eligible independent reading exists ∧ |F_check − F_out| < 80
~~~

A missing current or independent check creates a portable probe obligation. A supplied probe must match the tick and authorized source, be current and postdate the outlet reading. A missing probe returns zero. A valid independent check that differs by 80 or more simply fails agreement.

Controlled station profile. No published comparison at the strict boundary.

### [MORE.13](https://radiolaria.dev/understand/radik-math/#rule-MORE.13) · Station amendments and cumulative work

**IMPLEMENTED**

~~~text
δ = F_out,new − F_out,old ≠ 0, R_new = R_old − 10δ
starts = 3 − [retained inventory] + [probe required], used′ = used + starts
~~~

A linked amendment at the same tick keeps inlet and inventory fixed and advances acquisition time. A shared check changes by δ. An independent check remains fixed. The inventory result is reused. Probe cells count even without a measurement. Actual starts are charged even on execution failure, which revokes the session.

Session arithmetic and replay only. No published revision-boundary test.
