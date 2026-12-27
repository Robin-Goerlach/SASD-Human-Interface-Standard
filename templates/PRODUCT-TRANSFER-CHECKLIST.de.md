# Produkttransfer-Prüfliste — überarbeiteter RM-18-Kandidat

[English](PRODUCT-TRANSFER-CHECKLIST.md) · [Vorrangordnung](../standard/PRIORITY-AND-TRADEOFFS.de.md) · [RM-18-Integrationsprüfung](../decisions/RM-18-READINESS.de.md) · [Änderungsbegründung](../decisions/SHIS-TRANSFER-REFINEMENT-2026-12-27.de.md)

**Status:** Informative Revision vom 27.12.2026 zur Vorbereitung SHIS-T03. Die [frühere Fassung](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/38f553ca17bdbafca78e2667b989be4877be5242/templates/PRODUCT-TRANSFER-CHECKLIST.de.md) und ihre Ergebnisse bleiben erhalten. TR-01–15 behalten ihren Bezug; lokale Beobachtungs-IDs .a/.b/.c sind keine neuen SHIS-Anforderungen. SHIS-R-Verweise sind Kandidatenspuren, keine normative Zuordnung. Kein zweites Pflicht-Gate und keine Produktänderungsfreigabe. Bestehende [Kurzprüfung](SCREEN-DESIGN-REVIEW.de.md) und [RM-11](../guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) gemeinsam nutzen.

## Auswahl nach Aufgabe und Risiko

- **A – leichtgewichtig:** geringe Folgen, leicht umkehrbar, weitgehend bekannter Ablauf (z. B. lesende CLI-Ausgabe); kurze Prüfung im bestehenden Ticket/PR.
- **B – Arbeitsablauf:** neuer/geänderter Editor, Navigation, Zustand oder normaler begrenzter Schreibvorgang; repräsentative Erfolgs-/Fehler-/Zugangswege, relevantes Produkt/Plattform prüfen.
- **C – höhere Folgen/Unsicherheit:** z. B. Datenverlust, irreversible oder fremde Wirkung, Berechtigungs-/Offenlegungsgrenze, ungewisser folgenreicher Vorgang, Restore oder risikoreiche Automatisierung. Betroffene Szenarien gezielt vertiefen, Dienst-/Domänenverantwortliche und geeignete Nachweise einbeziehen. Personenforschung erfordert unabhängig von A/B/C getrennte Ethikfreigabe; empirische Behauptungen brauchen geeignete Evidenz.

Tiefe pro Aufgabe/Handlung begründen, nicht nach Produktgröße oder allein wegen Speicherung/sensibler Daten. Keine 45 Pflichtprüfungen. Vorhandene revisions- und umfangsgleiche, weiterhin gültige Evidenz wiederverwenden. Bei neuer Evidenz, geändertem Vertrag oder negativen Ergebnissen betroffene Prüfungen erneut öffnen. Keine redundanten Berichte, Widgets oder Architektur allein für die Prüfliste.

## Ein gemeinsames Prüfprotokoll (im bestehenden Produkt-PR)

- Produkt/Revision, SHIS-Revision, Host/Version, Aufgabe, Akteur/Berechtigung, Daten/Umfang, Ausgangslage/Alternativen, bestehende Verpflichtungen:
- A/B/C je betroffenem Szenario, Begründung; Konfliktstufen/-auflösung; Verantwortlicher, Implementierer, Prüfer:
- Je anwendbarem Teilkriterium (bei Bedarf enger nach Pfad aufteilen, z. B. TR-08.b/Menu): erwartete beobachtbare Wirkung und Widerlegung, tatsächlicher Befund, Methode/Befehl/Schritte und Evidenzlink, Grenzen.
- Reviewer-Empfehlung (beibehalten, korrigieren, untersuchen, zurückstellen, ablehnen), Restrisiko, Stopp/Wiederherstellung, Nachprüfung; getrennte Entscheidung der zuständigen Stelle, Datum und Abschlussnachweis:

| Teilkriterium / Szenario | Anwendbarkeit / Grund | Entwurf spezifiziert | Technisch verifiziert | Am tatsächlichen Produkt verifiziert | Vergleich / empirische Validierung (je nach Aussage) | Methode / Evidenz / Grenzen |
|---|---|---|---|---|---|---|
| … | … | … | … | … | … | … |

**Status je Teilkriterium und einschlägiger Prüfebene:** PASS = erwartetes Kriterium tatsächlich auf dieser Ebene belegt; FAIL = beobachtete Abweichung (mit Behandlung); OPEN = fehlender Nachweis, mit BLOCKED (Umgebung/Abhängigkeit) oder NOT RUN (nicht ausgeführt) soweit zutreffend; N/A = begründet nicht anwendbar, vom Prüfer nachvollziehbar. PARTIAL nur als Zusammenfassung benannter Teilstatus, niemals als Ersatz für FAIL/OPEN. Entwurfs-PASS ≠ Produkt-PASS ≠ empirischer Nutzen ≠ Freigabe. Keine Mittelung. Ein bestandener Charakterisierungstest kann einen fachlichen FAIL belegen.

**Evidenz:** D = dokumentarisch/Quellensichtung, T = synthetisch-technisch, L = begrenzte Literatur, P = tatsächliches Produkt, U = empirische Nutzerevidenz; Kombination zulässig (z. B. P/T echte Produktsteuerung mit künstlicher Abhängigkeit). N kennzeichnet negatives/uneindeutiges Ergebnis, keine Evidenzklasse oder Rangfolge. Aus T/DOM kein P/U oder Screenreader-PASS ableiten. Bei zeitabhängiger Prüfung ausdrückliche Beendigung/erwartetes Einschwingen und Positivkontrolle; Timeout bei geforderter Beendigung ist Abweichung, fehlende Ausführungsumgebung BLOCKED. Nicht durch Deaktivieren gültiger Arbeit bestehen.


## Vor Implementierung — Aufgabe und Vertrag

### TR-01

Bezug: SDP-P01/P02/P04/P06; RM-02/RM-06; SHIS-R-001, SHIS-R-013.

- **TR-01.a:** Legitime Aufgabe und erforderliche Ergebnisse; unveränderte Ausgangslage und konkrete Alternativen, einschließlich Nichtstun.
- **TR-01.b:** Gleichwertige Aufgabe/Daten/Fähigkeiten und Gesamtbelastung vergleichen; Umfangsänderungen separat begründen.
- **TR-01.c:** Prüftiefe, Risiken und kleinste ausreichende Änderung bestimmen.

### TR-02

Bezug: SDP-P03/P05; SDP-PAT-01; RM-03/RM-12/RM-14; SHIS-R-002.

- **TR-02.a:** Wirksames Ziel, Zustand, Umfang und nächste sichere Handlung am Entscheidungspunkt, auch bei ähnlichen Namen und Filtern.
- **TR-02.b:** Aussagekräftiger Umfang/Anzahl und Rückweg; keine irreführende Zeilennummer oder unnötige Offenlegung.
- **TR-02.c:** Über anwendbare Zugangswege wahrnehmbar machen.

### TR-03

Bezug: SDP-P07/P08/P10; SDP-PAT-04; RM-05/RM-12/RM-13; SHIS-R-003, SHIS-R-005.

- **TR-03.a:** Stabile Ziel-/Absichtsbindung, Entwurf/Basisrevision und Lesegeneration soweit relevant definieren; veraltete Ergebnisse/Fehler und Navigation.
- **TR-03.b:** Maßgebliche Dienstgrenze für Berechtigungen, Revisionen und Wirkungen statt UI-Autorisierung bestimmen.
- **TR-03.c:** Unterbrechung/Wiederaufnahme und unabhängige sichere Arbeit festlegen; erforderliche Ergebnisse erhalten.

### TR-04

Bezug: SDP-P10/P12; SDP-PAT-03; RM-13–RM-17; SHIS-R-006, SHIS-R-008.

- **TR-04.a:** Maßgeblichen Erfolg, Ablehnung, Konflikt, Teil- und unbekanntes Ergebnis definieren; Zustand und historische Quittung unterscheiden.
- **TR-04.b:** Sichere Wiederherstellung einschließlich begrenzter Einschränkung, Status, Beendigungsnachweis und bewusster neuer Absicht vs. Wiederholung derselben Absicht definieren; keine pauschale Journalpflicht.
- **TR-04.c:** Bei angebotener Rücknahme aktuelle Zulässigkeit und Folgen neuer kompensierender Wirkung definieren.

### TR-05

Bezug: SDP-P09/P10/P13; SDP-PAT-02/05; RM-07/RM-08; SHIS-R-011, SHIS-R-012.

- **TR-05.a:** Stabile nutzbare Voreinstellungen, zugängliche erforderliche Wege und Plattform-/Benutzereinstellungen festlegen.
- **TR-05.b:** Optionale Anpassung/Darstellung begründen und Rücksetzung/Ausweichweg ohne fremden Zustandsverlust definieren.
- **TR-05.c:** Expertenmodus/Dichte/Präferenz ändert berechtigte Fähigkeiten nicht.

### TR-06

Bezug: SDP-P11/P12; [Ethik](../ethics/RESEARCH-ETHICS.de.md); SHIS-R-013, SHIS-R-014.

- **TR-06.a:** Unterscheiden, ob Evidenz für Korrektheit oder Vergleichsaussage benötigt wird; minimale synthetische Daten bevorzugen.
- **TR-06.b:** Bei geplanter Personenforschung Notwendigkeit, getrennte Autorisierung, Einwilligung, Datenfluss, Aufbewahrung und Stopp klären; keine verdeckte Beobachtung/Bewertung; unabhängige Aufsicht fehlt.
- **TR-06.c:** Umfang und Grenzen dokumentieren; keine Teilnehmerdurchführung vor Freigabe.

## Vor Merge — Implementierung und Fehlerfälle

### TR-07

Bezug: SDP-PAT-02/03/04; RM-02/RM-04/RM-05/RM-07; SHIS-R-004, SHIS-R-005, SHIS-R-011.

- **TR-07.a:** Gültige zugängliche Wege prüfen (Tastatur/Fokus, Beschriftung/Status nicht allein durch Farbe, relevante Standard-/Alternativbefehle); Handlung funktioniert weiterhin.
- **TR-07.b:** Ungültige Eingabe ablehnen und über unterstützten Weg korrigieren, auch versteckte/eingeklappte Fehler; gültige Arbeit erhalten.
- **TR-07.c:** Unterbrechung/Wiederaufnahme, konkurrierende Revision und relevante Skalierung/Umbruch/Systemfarben prüfen; kein stilles Überschreiben.

### TR-08

Bezug: SDP-PAT-01/04; RM-12/RM-13; INT-01–04; SHIS-R-003, SHIS-R-006.

- **TR-08.a:** Bei ähnlichen Zielen erfolgreiche und fehlerhafte Leseresultate umordnen; A→B→A, Filter, Rücksetzen/Schließen und aktuelle Fehlerbehebung soweit relevant. Belegte Beendigung abwarten, nicht nur leeres Element nach Wartezeit.
- **TR-08.b:** Ziel vor Auslösen und während laufender Handlung wechseln; alle relevanten Wege, genaue ID/Revision/Wirkung und unberührte Nachbarn sowie weiterhin gültige Handlung verifizieren.
- **TR-08.c:** Verlorene Antwort vor/nach Wirkung und Neuladen soweit relevant prüfen; wahrheitsgemäßen Zustand, begrenzte Einschränkung und unabhängige sichere Arbeit verifizieren.

### TR-09

Bezug: RM-14/RM-15; INT-05; SHIS-R-007.

- **TR-09.a:** Bei Stapelaktion offengelegte ausgewählte IDs/Revisionen über relevante Seiten und unveränderte nicht gewählte Objekte verifizieren.
- **TR-09.b:** Filter/Umfang/Revision/Vorschau ändern; gültiges Auslösen nur für bestätigten Umfang, kein Pflicht-Widget.
- **TR-09.c:** Soweit möglich gemischte Ergebnisse prüfen; bestätigt/abgelehnt/konfliktbehaftet/nicht ausgeführt/unbekannt unterscheiden, keine blinde Wiederholung oder Rücknahme.

### TR-10

Bezug: RM-13/RM-15; INT-06/07/09; SHIS-R-006, SHIS-R-008.

- **TR-10.a:** Bei ungewisser folgenreicher Wirkung blinde Wiederholung mit neuer Absicht verhindern; begrenzte Wiederherstellung und neue bewusste Absicht erst nach unabhängiger Beendigungsfeststellung und gültigem aktuellem Zustand prüfen, ohne historische Unsicherheit umzudeuten.
- **TR-10.b:** Bei angebotener Wiederholung derselben Absicht echten Dienstvertrag unabhängig verifizieren, einschließlich doppelter Wirkungen und Neustartgrenzen.
- **TR-10.c:** Bei angebotener Kompensation passende bestätigte ursprüngliche Wirkung, aktuelle Zulässigkeit/Revision, konkurrierende Änderung und neue Wirkung/Quittung prüfen; keine erfundene Rücknahme.

### TR-11

Bezug: RM-16/RM-17; INT-07–10; SHIS-R-009, SHIS-R-010.

- **TR-11.a:** Bei relevanter länger laufender Arbeit korrekten bekannten/unbekannten Fortschritt und tatsächliche Unterbrechungsgrenzen prüfen, auch wenn nicht abbrechbar.
- **TR-11.b:** Bei angebotener Unterbrechung/Wiederaufnahme einer Aufgabe zugesagtes Manifest/Umfang, Grenzen, getrennte Ergebnisse, Klärung und sichere Wiederaufnahme prüfen; abgebrochen ist nicht rückgängig.
- **TR-11.c:** Bei relevantem Status/Hinweisen Zustand/Umfang, zugängliche Korrektur/Rückweg prüfen; bei angebotener Versionierung/Quittierung/Deduplizierung/Löschung veraltetes/aktuelles Verhalten prüfen; Wegklicken klärt keine Domänenhandlung.

### TR-12

Bezug: RM-05/RM-12–RM-17; Nachweis P erforderlich; SHIS-R-005, SHIS-R-006.

- **TR-12.a:** Tatsächliche risikorelevante Produkt-/Dienstgrenzen prüfen: verweigerte Berechtigung, konkurrierende Revision, Transportverlust, Neustart, Doppelauslösung, Wiederherstellung/Speichergeneration, atomare oder zugesagte Teilwirkung.
- **TR-12.b:** Maßgebliche Wirkung und unberührte Objekte unabhängig verifizieren; Quittung/Journal/Audit/Aufbewahrung nur nach tatsächlichem Vertrag, keine universelle Architektur.
- **TR-12.c:** Fixture-/Quellenevidenz von tatsächlicher Produktevidenz trennen; Daten schützen, Testbeendigung, Positivkontrollen und Grenzen dokumentieren.

## Vor Release — tatsächliche Plattform und Verantwortung

### TR-13

Bezug: RM-04/RM-05/RM-07; G10-04; SHIS-R-011.

- **TR-13.a:** Auf tatsächlichem unterstütztem Host notwendige Tastatur-/Eingabe- und zugängliche Ausgabe-/Assistenzwege erproben; echten Screenreader soweit relevant, Versionen, Schritte, Fokus/Sprache/Status dokumentieren.
- **TR-13.b:** Relevante native Fenster/Skalierung/Dialoge/Tastenkürzel oder Web-Umbruch/Semantik prüfen; DOM-Abbild allein unzureichend.
- **TR-13.c:** Bei CLI/TUI relevante Terminal-/Ein-/Ausgabe, Status/Exitcodes, Korrektur und tatsächlichen Assistenzweg prüfen; keine GUI-Pflicht.

### TR-14

Bezug: H-C01–H-C09; RM-06/RM-08; G10-03/05; SHIS-R-001, SHIS-R-013.

- **TR-14.a:** Vermeidbare Gesamtbelastung gleichwertiger Abläufe einschließlich Auffinden, Korrektur, Rückweg, Lernen und Wiederaufnahme vergleichen; Nutzen nicht allein aus Klicks/Komponenten ableiten.
- **TR-14.b:** Negative Ergebnisse, Einrichtungs-/Wartungsaufwand und Grenzen festhalten; keine empirische Behauptung aus technischer Evidenz.
- **TR-14.c:** Erfordert Nutzeraussage Teilnehmerevidenz, getrennt autorisierte geeignete Methode nutzen oder Aussage offen lassen.

### TR-15

Bezug: RM-09/RM-10/RM-11/RM-18; G10-06/07; SHIS-R-013.

- **TR-15.a:** Tatsächliche Verifizierung, Lücken, Ausnahmen und Restrisiken dokumentieren; betroffenen unsicheren/unzugänglichen/fälschlich erfolgreichen Pfad nicht empfehlen.
- **TR-15.b:** Reproduzierbare Regression, Wartungsverantwortung und verhältnismäßige Wiederverwendung: mehr als ein glaubwürdiger Verbraucher ist Vorauswahl, kein Beleg gemeinsamen Vertrags/Nettonutzens.
- **TR-15.c:** Prüferempfehlung und Entscheidung des Verantwortlichen trennen; bestehende Produkt-Gates anwenden, SHIS G10-01–07 getrennt; keine Gesamtpunktzahl oder Aufhebung von Verpflichtungen.


## Kurzer Papier-Probelauf (kein Produktnachweis)

Begrenzter lokaler Editor (B); Restore mit möglichem Verlust zwischenzeitlicher Arbeit separat C. TR-08.a/b für verzögerte Antworten anwendbar, bis tatsächlicher Test OPEN; TR-10.a bei ungewisser Wirkung anwendbar, auch ohne Replay (TR-10.b begründet N/A) oder Kompensation (TR-10.c N/A). Fehlen Stapelfunktionen, TR-09 N/A; fehlende Unterbrechungsfunktion macht nur TR-11.b N/A, nicht automatisch Status/Fehler .a/.c. TR-13.a bei notwendigem tatsächlichen Screenreader-Test ohne Host OPEN/BLOCKED. TR-06.b ohne Personenforschung N/A, Evidenzgrenzen .a/.c bleiben. Keine allgemeine Journal-/Bestätigungsdialogpflicht. Eine kleine nur lesende CLI (A) nutzt lediglich relevante Teilkriterien, z. B. Aufgabe, Umfang, Text-/Fehlerausgabe, tatsächlichen Terminalweg und begrenzte Entscheidung. Eine neue positive Nutzeraussage bleibt ohne passende Evidenz offen; keine Studie zur bloßen Korrekturpflicht.

**Abschluss:** Betroffene folgenschwere Fehler, falscher Erfolg oder unzugängliche notwendige Handlung verhindern eine positive Empfehlung für diesen Umfang; ungenügende Evidenz bleibt offen, nicht automatisch Produktfehler. Ausnahmen nur durch zuständige Produktverantwortung innerhalb bestehender Verpflichtungen. Unabhängige sichere Arbeit nicht grundlos sperren. Negative Evidenz kann eine ehrliche informative SHIS-Publikation mit dokumentierter Behandlung unterstützen; G10-04 und andere offene Gates bleiben unverändert, Produkt- und SHIS-Entscheidung getrennt.

Weiter: [Produkttransfer](../guidelines/PRODUCT-TRANSFER.de.md). Historische Befunde, einschließlich [kritischer Zweitprüfung](../decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md), nicht umetikettieren; neue Protokolle mit Revision ergänzen.

**SHIS-T03-PIMS-Anwendung (2026-12-27):** [Begrenzte Befundbehandlung und Transferprüfung](../decisions/SHIS-T03-PIMS-DISPOSITION-2026-12-27.de.md). Keine Produktautorisierung oder normative Übernahme.

**SHIS-T04-Auswahlhilfe (27.12.2026):** [Profile](../standard/PROFILES.de.md) konkretisieren die Auswahl von Szenarien und tatsächlichen Zugangspfaden, [Governance](../standard/GOVERNANCE.de.md) die Zuständigkeit und spätere Übergabe. SHIS-Prüftiefe A/B/C ist unabhängig vom vorgeschlagenen SQG-Gatezeitpunkt A/B/C; keine neue Pflichtprüfung, normative Übernahme oder Produktautorisierung. Bestehende TR-01–15 und ihre 45 Teilprüfungen unverändert.
