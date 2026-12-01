// Pré-renderização: insere o HTML gerado pelo React em dist/index.html.
// Roda depois dos dois builds do Vite (cliente em dist/, servidor em dist-ssr/). Ver "build" no package.json.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const arquivoHtml = `${raiz}dist/index.html`;
const pastaSsr = `${raiz}dist-ssr`;

const { render } = await import(pathToFileURL(`${pastaSsr}/entry-server.js`).href);
const html = await readFile(arquivoHtml, 'utf8');

if (!html.includes('<!--app-->')) throw new Error('dist/index.html sem o marcador <!--app-->');

await writeFile(arquivoHtml, html.replace('<!--app-->', () => render()));
await rm(pastaSsr, { recursive: true, force: true });
console.log('Página pré-renderizada em dist/index.html');
