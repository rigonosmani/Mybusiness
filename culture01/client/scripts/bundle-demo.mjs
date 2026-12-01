// Bashkon dist-demo/ në një faqe HTML të vetme (CSS + JS brenda) për live preview.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = 'dist-demo/assets';
const files = readdirSync(dir);
const css = readFileSync(`${dir}/${files.find((f) => f.endsWith('.css'))}`, 'utf8');
const js = readFileSync(`${dir}/${files.find((f) => f.endsWith('.js'))}`, 'utf8').replace(/<\/script/gi, '<\\/script');
const out = process.argv[2] || 'dist-demo/culture01-demo.html';

writeFileSync(out, `<meta charset="utf-8">
<title>Culture01 Harta Kulturore</title>
<meta name="description" content="Culture01 – Harta kulturore e Prishtinës (demo)">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600;700&display=swap">
<style>${css}</style>
<div id="root"></div>
<script type="module">${js}</script>
`);
console.log('wrote', out, Math.round((css.length + js.length) / 1024), 'KB');
