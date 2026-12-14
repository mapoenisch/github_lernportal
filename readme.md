# DBA Lernportal und Zertifizierungstrainer

Das Lernportal begleitet die Weiterbildung zum Digital Sales Manager im DBA Batch 8. Du kannst Lektionen nacharbeiten, mit Wissenschecks üben und im angeschlossenen Zertifizierungstrainer gezielt Begriffe für die Prüfung wiederholen.

[Zum Lernportal](https://mapoenisch.github.io/github_lernportal/) · [Direkt zum Zertifizierungstrainer](https://mapoenisch.github.io/github_lernportal/zertifizierungstrainer/)

![Startseite des Lernportals mit Lernpfad, Modulen und Zertifizierungstrainern](screenshots/startseite.png)

Die Startseite führt als Lernpfad durch die Module und verlinkt darunter die App-Einstiege. In der Seitenleiste sind die Lektionen nach Modulen und Themen gruppiert, der **IHK-Zertifizierungstrainer** und der **Salesforce-Zertifizierungstrainer** stehen am Ende. Auf schmalen Bildschirmen öffnest du die Seitenleiste über **Lektionen**. Die Online-Links führen zum jeweils veröffentlichten Stand.

## Lernportal

| Bereich | Inhalt |
| --- | --- |
| Modul 1 · Einführung Digital Sales | 24 Lektionen, unter anderem zu SaaS, B2B-Einkauf, Vertriebsrollen und Selbstorganisation |
| Modul 2 · Spezialisierung digitale Sales Tools | 72 Lektionen, unter anderem zu Lead Management, Reporting, Bedarfsanalyse, Key Account Management, Customer Support und Pitch |
| Modul 3 · IHK-Zertifizierung | 13 Lektionen zur Prüfungsvorbereitung, verknüpft mit dem IHK-Zertifizierungstrainer |
| Modul 4 · Arbeitsmarktvorbereitung | 15 Lektionen zu Sales-Rollen, Lebenslauf, Stellenanzeigen und Bewerbungsgesprächen |
| HubSpot | 15 Einträge mit Übungen und Klickpfaden zu CRM, Workflows, Reporting und Kundenbetreuung |
| LeadPilot | Fiktives Unternehmensprojekt mit Dashboard, Landingpage, Kunden- und Team-Pitch sowie eigenen Projektdateien |
| Kompakt und Glossar | 18 Themenübersichten und ein Glossar mit Definitionen, Modellen und Kennzahlen |

Die Suche durchsucht Lektionen, HubSpot, LeadPilot, Kompaktübersichten und Glossar. Sie findet Begriffe auch ohne Umlaute. Mit den Pfeiltasten wählst du einen Treffer aus, **Enter** öffnet den ausgewählten Treffer (ohne Auswahl den ersten). **Escape** leert die Suche. Die Adresse der geöffneten Lektion kannst du kopieren und teilen.

Du kannst Lektionen als erledigt markieren und deinen Fortschritt in der Seitenleiste sehen. Für 120 Einträge sind insgesamt 428 Quizfragen hinterlegt. Die Wissenschecks zeigen nach der Abgabe die Auswertung und speichern das letzte Ergebnis pro Lektion. Über **Quiz wiederholen** startest du einen neuen Versuch. Die Smarketing-Vorschau hat im Portal eine eigene Schließen-Schaltfläche. Das Pitch-Cockpit öffnet sich als eigene Seite, damit es seine Entwürfe speichern kann.

## Zertifizierungstrainer

Der Trainer deckt **139 Begriffe in 11 Kategorien** ab. Der Fragenbestand umfasst **598 Aufgaben**. Die App kennzeichnet die Herkunft der 24 Originalfragen, 117 Übungsfragen und 457 redaktionell ergänzten Fragen. Geübt werden Definition, Abgrenzung und Anwendung.

| Modus | Ablauf |
| --- | --- |
| **7-Tage-Sprint** | 14 Lektionen in einer festen Reihenfolge. Neue Begriffe und Wiederholungen sind in zehn Gruppen organisiert. Der Zweitcheck folgt regulär mit zwei Tagen Abstand. Am Ende steht ein Prüfungscheck mit Fallfragen. |
| **Adaptiver 3-Wochen-Trainer** | Zwei Lernfenster pro Tag. Fällige Wiederholungen, unsichere Begriffe und offene Erstabrufe bestimmen die Reihenfolge. Bei zwei vollständigen Nachweisen liegen mindestens drei Tage zwischen den Antworten. |

1. Beantworte die offene Frage laut oder halte deine Antwort in Stichworten fest.
2. Öffne **Antwort prüfen**. Vergleiche deine Antwort mit der Musterantwort und hake die genannten Pflichtmerkmale ab. Die App leitet daraus „vollständig“, „teilweise“ oder „falsch“ ab.
3. Bearbeite bei Bedarf eine Kurzkorrektur als Lückentext, Auswahlfrage oder Wahr/Falsch-Aufgabe. Eine Erklärung nach einem Hinweis zählt als Übung.
4. Nutze **Fahrplan** für die nächste Lektion, **Begriffe** für Definitionen und den Verlauf, **Lücken** für unsichere Themen und **Bilanz** für den Stand deines Durchlaufs.

Für einen Nachweis beantwortest du eine Definitions- oder Abgrenzungsfrage eigenständig. Der Trainer bestätigt einen Begriff nach zwei vollständigen Nachweisen an verschiedenen Tagen mit dem Abstand des gewählten Modus. Anwendungsfragen wertet die Bilanz separat aus. Eine versehentliche Bewertung kannst du über **Letzte Bewertung korrigieren** zurücknehmen. Für die Selbstbewertung gibt es die Tastenkürzel **1–9** und **Strg/⌘ + Enter**.

### Lernstand sichern

Portal und Trainer speichern den Lernstand im jeweiligen Browserprofil. Die beiden Apps verwenden getrennte Speicher. Für einen Browser- oder Gerätewechsel kannst du die JSON-Sicherung im Portal unter **Lernstand sichern** und im Trainer unter **Bilanz** exportieren und wieder importieren. Beide Importe prüfen die Datei und fragen vor dem Ersetzen nach. Das Portal meldet den Import erst als erfolgreich, wenn der Lernstand gespeichert ist, und lehnt unvollständige Dateien ab, statt fehlende Quizdaten stillschweigend zu überspringen. Der Trainer sichert den vorherigen Stand und bietet bei beschädigten Daten die Wiederherstellung aus einer gültigen Sicherung an.

Beendete Durchläufe kannst du auf der Startseite wieder aufnehmen oder nach Bestätigung aus dem Browser entfernen. Sichere sie bei Bedarf vorher als JSON. Bei Änderungen in einem anderen Tab lädt der Trainer den neueren Stand. Stichworte und Lückentextentwürfe überstehen einen Reload im selben Tab. Synchronisierte Schreibzugriffe nutzen Web Locks, wenn der Browser die API für die aktuelle Adresse bereitstellt. Verwende für Mehrtab-Nutzung GitHub Pages über HTTPS oder lokal die Loopback-Adresse.

## Salesforce-Zertifizierungstrainer

Der Trainer bietet einen Zwölf-Wochen-Lernplan für Salesforce Certified Platform Foundations, Platform Administrator oder beide Zertifikate im Kombi-Pfad. Er enthält Wiederholungen, ein Glossar, Mini-Prüfungen und Übungen zum englischen Leseverständnis. Deinen Salesforce-Lernstand kannst du in den **Einstellungen** als JSON exportieren und importieren.

Wenn du von der eigenständigen App zum Lernportal wechselst, exportiere den Lernstand an der bisherigen Adresse. Öffne den Salesforce-Trainer im Lernportal, wähle deinen Lernpfad und importiere dort die JSON-Datei unter **Einstellungen**. Dein Lernstand ist an die Browseradresse gebunden.

Die Portalkopie stammt aus dem eigenständigen [Salesforce-Repository](https://github.com/mapoenisch/salesforce-zertifizierungs-app) vom Commit `3c0d070de448138e6b821c53d8990e4a55e23b08`. Sie ergänzt einen Rücklink zum Portal. Dashboard und Fortschritt verwenden einen kompakten Lernindex. Die vollständigen Aufgaben lädt der Trainer beim Aufruf einer Detailansicht.

## Lokal starten

Entpacke oder klone das Repository und öffne `index.html`. Die Seite lädt die Laufzeit und Schriften aus `assets/` und Zusatzmaterialien beim Öffnen. Alternativ bündelt `Lernportal-offline.html` die Kernanwendung, Quizdaten, Schriften und ausgewählte Projektdateien in einer Datei. Für weitere Projektanhänge und den Trainer brauchst du daneben die Ordner `assets/` und `zertifizierungstrainer/`. Die alten HTML-Einstiege leiten weiter.

Für eine feste lokale Adresse, unter der dein Browser den Lernstand wiederfindet, starte im Projektordner einen einfachen HTTP-Server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Öffne [das lokale Lernportal](http://127.0.0.1:8000/), [den IHK-Trainer](http://127.0.0.1:8000/zertifizierungstrainer/) oder [den Salesforce-Trainer](http://127.0.0.1:8000/salesforce-zertifizierungstrainer/). Der Salesforce-Trainer benötigt den lokalen HTTP-Start, damit der Browser seine Module und JSON-Daten laden kann. Alle drei Anwendungen laufen lokal ohne Internetverbindung, Anmeldung oder Backend. Die DBA-Originalunterlagen liegen außerhalb des Repositorys.

## Inhalte pflegen und prüfen

| Pfad | Aufgabe |
| --- | --- |
| `Lernportal.dc.html` und `content/` | Portalquelle, ergänzte Lektionen, Quiz- und Glossardaten |
| `index.html` | Webstart mit lokal geladenen Ressourcen |
| `Lernportal-offline.html` | Gebündelter Offline-Einstieg |
| `zertifizierungstrainer/` | Eigenständige App mit Lernlogik, Datenbestand und lokalen Schriften |
| `salesforce-zertifizierungstrainer/` | Lokale Kopie der Salesforce-App mit Lernlogik und Datenbestand |
| `assets/leadpilot/` | Eigene Dateien zum LeadPilot-Projekt |

Nach Änderungen an der Portalquelle, den Inhaltsdaten oder der Runtime erzeugst du Webstart und Offline-Datei gemeinsam. Die Browserprüfung startet einen temporären Loopback-Server und prüft auch die fünf gebauten Designvorschauen.

Nach Änderungen an den Salesforce-Aufgaben aktualisierst du den Lernindex mit `node scripts/build-salesforce-index.mjs`. `npm test` prüft die Aktualität des Index und führt die Salesforce-Logiktests gegen die Portalkopie aus. Die Browserprüfung speichert eine Mini-Prüfung und vergleicht den importierten Lernstand in einem frischen Browserprofil nach dem Neuladen.

```sh
python3 scripts/extend_portal.py
npm ci
npm test
npm run build:design
npx playwright install chromium
npm run test:browser
```

Der Trainer-Datenbuild benötigt die lokale Excel-Quelle und die fest versionierten Python-Abhängigkeiten. Die synthetische Test-Arbeitsmappe prüft den Neubau ohne die Originalquelle.

```sh
python3 -m pip install -r zertifizierungstrainer/tools/requirements.txt
python3 zertifizierungstrainer/tools/verify_build.py
python3 zertifizierungstrainer/tools/build_data.py /pfad/zur/quelle.xlsx
```

Trainer-Sicherungen verwenden Formatversion 1 und unterstützen bisherige Dateien ohne Versionsfeld. Der Import erhält ältere Bewertungen, wenn sich Fragen-IDs geändert haben. Wenn dadurch die laufende Aufgabe nicht mehr geladen werden kann, benennt die App beim Import die betroffenen Lektionen und setzt ihre Sitzung zurück. Die Importgrenze beträgt 4 MB. Eine vollständig gelungene eigenständige Kontrolle verschiebt die Fälligkeit um sechs Tage. Nach der letzten Sprint-Lektion bleiben fällige Zweitchecks über den Nachholblock erreichbar.

## Auslieferung und Anhänge

`python3 scripts/package_pages.py dist/pages` erstellt ein lokales Produktpaket aus der Dateiliste in `scripts/pages-files.txt`. Der Workflow veröffentlicht dieses Paket nach bestandenen Prüfungen auf `main`. Prüfe bei neuen Inhalten die Dateiliste und die Nutzungsrechte. Drittanbieterhinweise stehen bei den jeweiligen Abhängigkeiten.

Smarketing, das Unternehmensdashboard und die Landingpage sind für eingebettete Skriptvorschauen freigegeben. Die Vorschauen laufen in Frames ohne Zugriff auf den Ursprung des Portals. Ergänze aktive HTML-Vorschauen nur nach Prüfung ihrer Skripte, Netzwerkzugriffe und benötigten Browserrechte. Das Pitch-Cockpit und weitere HTML-Anhänge öffnen eigenständig. Das SLA-Rechenbeispiel in der Smarketing-Infografik läuft lokal.

[Hinweise zum Portal-Build](content/README.md) · [Trainerkonzept](PRODUCT.md) · [Designleitfaden des Lernportals](docs/designsystem-lernportal.md) · [Trainer-Design](zertifizierungstrainer/DESIGN.md)
