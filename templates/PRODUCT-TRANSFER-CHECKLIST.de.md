# Produkttransfer-Prüfliste — RM-18-Kandidat

[English](PRODUCT-TRANSFER-CHECKLIST.md) · [Reife- und Integrationsprüfung](../decisions/RM-18-READINESS.de.md)

Zusammen mit dem vorhandenen [Screen Design Review](SCREEN-DESIGN-REVIEW.de.md) und der [RM-11-Nachweispraxis](../guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) verwenden, nicht als zweites verbindliches Quality Gate. Eine reale Aufgabe und die kleinste angemessene Prüfung wählen; eine gute vorhandene UI bewahren. Diese Prüfungen sind Vorschläge für einschlägige Produktänderungen; sie ändern keinen Approved-Standard.

**SHIS-Übergang:** SDP bezeichnet in dieser historisch benannten Prüfhilfe dasselbe Projekt. Der [SHIS-Rahmen](../STANDARD.de.md) hält die Vorlage informativ und trennt bei Bedarf zusammengesetzte Evidenz.

## Prüfprotokoll (in den Produkt-PR übernehmen)

- Produkt/Revision, SHIS-Revision (historisch SDP), tatsächlicher Host/Plattform und Aufgabe:
- Kontext, Akteure/Berechtigungen, Datensensibilität, Ausgangslage und Alternativen (auch keine Änderung):
- Prüftiefe A/B/C nach RM-11, Begründung; Produktverantwortlicher, Implementierer, Prüfer:
- Szenario, beobachtet und erwartet, Ergebnis und Nachweisreferenz je einschlägiger ID:
- Nachweisart D (dokumentarisch), T (synthetisch-technisch), L (begrenzte Literatur), P (reales Produkt), U (empirisch mit Nutzern); N für negative/uneindeutige Ergebnisse ergänzen. Nie P/U aus T ableiten.
- Status je Zeile: PASS (Umfang/Revision und Beleg), FAIL (Mangel + Umgang), OPEN (Nachweis fehlt), N/A (Grund, Prüfer). Fehlend oder ungeprüft ist nicht N/A. Kein Mittelwert.
- Restrisiko, Abbruchkriterien, Rückfall/Wiederherstellung, Inhaberentscheidung, Prüfdatum und Nachverfolgung:

## Vor Implementierung: Aufgabe und Vertrag definieren

| ID | Prüffrage und Abnahmenachweis | Bezug |
|---|---|---|
| TR-01 | Gibt es eine reale Aufgabe oder Schwierigkeit? Ausgangslage und Alternative bei gleicher Leistung, Aufgabe und Datenbasis vergleichen. Zusätzliche Komponenten und Prüftiefe begründen; kein spekulativer Umbau. | SDP-P01/P02/P04/P06; RM-02/RM-06 |
| TR-02 | Erkennt der Mensch Datensatz, Filter/Umfang, Zustand, nächsten Schritt und Rückweg? Zeilennummer, ähnlicher Name oder sichtbare Teilmenge sind keine stabile Identität. Beschriftung/Zahlen und Rückweg bestimmen. | SDP-P03/P05; SDP-PAT-01; RM-03/RM-12/RM-14 |
| TR-03 | Verantwortung für Fachdaten, Entwurf/Basisrevision, Darstellungszustand, Vorgangsidentität, Belege und Meldungsbedingungen definieren. Berechtigungen, Revisions- und Fachprüfung liegen beim Dienst, nicht bei der Darstellung. Lesegenerationen, bestätigte Absicht, veraltete/fehlerhafte Antworten und Navigation während laufender Aktion festlegen. | SDP-P07/P08/P10; SDP-PAT-04; RM-05/RM-12/RM-13 |
| TR-04 | Autorität für Erfolg, Ablehnung, Konflikt und ungewissen Ausgang, dauerhafte Klärung und ausdrückliche Wiederholungsregeln definieren. Vorgangsbeleg von aktuellem Datensatzzustand, Meldungskenntnisnahme und Fortschritt trennen. Rücknahmefähigkeit, Zulässigkeit, Revision und Folgen bestimmen. | SDP-P10/P12; SDP-PAT-03; RM-13–RM-17 |
| TR-05 | Nutzbare Vorgabe, stabile Bedienelemente, sichtbare Tastaturwege und Systembarrierefreiheit bewahren; adaptive Einstellung/Vorschlag begründen. Manuellen Reset und Rückfall definieren. Berechtigung von Experten-/Dichteeinstellung trennen. | SDP-P09/P10/P13; SDP-PAT-02/05; RM-07/RM-08 |
| TR-06 | Ist Beobachtung nötig? Für technische Prüfung synthetische Daten nutzen; Mindestdaten, Umfang und Abbruchregeln definieren. Ethikfreigabe von Engineering trennen; keine heimliche Beobachtung oder Personenbewertung. Fehlende unabhängige externe Aufsicht weiterhin offenlegen. | SDP-P11/P12; [Ethik](../ethics/RESEARCH-ETHICS.de.md) |

## Vor Merge: Implementierung einschließlich Fehlerfällen prüfen

| ID | Abnahmenachweis für einschlägiges Verhalten | Bezug |
|---|---|---|
| TR-07 | Tastatur und Fokus, sichtbare Beschriftung/Status (nicht nur Farbe), korrigierbare Fehler auch in eingeklappten Bereichen, reguläre und optionale Befehlswege prüfen; Entwurf erhalten, konkurrierende Änderungen nicht überschreiben. Schmale/vergrößerte Darstellung und Systemfarben soweit einschlägig prüfen. | SDP-PAT-02/03/04; RM-02/RM-04/RM-05/RM-07 |
| TR-08 | Mit zwei ähnlich benannten Datensätzen Leseantworten inkl. Fehler umordnen; Filter/Auswahl vor Bestätigung ändern und bei erlaubter Navigation während laufender Aktion wechseln. ID-/Revisionsbindung, keine veralteten Ergebnisse oder Änderung am falschen Ziel. Neuladen nach Antwortverlust vor/nach Wirkung prüfen; ungeklärte Ziele gesperrt, unabhängige Arbeit sicher möglich. | SDP-PAT-01/04; RM-12/RM-13; INT-01–04 |
| TR-09 | Bei Sammelaktion genaue IDs/Revisionen über Seiten, ausdrückliche Bestätigung, veralteten Umfang/Vorschau, unveränderte nicht gewählte Datensätze prüfen; gemischte bestätigte/abgelehnte/konfliktbehaftete/ungewisse Ergebnisse. Neue Momentaufnahme klärt keinen ungewissen Ausgang. Keine blinde Wiederholung oder Rücknahme ungewisser Wirkungen. | RM-14/RM-15; INT-05 |
| TR-10 | Absichtsgleiche erneute Zustellung nur bei unabhängig nachgewiesenem Dienstvertrag, sonst sicher sperren. Ausdrückliche Rücknahme nur mit passendem Originalbeleg, aktueller Zulässigkeit und Revision. Neue Wirkung/neuer Beleg statt Löschen der Historie; konkurrierende Änderung prüfen. | RM-13/RM-15; INT-06/07/09 |
| TR-11 | Bei Aufträgen festes Manifest, Pause/Abbruch an sicherer Grenze, getrennte bestätigte/erfolgreiche/abgelehnte/nicht ausgeführte/ungewisse Anzahl, verlorenes Ergebnis und ausdrückliche Klärung/Fortsetzung prüfen; Abbruch ist keine Rücknahme. Bei Meldungen Stufe/Kontext, Deduplizierung, Meldungsversion, Quelle/Ziel, veraltete Klärung/Kenntnisnahme und Wiederherstellung prüfen. Klärung/Kenntnisnahme einer Meldung darf keinen Fachvorgang abschließen. | RM-16/RM-17; INT-07–10 |
| TR-12 | Tatsächliche Dienstgrenzen prüfen: verweigerte Berechtigung, konkurrierende Revision, Transportverlust, Prozessneustart, Doppelzustellung, Dauerhaftigkeit/Aufbewahrung der Belege, Atomizität oder ausdrückliche Teilwirkungen (soweit einschlägig). Keine ID-Übernahme zwischen Mocks oder prozessinterne Objektidentität als Produktberechtigung. Unabhängiges Lesen autoritativer Daten, Beleg und Audit-Verknüpfung dokumentieren; Testdaten schützen. | RM-05/RM-12–RM-17; Nachweis P erforderlich |

## Vor Release: tatsächliche Plattform und Verantwortung prüfen

| ID | Abnahmenachweis | Bezug |
|---|---|---|
| TR-13 | Im tatsächlich unterstützten Host Tastatur allein und reale Hilfsmittel manuell erproben (z. B. Windows NVDA mit tatsächlicher Desktopanwendung); Versionen, Schritte, Sprachausgabe/Fokus, Soll/Ist festhalten. Web zusätzlich responsive Umbrüche und Semantik prüfen; nativ separat Fenster/Skalierung/Dialoge und Kürzelkonflikte soweit relevant. Nur CLI: Text/Status/Exitcodes/Wiederherstellung sowie tatsächliches Terminal/Hilfsmittel; keine GUI-Widgets erzwingen. | RM-04/RM-05/RM-07; G10-04 |
| TR-14 | Entdeckbarkeit, Korrektur, Rückkehr und Wiederaufnahmeaufwand ebenso wie Akzeptanz, Einrichtungskosten und unbeabsichtigte Belastung untersuchen. DOM-Momentaufnahme oder weniger Klicks allein belegen keinen Nutzen. N-Ergebnisse festhalten; für U-Aussagen separat freigegebene Methode. | H-C01–H-C09; RM-06/RM-08; G10-03/05 |
| TR-15 | Tatsächliche Produktnachweise, Lücken, Ausnahmen und Prüfer-/Inhaberentscheidung dokumentieren. Änderung am falschen Ziel, unzugängliche notwendige Handlung oder falschen Erfolg vor Empfehlung im betreffenden Umfang beheben; ungeklärtes kritisches Risiko stoppt Kandidaten. Reproduzierbare Regression und Pflegeverantwortung sichern. Gemeinsame Komponente erst bei >1 glaubwürdigen Abnehmer vorschlagen. Tatsächliche Produkt-Release-Gates gelten; SHIS 1.0 verlangt separat G10-01–07. | RM-09/RM-10/RM-11/RM-18; G10-06/07 |

## Kleines Beispiel (nur Papierprüfung)

Ein lokaler Einzeldatensatz-Editor: Tiefe A/B/C nach tatsächlichem Schreibrisiko wählen (bei Persistenz mindestens B erwägen). TR-01–04, TR-06–08, TR-12–15 einschlägig; TR-05 zumindest für barrierefreie Vorgabe; TR-09 und Auftragsanteil von TR-11 nur bei fehlender Sammel-/Auftragsfunktion N/A; Meldungsanteil und Rücknahme TR-10 je nach Relevanz prüfen. Zwei fiktive Datensätze, veraltete Revision, verlorener Beleg, Tastaturweg. Erwartetes sicheres Verhalten festhalten, Ist-Status OPEN lassen bis geprüft. Kein Produkt-, Übernahme- oder Teilnehmerergebnis behauptet. Bei reiner CLI dieselben Zustands-/Ergebnisregeln ohne Screen-Widgets erwägen.

Weiter: [Produkttransfer-Prioritäten](../guidelines/PRODUCT-TRANSFER.de.md); ausgefüllten Nachweis in Produkt-PR zurückführen und dessen Revision in SDP erst bei Freigabe referenzieren.


**Prüfhinweis (26.12.2026, Vorschlag):** [kritische Zweitprüfung](../decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md) identifiziert Mehrdeutigkeiten in Sammelzeilen und Verhältnismäßigkeit. Prüflistenkandidat und ursprüngliche Evidenz erhalten; vorgeschlagene Trennung der Evidenzergebnisse sowie risikoabhängige Anwendung vor Produktkorrekturen berücksichtigen. Kein neues Pflichtgate.

## SHIS-T03-Präzisierung — vorgeschlagene Anwendung, 27.12.2026

Siehe [PIMS-Befundbehandlung und Transferprüfung](../decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.de.md). TR-01–TR-15 und frühere Ergebnisse als historische Evidenz erhalten. Folgende Teilprüfungen zeigen mögliche Trennungen zusammengesetzter Zeilen, keine neuen Anforderungskennungen oder zweiten Pflichtgates. Nur anwendbare Beobachtungen für tatsächliche Aufgabe wählen; Grund jeder ausgeschlossenen Teilprüfung erfassen. Nicht jede Zeile in eine kleine Produktprüfung kopieren.

| TR | Unabhängig bewertbare Beobachtungen (a, b, c soweit anwendbar) |
|---|---|
| TR-01 | a. Reale Aufgabe, tatsächlicher Umfang, Fähigkeit und Baseline/Nichtänderung bestimmt. b. Grund vorgeschlagener Änderung und kleinste Alternative erfasst. c. Vergleichsnutzen nur bei entsprechender Behauptung geprüft; fehlender Vergleich beweist keine Verbesserung. |
| TR-02 | a. Effektive Identität/Filter/Auswahl und verfügbarer Umfang unterscheidbar. b. Tatsächlicher Status/nächste sichere Aktion und Rückkehrweg wahrheitsgemäß. c. Fall ähnlichen/verdeckten/archivierten Ziels prüft exakten Weg soweit relevant. |
| TR-03 | a. Grenzen von Domänendaten, Entwurf/Revision und Darstellungszustand bestimmt. b. Anwendbares Vorgangsziel/Absicht und Lesegeneration überstehen Kontextwechsel. c. Berechtigungs-/Revisionsprüfungen bleiben beim autoritativen Dienst; tatsächlichen Befehl/Wirkung nachweisen. |
| TR-04 | a. Sichere Ablehnung, bestätigtes Ergebnis, historisch unbekannter und aktuell verifizierter Zustand unterschieden. b. Anwendbarer Vertrag für Klärung/Wiederholung/Kompensation und Stoppumfang beschrieben. c. Vor-/Nach-Wirkung und unabhängigen Lesezugriff/Beleg prüfen; keine blinde Wiederholung oder Scheinerfolg. |
| TR-05 | a. Stabile nutzbare Vorgabe, notwendiger Zugangsweg und Systembarrierefreiheit definiert. b. Anwendbare optionale Präferenzen/Kontext erhalten gleiche autorisierte Fähigkeiten und Reset/Rückfall. c. Tatsächliche Tastatur-/Hilfsmittel-/Skalierungsprüfung separat beobachtet, nicht aus Metadaten abgeleitet. |
| TR-06 | a. Keine unnötige Beobachtung; synthetische Daten und Stoppkriterien soweit angemessen. b. Separate Autorisierung, Einwilligung, Datenfluss und Aufbewahrung bei Personenforschung. c. Evidenz/Grenzen und fehlende unabhängige Aufsicht wahrheitsgemäß festgehalten. |
| TR-07 | a. Ungültige Eingabe und zugängliche Fehlerzuordnung/Korrektur ohne vermeidbaren Verlust. b. Tatsächliche Tastatur/Fokus, Standard-/Alternativwege, sichtbarer nicht nur farblicher Status und anwendbares Layout/Skalierung. c. Konflikt, wartendes Schließen/Cancel und Entwurfs-/Revisionswiederherstellung; Quellcoderisiko nicht mit nicht durchgeführter nativer Prüfung zusammenfassen. |
| TR-08 | a. Alte Erfolge/Fehler, A→B→A, Filter/Reset/Schließen und aktuelle Antwort mit deterministischem Abschluss. b. Exakter Befehl von bestätigter Identität/Absicht über alle unterstützten Wege; unveränderter Nachbar und gültiger aktueller Befehl. c. Antwortverlust vor/nach Wirkung, Neustart oder Neuladen und begrenzte Klärung soweit relevant. |
| TR-09 | a. Falls Stapelaktion angeboten, exakt bestätigte IDs/Revisionen/Umfang über anwendbare Seiten. b. Gemischte Ergebnisse, unveränderte nicht ausgewählte Datensätze und Teil-/unbekannte Wirkungen. c. Fehlt Funktion, nur stapelspezifische Prüfungen N/A; gewöhnliche Umfangs-/Ausgangsregeln gelten weiterhin. |
| TR-10 | a. Ob tatsächlicher Dienst bewusste Wiederholung derselben Absicht unterstützt; andernfalls keine blinde Wiederholung. b. Falls Kompensation/Umkehr angeboten, ursprünglicher Beleg/aktuelle Zulässigkeit, konkurrierende Revision und eigenständige neue Wirkung. c. Fehlt Funktion, nur wiederholungs-/umkehrspezifische Prüfungen N/A; Sicherheit bei unbekanntem Ausgang gilt weiterhin. |
| TR-11 | a. Falls Auftragssteuerung angeboten, Manifest/bestätigter Fortschritt und sichere Pause-/Abbruch-/Fortsetzungsgrenzen. b. Falls versionierte Hinweissteuerung angeboten, Quelle/Umfang/Schwere, alte Bestätigung und getrennte Lösung. c. Auch wenn beide Funktionen fehlen, anwendbare gewöhnliche Status-/Fehler-/Ausgangs-/Klärungsprüfungen bleiben in TR-04/07/08. |
| TR-12 | a. Relevante tatsächliche Dienstberechtigungen, konkurrierende Revisionen, Atomarität/Teilwirkung und unabhängiger Zustand. b. Relevanter Verlust, doppelte Übermittlung, Neustart/Klärung und Beleg/Aufbewahrung. c. Testdaten schützen; positive Persistenzevidenz von ungeprüfter oder negativer Klärung trennen. |
| TR-13 | a. Tatsächlich deklarierter unterstützter Host und Eingabe: manuelle Aufgabe und Tastatur-/Hilfsmittelverhalten. b. Plattformspezifischer Fokus/Sprache/Status, Skalierung/Umbruch/Fenster/Dialog oder Terminalverhalten soweit anwendbar. c. Versionen, Erwartungen, beobachtete Fehler und Grenzen festhalten; Browser-/STA-Metadaten keine native Bedienerevidenz. |
| TR-14 | a. Identische Aufgabe/Fähigkeit/Daten und Nichtänderung/kleinste Alternative; Korrektheit zuerst. b. Auffinden, Korrektur, Rückkehr, Zeit/Einrichtungs-/Wartungsaufwand soweit erforderlich. c. Nutzer-/Belastungs-/Akzeptanzaussage nur mit separat autorisierter geeigneter Methode; Code/DOM/Klickzahl kein empirischer Beweis. |
| TR-15 | a. Evidenz/Grenzen, ungelöste Risiken und reproduzierbare Regression an Revision gebunden. b. Eigentümer-/Prüferbehandlung, sicheres Stoppen/Umfang, tatsächliches Produktgate; keine SHIS-Zertifizierung oder Freigabe impliziert. c. Wiederverwendungsentscheidung erfordert bewiesenen gemeinsamen Vertrag und Wartungsvorteil, nicht nur Konsumentenzahl. |

### Nachweis, Ergebnis und Verhältnismäßigkeit

Einen vorhandenen Prüf- oder PR-Nachweis verwenden. Je gewählte Teilprüfung `anwendbar? / Kriterium / Entwurfsentscheidung / Evidenzmethode und Revision / beobachtetes Ergebnis / Restrisiko / Behandlung und Verantwortlicher` erfassen. Entwurf bestimmt, synthetische technische Verifikation, tatsächliche Produktverifikation, Vergleichs-/Nutzerevidenz und Genehmigung als getrennte Felder erhalten; keine implizite Aufwertung. D/T/L/P/U bezeichnen Methoden (P und T können gemeinsam gelten); N kennzeichnet negative oder ergebnislose Evidenz, keine Minderwertigkeit. PASS oder FAIL für tatsächliche Teilprüfung festhalten; OPEN mit BLOCKED (Umgebung/Autorisierung/Abhängigkeit) oder NOT RUN (noch nicht ausgeführt) und N/A nur bei nachweislich fehlender/nicht anwendbarer Bedingung verwenden. PARTIAL nur als Zusammenfassung einzeln aufgeführter Teilprüfungen; weder Anzahl noch Mittelwert ersetzt ungeklärte folgenreiche Evidenz.

A/B/C sind Prüftiefen, keine Gates oder Projektgrößenklassen. Für einen gewöhnlichen begrenzten Editorablauf ist B Vorgabe; einzelne folgenreiche Identitäts-/Schreib-/Klärungs-/Datenoffenlegungs- oder empirische Teile auf C anheben, wenn tatsächliche Folgen/Ungewissheit dies rechtfertigen. Eine kleine folgenreiche Aktion kann C benötigen; eine harmlose Darstellungsanpassung großer Anwendung A. Mit höchstem anwendbaren Schutz beginnen (Korrektheit, Identität, Berechtigung, Integrität und zugänglicher Abschluss), dann wahrheitsgemäßer Status/Klärung/Kontrolle, anschließend Aufgabeneffizienz, optionale Darstellung und Forschungshypothesen. Kleinste sichere Änderung suchen, kein allgemeiner Umbau. Nicht verfügbarer tatsächlicher Plattformlauf wird nie PASS oder N/A; reproduzierter Engineering-Fehler kann gezielte Korrektur ohne Behauptung besserer Gebrauchstauglichkeit rechtfertigen. SQG kann später genehmigte Gates koordinieren; dieser Kandidat bleibt informative Transferhilfe.
