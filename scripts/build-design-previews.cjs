const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist', 'design');
const groups = ['core', 'content', 'navigation', 'process'];
const cards = groups.map(group => `components/${group}/${group}.card.html`);
const kit = 'ui_kits/lernportal/index.html';
const entry = groups.flatMap(group => {
  const dir = `components/${group}`;
  return fs.readdirSync(path.join(root, dir)).filter(file => file.endsWith('.jsx')).sort().map(file => `export * from "./${dir}/${file}";`);
});
const bundle = esbuild.buildSync({
  stdin: { contents: entry.join('\n'), resolveDir: root },
  bundle: true,
  format: 'iife',
  globalName: 'DBAComponents',
  write: false,
  alias: { react: './scripts/design-react.cjs' },
  absWorkingDir: root,
}).outputFiles[0].text;

function write(file, content) {
  const target = path.join(output, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

for (const file of ['styles.css', ...fs.readdirSync(path.join(root, 'tokens')).filter(file => file.endsWith('.css')).map(file => 'tokens/' + file)]) {
  write(file, fs.readFileSync(path.join(root, file)));
}
fs.cpSync(path.join(root, 'assets/vendor'), path.join(output, 'assets/vendor'), { recursive: true });
write('_ds_bundle.js', bundle);
for (const file of [kit, ...cards]) {
  const html = fs.readFileSync(path.join(root, file), 'utf8')
    .replace('<!-- PREVIEW_SCRIPTS -->', [
      '<script src="../../assets/vendor/react-18.3.1.min.js"></script>',
      '<script src="../../assets/vendor/react-dom-18.3.1.min.js"></script>',
      '<script src="../../_ds_bundle.js"></script>',
    ].join('\n'))
    .replace(/<p data-build-link>.*?<\/p>/, '')
    .replace(/<script type="text\/babel">([\s\S]*?)<\/script>/, (_, source) => {
      const { code } = esbuild.transformSync(source, { loader: 'jsx' });
      return '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>';
    });
  write(file, html);
}
write('index.html', `<!doctype html><html lang="de"><meta charset="utf-8"><title>Lernportal · Designvorschauen</title>
<h1>Designvorschauen</h1>
<ul><li><a href="${kit}">Lektionsansicht</a></li>
${cards.map((file, i) => `<li><a href="${file}">${groups[i]}</a></li>`).join('\n')}</ul>`);
console.log('Designvorschauen: dist/design/index.html');
