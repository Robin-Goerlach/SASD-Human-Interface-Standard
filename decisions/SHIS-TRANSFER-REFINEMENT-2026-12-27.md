# SHIS-T03 preparation — critical refinement of priorities and product transfer

[Deutsch](SHIS-TRANSFER-REFINEMENT-2026-12-27.de.md) · [Prior critical review](PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.md) · [T02](../standard/SHIS-T02-REVIEW.md)

**Scope:** Owner requested the revised priority order and checklist, not PIMS remediation. Baseline: SHIS main at [38f553ca17bdbafca78e2667b989be4877be5242](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/tree/38f553ca17bdbafca78e2667b989be4877be5242), including PR #20, #21, #22 and the T02 merge review. This is a D-33 follow-up recommendation; no D-34, RM-19, normative approval or new product obligation. The Foundation, 74 original tasks, requirement register, T02 evidence, RM-10 gates and historical PIMS findings are not rewritten.

## Individual reconciliation of the 14 prior concerns

| Concern | Revised treatment and remaining limit |
|---|---|
| CR-01 | TR-01/08/14 require comparable legitimate outcomes, adverse and positive controls and alternatives including no change. Confirmation bias remains possible; seek disconfirming cases, not just delayed read tests. |
| CR-02 | Priority constraints and TR-03/12/15 retain product/DS authority; SHIS concerns observable outcomes. No duplication of approval or general DB contract. |
| CR-03 | Forty-five individually selectable observations under the same 15 TR IDs; stage, status, method and decision separated. Historical TR findings unchanged; no maturity arithmetic. |
| CR-04 | TR-08/12 require actual completion, positive controls and independent effect verification; route coverage including menu, double-click, keyboard, reset/close/error and A→B→A when relevant. Actual product/native rerun remains open. |
| CR-05 | TR-13/15 preserve G10-04; negative evidence with disposition may inform a scoped publication decision but is not a product pass. No gate changed. |
| CR-06 | T03 preparatory documentation only; design, technical/product/empirical evidence and approval distinct. No original task closes. |
| CR-07 | A/B/C by task, effect and uncertainty; C selectively for restore, consequential unknown, disclosure etc., not all persistence. Research separate. Real review effort still unknown. |
| CR-08 | H1/H3 and TR-01/14 protect legitimate outcomes, not redundant controls; include discovery/resumption/learning and same-capability comparison. Product scope changes separately approved. |
| CR-09 | H1/H2/H3 favor sufficient orientation at decision point within domain/permission constraints; individual habits do not supersede common valid meaning. No permanent display of every fact. |
| CR-10 | H1/H2 and TR-04/10/11 guard truth, limited friction, scoped recovery and safe independent work. New intent is distinct from verified same-intent replay; no blanket lock, journal or confirmation dialog. |
| CR-11 | H3/H4 and TR-05/07/13 keep accessible, recognizable defaults and explicit reset, no authority change. No sensor, expert classification or instrumentation mandate. |
| CR-12 | H5 plus cross-cutting claim discipline and ethics; TR-06/14 distinguish technical correction, comparative evidence and participant study. Lack of independent oversight remains explicit. |
| CR-13 | TR-15.b treats multiple credible consumers as screening only; prove contract, portability and net maintenance benefit before shared implementation. |
| CR-14 | TR-12.a includes restore/store-generation risk and independent effect checks. This is still a hypothesis, not a confirmed PIMS corruption or architecture decision. |

## Preserve and interpret actual PIMS evidence

The [earlier product-transfer record](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.md) and its cited PIMS PRs remain historical. No PIMS file, branch, issue, release, code or test changed in this revision. No fresh native or service execution.

- PT-01 is scoped positive SQLite/domain evidence, not global safety. PT-02 characterized identical InfrastructureFailure before/after real commit with injected failure: test passed, but the distinction/recovery criterion is adverse/incomplete. Not a real-world outage, duplicate mutation or proof of permanent ambiguity.
- PT-03 and PT-04 reproduce bounded wrong-context/control state under controlled delays in actual WinForms controls (P/T). They do not prove an actual wrong-record mutation under ordinary SQLite timing. 129/131 is a test summary, not a safety measure. A nonexecuted delayed callback cannot prove a positive stale-result test.
- Earlier PASS for TR-01/TR-05 demonstrates mainly documentary scope/metadata; comparable workflow and actual access remain open. TR-06 protocol assessment does not establish product or ethics approval. TR-07/TR-12 mix technical negative and missing evidence; retain both. Split TR-10.a retry safety from optional replay/compensation; separate TR-11.a/c progress/status from feature-specific job interruption/versioned notice mechanism. TR-15 reviewer recommendation withheld, owner decision OPEN, not automatically a failed owner decision. No new statuses assigned retrospectively to product subchecks.
- F-03 recovery: do not prescribe durable receipts for every write. Independently check termination and current authoritative goal state; distinguish historical outcome, current data and deliberately new intent. If no safe independent check, affected conflicting action remains unresolved; verify actual service contract before replay. F-04 menu/double-click/export paths and F-05 validation/focus need relevant actual evidence. Restore lifetime risk requires targeted verification before any architecture conclusion.

## Adversarial paper dry runs

The priority document covers TC-01–08. Additional checks of the revised procedure, not experiments:

| Case | Expected classification / counterexample |
|---|---|
| DR-A | Read-only CLI with no batch/jobs/replay: A, graphical/absent features justified N/A; textual errors, scope, terminal path and actual result still apply. Requiring a GUI would contradict H1/H3. |
| DR-B | Local editor with routine bounded save: B; context failure remains FAIL even when all other assertions pass. C for restore or high consequence uncertainty, not every data field. |
| DR-C | Noninterruptible long job: progress and honest inability to stop apply; interruption-specific .b N/A; never fake progress or cancellation. |
| DR-D | Restore with similar ID/revision after store replacement: C; assert valid new path plus no stale old target/effect. Missing real restore test OPEN; no claim of defect from source alone. |
| DR-E | A host unavailable for real reader: applicable check OPEN/BLOCKED even if source metadata passes. Do not waive access or disable valid workflow to pass. |
| DR-F | Optional adaptation proposed, no participant evidence: technical safeguards independently testable; claim of lower burden OPEN, research only after separate authorization. |
| DR-G | One known failure plus missing tests: report each; recommend against affected unsafe path, safe unrelated activity may continue. Informative SHIS publication reviewed separately, no automatic G10-04/release closure. |

These cases expose the distinction between criterion, evidence, recommendation and approval. The review procedure itself has not yet been measured for usability or effort, and no independent review is claimed.

## Verification and next action

Structural/regression verification is documented below. Next owner decision: review this proposal and T02 open wording/profile decisions. Then, only upon separate authorization, plan small PIMS corrections and reproduce the affected actual product paths; independent actual effects, keyboard/assistive walkthrough and relevant restore checks remain necessary. Do not begin a new RM to bypass those decisions. No release or study approval.

### Local verification

- Exact baseline: 155/155 Git blob SHAs checked against GitHub; no missing or extra files.
- 26/26 JavaScript check scripts passed syntax checks (node --check). 137/137 named non-browser checks passed (131 existing, six new TRF-01–06), including language counterparts, relative link destinations, 13 principles, 74 open tasks, 14 candidates, 15 TR IDs/45 subchecks and bidirectional candidate traces.
- Reproduce: `node --test examples/*/check-*-model.cjs examples/rm-18/check-repository.cjs examples/shis-transition/check-*.cjs`. No browser, PIMS, Windows/reader or participant rerun; no hosted CI claimed. Structure tests do not establish semantic translation quality or normative compliance; bilingual subject-matter reconciliation was documentary.

**Consolidation addendum (2026-12-27):** The [complementary PIMS disposition](SHIS-T03-PIMS-DISPOSITION-2026-12-27.md) refines the product stages and closure observations; PR #23 and #24 are reconciled as one reviewable documentary candidate without PIMS changes. Historic review and results are not rewritten.
