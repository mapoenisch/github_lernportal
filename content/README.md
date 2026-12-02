# Lernportal-Erweiterungen

`continuation.json` enthält die 25 zusätzlichen Lektionen aus Modul 2 (2.5.1–2.5.4 Bedarfsanalyse Deep Dive, 2.6.3 Recap Lead Management sowie 2.7.6 bis 2.9.5) mit je vier Quizfragen. Der bestehende Aufbau bleibt erhalten. `quiz-sources.json` nennt die fachlichen Unterrichtsquellen.

In `ihk-certification.json` stehen die 13 Lektionen zu Modul 3 (IHK-Zertifizierung, 3.2.1–3.2.13, gruppiert nach den drei Prüfungswochen) mit je vier Abschnitten, Recap mit Übung und vier Quizfragen sowie ein Kompaktabschnitt. Die LeadPilot-Lösungen, One-Pager und Pitch-Decks liegen unter `assets/leadpilot/lektionen/3.2.*`.

In `job-preparation.json` stehen alle 15 Lektionen zu Modul 4. Jede Lektion behandelt vier Themen mit je einer Quizfrage und schließt mit einer Übung. Die vier Einträge unter `compact` erweitern die Übersicht um die Vertiefungen aus 2.7 bis 2.9 und um die drei Themenbereiche aus Modul 4.

Quizfragen beziehen sich auf den Lehrstoff und die Anwendung der Konzepte. Marcs abgegebene Lösungen, Pitchdeck-Zahlen und Portalnummern sind kein Prüfungsstoff. Die beiden Pitch-Abschlüsse wiederholen die vorangegangenen Fachthemen. Zu 2.8.5 liegt nur das Task Sheet mit Feedback und Reflexion vor.

Nach Inhaltsänderungen im Projektordner ausführen:

```sh
python3 scripts/extend_portal.py
node tests/verify-portal.cjs
```

Der Builder ersetzt den markierten Fortsetzungsblock in `content/portal-content.js` und die zugehörigen Quizdaten. Er erzeugt `index.html` direkt aus der DC-Quelle und `Lernportal-offline.html` aus derselben Vorlage, dem lokalen Loader und den darin angegebenen Ressourcen. Beide Einstiege lassen sich neu erzeugen, wenn die Eingabedateien vorhanden sind. Der Builder berechnet und schreibt alle Ausgaben zuerst in einen temporären Ordner. Die Tests vergleichen das Offline-Bundle mit den aktuellen Quell- und Laufzeitdateien.

Das Kunden-Pitchdeck liegt als PDF vor. Die Dateien zum Team-Pitch und das Pitch-Cockpit befinden sich ebenfalls unter `assets/leadpilot/pitch/`. Weitere LeadPilot-Unterlagen sind unter `assets/leadpilot/lektionen/` den jeweiligen Lektionen zugeordnet. Office-Dateien öffnen als Download. HTML-Hilfsmittel wie das Pitch-Cockpit öffnen eigenständig. Lektionen und Quizdaten sind in den HTML-Bundles eingebettet. Die DBA-Originalunterlagen sind lokal außerhalb des Repositorys archiviert.

Für die Offline-Nutzung öffne `Lernportal-offline.html` oder `index.html` aus dem vollständigen Checkout. Lege den Ordner `assets/` und für den Zertifizierungstrainer auch `zertifizierungstrainer/` daneben. Die früheren HTML-Dateinamen leiten auf die aktuelle Datei weiter. Die DC-Quelle verwendet die lokalen Laufzeit- und Schriftdateien unter `assets/vendor/`.
