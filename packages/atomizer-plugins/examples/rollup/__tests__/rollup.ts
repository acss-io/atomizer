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

        // the plugin writes the css in buildEnd, which rollup() waits for,
        // so the file must be complete before the bundle is written
        const css = readFileSync(atomizerCssPath, 'utf8');
        expect(css).toMatchSnapshot();

        await bundle.write({
            file: join(__dirname, '..', 'dist', 'main.js'),
            format: 'esm',
        });
        await bundle.close();
    });
});
