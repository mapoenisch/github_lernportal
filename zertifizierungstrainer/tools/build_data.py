#!/usr/bin/env python3
"""Baut zertifizierungstrainer/data.js aus der Excel-Quelle und den redaktionellen Ergänzungen.

Aufruf (braucht openpyxl):
  python3 zertifizierungstrainer/tools/build_data.py /pfad/zur/quelle.xlsx
"""
import argparse
import json
import re
from pathlib import Path
import openpyxl

HERE = Path(__file__).resolve().parent
from redaktion import TERMS, ABGRENZUNG, TEMPLATES, CLOZE_ALTERNATIVES, FOCUSED_PROMPTS
OUT = HERE.parent / 'data.js'
LIMIT = 139

# Funktion vorhandener Fragen (Konzept 1.1, Regel 3): Definition, Abgrenzung oder Anwendung.
# Nur Definition und Abgrenzung zählen als Nachweis; Anwendung wird getrennt ausgewiesen.
FUNCTION_OVERRIDES = {
    'A27': ('def', [1]), 'A23': ('def', [23]), 'A3': ('def', [27]), 'A17': ('def', [65]),
    'A13': ('def', [93]), 'A20': ('def', [95]),
    'A18': ('abgr', [8, 9]), 'A7': ('abgr', [23, 28]), 'A2': ('abgr', [33, 35]), 'A22': ('abgr', [84, 85]),
}


def crit(text, alternatives):
    m = re.search(r'\[(.+?)\]', text)
    if not m:
        raise ValueError('Lücke fehlt: ' + text)
    result = {'t': text.replace('[', '').replace(']', ''), 'k': m[1]}
    if alternatives:
        result['alternatives'] = alternatives
    return result


def build(xlsx, output, *, limit=LIMIT):
    wb = openpyxl.load_workbook(xlsx, data_only=True, read_only=True)
    glossary = [r for r in wb['Glossar'].iter_rows(min_row=2, values_only=True) if isinstance(r[0], int)]
    rows = list(wb['Beispiel Prüfungsfragen'].iter_rows(min_row=2, values_only=True))
    wb.close()
    split = next((i for i, r in enumerate(rows) if r[0] and not isinstance(r[0], int)), None)
    if split is None:
        raise ValueError('Die Trennzeile zwischen Haupt- und Zusatzfragen fehlt.')
    main_q = [r for r in rows[:split] if isinstance(r[0], int)]
    extra_q = [r for r in rows[split + 1:] if isinstance(r[0], int)]

    terms = []
    for nr, cat, de, en, definition, lesson in glossary:
        if nr > limit:
            continue
        name, crits, conf = TERMS[nr]
        cat_no, cat_name = cat.split('. ', 1)
        terms.append({
            'nr': nr, 'de': de.strip(), 'en': (en or '').strip(), 'name': name,
            'cat': int(cat_no), 'catName': cat_name.strip(), 'def': definition.strip(),
            'lesson': str(lesson).strip(), 'crit': [crit(c, CLOZE_ALTERNATIVES.get((nr, i))) for i, c in enumerate(crits)],
            'conf': [other for other in conf if other <= limit],
        })
    if sorted(t['nr'] for t in terms) != list(range(1, limit + 1)):
        raise ValueError(f'Das Glossar muss die Begriffe 1–{limit} jeweils genau einmal enthalten.')
    by_nr = {t['nr']: t for t in terms}

    questions = []
    for kind, source in (('haupt', main_q), ('zusatz', extra_q)):
        for nr, _term, text, origin, also in source:
            if nr > limit or also:  # Fragen, die Begriffe ab Nr. 140 brauchen, bleiben deaktiviert
                continue
            original = origin.startswith('Original')
            ref = origin.split('·')[-1].strip() if original else None
            fn, involved = FUNCTION_OVERRIDES.get(ref, ('anw', [nr]))
            questions.append({
                'id': f'x{ref or nr}' if original else f'u{nr}', 'terms': involved, 'text': text.strip(),
                'fn': fn, 'src': 'original' if original else 'uebung', 'ref': ref, 'sheet': kind,
                # Original-Anwendungsfragen bleiben für den Prüfungscheck reserviert.
                'reserved': original and fn == 'anw',
            })

    for t in terms:
        nr = t['nr']
        picks = []
        k = nr
        while len(picks) < 3:
            idx = k % len(TEMPLATES)
            if idx not in picks:
                picks.append(idx)
            k += 3
        for j, idx in enumerate(picks):
            prompt = FOCUSED_PROMPTS.get(nr) if j == 2 else None
            questions.append({'id': f'r{nr}-{j + 1}', 'terms': [nr], 'text': prompt or TEMPLATES[idx].format(n=t['name']),
                              'fn': 'def', 'src': 'ergaenzt', 'ref': None, 'sheet': None, 'reserved': False})

    for i, (pair, text) in enumerate(ABGRENZUNG):
        if any(nr not in by_nr for nr in pair):
            if limit < LIMIT:
                continue
            raise ValueError(f'Abgrenzungsfrage enthält unbekannte Begriffe: {pair}')
        questions.append({'id': f'v{i + 1}', 'terms': list(pair), 'text': text, 'fn': 'abgr', 'src': 'ergaenzt',
                          'ref': None, 'sheet': None, 'reserved': False})

    # Sprint-Gruppen: nach Kategorie sortiert und reihum verteilt, damit jede Gruppe Themen mischt.
    order = sorted(terms, key=lambda t: (t['cat'], t['nr']))
    names = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2', 'E1', 'E2']
    groups = {n: [] for n in names}
    for i, t in enumerate(order):
        groups[names[i % 10]].append(t['nr'])

    cats = {}
    for t in terms:
        cats[t['cat']] = t['catName']

    meta = {
        'source': xlsx.name, 'terms': len(terms),
        'counts': {
            'original': sum(q['src'] == 'original' for q in questions),
            'uebung': sum(q['src'] == 'uebung' for q in questions),
            'ergaenzt': sum(q['src'] == 'ergaenzt' for q in questions),
            'bestand': sum(q['src'] != 'ergaenzt' for q in questions),
        },
    }
    payload = {'meta': meta, 'categories': cats, 'terms': terms, 'questions': questions, 'groups': groups}
    if len({q['id'] for q in questions}) != len(questions):
        raise ValueError('Fragen-IDs sind nicht eindeutig.')
    output.write_text('// Automatisch erzeugt von tools/build_data.py. Nicht von Hand bearbeiten.\n'
                   'window.ZT_DATA = ' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print(f"{len(terms)} Begriffe, {len(questions)} Fragen ({meta['counts']}), Gruppen ok → {output}")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('xlsx', type=Path, help='Pfad zur Excel-Quelle')
    parser.add_argument('--output', type=Path, default=OUT)
    args = parser.parse_args()
    build(args.xlsx, args.output)
