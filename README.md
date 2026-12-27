# SASD Human Interface Standard (SHIS)

[Deutsch](README.de.md)

**Version 0.1 — Philosophical Foundation** · 2026-12-16 · Working draft  
**Repository initialization and bilingual edition:** 2026-12-18

**SHIS transition (2026-12-26):** formerly SASD Screen Design Philosophy (SDP). Foundation 0.1 remains the unchanged philosophical core. The [standard framework](STANDARD.md), [candidate requirements](standard/REQUIREMENTS.md) and [transition decision](decisions/SHIS-TRANSITION-2026-12-26.md) describe the new project identity and the path to verifiable normative requirements. No binding adoption or 1.0 release.

> **We aim to make complexity manageable, not to reduce capability.**

Visual human–computer interfaces (desktop and web) are the established research and design focus. SHIS broadens the intended scope to human–computer interaction including CLI, TUI, touch, speech and AI interaction; CLI/TUI are bounded transfer candidates; touch, speech and AI remain exploratory; profiles are neither approved nor actually validated. We aim to make capable software quickly learnable, safely manageable and sustainably productive for different people and working conditions, without slowing experienced users down. Software ergonomics and usability are central, not corporate identity, visual trends or merely reducing clicks and mouse travel.

SHIS is an independent, evolving standards project. Its philosophical foundation remains informative; the name creates no binding requirement. Only explicitly approved, versioned requirements with scope, evidence and transition rules become normative. It encourages targeted improvements during product development and deliberately avoids mandatory redesigns or unnecessary research infrastructure. Scientific literature, established standards, practical observations and small reproducible experiments complement one another.

A research-driven philosophy for designing powerful, usable and ergonomically sound software interfaces, with an emphasis on human–computer interaction, accessibility, adaptive interfaces and continuous empirical evaluation.

## Start here for everyday development

1. Read the [Philosophical Foundation 0.1](PHILOSOPHY.md): guiding principle, 13 principles, scope and working method.
2. Consult the [initial design guidelines](guidelines/SCREEN-DESIGN.md) for the current task.
3. Try the [Screen Design Review](templates/SCREEN-DESIGN-REVIEW.md) during a suitable development cycle.
4. Track observations, problems and open items in the [TODO and research backlog](TODO.md).

No blanket redesign obligation or binding new standard. Identified weaknesses can be improved directly; further changes fit suitable product cycles. Specific requirements belong to product projects. PIMS is an example, not a change order.

**Current status (2026-12-26):** The [RM-10 maturity assessment](decisions/RM-10-READINESS.md) was integrated into main through PR #11. The [follow-up](research/RM-10-FOLLOWUP-2026-12-26.md) records 9/9 successful browser scripts after a test correction, bounded PIMS source review and remaining practical/release gates. Foundation 0.1 and the informative status remain unchanged. No 1.0 release.

**Milestone candidate:** [RM-11 — practical design review and evidence handover](guidelines/REVIEW-EVIDENCE-PRACTICE.md). Documented; owner review and native rehearsal pending.

**Milestone candidate:** [RM-12 — context integrity during asynchronous work](guidelines/CONTEXT-INTEGRITY.md). Technical and documentary work completed; twelve model tests and six new browser walkthroughs passed. Owner review and native rehearsal pending.

**Milestone candidate:** [RM-13 — unconfirmed operation outcome](guidelines/UNCERTAIN-OPERATION.md). Technical and documentary work completed; fifteen model tests and six new browser walkthroughs passed. Durable service/native rehearsal and owner review pending.

**Milestone candidate:** [RM-14 — Explicit selection scope and safe batch actions](guidelines/BATCH-SCOPE.md). Technical and documentary work completed; 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed. Owner and product/service/assistive review pending.

**Milestone candidate:** [RM-15 — Safe reversal of confirmed actions](guidelines/ACTION-REVERSAL.md). Technical and documentary work completed; 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed. Owner and product/service/assistive review pending.

**Milestone candidate:** [RM-16 — Controlled interruption and resumption of long-running jobs](guidelines/JOB-CONTROL.md). Technical and documentary work completed; 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. Owner and product/service/assistive review pending.

**New milestone candidate:** [RM-17 — Context-sensitive notification, warning and error management](guidelines/NOTICE-MANAGEMENT.md). Technical and documentary work completed; 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed. Owner and product/service/assistive review pending.

**Second-phase closeout candidate:** [RM-18 — consolidation, integrated quality assurance and product transfer](decisions/RM-18-READINESS.md) with [15-check template](templates/PRODUCT-TRANSFER-CHECKLIST.md) for implementation, merge and release. 23/23 scripts passed; RM-12 uncertainty gap corrected. Technically/documentarily reviewed and integrated into main through PR #19. [Merge and branch audit](decisions/RM-18-MERGE-REVIEW.md); actual product/assistive evidence, maintenance ownership and release pending.

**Integration update (2026-12-26):** [PR #21](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/21) and then [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20) merged with full ancestry. The [bilingual merge review and naming assessment](decisions/SHIS-MERGE-REVIEW-2026-12-26.md) confirms preservation and integrates the bounded [PIMS transfer evidence](research/PIMS-PRODUCT-TRANSFER-2026-12-26.md) and [critical second review](decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.md). The dated milestone statements above remain historical. Product remediation, manual/assistive evidence, G10-04, normative adoption and release remain open.

**SHIS-T02 review candidate (2026-12-26):** The [critical review of all 14 requirement candidates](standard/SHIS-T02-REVIEW.md) documents proposed wording, separate subchecks, applicability, conflicts, proportionality and neighboring standards. All 14 remain CANDIDATE; owner decision, validation and adoption open. No new product obligation.

**SHIS-T02 integration (2026-12-27):** [PR #22](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/22) is merged. The [merge review and goal-alignment record](decisions/SHIS-T02-MERGE-REVIEW-2026-12-27.md) confirms that the project remains on course: practical, critical, bilingual and research-driven, with complexity made manageable without reducing legitimate capability. No candidate is approved and no product or release decision follows automatically.

**SHIS-T03 documentary candidate (2026-12-27):** The [general priority and trade-off proposal](standard/PRIORITY-AND-TRADEOFFS.md) and [critical refinement](decisions/SHIS-TRANSFER-REFINEMENT-2026-12-27.md) are reconciled with the [bounded PIMS disposition and transfer review](decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.md). Separate reproduced defects from source-only risks and characterized ambiguity; propose staged closure observations. The [revised transfer checklist](templates/PRODUCT-TRANSFER-CHECKLIST.md) splits compound evidence without adding a mandatory gate. PIMS remains unchanged; product authorization, actual corrected/native evidence and G10-04 remain open.

**SHIS-T03 integration (2026-12-27):** [PR #24](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/24) was merged with full ancestry; [PR #23](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/23) was automatically closed as merged. The [bilingual critical merge review](decisions/SHIS-T03-MERGE-REVIEW-2026-12-27.md) verifies the exact merged tree and preservation; 144/144 named non-browser checks passed. Documentary integration only; no PIMS change, normative adoption, gate closure or release.

**SHIS-T04 documentary candidate (2026-12-27):** [Interaction profiles](standard/PROFILES.md) elaborate all 14 candidates for Desktop/Web, bound CLI/TUI transfer probes and keep touch, speech and AI exploratory. [Governance](standard/GOVERNANCE.md) separates roles, exceptions, transition, approval and adoption, and SHIS depth from SQG timing. The [critical review](decisions/SHIS-T04-REVIEW-2026-12-27.md) records ten tensions, twelve paper cases and pinned neighboring sources. No normative adoption, product change, gate closure or release; PIMS unchanged, owner decisions and actual validation open.

**SHIS-T04 integration (2026-12-27):** [PR #25](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/25) merged with full ancestry; [merge and branch review](decisions/SHIS-T04-MERGE-REVIEW-2026-12-27.md) confirms exact tree, 153/153 non-browser checks and preservation. Documentary only; actual validation and approval open, PIMS unchanged.

**Proposed practical validation (2026-12-27):** [Strategy](research/PRACTICAL-VALIDATION-STRATEGY.md): restore the existing browser rehearsal, manually review RM-02, then one bounded actual Workbench workflow (not PIMS); participant comparison only if separately approved. All slots OPEN / NOT RUN, no new requirement or gate.

## Documentation and research

Every active document has a complete English and German version. Both are maintained with the same IDs and status information.

| Subject | English | Deutsch |
|---|---|---|
| Standard framework | [Framework](STANDARD.md) | [Rahmen](STANDARD.de.md) |
| Candidate requirements | [Requirements](standard/REQUIREMENTS.md) | [Anforderungen](standard/REQUIREMENTS.de.md) |
| SHIS-T04 profiles and governance | [Profiles](standard/PROFILES.md) · [Governance](standard/GOVERNANCE.md) | [Profile](standard/PROFILES.de.md) · [Governance](standard/GOVERNANCE.de.md) |
| SHIS transition | [Decision](decisions/SHIS-TRANSITION-2026-12-26.md) | [Entscheidung](decisions/SHIS-TRANSITION-2026-12-26.de.md) |
| Philosophy | [Foundation](PHILOSOPHY.md) | [Foundation](PHILOSOPHY.de.md) |
| Development planning | [Roadmap](ROADMAP.md) | [Roadmap](ROADMAP.de.md) |
| RM-10 maturity review | [Readiness review](decisions/RM-10-READINESS.md) | [Reifeprüfung](decisions/RM-10-READINESS.de.md) |
| Practical design | [Guidelines](guidelines/SCREEN-DESIGN.md) | [Gestaltungsempfehlungen](guidelines/SCREEN-DESIGN.de.md) |
| Candidate patterns and transfer | [Design patterns](guidelines/DESIGN-PATTERNS.md) | [Gestaltungsmuster](guidelines/DESIGN-PATTERNS.de.md) |
| Tasks and open questions | [Backlog](TODO.md) | [Backlog](TODO.de.md) |
| Decisions | [Decision register](decisions/FOUNDATION-DECISIONS.md) | [Entscheidungsübersicht](decisions/FOUNDATION-DECISIONS.de.md) |
| Presentation architecture | [Architecture](architecture/PRESENTATION-ARCHITECTURE.md) | [Architektur](architecture/PRESENTATION-ARCHITECTURE.de.md) |
| Research and knowledge management | [Agenda](research/RESEARCH-AGENDA.md) | [Forschungsagenda](research/RESEARCH-AGENDA.de.md) |
| Complexity and acceptance | [Research](research/COMPLEXITY-AND-ACCEPTANCE.md) | [Komplexität und Akzeptanz](research/COMPLEXITY-AND-ACCEPTANCE.de.md) |
| Scientific sources | [Source register](research/SOURCES.md) | [Quellenregister](research/SOURCES.de.md) |
| Eye tracking | [Research brief](subprojects/EYE-TRACKING.md) | [Forschungsbrief](subprojects/EYE-TRACKING.de.md) |
| Color theory and visual environment | [Research brief](subprojects/VISUAL-ENVIRONMENT.md) | [Forschungsbrief](subprojects/VISUAL-ENVIRONMENT.de.md) |
| Adaptive/self-learning UI | [Research brief](subprojects/ADAPTIVE-INTERFACES.md) | [Forschungsbrief](subprojects/ADAPTIVE-INTERFACES.de.md) |
| Research ethics and privacy | [Guidelines](ethics/RESEARCH-ETHICS.md) | [Leitlinien](ethics/RESEARCH-ETHICS.de.md) |
| Screen design review | [Template](templates/SCREEN-DESIGN-REVIEW.md) | [Vorlage](templates/SCREEN-DESIGN-REVIEW.de.md) |
| Experiment | [Template](templates/EXPERIMENT.md) | [Vorlage](templates/EXPERIMENT.de.md) |
| Literature | [Template](templates/LITERATURE.md) | [Vorlage](templates/LITERATURE.de.md) |
| Agent working instructions | [AGENTS.md](AGENTS.md) | [AGENTS.de.md](AGENTS.de.md) |
| History | [Changelog](CHANGELOG.md) | [Änderungsprotokoll](CHANGELOG.de.md) |
| Repository adoption and provenance | [Import record](decisions/REPOSITORY-INITIALIZATION.md) | [Übernahmeprotokoll](decisions/REPOSITORY-INITIALIZATION.de.md) |
| Historical continuation prompt | [2026-12-16](handover/CONTINUATION-PROMPT-2026-12-16.md) | [2026-12-16](handover/CONTINUATION-PROMPT-2026-12-16.de.md) |
| Earlier drafts (historical only) | [Archive](archive/2026-12-16/README.md) | [Archiv](archive/2026-12-16/README.de.md) |

## HTML mock interfaces

Download the examples as HTML files and open them locally in a browser.

- [Navigation and expander mock editor](examples/rm-02/SASD-RM-02-Mustereditor.html)
- [Dashboard, filters and archive](examples/rm-03/SASD-RM-03-Dashboard.html)
- [Task-specific views](examples/rm-03/SASD-RM-03-Aufgabenansichten.html)

- [Revision conflict and draft continuity](examples/rm-05/SASD-RM-05-Revisionskonflikt.html)

- [Window recovery after a monitor change](examples/rm-05/SASD-RM-05-Fensterwiederherstellung.html)

- [Input validation, help and save path](examples/rm-04/SASD-RM-04-Eingabevalidierung.html)
- [VAL-01 validation comparison](examples/rm-06/SASD-RM-06-Validierungsvergleich.html)
- [Workspace density and quick access](examples/rm-07/SASD-RM-07-Darstellungsdichte.html)

- [Context integrity during asynchronous search and archive](examples/rm-12/SASD-RM-12-Kontextintegritaet.html) — also download the [model script](examples/rm-12/context-model.js) into the same local directory.

- [Unconfirmed operation outcome and identical redelivery](examples/rm-13/SASD-RM-13-Ungewisser-Speicherausgang.html) — also download the [model script](examples/rm-13/operation-model.js) into the same local directory.

- [Explicit selection scope and safe batch actions](examples/rm-14/SASD-RM-14-Sammelaktionen.html) — also download the [model script](examples/rm-14/batch-model.js) into the same local directory.

- [Safe reversal of confirmed actions](examples/rm-15/SASD-RM-15-Aktionsruecknahme.html) — also download the [model script](examples/rm-15/reversal-model.js) into the same local directory.

- [Controlled job processing](examples/rm-16/SASD-RM-16-Auftragssteuerung.html) — also download the [model script](examples/rm-16/job-model.js) into the same local directory.

- [Context-sensitive notice management](examples/rm-17/SASD-RM-17-Meldungsmanagement.html) — also download the [model script](examples/rm-17/notice-model.js) into the same local directory.

## Working model

Start small, use, observe, scientifically question and improve. Research workstreams are explored in separate project conversations and findings returned to this repository through stable task IDs. Order and extent remain flexible. Findings may inform the [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard) and [SASD UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit); any later binding status is decided only after sufficient maturity. The informative desktop adoption proposal is tracked in [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8).

Distinguish principles, recommendations, hypotheses and open questions. No comprehensive literature or standards review, empirical validation or independent external oversight is claimed. Research involving people is subject to [provisional ethics guidelines](ethics/RESEARCH-ETHICS.md).

### Working draft for the proposed 0.2 iteration

The [design guidelines](guidelines/SCREEN-DESIGN.md) and [review](templates/SCREEN-DESIGN-REVIEW.md) cover navigation, orientation and component reduction in more detail. The [protocol](research/DESKTOP-EXPANDER-PILOT.md) compares always-visible and collapsible details in a mock editor. The Foundation is at 0.1. The [decision register](decisions/FOUNDATION-DECISIONS.md) records the rationale and open points.
