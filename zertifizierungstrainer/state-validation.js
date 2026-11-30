'use strict';

// Trainerstände und Sicherungsdateien teilen dasselbe Datenformat.
window.createZTStateValidator = function ({ TERM, Q, D, MODES, RES, KIND }) {
  const empty = () => ({ runs: [], active: null });
  const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const text = v => typeof v === 'string';
  const date = v => text(v) && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) &&
    new Date(v).toISOString().slice(0, 10) === v;
  const number = v => Number.isSafeInteger(v);
  const list = (v, check) => Array.isArray(v) && v.every(check);
  const lessonId = v => text(v) && /^(s[1-7][12]|a-?\d+(l[12]|x\d+)|g\d+)$/.test(v);
  const knownTerm = nr => TERM.has(nr);
  const question = id => Q.has(id);
  const optionalFlag = v => v == null || typeof v === 'boolean';
  const indices = (v, nr) => list(v, i => number(i) && i >= 0 && i < TERM.get(nr).crit.length);
  const result = v => object(v) && knownTerm(v.nr) && Object.hasOwn(RES, v.res) &&
    (v.miss == null || indices(v.miss, v.nr)) && (v.conf == null || knownTerm(v.conf)) &&
    optionalFlag(v.indep) && optionalFlag(v.guess);
  const entry = e => result(e) && date(e.d) && number(e.day) && text(e.qid) && e.qid.length > 0 &&
    ['def', 'abgr', 'anw'].includes(e.fn) && Object.hasOwn(KIND, e.kind) &&
    optionalFlag(e.assisted);
  const taskValid = t => object(t) && question(t.qid) && knownTerm(t.nr) &&
    list(t.terms, knownTerm) && t.terms.join() === Q.get(t.qid).terms.join() &&
    t.terms.includes(t.nr) && Object.hasOwn(KIND, t.kind) && optionalFlag(t.assisted);

  function fixValid(f, t) {
    if (!object(f) || !t.terms.includes(f.nr) || !optionalFlag(f.done) || !optionalFlag(f.ok)) return false;
    if (f.type === 'tf') return knownTerm(f.other);
    if (f.type === 'cloze') return indices([f.i], f.nr) && (f.value == null || text(f.value));
    return f.type === 'choice' && list(f.opts, knownTerm) && f.opts.includes(f.nr) &&
      (!f.done || (number(f.pick) && knownTerm(f.opts[f.pick])));
  }

  function sessionValid(l, mode) {
    if (!object(l) || l.mode !== mode || !lessonId(l.id) || !text(l.title) ||
        !list(l.tasks, taskValid) || !list(l.results, x => x === null || result(x)) ||
        !number(l.i) || l.i < 0 || l.i > l.tasks.length || l.results.length > l.tasks.length ||
        !['pflicht', 'luecke'].includes(l.phase) || !optionalFlag(l.over) || !optionalFlag(l.paused) ||
        !list(l.gleis, g => Object.hasOwn(D.groups, g)) ||
        (l.held != null && !list(l.held, h => object(h) && knownTerm(h.nr) && date(h.from))) ||
        (l.extra != null && !['fix', 'luecke', 'vergleich', 'nachpruef', 'pruefcheck'].includes(l.extra)) ||
        (l.extraCap != null && (!number(l.extraCap) || l.extraCap < 0)) ||
        (l.extraGroups != null && !list(l.extraGroups, g => Object.hasOwn(D.groups, g))) ||
        (l.pflichtN != null && (!number(l.pflichtN) || l.pflichtN < 0 || l.pflichtN > l.tasks.length))) return false;
    const t = l.tasks[l.i];
    if (!t || l.over || l.ui == null) return true;
    const u = l.ui;
    return object(u) && ['ask', 'rate', 'fix'].includes(u.stage) && text(u.notes) && object(u.marks) &&
      t.terms.every(nr => {
        const mark = u.marks[nr];
        return object(mark) && object(mark.has) && optionalFlag(mark.contra) &&
          (mark.conf === '' || TERM.get(nr).conf.some(other => String(other) === mark.conf));
      }) && (u.stage !== 'fix' || fixValid(u.fix, t));
  }

  function questionChanged(task) {
    if (!object(task) || !text(task.qid) || !knownTerm(task.nr) || !list(task.terms, knownTerm)) return false;
    return !question(task.qid) || task.terms.join() !== Q.get(task.qid).terms.join();
  }

  function parseState(raw) {
    if (raw === null) return empty();
    try {
      const s = JSON.parse(raw);
      if (!object(s) || (Object.hasOwn(s, 'version') && s.version !== 1) || !Array.isArray(s.runs)) return null;
      let omittedSessions = 0;
      for (const r of s.runs) {
        if (object(r?.lastQ) && Object.values(r.lastQ).every(text)) {
          for (const [nr, qid] of Object.entries(r.lastQ)) {
            if (!question(qid)) delete r.lastQ[nr];
          }
        }
        const tasks = r?.session?.tasks;
        if (Array.isArray(tasks) && tasks.some(questionChanged) && tasks.every(t => taskValid(t) || questionChanged(t))) {
          r.session = null;
          omittedSessions++;
        }
      }
      const validRun = r => object(r) && text(r.id) && r.id.length > 0 && Object.hasOwn(MODES, r.mode) &&
        date(r.start) && (r.endedAt == null || date(r.endedAt)) && list(r.log, entry) &&
        object(r.done) && Object.entries(r.done).every(([id, d]) => lessonId(id) && object(d) && date(d.date) &&
          number(d.n) && d.n >= 0 && text(d.summary) && list(d.gaps, knownTerm)) &&
        object(r.lastQ) && Object.values(r.lastQ).every(question) &&
        object(r.seen) && Object.values(r.seen).every(v => v === true) &&
        (r.session == null || sessionValid(r.session, r.mode));
      if (!object(s) || !list(s.runs, validRun) || new Set(s.runs.map(r => r.id)).size !== s.runs.length ||
          (s.active !== null && !s.runs.some(r => r.id === s.active))) return null;
      const state = { runs: s.runs, active: s.active };
      if (omittedSessions) Object.defineProperty(state, 'omittedSessions', { value: omittedSessions });
      return state;
    } catch {
      return null;
    }
  }
  return { empty, parseState };
};
