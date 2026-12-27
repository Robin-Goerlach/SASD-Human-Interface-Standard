# Product transfer checklist — revised RM-18 candidate

[Deutsch](PRODUCT-TRANSFER-CHECKLIST.de.md) · [Priority order](../standard/PRIORITY-AND-TRADEOFFS.md) · [RM-18 integration review](../decisions/RM-18-READINESS.md) · [Revision rationale](../decisions/SHIS-TRANSFER-REFINEMENT-2026-12-27.md)

**Status:** Informative revision, 2026-12-27, SHIS-T03 preparation. The [previous edition](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/38f553ca17bdbafca78e2667b989be4877be5242/templates/PRODUCT-TRANSFER-CHECKLIST.md) and its results are preserved. TR-01–15 retain their trace; local observation IDs .a/.b/.c are not new SHIS requirements. SHIS-R references are candidate traces, not normative mappings. No second mandatory gate or authorization to change products. Use alongside the existing [short review](SCREEN-DESIGN-REVIEW.md) and [RM-11](../guidelines/REVIEW-EVIDENCE-PRACTICE.md).

## Select by task and risk

- **A — lightweight:** low consequence, easily reversible, largely familiar workflow (e.g. read-only CLI output); short review in existing ticket/PR.
- **B — workflow:** new/changed editor, navigation, state or ordinary bounded write; exercise representative success/failure/access paths and relevant product/platform.
- **C — higher consequence/uncertainty:** e.g. data loss, irreversible or third-party effect, authorization/disclosure boundary, uncertain consequential operation, restore or high-risk automation. Deepen affected scenarios selectively, involve service/domain owners and suitable evidence. People research requires separate ethics approval regardless of A/B/C; empirical claims need suitable evidence.

Justify depth per task/action, not by product size or persistence/sensitive data alone. No 45 mandatory checks. Reuse existing still-valid evidence of matching revision and scope. Reopen affected checks on new evidence, changed contract or adverse results. No duplicate reports, widgets or architecture solely for the checklist.

## One shared review record (in the existing product PR)

- Product/revision, SHIS revision, host/version, task, actor/permission, data/scope, baseline/alternatives, existing obligations:
- A/B/C per affected scenario, rationale; conflicting levels/resolution; owner, implementer, reviewer:
- Per applicable subcheck (split further by route if needed, e.g. TR-08.b/Menu): expected observable effect and falsifier, actual finding, method/command/steps and evidence reference, limits.
- Reviewer recommendation (retain, correct, investigate, defer, reject), residual risk, stop/recovery, retest; separate responsible owner decision, date and closure evidence:

| Subcheck / scenario | Applicability / reason | Design specified | Technical verification | Actual product verification | Comparative / empirical validation (as claimed) | Method / evidence / limits |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |

**Status per subcheck and relevant review layer:** PASS = expected criterion actually evidenced at this layer; FAIL = observed deviation (with disposition); OPEN = missing evidence, with BLOCKED (environment/dependency) or NOT RUN (not executed) as applicable; N/A = justified inapplicability, traceable to reviewer. PARTIAL only summarizes named component statuses, never substitutes for FAIL/OPEN. Design PASS ≠ product PASS ≠ empirical benefit ≠ approval. No averaging. A passing characterization test may demonstrate a domain FAIL.

**Evidence:** D = documentary/source inspection, T = synthetic technical, L = scoped literature, P = actual product, U = empirical user evidence; combinations permitted (e.g. P/T real product control with artificial dependency). N flags negative/inconclusive result, not an evidence class or rank. Do not infer P/U or reader PASS from T/DOM. For timing-dependent tests require explicit completion/expected settling and positive control; timeout where completion was required is a deviation, unavailable execution environment BLOCKED. Do not pass by disabling valid work.


## Before implementation — task and contract

### TR-01

Trace: SDP-P01/P02/P04/P06; RM-02/RM-06; SHIS-R-001, SHIS-R-013.

- **TR-01.a:** Legitimate task and required outcomes; unchanged baseline and concrete alternatives, including no change.
- **TR-01.b:** Compare equivalent task/data/capability and total burden; justify scope change separately.
- **TR-01.c:** Select depth, risks and least restrictive change.

### TR-02

Trace: SDP-P03/P05; SDP-PAT-01; RM-03/RM-12/RM-14; SHIS-R-002.

- **TR-02.a:** Effective target, state, scope and next safe action at decision point, including similar names and filters.
- **TR-02.b:** Meaningful scope/count and return path; no misleading row index or unnecessary disclosure.
- **TR-02.c:** Make these perceivable through applicable access routes.

### TR-03

Trace: SDP-P07/P08/P10; SDP-PAT-04; RM-05/RM-12/RM-13; SHIS-R-003, SHIS-R-005.

- **TR-03.a:** Define stable target/intent binding, draft/base revision and read generation as applicable; stale/error and navigation behavior.
- **TR-03.b:** Identify authoritative service boundary for permissions, revisions and effects rather than UI authorization.
- **TR-03.c:** Decide interruption/resumption and independent safe work; preserve required outcomes.

### TR-04

Trace: SDP-P10/P12; SDP-PAT-03; RM-13–RM-17; SHIS-R-006, SHIS-R-008.

- **TR-04.a:** Define authoritative success, rejection, conflict, partial and unknown outcome; state and historical receipt are distinct.
- **TR-04.b:** Define safe recovery, including scoped restriction, status, termination evidence and explicit new intent vs same-intent replay; no blanket journal requirement.
- **TR-04.c:** If reversal offered, define current eligibility and consequences of new compensating effect.

### TR-05

Trace: SDP-P09/P10/P13; SDP-PAT-02/05; RM-07/RM-08; SHIS-R-011, SHIS-R-012.

- **TR-05.a:** Specify stable usable defaults, accessible required paths and platform/user settings.
- **TR-05.b:** If optional adaptation/presentation exists, justify it and define reset/fallback without unrelated state loss.
- **TR-05.c:** Expert mode/density/preference does not change authorized capability.

### TR-06

Trace: SDP-P11/P12; [ethics](../ethics/RESEARCH-ETHICS.md); SHIS-R-013, SHIS-R-014.

- **TR-06.a:** Identify whether evidence is needed for correctness or a comparative claim; prefer minimal synthetic data.
- **TR-06.b:** If people research proposed, establish necessity, separate authorization, consent, data flow, retention and stop; no covert tracking/scoring; independent oversight absent.
- **TR-06.c:** Record scope and limits; no participant run before approval.

## Before merge — implementation and failures

### TR-07

Trace: SDP-PAT-02/03/04; RM-02/RM-04/RM-05/RM-07; SHIS-R-004, SHIS-R-005, SHIS-R-011.

- **TR-07.a:** Exercise valid accessible paths (keyboard/focus, labels/status not color alone, relevant standard/alternate commands); action still works.
- **TR-07.b:** Reject invalid input and correct via supported route, including hidden/collapsed errors; retain valid work.
- **TR-07.c:** Exercise interruption/resumption, competing revision and relevant scale/reflow/system colors; no silent overwrite.

### TR-08

Trace: SDP-PAT-01/04; RM-12/RM-13; INT-01–04; SHIS-R-003, SHIS-R-006.

- **TR-08.a:** With similar targets, reorder successful and error reads; A→B→A, filter, reset/close and current error recovery as relevant. Wait for evidenced completion, not just empty control after sleep.
- **TR-08.b:** Switch target before commitment and during pending operation; verify all relevant routes, exact ID/revision/effect and unaffected neighbors, valid action still succeeds.
- **TR-08.c:** Exercise lost-before/lost-after reply and reload as relevant; verify truthful state, scoped restriction and safe independent work.

### TR-09

Trace: RM-14/RM-15; INT-05; SHIS-R-007.

- **TR-09.a:** If batch offered, verify disclosed selected IDs/revisions across relevant pages and unchanged unselected objects.
- **TR-09.b:** Change filter/scope/revision/preview; valid commitment only to confirmed scope, no mandated widget.
- **TR-09.c:** Exercise mixed results where possible; distinguish confirmed/rejected/conflict/not-run/unknown, no blind retry or reversal.

### TR-10

Trace: RM-13/RM-15; INT-06/07/09; SHIS-R-006, SHIS-R-008.

- **TR-10.a:** For uncertain consequential effect, prevent blind fresh-intent retry; test scoped recovery and new deliberate intent only on independent termination and valid current state, without rewriting historical uncertainty.
- **TR-10.b:** If same-intent replay offered, verify actual service contract independently, including duplicate effects and restart boundaries.
- **TR-10.c:** If compensation offered, exercise matching confirmed original effect, current eligibility/revision, competing edit and new effect/receipt; no fabricated undo.

### TR-11

Trace: RM-16/RM-17; INT-07–10; SHIS-R-009, SHIS-R-010.

- **TR-11.a:** For meaningful long-running work, verify accurate known/unknown progress and actual interruption limitations, even if not cancellable.
- **TR-11.b:** If job interruption/resume offered, test declared manifest/scope, boundaries, distinct outcomes, reconciliation and safe resume; canceled is not undone.
- **TR-11.c:** For relevant status/notices, verify actual condition/scope, accessible correction/return; if version/ack/dedup/clear offered, exercise stale/current behavior; dismissal never settles domain operation.

### TR-12

Trace: RM-05/RM-12–RM-17; evidence P needed; SHIS-R-005, SHIS-R-006.

- **TR-12.a:** Exercise actual product/service boundaries relevant to the risk: denied permission, concurrent revision, transport loss, restart, duplicate submission, restore/store generation, atomic or declared partial effect.
- **TR-12.b:** Independently verify authoritative effect and unaffected objects; receipt/journal/audit/retention only as needed by actual contract, not universal architecture.
- **TR-12.c:** Separate fixture/source evidence from actual product evidence; protect data, record test completion, positive controls and limits.

## Before release — actual platform and ownership

### TR-13

Trace: RM-04/RM-05/RM-07; G10-04; SHIS-R-011.

- **TR-13.a:** On actual supported host, rehearse necessary keyboard/input and accessible output/assistive paths; include real reader when relevant, record versions, steps, focus/speech/status.
- **TR-13.b:** Where relevant verify native window/scale/dialog/shortcuts or web reflow/semantics; a DOM snapshot alone is insufficient.
- **TR-13.c:** For CLI/TUI verify relevant terminal/input/output, status/exit codes, correction and actual assistive path; no GUI mandate.

### TR-14

Trace: H-C01–H-C09; RM-06/RM-08; G10-03/05; SHIS-R-001, SHIS-R-013.

- **TR-14.a:** Compare total avoidable burden over equally capable workflows, including discovery, correction, return, learning and resumption; do not infer benefit from clicks/components alone.
- **TR-14.b:** Record adverse outcomes, setup/maintenance burden and limits; no empirical claim from technical evidence.
- **TR-14.c:** If a user claim requires participant evidence, use separately authorized appropriate method or keep claim open.

### TR-15

Trace: RM-09/RM-10/RM-11/RM-18; G10-06/07; SHIS-R-013.

- **TR-15.a:** Record actual verification, gaps, exceptions and residual risks; do not recommend affected unsafe/inaccessible/false-success path.
- **TR-15.b:** Reproducible regression, responsible maintainer and proportionate reuse: more than one credible consumer is a screening condition, not proof of shared contract/net benefit.
- **TR-15.c:** Separate reviewer recommendation and owner decision; apply existing product gates, SHIS G10-01–07 separately; no aggregate score or waiving obligations.


## Short paper dry run (not product evidence)

Bounded local editor (B); restore with potential loss of intervening work separately C. TR-08.a/b apply to delayed replies, OPEN until actual test; TR-10.a applies to uncertain effect even without replay (TR-10.b justified N/A) or compensation (TR-10.c N/A). No batch means TR-09 N/A; no interruption feature makes only TR-11.b N/A, not automatically status/error .a/.c. TR-13.a is OPEN/BLOCKED if needed real reader test lacks host. TR-06.b N/A without people research; evidence boundaries .a/.c remain. No blanket journal/confirmation-dialog mandate. A small read-only CLI (A) uses only relevant subchecks, e.g. task, scope, text/error output, actual terminal route and bounded disposition. A new positive user claim remains open without appropriate evidence; no study required merely to correct an engineering defect.

**Closeout:** Consequential defects, false success or inaccessible necessary action preclude a positive recommendation for affected scope; insufficient evidence remains open, not automatically a product defect. Exceptions only through responsible product authority within existing obligations. Do not unnecessarily lock independent safe work. Negative evidence can support honest informative SHIS publication with documented disposition; G10-04 and other unresolved gates remain unchanged, product and SHIS decisions separate.

Next: [product transfer](../guidelines/PRODUCT-TRANSFER.md). Do not relabel historic findings, including the [critical second review](../decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.md); append new records with revision.

**SHIS-T03 PIMS application (2026-12-27):** [Bounded disposition and transfer review](../decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.md). No product authorization or normative adoption.

**SHIS-T04 selection aid (2026-12-27):** [Profiles](../standard/PROFILES.md) refine selection of scenarios and actual access paths; [governance](../standard/GOVERNANCE.md) addresses responsibility and later handoff. SHIS review depth A/B/C is independent of proposed SQG gate timing A/B/C; no new mandatory check, normative adoption or product authorization. Existing TR-01–15 and their 45 subchecks unchanged.
