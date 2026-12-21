import webpack from 'webpack';
import { readFileSync, rmSync } from 'fs';
import { join } from 'path';
import webpackConfig from '../webpack.config.mjs';
import { getDirname } from '../../../../../tests/utils.mjs';

const __dirname = getDirname(import.meta.url);
const atomizerCssPath = join(__dirname, '..', 'dist', 'atomizer.css');

describe('webpack', () => {
    it('should create atomizer css', async () => {
        // start without a css file from an earlier run
        rmSync(atomizerCssPath, { force: true });

        return new Promise((resolve) => {
            const test = () => {
                const css = readFileSync(atomizerCssPath, 'utf8');
                expect(css).toMatchSnapshot();
                resolve(true);
            };
            const compiler = webpack(webpackConfig);
            compiler.run(() => compiler.close(test));
        });
    });
});
