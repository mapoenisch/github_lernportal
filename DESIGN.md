---
name: DBA Lernportal
description: Kursportal für Batch 8 der Digital Sales Academy – dunkle Navigationsleiste, helles Lesepapier, Petrol als Leitfarbe, Koralle als Akzent.
colors:
  ink: "#14171E"
  ink-2: "#1A1D24"
  ink-soft: "#565C69"
  ink-muted: "#656A77"
  line: "#E4E1D9"
  line-soft: "#EDEAE3"
  paper: "#F5F4F0"
  paper-2: "#FAF9F6"
  paper-3: "#F3F1EC"
  night: "#14161C"
  side-text: "#AEB3BE"
  side-strong: "#F1F2F4"
  side-label: "#C7CAD2"
  side-subtle: "#9AA0AC"
  side-muted: "#8C92A0"
  teal: "#22707B"
  teal-deep: "#123E45"
  teal-light: "#7FC7B9"
  teal-pale: "#A8DCD1"
  teal-tint: "#EAF4F1"
  coral: "#E4694B"
  coral-ink: "#B4472D"
  green-ink: "#17704A"
  white: "#FFFFFF"
  line-strong: "#C9C6BE"
  teal-mid: "#1B5560"
  teal-night: "#0E3138"
  teal-wash: "#F0F6F4"
  teal-line: "#CFE6E0"
  coral-wash: "#FBF2EE"
  coral-tint: "#FAE7DF"
  coral-line: "#F1CDBF"
  red: "#B0352A"
  red-ink: "#7A2E22"
  red-wash: "#FBEBE8"
  red-tint: "#F8E1DC"
  red-line: "#EFC4BC"
  green-wash: "#EAF6EF"
  green-tint: "#E6F1E2"
  green-line: "#BFE3CE"
  amber-ink: "#7A5B0C"
  amber-wash: "#FBF3E4"
  amber-tint: "#F7ECD2"
  amber-line: "#EAD9AE"
  plum: "#7C5680"
  plum-wash: "#F4EEF4"
  plum-tint: "#EEE2EE"
  plum-line: "#E4D6E4"
  sky: "#2B5A96"
  sky-wash: "#EAF1F8"
  sky-tint: "#DEEAF6"
  sky-line: "#CFDEED"
  rose: "#963F51"
  rose-wash: "#F7EDEF"
  rose-tint: "#F1DEE2"
  rose-line: "#EAD3D8"
  slate: "#33415C"
  slate-deep: "#2A374E"
  slate-light: "#A9B6D4"
  slate-pale: "#C3CBDD"
  slate-wash: "#EEF1F6"
  slate-line: "#D7DEE9"
  crm: "#FF5C35"
  trainer-yellow: "#FFD400"
  trainer-ink: "#111111"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "42px"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Archivo, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "Archivo, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.3
  lead:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body-lg:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
  ui-sm:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  meta:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.35
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "20px"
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
- **Themen-Töne:** Jede Tonfamilie hat dieselben Stufen – Vollton (`teal`, `red`, `green-ink`, `amber-ink`, `plum`, `sky`, `rose`, `slate`, `coral-ink`), `-wash` (Kartenfläche), `-tint` (Chips, Kopfzeilen), `-line` (1-px-Rahmen); Rot hat zusätzlich `red-ink` für Hinweistext. Jeder Vollton erreicht ≥ 4,5:1 auf seiner `-tint`- und `-wash`-Stufe. Die Tabellen in `styleCard()` und die Startgruppen (`data-tone`) verweisen nur auf diese Variablen; Hover-Flächen entstehen per `color-mix()` aus Ton und Fläche.
- **Fremdmarken:** `crm` (Hintergrund des CRM-Icons), `trainer-yellow` und `trainer-ink` (Einstieg in den Zertifizierungstrainer) – nur dort verwenden.
- **Weiß** als `white`; `line-strong` nur für dekorative Trenner wie die Brotkrumen-Schrägstriche.

## Typography

Archivo (Überschriften, Labels, Zahlen) und Public Sans (Fließtext, UI-Text), beide lokal unter `assets/vendor/portal-fonts/`. Feste Stufen: 11 (Label) · 12 (Metadaten, Lektionsnummern, Sidebar-Pfeile) · 13 (kleiner UI-Text) · 14 (UI) · 15 (Fließtext) · 16 (großer Fließtext, Eingabefelder mobil) · 18 · 20 · 22 · 24 · 30 · 42 px (Display); Zwischenwerte wie 12,5 oder 13,5 px gibt es nicht. Fluide Überschriften nutzen nur Stufen als Endpunkte (`clamp(30px,7vw,42px)`, `clamp(22px,5vw,30px)`). Funktionstext nie unter 11 px. Versal-Labels nur kurz und mit Laufweite ≤ 0,14em, Fließtext ohne Sperrung.

## Layout

Zweispaltig: Seitenleiste 320 px fest, Inhalt flexibel mit `max-width` 900–960 px. Unter 900 px wird die Seitenleiste zum Drawer (mit Scrim, Fokus-Rückgabe), unter 700 px wird die Startübersicht einspaltig. Keine horizontale Überbreite bis 320 px.

## Elevation & Depth

Flach. Tiefe über Flächenwechsel (Nacht → Papier → Weiß) und 1-px-Linien in `line`. Schatten nur für schwebende Ebenen (Suchergebnisse, Overlay) mit Versatz und weicher Unschärfe.

## Shapes

Radien nur aus der Skala: 4 px (Icons, Treffer-Markierung), 6 px (Häkchen, kleine Badges), 8 px (Navigation, kleine Buttons), 12 px (Felder, Buttons, Hinweise), 16 px (Karten, Tabellen, Callouts), 20 px (große Aufgabenblöcke), Pillen (99 px) für Status-Chips und Fortschrittsbalken.

## Components

- **Fokus:** `.portal-shell :focus-visible` – 2 px `teal`, Offset 3 px; in Seitenleiste und Overlay `teal-light`. Keine Inline-Stile mit `outline:none`.
- **Bewegung:** Dauer nur über `--dur-fast` (120 ms), `--dur-base` (160 ms), `--dur-slow` (240 ms), `--dur-progress` (280 ms); Kurven über `--ease-out` / `--ease-drawer`. Hover-Stile nur unter `(hover:hover) and (pointer:fine)`.
- **Suchfeld:** 40 px hoch, Rahmen `line`, Fokus zusätzlich Rahmen in `teal`.
- **Navigationszeilen:** Buttons mit `aria-expanded`, Häkchen-Kästchen 16 px in Akzentfarbe.
- **Lernstand sichern** (`.portal-backup`): Bedienelemente mindestens 32 px hoch.
- **Quiz:** Radiogruppen in `fieldset`/`legend`, Auswertung bekommt nach dem Absenden den Fokus.

## Do's and Don'ts

- **Do:** Farben über `var(--dba-…)` setzen; neue Kombinationen vorher auf 4,5:1 prüfen.
- **Do:** `prefers-reduced-motion` respektieren: Bewegungs-Übergänge aus, Farb- und Zustandswechsel bleiben sichtbar.
- **Do:** Kicker/Eyebrow-Labels über Überschriften sind ein bewusstes Editoral-Muster des Portals – der Detector-Hinweis „kicker above heading“ ist hier erwartet.
- **Don't:** `coral` oder Grautöne heller als `ink-muted` als Text auf Papier.
- **Don't:** Gestaltung des Zertifizierungstrainers ins Portal übernehmen oder umgekehrt.
