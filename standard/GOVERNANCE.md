# SHIS-T04 — proposed governance, transition and handoff

[Deutsch](GOVERNANCE.de.md) · [Framework](../STANDARD.md) · [Profiles](PROFILES.md) · [Review](../decisions/SHIS-T04-REVIEW-2026-12-27.md)

**2026-12-27 · CANDIDATE.** A proposal for decision and change control, not an adopted procedure, assignment of named persons or authority to adopt/implement/release. Foundation 0.1 is informative, all 14 requirements CANDIDATE, G10-04 and other unresolved RM-10 gates open. The owner's request to work on T04 authorizes documentation only, not product work or cross-repository adoption.

## 1. Responsibility belongs to the source of the decision

A role describes responsibility; it does not create appointments, delegation or new organizational units. One person may fill several roles in a small project, explicitly recording which role is exercised. A self-review is not independent; if necessary independent review or competence is absent, limit the affected scope or keep the decision OPEN/HOLD under its owning process. Agents and automated checks may prepare proposals and evidence, not invent approval, exercise exception authority or approve research.

| Role / owning workstream | Proposes or maintains | Decides or verifies (when authorized) |
|---|---|---|
| SHIS maintainer | Bilingual outcomes, identifiers, profiles, traces, evidence limits, compatibility and update proposal | Maintains records and routes conflicts; does not decide a product's risk/release or external compliance. |
| SHIS owner | Priorities, agreed direction and assessment scope | Approves exact standard revision/profile/version, authority, effective and transition rules; decides eligibility and authority for any future SHIS-owned exception. |
| Product owner / responsible product team | Intended use, existing obligations, supported workflows, risk and proposed scope | Authorizes concrete changes, acceptance/risk and release under applicable product/process rules; cannot alone waive other obligations or unacceptable risks. |
| Implementer / service owner | Smallest justified design and actual contract, preservation, tests | Enforces permission, integrity, transaction and operational constraints outside presentation; verifies authoritative effects. |
| Reviewer / accessibility or domain specialist | Actual host, failure, access, evidence and risk assessment | Reports findings/limits and independence accurately; no automatic approval from peer/CI pass. Include specialist/independent evidence where needed, do not claim independent external oversight. |
| SDS / RDS owner | Applicable development baseline, delivery, review and exception rules | Owns process approval and adoption changes; not replaced by SHIS. RDS pilots need explicit CORE + profile adoption at one revision. |
| SQG owner | Shared decision record and evidence process (currently draft) | May coordinate future approved criteria under governing rules; no SHIS authority or new pass merely from gate timing. |
| SES / responsible ethics decision authority | Ethical assessment, safeguards and research stop decision | Separate approval of the concrete study under applicable ethics rules; SES pre-draft gives no study permission. SHIS provisional safeguards and absence of independent external oversight remain explicit. |
| SASD UI Toolkit maintainer | Reusable implementation and platform capability/evidence | Owns toolkit contracts and releases; a reference implementation never constitutes approval of all products using it. |

No one can waive a binding obligation belonging to another authority through a SHIS review. H1–H5 in [T03](PRIORITY-AND-TRADEOFFS.md) is a proposed interaction trade-off order, NOT a hierarchy between standards, laws or owners. In a material conflict identify the specific rules, revisions, actual effect and responsible authorities; withhold the affected recommendation until resolved or safely and explicitly re-scoped. Preserve unaffected work. Do not equate an advisory SHIS negative result with an automatically binding release gate, but escalate a credible defect under the product's actual obligations.

## 2. Change and approval lifecycle

| Local step | Proposed action and exit evidence |
|---|---|
| GVP-01 | **Prepare/review.** Keep prior text/IDs, proposed exact wording, profile, trigger/exclusions and evidence oracle. Classify editorial (no meaning change) vs semantic (new/changed applicability, outcome, verification, exception, transition or authority). Resolve bilingual meaning differences before semantic acceptance. |
| GVP-02 | **Assess.** Compare alternatives/no change, actual host/task evidence appropriate to each outcome or claim, overlap with existing rules, negative/open results, affected products, costs and maintenance. Document candidate limits; defer unresolved scope, do not convert absence of evidence into N/A. No universal research prerequisite; empirical claims need suitable evidence. |
| GVP-03 | **Decide.** An explicit recorded human owner decision identifies immutable text/revision, version, status and IDs, language authority, exact profiles/product scope, applicability, evidence/acceptance rules, owners, exception eligibility, effective point and legacy handling. Record each accepted/deferred/rejected candidate; do not activate the whole register by merging docs. If approval basis insufficient, retain CANDIDATE or revise. |
| GVP-04 | **Adopt/activate.** A separate scoped adoption record in the affected product/process names the approved edition at an immutable revision, scope and effective point, current obligations, transition conditions and actual authority. Standard approval is not product acceptance or deployment, and integration into SDS/RDS/SQG must be separately authorized by their owners. No implicit latest-main following. |
| GVP-05 | **Maintain/reassess.** Reassess upon material UI/contract/support/version/baseline/risk change, new adverse or invalidated evidence, exception expiry or altered intended use. Keep historical evidence and previous versions; reopen affected checks and decisions. Supersede/deprecate with successor, rationale/date and transition guidance; never reuse IDs. If a serious finding appears, alert affected owners and reassess affected use; no silent withdrawal of a safeguard or automatic mass rewrite. |

**Language proposal:** maintain complete EN/DE with matching IDs, rationale and decisions; neither is authoritative today. For a future normative SHIS edition consider German as authoritative (owner's working language and SDS alignment), with English a complete controlled translation, but explicitly decide before approval. Until then a material discrepancy is OPEN, not resolved by silently choosing a translation. Do not change RDS's intended English authority or SDS's German authority; record each adopted source's own rule. Editorial corrections are separately traceable; if they change the meaning/oracle, use GVP-01–03 again. No declaration of a new edition, D-34 or 1.0 here.

### Transition for existing and new work

- **Now:** informative candidate review may help assess a new or changed task. Keep existing product baselines and already applicable obligations. Existing good interfaces need no redesign; address credible defects under existing authority, not a fictional new standard. Missing native evidence remains open; T03's PIMS disposition is unchanged.
- **Future first adoption:** prefer a narrow task/profile and verifiable outcomes on a frozen revision rather than all modalities/products. For new work after its effective point, apply exactly the adopted obligations; earlier work follows its recorded baseline unless the authorized transition explicitly includes it or existing obligations already require action.
- **Legacy changed flow:** identify affected paths/dependencies and credible risks, including unchanged paths impacted by the change; define a feasible transition milestone or review event, targeted remediation and verification. An unaffected path can retain its previous baseline where explicitly scoped; never use legacy status to hide existing obligations, a known defect or necessary access gap.
- **Emergency correction:** preserve safety and existing authorized rollback/containment, target the smallest change under the owning emergency process. Record evidence gaps and follow-up; no informal bypass because work is urgent. No product action authorized by this proposal.
- **No automatic expiry into a new edition:** at a transition/exception deadline reassess, close with evidence, obtain explicit fresh authority where eligible, restrict use or hold affected decision. Do not convert an old failure into a pass or downgrade a profile to claim success.

## 3. Alternative, gap and exception are not synonyms

Use the existing [TR evidence record](../templates/PRODUCT-TRANSFER-CHECKLIST.md). Status concerns an observation, while applicability and authority are separately recorded. This table prepares a future SHIS-owned process, not a mechanism to waive an obligation today.

| Situation | Record / decision |
|---|---|
| Known absent legitimate trigger | N/A with concrete reason; no exception. If an outcome or feature is already required, absence is not a false trigger and needs its own assessment. |
| Different design, same observable outcome | PASS only with adequate equivalent evidence at the needed layer and scope; no exception for using an alternate widget/tool. |
| Candidate recommendation not followed | Retain rationale, alternatives and actual evidence/risks; this is not a waiver of an approved rule. |
| Applicable criterion failed | FAIL, adverse evidence and disposition; propose correction or a safely restricted scope. A favorable paper test or unrelated pass cannot cancel it. |
| Evidence missing, blocked, stale or applicability unresolved | OPEN with reason, affected scope and next check; do not call it N/A or grant a blanket exemption. A known FAIL remains FAIL alongside OPEN portions. |
| Future approved obligation with a permitted departure | Exception may be proposed only under the governing rule with authority, established applicability, gap, risk and proven safeguards. Keep FAIL/OPEN visible, record approval separately; only the governing process can decide permitted use. |
| Unacceptable risk or non-waivable constraint | No exception. Stop/withhold affected use or recommendation under the appropriate authority; resolve or explicitly restrict and reassess. Never waive binding external obligations, existing independent authority, unresolved necessary accessible completion, wrong-target/unauthorized effects, integrity or false success through convenience. |

A future exception record can be a short entry or link in the existing product issue/PR/release: exception ID, named source/revision/requirement and authority permitting it; exact task, profile, host, product revision/artifact and intended use; deviations/evidence status; reason and rejected alternatives; risk and affected people, H1/H2 constraints; compensating safeguards with evidence, residual risk; owner, authorized approver and date/status; expiry or review event; closure criteria and follow-up. Pending, expired, unknown-scope, inadequately evidenced or unauthorized exception is not valid. Renewal requires fresh risk/revision assessment, not automatic rollover. Close with date, reason, evidence and successor if any. Repeated departures are a reason to revisit the criterion, not normalize failure. Sensitive evidence stays access-controlled; public summary preserves status/limits without personal data.

## 4. One handoff, different responsibilities

SHIS defines observable human outcomes and evidence; SDS/RDS own applicable development/delivery rules; SQG proposes the shared decision record. The current [SQG draft PR #1](https://github.com/Robin-Goerlach/SASD-Quality-Gates/pull/1) is not adopted. See the [pinned boundary review](../decisions/SHIS-T04-REVIEW-2026-12-27.md). Explicitly label **SHIS depth A/B/C** (risk/uncertainty) vs **SQG gate A/B/C** (time/decision subject). They are independent axes: a depth C scenario needs attention before implementation, merge and release as applicable; a depth A scenario may still have all those gates. No mapping to SDS quality levels or RDS R0/R1, no new gate scale.

| Existing phase / proposed SQG timing | SHIS contribution to one existing record | Owner decision remains separate |
|---|---|---|
| Before implementation / SQG gate A | Task, relevant profiles, obligations + candidate authority, selected TR-01–06 subchecks, expected effects, risks and depth, plan for actual access/effect evidence | Agreed scope and authority to start; not authorization to install, publish or run on live data. |
| Before merge / SQG gate B | TR-07–12 relevant actual change/regressions, verified integration state, route/access/negative evidence, unresolved findings, source/effect limits | Authorized merge under existing requirements; document-only integration can retain negative product findings without approving the product. |
| Before release / SQG gate C | TR-13–15 relevant actual artifact/deployment and supported platform/assistive/recovery evidence, outstanding risks and limitations; link empirical evidence only if claimed | Existing product release decision, exact artifact and scope; separate from merge, informative SHIS release and G10 gates. |

These phase ranges are entry points, not exclusive partitions; a criterion can be planned at A, verified at B and reassessed at C. Refer to the same evidence, don't copy test results or force a separate SHIS gate. Match criterion, exact revision or demonstrated equivalence, scope/environment, method, result and limits before reuse. Rebuilt artifact or modified configuration/platform/subject may invalidate affected evidence. If B/C genuinely absent (local one-off), record why; do not skip RDS delivery checks or operational authority. SQG criterion PASS/FAIL/OPEN/N/A (split PARTIAL) is not gate PROCEED/HOLD/STOP and not the SHIS recommendation (retain/correct/investigate/defer/reject). A gate decision requires authorized human approval and governing criteria. An exception under SDS does not waive an RDS obligation or vice versa; no SHIS/SQG approval inferred from one another.

### Compact review example shape (reuse existing records; no new required form)

- Task/subject, product/SHIS revision and governing source(s)/authority; profile(s), support paths, material exclusions and depth per action.
- Selected SHIS-R/TR subcheck, applicability, authority (candidate vs applicable approved obligation), expected observation, method/actual result per layer, evidence reference and limits. Link existing product/CI evidence; no mandatory full matrix.
- Known FAIL or OPEN, consequence, proposed handling, owner/next check; valid exception or approved scope restriction reference if any.
- Recommendation (not approval), human decision/authority/date and scope if recorded by owning process, recheck triggers. If using the SQG candidate later, distinguish gate timing and decision subject; do not invent PROCEED.

## 5. Pending owner choices and adoption sequence

No assignment or approval is made here. After the documentation PR review: decide which profile/wording should be trialled (desktop/web first; CLI/TUI next only with bounded scope and no product modifications implied), owner/maintenance and evidence/exception policy. A small non-PIMS review could first evaluate a document-only/low-risk human-facing change; actual local CLI or native/web validation requires separately authorized task and evidence. Do not confuse an informative pilot with normative adoption. Evaluate the practical burden, duplicated or reused evidence, missed routes and negative findings; no forced completion of the 74 research tasks. PIMS remediation/actual Windows/NVDA and G10-04 are separate pending decisions. Only after evidence and explicit approval of exact SHIS scope, version and transition, coordinate an authorized proposal with SDS/RDS and the SQG owner. SES stays a separate ethics track. No cross-repository changes, tool/CI policy, new RM or scheduled automation are needed in T04.
