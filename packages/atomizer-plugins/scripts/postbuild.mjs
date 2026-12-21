// Give the ESM build ESM file names: index.js -> index.mjs and index.d.ts ->
// index.d.mts, so Node and TypeScript treat both as ES modules in this
// CommonJS package. Relative imports in the .d.mts files get a .mjs
// extension, which ESM type resolution requires.
import { readdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'fs';
import { join } from 'path';

const dir = new URL('../dist-mjs/', import.meta.url).pathname;

for (const file of readdirSync(dir)) {
    const from = join(dir, file);
    if (file.endsWith('.d.ts')) {
        const to = from.replace(/\.d\.ts$/, '.d.mts');
        const source = readFileSync(from, 'utf8').replace(/(from\s+['"]\.{1,2}\/[^'"]+?)(?<!\.mjs)(['"])/g, '$1.mjs$2');
        writeFileSync(to, source);
        unlinkSync(from);
    } else if (file.endsWith('.js')) {
        renameSync(from, from.replace(/\.js$/, '.mjs'));
    }
}
