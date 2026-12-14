#!/usr/bin/env python3
"""Erzeugt Webstart und Offline-Datei aus der DC-Quelle und den Kursdaten in content/.

Die HTML-Einstiege enthalten Lektionen und Quizzes. LeadPilot-Projektdateien
werden über relative Links aus assets/leadpilot geladen.
"""
import argparse
import base64
import gzip
import io
import json
import unicodedata
import os
import tempfile
import uuid
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
START = '// BEGIN KURS-FORTSETZUNG\n'

def script_data(name, value):
    payload = json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\u002F')
    return f'<script type="__bundler/{name}">\n{payload}\n</script>\n'


def offline_bundle(source, generated):
    manifest = {}
    external = []

    def resource(path, content=None):
        file = ROOT / path
        if content is None:
            content = file.read_bytes()
        mime = {'.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png',
                '.jpg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf', '.html': 'text/html'}.get(file.suffix)
        if not mime:
            raise ValueError(f'Unbekannter Ressourcentyp: {path}')
        key = str(uuid.uuid5(uuid.NAMESPACE_URL, path))
        compressed = io.BytesIO()
        with gzip.GzipFile(fileobj=compressed, mode='wb', mtime=0) as stream:
            stream.write(content)
        manifest[key] = {'mime': mime, 'data': base64.b64encode(compressed.getvalue()).decode()}
        return key

    def script(match):
        path = match[1]
        return f'<script src="{resource(path, generated.get(path))}"></script>'

    template = re.sub(r'<script\b[^>]*\bsrc="\./([^"]+)"[^>]*></script>', script, source)
    if 'quizData.js' in generated:
        external.append({'id': 'quizDataJs', 'uuid': resource('quizData.js', generated['quizData.js'])})
    font_dir = 'assets/vendor/portal-fonts'
    fonts = (ROOT / font_dir / 'fonts.css').read_text()
    fonts = re.sub(r'url\("([^"]+)"\)', lambda m: f'url("{resource(font_dir + "/" + m[1])}")', fonts)
    template = template.replace(f'<link rel="stylesheet" href="./{font_dir}/fonts.css">', f'<style>{fonts}</style>')

    def dependency(match):
        path, name = match.groups()
        external.append({'id': name, 'uuid': resource(path)})
        return ''

    template = re.sub(r'<meta name="ext-resource-dependency" content="([^"]+)" data-resource-id="([^"]+)" />',
                      dependency, template)
    loader = (ROOT / 'scripts/offline-loader.html').read_text()
    return loader + script_data('manifest', manifest) + script_data('template', template) + \
        script_data('ext_resources', external) + '</body>\n</html>\n'


def write_outputs(outputs):
    # Render and stage every output before publishing any of them.
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        originals = {}
        staged = {}
        for index, (path, content) in enumerate(outputs.items()):
            if path.exists():
                originals[path] = Path(tmp) / f'{index}.original'
                originals[path].write_bytes(path.read_bytes())
            staged[path] = Path(tmp) / f'{index}.new'
            staged[path].write_text(content, encoding='utf-8')
        published = []
        try:
            for path, file in staged.items():
                os.replace(file, path)
                published.append(path)
        except BaseException:
            for path in reversed(published):
                if path in originals:
                    os.replace(originals[path], path)
                else:
                    path.unlink()
            raise


def build():
    data = json.loads((ROOT / 'content/continuation.json').read_text())
    job = json.loads((ROOT / 'content/job-preparation.json').read_text())
    ihk = json.loads((ROOT / 'content/ihk-certification.json').read_text())
    lessons = data['lessons']
    job_lessons = job['lessons']
    ihk_lessons = ihk['lessons']
    all_lessons = lessons + ihk_lessons + job_lessons
    content = {l['id']: {k: l[k] for k in ('hero', 'sections')} for l in all_lessons}

    leadpilot = Path('assets/leadpilot')

    def link(href, label):
        suffix = href.suffix.lower()
        if not (ROOT / href).is_file():
            raise ValueError(f'LeadPilot-Projektdatei fehlt: {href}')
        return {'t': 'button', 'label': label, 'href': href.as_posix(),
                'download': suffix in ('.pptx', '.xlsx', '.md'), 'resourceLabel': 'LeadPilot · ' + suffix[1:].upper(),
                'sub': 'Fiktives Unternehmensprojekt'}

    def pitch(filename, label):
        return link(leadpilot / 'pitch' / filename, label)

    customer_links = [
        pitch('LeadPilot Final Pitch-Deck Weidner.pdf', 'Komplettes Kunden-Pitchdeck ansehen · PDF'),
        pitch('pitch-cockpit.html', 'Pitch-Cockpit öffnen'),
    ]
    team_links = [
        pitch('Teampitch-Deck final mit Schlussfolie.pptx', 'Komplettes finales Team-Pitchdeck herunterladen · PowerPoint'),
        pitch('Team-Pitch Dossier LeadPilot1.pdf', 'Vollständiges Team-Pitch-Dossier ansehen · PDF'),
        pitch('Teleprompter LeadPilot.html', 'LeadPilot-Teleprompter öffnen'),
        pitch('Präsentation-Entwurfsskizzen1.pptx', 'Entwurfsskizzen herunterladen · PowerPoint'),
        pitch('LeadPilot Zoom-Hintergrund 1920x1080.png', 'LeadPilot-Zoom-Hintergrund öffnen'),
    ]
    lesson_links = {'2.8.6': customer_links, '2.9.5': team_links}
    lessons_dir = leadpilot / 'lektionen'
    for code in content:
        # NFC, damit macOS (NFD-Dateinamen) und Linux in der CI dieselbe Ausgabe erzeugen
        paths = sorted(Path(unicodedata.normalize('NFC', str(p.relative_to(ROOT)))) for p in (ROOT / lessons_dir / code).iterdir()
                       if p.is_file() and not p.name.startswith('.')) if (ROOT / lessons_dir / code).is_dir() else []
        blocks = lesson_links.get(code, []) + [link(path, path.stem) for path in paths]
        if blocks:
            content[code]['sections'].append({'eyebrow': 'Projektarchiv', 'title': 'LeadPilot-Projektdateien',
                                              'pill': 'Projektarchiv', 'blocks': blocks})

    project_sections = [
        {'eyebrow':'Pitch-Entwicklung · 2.8','title':'Kunden-Pitch: Weidner','pill':'12 · Kunden-Pitch','blocks':[
            {'t':'lead','text':'Die Verkaufspräsentation verdichtet das Projekt auf die Sicht von Jens Hartwig: liegen gebliebene Messekontakte, klare Zuständigkeiten und ein nächster Schritt im CRM. Der vollständige Kunden-Pitch schließt den Abschnitt 2.8 ab.'},
            {'t':'flow','cols':2,'steps':[{'num':'01','title':'Fundament','text':'ICP, Persona und die stärksten Nutzenargumente sammeln.'},{'num':'02','title':'Geschichte','text':'Situation, Complication und Resolution zum Drehbuch verbinden.'},{'num':'03','title':'Deck und Probe','text':'Action Titles, klare Visuals und ein gemessener Probelauf.'},{'num':'04','title':'Pitch-Day 1','text':'Feedback nutzen und das finale Deck ablegen.'}]},
            customer_links[0],
            {'t':'golink','to':'2.8.6','label':'Zu 2.8.6 Pitch-Day 1','sub':'Deck, Pitch-Cockpit und Wissenscheck'}]},
        {'eyebrow':'Pitch-Entwicklung · 2.9','title':'Die gemeinsame Vertriebsstrategie','pill':'13 · Team-Strategie','blocks':[
            {'t':'lead','text':'Im Team-Projekt führen Patrick, André und Marc die Idee mit Content, Outreach, Priorisierung und Erfolgsmessung zusammen. Persona und Zielunternehmen sind Teil der fiktiven Fallstudie Weidner.'},
            {'t':'table','head':['Etappe','Ergebnis im Projekt'],'rows':[['2.9.1 · Kickoff','Gemeinsame B2B-Idee, ICP, Persona Jens Hartwig, Hero Statement und USP.'],['2.9.2 · Content','Infografik für Awareness, Workflow für Consideration, Demo-Angebot für Decision.'],['2.9.3 · Outreach','Sequenz über E-Mail, LinkedIn und Telefon samt Nachrichten, Prioritäten und Stopp-Regeln.'],['2.9.4 · Funnel & KPIs','Definierte Übergänge und Kennzahlen mit Zeitraum, Nenner und Messplan.'],['2.9.5 · Pitch-Day 2','Deck finalisieren, gemeinsam proben und die Strategie vor der Jury erklären.']]},
            {'t':'note','text':'Die Q3-Zahlen im Teamdeck sind Szenariodaten: 650 Leads, 210 MQL, 75 SQL, 36 Angebote und 16 Neukunden. 16/36 ergeben rund 44,4 % Angebotsabschlussquote. 16/58 gestarteten Teamtests ergeben rund 27,6 % Trial-to-Paid. Sie belegen keinen realen Geschäftsbetrieb.'}]},
        {'eyebrow':'Projektarchiv · 2.9','title':'Vollständiges Teamdeck & Dossier','pill':'14 · Team-Pitch','blocks':[
            {'t':'lead','text':'Das finale Deck mit Schlussfolie zeigt die verdichtete Geschichte. Das vollständige Dossier bewahrt die Herleitung zu Persona, Content, Nachrichten, Lead-Priorisierung, Funnel, KPIs und Design. Im Abschluss findest du zusätzlich Teleprompter, Hintergrund und Entwurfsskizzen.'},
            *team_links[:2],
            {'t':'golink','to':'2.9.5','label':'Zu 2.9.5 Pitch-Day 2','sub':'Finalisierung, Generalprobe, vollständige Materialien und Quiz'},
            {'t':'heading','text':'Versionen und Rechenannahmen'},
            {'t':'note','text':'Das finale Teamdeck hat zwölf Folien; im Dossier steht noch die frühere Planung mit 15. Die 150.000-€-Rechnung nutzt ebenfalls verschiedene Annahmen: Kunden-Deck und Dossier rechnen 3 Messen × 2 mögliche Aufträge × 25.000 €, das Teamdeck 60 offene Kontakte × 25 % × 10.000 €. Die Originale bleiben unverändert. Das Ergebnis ist Fallpotenzial, kein nachgewiesener Verlust.'},
            {'t':'note','text':'Preise, Referenzgeschichten und Funktionsbeschreibungen gehören zum jeweiligen historischen Projektstand. Sie bestätigen weder aktuelle Produktpreise noch geprüfte Integrationen.'}]}
    ]
    groups = [
        {'id':'2.8','code':'2.8','title':'Kunden-Pitch','lessons':[{'id':l['id'],'title':l['title']} for l in lessons if l['id'].startswith('2.8.')]},
        {'id':'2.9','code':'2.9','title':'Team-Pitch','lessons':[{'id':l['id'],'title':l['title']} for l in lessons if l['id'].startswith('2.9.')]}
    ]
    job_groups = [
        {'id': code, 'code': code, 'title': title,
         'lessons': [{'id': lesson['id'], 'title': lesson['title']} for lesson in job_lessons
                     if lesson['id'].startswith(code + '.')]}
        for code, title in job['groups'].items()
    ]
    payload = {
        'lessons': content, 'groups': groups,
        'kam': [{'id': l['id'], 'title': l['title']} for l in lessons if l['id'].startswith('2.7.')],
        'bedarf': {'id': '2.5', 'code': '2.5', 'title': 'Bedarfsanalyse Deep Dive',
                   'lessons': [{'id': l['id'], 'title': l['title']} for l in lessons if l['id'].startswith('2.5.')]},
        'recap': [{'id': l['id'], 'title': l['title']} for l in lessons if l['id'].startswith('2.6.')],
        'project': project_sections,
        'ihk': {'id': 'm3', 'label': 'Modul 3', 'title': 'IHK-Zertifizierung', 'weeks': '3 Wochen',
                'groups': [{**g, 'lessons': [{'id': l['id'], 'title': l['title']} for l in ihk_lessons if l['id'] in g['lessons']]}
                           for g in ihk['groups']]},
        'job': {'id': 'm4', 'label': 'Modul 4', 'title': 'Arbeitsmarktvorbereitung', 'weeks': '', 'groups': job_groups},
        'compact': job['compact'][:1] + ihk['compact'] + job['compact'][1:],
        'glossary': json.loads((ROOT / 'content/glossary.json').read_text()),
    }
    js = '    '+START+'    const continuation = '+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+';\n'
    js += '''    const moduleTwo = CURR.find(m => m.id === 'm2');
    moduleTwo.groups.find(g => g.id === '2.7').lessons.push(...continuation.kam);
    moduleTwo.groups.push(...continuation.groups);
    // 2.5 vor die HubSpot-Prüfungsvorbereitung, 2.6.3 zwischen 2.6.2 und 2.6.4 einsortieren.
    const recapIndex = moduleTwo.groups.findIndex(g => g.id === '2.6');
    moduleTwo.groups.splice(recapIndex, 0, continuation.bedarf);
    const recapLessons = moduleTwo.groups[recapIndex + 1].lessons;
    for (const l of continuation.recap) {
      const at = recapLessons.findIndex(x => x.id > l.id);
      recapLessons.splice(at < 0 ? recapLessons.length : at, 0, l);
    }
    Object.assign(CONTENT, continuation.lessons);
    CONTENT.projekt.sections.push(...continuation.project);
    CONTENT.projekt.hero.desc += ' Die abschließenden Projektetappen zeigen den Kunden-Pitch und die gemeinsame Team-Vertriebsstrategie mit vollständigen Decks und Dossier.';
    CURR.push(continuation.ihk, continuation.job);
    const compact = CONTENT.kompakt;
    const glossary = compact.sections.pop();
    COMPACT.pop();
    for (const { title, blocks } of continuation.compact) {
      const index = compact.sections.length;
      const code = String(index + 1).padStart(2, '0');
      const label = code + ' · ' + title;
      compact.sections.push({ title, blocks, eyebrow: label, pill: label });
      COMPACT.push({ id: 'sec' + index, code, title, subs: blocks.filter(b => b.t === 'heading').map(b => b.text) });
    }
    const compactCount = compact.sections.length;
    compact.hero.desc = compactCount + ' aufklappbare Abschnitte und ein Glossar zum Nachschlagen vor Prüfungen und Bewerbungsgesprächen.';
    compact.hero.chips[0] = compactCount + ' Abschnitte + Glossar';
    const glossaryHeadings = glossary.blocks.filter(b => b.t === 'heading');
    const glossaryLists = glossary.blocks.filter(b => b.items);
    for (const [index, [title, entries]] of Object.entries(continuation.glossary).entries()) {
      glossaryHeadings[index].text = title;
      const list = glossaryLists[index];
      list.items.push(...entries.map(([entry, text]) => ({ title: entry, text })));
      list.items.sort((a, b) => a.title.localeCompare(b.title, 'de'));
    }
    compact.sections.push({ ...glossary, title: 'Glossar', eyebrow: '', pill: 'Glossar', glossary: true });
    COMPACT.push({ id: 'sec' + compactCount, code: '', title: 'Glossar', glossary: true, subs: glossaryHeadings.map(b => b.text) });
    const overview = compact.sections[0].blocks.find(b => b.t === 'checklist');
    overview.items.push(
      { title: 'Key Accounts, Customer Support & Pitch', text: 'Bestandskunden entwickeln, Support organisieren und eine Vertriebsstrategie präsentieren.' },
      { title: 'IHK-Zertifizierung', text: 'Die eigene B2B-Geschäftsidee in einem Zehn-Minuten-Pitch mit Fachgespräch präsentieren.' },
      { title: 'Arbeitsmarktvorbereitung', text: 'Sales-Rollen vergleichen, Lebenslauf zuschneiden und Vorstellungsgespräche vorbereiten.' }
    );
    // END KURS-FORTSETZUNG
'''
    source_path = ROOT / 'Lernportal.dc.html'
    source = source_path.read_text()
    content_path = ROOT / 'content/portal-content.js'
    portal_content = content_path.read_text()
    section = re.compile(r'    // BEGIN KURS-FORTSETZUNG\n.*?    // END KURS-FORTSETZUNG\n', re.S)
    if len(section.findall(portal_content)) != 1:
        raise ValueError('KURS-FORTSETZUNG muss genau einmal in den Portalinhalten liegen')
    portal_content = section.sub(lambda _: js, portal_content)

    quiz_path = ROOT / 'quizData.js'
    quiz = re.sub(r'\n// BEGIN KURS-QUIZ\n.*?// END KURS-QUIZ\n?', '', quiz_path.read_text(), flags=re.S)
    quiz += '\n// BEGIN KURS-QUIZ\nObject.assign(window.QUIZ_DATA, ' + json.dumps(
        {l['id']: l['quiz'] for l in all_lessons}, ensure_ascii=False, separators=(',', ':')) + ');\n// END KURS-QUIZ\n'

    bundle = offline_bundle(source, {'quizData.js': quiz.encode(), 'content/portal-content.js': portal_content.encode()})
    write_outputs({content_path: portal_content, quiz_path: quiz, ROOT / 'index.html': source,
                   ROOT / 'Lernportal-offline.html': bundle})
    print(f'{len(all_lessons)} Lektionen, {sum(len(l["quiz"]["questions"]) for l in all_lessons)} Quizfragen.')


if __name__ == '__main__':
    argparse.ArgumentParser(description=__doc__).parse_args()
    build()
