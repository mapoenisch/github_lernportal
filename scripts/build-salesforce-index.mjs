import { readFileSync, writeFileSync } from 'node:fs';

const data = file => new URL('../salesforce-zertifizierungstrainer/data/' + file + '.json', import.meta.url);
const sources = {
  vocabulary: 'vocabulary',
  definitions: 'definitions',
  readingPassages: 'reading-passages',
  questions: 'questions',
};
const index = Object.fromEntries(Object.entries(sources).map(([type, file]) => [
  type,
  JSON.parse(readFileSync(data(file), 'utf8')).map(({ id, certification, examDomainId, cefr }) => ({
    id, certification, examDomainId, cefr,
  })),
]));
const output = JSON.stringify(index) + '\n';
const target = data('learning-index');
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== output) {
    throw new Error('Der Salesforce-Lernindex ist veraltet. Führe node scripts/build-salesforce-index.mjs aus.');
  }
} else {
  writeFileSync(target, output);
}
