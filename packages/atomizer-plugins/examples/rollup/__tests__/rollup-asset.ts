import { rollup as bundle } from 'rollup';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { rollup } from 'atomizer-plugins';
import atomizerConfig from '../../atomizer.config.mjs';
import { getDirname } from '../../../../../tests/utils.mjs';

const __dirname = getDirname(import.meta.url);

describe('rollup with the asset option', () => {
    it('emits the css into the output directory', async () => {
        const dir = mkdtempSync(join(tmpdir(), 'atomizer-rollup-'));
        try {
            const build = await bundle({
                input: join(__dirname, '..', 'index.js'),
                plugins: [rollup({ config: atomizerConfig, asset: 'atomizer.css' })],
            });
            await build.write({ dir, format: 'esm' });
            await build.close();

            const css = readFileSync(join(dir, 'atomizer.css'), 'utf8');
            expect(css).toContain('.Fz\\(2rem\\)');
            expect(css).toContain('.Bgc\\(backgroundColor\\)');
            // nothing is written to `outfile`
            expect(existsSync(join(process.cwd(), 'atomizer.css'))).toBe(false);
        } finally {
            rmSync(dir, { recursive: true, force: true });
        }
    });
});
