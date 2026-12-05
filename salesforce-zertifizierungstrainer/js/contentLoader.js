// contentLoader.js — Lädt und cached die statischen JSON-Content-Dateien.

const files = {
  vocabulary: "data/vocabulary.json",
  definitions: "data/definitions.json",
  readingPassages: "data/reading-passages.json",
  questions: "data/questions.json",
  practiceTasks: "data/practice-tasks.json",
  examDomains: "data/exam-domains.json",
  weeklyPlan: "data/weekly-plan.json",
  exams: "data/exams.json",
  learningIndex: "data/learning-index.json",
  manifest: "data/manifest.json"
};

const cache = new Map();
const learningKeys = ["vocabulary", "definitions", "readingPassages", "questions"];

function loadFile(key) {
  if (!cache.has(key)) {
    cache.set(key, fetch(files[key], { cache: "no-cache" }).then((res) => {
      if (!res.ok) throw new Error(`Konnte ${files[key]} nicht laden (Status ${res.status})`);
      return res.json();
    }).catch((error) => {
      cache.delete(key);
      throw error;
    }));
  }
  return cache.get(key);
}

export const getVocabulary = () => loadFile("vocabulary");
export const getDefinitions = () => loadFile("definitions");
export const getReadingPassages = () => loadFile("readingPassages");
export const getQuestions = () => loadFile("questions");
export const getPracticeTasks = () => loadFile("practiceTasks");
export const getExamDomains = () => loadFile("examDomains");
export const getWeeklyPlan = () => loadFile("weeklyPlan");
export const getExams = () => loadFile("exams");
export const getManifest = () => loadFile("manifest");

/** Lädt die Plan- und Fortschrittsübersicht ohne Aufgabentexte oder Antworten. */
export async function loadOverview() {
  const [index, examDomains, weeklyPlan] = await Promise.all([
    loadFile("learningIndex"), getExamDomains(), getWeeklyPlan()
  ]);
  if (!index || !Array.isArray(examDomains) || !Array.isArray(weeklyPlan)) {
    throw new Error("Die Daten für die Lernübersicht sind unvollständig.");
  }
  for (const key of learningKeys) {
    if (!Array.isArray(index[key])) throw new Error(`Lernindex: Array für „${key}“ erwartet.`);
    requireFields(index[key], key, ["id", "certification", "examDomainId", "cefr"]);
  }
  return { ...index, examDomains, weeklyPlan };
}

/** Lädt Aufgaben, Prüfungsdaten und Einstellungen beim ersten Aufruf einer Detailansicht. */
export async function loadAll() {
  const [vocabulary, definitions, readingPassages, questions, practiceTasks, examDomains, weeklyPlan, exams, manifest] =
    await Promise.all([
      getVocabulary(),
      getDefinitions(),
      getReadingPassages(),
      getQuestions(),
      getPracticeTasks(),
      getExamDomains(),
      getWeeklyPlan(),
      getExams(),
      getManifest()
    ]);
  return validateContent({
    vocabulary, definitions, readingPassages, questions, practiceTasks, examDomains, weeklyPlan, exams, manifest
  });
}

/**
 * Prüft die geladenen JSON-Dateien auf die Felder, die die App tatsächlich benutzt.
 * Eine strukturell falsche Datei erzeugt so eine klare Diagnose statt eines späteren
 * stillen Fehlers im Renderer.
 */
export function validateContent(content) {
  const arrays = ["vocabulary", "definitions", "readingPassages", "questions", "practiceTasks", "examDomains", "weeklyPlan"];
  for (const key of arrays) {
    if (!Array.isArray(content[key])) throw new Error(`Content-Datei „${key}“: Array erwartet.`);
  }
  if (!content.exams || typeof content.exams !== "object") {
    throw new Error("Content-Datei „exams“: Objekt erwartet.");
  }
  if (!content.manifest?.contentVersion) {
    throw new Error("Content-Datei „manifest“: contentVersion fehlt.");
  }
  requireFields(content.vocabulary, "vocabulary", ["id", "certification", "examDomainId", "term", "clozeSentence", "options", "correctOption"]);
  requireFields(content.definitions, "definitions", ["id", "certification", "examDomainId", "term", "definition"]);
  requireFields(content.questions, "questions", ["id", "certification", "examDomainId", "questionText", "options"]);
  requireFields(content.practiceTasks, "practiceTasks", ["id", "certification", "examDomainId", "title", "instructions"]);
  requireFields(content.examDomains, "examDomains", ["id", "certification", "weightPercent"]);
  for (const passage of content.readingPassages) {
    requireFields([passage], "readingPassages", ["id", "certification", "examDomainId", "scenario"]);
    if (!Array.isArray(passage.questions) || !passage.questions.length) {
      throw new Error(`Content-Datei „readingPassages“: ${passage.id} hat keine Teilfragen.`);
    }
    requireFields(passage.questions, `readingPassages/${passage.id}/questions`, ["id", "text", "options"]);
  }
  for (const cert of ["foundations", "administrator"]) {
    if (!content.exams[cert]) throw new Error(`Content-Datei „exams“: Prüfungsfakten für ${cert} fehlen.`);
  }
  return content;
}

function requireFields(records, name, fields) {
  for (const record of records) {
    for (const field of fields) {
      if (record?.[field] == null) {
        throw new Error(`Content-Datei „${name}“: Feld „${field}“ fehlt bei ${record?.id || "einem Eintrag"}.`);
      }
    }
  }
}

/** Baut eine Lookup-Map examDomainId -> Domain-Objekt. */
export function domainMap(examDomains) {
  return new Map(examDomains.map((d) => [d.id, d]));
}

/** Baut eine Lookup-Map examDomainId -> weightPercent. */
export function domainWeightMap(examDomains) {
  return new Map(examDomains.map((d) => [d.id, d.weightPercent]));
}
