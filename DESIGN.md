---
name: DBA Lernportal
description: Kursportal für Batch 8 der Digital Sales Academy – dunkle Navigationsleiste, helles Lesepapier, Petrol als Leitfarbe, Koralle als Akzent.
colors:
  night: "#14161C"
  side-text: "#AEB3BE"
  side-label: "#C7CAD2"
  side-strong: "#F1F2F4"
  side-subtle: "#9AA0AC"
  side-muted: "#8C92A0"
  ink: "#14171E"
  ink-2: "#1A1D24"
  ink-soft: "#565C69"
  ink-muted: "#656A77"
  paper: "#F5F4F0"
  paper-2: "#FAF9F6"
  paper-3: "#F3F1EC"
  line: "#E4E1D9"
  line-soft: "#EDEAE3"
  teal: "#22707B"
  teal-deep: "#123E45"
  teal-light: "#7FC7B9"
  teal-pale: "#A8DCD1"
  teal-tint: "#EAF4F1"
  coral: "#E4694B"
  coral-ink: "#B4472D"
  green-ink: "#17704A"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "42px"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  pill: "99px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "18px"
  lg: "28px"
  xl: "40px"
---

# Design System: DBA Lernportal

## Overview

Ein Arbeitsportal (Modus Operate/Read): Lernende springen über eine dunkle, dichte Kursnavigation links in ruhige, helle Lektionsseiten. Die Navigation ist ein Werkzeug, die Lektion ist zum Lesen da. Charakter entsteht über Petrol und Koralle, die Archivo-Überschriften und farbcodierte Themengruppen auf der Startübersicht – nicht über Effekte.

Der Zertifizierungstrainer (`zertifizierungstrainer/`) hat bewusst eine eigene Welt (Aushangfahrplan, Gelb/Schwarz, Barlow) mit eigener `DESIGN.md`. Beide Systeme nicht vermischen.

## Colors

Alle Farben liegen als CSS-Variablen `--dba-<token>` in `:root` von `Lernportal.dc.html`. Neue Stile verwenden die Variablen, keine Hex-Werte.

- **Dunkle Seitenleiste:** `night` als Fläche. Text in `side-strong` (aktiv/Überschrift), `side-label`, `side-text` (Standard), `side-subtle` und `side-muted` (Nummern, Pfeile, Metadaten). `side-muted` ist die hellste noch zulässige Abstufung (≥ 5:1 auf `night`).
- **Helle Inhaltsfläche:** `paper`, `paper-2`, `paper-3` und Weiß als Flächen; Text in `ink`, `ink-2`, `ink-soft`, `ink-muted`. `ink-muted` ist das hellste Grau für Text auf Papier (≥ 4,9:1) – auch für Platzhalter.
- **Petrol:** `teal` für Fokusringe, Links und aktive Zustände; `teal-deep` für dunkle Blöcke; `teal-light` nur auf dunklem Grund, `teal-pale` für Text auf Petrol-Verläufen.
- **Koralle:** `coral` als Fläche und Akzent auf dunklem Grund. Text auf hellem Grund und weißer Text auf Koralle nutzen immer `coral-ink` – `coral` selbst erreicht dort keine 4,5:1.
- **Themen-Töne** (teal, accent, red, green, amber, plum, sky, rose) für Inhaltskarten sind zentral in `styleCard()` als Tabelle definiert; dort pflegen, nicht verstreut.

## Typography

Archivo (Überschriften, Labels, Zahlen) und Public Sans (Fließtext, UI-Text), beide lokal unter `assets/vendor/portal-fonts/`. Funktionstext nie unter 11 px; Sidebar-Pfeile 12 px, Lektionsnummern 11,5 px. Versal-Labels nur kurz und mit Laufweite ≤ 0,14em, Fließtext ohne Sperrung.

## Layout

Zweispaltig: Seitenleiste 320 px fest, Inhalt flexibel mit `max-width` 900–960 px. Unter 900 px wird die Seitenleiste zum Drawer (mit Scrim, Fokus-Rückgabe), unter 700 px wird die Startübersicht einspaltig. Keine horizontale Überbreite bis 320 px.

## Elevation & Depth

Flach. Tiefe über Flächenwechsel (Nacht → Papier → Weiß) und 1-px-Linien in `line`. Schatten nur für schwebende Ebenen (Suchergebnisse, Overlay) mit Versatz und weicher Unschärfe.

## Shapes

Radien 8 px (Navigation, kleine Buttons), 11–12 px (Felder, Buttons), 14–16 px (Karten, Tabellen), 20 px (große Aufgabenblöcke), Pillen für Status-Chips.

## Components

- **Fokus:** `.portal-shell :focus-visible` – 2 px `teal`, Offset 3 px; in Seitenleiste und Overlay `teal-light`. Keine Inline-Stile mit `outline:none`.
- **Suchfeld:** 40 px hoch, Rahmen `line`, Fokus zusätzlich Rahmen in `teal`.
- **Navigationszeilen:** Buttons mit `aria-expanded`, Häkchen-Kästchen 16 px in Akzentfarbe.
- **Lernstand sichern** (`.portal-backup`): Bedienelemente mindestens 32 px hoch.
- **Quiz:** Radiogruppen in `fieldset`/`legend`, Auswertung bekommt nach dem Absenden den Fokus.

## Do's and Don'ts

- **Do:** Farben über `var(--dba-…)` setzen; neue Kombinationen vorher auf 4,5:1 prüfen.
- **Do:** `prefers-reduced-motion` respektieren (Übergänge aus, Zustandswechsel bleiben sichtbar).
- **Don't:** `coral` oder Grautöne heller als `ink-muted` als Text auf Papier.
- **Don't:** Gestaltung des Zertifizierungstrainers ins Portal übernehmen oder umgekehrt.
