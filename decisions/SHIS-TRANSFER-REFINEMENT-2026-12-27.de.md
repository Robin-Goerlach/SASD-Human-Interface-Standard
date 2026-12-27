# SHIS-T03-Vorbereitung — kritische Überarbeitung von Vorrangordnung und Produkttransfer

[English](SHIS-TRANSFER-REFINEMENT-2026-12-27.md) · [Kritische Zweitprüfung](PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md) · [T02](../standard/SHIS-T02-REVIEW.de.md)

**Umfang:** Der Inhaber beauftragte die Überarbeitung von Vorrangordnung und Prüfliste, nicht die PIMS-Korrektur. Ausgangspunkt: SHIS-main bei [38f553ca17bdbafca78e2667b989be4877be5242](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/tree/38f553ca17bdbafca78e2667b989be4877be5242), einschließlich PR #20, #21, #22 und T02-Mergeprüfung. Folgeempfehlung zu D-33; kein D-34, RM-19, keine normative Freigabe und keine neue Produktpflicht. Foundation, 74 Originalaufgaben, Anforderungsregister, T02-Evidenz, RM-10-Gates und historische PIMS-Befunde werden nicht umgeschrieben.

## Einzelabgleich der 14 bisherigen Bedenken

| Bedenken | Überarbeiteter Umgang und verbleibende Grenze |
|---|---|
| CR-01 | TR-01/08/14 fordern vergleichbare legitime Ergebnisse, Negativ- und Positivkontrollen sowie Alternativen einschließlich Nichtstun. Bestätigungsfehler weiterhin möglich; widerlegende Fälle suchen, nicht nur verzögerte Lesetests. |
| CR-02 | Vorrang-Rahmenbedingungen und TR-03/12/15 erhalten Produkt-/DS-Zuständigkeit; SHIS betrifft beobachtbare Ergebnisse. Keine doppelte Freigabe oder allgemeiner DB-Vertrag. |
| CR-03 | 45 einzeln auswählbare Beobachtungen unter denselben 15 TR-IDs; Prüfebene, Status, Methode und Entscheidung getrennt. Historische TR-Befunde unverändert; keine Reifearithmetik. |
| CR-04 | TR-08/12 verlangen tatsächliche Beendigung, Positivkontrollen und unabhängige Wirkungsprüfung; Menü, Doppelklick, Tastatur, Rücksetzen/Schließen/Fehler und A→B→A soweit relevant. Tatsächlicher Produkt-/nativer Neulauf offen. |
| CR-05 | TR-13/15 erhalten G10-04; negative Evidenz mit Behandlung kann begrenzte Publikationsentscheidung informieren, ist aber kein Produkt-PASS. Kein Gate geändert. |
| CR-06 | Nur T03-Vorbereitungsdokumentation; Entwurf, technische/Produkt-/empirische Evidenz und Freigabe getrennt. Keine Originalaufgabe geschlossen. |
| CR-07 | A/B/C nach Aufgabe, Wirkung und Unsicherheit; C gezielt für Restore, folgenreiche Ungewissheit, Offenlegung usw., nicht jede Speicherung. Forschung getrennt. Tatsächlicher Prüfaufwand noch unbekannt. |
| CR-08 | H1/H3 und TR-01/14 schützen legitime Ergebnisse, nicht redundante Bedienelemente; Auffinden/Wiederaufnahme/Lernen und Vergleich bei gleichen Fähigkeiten einbeziehen. Produktumfangsänderung separat freigeben. |
| CR-09 | H1/H2/H3 bevorzugen ausreichende Orientierung am Entscheidungspunkt innerhalb Domänen-/Berechtigungsgrenzen; individuelle Gewohnheiten setzen gültige gemeinsame Bedeutung nicht außer Kraft. Keine permanente Anzeige aller Informationen. |
| CR-10 | H1/H2 und TR-04/10/11 schützen Wahrheit, begrenzte Reibung, eingegrenzte Wiederherstellung und unabhängige sichere Arbeit. Neue Absicht von verifizierter Wiederholung derselben Absicht unterscheiden; keine pauschale Sperre, Journal- oder Dialogpflicht. |
| CR-11 | H3/H4 und TR-05/07/13 erhalten zugängliche, wiedererkennbare Voreinstellungen und explizites Rücksetzen, keine Berechtigungsänderung. Keine Sensor-, Expertenklassifikations- oder Messpflicht. |
| CR-12 | H5 plus querschnittliche Evidenzdisziplin und Ethik; TR-06/14 unterscheiden technische Korrektur, Vergleichsevidenz und Teilnehmerstudie. Fehlende unabhängige Aufsicht ausdrücklich erhalten. |
| CR-13 | TR-15.b behandelt mehrere glaubwürdige Verbraucher nur als Vorauswahl; Vertrag, Portierbarkeit und Wartungsnettonutzen vor gemeinsamer Implementierung belegen. |
| CR-14 | TR-12.a enthält Restore-/Speichergenerationsrisiko und unabhängige Wirkungsprüfung. Weiterhin Hypothese, keine bestätigte PIMS-Datenkorruption oder Architekturentscheidung. |

## Tatsächliche PIMS-Evidenz erhalten und einordnen

Das [frühere Produkttransferprotokoll](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.de.md) und seine PIMS-PR-Verweise bleiben historisch. Keine PIMS-Datei, kein Branch, Issue, Release, Code oder Test in dieser Revision geändert. Keine neue native oder Dienstausführung.

- PT-01 ist begrenzt positive SQLite-/Domänenevidenz, keine globale Sicherheit. PT-02 charakterisierte identisches InfrastructureFailure vor/nach realem Commit mit injiziertem Fehler: Test bestanden, Unterscheidungs-/Wiederherstellungskriterium aber negativ/unvollständig. Kein realer Ausfall, keine Doppeländerung oder Beleg dauerhafter Unklarheit.
- PT-03 und PT-04 reproduzieren begrenzt falschen Kontext/Steuerzustand mit kontrollierter Verzögerung in echten WinForms-Elementen (P/T). Kein Nachweis einer tatsächlichen Änderung am falschen Datensatz bei üblichem SQLite-Zeitverhalten. 129/131 ist Testergebnisübersicht, kein Sicherheitsmaß. Nicht ausgeführter verzögerter Callback kann keinen positiven Veraltetheitsnachweis liefern.
- Früheres PASS für TR-01/TR-05 belegt überwiegend dokumentarischen Umfang/Metadaten; vergleichbarer Ablauf und tatsächlicher Zugang offen. TR-06-Protokollbewertung belegt keine Produkt- oder Ethikfreigabe. TR-07/TR-12 vermischen technische negative und fehlende Evidenz; beides erhalten. TR-10.a Wiederholungssicherheit von optionalem Replay/Kompensation trennen; TR-11.a/c Fortschritt/Status von funktionsspezifischer Unterbrechung/versioniertem Hinweis trennen. TR-15 positive Prüferempfehlung zurückgehalten, Inhaberentscheidung OPEN, nicht automatisch gescheiterte Inhaberentscheidung. Keine rückwirkende Neubewertung von Produktteilkriterien.
- F-03 Wiederherstellung: keine dauerhaften Quittungen für jeden Schreibvorgang vorschreiben. Beendigung und aktuellen maßgeblichen Zielzustand unabhängig prüfen; historisches Ergebnis, aktuelle Daten und bewusst neue Absicht trennen. Ohne sichere unabhängige Prüfung bleibt betroffene kollidierende Handlung ungeklärt; tatsächlichen Dienstvertrag vor Replay verifizieren. F-04 Menü-/Doppelklick-/Exportpfade und F-05 Validierung/Fokus brauchen relevante tatsächliche Evidenz. Restore-Lebensdauerrisiko vor Architekturfolgerung gezielt prüfen.

## Adversarielle Papier-Probeläufe

Die Vorrangordnung behandelt TC-01–08. Zusätzliche Prüfung des überarbeiteten Verfahrens, keine Experimente:

| Fall | Erwartete Einordnung / Gegenbeispiel |
|---|---|
| DR-A | Nur lesende CLI ohne Stapel/Jobs/Replay: A, grafische/fehlende Funktionen begründet N/A; Textfehler, Umfang, Terminalweg und tatsächliches Ergebnis bleiben relevant. GUI-Pflicht widerspräche H1/H3. |
| DR-B | Lokaler Editor mit normalem begrenztem Speichern: B; Kontextfehler bleibt FAIL, auch wenn übrige Assertions bestehen. C bei Restore oder folgenreicher Unsicherheit, nicht jedem Datenfeld. |
| DR-C | Nicht abbrechbare lange Aufgabe: Fortschritt und ehrliche fehlende Stoppmöglichkeit relevant; unterbrechungsspezifisches .b N/A; kein erfundener Fortschritt/Abbruch. |
| DR-D | Restore mit ähnlicher ID/Revision nach Speicheraustausch: C; gültigen neuen Weg und keine veraltete Zielwahl/Wirkung prüfen. Fehlender echter Restore-Test OPEN; kein Defektnachweis aus Quelle allein. |
| DR-E | Host für echten Screenreader nicht verfügbar: anwendbare Prüfung OPEN/BLOCKED, auch wenn Quellmetadaten bestehen. Zugang nicht abbedingen oder gültigen Ablauf zum Bestehen deaktivieren. |
| DR-F | Optionale Anpassung vorgeschlagen, keine Teilnehmerevidenz: technische Schutzmaßnahmen unabhängig prüfbar; behauptete Entlastung OPEN, Forschung erst nach getrennter Freigabe. |
| DR-G | Ein bekannter Fehler plus fehlende Tests: getrennt berichten; unsicheren betroffenen Pfad nicht empfehlen, unabhängige sichere Arbeit darf weitergehen. Informative SHIS-Publikation separat prüfen, keine automatische G10-04-/Release-Schließung. |

Diese Fälle verdeutlichen die Trennung von Kriterium, Evidenz, Empfehlung und Freigabe. Das Prüfverfahren selbst wurde noch nicht auf Gebrauchstauglichkeit oder Aufwand gemessen; keine unabhängige Prüfung behauptet.

## Verifizierung und nächste Handlung

Struktur-/Regressionsprüfung ist nachfolgend dokumentiert. Nächste Inhaberentscheidung: diesen Vorschlag und offene T02-Wortlaut-/Profilentscheidungen prüfen. Erst nach getrennter Autorisierung kleine PIMS-Korrekturen planen und betroffene tatsächliche Produktpfade reproduzieren; unabhängige tatsächliche Wirkungen, Tastatur-/Hilfsmitteldurchlauf und einschlägige Restore-Tests bleiben nötig. Kein neues RM zur Umgehung dieser Entscheidungen beginnen. Keine Release- oder Studienfreigabe.

### Lokale Verifizierung

- Exakter Ausgangsstand: 155/155 Git-Blob-SHAs gegen GitHub geprüft; keine fehlenden oder zusätzlichen Dateien.
- 26/26 JavaScript-Prüfskripte bestanden Syntaxprüfung (node --check). 137/137 benannte Nicht-Browser-Prüfungen bestanden (131 Bestand, sechs neue TRF-01–06); einschließlich Sprachgegenstücke, relative Linkziele, 13 Prinzipien, 74 offene Aufgaben, 14 Kandidaten, 15 TR-IDs/45 Teilkriterien und beidseitige Kandidatenspuren.
- Reproduzierbar: `node --test examples/*/check-*-model.cjs examples/rm-18/check-repository.cjs examples/shis-transition/check-*.cjs`. Keine erneute Browser-, PIMS-, Windows-/Screenreader- oder Teilnehmerprüfung; keine gehostete CI behauptet. Strukturtests beweisen keine semantische Übersetzungsqualität oder normative Konformität; zweisprachiger fachlicher Abgleich erfolgte dokumentarisch.

**Konsolidierungsnachtrag (2026-12-27):** Der [ergänzende PIMS-Befundnachweis](SHIS-T03-PIMS-DISPOSITION-2026-12-27.de.md) präzisiert die Produktstufen und Abnahmebeobachtungen; PR #23 und #24 werden ohne Änderung an PIMS als ein prüfbarer Dokumentationskandidat zusammengeführt. Historische Prüfung und Ergebnisse sind nicht nachträglich umgeschrieben.
