# SASD Human Interface Standard (SHIS)

[English](README.md)

**Version 0.1 – Philosophical Foundation** · 16. Dezember 2026 · Arbeitsfassung  
**Repository-Initialisierung und zweisprachige Fassung:** 18. Dezember 2026

**SHIS-Übergang (26.12.2026):** bisher SASD Screen Design Philosophy (SDP). Die Foundation 0.1 bleibt unverändert als philosophischer Kern erhalten. Der [Standardrahmen](STANDARD.de.md), die [Anforderungskandidaten](standard/REQUIREMENTS.de.md) und die [Übergangsentscheidung](decisions/SHIS-TRANSITION-2026-12-26.de.md) beschreiben die neue Projektidentität und den Weg zur prüfbaren Normativität. Keine verbindliche Übernahme, kein Release 1.0.

> **Wir wollen die Komplexität beherrschbar machen, nicht die Leistungsfähigkeit reduzieren.**

Visuelle Mensch-Maschine-Schnittstellen (Desktop und Web) bilden den bisherigen Forschungs- und Gestaltungsschwerpunkt. SHIS erweitert die Zielrichtung auf Mensch-Computer-Interaktion einschließlich CLI, TUI, Touch, Sprache und KI-Interaktionen; CLI/TUI sind begrenzte Transferkandidaten; Touch, Sprache und KI bleiben explorativ; die Profile sind nicht genehmigt oder tatsächlich validiert. Wir wollen leistungsfähige Software für Menschen schnell erlernbar, sicher beherrschbar und langfristig effizient nutzbar machen, ohne erfahrene Anwender auszubremsen. Im Mittelpunkt stehen Softwareergonomie und Usability, nicht Corporate Identity, visuelle Modetrends oder allein die Minimierung von Klicks und Mauswegen.

SHIS ist ein eigenständiges, iterativ entwickeltes Standardprojekt. Die philosophische Grundlage bleibt informativ; der Name begründet keine verbindliche Anforderung. Erst ausdrücklich freigegebene, versionierte Anforderungen mit Geltungsbereich, Nachweisen und Übergangsregeln werden normativ. Gezielte Verbesserungen in Entwicklungszyklen sind erwünscht. Generelle Umbaupflichten und unnötige Forschungsinfrastruktur werden vermieden. Wissenschaftliche Literatur, etablierte Normen, praktische Beobachtungen und kleine reproduzierbare Experimente ergänzen einander.

Eine forschungsgeleitete Philosophie für leistungsfähige, benutzbare und ergonomisch gestaltete Softwareoberflächen mit besonderem Blick auf Mensch-Computer-Interaktion, Barrierefreiheit, adaptive Oberflächen und kontinuierliche empirische Überprüfung.

## Einstieg für die tägliche Entwicklung

1. [Philosophical Foundation 0.1](PHILOSOPHY.de.md) lesen: Leitmotiv, 13 Grundsätze, Abgrenzung und Arbeitsweise.
2. [Erste Gestaltungsempfehlungen](guidelines/SCREEN-DESIGN.de.md) gezielt für die aktuelle Aufgabe heranziehen.
3. [Screen Design Review](templates/SCREEN-DESIGN-REVIEW.de.md) bei einem geeigneten Entwicklungszyklus ausprobieren.
4. Beobachtungen, Probleme und offene Punkte im [TODO und Forschungsbacklog](TODO.de.md) verfolgen.

Keine allgemeine Umbaupflicht und kein verbindlicher neuer Standard. Erkannte Schwächen können sofort gezielt verbessert werden; weitere Verbesserungen werden in passenden Produktzyklen umgesetzt. Konkrete Anforderungen gehören in die Produktprojekte. PIMS ist hier ein Beispiel, kein Änderungsauftrag.

**Aktueller Stand (26.12.2026):** Die [RM-10-Reifeprüfung](decisions/RM-10-READINESS.de.md) wurde durch PR #11 in main integriert. Die [Nachprüfung](research/RM-10-FOLLOWUP-2026-12-26.de.md) dokumentiert 9/9 erfolgreiche Browserskripte nach Testkorrektur, begrenzten PIMS-Quellcodereview und verbleibende Praxis-/Freigabekriterien. Foundation 0.1 und informative Ausrichtung bleiben unverändert. Kein Release 1.0.

**Meilensteinkandidat:** [RM-11 — Praxisnaher Design-Review und Evidenzübergabe](guidelines/REVIEW-EVIDENCE-PRACTICE.de.md). Dokumentarisch ausgearbeitet, Inhaberprüfung und native Erprobung offen.

**Meilensteinkandidat:** [RM-12 — Kontextintegrität bei asynchroner Arbeit](guidelines/CONTEXT-INTEGRITY.de.md). Technisch und dokumentarisch bearbeitet; 12 Modelltests und sechs neue Browserdurchgänge erfolgreich. Inhaberprüfung und native Erprobung offen.

**Meilensteinkandidat:** [RM-13 — Unbestätigter Aktionsausgang](guidelines/UNCERTAIN-OPERATION.de.md). Technisch und dokumentarisch bearbeitet; 15 Modelltests und sechs neue Browserdurchgänge erfolgreich. Dauerhafter Dienst, native Erprobung und Inhaberprüfung offen.

**Meilensteinkandidat:** [RM-14 — Expliziter Auswahlumfang und sichere Sammelaktionen](guidelines/BATCH-SCOPE.de.md). Technisch und dokumentarisch bearbeitet; 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich. Inhaberprüfung und Produkt-/Dienst-/Hilfsmittelnachweis offen.

**Meilensteinkandidat:** [RM-15 — Sichere Rücknahme bestätigter Aktionen](guidelines/ACTION-REVERSAL.de.md). Technisch und dokumentarisch bearbeitet; 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich. Inhaberprüfung und Produkt-/Dienst-/Hilfsmittelnachweis offen.

**Meilensteinkandidat:** [RM-16 — Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](guidelines/JOB-CONTROL.de.md). Technisch und dokumentarisch bearbeitet; 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Inhaberprüfung und Produkt-/Dienst-/Hilfsmittelnachweis offen.

**Neuer Meilensteinkandidat:** [RM-17 — Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](guidelines/NOTICE-MANAGEMENT.de.md). Technisch und dokumentarisch bearbeitet; 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich. Inhaberprüfung und Produkt-/Dienst-/Hilfsmittelnachweis offen.

**Abschlusskandidat zweite Phase:** [RM-18 — Konsolidierung, integrative Qualitätssicherung und Produkttransfer](decisions/RM-18-READINESS.de.md) mit [15-Punkte-Prüfliste](templates/PRODUCT-TRANSFER-CHECKLIST.de.md) für Entwicklung, Merge und Release. 23/23 Prüfscripte bestanden; RM-12-Lücke bei ungewissem Ausgang korrigiert. Technisch/dokumentarisch geprüft und durch PR #19 in main integriert. [Merge- und Branchprüfung](decisions/RM-18-MERGE-REVIEW.de.md); reale Produkt-/Hilfsmittelnachweise, Pflegeverantwortung und Freigabe offen.

**Integrationsnachtrag (26.12.2026):** [PR #21](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/21) und anschließend [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20) mit vollständiger Historie gemergt. Die [zweisprachige Mergeprüfung und Namensbewertung](decisions/SHIS-MERGE-REVIEW-2026-12-26.de.md) bestätigt den Bestandserhalt und die Integration der begrenzten [PIMS-Transferevidenz](research/PIMS-PRODUCT-TRANSFER-2026-12-26.de.md) und [kritischen Zweitprüfung](decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md). Die vorstehenden datierten Meilensteinstände bleiben historische Angaben. Produktkorrekturen, manuelle/Hilfsmittelnachweise, G10-04, normative Übernahme und Release bleiben offen.

**SHIS-T02-Prüfkandidat (26.12.2026):** Die [kritische Prüfung aller 14 Anforderungskandidaten](standard/SHIS-T02-REVIEW.de.md) dokumentiert Vorschläge für Wortlaut, getrennte Teilprüfungen, Anwendbarkeit, Konflikte, Verhältnismäßigkeit und Nachbarstandards. Alle 14 bleiben CANDIDATE; Inhaberentscheidung, Validierung und Übernahme offen. Keine neue Produktpflicht.

**SHIS-T02-Integration (27.12.2026):** [PR #22](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/22) ist gemergt. Die [Mergeprüfung und der Zieltreuenachweis](decisions/SHIS-T02-MERGE-REVIEW-2026-12-27.de.md) bestätigen, dass das Projekt auf Kurs bleibt: praktisch, kritisch, zweisprachig und forschungsbasiert, mit dem Ziel, Komplexität beherrschbar zu machen, ohne legitime Leistungsfähigkeit zu reduzieren. Kein Kandidat ist freigegeben; Produkt- oder Releaseentscheidungen folgen nicht automatisch.

**SHIS-T03-Dokumentationskandidat (27.12.2026):** Der [allgemeine Vorrang- und Konfliktvorschlag](standard/PRIORITY-AND-TRADEOFFS.de.md) und die [kritische Präzisierung](decisions/SHIS-TRANSFER-REFINEMENT-2026-12-27.de.md) werden mit der [begrenzten PIMS-Befundbehandlung und Transferprüfung](decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.de.md) zusammengeführt. Reproduzierte Fehler, reine Quellcoderisiken und charakterisierte Mehrdeutigkeit trennen; gestufte Abschlussbeobachtungen vorschlagen. Die [präzisierte Transferprüfliste](templates/PRODUCT-TRANSFER-CHECKLIST.de.md) trennt zusammengesetzte Evidenz ohne zusätzliches Pflichtgate. PIMS bleibt unverändert; Produktautorisierung, tatsächliche korrigierte/native Evidenz und G10-04 bleiben offen.

**SHIS-T03-Integration (27.12.2026):** [PR #24](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/24) wurde unter Erhalt der gesamten Historie gemergt; [PR #23](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/23) wurde automatisch als gemergt geschlossen. Der [zweisprachige kritische Merge-Prüfnachweis](decisions/SHIS-T03-MERGE-REVIEW-2026-12-27.de.md) bestätigt den exakten gemergten Baum und den Bestandserhalt; 144/144 benannte browserunabhängige Prüfungen bestanden. Nur Dokumentationsintegration; keine PIMS-Änderung, normative Übernahme, Gate-Schließung oder Release.

**SHIS-T04-Dokumentationskandidat (27.12.2026):** [Interaktionsprofile](standard/PROFILES.de.md) konkretisieren alle 14 Kandidaten für Desktop/Web, begrenzen CLI-/TUI-Transferprüfvorhaben und halten Touch, Sprache und KI explorativ. [Governance](standard/GOVERNANCE.de.md) trennt Rollen, Ausnahmen, Übergang, Genehmigung und Übernahme sowie SHIS-Tiefe von SQG-Zeitpunkt. Die [kritische Prüfung](decisions/SHIS-T04-REVIEW-2026-12-27.de.md) dokumentiert zehn Spannungen, zwölf Papierfälle und revisionsgebundene Nachbarquellen. Keine normative Übernahme, Produktänderung, Gate-Schließung oder Release; PIMS unverändert, Inhaberentscheidungen und tatsächliche Validierung offen.

**SHIS-T04-Integration (27.12.2026):** [PR #25](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/25) mit vollständiger Historie gemergt; [Abschluss- und Branchprüfung](decisions/SHIS-T04-MERGE-REVIEW-2026-12-27.de.md) bestätigt exakten Baum, 153/153 browserunabhängige Prüfungen und Bestandserhalt. Nur Dokumentation; tatsächliche Validierung und Genehmigung offen, PIMS unverändert.

**Vorgeschlagene praktische Validierung (27.12.2026):** [Strategie](research/PRACTICAL-VALIDATION-STRATEGY.de.md): vorhandenen Browser-Durchlauf wiederherstellen, RM-02 manuell prüfen, dann einen begrenzten echten Workbench-Ablauf (nicht PIMS); Teilnehmendenvergleich nur separat genehmigt. Alle Etappen OPEN / NOT RUN, keine neue Anforderung oder Gate.

## Dokumentation und Forschung

Jedes aktive Dokument liegt vollständig auf Englisch und Deutsch vor. Beide Fassungen werden mit denselben Kennungen und Statusinformationen gepflegt.

| Thema | English | Deutsch |
|---|---|---|
| Standardrahmen | [Framework](STANDARD.md) | [Rahmen](STANDARD.de.md) |
| Anforderungskandidaten | [Requirements](standard/REQUIREMENTS.md) | [Anforderungen](standard/REQUIREMENTS.de.md) |
| SHIS-T04 Profile und Governance | [Profile](standard/PROFILES.md) · [Governance](standard/GOVERNANCE.md) | [Profile](standard/PROFILES.de.md) · [Governance](standard/GOVERNANCE.de.md) |
| SHIS-Übergang | [Decision](decisions/SHIS-TRANSITION-2026-12-26.md) | [Entscheidung](decisions/SHIS-TRANSITION-2026-12-26.de.md) |
| Philosophie | [Foundation](PHILOSOPHY.md) | [Foundation](PHILOSOPHY.de.md) |
| Entwicklungsplanung | [Roadmap](ROADMAP.md) | [Roadmap](ROADMAP.de.md) |
| Reifeprüfung RM-10 | [Readiness review](decisions/RM-10-READINESS.md) | [Reifeprüfung](decisions/RM-10-READINESS.de.md) |
| Praktische Gestaltung | [Guidelines](guidelines/SCREEN-DESIGN.md) | [Gestaltungsempfehlungen](guidelines/SCREEN-DESIGN.de.md) |
| Musterkandidaten und Transfer | [Design patterns](guidelines/DESIGN-PATTERNS.md) | [Gestaltungsmuster](guidelines/DESIGN-PATTERNS.de.md) |
| Aufgaben und offene Fragen | [Backlog](TODO.md) | [Backlog](TODO.de.md) |
| Entscheidungen | [Decision register](decisions/FOUNDATION-DECISIONS.md) | [Entscheidungsübersicht](decisions/FOUNDATION-DECISIONS.de.md) |
| Präsentationsarchitektur | [Architecture](architecture/PRESENTATION-ARCHITECTURE.md) | [Architektur](architecture/PRESENTATION-ARCHITECTURE.de.md) |
| Forschung und Wissensverwaltung | [Agenda](research/RESEARCH-AGENDA.md) | [Forschungsagenda](research/RESEARCH-AGENDA.de.md) |
| Komplexität und Akzeptanz | [Research](research/COMPLEXITY-AND-ACCEPTANCE.md) | [Komplexität und Akzeptanz](research/COMPLEXITY-AND-ACCEPTANCE.de.md) |
| Wissenschaftliche Quellen | [Source register](research/SOURCES.md) | [Quellenregister](research/SOURCES.de.md) |
| Eye-Tracking | [Research brief](subprojects/EYE-TRACKING.md) | [Forschungsbrief](subprojects/EYE-TRACKING.de.md) |
| Farblehre und visuelle Umgebung | [Research brief](subprojects/VISUAL-ENVIRONMENT.md) | [Forschungsbrief](subprojects/VISUAL-ENVIRONMENT.de.md) |
| Adaptive und selbstlernende UI | [Research brief](subprojects/ADAPTIVE-INTERFACES.md) | [Forschungsbrief](subprojects/ADAPTIVE-INTERFACES.de.md) |
| Forschungsethik und Datenschutz | [Guidelines](ethics/RESEARCH-ETHICS.md) | [Leitlinien](ethics/RESEARCH-ETHICS.de.md) |
| Screen Design Review | [Template](templates/SCREEN-DESIGN-REVIEW.md) | [Vorlage](templates/SCREEN-DESIGN-REVIEW.de.md) |
| Experiment | [Template](templates/EXPERIMENT.md) | [Vorlage](templates/EXPERIMENT.de.md) |
| Literatur | [Template](templates/LITERATURE.md) | [Vorlage](templates/LITERATURE.de.md) |
| Arbeitsanweisungen für Agenten | [AGENTS.md](AGENTS.md) | [AGENTS.de.md](AGENTS.de.md) |
| Historie | [Changelog](CHANGELOG.md) | [Änderungsprotokoll](CHANGELOG.de.md) |
| Repository-Einrichtung und Herkunft | [Import record](decisions/REPOSITORY-INITIALIZATION.md) | [Übernahmeprotokoll](decisions/REPOSITORY-INITIALIZATION.de.md) |
| Historischer Fortsetzungsprompt | [2026-12-16](handover/CONTINUATION-PROMPT-2026-12-16.md) | [2026-12-16](handover/CONTINUATION-PROMPT-2026-12-16.de.md) |
| Frühere Entwürfe (nur historisch) | [Archive](archive/2026-12-16/README.md) | [Archiv](archive/2026-12-16/README.de.md) |

## HTML-Musteroberflächen

Die Beispiele lassen sich als HTML-Dateien herunterladen und lokal im Browser öffnen.

- [Mustereditor für Navigation und Expander](examples/rm-02/SASD-RM-02-Mustereditor.html)
- [Dashboard, Filter und Archiv](examples/rm-03/SASD-RM-03-Dashboard.html)
- [Aufgabenbezogene Ansichten](examples/rm-03/SASD-RM-03-Aufgabenansichten.html)

- [Revisionskonflikt und Entwurfserhalt](examples/rm-05/SASD-RM-05-Revisionskonflikt.html)

- [Fenster nach Monitorwechsel wiederherstellen](examples/rm-05/SASD-RM-05-Fensterwiederherstellung.html)

- [Eingabevalidierung, Hilfe und Speicherweg](examples/rm-04/SASD-RM-04-Eingabevalidierung.html)
- [VAL-01-Validierungsvergleich](examples/rm-06/SASD-RM-06-Validierungsvergleich.html)
- [Arbeitsbereichsdichte und Schnellzugriff](examples/rm-07/SASD-RM-07-Darstellungsdichte.html)

- [Kontextintegrität bei asynchroner Suche und Archivierung](examples/rm-12/SASD-RM-12-Kontextintegritaet.html) — zusätzlich [Modellskript](examples/rm-12/context-model.js) in dasselbe lokale Verzeichnis herunterladen.

- [Unbestätigter Aktionsausgang und identische Wiederzustellung](examples/rm-13/SASD-RM-13-Ungewisser-Speicherausgang.html) — zusätzlich [Modellskript](examples/rm-13/operation-model.js) in dasselbe lokale Verzeichnis herunterladen.

- [Expliziter Auswahlumfang und sichere Sammelaktionen](examples/rm-14/SASD-RM-14-Sammelaktionen.html) — zusätzlich [Modellskript](examples/rm-14/batch-model.js) in dasselbe lokale Verzeichnis herunterladen.

- [Sichere Rücknahme bestätigter Aktionen](examples/rm-15/SASD-RM-15-Aktionsruecknahme.html) — zusätzlich [Modellskript](examples/rm-15/reversal-model.js) in dasselbe lokale Verzeichnis herunterladen.

- [Kontrollierte Auftragssteuerung](examples/rm-16/SASD-RM-16-Auftragssteuerung.html) — zusätzlich [Modellskript](examples/rm-16/job-model.js) in dasselbe lokale Verzeichnis herunterladen.

- [Situationsgerechtes Meldungsmanagement](examples/rm-17/SASD-RM-17-Meldungsmanagement.html) — zusätzlich [Modellskript](examples/rm-17/notice-model.js) in dasselbe lokale Verzeichnis herunterladen.

## Arbeitsmodell

Klein anfangen, nutzen, beobachten, wissenschaftlich hinterfragen, verbessern. Forschungsstränge werden in eigenen Projektchats entwickelt und anhand stabiler Aufgabenkennungen in diese Dokumentation zurückgeführt. Reihenfolge und Umfang sind flexibel. Erkenntnisse können in den [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard) und das [SASD UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit) einfließen; spätere Verbindlichkeit wird erst bei ausreichender Reife entschieden. Der informative Vorschlag zur Berücksichtigung bei Desktopprojekten wird im [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) verfolgt.

Die Dokumente unterscheiden Grundsätze, Empfehlungen, Hypothesen und offene Fragen. Eine vollständige Literatur- oder Normenauswertung, experimentelle Validierung und unabhängige externe Kontrolle liegen gegenwärtig nicht vor. Forschung mit Personen unterliegt den [vorläufigen Ethikleitlinien](ethics/RESEARCH-ETHICS.de.md).

### Arbeitsentwurf für die vorgeschlagene Iteration 0.2

Die [Gestaltungsempfehlungen](guidelines/SCREEN-DESIGN.de.md) und der [Review](templates/SCREEN-DESIGN-REVIEW.de.md) konkretisieren Navigation, Orientierung und Komponentenreduktion. Der [Versuchsplan](research/DESKTOP-EXPANDER-PILOT.de.md) vergleicht dauerhaft sichtbare und einklappbare Details in einem Mustereditor. Die Foundation steht bei 0.1. Der [Arbeitsstand im Entscheidungsregister](decisions/FOUNDATION-DECISIONS.de.md) hält Herleitung und offene Punkte fest.
