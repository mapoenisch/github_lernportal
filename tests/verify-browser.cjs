const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { createReadStream } = require('node:fs');
const { stat, readFile } = require('node:fs/promises');
const { resolve, sep, extname } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const root = resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try {
    let path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (path !== root && !path.startsWith(root + sep)) throw new Error('Ungültiger Pfad');
    if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream');
    createReadStream(path).on('error', () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
});

const mark = page => page.getByRole('button', { name: 'Als erledigt markieren', exact: true });
const quizResult = page => page.locator('.portal-quiz-result');
async function answerQuiz(page, keyboard = false) {
  const groups = page.locator('.portal-quiz fieldset');
  await groups.first().waitFor();
  for (const group of await groups.all()) {
    const radio = group.getByRole('radio').first();
    await radio.check();
    if (keyboard) {
      await radio.press('ArrowDown');
      assert.equal(await group.getByRole('radio').nth(1).isChecked(), true);
    }
  }
  await page.getByRole('button', { name: 'Antworten senden' }).click();
  await quizResult(page).waitFor();
}

async function openFirstLesson(page) {
  const overview = page.locator('.portal-start');
  for (const toggle of [overview.locator('.portal-start-row', { hasText: 'Modul 1' }), overview.locator('.portal-start-topic', { hasText: 'Orientierung im digitalen Vertrieb' })]) {
    if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
  }
  await overview.getByRole('link', { name: /^1\.1\.1 / }).click();
}

/** Klickt das Tutorial der aktuellen Trainer-Ansicht durch und liefert die Beschriftungen der Weiter-Knöpfe. */
async function clickThroughTour(page) {
  const labels = [];
  const next = page.locator('.tour-next');
  await next.waitFor();
  while (await next.count()) {
    labels.push((await next.innerText()).replace(/\s+/g, ' ').trim());
    assert.ok(await page.locator('.tour-spot').isVisible(), `Sprechblase ${labels.at(-1)} zeigt auf nichts`);
    await next.click();
  }
  return labels;
}

async function exportSalesforceBackup(page) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Lernstand exportieren' }).click(),
  ]);
  return readFile(await download.path());
}

async function checkSalesforceBackup(browser, page, base) {
  const settings = p => p.locator('#settings-link');
  await page.getByRole('link', { name: 'Üben & Testen' }).click();
  // Escape beendet das Tutorial für alle weiteren Ansichten.
  await page.locator('.tour-bubble').waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.tour-layer').count(), 0);
  await page.getByRole('button', { name: 'Mini-Prüfung starten' }).click();
  const question = page.locator('.exam-question');
  const next = page.locator('.quiz-nav').getByRole('button', { name: 'Weiter' });
  await question.waitFor();
  const total = Number((await page.locator('.exam-stat-answered').textContent()).match(/von (\d+)/)?.[1]);
  assert.ok(total > 0);
  for (let index = 0; index < total; index++) {
    await question.locator('.fall-option').first().click();
    if (index + 1 < total) await next.click();
  }
  await page.getByRole('button', { name: 'Abgeben', exact: true }).click();
  await page.getByRole('heading', { name: /ausgewertet/ }).waitFor();
  await settings(page).click();
  const source = await exportSalesforceBackup(page);
  const original = JSON.parse(source);
  assert.equal(original.exportVersion, 1);
  assert.ok(original.learningProgress.length > 0 && original.activityLog.length > 0);

  const clean = await browser.newContext({ acceptDownloads: true });
  try {
    const restored = await clean.newPage();
    await restored.goto(base + '/salesforce-zertifizierungstrainer/');
    await restored.getByRole('button', { name: 'Tutorial beenden' }).click();
    await restored.getByRole('button', { name: 'Mit Foundations starten' }).click();
    await restored.locator('.active-path-banner').waitFor();
    await settings(restored).click();
    const before = JSON.parse(await exportSalesforceBackup(restored));
    assert.deepEqual(before.learningProgress, []);
    assert.deepEqual(before.activityLog, []);
    await restored.locator('input[type=file]').setInputFiles({
      name: 'salesforce-lernstand.json', mimeType: 'application/json', buffer: source,
    });
    await restored.getByRole('button', { name: 'Lernstand ersetzen' }).click();
    await restored.getByText('Lernstand importiert.', { exact: true }).waitFor();
    await restored.reload();
    const after = JSON.parse(await exportSalesforceBackup(restored));
    assert.deepEqual(after.learningProgress, original.learningProgress);
    assert.deepEqual(after.activityLog, original.activityLog);
  } finally {
    await clean.close();
  }
}

async function checkPortal(browser, base) {
  const context = await browser.newContext({ acceptDownloads: true });
  await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  context.setDefaultTimeout(8000);
  const a = await context.newPage();
  const b = await context.newPage();
  await Promise.all([a.goto(base), b.goto(base)]);
  const start = b.locator('.portal-start').getByRole('heading', { level: 1, name: 'Digital Sales Management', exact: true });
  const brand = b.getByRole('link', { name: /Digital Sales Academy Batch 8/ });
  await start.waitFor();
  const overview = b.locator('.portal-start');
  assert.equal(await b.getByRole('combobox', { name: 'Alle Inhalte durchsuchen' }).getAttribute('placeholder'), 'Lerninhalte suchen …');
  assert.deepEqual(await overview.locator('section').first().locator('strong').allTextContents(), ['Einführung Digital Sales', 'Spezialisierung digitale Sales Tools', 'IHK-Zertifizierung', 'Arbeitsmarktvorbereitung', 'Salesforce-Zertifizierung']);
  assert.deepEqual(await overview.locator('h2').allTextContents(), ['Lernmodule', 'Praxis', 'Nachschlagen', 'Zertifizierungstraining']);
  assert.equal(await overview.getByText('Inhalte folgen', { exact: true }).count(), 1);
  const progressPanel = overview.locator('.kc-progress');
  assert.equal(await progressPanel.locator('p').first().textContent(), '0 von 124 Lektionen erledigt');
  assert.equal(await progressPanel.locator('.kc-progress-track span').count(), 4);
  const startHash = new URL(b.url()).hash;
  const shortcuts = progressPanel.getByRole('navigation', { name: 'Bereiche der Startseite' });
  for (const name of ['Praxis', 'Nachschlagen', 'Zertifizierungstraining']) {
    await shortcuts.getByRole('link', { name, exact: true }).press('Enter');
    const heading = overview.getByRole('heading', { name, exact: true });
    assert.equal(await heading.evaluate(el => el === document.activeElement), true);
    assert.equal(new URL(b.url()).hash, startHash);
  }
  const row = name => overview.locator('.portal-start-row', { hasText: name }).first();
  const topic = name => overview.locator('.portal-start-topic', { hasText: name }).first();
  await row('Modul 1').click();
  await row('Modul 2').click();
  assert.equal(await row('Modul 1').getAttribute('aria-expanded'), 'true');
  assert.equal(await row('Modul 2').getAttribute('aria-expanded'), 'true');
  await topic('Orientierung im digitalen Vertrieb').press('Enter');
  assert.equal(await topic('Orientierung im digitalen Vertrieb').getAttribute('aria-expanded'), 'true');
  await row('HubSpot').click();
  await row('Praxisprojekt').click();
  await row('Kompakt').click();
  await topic('SaaS & Cloud').click();
  await row('Glossar').click();
  const targets = [
    [/^1\.1\.1 Einführung/, '#lektion=1.1.1'],
    [/^2\.3\.1 Einrichten/, '#lektion=hub-2.3.1'],
    [/^Unternehmensdashboard/, '#lektion=dashboard'],
    [/^Kernaussagen/, '#lektion=kompakt'],
    [/^Modelle/, '#lektion=kompakt'],
  ];
  for (const [name] of targets) {
    const link = overview.getByRole('link', { name });
    const href = await link.getAttribute('href');
    await link.press('Enter');
    assert.equal(new URL(b.url()).hash, href);
    await start.waitFor({ state: 'hidden' });
    assert.equal(await b.locator('#portal-main').evaluate(el => el === document.activeElement), true);
    await brand.click();
    await start.waitFor();
  }
  const appToggle = name => overview.locator('.kc-app', { has: b.getByRole('heading', { name, exact: true }) }).locator('.kc-toggle');
  await appToggle('IHK-Zertifizierungstrainer').click();
  assert.equal(await appToggle('IHK-Zertifizierungstrainer').getAttribute('aria-expanded'), 'true');
  await overview.getByRole('link', { name: '7-Tage-Sprint' }).click();
  assert.match(b.url(), /\/zertifizierungstrainer\/index\.html$/);
  await b.goBack();
  await start.waitFor();
  await appToggle('Salesforce-Zertifizierungstrainer').click();
  const salesforceLink = overview.getByRole('link', { name: 'Salesforce-Trainer öffnen' });
  const moreAreas = b.getByRole('button', { name: 'Mehr & Nachschlagen' });
  if (await moreAreas.getAttribute('aria-expanded') !== 'true') await moreAreas.click();
  const salesforceSidebar = b.getByRole('link', { name: /Salesforce-Zertifizierungstrainer Foundations und Administrator/ });
  assert.equal(await salesforceSidebar.getAttribute('href'), await salesforceLink.getAttribute('href'));
  const requestedData = new Set();
  b.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (path.includes('/salesforce-zertifizierungstrainer/data/')) requestedData.add(path.split('/').at(-1));
  });
  await salesforceLink.click();
  await b.getByRole('heading', { name: 'Wähle deinen Lernpfad' }).waitFor();
  assert.match(new URL(b.url()).pathname, /\/salesforce-zertifizierungstrainer\/index\.html$/);
  assert.ok(await b.locator('.start-logo').evaluate(img => img.complete && img.naturalWidth > 0));
  assert.deepEqual(await clickThroughTour(b), ['1/10 Weiter', '2/10 Pfad wählen']);
  await b.getByRole('button', { name: 'Mit Foundations starten' }).click();
  await b.locator('.active-path-banner', { hasText: 'Foundations' }).waitFor();
  const todayLabels = await clickThroughTour(b);
  assert.deepEqual([todayLabels[0], todayLabels.at(-1)], ['3/10 Weiter', '10/10 Fertig']);
  assert.deepEqual([...requestedData].sort(), ['exam-domains.json', 'exams.json', 'learning-index.json', 'weekly-plan.json']);
  await b.getByRole('link', { name: 'Lernen', exact: true }).click();
  await b.locator('.item-card').first().waitFor();
  await clickThroughTour(b);
  assert.ok(requestedData.has('questions.json') && requestedData.has('reading-passages.json'));
  // Direktabfrage: Nach „Prüfen“ muss es weitergehen.
  await b.getByRole('button', { name: /direkt abfragen/ }).click();
  await b.locator('.item-options .option-btn').first().click();
  await b.locator('.item-card').getByRole('button', { name: /Prüfen/ }).click();
  await b.locator('.confidence-wrap .primary-btn').click({ timeout: 5000 });
  await checkSalesforceBackup(browser, b, base);
  await b.getByRole('link', { name: 'Zum Lernportal' }).click();
  await start.waitFor();
  await a.goto(base + '/#lektion=1.1.2');
  const search = b.getByRole('combobox', { name: 'Alle Inhalte durchsuchen' });
  await search.fill('4.1.1');
  await b.locator('.portal-search-result').first().waitFor();
  assert.match(await b.locator('.portal-search [role=status]').textContent(), /Treffer/);
  await search.press('ArrowDown');
  assert.equal(await b.locator('.portal-search-result').first().getAttribute('aria-selected'), 'true');
  assert.equal(await search.evaluate(el => el === document.activeElement), true);
  await search.press('Enter');
  assert.match(b.url(), /#lektion=4\.1\.1$/);
  await Promise.all([mark(a).click(), mark(b).click()]);
  await Promise.all([answerQuiz(a, true), answerQuiz(b)]);
  const progress = await a.evaluate(() => JSON.parse(localStorage.getItem('dba_progress_v2')));
  assert.deepEqual(Object.keys(progress.completed).sort(), ['1.1.2', '4.1.1']);
  assert.deepEqual(Object.keys(progress.quizResults).sort(), ['1.1.2', '4.1.1']);
  await b.reload();
  await quizResult(b).waitFor();
  await b.getByRole('button', { name: /Erledigt – klicken zum Zurücksetzen$/ }).waitFor();
  await b.goBack();
  await start.waitFor();
  assert.equal(await progressPanel.locator('p').first().textContent(), '2 von 124 Lektionen erledigt');

  await a.getByText('Lernstand sichern', { exact: true }).click();
  const [download] = await Promise.all([
    a.waitForEvent('download'),
    a.getByRole('button', { name: 'Exportieren' }).click(),
  ]);
  const parts = [];
  for await (const chunk of await download.createReadStream()) parts.push(chunk);
  const exported = Buffer.concat(parts);
  assert.deepEqual(JSON.parse(exported), progress);
  await a.evaluate(() => localStorage.clear());
  await a.reload();
  await mark(a).waitFor();
  await a.getByText('Lernstand sichern', { exact: true }).click();
  await a.getByLabel('Sicherung importieren').setInputFiles({ name: 'lernstand.json', mimeType: 'application/json', buffer: exported });
  await a.getByRole('button', { name: 'Ersetzen', exact: true }).click();
  await quizResult(a).waitFor();

  await b.setViewportSize({ width: 320, height: 700 });
  assert.equal(await start.isVisible(), true);
  assert.equal(await b.locator('.portal-scroll').evaluate(el => el.scrollWidth <= el.clientWidth), true);
  await openFirstLesson(b);
  await b.getByRole('button', { name: 'Lektionen', exact: true }).click();
  await brand.click();
  await start.waitFor();
  assert.equal(await b.locator('#portal-main').evaluate(el => el === document.activeElement && !el.inert), true);
  await b.getByRole('button', { name: 'Lektionen', exact: true }).click();
  await b.getByRole('button', { name: 'Schließen' }).press('Escape');
  assert.equal(await b.getByRole('button', { name: 'Lektionen', exact: true }).evaluate(el => el === document.activeElement), true);
  assert.equal(await b.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await b.goto(base + '/#lektion=kompakt');
  await b.locator('.portal-section-toggle').filter({ hasText: 'Modelle und Frameworks auf einen Blick' }).click();
  await b.locator('.portal-lesson-table').first().waitFor({ state: 'attached' });
  assert.equal(await b.locator('.portal-lesson-table th[scope=col]').count() > 0, true);
  assert.equal(await b.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await context.close();

  const denied = await browser.newContext();
  await denied.addInitScript(() => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'dba_progress_v2') throw new DOMException('Test', 'QuotaExceededError');
      return write.call(this, key, value);
    };
  });
  const page = await denied.newPage();
  await page.goto(base + '/#lektion=1.1.2');
  await mark(page).click();
  assert.match(await page.getByRole('alert').textContent(), /konnte nicht gespeichert/);
  assert.equal(await mark(page).count(), 1);
  await denied.close();
}

// Wartet auf den Startknopf und meldet beim Ausbleiben Ladefehler und Seiteninhalt.
function watchTrainerStart(page, name) {
  const problems = [];
  page.on('requestfailed', request => problems.push(`${request.url()}: ${request.failure()?.errorText}`));
  page.on('pageerror', error => problems.push(error.message));
  page.on('console', message => { if (message.type() === 'error') problems.push(message.text()); });
  return async () => {
    try {
      await page.locator('[data-action="start"][data-mode="adaptiv"]').waitFor();
    } catch (cause) {
      const text = await page.evaluate(() => document.body.innerText.slice(0, 300));
      throw new Error(`${name}: Startknopf fehlt. Meldungen: ${problems.join(' | ') || 'keine'}. Seite: ${text || 'leer'}`, { cause });
    }
  };
}

async function checkTrainer(browser, base) {
  const context = await browser.newContext();
  context.setDefaultTimeout(8000);
  const a = await context.newPage();
  const b = await context.newPage();
  const url = base + '/zertifizierungstrainer/';
  const startReady = [watchTrainerStart(a, 'Tab A'), watchTrainerStart(b, 'Tab B')];
  await Promise.all([a.goto(url), b.goto(url)]);
  await Promise.all(startReady.map(ready => ready()));
  await a.evaluate(() => {
    navigator.locks.request('zt.v1', () => new Promise(resolve => { window.releaseTestLock = resolve; }));
  });
  await a.waitForFunction(() => !!window.releaseTestLock);
  // Direkte DOM-Klicks: Der Gewinner schreibt den Lernstand, woraufhin der andere Tab
  // per storage-Event neu rendert und Playwrights Actionability-Checks durch Detachments scheitern können.
  const clickStart = page => page.evaluate(() => document.querySelector('[data-action="start"][data-mode="adaptiv"]').click());
  const starts = Promise.all([clickStart(a), clickStart(b)]);
  await a.waitForFunction(async () => (await navigator.locks.query()).pending.filter(lock => lock.name === 'zt.v1').length === 2);
  await a.evaluate(() => window.releaseTestLock());
  await starts;
  await a.locator('[data-action=lesson]').first().waitFor();
  await b.locator('[data-action=lesson]').first().waitFor();
  assert.equal(await a.evaluate(() => JSON.parse(localStorage.getItem('zt.v1')).runs.length), 1);
  await a.locator('[data-action=lesson]').first().click();
  await a.locator('#notes').waitFor();
  await a.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('zt.v1'));
    const nr = state.runs[0].session.tasks[0].nr;
    const q = window.ZT_DATA.questions.find(question => question.fn === 'def' && question.terms.includes(nr));
    const log = Array.from({length: 1500}, () => ({
      nr, qid: q.id, d: window.ZT.todayStr(), day: 1, res: 'voll', fn: 'def', kind: 'erst', indep: false,
    }));
    for (let i = 0; i < 6; i++) state.runs.push({
      ...state.runs[0], id: 'verlauf-' + i, endedAt: window.ZT.todayStr(), session: null, log,
    });
    localStorage.setItem('zt.v1', JSON.stringify(state));
  });
  await a.reload();
  const timing = await a.evaluate(() => {
    const field = document.querySelector('#notes');
    const before = localStorage.getItem('zt.v1');
    const times = [];
    for (let i = 1; i <= 50; i++) {
      field.value = 'x'.repeat(i);
      const start = performance.now();
      field.dispatchEvent(new Event('input', { bubbles: true }));
      times.push(performance.now() - start);
    }
    return { bytes: before.length, p95: times.sort((a, b) => a - b)[47], same: before === localStorage.getItem('zt.v1') };
  });
  assert.equal(timing.same, true);
  assert.ok(timing.bytes > 500_000);
  assert.ok(timing.p95 < 40, JSON.stringify(timing));
  console.log(`Trainer-Stichworte: ${timing.bytes} Zeichen Hauptstand, p95 ${timing.p95.toFixed(1)} ms für 50 Eingaben.`);
  await a.locator('#notes').fill('Unmittelbar vor dem Neuladen');
  await a.reload();
  assert.equal(await a.locator('#notes').inputValue(), 'Unmittelbar vor dem Neuladen');
  await a.locator('[data-action=leave]').first().click();
  await a.locator('[data-action=resume-lesson]').first().click();
  assert.equal(await a.locator('#notes').inputValue(), 'Unmittelbar vor dem Neuladen');
  const sprint = await context.newPage();
  await sprint.goto(url + '?zeitreise=30');
  await sprint.evaluate(() => {
    const today = window.ZT.todayStr();
    const start = new Date(today + 'T12:00:00Z');
    start.setUTCDate(start.getUTCDate() - 6);
    const nr = window.ZT_DATA.groups.E2[0];
    const q = window.ZT_DATA.questions.find(q => q.fn === 'def' && q.terms.length === 1 && q.terms[0] === nr);
    const done = Object.fromEntries(window.ZT.PLAN.map(p => [p.id, { date: today, n: 0, gaps: [], summary: '' }]));
    localStorage.setItem('zt.v1.zeitreise', JSON.stringify({
      active: 'late', runs: [{ id: 'late', mode: 'sprint', start: start.toISOString().slice(0, 10), done, lastQ: {}, seen: {},
        log: [{ nr, qid: q.id, d: today, day: 7, res: 'voll', fn: 'def', kind: 'erst', indep: true }], session: null }],
    }));
  });
  await sprint.reload();
  await sprint.getByRole('heading', { name: 'Zweitchecks warten' }).waitFor();
  await sprint.goto(url + '?zeitreise=31');
  await sprint.getByRole('button', { name: /Zweitchecks starten/ }).click();
  await sprint.locator('#notes').waitFor();
  await context.close();
}

async function checkOffline(browser) {
  const offline = await browser.newContext({ offline: true });
  offline.setDefaultTimeout(8000);
  const page = await offline.newPage();
  const open = file => page.goto(pathToFileURL(resolve(root, file)).href);
  await open('Lernportal-offline.html');
  await page.locator('.portal-start-nav[aria-current=page]').waitFor();
  await page.locator('.portal-start').getByRole('heading', { level: 1, name: 'Digital Sales Management', exact: true }).waitFor();
  const salesforceLocalUrl = 'http://127.0.0.1:8000/salesforce-zertifizierungstrainer/index.html';
  const moreAreas = page.getByRole('button', { name: 'Mehr & Nachschlagen' });
  if (await moreAreas.getAttribute('aria-expanded') !== 'true') await moreAreas.click();
  const salesforceSidebar = page.getByRole('link', { name: /Salesforce-Zertifizierungstrainer.*lokalen Server/ });
  assert.equal(await salesforceSidebar.getAttribute('href'), salesforceLocalUrl);
  const salesforceCard = page.locator('.kc-app', { has: page.getByRole('heading', { name: 'Salesforce-Zertifizierungstrainer' }) });
  await salesforceCard.getByRole('button', { name: 'Lernwege' }).click();
  assert.equal(await salesforceCard.getByRole('link', { name: 'Salesforce-Trainer öffnen' }).getAttribute('href'), salesforceLocalUrl);
  await salesforceCard.getByText(/python3 -m http\.server 8000/).waitFor();
  await openFirstLesson(page);
  assert.match(page.url(), /#lektion=1\.1\.1$/);
  await page.getByRole('link', { name: /Digital Sales Academy Batch 8/ }).click();
  await page.locator('.portal-start-nav[aria-current=page]').waitFor();
  await page.locator('.portal-search input').fill('2.1.4');
  await page.locator('.portal-search input').press('Enter');
  await page.getByRole('link', { name: /SMARKETING Die perfekte Pipeline/ }).click();
  const overlay = page.locator('iframe[title="SMARKETING Die perfekte Pipeline"]');
  assert.equal(await overlay.getAttribute('sandbox'), 'allow-scripts');
  const graphic = page.frameLocator('iframe[title="SMARKETING Die perfekte Pipeline"]');
  await graphic.getByText('SLA-Rechenbeispiel').waitFor();
  await graphic.locator('#funnelChart').waitFor();
  assert.equal(await graphic.getByRole('textbox').count(), 0);
  await open('assets/leadpilot-dashboard.html');
  await page.getByRole('heading', { name: 'LeadPilot GmbH' }).waitFor();
  await open('assets/leadpilot-landingpage.html');
  await page.locator('#root h1').first().waitFor();
  await open('assets/leadpilot/pitch/pitch-cockpit.html');
  await page.locator('h1').first().waitFor();
  for (const file of [
    'assets/leadpilot/lektionen/2.5.4/2.5.4 Gesprächsleitfaden LeadPilot SPIN.html',
    'assets/leadpilot/lektionen/2.7.7/2.7.7 One-Pager AutoTech QBR.html',
  ]) {
    await open(file);
    const fonts = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter(face => face.status === 'loaded').map(face => face.family).sort();
    });
    assert.deepEqual(fonts, ['Inter', 'JetBrains Mono', 'Space Grotesk'], file);
  }
  for (const file of ['ui_kits/lernportal/index.html', ...['core', 'content', 'navigation', 'process'].map(group => `components/${group}/${group}.card.html`)]) {
    await open('dist/design/' + file);
    await page.locator('#root > *').first().waitFor();
  }
  await offline.close();
}

(async () => {
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await checkPortal(browser, base);
    await checkTrainer(browser, base);
    await checkOffline(browser);
    console.log('Chromium: Portal, Mehrtab-Speicherung, Sicherung, Tastatur, mobile Navigation, Trainer-Entwurf und Offline-Start geprüft.');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => server.close());
