"""Lizenzfreier Test mit einer minimalen, synthetischen Arbeitsmappe."""
import json
import tempfile
from pathlib import Path

import openpyxl
from build_data import build

with tempfile.TemporaryDirectory() as temp:
    root = Path(temp)
    source, output = root / 'test.xlsx', root / 'data.js'
    workbook = openpyxl.Workbook()
    glossary = workbook.active
    glossary.title = 'Glossar'
    glossary.append(['Nr.', 'Kategorie', 'Deutsch', 'Englisch', 'Definition', 'Lektion'])
    for nr in range(1, 4):
        glossary.append([nr, '1. Test', f'Testbegriff {nr}', '', f'Testdefinition {nr}', '0.0'])
    questions = workbook.create_sheet('Beispiel Prüfungsfragen')
    questions.append(['Nr.', 'Begriff', 'Frage', 'Quelle', 'Weitere Begriffe'])
    questions.append([1, 'Testbegriff', 'Was würdest du tun?', 'Übung', None])
    questions.append(['Zusatzfragen'])
    questions.append([2, 'Testbegriff', 'Wie gehst du vor?', 'Übung', None])
    workbook.save(source)
    workbook.close()
    build(source, output, limit=3)
    first = output.read_text()
    build(source, output, limit=3)
    assert output.read_text() == first
    data = json.loads(first.split('window.ZT_DATA = ', 1)[1].removesuffix(';\n'))
    assert len(data['terms']) == 3 and data['meta']['counts']['bestand'] == 2
    assert any(q['id'] == 'r3-3' and 'übergibt' in q['text'] for q in data['questions'])
    assert data['terms'][2]['crit'][2]['alternatives'] == ['AE']
