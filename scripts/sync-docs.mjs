import { cpSync, rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve('dist');
const docsDir = resolve('docs');

if (existsSync(docsDir)) {
  rmSync(docsDir, { recursive: true, force: true });
}

cpSync(distDir, docsDir, { recursive: true });
console.log('Synced dist/ -> docs/ for GitHub Pages compatibility.');
