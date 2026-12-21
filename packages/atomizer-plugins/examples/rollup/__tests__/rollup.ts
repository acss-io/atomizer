import { rollup } from 'rollup';
import { readFileSync, rmSync } from 'fs';
import { join } from 'path';
import rollupConfig from '../rollup.config.mjs';
import { getDirname } from '../../../../../tests/utils.mjs';

const __dirname = getDirname(import.meta.url);
const atomizerCssPath = join(__dirname, '..', 'dist', 'atomizer.css');

describe('rollup', () => {
    it('should create atomizer css', async () => {
        // start without a css file from an earlier run
        rmSync(atomizerCssPath, { force: true });

        const bundle = await rollup(rollupConfig);
        await bundle.write({
            file: join(__dirname, '..', 'dist', 'main.js'),
            format: 'esm',
        });
        await bundle.close();

        // the plugin writes the css in writeBundle, which bundle.write()
        // waits for, so the file must be complete now
        const css = readFileSync(atomizerCssPath, 'utf8');
        expect(css).toMatchSnapshot();
    });
});
