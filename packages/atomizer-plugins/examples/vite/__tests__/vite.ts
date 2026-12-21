import { build } from 'vite';
import { readFileSync, rmSync } from 'fs';
import { join } from 'path';
import { getDirname } from '../../../../../tests/utils.mjs';

const __dirname = getDirname(import.meta.url);
const root = join(__dirname, '..');
const atomizerCssPath = join(root, 'dist', 'atomizer.css');

describe('vite', () => {
    it('should create atomizer css in the output directory', async () => {
        // start without a css file from an earlier run
        rmSync(atomizerCssPath, { force: true });

        // the example writes atomizer.css into vite's output directory, which
        // vite empties before writing the bundle: the css must still be there
        await build({ root, configFile: join(root, 'vite.config.mjs'), logLevel: 'silent' });

        const css = readFileSync(atomizerCssPath, 'utf8');
        expect(css).toMatchSnapshot();
    });
});
