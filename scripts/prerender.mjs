// Gera o HTML da página já pronto: roda o React no servidor e coloca o resultado em dist/index.html.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const htmlPath = path.join(root, 'dist/index.html');
const ssrDir = path.join(root, '.ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const html = await readFile(htmlPath, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado em dist/index.html');

await writeFile(htmlPath, html.replace('<!--app-->', render()));
await rm(ssrDir, { recursive: true, force: true });
console.log('HTML pré-gerado em dist/index.html');
