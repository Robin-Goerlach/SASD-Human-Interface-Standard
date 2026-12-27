# Proposed priority order and conflict resolution

[Deutsch](PRIORITY-AND-TRADEOFFS.de.md) · [Foundation](../PHILOSOPHY.md) · [T02 review](SHIS-T02-REVIEW.md) · [Transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md)

**Status:** Informative working recommendation, 2026-12-27, SHIS-T03 preparation. Not a new requirement register, severity scheme, release gate or approval. The thirteen Foundation principles are unchanged; the fourteen SHIS-R candidates and proposed I/R/V/G classification retain their status.

## Constraints before optimization

Applicable approved requirements, legitimate task scope, authorization, privacy, safety, accessibility and research ethics constrain every alternative. An unresolved conflict with a binding obligation goes to the competent owner; SHIS cannot waive it. Neither security nor accessibility may be traded away for the other. Seek a jointly safe, accessible path; if absent, do not recommend the affected action and escalate, keeping genuinely independent safe work available. This is not a blanket application lock or a mandate for additional authentication or confirmation. Existing product/Development Standard requirements and review processes prevail; no legal compliance claim.

## Five levels of priority

Use this order when alternatives conflict, not as sequential development stages or a score. A lower level remains relevant if it is necessary to satisfy a higher one. Within a level, examine actual consequences, alternatives and uncertainty rather than invent a fixed ranking of rights or harms.

| Level | Goal and practical decision | Foundation trace | Candidate trace (not approval) |
|---|---|---|---|
| H1 | Correct, authorized, safe and accessible completion of the legitimate task. Effective target, scope, revision and consequences must be right; no silent unwanted effect. Minimize data exposure. | SDP-P01, SDP-P02, SDP-P03, SDP-P07, SDP-P10, SDP-P12 | SHIS-R-002, SHIS-R-003, SHIS-R-005, SHIS-R-006, SHIS-R-007, SHIS-R-008, SHIS-R-011 |
| H2 | Truthful orientation, correction, recoverability and meaningful human control. Distinguish unknown, rejected, partial and confirmed outcomes; keep safe alternatives and a usable return route. Truthful consequential status is already a H1 constraint. | SDP-P03, SDP-P05, SDP-P07, SDP-P08, SDP-P10, SDP-P12 | SHIS-R-002, SHIS-R-004, SHIS-R-005, SHIS-R-006, SHIS-R-008, SHIS-R-009, SHIS-R-010, SHIS-R-011 |
| H3 | Familiar, accessible, efficient workflow; reduce avoidable overall burden without hiding necessary information or preventing legitimate work. Consider discovery, correction, resumption and learning, not just clicks. | SDP-P01, SDP-P02, SDP-P04, SDP-P05, SDP-P06, SDP-P08, SDP-P09, SDP-P13 | SHIS-R-001, SHIS-R-004, SHIS-R-011, SHIS-R-012 |
| H4 | Optional presentation and personalization, only where useful. Keep stable defaults, accessible alternatives and reset; respect system/user accessibility settings, permissions and work state. | SDP-P02, SDP-P04, SDP-P05, SDP-P09, SDP-P10, SDP-P13 | SHIS-R-001, SHIS-R-011, SHIS-R-012 |
| H5 | Exploratory hypotheses and experimental improvements; do not make unsupported promises or deploy instrumentation automatically. Prefer unchanged good design when evidence does not justify change. | SDP-P04, SDP-P06, SDP-P11, SDP-P13 | SHIS-R-001, SHIS-R-013, SHIS-R-014 |

**Cross-cutting evidence and governance:** SDP-P11 and SHIS-R-013 constrain what may be claimed at every level; SDP-P10/P11/P12 and SHIS-R-014 constrain research at every level. Their H5 trace is not a lower priority for integrity or ethics. SHIS-R-013/014 do not mandate a study, a sensor or telemetry. No individual performance scoring or covert observation; the [ethics process](../ethics/RESEARCH-ETHICS.md) is separate, and independent external oversight remains absent.

## Resolve a concrete conflict

1. State the task, actor, authority, actual decision point, required outcome, supported route and unchanged baseline. Distinguish intended capability from redundant controls; removing legitimate capability needs a separate product scope decision.
2. Identify existing obligations and risks, including access, consent and effects on uninvolved objects or people. Define falsifiable success and adverse outcomes. Identify the conflicting levels and why both objectives matter.
3. Consider doing nothing, a minimal correction, a different accessible path and, only if justified, broader redesign. Choose the least restrictive sufficient safeguard. Do not equate human control with unlimited authority, control count or mandatory modal confirmation.
4. Test valid outcomes as well as invalid ones. Verify actual target/effect and accessible recovery in the affected domain and platform; missing evidence remains open. Use the [transfer record](../templates/PRODUCT-TRANSFER-CHECKLIST.md). Comparisons of overall effort and empirical claims require suitable evidence; a correctness fix need not wait for a participant study.
5. Record residual conflict, chosen alternative and why, scope and method limits, reviewer recommendation and separate owner disposition. Reopen when evidence or risk changes; do not generalize a passing case.

## Critical counterexamples (paper decisions, not runtime/user evidence)

| Conflict | Preferred bounded decision and falsifier |
|---|---|
| Fewer steps vs wrong target (TC-01/02) | Stable effective scope at commitment, not an obligatory extra modal. Reject if a valid path is disabled or another item is affected; compare equally capable alternatives. |
| Human control vs uncertain write (TC-03/07) | Explain uncertainty, isolate conflicting actions, check authoritative state. After independent evidence that the earlier action terminated, a fresh valid goal and deliberate new intent may be possible even if historical outcome remains unknown; do not silently label the old action resolved. Same-intent replay only with independently verified service support. No general journal or permanent lock mandate. |
| Calm interface vs serious error (TC-04) | Communicate accurate relevant condition, correction and return; do not equate dismissal with resolution, flood routine warnings, or hide a material risk. |
| Adaptive layout vs access (TC-05) | Preserve recognizable action path and platform accessibility; prefer optional explicit preference and reset without unrelated loss. A preferred styling must not prevent a required keyboard/reader path. |
| Study vs correction (TC-06) | Fix reproduced correctness issue on synthetic data without study; no empirical burden claim from regression tests. No participant instrumentation without separate approval and ethical safeguards. |
| Restore vs speed (TC-03/07) | Verify scope, authority, store generation, recovery and effects on intervening data before promising restore/undo. Not every effect can be reversed. |
| Publication vs product safety (TC-08) | Record negative evidence honestly and its disposition; informative publication can be considered separately by owner under existing gates. Do not recommend failed affected product paths, or presume G10-04 closed. |

Next: apply this decision model proportionately in the checklist, then resolve the PIMS dispositions separately if authorized.

**Consolidation addendum (2026-12-27):** H1–H5 are local hierarchy labels to distinguish them from earlier PIMS incident priorities. The [bounded T03 PIMS disposition](../decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.md) applies these proposed rules to the known evidence; no normative adoption or product authorization.
